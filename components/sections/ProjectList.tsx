'use client'

import { useMemo, useTransition } from 'react'
import { useQueryState, parseAsString, parseAsStringLiteral } from 'nuqs'
import {
	MagnifyingGlassIcon,
	XMarkIcon,
	FunnelIcon,
} from '@heroicons/react/24/outline'
import { projectsData, Project } from '../../lib/data'
import ProjectCard from '../ui/ProjectCard'
import { cn } from '../../lib/utils'

const categoryOptions = ['all', 'apps', 'tools'] as const
type CategoryFilter = (typeof categoryOptions)[number]

export default function ProjectList() {
	const [activeCategory, setActiveCategory] = useQueryState(
		'category',
		parseAsStringLiteral(categoryOptions).withDefault('all')
	)
	const [searchQuery, setSearchQuery] = useQueryState(
		'q',
		parseAsString.withDefault('')
	)
	const [, startTransition] = useTransition()

	const categories = useMemo(
		() => [
			{ id: 'all' as CategoryFilter, label: 'All', shortLabel: 'All', count: projectsData.length },
			{
				id: 'apps' as CategoryFilter,
				label: 'Web & mobile apps',
				shortLabel: 'Apps',
				count: projectsData.filter((p) => p.category === 'apps').length,
			},
			{
				id: 'tools' as CategoryFilter,
				label: 'Tools & systems',
				shortLabel: 'Tools',
				count: projectsData.filter((p) => p.category === 'tools').length,
			},
		],
		[]
	)

	const filteredProjects = useMemo(() => {
		return projectsData.filter((p) => {
			const matchesCategory =
				activeCategory === 'all' || p.category === activeCategory
			const query = searchQuery.trim().toLowerCase()
			if (!query) return matchesCategory

			const matchesText =
				p.title.toLowerCase().includes(query) ||
				p.description.toLowerCase().includes(query) ||
				p.tags.some((tag) => tag.toLowerCase().includes(query))

			return matchesCategory && matchesText
		})
	}, [activeCategory, searchQuery])

	const clearFilters = () => {
		void setActiveCategory('all')
		void setSearchQuery('')
	}

	// When showing all projects with no search query, spotlight the first project (1 + 6 = symmetrical 3-col grid)
	const showSpotlight = activeCategory === 'all' && !searchQuery.trim() && filteredProjects.length > 3
	const spotlightProject = showSpotlight ? filteredProjects[0] : null
	const gridProjects = showSpotlight ? filteredProjects.slice(1) : filteredProjects

	return (
		<section className='w-full pt-28 sm:pt-36 pb-24 bg-canvas min-h-screen'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				{/* Header */}
				<div className='max-w-3xl mb-10 sm:mb-12 animate-fade-up'>
					<h1 className='text-3xl sm:text-5xl font-semibold text-ink tracking-[-0.03em] text-balance'>
						Systems &amp; applications
					</h1>
					<p className='mt-3.5 text-base sm:text-lg text-ink-secondary max-w-2xl leading-relaxed text-pretty'>
						Production web platforms, native iOS apps, API middleware services, and database utilities.
					</p>
				</div>

				{/* Controls Bar: Category Tabs + Search Input */}
				<div className='mb-10 sm:mb-12 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 animate-fade-up animation-delay-100'>
					<div className='inline-flex p-1 rounded-lg bg-muted border border-line w-full sm:w-auto shrink-0'>
						{categories.map((cat) => {
							const isActive = activeCategory === cat.id
							return (
								<button
									key={cat.id}
									type='button'
									onClick={() => startTransition(() => { void setActiveCategory(cat.id) })}
									className={cn(
										'relative flex-1 sm:flex-initial justify-center whitespace-nowrap px-4 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer flex items-center gap-1.5 active:scale-[0.98]',
										isActive
											? 'bg-[var(--primary-btn-bg)] text-[var(--primary-btn-text)] shadow-sm'
											: 'text-ink-secondary hover:text-ink'
									)}
								>
									<span className='sm:hidden'>{cat.shortLabel}</span>
									<span className='hidden sm:inline'>{cat.label}</span>
									<span
										className={cn(
											'text-[11px] font-mono px-1.5 py-0.5 rounded transition-colors leading-none',
											isActive
												? 'bg-surface/20 text-[var(--primary-btn-text)]'
												: 'bg-surface text-ink-muted border border-line'
										)}
									>
										{cat.count}
									</span>
								</button>
							)
						})}
					</div>

					<div className='relative w-full sm:max-w-md sm:ml-auto'>
						<MagnifyingGlassIcon className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted' />
						<input
							type='text'
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							placeholder='Search projects or tech...'
							aria-label='Search projects or technologies'
							className='w-full pl-10 pr-10 py-2 rounded-lg bg-surface border border-line text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors'
						/>
						{searchQuery && (
							<button
								type='button'
								onClick={() => setSearchQuery('')}
								className='absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink p-1 rounded-md'
								aria-label='Clear search'
							>
								<XMarkIcon className='w-4 h-4' />
							</button>
						)}
					</div>
				</div>

				{/* Results Meta */}
				{(searchQuery || activeCategory !== 'all') && (
					<div className='flex items-center justify-between mb-6 text-xs text-ink-muted px-1'>
						<span>
							Showing <strong className='text-ink font-mono'>{filteredProjects.length}</strong> of{' '}
							<span className='font-mono'>{projectsData.length}</span> projects
						</span>
						<button
							type='button'
							onClick={clearFilters}
							className='text-accent hover:text-ink transition-colors font-medium cursor-pointer'
						>
							Reset filters
						</button>
					</div>
				)}

				{/* Project Cards */}
				{filteredProjects.length > 0 ? (
					<div className='space-y-7'>
						{spotlightProject && (
							<ProjectCard
								project={spotlightProject}
								index={0}
								variant='spotlight'
								priorityImage
							/>
						)}
						<div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
							{gridProjects.map((project: Project, idx: number) => (
								<ProjectCard
									key={project.title}
									project={project}
									index={idx}
									priorityImage={!spotlightProject && idx === 0}
								/>
							))}
						</div>
					</div>
				) : (
					<div className='rounded-xl border border-dashed border-line-strong bg-surface p-12 text-center max-w-lg mx-auto'>
						<div className='w-12 h-12 rounded-lg bg-accent-soft border border-accent-border flex items-center justify-center mx-auto mb-4 text-accent'>
							<FunnelIcon className='w-6 h-6' />
						</div>
						<h3 className='text-base font-semibold text-ink mb-1.5'>No matching projects</h3>
						<p className='text-sm text-ink-secondary mb-6'>
							No projects found matching &ldquo;{searchQuery}&rdquo;. Try another term or reset your filters.
						</p>
						<button
							type='button'
							onClick={clearFilters}
							className='px-5 py-2 rounded-lg bg-[var(--primary-btn-bg)] hover:bg-accent text-[var(--primary-btn-text)] hover:text-white text-xs font-medium active:scale-[0.98] transition-colors'
						>
							Reset filters
						</button>
					</div>
				)}
			</div>
		</section>
	)
}
