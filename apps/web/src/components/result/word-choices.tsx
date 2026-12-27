import type { WordChoice } from "types"

import { Correction } from "@/components/result/correction"
import { ResultSection } from "@/components/result/result-section"

export function WordChoices({ items }: { items: WordChoice[] }) {
	return (
		<ResultSection id='word-choices' title='Better word choices'>
			<p className='text-caption text-ink-muted'>
				These words are correct. The new ones are more precise or natural.
			</p>
			<ul className='grid grid-cols-1 gap-2'>
				{items.map(({ quote, suggestion, explanation }, index) => (
					<Correction
						key={index}
						quote={quote}
						replacement={suggestion}
						explanation={explanation}
					/>
				))}
			</ul>
		</ResultSection>
	)
}
