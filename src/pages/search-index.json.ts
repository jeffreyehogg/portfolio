import type { APIRoute } from 'astro'
import { githubUrl, linkedInUrl, projectsData } from '../lib/data'

export interface CommandItem {
	id: string
	title: string
	subtitle?: string
	category: 'Quick Actions' | 'Navigation' | 'Experience' | 'Projects & Systems'
	href: string
	external?: boolean
	shortcut?: string
	search: string
}

const baseItems: Omit<CommandItem, 'search'>[] = [
	{
		id: 'act-contact',
		title: 'Send a Message',
		subtitle: 'Open contact & inquiry form',
		category: 'Quick Actions',
		href: '/contact',
		shortcut: 'Form',
	},
	{
		id: 'act-resume',
		title: 'Download Resume (PDF)',
		subtitle: 'View or save full engineering resume',
		category: 'Quick Actions',
		href: '/Jeff_Hogg_Resume.pdf',
		external: true,
		shortcut: 'PDF',
	},
	{
		id: 'act-github',
		title: 'GitHub Profile',
		category: 'Quick Actions',
		href: githubUrl,
		external: true,
	},
	{
		id: 'act-linkedin',
		title: 'LinkedIn Profile',
		category: 'Quick Actions',
		href: linkedInUrl,
		external: true,
	},
	{
		id: 'nav-home',
		title: 'Home',
		category: 'Navigation',
		href: '/',
	},
	{
		id: 'nav-projects',
		title: 'Systems & Projects Directory',
		category: 'Navigation',
		href: '/portfolio',
	},
	{
		id: 'nav-about',
		title: 'About & Career Timeline',
		category: 'Navigation',
		href: '/about',
	},
	{
		id: 'nav-broadcast',
		title: 'Broadcast & Sports Media Credits',
		subtitle: 'ESPN, FOX, NBC Sports, CBS, Super Bowl 50 & 5x NBA Finals',
		category: 'Experience',
		href: '/about#broadcast',
	},
	{
		id: 'exp-twfg',
		title: 'TWFG Insurance — Software Engineer',
		subtitle: 'Enterprise Insurance Systems, Full-Stack Web, APIs & SQL',
		category: 'Experience',
		href: '/about#experience',
	},
	{
		id: 'exp-lgi',
		title: 'LGI Homes — Web & Data Administrator',
		subtitle: 'Full-Stack Web Apps, Node.js Middleware, Docker CI/CD & SQL DBA',
		category: 'Experience',
		href: '/about#experience',
	},
	{
		id: 'exp-cisco',
		title: 'Cisco — Software Engineer',
		subtitle: 'Webex Calling Control Hub, Angular, TypeScript, Cypress',
		category: 'Experience',
		href: '/about#experience',
	},
	{
		id: 'exp-freelance',
		title: 'Freelance — Software Engineer',
		subtitle: 'Next.js, Vercel, Python/SQL Data Migrations',
		category: 'Experience',
		href: '/about#experience',
	},
]

const extraKeywords: Record<string, string> = {
	'act-contact': 'email message contact hire consultation inquiry',
	'act-resume': 'cv resume pdf download',
	'act-github': 'github source code repositories',
	'act-linkedin': 'linkedin social network connect',
	'nav-home': 'home landing',
	'nav-projects': 'projects portfolio systems apps tools',
	'nav-about': 'about bio experience resume career',
	'nav-broadcast':
		'broadcast sports tv camera td espn fox nbc cbs apple tv super bowl nba finals warriors giants astros rockets texans',
	'exp-twfg':
		'twfg insurance woodlands financial group software engineer react typescript node sql apis',
	'exp-lgi':
		'lgi homes web data administrator devops sql mysql docker nginx github actions middleware',
	'exp-cisco': 'cisco webex angular cypress jenkins',
	'exp-freelance': 'freelance nextjs python etl',
}

export const GET: APIRoute = () => {
	const items: CommandItem[] = [
		...baseItems.map((item) => ({
			...item,
			search: `${item.title} ${item.category} ${item.subtitle ?? ''} ${extraKeywords[item.id] ?? ''}`.toLowerCase(),
		})),
		...projectsData.map((project) => ({
			id: `proj-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
			title: project.title,
			subtitle: project.tags.slice(0, 4).join(' • '),
			category: 'Projects & Systems' as const,
			href: project.href,
			external: true,
			shortcut: project.category === 'tools' ? 'System' : 'App',
			search: `${project.title} projects & systems ${project.tags.join(' ')} ${project.description} ${project.metrics ?? ''}`.toLowerCase(),
		})),
	]

	return new Response(JSON.stringify(items), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	})
}
