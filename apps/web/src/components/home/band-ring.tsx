const MAX_BAND = 9

export function BandRing({ band }: { band: number }) {
	return (
		<div className='relative grid size-16 shrink-0 place-items-center'>
			<svg
				viewBox='0 0 64 64'
				className='absolute inset-0 -rotate-90 fill-none stroke-4'
				aria-hidden
			>
				<circle className='stroke-line' cx='32' cy='32' r='29' />
				<circle
					className='stroke-brand'
					cx='32'
					cy='32'
					r='29'
					pathLength={MAX_BAND}
					strokeDasharray={`${band} ${MAX_BAND}`}
				/>
			</svg>
			<span className='text-title'>
				<span className='sr-only'>Band </span>
				{band.toFixed(1)}
			</span>
		</div>
	)
}
