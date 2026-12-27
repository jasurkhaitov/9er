import type { ScanTarget } from "types"

import { postJson } from "@/lib/post-json"
import { readBase64 } from "@/lib/read-base64"

export async function scanText(image: File, target: ScanTarget) {
	try {
		return await postJson<{ text: string }>("/checker/scan", {
			target,
			image: await readBase64(image),
		})
	} catch {
		return { errors: ["We couldn’t read the photo. Please try again."] }
	}
}
