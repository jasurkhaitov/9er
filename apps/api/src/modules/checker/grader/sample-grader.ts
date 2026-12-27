import { setTimeout } from "node:timers/promises"

import type { Grader } from "./grader.js"

export const SAMPLE_MODEL = "sample"

export const sampleGrader: Grader = {
	model: SAMPLE_MODEL,
	async findMismatches() {
		return []
	},
	async readText() {
		await setTimeout(1000)
		return "This is sample text. Real text will come from your photo."
	},
	async grade({ essay, resultType }) {
		await setTimeout(2000)

		const bands = { taskResponse: 6, coherence: 7, vocabulary: 6, grammar: 6 } as const
		if (resultType === "score") return { bands }

		const words = essay.split(/\s+/)
		const criteria = ["grammar", "vocabulary", "coherence"] as const
		const comment = "Sample comment. A real one will talk about your essay."

		return {
			bands,
			feedback: {
				comments: {
					taskResponse: comment,
					coherence: comment,
					vocabulary: comment,
					grammar: comment,
				},
				mistakes: criteria.flatMap((criterion, index) => {
					const quote = words[index * 12 + 2]
					return quote
						? [
								{
									criterion,
									quote,
									correction: "Sample correction",
									explanation:
										"This is not a real mistake. It shows where mistakes will appear.",
								},
							]
						: []
				}),
				wordChoices: [
					{
						quote: words[5] ?? "",
						suggestion: "Sample suggestion",
						explanation: "This is not real advice about your words.",
					},
				],
				advice: [
					"Sample advice. Real advice will be about your essay.",
					"Sample advice. Real advice will be about your essay.",
				],
			},
		}
	},
}
