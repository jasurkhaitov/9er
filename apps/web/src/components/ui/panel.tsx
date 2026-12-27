import { cn } from "@/lib/utils"

type PanelProps<Tag extends React.ElementType> = {
	as?: Tag
} & React.ComponentProps<Tag>

export function Panel<Tag extends React.ElementType = "div">({
	as,
	className,
	...props
}: PanelProps<Tag>) {
	const Component: React.ElementType = as ?? "div"

	return (
		<Component
			className={cn("rounded-panel border bg-surface shadow-panel", className)}
			{...props}
		/>
	)
}
