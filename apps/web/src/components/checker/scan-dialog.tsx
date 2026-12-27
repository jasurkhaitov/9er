"use client"

import { ImagePlusIcon, ScanTextIcon } from "lucide-react"
import { useState } from "react"
import type { ScanTarget } from "types"

import { ImageField, imageRules } from "@/components/checker/image-field"
import { PendingNotice } from "@/components/checker/pending-notice"
import { Button } from "@/components/ui/button"
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog"
import { scanText } from "@/lib/scan-text"

const descriptions: Record<ScanTarget, { photo: string; note: string }> = {
	essay: {
		photo: "Add a photo of a handwritten or printed essay.",
		note: "Your mistakes stay as they are. Read the text after the scan.",
	},
	question: {
		photo: "Add a photo or a screenshot of the question.",
		note: "Compare the text with your photo before you check your essay.",
	},
}

const photoProblems = [
	"NO_TEXT",
	"UNREADABLE_PHOTO",
	"INVALID_INPUT",
	"TOO_LARGE",
]

type ScanDialogProps = {
	target: ScanTarget
	onScan: (text: string) => void
}

export function ScanDialog({ target, onScan }: ScanDialogProps) {
	const [open, setOpen] = useState(false)
	const [image, setImage] = useState<File | null>(null)
	const [failure, setFailure] = useState<{
		message: string
		needsNewPhoto: boolean
	} | null>(null)
	const [pending, setPending] = useState(false)

	function handleOpenChange(nextOpen: boolean) {
		if (!pending) setOpen(nextOpen)
	}

	function handleImageChange(file: File | null) {
		setFailure(null)
		setImage(file)
	}

	async function handleScan() {
		if (!image) return
		setFailure(null)
		setPending(true)
		const response = await scanText(image, target)
		setPending(false)

		if ("errors" in response) {
			return setFailure({
				message: response.errors.join(" "),
				needsNewPhoto: photoProblems.includes(response.code ?? ""),
			})
		}
		setOpen(false)
		onScan(response.text)
	}

	return (
		<Dialog open={open} onOpenChange={handleOpenChange}>
			<DialogTrigger
				render={
					<Button variant='outline' size='lg' className='text-ink-muted' />
				}
			>
				<ScanTextIcon />
				Scan
			</DialogTrigger>
			<DialogContent closable={!pending}>
				{pending ? (
					<PendingNotice
						title={`Reading your ${target}`}
						text='This can take a minute. Please keep this page open.'
					/>
				) : (
					<>
						<DialogTitle>Scan your {target}</DialogTitle>
						<p className='text-ink-muted'>
							{descriptions[target].photo} It can be {imageRules}.
						</p>
						<ImageField
							label={`Photo of your ${target}`}
							value={image}
							onChange={handleImageChange}
							problem={failure?.message}
						/>
						{!failure && (
							<p className='text-caption text-ink-muted'>
								{descriptions[target].note}
							</p>
						)}
						{failure?.needsNewPhoto ? (
							<Button size='panel' onClick={() => handleImageChange(null)}>
								<ImagePlusIcon />
								Choose another photo
							</Button>
						) : (
							<Button size='panel' disabled={!image} onClick={handleScan}>
								<ScanTextIcon />
								{failure ? "Try again" : "Get the text"}
							</Button>
						)}
					</>
				)}
			</DialogContent>
		</Dialog>
	)
}
