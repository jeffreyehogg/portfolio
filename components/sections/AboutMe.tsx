'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Socials from './Socials'
import Experience from './Experience'
import BroadcastCredits from './BroadcastCredits'
import { skillsData, educationData } from '../../lib/data'
import { CheckCircleIcon } from '@heroicons/react/24/solid'
import {
	ArrowDownTrayIcon,
	EnvelopeIcon,
	ChevronDownIcon,
	ChevronUpIcon,
} from '@heroicons/react/24/outline'

const coreCapabilities = [
	'Full-stack web apps (TypeScript, Angular, React, Next.js, Node.js)',
	'Native iOS applications (Swift 6, SwiftUI, SwiftData)',
	'REST APIs, backend services & third-party integrations (TypeScript, Python)',
	'Relational databases & SQL (MS SQL Server, MySQL, PostgreSQL)',
	'Automated deployments & tooling (GitHub Actions, Docker, Nginx, Vercel)',
	'Custom Claude MCP extensions, connectors & AI developer workflows',
]

export default function AboutMe() {
	const [showExtendedBio, setShowExtendedBio] = useState(false)

	return (
		<div className='w-full min-h-screen bg-canvas relative overflow-x-clip'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-24'>
				<div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16'>
					{/* Left Column: Sticky Profile & Bio */}
					<div className='lg:col-span-5 space-y-8 lg:sticky lg:top-28 self-start'>
						<div className='relative w-44 h-44 sm:w-52 sm:h-52 mx-auto lg:mx-0 animate-fade-up'>
							<Image
								className='rounded-xl shadow-md object-cover border border-line'
								fill
								src='/images/headshots/me.jpg'
								alt='Jeff Hogg headshot'
								sizes='208px'
								priority
								fetchPriority='high'
							/>
						</div>

						<div className='animate-fade-up animation-delay-100'>
							<h1 className='text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl mb-4 text-balance'>
								Building software for web &amp; iOS.
							</h1>

							{/* Scannable Executive Summary */}
							<div className='space-y-4 text-sm sm:text-base text-ink-secondary leading-relaxed'>
								<p>
									Software Engineer at{' '}
									<strong className='text-ink font-semibold'>
										TWFG Insurance (The Woodlands Financial Group)
									</strong>
									, building internal web applications and backend services with Angular, TypeScript, and Python. Previously at{' '}
									<strong className='text-ink font-semibold'>LGI Homes</strong> as{' '}
									<strong className='text-ink font-semibold'>
										Web &amp; Data Administrator
									</strong>
									, where I modernized internal web apps, built Node.js/TypeScript API integrations, and worked with MS SQL Server and MySQL.
								</p>
								<p>
									Earlier, engineered enterprise administration features for Webex Calling at{' '}
									<strong className='text-ink font-semibold'>Cisco</strong> (Control Hub) with TypeScript, Angular, and Cypress end-to-end suites. Outside of work, I build native Swift iOS apps like{' '}
									<strong className='text-ink font-semibold'>Aura</strong>,{' '}
									<strong className='text-ink font-semibold'>Tend</strong>, and{' '}
									<strong className='text-ink font-semibold'>AlgoQuest</strong>, and shoot live pro sports broadcasts.
								</p>

								{/* Progressive Disclosure */}
								<div className='pt-1'>
									<button
										type='button'
										onClick={() => setShowExtendedBio(!showExtendedBio)}
										className='inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-ink transition-colors py-1 cursor-pointer active:scale-[0.98]'
										aria-expanded={showExtendedBio}
									>
										<span>
											{showExtendedBio
												? 'Hide detailed background'
												: 'Show full engineering background'}
										</span>
										{showExtendedBio ? (
											<ChevronUpIcon className='w-3.5 h-3.5' />
										) : (
											<ChevronDownIcon className='w-3.5 h-3.5' />
										)}
									</button>

									{showExtendedBio && (
										<div className='mt-3 space-y-3.5 text-xs sm:text-sm text-ink-secondary border-l-2 border-accent/40 pl-4 animate-fade-up'>
											<p>
												At LGI Homes, migrated manually deployed on-premise servers into a disciplined, automated Git workflow. Containerized core applications with Docker and automated SSL/DNS routing, eliminating deployment downtime.
											</p>
											<p>
												Designed custom Node.js and TypeScript integration services to bridge distributed MS SQL Server and MySQL databases with third-party enterprise APIs, implementing schema sanitization and profiling stored procedures.
											</p>
											<p>
												My engineering approach leverages agentic IDE workflows and Model Context Protocol (MCP) tooling as collaborative pair programmers—accelerating query profiling, de-risking deep refactors, and maintaining high delivery velocity.
											</p>
										</div>
									)}
								</div>
							</div>

							{/* Core Capabilities Checklist */}
							<div className='mt-7 pt-6 border-t border-line'>
								<h3 className='font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-3.5'>
									Key competencies
								</h3>
								<ul className='space-y-2.5'>
									{coreCapabilities.map((item) => (
										<li
											key={item}
											className='flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary'
										>
											<CheckCircleIcon className='w-4 h-4 text-accent flex-shrink-0 mt-0.5' />
											<span>{item}</span>
										</li>
									))}
								</ul>
							</div>

							{/* Actions: Resume & Contact */}
							<div className='mt-7 pt-6 border-t border-line flex flex-col sm:flex-row gap-3'>
								<a
									href='/Jeff_Hogg_Resume.pdf'
									target='_blank'
									rel='noopener noreferrer'
									className='inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium text-[var(--primary-btn-text)] bg-[var(--primary-btn-bg)] hover:bg-accent hover:text-white active:scale-[0.98] transition-colors duration-200'
								>
									<ArrowDownTrayIcon className='w-4 h-4' />
									Download resume (PDF)
								</a>
								<Link
									href='/contact'
									className='inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium text-ink-secondary bg-surface border border-line hover:bg-muted hover:border-line-strong hover:text-ink active:scale-[0.98] transition-colors duration-200'
								>
									<EnvelopeIcon className='w-4 h-4 text-accent' />
									Get in touch
								</Link>
							</div>

							<div className='mt-6 pt-5 border-t border-line'>
								<Socials />
							</div>
						</div>
					</div>

					{/* Right Column: Experience, Broadcast, Skills & Education */}
					<div className='lg:col-span-7 space-y-14 sm:space-y-16'>
						<Experience />

						<BroadcastCredits />

						{/* Skills Section */}
						<div className='pt-10 border-t border-line'>
							<h3 className='text-2xl font-semibold text-ink tracking-tight mb-6'>
								Languages, databases &amp; tooling
							</h3>
							<div className='grid gap-3.5'>
								{skillsData.map((skill) => (
									<div
										key={skill.category}
										className='bg-surface p-5 rounded-lg border border-line hover:border-line-strong transition-colors duration-200'
									>
										<h4 className='font-mono text-xs text-accent mb-1.5'>
											{skill.category}
										</h4>
										<p className='text-ink-secondary leading-relaxed text-sm'>
											{skill.list}
										</p>
									</div>
								))}
							</div>
						</div>

						{/* Education */}
						<div className='pt-10 border-t border-line'>
							<h3 className='text-2xl font-semibold text-ink tracking-tight mb-6'>
								Education
							</h3>
							<div className='grid gap-3.5'>
								{educationData.map((edu) => (
									<div
										key={edu.school}
										className='bg-surface p-5 rounded-lg border border-line hover:border-line-strong transition-colors duration-200'
									>
										<h4 className='font-semibold text-ink text-base mb-1'>
											{edu.school}
										</h4>
										<p className='text-ink-secondary text-sm'>
											{edu.degree}
										</p>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
