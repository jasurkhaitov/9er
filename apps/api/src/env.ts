import { config } from "dotenv"
import { z } from "zod"

config({ path: "../../.env", quiet: true })

const localHosts = ["127.0.0.1", "localhost"]

const envSchema = z
	.object({
		HOST: z.string().default("127.0.0.1"),
		PORT: z.coerce.number().int().min(1).max(65535).default(4000),
		NODE_ENV: z.string().default("development"),
		DATABASE_URL: z.url({
			error: "DATABASE_URL is missing. Add it to the .env file in the project root.",
		}),
		AI_PROVIDER: z.enum(["claude", "gemini", "sample"]).default("sample"),
		AI_MODEL: z.string().default(""),
		ANTHROPIC_API_KEY: z.string().default(""),
		GEMINI_API_KEY: z.string().default(""),
		GUEST_CHECKS_PER_DAY: z.coerce.number().int().min(1).default(1),
		WEB_URL: z.url().default("http://localhost:3000"),
		BETTER_AUTH_SECRET: z.string().min(32, {
			error:
				"BETTER_AUTH_SECRET is missing or shorter than 32 characters. Add it to the .env file.",
		}),
		TELEGRAM_BOT_TOKEN: z.string().regex(/^\d+:[\w-]+$/, {
			error:
				"TELEGRAM_BOT_TOKEN is missing or not valid. Copy it from BotFather to the .env file.",
		}),
		TRUST_PROXY_HOPS: z.coerce.number().int().min(0).optional(),
	})
	.refine(
		({ AI_PROVIDER, NODE_ENV, HOST }) =>
			AI_PROVIDER !== "sample" ||
			(NODE_ENV !== "production" && localHosts.includes(HOST)),
		"AI_PROVIDER=sample works only on your own computer. Set a real provider."
	)
	.refine(
		({ AI_PROVIDER, AI_MODEL, ANTHROPIC_API_KEY }) =>
			AI_PROVIDER !== "claude" || (AI_MODEL && ANTHROPIC_API_KEY),
		"AI_PROVIDER=claude needs AI_MODEL and ANTHROPIC_API_KEY."
	)
	.refine(
		({ AI_PROVIDER, AI_MODEL, GEMINI_API_KEY }) =>
			AI_PROVIDER !== "gemini" || (AI_MODEL && GEMINI_API_KEY),
		"AI_PROVIDER=gemini needs AI_MODEL and GEMINI_API_KEY."
	)
	.refine(
		({ NODE_ENV, TRUST_PROXY_HOPS }) =>
			NODE_ENV !== "production" || TRUST_PROXY_HOPS !== undefined,
		"TRUST_PROXY_HOPS is missing. Set how many trusted proxies stand in front of the API."
	)
	.refine(
		({ NODE_ENV, WEB_URL }) =>
			NODE_ENV !== "production" || WEB_URL.startsWith("https://"),
		"WEB_URL is missing. Set the https address of the site."
	)

const result = envSchema.safeParse(process.env)
if (!result.success) {
	console.error(`API settings (.env):\n${z.prettifyError(result.error)}`)
	process.exit(1)
}

export const env = result.data
