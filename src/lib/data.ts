import type { ImageMetadata } from 'astro'
import algoquestAppIcon from '../assets/algoquest/app-icon.png'
import ciscoLogo from '../assets/logos/cisco.webp'
import algoquestImg from '../assets/projects/algoquest.png'
import auraIcon from '../assets/projects/aura-icon.png'
import auraImg from '../assets/projects/aura.png'
import autodbaImg from '../assets/projects/autodba.png'
import controlhubImg from '../assets/projects/controlhub.png'
import iosShipKitImg from '../assets/projects/ios-ship-kit.png'
import portfolioImg from '../assets/projects/portfolio.png'
import texasTintImg from '../assets/projects/texas-tint.png'
import visionImg from '../assets/projects/vision.png'
import tendAppIcon from '../assets/tend/app-icon.png'
import tendBanner from '../assets/tend/banner.png'

export interface Project {
	title: string
	href: string
	githubUrl?: string
	appStoreUrl?: string
	badge?: string
	description: string
	image: ImageMetadata
	imageFit?: 'cover' | 'contain'
	imageBg?: string
	tags: string[]
	category?: 'apps' | 'tools'
	learnings?: string
	featured?: boolean
	metrics?: string
	highlights?: string[]
}

export interface ExperienceItem {
	role: string
	company: string
	period: string
	location: string
	current: boolean
	summary: string
	highlights: string[]
	technologies: string[]
}

export interface EngineeringPillar {
	id: string
	title: string
	badge: string
	description: string
	stats?: string
	technologies: string[]
}

export interface CompanyLogo {
	name: string
	organization?: string
	imageUrl?: string | ImageMetadata
	width?: number
	height?: number
	role: string
	period: string
	badge: string
	impact: string
	current?: boolean
}

export interface SkillCategory {
	category: string
	list: string
}

export interface EducationItem {
	school: string
	degree: string
}

export interface BroadcastHighlight {
	event: string
	detail: string
	role: string
}

export interface BroadcastLeagueGroup {
	league: string
	teams: string[]
}

export interface BroadcastBridgePoint {
	broadcast: string
	software: string
}

export interface BroadcastProfile {
	years: string
	summary: string
	roles: string[]
	networks: string[]
	highlights: BroadcastHighlight[]
	teamsByLeague: BroadcastLeagueGroup[]
	bridgePoints: BroadcastBridgePoint[]
}

export const linkedInUrl = 'https://www.linkedin.com/in/jeffhogg/'
export const githubUrl = 'https://github.com/jeffreyehogg'
export const twitterUrl = 'https://x.com/jeffehogg'

export interface DonationProvider {
	id: 'buymeacoffee' | 'kofi' | 'stripe' | 'paypal' | 'github'
	name: string
	description: string
	badge: string
	url?: string
}

export const donationProviders: DonationProvider[] = [
	{
		id: 'buymeacoffee',
		name: 'Buy Me a Coffee',
		description: 'Quick one-time tip via card or Apple Pay without creating an account.',
		badge: 'Quick Tip',
		url: import.meta.env.PUBLIC_BUYMEACOFFEE_URL,
	},
	{
		id: 'kofi',
		name: 'Ko-fi',
		description: 'Zero-platform-fee tip jar supporting indie iOS development.',
		badge: '0% Fee',
		url: import.meta.env.PUBLIC_KOFI_URL,
	},
	{
		id: 'stripe',
		name: 'Stripe Payment Link',
		description: 'Direct checkout with Apple Pay, Google Pay, or credit card.',
		badge: 'Apple Pay & Card',
		url: import.meta.env.PUBLIC_STRIPE_DONATE_URL,
	},
	{
		id: 'paypal',
		name: 'PayPal',
		description: 'Send a one-time contribution securely through PayPal.',
		badge: 'PayPal',
		url: import.meta.env.PUBLIC_PAYPAL_DONATE_URL,
	},
	{
		id: 'github',
		name: 'GitHub Sponsors',
		description: 'Sponsor ongoing open-source and indie app work on GitHub.',
		badge: 'Open Source',
		url: import.meta.env.PUBLIC_GITHUB_SPONSORS_URL,
	},
]

