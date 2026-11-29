'use client'

import { useState, useEffect } from 'react'
import { ArrowUpIcon } from '@heroicons/react/24/solid'

export default function ScrollToTop() {
	const [show, setShow] = useState(false)

	useEffect(() => {
		const onScroll = () => setShow(window.scrollY > 500)
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	if (!show) return null

	return (
		<button
			type='button'
			onClick={() =>
				window.scrollTo({
					top: 0,
					behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
						? 'auto'
						: 'smooth',
				})
			}
			className='fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 p-2.5 rounded-lg bg-surface/95 backdrop-blur-md border border-line text-ink-secondary hover:text-ink hover:border-line-strong transition-colors duration-200 shadow-sm cursor-pointer animate-fade-up active:scale-95'
			aria-label='Scroll to top'
		>
			<ArrowUpIcon className='w-4 h-4' />
		</button>
	)
}
