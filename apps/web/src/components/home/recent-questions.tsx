import { QuestionArt } from "@/components/home/question-art"
import type { RecentQuestion } from "@/components/home/sample-activity"
import { Panel } from "@/components/ui/panel"
import { cn } from "@/lib/utils"

export function RecentQuestions({
	questions,
}: {
	questions: RecentQuestion[]
}) {
	return (
		<section aria-labelledby='recent-questions' className='@container'>
			<h2 id='recent-questions' className='text-title'>
				Recent questions
			</h2>
			<ul className='mt-3 grid gap-3 @lg:grid-cols-2 @4xl:grid-cols-4 @4xl:gap-4'>
				{questions.map(question => (
					<Panel
						as='li'
						key={question.id}
						className='flex flex-col overflow-hidden'
					>
						<div className='border-b bg-sunken py-4'>
							<QuestionArt kind={question.kind} />
						</div>
						<div className='flex flex-1 flex-col gap-2 p-4'>
							<p className='text-caption text-ink-muted'>{question.type}</p>
							<p className='line-clamp-4'>{question.prompt}</p>
							<p className='mt-auto flex items-center justify-between gap-2 pt-2 text-caption text-ink-muted'>
								<span
									className={cn(
										"rounded-box px-2 text-label",
										question.finished
											? "bg-brand-tint text-ink"
											: "bg-amber-tint text-ink"
									)}
								>
									{question.finished ? "Finished" : "Not finished"}
								</span>
								{question.date}
							</p>
						</div>
					</Panel>
				))}
			</ul>
		</section>
	)
}
