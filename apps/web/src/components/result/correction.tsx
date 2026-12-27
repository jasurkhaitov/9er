import { cn } from "@/lib/utils"

type CorrectionProps = {
	id?: string
	selected?: boolean
	label?: string
	quote: string
	replacement: string
	explanation: string
}

export function Correction({
	id,
	selected,
	label,
	quote,
	replacement,
	explanation,
}: CorrectionProps) {
	return (
		<li
			id={id}
			tabIndex={id ? -1 : undefined}
			className={cn(
				"grid scroll-m-4 gap-2 rounded-control border p-4 wrap-break-word outline-none",
				selected && "border-amber bg-canvas"
			)}
		>
			{label && <p className='text-label'>{label}</p>}
			<p className='text-caption text-ink-muted'>
				<del>{quote}</del>
			</p>
			<p className='text-action-text'>{replacement}</p>
			<p className='text-caption text-ink-muted'>{explanation}</p>
		</li>
	)
}
