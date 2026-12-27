import { Panel } from "@/components/ui/panel"
import { cn } from "@/lib/utils"

export function SplitPanel({
	className,
	...props
}: React.ComponentProps<"section">) {
	return (
		<Panel
			as='section'
			className={cn("@container flex flex-col overflow-hidden", className)}
			{...props}
		/>
	)
}

export function SplitPanelHeader({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"grid h-13 shrink-0 items-center justify-items-center border-b @3xl:h-14 @3xl:grid-cols-5 @3xl:*:first:col-span-2 @3xl:*:last:col-span-3",
				className
			)}
			{...props}
		/>
	)
}

export function SplitPanelBody({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"flex flex-1 flex-col @3xl:grid @3xl:grid-cols-5 @3xl:grid-rows-1",
				className
			)}
			{...props}
		/>
	)
}

export function SplitPanelPane({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"flex min-w-0 flex-col not-first:border-t @3xl:first:col-span-2 @3xl:last:col-span-3 @3xl:not-first:border-t-0 @3xl:not-first:border-l",
				className
			)}
			{...props}
		/>
	)
}

export function SplitPanelFooter({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"flex h-17 shrink-0 items-center px-3 text-caption whitespace-nowrap text-ink-muted",
				className
			)}
			{...props}
		/>
	)
}
