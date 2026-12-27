import { ResultSection } from "@/components/result/result-section"

export function Advice({ items }: { items: string[] }) {
	return (
		<ResultSection id='advice' title='How to improve'>
			<ul className='grid list-disc gap-2 pl-4 marker:text-brand'>
				{items.map((item, index) => (
					<li key={index}>{item}</li>
				))}
			</ul>
		</ResultSection>
	)
}
