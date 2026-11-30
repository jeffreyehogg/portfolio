import { VideoCameraIcon } from '@heroicons/react/24/outline'
import { broadcastData } from '../../lib/data'

export default function BroadcastCredits() {
	return (
		<section id='broadcast' className='pt-10 border-t border-line scroll-mt-28'>
			<div className='flex items-center justify-between gap-4 mb-6'>
				<div>
					<div className='inline-flex items-center gap-2 font-mono text-[11px] text-accent mb-2'>
						<VideoCameraIcon className='w-3.5 h-3.5' />
						<span>{broadcastData.years}</span>
					</div>
					<h3 className='text-2xl font-semibold text-ink tracking-tight'>
						Broadcast &amp; sports media
					</h3>
				</div>
			</div>

			<p className='text-sm sm:text-base text-ink-secondary leading-relaxed mb-6 text-pretty'>
				{broadcastData.summary}
			</p>

			{/* Marquee Events */}
			<div className='grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6'>
				{broadcastData.highlights.map((item) => (
					<div
						key={item.event}
						className='min-w-0 bg-surface p-4 rounded-lg border border-line hover:border-line-strong transition-colors duration-200'
					>
						<div className='font-mono text-[11px] text-accent mb-1'>
							{item.role}
						</div>
						<h4 className='font-semibold text-ink text-sm sm:text-base mb-1 tracking-tight'>
							{item.event}
						</h4>
						<p className='text-xs text-ink-secondary leading-relaxed text-pretty'>
							{item.detail}
						</p>
					</div>
				))}
			</div>

			{/* Networks & Teams */}
			<div className='bg-surface p-5 sm:p-6 rounded-lg border border-line space-y-5 mb-6'>
				<div>
					<h4 className='font-mono text-[11px] text-ink-muted mb-3'>
						Networks &amp; broadcast partners
					</h4>
					<div className='flex flex-wrap gap-1.5'>
						{broadcastData.networks.map((network) => (
							<span
								key={network}
								className='text-xs font-medium text-ink bg-canvas px-2.5 py-1 rounded-md border border-line'
							>
								{network}
							</span>
						))}
					</div>
				</div>

				<div className='pt-4 border-t border-line'>
					<h4 className='font-mono text-[11px] text-ink-muted mb-3.5'>
						Teams &amp; leagues (Houston &amp; Bay Area)
					</h4>
					<dl className='grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5'>
						{broadcastData.teamsByLeague.map((group) => (
							<div key={group.league} className='min-w-0'>
								<dt className='font-mono text-[11px] text-accent font-medium mb-0.5'>
									{group.league}
								</dt>
								<dd className='text-xs sm:text-sm text-ink-secondary leading-snug'>
									{group.teams.join(', ')}
								</dd>
							</div>
						))}
					</dl>
				</div>
			</div>

			{/* Dual-Craft Bridge */}
			<div className='bg-surface p-5 sm:p-6 rounded-lg border border-line'>
				<h4 className='font-mono text-[11px] text-ink-muted mb-3.5'>
					How live broadcast shapes my engineering
				</h4>
				<div className='divide-y divide-line'>
					{broadcastData.bridgePoints.map((point) => (
						<div
							key={point.broadcast}
							className='py-3 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-4 text-xs sm:text-sm'
						>
							<span className='font-medium text-ink'>{point.broadcast}</span>
							<span className='text-ink-secondary'>{point.software}</span>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