export interface FreeAppInfo {
	name: string
	tagline: string
	description: string
	href: string
	appStoreUrl?: string
	icon?: ImageMetadata
	badge: string
	accentClass: string
}

export const freeAppsData: FreeAppInfo[] = [
	{
		name: 'Aura',
		tagline: 'Audiobooks & Podcasts',
		description:
			'100% free classic audiobooks and podcasts with offline downloads, CarPlay, Apple Watch, and Siri—no login, no library card, no ads.',
		href: '/aura',
		appStoreUrl: 'https://apps.apple.com/app/aura-audiobooks-podcasts/id6823766817',
		icon: auraIcon,
		badge: 'iOS & watchOS • Live',
		accentClass: 'bg-amber-50 border-amber-200/80 text-amber-900',
	},
	{
		name: 'Tend',
		tagline: 'Baby Tracker & First Foods',
		description:
			'100% free baby tracker & first foods guide. Log nursing, bottles, naps, diapers, and 66 starter foods in one tap—no login or ads.',
		href: '/tend',
		appStoreUrl: 'https://apps.apple.com/app/tend-baby-tracker/id6834921444',
		icon: tendAppIcon,
		badge: 'iOS 18+ • Live',
		accentClass: 'bg-emerald-50 border-emerald-200/80 text-emerald-900',
	},
	{
		name: 'AlgoQuest',
		tagline: 'Code & Algorithms',
		description:
			'Learn Swift, Python & algorithms through playable dungeon quests and live visualizers—100% free, offline, no login or ads.',
		href: '/algoquest',
		icon: algoquestAppIcon,
		badge: 'iOS • Free & Offline',
		accentClass: 'bg-teal-50 border-teal-200/80 text-teal-900',
	},
]

export const profileData = {
	name: 'Jeff Hogg',
	role: 'Software Engineer',
	specialization: 'Full-Stack Web, Native iOS & APIs',
	location: 'The Woodlands, TX',
	status: 'Software Engineer',
	headline:
		'Building full-stack web applications with TypeScript, Angular, React, and Next.js, alongside native Swift iOS apps, REST APIs, and SQL databases.',
	bio:
		'Software Engineer at TWFG Insurance (previously Cisco) building full-stack web apps, REST APIs, and SQL-backed services with TypeScript, Angular, React, Next.js, and Python. Outside of work, I build native Swift iOS apps and shoot live pro sports broadcasts.',
}

export const engineeringPillars: EngineeringPillar[] = [
	{
		id: 'fullstack-web',
		title: 'Full-Stack Web Applications',
		badge: 'Frontend & Full-Stack',
		description:
			'Building responsive, maintainable web applications across Angular, React, and Next.js with TypeScript, Tailwind CSS, and modern Node.js or Python backends.',
		stats: 'TypeScript • Angular • React • Next.js',
		technologies: ['TypeScript', 'Angular', 'React', 'Next.js', 'Node.js', 'Tailwind CSS'],
	},
	{
		id: 'native-ios',
		title: 'Native iOS Applications',
		badge: 'Swift & SwiftUI',
		description:
			'Designing and shipping native iOS apps end-to-end—including Aura, Tend, and AlgoQuest—using Swift 6, SwiftUI, SwiftData, WidgetKit, and App Store Connect.',
		stats: '2 Apps Live on the App Store',
		technologies: ['Swift 6', 'SwiftUI', 'SwiftData', 'WidgetKit', 'CloudKit', 'App Store Connect'],
	},
	{
		id: 'api-middleware',
		title: 'APIs & Backend Services',
		badge: 'Integrations',
		description:
			'Developing RESTful APIs, backend services, and TypeScript or Python integration layers that connect third-party platforms with internal databases.',
		stats: 'Clean API Integrations',
		technologies: ['TypeScript', 'Python', 'Node.js', 'REST APIs', 'Express'],
	},
	{
		id: 'database-systems',
		title: 'SQL Databases & Delivery',
		badge: 'Data & Tooling',
		description:
			'Working with Microsoft SQL Server, MySQL, and PostgreSQL for schema design, stored procedures, and query tuning, backed by GitHub Actions and Docker.',
		stats: 'SQL & Automated Deploys',
		technologies: ['MS SQL Server', 'MySQL', 'PostgreSQL', 'GitHub Actions', 'Docker', 'Vercel'],
	},
]

