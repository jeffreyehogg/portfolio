import type { APIRoute } from 'astro'
import { Resend } from 'resend'
import { z } from 'zod'

export const prerender = false

const contactSchema = z.object({
	firstName: z
		.string()
		.trim()
		.min(1, { message: 'First name is required.' })
		.max(100, { message: 'First name must be 100 characters or less.' }),
	lastName: z
		.string()
		.trim()
		.min(1, { message: 'Last name is required.' })
		.max(100, { message: 'Last name must be 100 characters or less.' }),
	email: z.email({ message: 'Invalid email address.' }),
	phone: z.string().trim().max(40).optional(),
	subject: z
		.string()
		.trim()
		.min(1, { message: 'Subject is required.' })
		.max(200, { message: 'Subject must be 200 characters or less.' }),
	message: z
		.string()
		.trim()
		.min(1, { message: 'Message is required.' })
		.max(5000, { message: 'Message must be 5000 characters or less.' }),
	'cf-turnstile-response': z
		.string()
		.min(1, { message: 'Security verification failed. Please try again.' })
		.max(2048),
})

interface CloudflareEnv {
	TURNSTILE_SECRET?: string
	TURNSTILE_HOSTNAMES?: string
	RESEND_API_KEY?: string
	RESEND_EMAIL_TO?: string
}

export const POST: APIRoute = async ({ request, locals, clientAddress }) => {
	const runtimeEnv = (locals as { runtime?: { env?: CloudflareEnv } }).runtime?.env
	const turnstileSecret = runtimeEnv?.TURNSTILE_SECRET ?? import.meta.env.TURNSTILE_SECRET
	const turnstileHostnamesRaw =
		runtimeEnv?.TURNSTILE_HOSTNAMES ?? import.meta.env.TURNSTILE_HOSTNAMES ?? ''
	const resendApiKey = runtimeEnv?.RESEND_API_KEY ?? import.meta.env.RESEND_API_KEY
	const resendEmailTo = runtimeEnv?.RESEND_EMAIL_TO ?? import.meta.env.RESEND_EMAIL_TO

	const expectedHostnames = new Set(
		turnstileHostnamesRaw
			.split(',')
			.map((h: string) => h.trim())
			.filter(Boolean)
	)

	let formData: FormData
	try {
		formData = await request.formData()
	} catch {
		return Response.json(
			{ status: 'error', message: 'Invalid form submission.' },
			{ status: 400 }
		)
	}

	const rawFormData = Object.fromEntries(formData)
	const validatedFields = contactSchema.safeParse(rawFormData)

	if (!validatedFields.success) {
		return Response.json(
			{
				status: 'error',
				message: 'Please check the highlighted fields and try again.',
				errors: z.flattenError(validatedFields.error).fieldErrors,
			},
			{ status: 400 }
		)
	}

	const { 'cf-turnstile-response': token, ...emailContent } = validatedFields.data

	if (!turnstileSecret || expectedHostnames.size === 0) {
		return Response.json(
			{ status: 'error', message: 'Verification service is not configured.' },
			{ status: 500 }
		)
	}

	const remoteIp =
		request.headers.get('cf-connecting-ip') ??
		request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
		clientAddress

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
			return Response.json(
				{ status: 'error', message: 'Security verification failed. Please try again.' },
				{ status: 403 }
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
			return Response.json(
				{ status: 'error', message: 'Security verification failed. Please try again.' },
				{ status: 403 }
			)
		}
	} catch (error) {
		console.error('Turnstile verification error:', error)
		return Response.json(
			{ status: 'error', message: 'Security verification service is unavailable.' },
			{ status: 403 }
		)
	}

	if (!resendApiKey || !resendEmailTo) {
		return Response.json(
			{ status: 'error', message: 'Email service is not configured.' },
			{ status: 500 }
		)
	}

	try {
		const resend = new Resend(resendApiKey)
		await resend.emails.send({
			from: 'Portfolio Contact <contact@jeffhogg.com>',
			to: resendEmailTo,
			replyTo: emailContent.email,
			subject: emailContent.subject,
			text: [
				`From: ${emailContent.firstName} ${emailContent.lastName}`,
				`Email: ${emailContent.email}`,
				`Phone: ${emailContent.phone || 'Not provided'}`,
				'',
				'Message:',
				emailContent.message,
			].join('\n'),
		})

		return Response.json({ status: 'success', message: 'Message sent successfully!' })
	} catch (error) {
		console.error('Email Error:', error)
		return Response.json(
			{ status: 'error', message: 'Something went wrong. Please try again.' },
			{ status: 500 }
		)
	}
}
