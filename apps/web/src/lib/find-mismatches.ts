import type { Mismatch } from "types"

import { postJson } from "@/lib/post-json"
import { readBase64 } from "@/lib/read-base64"
import type { CheckInput } from "@/lib/submit-check"

export async function findMismatches({ image, ...text }: CheckInput) {
	try {
		const response = await postJson<{ mismatches: Mismatch[] }>(
			"/checker/match",
			{ ...text, image: image ? await readBase64(image) : undefined },
			AbortSignal.timeout(20_000)
		)
		return "errors" in response ? null : response.mismatches
	} catch {
		return null
	}
}
