import Link from 'next/link'
import {
	ArrowRightIcon,
	ArrowDownTrayIcon,
} from '@heroicons/react/24/outline'
import { profileData } from '../../lib/data'

const metrics = [
	{ label: 'Software engineering', value: '5+ Years' },
	{ label: 'Frontend & full-stack', value: 'Angular, React & Next.js' },
	{ label: 'Native iOS apps', value: 'Swift & SwiftUI' },
	{ label: 'APIs & databases', value: 'TypeScript, Python & SQL' },
]

export default function Hero() {
	return (
		<section className='relative bg-canvas pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden border-b border-line'>
			{/* Subtle masked architectural blueprint grid */}
			<div
				className='absolute inset-0 bg-grid opacity-80 pointer-events-none'
				style={{
					maskImage: 'radial-gradient(ellipse 80% 70% at 30% 35%, #000 20%, transparent 100%)',
					WebkitMaskImage:
						'radial-gradient(ellipse 80% 70% at 30% 35%, #000 20%, transparent 100%)',
				}}
				aria-hidden='true'
			/>

			<div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='max-w-4xl animate-fade-up'>
					{/* Live Current Role Mono Status */}
					<Link
						href='/about#experience'
						className='inline-flex items-center gap-2.5 text-xs font-mono text-ink-secondary hover:text-ink transition-colors mb-7 group px-3.5 py-1.5 rounded-lg bg-surface border border-line hover:border-line-strong'
					>
						<span className='relative flex h-2 w-2 shrink-0'>
							<span className='motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-status opacity-75' />
							<span className='relative inline-flex rounded-full h-2 w-2 bg-status' />
						</span>
						<span className='font-medium text-ink group-hover:text-accent transition-colors'>
							Software Engineer @ TWFG Insurance
						</span>
						<span className='text-line-strong hidden sm:inline'>/</span>
						<span className='text-ink-muted hidden sm:inline'>The Woodlands, TX</span>
					</Link>

					{/* Swiss Display Heading */}
					<h1 className='text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.06] text-ink text-balance'>
						Software Engineer building web &amp; native iOS apps.
					</h1>

					<p className='mt-6 text-base sm:text-xl text-ink-secondary max-w-2xl leading-relaxed font-normal text-pretty'>
						{profileData.headline}
					</p>

					{/* Action Buttons */}
					<div className='mt-9 flex flex-wrap gap-3.5 items-center'>
						<Link
							href='/portfolio'
							className='group inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-medium rounded-lg text-[var(--primary-btn-text)] bg-[var(--primary-btn-bg)] hover:bg-accent hover:text-white active:scale-[0.98] transition-colors duration-200'
						>
							Explore projects
							<ArrowRightIcon className='w-4 h-4 group-hover:translate-x-0.5 transition-transform' />
						</Link>
						<a
							href='/Jeff_Hogg_Resume.pdf'
							target='_blank'
							rel='noopener noreferrer'
							className='group inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-medium rounded-lg text-ink-secondary border border-line bg-surface hover:bg-muted hover:border-line-strong hover:text-ink active:scale-[0.98] transition-colors duration-200'
						>
							<ArrowDownTrayIcon className='w-4 h-4 text-ink-muted group-hover:text-accent transition-colors' />
							Resume PDF
						</a>
					</div>
				</div>

				{/* Hairline-Divided Technical Metadata Strip */}
				<div className='mt-16 sm:mt-20 pt-8 border-t border-line grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8 animate-fade-up animation-delay-100'>
					{metrics.map((item, idx) => (
						<div
							key={item.label}
							className={
								idx > 0
									? 'lg:border-l lg:border-line lg:pl-8'
									: undefined
							}
						>
							<div className='font-mono text-[11px] tracking-[0.04em] text-ink-muted mb-1.5'>
								{item.label}
							</div>
							<div className='text-ink font-semibold text-base sm:text-lg tracking-tight'>
								{item.value}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
