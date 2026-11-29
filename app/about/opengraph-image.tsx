import { ImageResponse } from 'next/og'

export const runtime = 'nodejs'
export const alt = 'Jeff Hogg | Career Experience & Technical Depth'
export const size = {
	width: 1200,
	height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
	return new ImageResponse(
		(
			<div
				style={{
					background: '#F8F9FB',
					width: '100%',
					height: '100%',
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'space-between',
					padding: '60px 72px',
					fontFamily: 'system-ui, -apple-system, sans-serif',
					position: 'relative',
				}}
			>
				<div
					style={{
						position: 'absolute',
						top: 0,
						left: 0,
						right: 0,
						height: '5px',
						background: '#1D4ED8',
					}}
				/>

				{/* Top Header */}
				<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
					<div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
						<div
							style={{
								width: '42px',
								height: '42px',
								borderRadius: '10px',
								background: '#0B1220',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								color: '#F8F9FB',
								fontSize: '18px',
								fontWeight: 700,
							}}
						>
							JH
						</div>
						<div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '19px', fontFamily: 'monospace' }}>
							<span style={{ color: '#0B1220', fontWeight: 600 }}>jeffhogg.com</span>
							<span style={{ color: '#CBD5E1' }}>/</span>
							<span style={{ color: '#1D4ED8' }}>about</span>
						</div>
					</div>

					<div
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: '10px',
							padding: '8px 18px',
							borderRadius: '10px',
							background: '#FFFFFF',
							border: '1px solid #E2E8F0',
							color: '#334155',
							fontSize: '16px',
							fontFamily: 'monospace',
						}}
					>
						<div
							style={{
								width: '9px',
								height: '9px',
								borderRadius: '50%',
								background: '#059669',
							}}
						/>
						<span>Software Engineer • The Woodlands, TX</span>
					</div>
				</div>

				{/* Center Content */}
				<div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
					<h1
						style={{
							fontSize: '68px',
							fontWeight: 700,
							color: '#0B1220',
							margin: 0,
							letterSpacing: '-0.035em',
							lineHeight: 1.05,
						}}
					>
						Career Experience &amp; Background
					</h1>
					<p
						style={{
							fontSize: '26px',
							color: '#475569',
							margin: '4px 0 0 0',
							lineHeight: 1.4,
							maxWidth: '940px',
						}}
					>
						Full-stack web engineering, API middleware, distributed SQL databases, and automated CI/CD infrastructure.
					</p>
				</div>

				{/* Bottom Highlight Chips */}
				<div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
					{[
						'TWFG Insurance (Software Engineer)',
						'LGI Homes (Web & Data)',
						'Cisco (Control Hub)',
						'MS SQL & MySQL',
						'Docker & CI/CD',
					].map((item) => (
						<div
							key={item}
							style={{
								padding: '8px 16px',
								borderRadius: '8px',
								background: '#FFFFFF',
								border: '1px solid #E2E8F0',
								color: '#334155',
								fontSize: '16px',
								fontFamily: 'monospace',
							}}
						>
							{item}
						</div>
					))}
				</div>
			</div>
		),
		{
			...size,
		}
	)
}
