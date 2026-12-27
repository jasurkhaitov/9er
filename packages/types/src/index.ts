export type QuestionType = "task1-academic" | "task1-general" | "task2"

export type ResultType = "detailed" | "score"

export type Criterion = "taskResponse" | "coherence" | "vocabulary" | "grammar"

export type Mistake = {
	criterion: Criterion
	quote: string
	correction: string
	explanation: string
}

export type ScanTarget = "essay" | "question"

export type MatchPart = "questionType" | "question" | "picture" | "essay"

export type Mismatch = { part: MatchPart; explanation: string }

export type WordChoice = {
	quote: string
	suggestion: string
	explanation: string
}

export type Feedback = {
	comments: Record<Criterion, string>
	mistakes: Mistake[]
	wordChoices?: WordChoice[]
	advice: string[]
}

export type CheckResult = {
	id: string
	questionType: QuestionType
	question: string
	hasImage: boolean
	essay: string
	overall: number
	bands: Record<Criterion, number>
	feedback: Feedback | null
	sample: boolean
}
