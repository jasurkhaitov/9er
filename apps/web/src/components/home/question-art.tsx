import type { QuestionKind } from "@/components/home/sample-activity"

const art: Record<QuestionKind, React.ReactNode> = {
	line: (
		<>
			<path className='stroke-ink-faint' d='M12 50 44 44 76 46 108 34' />
			<path className='stroke-brand' d='M12 44 44 34 76 22 108 10' />
		</>
	),
	bar: (
		<>
			<path className='stroke-ink-faint' d='M20 54V34M50 54V24M80 54V40' />
			<path className='stroke-brand' d='M32 54V18M62 54V36M92 54V10' />
		</>
	),
	pie: (
		<>
			<circle className='stroke-ink-faint' cx='60' cy='32' r='20' />
			<path className='stroke-brand' d='M60 12a20 20 0 0 1 17.3 30' />
		</>
	),
	essay: (
		<>
			<path className='stroke-brand' d='M24 14H64' />
			<path className='stroke-ink-faint' d='M24 28H96M24 40H96M24 52H76' />
		</>
	),
}

export function QuestionArt({ kind }: { kind: QuestionKind }) {
	return (
		<svg
			viewBox='0 0 120 64'
			className='h-16 w-full fill-none stroke-4 [stroke-linecap:round] [stroke-linejoin:round]'
			aria-hidden
		>
			{art[kind]}
		</svg>
	)
}