export const experienceData: ExperienceItem[] = [
	{
		company: 'TWFG Insurance (The Woodlands Financial Group)',
		role: 'Software Engineer',
		period: 'November 2026 - Present',
		location: 'The Woodlands, TX',
		current: true,
		summary:
			'Building internal web applications and backend services using Angular, TypeScript, and Python.',
		highlights: [
			'Full-Stack Application Engineering: Building internal web applications and enterprise features using Angular and TypeScript.',
			'Backend Services & APIs: Developing backend services and RESTful APIs in Python and TypeScript to support insurance workflows.',
			'Data & Team Collaboration: Working with SQL databases and collaborating across engineering teams to ship reliable software.',
		],
		technologies: [
			'Angular',
			'TypeScript',
			'Python',
			'SQL',
			'REST APIs',
			'Git',
		],
	},
	{
		company: 'LGI Homes',
		role: 'Web & Data Administrator',
		period: 'March 2026 - November 2026',
		location: 'The Woodlands, TX',
		current: false,
		summary:
			'Built full-stack web features, custom Node.js/TypeScript API middleware, automated Docker/Nginx CI/CD deployments, and managed Microsoft SQL Server & MySQL databases.',
		highlights: [
			'Full-Stack Web Modernization: Built full-stack features and modernized frontends for internal web applications.',
			'DevOps & CI/CD Automation: Updated legacy apps and set up automated deployments using Git, GitHub Actions, Docker, and Nginx with SSL and DNS configuration.',
			'API & Middleware Engineering: Wrote custom Node.js and TypeScript middleware to connect third-party APIs with on-premise Microsoft SQL Server databases.',
			'Database Administration: Managed Microsoft SQL Server and MySQL databases, profiling queries and refactoring slow stored procedures.',
		],
		technologies: [
			'TypeScript',
			'JavaScript',
			'Node.js',
			'MS SQL Server',
			'MySQL',
			'Docker',
			'Nginx',
			'GitHub Actions',
			'CI/CD',
			'REST APIs',
			'Git',
		],
	},
	{
		company: 'Freelance',
		role: 'Software Engineer',
		period: 'July 2024 - February 2026',
		location: 'The Woodlands, TX',
		current: false,
		summary:
			'Partnered directly with enterprise clients to architect custom web applications, launch e-commerce solutions, and execute legacy data migrations.',
		highlights: [
			'Web Application Engineering: Architected and deployed custom web apps using Next.js and Vercel for serverless CI/CD and production hosting.',
			'E-Commerce Engineering: Built and launched a Shopify store, customizing frontend architecture to improve user checkout workflows.',
			'Data Migration & ETL: Engineered custom Python and SQL data migration scripts to extract, format, and load legacy data into modern systems.',
		],
		technologies: [
			'Next.js',
			'React',
			'TypeScript',
			'Python',
			'SQL',
			'Vercel',
			'Tailwind CSS',
			'Shopify',
		],
	},
	{
		company: 'Cisco',
		role: 'Software Engineer',
		period: 'December 2021 - June 2024',
		location: 'Spring, TX',
		current: false,
		summary:
			'Engineered scalable enterprise administration features within Cisco Control Hub for the Webex Calling product ecosystem.',
		highlights: [
			'Enterprise Frontend: Developed scalable enterprise administration features for Cisco Control Hub using Angular and TypeScript.',
			'Quality Assurance & CI/CD: Engineered Cypress end-to-end testing suites and monitored Jenkins CI/CD deployment pipelines.',
			'Platform Reliability & Agile: Maintained platform uptime using Kibana and PagerDuty; partnered across cross-functional Agile teams delivering features via Jira and Confluence.',
		],
		technologies: [
			'Angular',
			'TypeScript',
			'Cypress',
			'Jenkins',
			'Kibana',
			'PagerDuty',
			'Agile/Scrum',
			'Jira',
			'Confluence',
		],
	},
	{
		company: 'Cisco',
		role: 'Broadcast Camera Operator, Video Playback & Technical Director',
		period: 'June 2013 - December 2021',
		location: 'San Jose, CA',
		current: false,
		summary:
			'Operated cameras for live studio broadcasts and executive events, along with video playback and Technical Director (TD) operations.',
		highlights: [
			'Broadcast & Technical Operations: Primarily operated cameras for live studio broadcasts and executive events, along with video playback and Technical Director (TD) responsibilities.',
		],
		technologies: [
			'Studio Production',
			'Live Broadcasting',
			'Video Playback',
			'Technical Direction',
			'Multi-Camera Systems',
		],
	},
]

