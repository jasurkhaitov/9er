import type { QuestionType, ResultType } from "types"

import { postJson } from "@/lib/post-json"
import { readBase64 } from "@/lib/read-base64"

export type CheckInput = {
	questionType: QuestionType | null
	question: string
	image: File | null
	essay: string
}

export async function submitCheck(
	{ image, questionType, ...text }: CheckInput,
	resultType: ResultType
) {
	try {
		return await postJson<{ id: string }>("/checker", {
			...text,
			resultType,
			questionType: questionType ?? undefined,
			image: image ? await readBase64(image) : undefined,
		})
	} catch {
		return { errors: ["We couldn’t reach the checker. Please try again."] }
	}
}
