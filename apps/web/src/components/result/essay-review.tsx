import type { Mistake } from "types"

import { MistakeMark } from "@/components/result/mistake-mark"
import { splitEssay } from "@/lib/split-essay"

type EssayReviewProps = {
	essay: string
	mistakes?: Mistake[]
}

export function EssayReview({ essay, mistakes = [] }: EssayReviewProps) {
	return (
		<section aria-labelledby='essay' className='grid grid-cols-1 gap-2'>
			<h2 id='essay' className='text-title'>
				Your essay
			</h2>
			{mistakes.length > 0 && (
				<p className='text-caption text-ink-muted'>
					Select a highlight to see the comment.
				</p>
			)}
			<p className='wrap-break-word whitespace-pre-wrap'>
				{splitEssay(essay, mistakes).map(({ start, text, mistake }) =>
					mistake === undefined ? (
						text
					) : (
						<MistakeMark key={start} mistake={mistake}>
							{text}
						</MistakeMark>
					)
				)}
			</p>
		</section>
	)
}