export const projectsData: Project[] = [
	{
		title: 'Tend — Baby Tracker & First Foods',
		category: 'apps',
		badge: 'iOS App • App Store',
		href: 'https://apps.apple.com/app/tend-baby-tracker/id6834921444',
		appStoreUrl: 'https://apps.apple.com/app/tend-baby-tracker/id6834921444',
		description:
			'Native iOS 18+ baby tracker and first-foods log for nursing, bottles, naps, diapers, and 66 starter foods—featuring interactive Lock Screen Live Activities, Siri Shortcuts, and 1-tap iMessage iCloud partner sync with zero logins or ads.',
		image: tendBanner,
		imageFit: 'contain',
		imageBg: '#0D211A',
		tags: [
			'Swift 6',
			'SwiftUI',
			'SwiftData',
			'CloudKit',
			'ActivityKit & WidgetKit',
			'App Intents & Siri',
			'iOS 18+',
		],
		metrics: 'Live on App Store • Swift 6 & SwiftData • Live Activities, Siri & CloudKit',
		highlights: [
			'Published on the Apple App Store — built natively in Swift 6, SwiftUI, and SwiftData with zero third-party SDKs, zero accounts, and a calm Night Room mode designed for 2 a.m. feeds.',
			'Supports interactive Lock Screen & Dynamic Island Live Activities (pause and switch nursing sides without unlocking), background-safe timers, quiet local feed reminders, and hands-free Siri Shortcuts.',
			'Pairs 1-tap logging and 66 starter foods (covering all Big 9 allergens with age-matched 6m / 9m / 12m+ prep cards) with private iCloud sync and 1-tap iMessage partner sharing across separate Apple IDs.',
		],
		featured: true,
	},
	{
		title: 'Aura — Audiobooks & Podcasts',
		category: 'apps',
		badge: 'iOS App • App Store',
		href: 'https://apps.apple.com/app/aura-audiobooks-podcasts/id6823766817',
		appStoreUrl: 'https://apps.apple.com/app/aura-audiobooks-podcasts/id6823766817',
		githubUrl: 'https://github.com/jeffreyehogg/aura',
		description:
			'Native iOS and watchOS listening app for public-domain audiobooks and podcasts, featuring one-tap offline downloads with auto-cleanup, CarPlay, Siri & WidgetKit integrations, and SwiftData persistence with zero logins or ads.',
		image: auraImg,
		tags: [
			'Swift 6',
			'SwiftUI',
			'SwiftData',
			'AVFoundation',
			'CarPlay & watchOS',
			'WidgetKit & Siri',
			'LibriVox & RSS',
		],
		metrics: 'Live on App Store • Swift 6 Strict Concurrency • iOS, watchOS & CarPlay',
		highlights: [
			'Published on the Apple App Store — architected natively in Swift 6 and SwiftUI across iOS, watchOS, and WidgetKit targets with complete strict concurrency and zero third-party SDK dependencies.',
			'Streams and caches classic public-domain audiobooks (LibriVox / Internet Archive) and open RSS podcasts with one-tap offline downloads, automatic cleanup on completion, and per-show new episode notifications.',
			'Integrates AVPlayer, CarPlay, Apple Watch companion sync (WatchConnectivity), Siri & App Intents, Lock Screen / Dynamic Island controls, Smart Rewind, and 20-second fadeout sleep timers backed by on-device SwiftData.',
		],
		featured: true,
	},
	{
		title: 'AlgoQuest',
		category: 'apps',
		href: 'https://algoquest.jeffhogg.com',
		githubUrl: 'https://github.com/jeffreyehogg/algoquest',
		description:
			'An interactive, gamified algorithm and programming language learning quest powered by a custom 138KB Rust WebAssembly engine, Pyodide WASM, and TypeScript.',
		image: algoquestImg,
		tags: [
			'Rust (WASM)',
			'Next.js 16',
			'React 19',
			'Python WASM (Pyodide)',
			'TypeScript',
			'Web Workers',
			'CodeMirror',
			'Clerk',
		],
		metrics: '138KB Rust WASM Core • 6 Playable Languages • Zero-Server Cost',
		highlights: [
			'Engineered a custom 138KB Rust (`wasm32-unknown-unknown`) core engine that executes a playable Rust track with `rustc[E0384]` borrow/mutability diagnostics, static Clippy linting, and 100k-iteration microsecond stress benchmarks.',
			'Executes untrusted Rust, Python, TypeScript, JavaScript, Ruby, and Lua code entirely client-side inside isolated Web Workers with zero backend compute cost.',
			'Features a custom CodeMirror 6 IDE with real-time AST verification, unit test runners, and Clerk/Zustand XP progression.',
		],
		featured: true,
	},
	{
		title: 'iOS Ship Kit',
		category: 'tools',
		badge: 'Open Source • Template',
		href: 'https://github.com/jeffreyehogg/ios-ship-kit',
		githubUrl: 'https://github.com/jeffreyehogg/ios-ship-kit',
		description:
			'AI-agent-native template, App Review preflight linter, automated 9:41 screenshot framer, and zero-dependency App Store Connect API toolkit for shipping SwiftUI apps with XcodeGen & Xcode Cloud.',
		image: iosShipKitImg,
		tags: ['Swift 6', 'XcodeGen', 'Xcode Cloud', 'App Store Connect API', 'Python', 'AI Agents'],
		metrics: 'Zero Dependencies • Preflight Linter • Automated Screenshots & ASC API',
		highlights: [
			'Extracted from shipping 3 native SwiftUI apps (Aura, Tend, AlgoQuest) — combines declarative XcodeGen (`project.yml`), `AGENTS.md`, `APP_STORE.md`, and a drop-in AI agent skill (`SKILL.md`).',
			'Zero-dependency Python + macOS `openssl`/`sips` toolchain: validates metadata limits, Guideline 2.3.7 pricing rules, multi-target versions, privacy manifests, and syncs directly with App Store Connect API v1.',
			'Automates clean `9:41` Simulator UI test captures and native macOS CoreGraphics framing into alpha-free RGB PNGs (`6.9"`, `6.7"`, `6.3"`).',
		],
		featured: true,
	},
	{
		title: 'AutoDBA',
		category: 'tools',
		href: 'https://autodba.jeffhogg.com',
		githubUrl: 'https://github.com/jeffreyehogg/autodba',
		description:
			'Zero-DB-connection SQL optimizer, async incident triage engine, and MCP server (uvx autodba-mcp). Rewrites slow queries, generates non-blocking index DDL, and triages DB telemetry without database credentials.',
		image: autodbaImg,
		tags: ['MCP Server', 'Python', 'FastAPI', 'sqlglot', 'Next.js', 'PostgreSQL'],
		metrics: 'MCP Server • Async Incident Triage • Zero DB Connection',
		highlights: [
			'Published on PyPI (`uvx autodba-mcp`) alongside a Next.js web dashboard and FastAPI async triage backend.',
			'Parses and rewrites complex SQL ASTs across PostgreSQL, MySQL, and MS SQL Server dialects using `sqlglot` without connecting to production databases.',
			'Generates non-blocking `CREATE INDEX CONCURRENTLY` DDL, execution plan diagnostics, and `202 Accepted` incident triage with Slack/Discord alerts.',
		],
		featured: true,
	},
	{
		title: 'Texas Tint Plus',
		category: 'apps',
		href: 'https://texastint.com',
		githubUrl: 'https://github.com/jeffreyehogg/texas-tint',
		description:
			'Commercial and residential window film platform for a Houston-area business, featuring an interactive quote estimator and service catalog.',
		image: texasTintImg,
		tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
		metrics: 'Production Client Platform • Interactive Quote Estimator • Local SEO',
		highlights: [
			'Engineered and launched for a Houston-area commercial and residential window film provider to streamline customer lead capture.',
			'Includes an interactive tint shade and energy-savings estimator tailored to automotive, residential, and commercial specs.',
			'Configured with structured JSON-LD local business schema and fast static generation for top regional search performance.',
		],
		featured: false,
	},
	{
		title: 'Vision Integrated Systems',
		category: 'apps',
		href: 'https://vision-texas.com/',
		description:
			'Corporate website for a commercial security and audio-visual provider, designed for fast load times and clean presentation across all devices.',
		image: visionImg,
		tags: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'],
		metrics: 'Enterprise Security & AV • Sub-Second Page Loads • Lead Routing',
		highlights: [
			'Designed and deployed for a commercial physical security, access control, and enterprise AV integration company.',
			'Showcases commercial case studies, partner certifications, and service verticals with a high-contrast, modern aesthetic.',
			'Built on Next.js and Vercel edge network for instant mobile and desktop performance.',
		],
		featured: false,
	},
	{
		title: 'Developer Portfolio (jeffhogg.com)',
		category: 'tools',
		badge: 'Astro 5 • Edge',
		href: 'https://www.jeffhogg.com',
		githubUrl: 'https://github.com/jeffreyehogg/portfolio',
		description:
			'Static-first engineering portfolio built with Astro 5, TypeScript, and Tailwind CSS v4 on Cloudflare Workers—shipping zero client framework runtime with Turnstile-protected edge API routes.',
		image: portfolioImg,
		tags: ['Astro 5', 'Cloudflare Workers', 'TypeScript', 'Tailwind CSS v4', 'Turnstile'],
		metrics: '0 KB Client Framework • Cloudflare Workers • Turnstile & Resend',
		highlights: [
			'Prerenders all portfolio, app showcase, privacy, and SEO routes as static HTML served from Cloudflare Workers Static Assets.',
			'Implements native HTML `<dialog>` modals, URL-synced project filtering, and a `⌘K` command palette in lightweight vanilla TypeScript with zero React runtime overhead.',
			'Secures `POST /api/contact` in a standalone ~2 KB gzip Cloudflare Worker with explicit Cloudflare Turnstile `siteverify`, strict TypeScript validation, and Resend REST delivery.',
		],
		featured: false,
	},
	{
		title: 'Webex Control Hub',
		category: 'tools',
		href: 'https://www.webex.com/control-hub.html',
		description:
			'Enterprise management portal for IT administrators to manage users, devices, and calling services across Cisco’s Webex ecosystem.',
		image: controlhubImg,
		tags: ['Angular', 'TypeScript', 'Cypress', 'Jenkins', 'Enterprise'],
		metrics: 'Global Enterprise Scale • Webex Calling Admin • E2E Cypress Suites',
		highlights: [
			'Developed scalable enterprise administration workflows for Cisco Webex Calling inside Control Hub using Angular and TypeScript.',
			'Engineered automated Cypress end-to-end regression test suites integrated with Jenkins CI/CD pipelines.',
			'Monitored production telemetry and maintained high availability using Kibana log analytics and PagerDuty incident workflows.',
		],
		featured: false,
	},
]

