"use client"

import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field"
import type { Ref } from "react"

import { cn } from "@/lib/utils"

export function OTPField({
	className,
	length,
	inputRef,
	autoFocus,
	...props
}: Omit<OTPFieldPrimitive.Root.Props, "className" | "children"> & {
	className?: string
	inputRef?: Ref<HTMLInputElement>
}) {
	return (
		<OTPFieldPrimitive.Root
			length={length}
			className={cn("flex w-full justify-center gap-2", className)}
			{...props}
		>
			{Array.from({ length }, (_, index) => (
				<OTPFieldPrimitive.Input
					key={index}
					ref={index === 0 ? inputRef : undefined}
					autoFocus={autoFocus && index === 0}
					aria-label={`Digit ${index + 1}`}
					className='h-14 w-full max-w-13 min-w-0 rounded-control border bg-surface text-center text-2xl font-bold text-ink focus:border-brand focus:outline-none disabled:cursor-not-allowed disabled:bg-sunken disabled:selection:bg-transparent disabled:selection:text-ink'
				/>
			))}
		</OTPFieldPrimitive.Root>
	)
}
