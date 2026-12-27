import { cn } from "@/lib/utils"

const DOT_COUNT = 8
const FAINTEST_DOT = 0.15

const dots = Array.from({ length: DOT_COUNT }, (_, index) => ({
	angle: (index * 360) / DOT_COUNT,
	opacity: FAINTEST_DOT + (index * (1 - FAINTEST_DOT)) / (DOT_COUNT - 1),
}))

export function DotsSpinner({ className }: { className?: string }) {
	return (
		<svg
			viewBox='0 0 48 48'
			className={cn("size-14 animate-spin fill-brand", className)}
			aria-hidden
		>
			{dots.map(({ angle, opacity }) => (
				<circle
					key={angle}
					cx={24}
					cy={6}
					r={4}
					opacity={opacity}
					transform={`rotate(${angle} 24 24)`}
				/>
			))}
		</svg>
	)
}
