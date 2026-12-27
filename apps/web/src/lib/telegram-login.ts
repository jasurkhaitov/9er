import { authClient } from "@/lib/auth-client"

const failedMessage = "Something went wrong. Please try again."

export async function verifyCode(code: string) {
	try {
		const { error } = await authClient.$fetch("/telegram/verify", {
			method: "POST",
			body: { code },
		})
		if (!error) return {}

		const { code: errorCode, message } = error as {
			code?: string
			message?: string
		}
		return { error: (errorCode && message) || failedMessage }
	} catch {
		return { error: failedMessage }
	}
}
