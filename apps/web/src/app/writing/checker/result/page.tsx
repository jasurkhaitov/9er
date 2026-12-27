import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { Suspense } from "react"

import { Advice } from "@/components/result/advice"
import { taskNames } from "@/components/result/criteria"
import { EssayReview } from "@/components/result/essay-review"
import { Mistakes } from "@/components/result/mistakes"
import { QuestionReview } from "@/components/result/question-review"
import { ResultSkeleton } from "@/components/result/result-skeleton"
import { ScoreCard } from "@/components/result/score-card"
import { ScoreSummary } from "@/components/result/score-summary"
import { SelectedMistakeProvider } from "@/components/result/selected-mistake"
import { WordChoices } from "@/components/result/word-choices"
import { Panel } from "@/components/ui/panel"
import { countWords } from "@/lib/count-words"
import { getResult } from "@/lib/get-result"

export const metadata: Metadata = {
	title: "Your result",
	robots: { index: false, follow: false },
}

type ResultPageProps = {
	searchParams: Promise<{ id?: string | string[] }>
}

async function Result({ searchParams }: ResultPageProps) {
	const { id } = await searchParams
	const result = typeof id === "string" && (await getResult(id))
	if (!result) redirect("/writing/checker")

	const {
		question,
		hasImage,
		essay,
		questionType,
		overall,
		bands,
		feedback,
		sample,
	} = result
	return (
		<div className='flex flex-col gap-4 xl:min-h-0 xl:flex-1'>
			<div className='flex items-baseline justify-between gap-4'>
				<h1 className='text-heading max-md:text-xl'>
					{taskNames[questionType]}
				</h1>
				<p className='shrink-0 text-ink-muted'>{countWords(essay)} words</p>
			</div>
			{sample && (
				<p className='rounded-panel bg-amber-tint p-4'>
					<strong className='font-bold'>
						This is a sample, not your real score.
					</strong>{" "}
					The AI is not connected yet, so nobody has read this essay.
				</p>
			)}
			<ScoreSummary overall={overall} bands={bands} sample={sample} />
			<SelectedMistakeProvider>
				<div className='grid grid-cols-1 gap-4 xl:min-h-0 xl:flex-1 xl:grid-cols-2 xl:grid-rows-1'>
					<Panel className='flex flex-col gap-6 p-4 md:p-6 xl:overflow-y-auto'>
						<QuestionReview
							id={result.id}
							question={question}
							hasImage={hasImage}
						/>
						<hr />
						<EssayReview essay={essay} mistakes={feedback?.mistakes} />
					</Panel>
					<div className='flex min-w-0 flex-col gap-4 xl:overflow-y-auto'>
						<ScoreCard {...result} />
						{feedback && (
							<>
								<Mistakes items={feedback.mistakes} questionType={questionType} />
								{feedback.wordChoices && feedback.wordChoices.length > 0 && (
									<WordChoices items={feedback.wordChoices} />
								)}
								<Advice items={feedback.advice} />
							</>
						)}
					</div>
				</div>
			</SelectedMistakeProvider>
		</div>
	)
}

export default function ResultPage({ searchParams }: ResultPageProps) {
	return (
		<main className='flex flex-col p-3 md:px-6 md:pt-4 md:pb-6 lg:px-10 xl:h-full 2xl:px-0'>
			<div className='mx-auto flex w-full flex-col xl:min-h-0 xl:flex-1 2xl:w-11/12'>
				<Suspense fallback={<ResultSkeleton />}>
					<Result searchParams={searchParams} />
				</Suspense>
			</div>
		</main>
	)
}