export const skillsData: SkillCategory[] = [
	{
		category: 'Languages & Frameworks',
		list: 'TypeScript, JavaScript, HTML, CSS, Swift 6 (SwiftUI / SwiftData), Rust (WebAssembly), Node.js, React, Next.js, Angular, Python, Tailwind CSS',
	},
	{
		category: 'Databases & DevOps',
		list: 'Microsoft SQL Server, MySQL, PostgreSQL, Docker, GitHub Actions, CI/CD, Git, Vercel',
	},
	{
		category: 'Tools & Practices',
		list: 'REST APIs, iOS / App Store Connect, Jira, Confluence, Kibana, Jenkins, PagerDuty, Agile/Scrum',
	},
]

export const educationData: EducationItem[] = [
	{
		school: 'UC Berkeley Extension',
		degree: 'Certificate, Full-Stack Web Development (Jun – Dec 2020)',
	},
	{
		school: 'San Francisco State University',
		degree: 'B.A. in Broadcast & Electronic Communication Arts (2010 – 2012)',
	},
	{
		school: 'Napa Valley College',
		degree: 'A.S. in Broadcast Engineering (2007 – 2009)',
	},
]

export const trustedCompaniesData: CompanyLogo[] = [
	{
		name: 'TWFG Insurance',
		organization: 'TWFG Insurance',
		imageUrl: '/images/logos/twfg.svg',
		width: 150,
		height: 60,
		role: 'Software Engineer',
		period: '2026 – Present',
		badge: 'Enterprise Insurance Systems & Web',
		impact:
			'Engineering full-stack enterprise web applications, backend API integrations, and relational database systems for The Woodlands Financial Group.',
		current: true,
	},
	{
		name: 'LGI Homes',
		organization: 'LGI Homes',
		imageUrl: '/images/logos/lgi-homes.svg',
		width: 150,
		height: 60,
		role: 'Web & Data Administrator',
		period: '2026',
		badge: 'Full-Stack Web, Middleware & SQL DBA',
		impact:
			'Built full-stack internal web features, Node.js/TypeScript API middleware, Docker/Nginx/GitHub Actions CI/CD deployments, and MS SQL Server & MySQL query tuning.',
		current: false,
	},
	{
		name: 'Cisco',
		organization: 'Cisco',
		imageUrl: ciscoLogo,
		width: 140,
		height: 60,
		role: 'Software Engineer',
		period: '2021 – 2024',
		badge: 'Webex Calling • Control Hub',
		impact:
			'Engineered enterprise administration features in Angular & TypeScript, Cypress E2E regression suites, Jenkins pipelines, and Kibana/PagerDuty operations (at Cisco since 2013).',
		current: false,
	},
]

