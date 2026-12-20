export interface WorkerEnv {
	ASSETS: { fetch(request: Request): Promise<Response> }
	PUBLIC_TURNSTILE_SITEKEY?: string
	TURNSTILE_SECRET?: string
	TURNSTILE_HOSTNAMES?: string
	RESEND_API_KEY?: string
	RESEND_EMAIL_TO?: string
}

interface ContactInput {
	firstName: string
	lastName: string
	email: string
	phone?: string
	subject: string
	message: string
	'cf-turnstile-response': string
}

type ValidationResult =
	| { ok: true; data: ContactInput }
	| { ok: false; errors: Record<string, string[]> }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const API_HEADERS: Record<string, string> = {
	'Cache-Control': 'no-store',
	'X-Content-Type-Options': 'nosniff',
}

function jsonResponse(body: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
	return Response.json(body, {
		status,
		headers: extraHeaders ? { ...API_HEADERS, ...extraHeaders } : API_HEADERS,
	})
}

function getStringField(formData: FormData, key: string): string | undefined {
	const value = formData.get(key)
	return typeof value === 'string' ? value : undefined
}

function stripHeaderBreaks(value: string): string {
	return value.replace(/[\r\n]+/g, ' ').trim()
}

export function validateContactForm(formData: FormData): ValidationResult {
	const errors: Record<string, string[]> = {}
	const addError = (field: string, msg: string) => {
		;(errors[field] ??= []).push(msg)
	}

	const firstName = (getStringField(formData, 'firstName') ?? '').trim()
	if (firstName.length < 1) addError('firstName', 'First name is required.')
	else if (firstName.length > 100) addError('firstName', 'First name must be 100 characters or less.')

	const lastName = (getStringField(formData, 'lastName') ?? '').trim()
	if (lastName.length < 1) addError('lastName', 'Last name is required.')
	else if (lastName.length > 100) addError('lastName', 'Last name must be 100 characters or less.')

	const email = (getStringField(formData, 'email') ?? '').trim()
	if (email.length > 254 || !EMAIL_RE.test(email) || /[\r\n]/.test(email)) {
		addError('email', 'Invalid email address.')
	}

	const rawPhone = getStringField(formData, 'phone')
	const phone = rawPhone !== undefined ? rawPhone.trim() : undefined
	if (phone !== undefined && phone.length > 40) {
		addError('phone', 'Phone number must be 40 characters or less.')
	}

	const subject = stripHeaderBreaks(getStringField(formData, 'subject') ?? '')
	if (subject.length < 1) addError('subject', 'Subject is required.')
	else if (subject.length > 200) addError('subject', 'Subject must be 200 characters or less.')

	const message = (getStringField(formData, 'message') ?? '').trim()
	if (message.length < 1) addError('message', 'Message is required.')
	else if (message.length > 5000) addError('message', 'Message must be 5000 characters or less.')

	const token = getStringField(formData, 'cf-turnstile-response') ?? ''
	if (token.length < 1 || token.length > 2048) {
		addError('cf-turnstile-response', 'Security verification failed. Please try again.')
	}

	if (Object.keys(errors).length > 0) {
		return { ok: false, errors }
	}

	return {
		ok: true,
		data: {
			firstName: stripHeaderBreaks(firstName),
			lastName: stripHeaderBreaks(lastName),
			email,
			phone: phone || undefined,
			subject,
			message,
			'cf-turnstile-response': token,
		},
	}
}

