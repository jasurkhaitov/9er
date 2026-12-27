"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@/lib/utils"

function Tooltip(props: TooltipPrimitive.Root.Props) {
	return <TooltipPrimitive.Root {...props} />
}

function TooltipTrigger(props: TooltipPrimitive.Trigger.Props) {
	return (
		<TooltipPrimitive.Trigger data-slot='tooltip-trigger' delay={0} {...props} />
	)
}

function TooltipContent({
	className,
	...props
}: Omit<TooltipPrimitive.Popup.Props, "className"> & { className?: string }) {
	return (
		<TooltipPrimitive.Portal>
			<TooltipPrimitive.Positioner sideOffset={4} className='z-50'>
				<TooltipPrimitive.Popup
					data-slot='tooltip-content'
					className={cn(
						"rounded-control bg-action px-3 py-1 text-caption text-on-action shadow-panel origin-(--transform-origin) transition-[opacity,scale,translate] duration-200 ease-out data-ending-style:-translate-y-1 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
						className
					)}
					{...props}
				/>
			</TooltipPrimitive.Positioner>
		</TooltipPrimitive.Portal>
	)
}

export { Tooltip, TooltipContent, TooltipTrigger }
