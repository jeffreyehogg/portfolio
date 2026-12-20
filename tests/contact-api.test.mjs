import assert from 'node:assert/strict'
import test from 'node:test'
import worker from '../src/worker.ts'

function makeEnv(overrides = {}) {
	return {
		ASSETS: {
			async fetch(req) {
				return new Response(`asset:${new URL(req.url).pathname}`, { status: 200 })
			},
		},
		TURNSTILE_SECRET: 'test-turnstile-secret',
		TURNSTILE_HOSTNAMES: 'www.jeffhogg.com, jeffhogg.com',
		RESEND_API_KEY: 're_test_key',
		RESEND_EMAIL_TO: 'owner@example.com',
		...overrides,
	}
}

function makeFormRequest(fields, { method = 'POST', headers = {} } = {}) {
	const body = new FormData()
	for (const [k, v] of Object.entries(fields)) {
		if (v !== undefined) body.set(k, v)
	}
	return new Request('https://www.jeffhogg.com/api/contact', {
		method,
		body,
		headers,
	})
}

const validFields = {
	firstName: 'Ada',
	lastName: 'Lovelace',
	email: 'ada@example.com',
	phone: '555-0100',
	subject: 'Project Inquiry',
	message: 'Hello from a black-box contract test.',
	'cf-turnstile-response': 'valid-token-123',
}

test('non-API paths fall through to env.ASSETS', async () => {
	const res = await worker.fetch(new Request('https://www.jeffhogg.com/about'), makeEnv())
	assert.equal(res.status, 200)
	assert.equal(await res.text(), 'asset:/about')
})

test('GET /api/contact returns 405 with Allow: POST', async () => {
	const res = await worker.fetch(new Request('https://www.jeffhogg.com/api/contact'), makeEnv())
	assert.equal(res.status, 405)
	assert.equal(res.headers.get('allow'), 'POST')
	assert.equal(res.headers.get('cache-control'), 'no-store')
})

test('POST /api/contact with invalid body returns 400', async () => {
	const req = new Request('https://www.jeffhogg.com/api/contact', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: '{"not":"formdata"}',
	})
	const res = await worker.fetch(req, makeEnv())
	assert.equal(res.status, 400)
	const json = await res.json()
	assert.equal(json.status, 'error')
})

test('POST /api/contact rejects invalid fields with field-level errors', async () => {
	const req = makeFormRequest({
		firstName: '   ',
		lastName: 'Lovelace',
		email: 'not-an-email',
		subject: '',
		message: '',
		'cf-turnstile-response': '',
	})
	const res = await worker.fetch(req, makeEnv())
	assert.equal(res.status, 400)
	const json = await res.json()
	assert.equal(json.status, 'error')
	assert.ok(json.errors.firstName?.length)
	assert.ok(json.errors.email?.length)
	assert.ok(json.errors.subject?.length)
	assert.ok(json.errors.message?.length)
	assert.ok(json.errors['cf-turnstile-response']?.length)
})

test('POST /api/contact fails closed (500) if Turnstile config missing', async () => {
	const res = await worker.fetch(
		makeFormRequest(validFields),
		makeEnv({ TURNSTILE_SECRET: undefined })
	)
	assert.equal(res.status, 500)
	const json = await res.json()
	assert.equal(json.status, 'error')
})

test('POST /api/contact rejects Turnstile hostname mismatch (403)', async () => {
	const origFetch = globalThis.fetch
	globalThis.fetch = async (url) => {
		assert.equal(String(url), 'https://challenges.cloudflare.com/turnstile/v0/siteverify')
		return Response.json({ success: true, action: 'contact', hostname: 'evil.example' })
	}
	try {
		const res = await worker.fetch(makeFormRequest(validFields), makeEnv())
		assert.equal(res.status, 403)
		const json = await res.json()
		assert.equal(json.status, 'error')
	} finally {
		globalThis.fetch = origFetch
	}
})

test('POST /api/contact verifies Turnstile, calls Resend REST API, and returns 200', async () => {
	const calls = []
	const origFetch = globalThis.fetch
	globalThis.fetch = async (url, init) => {
		calls.push({ url: String(url), init })
		if (String(url).includes('turnstile')) {
			return Response.json({ success: true, action: 'contact', hostname: 'www.jeffhogg.com' })
		}
		if (String(url) === 'https://api.resend.com/emails') {
			return Response.json({ id: 'email_123' }, { status: 200 })
		}
		throw new Error(`Unexpected fetch: ${url}`)
	}
	try {
		const res = await worker.fetch(
			makeFormRequest(validFields, { headers: { 'cf-connecting-ip': '203.0.113.5' } }),
			makeEnv()
		)
		assert.equal(res.status, 200)
		assert.equal(res.headers.get('cache-control'), 'no-store')
		const json = await res.json()
		assert.deepEqual(json, { status: 'success', message: 'Message sent successfully!' })
		assert.equal(calls.length, 2)
		const resendPayload = JSON.parse(calls[1].init.body)
		assert.equal(resendPayload.to, 'owner@example.com')
		assert.equal(resendPayload.reply_to, 'ada@example.com')
		assert.equal(resendPayload.subject, 'Project Inquiry')
		assert.ok(resendPayload.text.includes('Ada Lovelace'))
	} finally {
		globalThis.fetch = origFetch
	}
})

test('POST /api/contact returns 500 when Resend API returns error status', async () => {
	const origFetch = globalThis.fetch
	globalThis.fetch = async (url) => {
		if (String(url).includes('turnstile')) {
			return Response.json({ success: true, action: 'contact', hostname: 'jeffhogg.com' })
		}
		return new Response('{"message":"Invalid API key"}', { status: 401 })
	}
	try {
		const res = await worker.fetch(makeFormRequest(validFields), makeEnv())
		assert.equal(res.status, 500)
		const json = await res.json()
		assert.equal(json.status, 'error')
	} finally {
		globalThis.fetch = origFetch
	}
})

test('POST /api/contact returns 502 when Resend API returns 200 without an email id', async () => {
	const origFetch = globalThis.fetch
	globalThis.fetch = async (url) => {
		if (String(url).includes('turnstile')) {
			return Response.json({ success: true, action: 'contact', hostname: 'jeffhogg.com' })
		}
		return Response.json({ ok: true }, { status: 200 })
	}
	try {
		const res = await worker.fetch(makeFormRequest(validFields), makeEnv())
		assert.equal(res.status, 502)
		const json = await res.json()
		assert.equal(json.status, 'error')
	} finally {
		globalThis.fetch = origFetch
	}
})
