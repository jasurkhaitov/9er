import type { Criterion, Feedback, Mismatch, ResultType } from "types"
import { z } from "zod"

import type { CheckInput, MatchInput, ScanInput } from "../checker.schema.js"

const band = z.literal([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])

const perCriterion = <Value extends z.ZodType>(value: Value) =>
	z.object({
		taskResponse: value,
		coherence: value,
		vocabulary: value,
		grammar: value,
	} satisfies Record<Criterion, Value>)

const scoreSchema = z.object({
	comments: perCriterion(z.string()),
	bands: perCriterion(band),
})

const detailedSchema = scoreSchema.extend({
	mistakes: z.array(
		z.object({
			criterion: z.enum([
				"taskResponse",
				"coherence",
				"vocabulary",
				"grammar",
			]),
			quote: z.string(),
			correction: z.string(),
			explanation: z.string(),
		})
	),
	wordChoices: z.array(
		z.object({
			quote: z.string(),
			suggestion: z.string(),
			explanation: z.string(),
		})
	),
	advice: z.array(z.string()),
})

type Answer = z.output<typeof scoreSchema> | z.output<typeof detailedSchema>

export function getAnswerSchema(resultType: ResultType): z.ZodType<Answer> {
	return resultType === "detailed" ? detailedSchema : scoreSchema
}

export const MATCH_TIMEOUT_MS = 15_000

export const matchSchema = z.object({
	mismatches: z.array(
		z.object({
			part: z.enum(["questionType", "question", "picture", "essay"]),
			explanation: z.string(),
		})
	),
})

export const scanSchema = z.object({ text: z.string() })

export type Grade = {
	bands: z.output<typeof scoreSchema>["bands"]
	feedback?: Feedback
}

export function toGrade(answer: Answer): Grade {
	const { bands, ...feedback } = answer
	return "mistakes" in feedback ? { bands, feedback } : { bands }
}

export type Grader = {
	model: string
	grade: (input: CheckInput) => Promise<Grade>
	findMismatches: (input: MatchInput) => Promise<Mismatch[]>
	readText: (input: ScanInput) => Promise<string>
}
