"use client"

import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

export function Segmented<Value>({
	className,
	...props
}: Omit<RadioGroup.Props<Value>, "className"> & { className?: string }) {
	return <RadioGroup className={cn("flex", className)} {...props} />
}

export function SegmentedItem<Value>({
	className,
	...props
}: Omit<Radio.Root.Props<Value>, "className"> & { className?: string }) {
	return (
		<Radio.Root
			className={cn(
				"flex h-9 cursor-pointer items-center justify-center gap-2 rounded-control border border-transparent px-3 text-label whitespace-nowrap text-ink-muted data-checked:border-line data-checked:bg-surface data-checked:text-ink data-checked:shadow-tab md:px-4",
				className
			)}
			{...props}
		/>
	)
}
