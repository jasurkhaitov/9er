import { cn } from "@/lib/utils"

export function FieldError({
	className,
	children,
	...props
}: React.ComponentProps<"p">) {
	if (!children) return null

	return (
		<p
			role='alert'
			className={cn("text-caption text-danger", className)}
			{...props}
		>
			{children}
		</p>
	)
}
