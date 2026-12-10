import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = [
	{
		ignores: ['dist/**', '.vinext/**', '.cloudflare/**'],
	},
	...nextCoreWebVitals,
]

export default eslintConfig
