import { QuestionImage } from "@/components/result/question-image"

type QuestionReviewProps = {
	id: string
	question: string
	hasImage: boolean
}

export function QuestionReview({
	id,
	question,
	hasImage,
}: QuestionReviewProps) {
	return (
		<section aria-labelledby='question-title' className='grid grid-cols-1 gap-2'>
			<h2 id='question-title' className='text-title'>
				Question
			</h2>
			{question && (
				<p className='wrap-break-word whitespace-pre-wrap'>{question}</p>
			)}
			{hasImage && <QuestionImage src={`/api/checker/${id}/image`} />}
			{!question && !hasImage && (
				<p className='text-ink-muted'>
					This question was a picture, and we didn’t save it.
				</p>
			)}
		</section>
	)
}
