import { defineConfig } from 'astro/config'
import cloudflare from '@astrojs/cloudflare'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
	site: 'https://www.jeffhogg.com',
	output: 'static',
	adapter: cloudflare({
		imageService: 'passthrough',
	}),
	vite: {
		plugins: [tailwindcss()],
	},
})
