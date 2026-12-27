"use client"

import { CommandIcon, SettingsIcon } from "lucide-react"
import { useEffect, useState } from "react"

import {
	NavItemContent,
	navFadeClass,
	navItemClass,
} from "@/components/layout/nav-item"
import { ThemePicker } from "@/components/layout/theme-picker"
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

export function SettingsDialog() {
	const [open, setOpen] = useState(false)

	useEffect(() => {
		function handleKeyDown(event: KeyboardEvent) {
			if (event.code !== "Comma" || !(event.ctrlKey || event.metaKey)) return
			event.preventDefault()
			setOpen(true)
		}

		window.addEventListener("keydown", handleKeyDown)
		return () => window.removeEventListener("keydown", handleKeyDown)
	}, [])

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger
				aria-keyshortcuts='Control+, Meta+,'
				className={cn(navItemClass, "cursor-pointer")}
			>
				<NavItemContent icon={SettingsIcon} label='Settings' />
				<kbd
					aria-hidden
					className={cn(
						"ml-auto flex items-center gap-1 font-sans text-body text-ink-muted",
						navFadeClass
					)}
				>
					<CommandIcon className='size-4' />+ ,
				</kbd>
			</DialogTrigger>
			<DialogContent>
				<DialogTitle>Settings</DialogTitle>
				<ThemePicker />
			</DialogContent>
		</Dialog>
	)
}
