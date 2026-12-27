import { cn } from "@/lib/utils"

export function EssayTextarea({
	className,
	...props
}: React.ComponentProps<"textarea">) {
	return (
		<textarea
			spellCheck={false}
			className={cn(
				"block min-h-0 w-full flex-1 resize-none bg-transparent p-4 text-body text-ink placeholder:text-ink-faint focus-visible:outline-none @3xl:p-6",
				className
			)}
			{...props}
		/>
	)
}
