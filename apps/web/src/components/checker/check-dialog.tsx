"use client"

import { CircleAlertIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import type { Mismatch, ResultType } from "types"

import { CheckButton } from "@/components/checker/check-button"
import { MismatchNotice } from "@/components/checker/mismatch-notice"
import { PendingNotice } from "@/components/checker/pending-notice"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { findMismatches } from "@/lib/find-mismatches"
import { submitCheck, type CheckInput } from "@/lib/submit-check"

const options: { value: ResultType; title: string; text: string }[] = [
	{
		value: "detailed",
		title: "Detailed result",
		text: "Your scores, mistakes and advice.",
	},
	{
		value: "score",
		title: "Just the score",
		text: "Your overall and criteria scores.",
	},
]

const isSameInput = (a: CheckInput | null, b: CheckInput) =>
	a !== null &&
	a.questionType === b.questionType &&
	a.question === b.question &&
	a.image === b.image &&
	a.essay === b.essay

type CheckDialogProps = {
	input: CheckInput
	onValidate: () => boolean
	onFail: () => void
}

export function CheckDialog({
	input,
	onValidate,
	onFail,
}: CheckDialogProps) {
	const router = useRouter()
	const [open, setOpen] = useState(false)
	const [errors, setErrors] = useState<string[]>([])
	const [pending, setPending] = useState(false)
	const [matching, setMatching] = useState(false)
	const [match, setMatch] = useState<{
		input: CheckInput
		mismatches: Mismatch[]
	} | null>(null)
	const buttonRef = useRef<HTMLButtonElement>(null)
	const currentInput = useRef<CheckInput>(null)

	useEffect(() => {
		currentInput.current = input
		return () => {
			currentInput.current = null
		}
	}, [input])

	const mismatches = match?.mismatches ?? []

	function openDialog() {
		setErrors([])
		setOpen(true)
	}

	function handleOpenChange(nextOpen: boolean) {
		if (!pending) setOpen(nextOpen)
	}

	async function handleCheck() {
		if (!onValidate()) return
		if (match && isSameInput(match.input, input)) return openDialog()

		setMatching(true)
		const found = await findMismatches(input)
		setMatching(false)

		if (!isSameInput(currentInput.current, input)) return
		setMatch(found && { input, mismatches: found })
		openDialog()
		if (!found) onFail()
	}

	function handleContinue() {
		setMatch({ input, mismatches: [] })
	}

	async function handleChoose(resultType: ResultType) {
		setErrors([])
		setPending(true)
		const response = await submitCheck(input, resultType)
		setPending(false)

		if ("errors" in response) {
			setErrors(response.errors)
			return onFail()
		}
		setOpen(false)
		router.push(`/writing/checker/result?id=${response.id}`)
	}

	return (
		<Dialog open={open} onOpenChange={handleOpenChange}>
			<CheckButton ref={buttonRef} loading={matching} onClick={handleCheck} />
			<DialogContent closable={!pending} finalFocus={buttonRef}>
				{!pending && (
					<DialogTitle>
						{mismatches.length > 0
							? "Something doesn’t match"
							: "What do you want to get?"}
					</DialogTitle>
				)}
				{mismatches.length > 0 ? (
					<MismatchNotice
						mismatches={mismatches}
						onBack={() => setOpen(false)}
						onContinue={handleContinue}
					/>
				) : pending ? (
					<PendingNotice
						title='Checking your essay'
						text='This can take a minute or two. Please keep this page open.'
					/>
				) : (
					<div className='grid gap-3'>
						{errors.length > 0 && (
							<div
								role='alert'
								className='flex items-center gap-3 rounded-panel bg-danger-tint p-4 text-caption'
							>
								<CircleAlertIcon
									className='size-5 shrink-0 text-danger'
									aria-hidden
								/>
								<ul className='grid gap-1'>
									{errors.map(error => (
										<li key={error}>{error}</li>
									))}
								</ul>
							</div>
						)}
						{options.map(({ value, title, text }) => (
							<button
								key={value}
								type='button'
								onClick={() => handleChoose(value)}
								className='grid cursor-pointer gap-1 rounded-panel border p-4 text-left outline-none hover:bg-hover focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'
							>
								<span className='text-action-text'>{title}</span>
								<span className='text-caption text-ink-muted'>{text}</span>
							</button>
						))}
					</div>
				)}
			</DialogContent>
		</Dialog>
	)
}
