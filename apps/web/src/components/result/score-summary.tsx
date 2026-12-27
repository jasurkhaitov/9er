"use client"

import type { CheckResult, Criterion } from "types"

import { criteria } from "@/components/result/criteria"
import { SCORE_CARD_ID } from "@/components/result/score-card"
import { Panel } from "@/components/ui/panel"

const shortNames: Record<Criterion, string> = {
	taskResponse: "Task",
	coherence: "Coherence",
	vocabulary: "Vocabulary",
	grammar: "Grammar",
}

type ScoreSummaryProps = Pick<CheckResult, "overall" | "bands" | "sample">

export function ScoreSummary({ overall, bands, sample }: ScoreSummaryProps) {
	function handleClick() {
		const card = document.getElementById(SCORE_CARD_ID)
		card?.scrollIntoView()
		card?.focus({ preventScroll: true })
	}

	return (
		<Panel
			as='button'
			type='button'
			className='flex cursor-pointer items-center gap-4 p-4 text-left outline-none focus-visible:border-brand xl:hidden'
			onClick={handleClick}
		>
			<span className='grid gap-1'>
				<span className='text-caption text-ink-muted'>
					{sample ? "Sample band" : "Band"}
				</span>
				<span className='text-heading'>{overall.toFixed(1)}</span>
			</span>
			<span className='grid flex-1 grid-cols-2 gap-x-4 gap-y-1 border-l pl-4 text-caption'>
				{criteria.map(criterion => (
					<span key={criterion} className='flex justify-between gap-2'>
						<span className='text-ink-muted'>{shortNames[criterion]}</span>{" "}
						<span className='font-semibold'>{bands[criterion]}</span>
					</span>
				))}
			</span>
		</Panel>
	)
}
