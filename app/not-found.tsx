import Link from 'next/link'

export default function NotFound() {
	return (
		<main className='grow flex flex-col justify-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 bg-canvas'>
			<div className='py-36'>
				<div className='text-center'>
					<p className='font-mono text-xs text-accent'>
						404
					</p>
					<h1 className='mt-3 text-4xl font-semibold text-ink tracking-[-0.03em] sm:text-5xl'>
						Page not found
					</h1>
					<p className='mt-3 text-base text-ink-secondary'>
						The requested page could not be found.
					</p>
					<div className='mt-7'>
						<Link
							href='/'
							className='inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[var(--primary-btn-bg)] hover:bg-accent text-[var(--primary-btn-text)] hover:text-white text-sm font-medium transition-colors'
						>
							Go back home <span aria-hidden='true'>&rarr;</span>
						</Link>
					</div>
				</div>
			</div>
		</main>
	)
}
