import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'

const distDir = path.resolve(import.meta.dirname, '..', 'dist')

const expectedHtmlRoutes = [
	'index.html',
	'404.html',
	'about/index.html',
	'portfolio/index.html',
	'contact/index.html',
	'donate/index.html',
	'aura/index.html',
	'aura/privacy/index.html',
	'aura/support/index.html',
	'tend/index.html',
	'tend/privacy/index.html',
	'algoquest/index.html',
	'algoquest/privacy/index.html',
]

test('all 13 static HTML routes exist and contain valid metadata', () => {
	for (const rel of expectedHtmlRoutes) {
		const fullPath = path.join(distDir, rel)
		assert.ok(fs.existsSync(fullPath), `Missing built route: ${rel}`)
		const html = fs.readFileSync(fullPath, 'utf8')
		assert.match(html, /<!DOCTYPE html>/i, `${rel}: missing doctype`)
		assert.match(html, /<title>[^<]+<\/title>/, `${rel}: missing title`)
		assert.match(html, /<meta[^>]+name="description"/, `${rel}: missing description`)
		assert.match(html, /application\/ld\+json/, `${rel}: missing JSON-LD`)
	}
})

test('every local img src and stylesheet href in built HTML resolves in dist/', () => {
	const missing = []
	for (const rel of expectedHtmlRoutes) {
		const html = fs.readFileSync(path.join(distDir, rel), 'utf8')
		const assetMatches = html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)
		for (const m of assetMatches) {
			const urlPath = m[1]
			// Skip page navigation links; check file-extension assets
			if (!/\.(?:png|jpe?g|webp|avif|svg|ico|css|js|json|pdf|xml|txt)$/i.test(urlPath)) {
				continue
			}
			const assetPath = path.join(distDir, urlPath.slice(1))
			if (!fs.existsSync(assetPath)) {
				missing.push(`${rel} -> ${urlPath}`)
			}
		}
	}
	assert.deepEqual(missing, [], `Broken local asset references:\n${missing.join('\n')}`)
})

test('sitemap.xml and robots.txt preserve required entries', () => {
	const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8')
	assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/)
	for (const loc of [
		'https://www.jeffhogg.com',
		'https://www.jeffhogg.com/portfolio',
		'https://www.jeffhogg.com/about',
		'https://www.jeffhogg.com/contact',
		'https://www.jeffhogg.com/donate',
		'https://www.jeffhogg.com/aura',
		'https://www.jeffhogg.com/tend',
		'https://www.jeffhogg.com/algoquest',
	]) {
		assert.ok(sitemap.includes(`<loc>${loc}</loc>`), `Missing sitemap loc: ${loc}`)
	}

	const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8')
	assert.ok(robots.includes('Disallow: /Jeff_Hogg_Resume.pdf'))
	assert.ok(robots.includes('Sitemap: https://www.jeffhogg.com/sitemap.xml'))
})

test('_headers and _redirects preserve security headers and redirect rules', () => {
	const headers = fs.readFileSync(path.join(distDir, '_headers'), 'utf8')
	for (const h of [
		'X-Content-Type-Options: nosniff',
		'Referrer-Policy: strict-origin-when-cross-origin',
		'X-Frame-Options: DENY',
		'Permissions-Policy: camera=(), microphone=(), geolocation=()',
	]) {
		assert.ok(headers.includes(h), `Missing security header: ${h}`)
	}

	const redirects = fs.readFileSync(path.join(distDir, '_redirects'), 'utf8')
	assert.ok(redirects.includes('/broadcasting /portfolio 301'))
})

test('contact page contains form and all required input names', () => {
	const html = fs.readFileSync(path.join(distDir, 'contact/index.html'), 'utf8')
	for (const name of ['firstName', 'lastName', 'email', 'phone', 'subject', 'message']) {
		assert.match(html, new RegExp(`name="${name}"`), `Missing form field: ${name}`)
	}
})

test('search-index.json is generated with all command palette entries', () => {
	const raw = fs.readFileSync(path.join(distDir, 'search-index.json'), 'utf8')
	const items = JSON.parse(raw)
	assert.ok(Array.isArray(items) && items.length >= 20, 'Expected at least 20 search items')
	for (const item of items) {
		assert.ok(item.id && item.title && item.href && item.category && item.search)
	}
})

test('Newsreader serif font is only loaded on serif pages', () => {
	const serifPages = new Set(['aura/index.html', 'tend/index.html', 'donate/index.html'])
	for (const rel of expectedHtmlRoutes) {
		const html = fs.readFileSync(path.join(distDir, rel), 'utf8')
		const hasNewsreader = html.includes('family=Newsreader')
		assert.equal(
			hasNewsreader,
			serifPages.has(rel),
			`${rel}: unexpected Newsreader font state (${hasNewsreader})`
		)
	}
})

test('portfolio page renders spotlight project once without duplicate modal', () => {
	const html = fs.readFileSync(path.join(distDir, 'portfolio/index.html'), 'utf8')
	const modalCount = (html.match(/<dialog[^>]+data-project-modal/g) ?? []).length
	assert.equal(modalCount, 9, `Expected 9 unique project modals on /portfolio, got ${modalCount}`)
})
