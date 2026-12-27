"use client"

import { UserRoundIcon } from "lucide-react"
import { useState } from "react"

import { NavItemContent, navItemClass } from "@/components/layout/nav-item"
import { Button } from "@/components/ui/button"
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog"
import { FieldError } from "@/components/ui/field-error"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

type ProfileDialogProps = {
	name: string
	phone?: string | null
}

export function ProfileDialog({ name, phone }: ProfileDialogProps) {
	const [leaving, setLeaving] = useState(false)
	const [failed, setFailed] = useState(false)

	async function handleLogOut() {
		setLeaving(true)
		setFailed(false)
		const { error } = await authClient
			.signOut()
			.catch(() => ({ error: true }))
		if (!error) {
			window.location.reload()
			return
		}
		setFailed(true)
		setLeaving(false)
	}

	return (
		<Dialog>
			<DialogTrigger className={cn(navItemClass, "cursor-pointer")}>
				<NavItemContent icon={UserRoundIcon} label='Profile' />
			</DialogTrigger>
			<DialogContent>
				<DialogTitle>Profile</DialogTitle>
				<div className='wrap-break-word'>
					<p className='text-action-text'>{name}</p>
					{phone && <p className='text-ink-muted'>{phone}</p>}
				</div>
				<Button
					variant='action'
					size='control'
					disabled={leaving}
					onClick={handleLogOut}
				>
					Log out
				</Button>
				<FieldError>
					{failed && "We couldn’t log you out. Please try again."}
				</FieldError>
			</DialogContent>
		</Dialog>
	)
}
