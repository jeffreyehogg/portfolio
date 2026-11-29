export default function Loading() {
	return (
		<div className='w-full min-h-screen bg-canvas pt-32 sm:pt-40 pb-24'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='grid grid-cols-1 lg:grid-cols-12 gap-16 animate-pulse'>
					<div className='lg:col-span-5 space-y-8'>
						<div className='w-52 h-52 rounded-xl bg-muted mx-auto lg:mx-0' />
						<div className='space-y-4'>
							<div className='h-3 bg-muted rounded w-28' />
							<div className='h-10 bg-muted rounded-lg w-3/4' />
							<div className='space-y-2.5 pt-2'>
								<div className='h-4 bg-muted rounded w-full' />
								<div className='h-4 bg-muted rounded w-5/6' />
								<div className='h-4 bg-muted rounded w-4/5' />
							</div>
						</div>
					</div>
					<div className='lg:col-span-7 space-y-8'>
						{[1, 2, 3].map((i) => (
							<div
								key={i}
								className='rounded-lg bg-surface border border-line p-6 space-y-3'
							>
								<div className='h-5 bg-muted rounded w-1/3' />
								<div className='h-4 bg-muted rounded w-1/4' />
								<div className='h-16 bg-muted rounded mt-2' />
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}
