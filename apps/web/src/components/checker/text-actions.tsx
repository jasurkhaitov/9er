"use client"

import { ClipboardPasteIcon } from "lucide-react"
import { useState } from "react"
import type { ScanTarget } from "types"

import { ScanDialog } from "@/components/checker/scan-dialog"
import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field-error"

type TextActionsProps = {
	target: ScanTarget
	onText: (text: string) => void
}

export function TextActions({ target, onText }: TextActionsProps) {
	const [error, setError] = useState<string | null>(null)

	async function handlePaste() {
		try {
			const text = await navigator.clipboard.readText()
			if (text.trim()) onText(text)
			else setError(`There is no text to paste. Copy your ${target} first.`)
		} catch {
			setError(
				"Your browser blocked pasting. Click the field and press Ctrl + V or ⌘ + V."
			)
		}
	}

	return (
		<div className='grid gap-2'>
			<div className='flex gap-2'>
				<Button
					variant='outline'
					size='lg'
					className='text-ink-muted'
					onClick={handlePaste}
				>
					<ClipboardPasteIcon />
					Paste
				</Button>
				<ScanDialog target={target} onScan={onText} />
			</div>
			<FieldError>{error}</FieldError>
		</div>
	)
}
