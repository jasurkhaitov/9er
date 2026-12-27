import type { MatchPart, Mismatch } from "types"

import { Button } from "@/components/ui/button"

const partNames: Record<MatchPart, string> = {
	questionType: "Question type",
	question: "Question",
	picture: "Picture of the question",
	essay: "Your essay",
}

type MismatchNoticeProps = {
	mismatches: Mismatch[]
	onBack: () => void
	onContinue: () => void
}

export function MismatchNotice({
	mismatches,
	onBack,
	onContinue,
}: MismatchNoticeProps) {
	return (
		<>
			<ul className='grid gap-3'>
				{mismatches.map(({ part, explanation }) => (
					<li
						key={part + explanation}
						className='grid gap-1 rounded-panel bg-amber-tint p-4'
					>
						<span className='text-action-text'>{partNames[part]}</span>
						<span className='wrap-break-word'>{explanation}</span>
					</li>
				))}
			</ul>
			<p className='text-caption text-ink-muted'>
				AI found this and it can be wrong. If everything is right, continue.
			</p>
			<div className='flex flex-wrap justify-end gap-3'>
				<Button variant='outline' size='control' onClick={onContinue}>
					Continue anyway
				</Button>
				<Button size='control' onClick={onBack}>
					Go back
				</Button>
			</div>
		</>
	)
}
