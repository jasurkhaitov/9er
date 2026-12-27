"use client"

import {
	getMistakeId,
	useSelectedMistake,
} from "@/components/result/selected-mistake"

type MistakeMarkProps = {
	mistake: number
	children: React.ReactNode
}

export function MistakeMark({ mistake, children }: MistakeMarkProps) {
	const { select } = useSelectedMistake()

	function handleKeyDown(event: React.KeyboardEvent) {
		if (event.key !== "Enter" && event.key !== " ") return
		event.preventDefault()
		select(mistake)
	}

	return (
		<span
			role='button'
			tabIndex={0}
			aria-controls={getMistakeId(mistake)}
			onClick={() => select(mistake)}
			onKeyDown={handleKeyDown}
			className='cursor-pointer rounded-box bg-amber-tint box-decoration-clone py-0.5 outline-none hover:ring-2 hover:ring-amber focus-visible:ring-2 focus-visible:ring-amber'
		>
			{children}
		</span>
	)
}
