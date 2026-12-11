import type { APIRoute } from 'astro'

const baseUrl = 'https://www.jeffhogg.com'

const routes = [
	{ path: '/', changefreq: 'monthly', priority: '1.0' },
	{ path: '/portfolio', changefreq: 'weekly', priority: '0.9' },
	{ path: '/about', changefreq: 'monthly', priority: '0.8' },
	{ path: '/contact', changefreq: 'monthly', priority: '0.6' },
	{ path: '/donate', changefreq: 'monthly', priority: '0.6' },
	{ path: '/aura', changefreq: 'monthly', priority: '0.8' },
	{ path: '/aura/privacy', changefreq: 'yearly', priority: '0.5' },
	{ path: '/aura/support', changefreq: 'monthly', priority: '0.5' },
	{ path: '/tend', changefreq: 'monthly', priority: '0.8' },
	{ path: '/tend/privacy', changefreq: 'yearly', priority: '0.5' },
	{ path: '/algoquest', changefreq: 'monthly', priority: '0.8' },
	{ path: '/algoquest/privacy', changefreq: 'yearly', priority: '0.5' },
]

export const GET: APIRoute = () => {
	const lastmod = new Date().toISOString()
	const urls = routes
		.map(
			(r) => `  <url>
    <loc>${baseUrl}${r.path === '/' ? '' : r.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
		)
		.join('\n')

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	})
}
