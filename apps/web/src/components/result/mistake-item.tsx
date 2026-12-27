"use client"

import { Correction } from "@/components/result/correction"
import {
	getMistakeId,
	useSelectedMistake,
} from "@/components/result/selected-mistake"

type MistakeItemProps = Omit<
	React.ComponentProps<typeof Correction>,
	"id" | "selected"
> & { mistake: number }

export function MistakeItem({ mistake, ...props }: MistakeItemProps) {
	const { selected } = useSelectedMistake()

	return (
		<Correction
			id={getMistakeId(mistake)}
			selected={selected === mistake}
			{...props}
		/>
	)
}