async function handleContactPost(request: Request, env: WorkerEnv): Promise<Response> {
	let formData: FormData
	try {
		formData = await request.formData()
	} catch {
		return jsonResponse({ status: 'error', message: 'Invalid form submission.' }, 400)
	}

	const validation = validateContactForm(formData)
	if (!validation.ok) {
		return jsonResponse(
			{
				status: 'error',
				message: 'Please check the highlighted fields and try again.',
				errors: validation.errors,
			},
			400
		)
	}

	const { 'cf-turnstile-response': token, ...emailContent } = validation.data
	const turnstileSecret = env.TURNSTILE_SECRET
	const expectedHostnames = new Set(
		(env.TURNSTILE_HOSTNAMES ?? '')
			.split(',')
			.map((h) => h.trim())
			.filter(Boolean)
	)

	if (!turnstileSecret || expectedHostnames.size === 0) {
		return jsonResponse(
			{ status: 'error', message: 'Verification service is not configured.' },
			500
		)
	}

	const remoteIp =
		request.headers.get('cf-connecting-ip') ??
		request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()

	try {
		const verifyBody = new URLSearchParams({
			secret: turnstileSecret,
			response: token,
		})
		if (remoteIp) verifyBody.set('remoteip', remoteIp)

		const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			signal: AbortSignal.timeout(10_000),
			body: verifyBody,
		})

		if (!verifyRes.ok) {
			return jsonResponse(
				{ status: 'error', message: 'Security verification failed. Please try again.' },
				403
			)
		}

		const result = (await verifyRes.json()) as {
			success?: boolean
			action?: string
			hostname?: string
		}

		if (
			result.success !== true ||
			result.action !== 'contact' ||
			!result.hostname ||
			!expectedHostnames.has(result.hostname)
		) {
			return jsonResponse(
				{ status: 'error', message: 'Security verification failed. Please try again.' },
				403
			)
		}
	} catch (error) {
		console.error(JSON.stringify({ event: 'turnstile_verify_error', error: String(error) }))
		return jsonResponse(
			{ status: 'error', message: 'Security verification service is unavailable.' },
			403
		)
	}

	const resendApiKey = env.RESEND_API_KEY?.trim()
	const resendEmailTo = env.RESEND_EMAIL_TO?.trim()

	if (!resendApiKey || !resendEmailTo) {
		return jsonResponse({ status: 'error', message: 'Email service is not configured.' }, 500)
	}

	try {
		const resendRes = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${resendApiKey}`,
				'Content-Type': 'application/json',
			},
			signal: AbortSignal.timeout(10_000),
			body: JSON.stringify({
				from: 'Portfolio Contact <contact@jeffhogg.com>',
				to: resendEmailTo,
				reply_to: emailContent.email,
				subject: emailContent.subject,
				text: [
					`From: ${emailContent.firstName} ${emailContent.lastName}`,
					`Email: ${emailContent.email}`,
					`Phone: ${emailContent.phone || 'Not provided'}`,
					'',
					'Message:',
					emailContent.message,
				].join('\n'),
			}),
		})

		if (!resendRes.ok) {
			const detail = await resendRes.text().catch(() => '')
			console.error(
				JSON.stringify({
					event: 'resend_api_error',
					status: resendRes.status,
					detail: detail.slice(0, 300),
				})
			)
			return jsonResponse(
				{ status: 'error', message: 'Something went wrong. Please try again.' },
				500
			)
		}

		const resendBody = (await resendRes.json().catch(() => null)) as { id?: unknown } | null
		if (!resendBody || typeof resendBody.id !== 'string' || resendBody.id.length === 0) {
			console.error(
				JSON.stringify({
					event: 'resend_invalid_response',
					status: resendRes.status,
				})
			)
			return jsonResponse(
				{ status: 'error', message: 'Something went wrong. Please try again.' },
				502
			)
		}

		console.log(JSON.stringify({ event: 'resend_email_sent', id: resendBody.id }))
		return jsonResponse({ status: 'success', message: 'Message sent successfully!' }, 200)
	} catch (error) {
		console.error(JSON.stringify({ event: 'resend_fetch_error', error: String(error) }))
		return jsonResponse(
			{ status: 'error', message: 'Something went wrong. Please try again.' },
			500
		)
	}
}

export default {
	async fetch(request: Request, env: WorkerEnv): Promise<Response> {
		const url = new URL(request.url)

		if (url.pathname === '/api/contact') {
			if (request.method !== 'POST') {
				return jsonResponse(
					{ status: 'error', message: 'Method not allowed.' },
					405,
					{ Allow: 'POST' }
				)
			}
			return handleContactPost(request, env)
		}

		return env.ASSETS.fetch(request)
	},
}
