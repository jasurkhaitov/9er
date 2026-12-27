"use client"

import { useRouter } from "next/navigation"
import { startTransition } from "react"

import { ResultMessage } from "@/components/result/result-message"
import { Button } from "@/components/ui/button"

export default function ResultError({ reset }: { reset: () => void }) {
	const router = useRouter()

	function handleRetry() {
		startTransition(() => {
			router.refresh()
			reset()
		})
	}

	return (
		<ResultMessage
			title='We couldn’t open your result'
			text='Your result is saved. Please try again in a moment.'
		>
			<Button size='control' onClick={handleRetry}>
				Try again
			</Button>
		</ResultMessage>
	)
}
