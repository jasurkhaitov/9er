"use client"

import { Select as SelectPrimitive } from "@base-ui/react/select"
import { CheckIcon, ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Select<Value>(props: SelectPrimitive.Root.Props<Value>) {
	return <SelectPrimitive.Root {...props} />
}

function SelectLabel({
	className,
	...props
}: Omit<SelectPrimitive.Label.Props, "className"> & { className?: string }) {
	return (
		<SelectPrimitive.Label
			data-slot='select-label'
			className={cn("text-label", className)}
			{...props}
		/>
	)
}

function SelectTrigger({
	className,
	placeholder,
	...props
}: Omit<SelectPrimitive.Trigger.Props, "className" | "children"> & {
	className?: string
	placeholder?: string
}) {
	return (
		<SelectPrimitive.Trigger
			data-slot='select-trigger'
			className={cn(
				"group/select flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-control border bg-surface px-3 text-caption text-ink focus-visible:border-brand focus-visible:outline-none data-placeholder:text-ink-faint data-popup-open:border-brand aria-invalid:border-danger",
				className
			)}
			{...props}
		>
			<SelectPrimitive.Value className='truncate' placeholder={placeholder} />
			<SelectPrimitive.Icon className='shrink-0 text-ink-muted'>
				<ChevronDownIcon className='size-5 transition-[rotate] duration-200 group-data-popup-open/select:rotate-180 motion-reduce:transition-none' />
			</SelectPrimitive.Icon>
		</SelectPrimitive.Trigger>
	)
}

function SelectContent({
	className,
	children,
	...props
}: Omit<SelectPrimitive.Popup.Props, "className"> & { className?: string }) {
	return (
		<SelectPrimitive.Portal>
			<SelectPrimitive.Positioner
				sideOffset={4}
				alignItemWithTrigger={false}
				className='z-50'
			>
				<SelectPrimitive.Popup
					data-slot='select-content'
					className={cn(
						"max-h-(--available-height) w-(--anchor-width) origin-(--transform-origin) overflow-y-auto rounded-panel border bg-popover p-1 text-popover-foreground shadow-panel transition-[opacity,scale] duration-200 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
						className
					)}
					{...props}
				>
					<SelectPrimitive.List>{children}</SelectPrimitive.List>
				</SelectPrimitive.Popup>
			</SelectPrimitive.Positioner>
		</SelectPrimitive.Portal>
	)
}

function SelectItem({
	className,
	children,
	...props
}: Omit<SelectPrimitive.Item.Props, "className"> & { className?: string }) {
	return (
		<SelectPrimitive.Item
			data-slot='select-item'
			className={cn(
				"flex h-10 cursor-pointer items-center justify-between gap-2 rounded-control px-3 text-caption outline-none select-none data-highlighted:bg-hover",
				className
			)}
			{...props}
		>
			<SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
			<SelectPrimitive.ItemIndicator>
				<CheckIcon className='size-5 text-brand' />
			</SelectPrimitive.ItemIndicator>
		</SelectPrimitive.Item>
	)
}

export { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger }
