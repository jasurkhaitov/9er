import { Panel } from "@/components/ui/panel"

type ResultSectionProps = {
	id: string
	title: string
	children: React.ReactNode
}

export function ResultSection({ id, title, children }: ResultSectionProps) {
	return (
		<Panel
			as='section'
			aria-labelledby={id}
			className='grid grid-cols-1 gap-3 p-4 md:p-6'
		>
			<h2 id={id} className='text-title'>
				{title}
			</h2>
			{children}
		</Panel>
	)
}
