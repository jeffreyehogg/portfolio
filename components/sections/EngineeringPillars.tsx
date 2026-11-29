import {
	CodeBracketSquareIcon,
	DevicePhoneMobileIcon,
	CommandLineIcon,
	CircleStackIcon,
	ArrowRightIcon,
} from '@heroicons/react/24/outline'
import Link from 'next/link'
import { engineeringPillars } from '../../lib/data'

const iconMap = {
	'fullstack-web': CodeBracketSquareIcon,
	'native-ios': DevicePhoneMobileIcon,
	'api-middleware': CommandLineIcon,
	'database-systems': CircleStackIcon,
}

export default function EngineeringPillars() {
	return (
		<section className='cv-auto relative py-20 sm:py-24 bg-canvas border-b border-line'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-14 gap-4'>
					<div className='max-w-2xl'>
						<h2 className='text-3xl sm:text-4xl font-semibold text-ink tracking-[-0.025em] text-balance'>
							Architecture across the stack
						</h2>
						<p className='mt-3 text-base sm:text-lg text-ink-secondary leading-relaxed text-pretty'>
							From client-side TypeScript and SwiftUI to REST APIs, CI/CD pipelines, and relational databases.
						</p>
					</div>

					<Link
						href='/portfolio'
						className='inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface border border-line text-sm font-medium text-ink hover:text-accent hover:border-accent-border transition-colors group active:scale-[0.98] shrink-0'
					>
						Explore projects
						<ArrowRightIcon className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
					</Link>
				</div>

				{/* 4-Pillar Technical Grid */}
				<div className='grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6'>
					{engineeringPillars.map((pillar) => {
						const Icon = iconMap[pillar.id as keyof typeof iconMap] || CodeBracketSquareIcon

						return (
							<div
								key={pillar.id}
								className='group relative rounded-lg bg-surface border border-line p-6 sm:p-8 hover:border-line-strong transition-colors duration-200 flex flex-col justify-between'
							>
								<div>
									<div className='flex items-center justify-between mb-5'>
										<div className='p-2.5 rounded-lg bg-accent-soft border border-accent-border text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-200'>
											<Icon className='w-5 h-5' />
										</div>
										<span className='font-mono text-[11px] text-ink-secondary bg-muted px-2.5 py-1 rounded-md border border-line'>
											{pillar.badge}
										</span>
									</div>

									<h3 className='text-lg sm:text-xl font-semibold text-ink mb-2.5 tracking-tight'>
										{pillar.title}
									</h3>

									<p className='text-ink-secondary text-sm sm:text-base leading-relaxed mb-6 text-pretty'>
										{pillar.description}
									</p>
								</div>

								<div>
									{pillar.stats && (
										<div className='font-mono text-xs text-accent font-medium mb-4 flex items-center gap-2'>
											<span className='h-1.5 w-1.5 rounded-full bg-accent' />
											{pillar.stats}
										</div>
									)}
									<div className='flex flex-wrap gap-1.5 pt-4 border-t border-line'>
										{pillar.technologies.map((tech) => (
											<span
												key={tech}
												className='font-mono text-[11px] text-ink-secondary bg-canvas px-2.5 py-1 rounded-md border border-line'
											>
												{tech}
											</span>
										))}
									</div>
								</div>
							</div>
						)
					})}
				</div>
			</div>
		</section>
	)
}
