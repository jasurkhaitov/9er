import type { Criterion, QuestionType } from "types"

export const criteria: Criterion[] = [
	"taskResponse",
	"coherence",
	"vocabulary",
	"grammar",
]

export const taskNames: Record<QuestionType, string> = {
	"task1-academic": "Academic Writing Task 1",
	"task1-general": "General Writing Task 1",
	task2: "Writing Task 2",
}

export function getCriterionName(
	criterion: Criterion,
	questionType: QuestionType
) {
	const names: Record<Criterion, string> = {
		taskResponse:
			questionType === "task2" ? "Task response" : "Task achievement",
		coherence: "Coherence and cohesion",
		vocabulary: "Vocabulary",
		grammar: "Grammar",
	}
	return names[criterion]
}
