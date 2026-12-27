"use client"

import { createContext, use, useState } from "react"

type SelectedMistake = {
	selected: number | null
	select: (mistake: number) => void
}

const SelectedMistakeContext = createContext<SelectedMistake>({
	selected: null,
	select: () => {},
})

export const getMistakeId = (mistake: number) => `mistake-${mistake + 1}`

export function SelectedMistakeProvider({
	children,
}: {
	children: React.ReactNode
}) {
	const [selected, setSelected] = useState<number | null>(null)

	function select(mistake: number) {
		setSelected(mistake)
		const element = document.getElementById(getMistakeId(mistake))
		element?.scrollIntoView()
		element?.focus({ preventScroll: true })
	}

	return (
		<SelectedMistakeContext value={{ selected, select }}>
			{children}
		</SelectedMistakeContext>
	)
}

export const useSelectedMistake = () => use(SelectedMistakeContext)
