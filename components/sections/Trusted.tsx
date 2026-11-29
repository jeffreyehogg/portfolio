import Image from 'next/image'
import Link from 'next/link'
import { ArrowRightIcon, CodeBracketSquareIcon } from '@heroicons/react/24/outline'
import { trustedCompaniesData } from '../../lib/data'

export default function Trusted() {
	return (
		<section className='cv-auto py-20 sm:py-24 bg-canvas'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-14 gap-4'>
					<div>
						<h2 className='text-3xl sm:text-4xl font-semibold text-ink tracking-[-0.025em] text-balance'>
							Production track record
						</h2>
						<p className='mt-2.5 text-base sm:text-lg text-ink-secondary max-w-2xl text-pretty'>
							Engineering roles across enterprise insurance, homebuilding data systems, and cloud communications.
						</p>
					</div>

					<Link
						href='/about#experience'
						className='inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface border border-line text-sm font-medium text-ink hover:text-accent hover:border-accent-border transition-colors group active:scale-[0.98] shrink-0'
					>
						Full career timeline
						<ArrowRightIcon className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
					</Link>
				</div>

				{/* 3-Column Enterprise Credentials Grid */}
				<div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
					{trustedCompaniesData.map((company) => (
						<Link
							key={company.name}
							href='/about#experience'
							className='group relative flex flex-col justify-between rounded-lg bg-surface border border-line p-6 sm:p-7 hover:border-line-strong transition-colors duration-200'
						>
							<div>
								{/* Top Row: Company Logo & Tenure */}
								<div className='flex items-center justify-between gap-4 pb-5 mb-5 border-b border-line'>
									<div className='h-9 flex items-center'>
										{company.organization && company.imageUrl ? (
											<div className='inline-flex items-center rounded-md bg-white px-2.5 py-1 border border-line'>
												<Image
													width={company.width ?? 140}
													height={company.height ?? 60}
													src={company.imageUrl}
													alt={company.name}
													loading='lazy'
													className='h-7 sm:h-8 w-auto object-contain'
												/>
											</div>
										) : (
											<div className='inline-flex items-center gap-2 text-ink font-semibold text-sm'>
												<div className='p-1.5 rounded-md bg-muted border border-line text-accent'>
													<CodeBracketSquareIcon className='w-5 h-5' />
												</div>
												<span>Independent / Freelance</span>
											</div>
										)}
									</div>
									<span className='inline-flex items-center gap-1.5 text-[11px] font-mono font-medium text-ink-secondary bg-muted border border-line px-2.5 py-1 rounded-md shrink-0'>
										{company.current && (
											<span className='h-1.5 w-1.5 rounded-full bg-status motion-safe:animate-pulse' />
										)}
										{company.period}
									</span>
								</div>

								{/* Badge & Role Title */}
								<div className='font-mono text-[11px] text-accent mb-2'>
									{company.badge}
								</div>
								<h3 className='text-lg font-semibold text-ink group-hover:text-accent transition-colors mb-2.5 tracking-tight'>
									{company.role}
									{company.organization && (
										<>
											{' '}
											<span className='text-ink-muted font-normal'>@</span> {company.organization}
										</>
									)}
								</h3>

								{/* Impact Description */}
								<p className='text-sm text-ink-secondary leading-relaxed text-pretty'>
									{company.impact}
								</p>
							</div>

							<div className='mt-6 pt-4 border-t border-line flex items-center justify-between text-xs font-medium text-ink-muted group-hover:text-ink transition-colors'>
								<span>View role highlights</span>
								<ArrowRightIcon className='w-3.5 h-3.5 group-hover:translate-x-1 transition-transform' />
							</div>
						</Link>
					))}
				</div>
			</div>
		</section>
	)
}
