import type { CheckInput } from "@/lib/submit-check"
import { takesPicture } from "@/lib/takes-picture"

type CheckField = "questionType" | "question" | "image" | "essay"

export type CheckErrors = Partial<Record<CheckField, string>>

export function getCheckErrors({
	questionType,
	question,
	image,
	essay,
}: CheckInput): CheckErrors {
	const needsPicture = takesPicture(questionType)

	return {
		...(!questionType && { questionType: "Choose a question type." }),
		...(!needsPicture &&
			!question.trim() && { question: "Type or paste the question." }),
		...(needsPicture &&
			!image && { image: "This task needs a picture of the question." }),
		...(!essay.trim() && { essay: "Write or paste your essay." }),
	}
}
