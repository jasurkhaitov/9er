import { env } from "../../../env.js"
import { createClaudeGrader } from "./claude-grader.js"
import { createGeminiGrader } from "./gemini-grader.js"
import type { Grader } from "./grader.js"
import { sampleGrader } from "./sample-grader.js"

const providers: Record<typeof env.AI_PROVIDER, () => Grader> = {
	claude: () => createClaudeGrader(env.ANTHROPIC_API_KEY, env.AI_MODEL),
	gemini: () => createGeminiGrader(env.GEMINI_API_KEY, env.AI_MODEL),
	sample: () => sampleGrader,
}

export const grader = providers[env.AI_PROVIDER]()
