import { z } from "zod"

const maxImageBytes = 5 * 1024 * 1024
const maxImageChars = Math.ceil(maxImageBytes / 3) * 4

export const maxCheckBodySize = maxImageChars + 256 * 1024

function getImageType(bytes: Buffer) {
	if (bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])))
		return "image/jpeg" as const
	if (bytes.subarray(0, 8).equals(Buffer.from("\x89PNG\r\n\x1a\n", "latin1")))
		return "image/png" as const
	if (
		bytes.toString("latin1", 0, 4) === "RIFF" &&
		bytes.toString("latin1", 8, 12) === "WEBP"
	)
		return "image/webp" as const
}

const imageSchema = z
	.string()
	.refine(data => Buffer.byteLength(data, "base64") <= maxImageBytes, {
		error: "The picture is larger than 5 MB.",
		abort: true,
	})
	.base64({ error: "The picture could not be read.", abort: true })
	.transform((data, ctx) => {
		const type = getImageType(Buffer.from(data.slice(0, 24), "base64"))
		if (type) return { data, type }

		ctx.addIssue("Use a JPEG, JPG, PNG or WebP picture.")
		return z.NEVER
	})

const matchFields = {
	questionType: z.enum(["task1-academic", "task1-general", "task2"], {
		error: "Choose a question type.",
	}),
	question: z
		.string()
		.trim()
		.max(3000, "The question is longer than 3,000 characters.")
		.default(""),
	image: imageSchema.optional(),
	essay: z
		.string({ error: "Write or paste your essay." })
		.trim()
		.min(1, "Write or paste your essay.")
		.max(10_000, "The essay is longer than 10,000 characters."),
}

type QuestionFields = {
	questionType: string
	question: string
	image?: z.output<typeof imageSchema> | undefined
}

const withQuestionRules = <Schema extends z.ZodType<QuestionFields>>(
	schema: Schema
) =>
	schema
		.refine(
			({ questionType, image }) => questionType === "task1-academic" || !image,
			{
				path: ["image"],
				error: "Only Task 1 Academic questions can have a picture.",
			}
		)
		.refine(
			({ questionType, image }) => questionType !== "task1-academic" || image,
			{ path: ["image"], error: "This task needs a picture of the question." }
		)
		.refine(
			({ questionType, question }) =>
				questionType === "task1-academic" || question,
			{ path: ["question"], error: "Type or paste the question." }
		)

export const matchInputSchema = withQuestionRules(z.strictObject(matchFields))

export type MatchInput = z.output<typeof matchInputSchema>

export const checkInputSchema = withQuestionRules(
	z.strictObject({
		...matchFields,
		resultType: z.enum(["detailed", "score"], {
			error: "Choose what you want to get.",
		}),
	})
)

export type CheckInput = z.output<typeof checkInputSchema>

export const scanInputSchema = z.strictObject({
	target: z.enum(["essay", "question"]),
	image: z
		.string({ error: "Add a photo." })
		.pipe(imageSchema),
})

export type ImageInput = z.output<typeof imageSchema>

export type ScanInput = z.output<typeof scanInputSchema>

export const resultParamsSchema = z.object({ id: z.uuid() })
