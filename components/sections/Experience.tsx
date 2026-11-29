import { MapPinIcon } from '@heroicons/react/24/outline'
import { experienceData } from '../../lib/data'

export default function Experience() {
	return (
		<div id='experience' className='scroll-mt-28 sm:scroll-mt-32'>
			<div className='mb-8'>
				<h2 className='text-2xl sm:text-3xl font-semibold text-ink tracking-tight'>
					Experience &amp; leadership
				</h2>
			</div>

			<div className='space-y-10'>
				{experienceData.map((job) => (
					<div
						key={job.company + job.period}
						className='group relative pl-7 sm:pl-9 border-l border-line hover:border-accent/60 transition-colors duration-200'
					>
						{/* Timeline Dot */}
						<div
							className={`absolute top-1.5 -left-[5.5px] w-2.5 h-2.5 rounded-full ring-4 ring-canvas transition-colors duration-200 ${
								job.current
									? 'bg-status'
									: 'bg-line-strong group-hover:bg-accent'
							}`}
						/>

						{/* Header Row */}
						<div className='flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3 gap-2'>
							<div className='min-w-0'>
								<h3 className='text-lg sm:text-xl font-semibold text-ink tracking-tight'>
									{job.role}
								</h3>
								<div className='text-accent font-medium text-sm sm:text-base flex flex-wrap items-center gap-x-2 gap-y-1 mt-1'>
									<span>{job.company}</span>
									<span className='text-line-strong text-xs' aria-hidden='true'>•</span>
									<span className='text-xs font-normal text-ink-muted inline-flex items-center gap-1 whitespace-nowrap'>
										<MapPinIcon className='w-3.5 h-3.5 text-ink-muted shrink-0' />
										{job.location}
									</span>
								</div>
							</div>

							<span className='text-[11px] font-mono text-ink-secondary bg-surface border border-line px-2.5 py-1 rounded-md w-fit shrink-0 flex items-center gap-2 whitespace-nowrap'>
								{job.current && (
									<span className='relative flex h-2 w-2'>
										<span className='motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-status opacity-75' />
										<span className='relative inline-flex rounded-full h-2 w-2 bg-status' />
									</span>
								)}
								{job.period}
							</span>
						</div>

						{/* Role Summary */}
						<p className='text-ink-secondary text-sm sm:text-base leading-relaxed mb-4'>
							{job.summary}
						</p>

						{/* Bulleted Accomplishments */}
						<ul className='space-y-2 mb-4 text-xs sm:text-sm text-ink-secondary'>
							{job.highlights.map((highlight, hIdx) => {
								const [category, ...rest] = highlight.split(': ')
								const detail = rest.join(': ')

								return (
									<li key={hIdx} className='flex items-start gap-2.5 leading-relaxed'>
										<span className='text-accent text-xs mt-1'>—</span>
										<span>
											{detail ? (
												<>
													<strong className='text-ink font-medium'>
														{category}:
													</strong>{' '}
													{detail}
												</>
											) : (
												highlight
											)}
										</span>
									</li>
								)
							})}
						</ul>

						{/* Tech stack chips */}
						<div className='flex flex-wrap gap-1.5 pt-2'>
							{job.technologies.map((tech) => (
								<span
									key={tech}
									className='font-mono text-[11px] text-ink-secondary bg-surface border border-line px-2.5 py-0.5 rounded-md'
								>
									{tech}
								</span>
							))}
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
