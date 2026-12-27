import {
	ApiError,
	FinishReason,
	GoogleGenAI,
	ThinkingLevel,
} from "@google/genai"
import { z } from "zod"

import { HttpError } from "../../../lib/http-error.js"
import type { ImageInput } from "../checker.schema.js"
import { checkFailed, photoUnreadable, scanFailed } from "./check-failed.js"
import {
	getAnswerSchema,
	MATCH_TIMEOUT_MS,
	matchSchema,
	scanSchema,
	toGrade,
	type Grader,
} from "./grader.js"
import { buildMatchPrompt } from "./match-prompt.js"
import { buildPrompt } from "./prompt.js"
import { scanPrompts } from "./scan-prompt.js"

type GenerateInput<Answer> = {
	prompt: { system: string; user: string }
	image?: ImageInput
	schema: z.ZodType<Answer>
	thinkingLevel: ThinkingLevel
	timeout?: number
	createError: () => HttpError
	createAnswerError?: () => HttpError
}

function toHttpError(error: unknown, createError: () => HttpError) {
	if (error instanceof ApiError) {
		console.error("Gemini:", error.status, error.message)
		return new HttpError(
			503,
			"CHECKER_UNAVAILABLE",
			error.status === 429
				? "The checker is busy. Please try again later."
				: "The checker is not available right now. Please try again later."
		)
	}
	console.error("Gemini: no answer", error instanceof Error ? error.name : "")
	return createError()
}

function parseJson(text: string) {
	try {
		return JSON.parse(text) as unknown
	} catch {
		return undefined
	}
}

export function createGeminiGrader(apiKey: string, model: string): Grader {
	const client = new GoogleGenAI({ apiKey })

	async function generate<Answer>({
		prompt,
		image,
		schema,
		thinkingLevel,
		timeout = 170_000,
		createError,
		createAnswerError = createError,
	}: GenerateInput<Answer>) {
		const response = await client.models
			.generateContent({
				model,
				contents: [
					{
						role: "user",
						parts: [
							...(image
								? [{ inlineData: { mimeType: image.type, data: image.data } }]
								: []),
							{ text: prompt.user },
						],
					},
				],
				config: {
					httpOptions: { timeout },
					systemInstruction: prompt.system,
					responseMimeType: "application/json",
					responseJsonSchema: z.toJSONSchema(schema),
					thinkingConfig: { thinkingLevel },
				},
			})
			.catch(error => {
				throw toHttpError(error, createError)
			})

		const finishReason = response.candidates?.[0]?.finishReason
		const answer = schema.safeParse(parseJson(response.text ?? ""))
		if (finishReason !== FinishReason.STOP || !answer.success) {
			console.error(
				"Gemini: stopped with",
				finishReason ?? response.promptFeedback?.blockReason
			)
			throw createAnswerError()
		}
		return answer.data
	}

	return {
		model,
		async grade(input) {
			const answer = await generate({
				prompt: buildPrompt(input),
				image: input.image,
				schema: getAnswerSchema(input.resultType),
				thinkingLevel: ThinkingLevel.HIGH,
				createError: checkFailed,
			})
			return toGrade(answer)
		},
		async findMismatches(input) {
			const { mismatches } = await generate({
				prompt: buildMatchPrompt(input),
				image: input.image,
				schema: matchSchema,
				thinkingLevel: ThinkingLevel.LOW,
				timeout: MATCH_TIMEOUT_MS,
				createError: checkFailed,
			})
			return mismatches
		},
		async readText({ target, image }) {
			const { text } = await generate({
				prompt: scanPrompts[target],
				image,
				schema: scanSchema,
				thinkingLevel: ThinkingLevel.LOW,
				createError: scanFailed,
				createAnswerError: photoUnreadable,
			})
			return text
		},
	}
}
