import Anthropic from "@anthropic-ai/sdk"
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod"
import type { z } from "zod"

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
	effort: "low" | "medium"
	options?: Anthropic.RequestOptions
	createError: () => HttpError
	createAnswerError?: () => HttpError
}

function toHttpError(error: unknown, createError: () => HttpError) {
	if (error instanceof Anthropic.APIError) {
		console.error("Claude:", error.status, error.type, error.message)
		return new HttpError(
			503,
			"CHECKER_UNAVAILABLE",
			error instanceof Anthropic.RateLimitError
				? "The checker is busy. Please try again in a minute."
				: "The checker is not available right now. Please try again later."
		)
	}
	console.error(
		"Claude: unreadable answer",
		error instanceof Error ? error.name : ""
	)
	return createError()
}

export function createClaudeGrader(apiKey: string, model: string): Grader {
	const client = new Anthropic({ apiKey, timeout: 85_000, maxRetries: 1 })

	async function generate<Answer>({
		prompt,
		image,
		schema,
		effort,
		options,
		createError,
		createAnswerError = createError,
	}: GenerateInput<Answer>) {
		const response = await client.messages
			.parse(
				{
					model,
					max_tokens: 16_000,
					system: prompt.system,
					messages: [
						{
							role: "user",
							content: [
								...(image
									? [
											{
												type: "image" as const,
												source: {
													type: "base64" as const,
													media_type: image.type,
													data: image.data,
												},
											},
										]
									: []),
								{ type: "text", text: prompt.user },
							],
						},
					],
					output_config: { effort, format: zodOutputFormat(schema) },
				},
				options
			)
			.catch(error => {
				throw toHttpError(error, createError)
			})

		if (response.stop_reason !== "end_turn" || !response.parsed_output) {
			console.error("Claude: stopped with", response.stop_reason)
			throw createAnswerError()
		}
		return response.parsed_output
	}

	return {
		model,
		async grade(input) {
			const answer = await generate({
				prompt: buildPrompt(input),
				image: input.image,
				schema: getAnswerSchema(input.resultType),
				effort: "medium",
				createError: checkFailed,
			})
			return toGrade(answer)
		},
		async findMismatches(input) {
			const { mismatches } = await generate({
				prompt: buildMatchPrompt(input),
				image: input.image,
				schema: matchSchema,
				effort: "low",
				options: { timeout: MATCH_TIMEOUT_MS, maxRetries: 0 },
				createError: checkFailed,
			})
			return mismatches
		},
		async readText({ target, image }) {
			const { text } = await generate({
				prompt: scanPrompts[target],
				image,
				schema: scanSchema,
				effort: "low",
				createError: scanFailed,
				createAnswerError: photoUnreadable,
			})
			return text
		},
	}
}
