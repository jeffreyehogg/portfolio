import Link from 'next/link'
import { ArrowRightIcon, VideoCameraIcon } from '@heroicons/react/24/outline'
import { broadcastData } from '../../lib/data'

export default function BroadcastStrip() {
	return (
		<section className='cv-auto relative py-20 sm:py-24 bg-muted border-t border-line'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-14 gap-4'>
					<div className='max-w-2xl'>
						<div className='inline-flex items-center gap-2 font-mono text-[11px] text-accent mb-3'>
							<VideoCameraIcon className='w-3.5 h-3.5' />
							<span>{broadcastData.years}</span>
						</div>
						<h2 className='text-3xl sm:text-4xl font-semibold text-ink tracking-[-0.025em] text-balance'>
							Live sports broadcast &amp; engineering
						</h2>
						<p className='mt-2.5 text-base sm:text-lg text-ink-secondary text-pretty'>
							{broadcastData.summary}
						</p>
					</div>

					<Link
						href='/about#broadcast'
						className='inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface border border-line text-sm font-medium text-ink hover:text-accent hover:border-accent-border transition-colors group active:scale-[0.98] shrink-0'
					>
						Full broadcast credits
						<ArrowRightIcon className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
					</Link>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
					{/* Left Column: Marquee Productions */}
					<div className='lg:col-span-5 min-w-0 rounded-lg bg-surface border border-line p-6 sm:p-7 flex flex-col justify-between'>
						<div>
							<h3 className='font-mono text-[11px] text-ink-muted mb-5'>
								Marquee productions
							</h3>
							<div className='divide-y divide-line'>
								{broadcastData.highlights.map((item) => (
									<div key={item.event} className='py-4 first:pt-0 last:pb-0'>
										<div className='flex items-baseline justify-between gap-3'>
											<h4 className='text-base font-semibold text-ink tracking-tight'>
												{item.event}
											</h4>
											<span className='font-mono text-[11px] text-accent shrink-0'>
												{item.role}
											</span>
										</div>
										<p className='mt-1 text-sm text-ink-secondary text-pretty'>
											{item.detail}
										</p>
									</div>
								))}
							</div>
						</div>

						<div className='mt-6 pt-4 border-t border-line flex flex-wrap gap-1.5'>
							{broadcastData.roles.map((role) => (
								<span
									key={role}
									className='font-mono text-[11px] text-ink-secondary bg-canvas px-2.5 py-1 rounded-md border border-line'
								>
									{role}
								</span>
							))}
						</div>
					</div>

					{/* Right Column: Networks & Teams */}
					<div className='lg:col-span-7 min-w-0 rounded-lg bg-surface border border-line p-6 sm:p-7 flex flex-col justify-between gap-6'>
						<div>
							<h3 className='font-mono text-[11px] text-ink-muted mb-3.5'>
								Networks &amp; broadcast partners
							</h3>
							<div className='flex flex-wrap gap-2'>
								{broadcastData.networks.map((network) => (
									<span
										key={network}
										className='text-xs sm:text-sm font-medium text-ink bg-canvas px-3 py-1.5 rounded-md border border-line'
									>
										{network}
									</span>
								))}
							</div>
						</div>

						<div className='pt-5 border-t border-line'>
							<h3 className='font-mono text-[11px] text-ink-muted mb-4'>
								Teams &amp; leagues covered
							</h3>
							<dl className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4'>
								{broadcastData.teamsByLeague.map((group) => (
									<div key={group.league} className='min-w-0'>
										<dt className='font-mono text-[11px] text-accent font-medium mb-1'>
											{group.league}
										</dt>
										<dd className='text-sm text-ink-secondary leading-snug'>
											{group.teams.join(', ')}
										</dd>
									</div>
								))}
							</dl>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
