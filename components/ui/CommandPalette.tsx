'use client'

import { Fragment, useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import {
	Dialog,
	DialogPanel,
	Combobox,
	ComboboxInput,
	ComboboxOptions,
	ComboboxOption,
	Transition,
	TransitionChild,
} from '@headlessui/react'
import {
	MagnifyingGlassIcon,
	CommandLineIcon,
	BriefcaseIcon,
	DocumentTextIcon,
	EnvelopeIcon,
	HomeIcon,
	ArrowTopRightOnSquareIcon,
	ServerStackIcon,
	CpuChipIcon,
} from '@heroicons/react/24/outline'
import { githubUrl, linkedInUrl, projectsData } from '../../lib/data'

interface CommandItem {
	id: string
	title: string
	subtitle?: string
	category: 'Quick Actions' | 'Navigation' | 'Projects & Systems' | 'Experience'
	href?: string
	external?: boolean
	icon: any
	shortcut?: string
	keywords?: string
}

const baseCommandItems: CommandItem[] = [
	{
		id: 'act-contact',
		title: 'Send a Message',
		subtitle: 'Open contact & inquiry form',
		category: 'Quick Actions',
		href: '/contact',
		icon: EnvelopeIcon,
		shortcut: 'Form',
		keywords: 'email message contact hire consultation inquiry',
	},
	{
		id: 'act-resume',
		title: 'Download Resume (PDF)',
		subtitle: 'View or save full engineering resume',
		category: 'Quick Actions',
		href: '/Jeff_Hogg_Resume.pdf',
		external: true,
		icon: DocumentTextIcon,
		shortcut: 'PDF',
		keywords: 'cv resume pdf download',
	},
	{
		id: 'nav-home',
		title: 'Home',
		category: 'Navigation',
		href: '/',
		icon: HomeIcon,
	},
	{
		id: 'nav-projects',
		title: 'Systems & Projects Directory',
		category: 'Navigation',
		href: '/portfolio',
		icon: CommandLineIcon,
	},
	{
		id: 'nav-about',
		title: 'About & Career Timeline',
		category: 'Navigation',
		href: '/about',
		icon: BriefcaseIcon,
	},
	{
		id: 'nav-broadcast',
		title: 'Broadcast & Sports Media Credits',
		subtitle: 'ESPN, FOX, NBC Sports, CBS, Super Bowl 50 & 5x NBA Finals',
		category: 'Experience',
		href: '/about#broadcast',
		icon: CpuChipIcon,
		keywords: 'broadcast sports tv camera td espn fox nbc cbs apple tv super bowl nba finals warriors giants astros rockets texans',
	},
	{
		id: 'exp-twfg',
		title: 'TWFG Insurance — Software Engineer',
		subtitle: 'Enterprise Insurance Systems, Full-Stack Web, APIs & SQL',
		category: 'Experience',
		href: '/about#experience',
		icon: ServerStackIcon,
		keywords: 'twfg insurance woodlands financial group software engineer react typescript node sql apis',
	},
	{
		id: 'exp-lgi',
		title: 'LGI Homes — Web & Data Administrator',
		subtitle: 'Full-Stack Web Apps, Node.js Middleware, Docker CI/CD & SQL DBA',
		category: 'Experience',
		href: '/about#experience',
		icon: ServerStackIcon,
		keywords: 'lgi homes web data administrator devops sql mysql docker nginx github actions middleware',
	},
	{
		id: 'exp-cisco',
		title: 'Cisco — Software Engineer',
		subtitle: 'Webex Calling Control Hub, Angular, TypeScript, Cypress',
		category: 'Experience',
		href: '/about#experience',
		icon: ServerStackIcon,
		keywords: 'cisco webex angular cypress jenkins',
	},
	{
		id: 'exp-freelance',
		title: 'Freelance — Software Engineer',
		subtitle: 'Next.js, Vercel, Python/SQL Data Migrations',
		category: 'Experience',
		href: '/about#experience',
		icon: ServerStackIcon,
		keywords: 'freelance nextjs python etl',
	},
	{
		id: 'act-github',
		title: 'GitHub Profile',
		category: 'Quick Actions',
		href: githubUrl,
		external: true,
		icon: ArrowTopRightOnSquareIcon,
		keywords: 'github source code repositories',
	},
	{
		id: 'act-linkedin',
		title: 'LinkedIn Profile',
		category: 'Quick Actions',
		href: linkedInUrl,
		external: true,
		icon: ArrowTopRightOnSquareIcon,
		keywords: 'linkedin social network connect',
	},
]

const projectCommandItems: CommandItem[] = projectsData.map((project) => ({
	id: `proj-${project.title.toLowerCase().replace(/\s+/g, '-')}`,
	title: project.title,
	subtitle: project.tags.slice(0, 4).join(' • '),
	category: 'Projects & Systems',
	href: project.href,
	external: true,
	icon: CpuChipIcon,
	shortcut: project.category === 'tools' ? 'System' : 'App',
	keywords: `${project.tags.join(' ')} ${project.description} ${project.metrics ?? ''}`,
}))

const allCommandItems: CommandItem[] = [...baseCommandItems, ...projectCommandItems]

interface CommandPaletteProps {
	isOpen: boolean
	setIsOpen: (open: boolean) => void
}

const categoryOrder: CommandItem['category'][] = [
	'Quick Actions',
	'Navigation',
	'Experience',
	'Projects & Systems',
]

export default function CommandPalette({ isOpen, setIsOpen }: CommandPaletteProps) {
	const router = useRouter()
	const [query, setQuery] = useState('')

	const filteredItems = useMemo(() => {
		const trimmed = query.trim().toLowerCase()
		if (!trimmed) return allCommandItems

		return allCommandItems.filter(
			(item) =>
				item.title.toLowerCase().includes(trimmed) ||
				item.category.toLowerCase().includes(trimmed) ||
				(item.subtitle && item.subtitle.toLowerCase().includes(trimmed)) ||
				(item.keywords && item.keywords.toLowerCase().includes(trimmed))
		)
	}, [query])

	const groupedItems = useMemo(() => {
		return categoryOrder
			.map((category) => ({
				category,
				items: filteredItems.filter((item) => item.category === category),
			}))
			.filter((group) => group.items.length > 0)
	}, [filteredItems])

	const handleSelect = (item: CommandItem | null) => {
		setIsOpen(false)
		if (!item?.href) return

		if (item.external) {
			window.open(item.href, '_blank', 'noopener,noreferrer')
		} else {
			router.push(item.href)
		}
	}

	return (
		<Transition show={isOpen} as={Fragment} afterLeave={() => setQuery('')}>
			<Dialog as='div' className='relative z-50' onClose={setIsOpen}>
				<TransitionChild
					as={Fragment}
					enter='ease-out duration-200'
					enterFrom='opacity-0'
					enterTo='opacity-100'
					leave='ease-in duration-150'
					leaveFrom='opacity-100'
					leaveTo='opacity-0'
				>
					<div className='fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity' />
				</TransitionChild>

				<div className='fixed inset-0 z-10 overflow-y-auto p-4 sm:p-6 md:p-20 flex justify-center items-start pt-20 sm:pt-24'>
					<TransitionChild
						as={Fragment}
						enter='ease-out duration-200'
						enterFrom='opacity-0 scale-95'
						enterTo='opacity-100 scale-100'
						leave='ease-in duration-150'
						leaveFrom='opacity-100 scale-100'
						leaveTo='opacity-0 scale-95'
					>
						<DialogPanel className='w-full max-w-xl transform divide-y divide-line overflow-hidden rounded-xl bg-surface border border-line-strong shadow-2xl transition-all'>
							<Combobox onChange={handleSelect}>
								<div className='relative'>
									<MagnifyingGlassIcon
										className='pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-ink-muted'
										aria-hidden='true'
									/>
									<ComboboxInput
										className='h-12 w-full border-0 bg-transparent pl-11 pr-14 text-ink placeholder:text-ink-muted focus:ring-0 sm:text-sm focus:outline-none'
										placeholder='Search projects, tech (MCP, WASM, Docker), or actions...'
										onChange={(event) => setQuery(event.target.value)}
										autoFocus
									/>
									<button
										type='button'
										onClick={() => setIsOpen(false)}
										aria-label='Close command palette'
										className='absolute right-3.5 top-3 hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-mono text-ink-secondary hover:text-ink bg-muted hover:border-line-strong rounded border border-line transition-colors cursor-pointer'
									>
										ESC
									</button>
								</div>

								{filteredItems.length > 0 ? (
									<ComboboxOptions
										static
										className='max-h-96 scroll-py-2 overflow-y-auto p-2 focus:outline-none space-y-2'
									>
										{groupedItems.map((group) => (
											<div key={group.category} className='space-y-0.5'>
												<div className='px-3 pt-1.5 pb-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-ink-muted'>
													{group.category}
												</div>
												{group.items.map((item) => (
													<ComboboxOption
														key={item.id}
														value={item}
														className={({ focus }) =>
															`group flex cursor-pointer select-none items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
																focus
																	? 'bg-[var(--primary-btn-bg)] text-[var(--primary-btn-text)]'
																	: 'text-ink hover:bg-muted'
															}`
														}
													>
														{({ focus }) => (
															<>
																<div className='flex items-center gap-3 min-w-0'>
																	<item.icon
																		className={`h-4 w-4 flex-shrink-0 ${
																			focus ? 'text-[var(--primary-btn-text)]' : 'text-accent'
																		}`}
																		aria-hidden='true'
																	/>
																	<div className='flex flex-col min-w-0'>
																		<span className='font-medium truncate leading-snug'>
																			{item.title}
																		</span>
																		{item.subtitle && (
																			<span
																				className={`text-xs font-normal truncate leading-snug ${
																					focus ? 'opacity-75' : 'text-ink-secondary'
																				}`}
																			>
																				{item.subtitle}
																			</span>
																		)}
																	</div>
																</div>
																{item.shortcut && (
																	<kbd
																		className={`px-1.5 py-0.5 text-[10px] font-mono rounded shrink-0 ${
																			focus
																				? 'bg-surface/20 text-[var(--primary-btn-text)] border border-current/20'
																				: 'bg-muted text-ink-secondary border border-line'
																		}`}
																	>
																		{item.shortcut}
																	</kbd>
																)}
															</>
														)}
													</ComboboxOption>
												))}
											</div>
										))}
									</ComboboxOptions>
								) : (
									<div className='py-12 px-6 text-center text-sm text-ink-secondary'>
										<p>No results found for &ldquo;{query}&rdquo;.</p>
										<p className='mt-1 text-xs text-ink-muted'>
											Try searching for &ldquo;AutoDBA&rdquo;, &ldquo;WASM&rdquo;, &ldquo;Docker&rdquo;, or &ldquo;resume&rdquo;.
										</p>
									</div>
								)}

								<div className='flex items-center justify-between px-4 py-2.5 text-xs text-ink-muted bg-canvas border-t border-line font-mono'>
									<div className='flex items-center gap-1.5'>
										<span>Navigate</span>
										<span className='px-1.5 py-0.5 rounded bg-surface border border-line text-ink-secondary'>↑</span>
										<span className='px-1.5 py-0.5 rounded bg-surface border border-line text-ink-secondary'>↓</span>
									</div>
									<div className='flex items-center gap-1.5'>
										<span>Open</span>
										<span className='px-1.5 py-0.5 rounded bg-surface border border-line text-ink-secondary'>↵</span>
									</div>
								</div>
							</Combobox>
						</DialogPanel>
					</TransitionChild>
				</div>
			</Dialog>
		</Transition>
	)
}
