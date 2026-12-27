"use client"

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function Dialog(props: DialogPrimitive.Root.Props) {
	return <DialogPrimitive.Root {...props} />
}

function DialogTrigger(props: DialogPrimitive.Trigger.Props) {
	return <DialogPrimitive.Trigger data-slot='dialog-trigger' {...props} />
}

function DialogContent({
	className,
	children,
	closable = true,
	...props
}: DialogPrimitive.Popup.Props & { closable?: boolean }) {
	return (
		<DialogPrimitive.Portal>
			<DialogPrimitive.Backdrop
				data-slot='dialog-overlay'
				className='fixed inset-0 z-50 bg-scrim transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0'
			/>
			<DialogPrimitive.Viewport className='fixed inset-0 z-50 grid place-items-center p-4'>
				<DialogPrimitive.Popup
					data-slot='dialog-content'
					className={cn(
						"relative grid max-h-full w-full max-w-md gap-6 overflow-y-auto rounded-panel border bg-popover p-6 text-popover-foreground shadow-panel transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0",
						className
					)}
					{...props}
				>
					{children}
					{closable && (
						<DialogPrimitive.Close
							render={
								<Button
									variant='ghost'
									size='icon'
									className='absolute top-5.5 right-5.5'
									aria-label='Close'
								/>
							}
						>
							<XIcon />
						</DialogPrimitive.Close>
					)}
				</DialogPrimitive.Popup>
			</DialogPrimitive.Viewport>
		</DialogPrimitive.Portal>
	)
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
	return (
		<DialogPrimitive.Title
			data-slot='dialog-title'
			className={cn("text-title", className)}
			{...props}
		/>
	)
}

export { Dialog, DialogContent, DialogTitle, DialogTrigger }
