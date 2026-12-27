import { cookies } from "next/headers"
import type { CheckResult } from "types"

import { apiUrl } from "@/lib/api-url"

export async function getResult(id: string): Promise<CheckResult | null> {
	const response = await fetch(`${apiUrl}/checker/${encodeURIComponent(id)}`, {
		headers: { cookie: (await cookies()).toString() },
	})
	if (response.status === 404 || response.status === 400) return null
	if (!response.ok) throw new Error(`Checker API: ${response.status}`)

	return response.json()
}
