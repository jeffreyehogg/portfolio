'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { EnvelopeIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { githubUrl, linkedInUrl, twitterUrl } from '../../lib/data'

const navigation = {
	main: [
		{ name: 'Home', href: '/' },
		{ name: 'Projects', href: '/portfolio' },
		{ name: 'About', href: '/about' },
		{ name: 'Contact', href: '/contact' },
	],
	social: [
		{
			name: 'LinkedIn',
			href: linkedInUrl,
			icon: (props: React.SVGProps<SVGSVGElement>) => (
				<svg fill='currentColor' viewBox='0 0 24 24' {...props}>
					<path
						fillRule='evenodd'
						d='M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z'
						clipRule='evenodd'
					/>
				</svg>
			),
		},
		{
			name: 'GitHub',
			href: githubUrl,
			icon: (props: React.SVGProps<SVGSVGElement>) => (
				<svg fill='currentColor' viewBox='0 0 24 24' {...props}>
					<path
						fillRule='evenodd'
						d='M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z'
						clipRule='evenodd'
					/>
				</svg>
			),
		},
		{
			name: 'X',
			href: twitterUrl,
			icon: (props: React.SVGProps<SVGSVGElement>) => (
				<svg fill='currentColor' viewBox='0 0 24 24' {...props}>
					<path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' />
				</svg>
			),
		},
	],
}

export default function Footer() {
	const pathname = usePathname()
	const isContactPage = pathname === '/contact'

	return (
		<footer className='bg-muted border-t border-line relative z-10'>
			<div className='max-w-7xl mx-auto py-14 sm:py-16 px-4 sm:px-6 lg:px-8'>
				{/* Pre-Footer CTA Card (hidden on /contact) */}
				{!isContactPage && (
					<div className='mb-14 rounded-xl bg-surface border border-line p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6'>
						<div className='max-w-2xl'>
							<div className='flex items-center gap-2 font-mono text-xs text-ink-secondary mb-3'>
								<span className='h-2 w-2 rounded-full bg-status motion-safe:animate-pulse shrink-0' />
								<span>Open to engineering discussions</span>
							</div>
							<h2 className='text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.025em] text-balance'>
								Start a conversation
							</h2>
							<p className='mt-2.5 text-sm sm:text-base text-ink-secondary leading-relaxed text-pretty'>
								Have a web app, native iOS project, or API integration in mind? Send a message directly.
							</p>
						</div>

						<div className='flex flex-wrap items-center gap-3 shrink-0'>
							<Link
								href='/contact'
								className='inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-lg text-sm font-medium text-[var(--primary-btn-text)] bg-[var(--primary-btn-bg)] hover:bg-accent hover:text-white transition-colors duration-200 active:scale-[0.98]'
							>
								<EnvelopeIcon className='w-4 h-4' />
								Send a message
							</Link>
							<a
								href='/Jeff_Hogg_Resume.pdf'
								target='_blank'
								rel='noopener noreferrer'
								className='inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-lg text-sm font-medium text-ink-secondary bg-canvas hover:bg-muted hover:border-line-strong hover:text-ink border border-line transition-colors duration-200 active:scale-[0.98]'
							>
								<ArrowDownTrayIcon className='w-4 h-4 text-ink-muted' />
								Resume PDF
							</a>
						</div>
					</div>
				)}

				{/* Bottom Footer Bar */}
				<div className='flex flex-col sm:flex-row items-center justify-between gap-6'>
					<nav
						className='flex flex-wrap justify-center sm:justify-start gap-x-7 gap-y-2'
						aria-label='Footer'
					>
						{navigation.main.map((item) => (
							<Link
								key={item.name}
								href={item.href}
								className='text-sm text-ink-secondary hover:text-ink transition-colors duration-200 font-medium'
							>
								{item.name}
							</Link>
						))}
					</nav>

					<div className='flex items-center gap-2'>
						{navigation.social.map((item) => (
							<a
								key={item.name}
								href={item.href}
								aria-label={item.name}
								target='_blank'
								rel='noreferrer'
								className='p-2.5 rounded-lg bg-surface border border-line text-ink-secondary hover:text-ink hover:border-line-strong transition-colors duration-200'
							>
								<item.icon className='h-4 w-4' aria-hidden='true' />
							</a>
						))}
					</div>
				</div>

				{/* Copyright */}
				<div className='mt-8 border-t border-line pt-6 pb-10 sm:pb-0 sm:pr-14 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-muted'>
					<p>&copy; {new Date().getFullYear()} Jeff Hogg. All rights reserved.</p>
					<p className='font-mono text-[11px] text-ink-muted'>
						Built with Next.js, TypeScript &amp; Tailwind CSS.
					</p>
				</div>
			</div>
		</footer>
	)
}