export const broadcastData: BroadcastProfile = {
	years: '10+ Years Live TV',
	summary:
		'Outside of software engineering, I have spent over a decade on live television crews—shooting NBA, MLB, NFL, NHL, MLS, and NCAA broadcasts across Houston and the San Francisco Bay Area.',
	roles: [
		'Broadcast Camera Operator',
		'Technical Director (TD)',
		'Jumbotron Director',
		'Video Playback',
	],
	networks: [
		'ESPN',
		'FOX',
		'NBC Sports',
		'CBS',
		'Apple TV / MLS Season Pass',
		'Space City Home Network',
		'NBC Sports Bay Area',
		'Pac-12 Network',
	],
	highlights: [
		{
			event: 'Super Bowl 50',
			detail: 'Denver Broncos vs. Carolina Panthers at Levi’s Stadium',
			role: 'Broadcast Production Crew',
		},
		{
			event: '5 Consecutive NBA Finals',
			detail: 'Golden State Warriors championship runs (2015–2019)',
			role: 'Camera Operator',
		},
		{
			event: '2012–2020 San Francisco Giants Season',
			detail: 'San Francisco Giants 2012 & 2014 World Series Championship runs',
			role: 'Broadcast Production',
		},
	],
	teamsByLeague: [
		{
			league: 'NBA',
			teams: ['Houston Rockets', 'Golden State Warriors', 'Sacramento Kings'],
		},
		{
			league: 'MLB',
			teams: ['Houston Astros', 'San Francisco Giants', 'Oakland Athletics'],
		},
		{
			league: 'NFL',
			teams: ['Houston Texans', 'San Francisco 49ers', 'Oakland Raiders'],
		},
		{
			league: 'NHL',
			teams: ['San Jose Sharks'],
		},
		{
			league: 'MLS & NWSL',
			teams: ['Houston Dynamo', 'Houston Dash', 'San Jose Earthquakes'],
		},
		{
			league: 'NCAA',
			teams: [
				'Stanford',
				'Cal',
				'University of Houston',
				'University of San Francisco',
				"St. Mary's",
				'San Jose State',
				'Texas A&M',
				'Sam Houston State',
			],
		},
	],
	bridgePoints: [
		{
			broadcast: 'Zero-retry live television',
			software: 'Calm production incident triage, CI/CD checks, and uptime discipline',
		},
		{
			broadcast: 'Multi-camera Technical Direction',
			software: 'Clean API orchestration, middleware routing, and state management',
		},
		{
			broadcast: 'Broadcast Engineering degree',
			software: 'Systems thinking from physical signal chains to SQL and Swift',
		},
	],
}