import { cn } from "@/lib/utils"

export function Textarea({
	className,
	...props
}: React.ComponentProps<"textarea">) {
	return (
		<textarea
			className={cn(
				"block w-full resize-none rounded-control border bg-surface px-3 py-2 text-body text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none aria-invalid:border-danger",
				className
			)}
			{...props}
		/>
	)
}
