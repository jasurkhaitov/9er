import type { CheckResult } from "types"

import { criteria, getCriterionName } from "@/components/result/criteria"
import { Panel } from "@/components/ui/panel"

export const SCORE_CARD_ID = "score"

const MAX_BAND = 9

type ScoreCardProps = Pick<
	CheckResult,
	"overall" | "bands" | "feedback" | "questionType" | "sample"
>

export function ScoreCard({
	overall,
	bands,
	feedback,
	questionType,
	sample,
}: ScoreCardProps) {
	return (
		<Panel
			as='section'
			id={SCORE_CARD_ID}
			tabIndex={-1}
			aria-label='Your score'
			className='@container scroll-m-4 outline-none'
		>
			<div className='grid gap-6 p-5 @3xl:grid-cols-3 @3xl:gap-8 @3xl:px-8 @3xl:py-6'>
				<div className='grid content-center gap-2'>
					<h2 className='text-label'>
						{sample ? "Sample band" : "Band, estimated"}
					</h2>
					<p className='text-display'>{overall.toFixed(1)}</p>
					<p className='text-caption text-ink-muted'>
						{sample
							? "This number is the same for every essay."
							: "An AI estimate. A real examiner may give a different score."}
					</p>
				</div>
				<dl className='grid gap-x-8 gap-y-5 @xl:grid-cols-2 @3xl:col-span-2'>
					{criteria.map(criterion => (
						<div key={criterion} className='grid content-start gap-2'>
							<div className='flex justify-between gap-2'>
								<dt>{getCriterionName(criterion, questionType)}</dt>
								<dd className='text-action-text'>{bands[criterion]}</dd>
							</div>
							<svg
								viewBox={`0 0 ${MAX_BAND} 1`}
								preserveAspectRatio='none'
								className='h-1.5 w-full rounded-full bg-line'
								aria-hidden
							>
								<rect
									className='fill-brand'
									width={bands[criterion]}
									height='1'
								/>
							</svg>
							{feedback && (
								<dd className='text-caption text-ink-muted'>
									{feedback.comments[criterion]}
								</dd>
							)}
						</div>
					))}
				</dl>
			</div>
		</Panel>
	)
}
