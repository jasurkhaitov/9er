import type { QuestionType } from "types"

export function takesPicture(questionType: QuestionType | null) {
	return questionType === "task1-academic"
}
