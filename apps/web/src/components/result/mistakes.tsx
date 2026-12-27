import type { Mistake, QuestionType } from "types"

import { getCriterionName } from "@/components/result/criteria"
import { MistakeItem } from "@/components/result/mistake-item"
import { ResultSection } from "@/components/result/result-section"

type MistakesProps = {
	items: Mistake[]
	questionType: QuestionType
}

export function Mistakes({ items, questionType }: MistakesProps) {
	return (
		<ResultSection id='mistakes' title={`Mistakes (${items.length})`}>
			{items.length > 0 ? (
				<ol className='grid grid-cols-1 gap-2'>
					{items.map(
						({ criterion, quote, correction, explanation }, index) => (
							<MistakeItem
								key={index}
								mistake={index}
								label={getCriterionName(criterion, questionType)}
								quote={quote}
								replacement={correction}
								explanation={explanation}
							/>
						)
					)}
				</ol>
			) : (
				<p className='text-ink-muted'>We found no mistakes to show.</p>
			)}
		</ResultSection>
	)
}
