const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 10

const requests = new Map<string, number>()
let windowEndsAt = 0

export function addRequest(telegramId: string) {
	if (Date.now() >= windowEndsAt) {
		requests.clear()
		windowEndsAt = Date.now() + WINDOW_MS
	}
	const count = requests.get(telegramId) ?? 0
	if (count >= MAX_REQUESTS) return false

	requests.set(telegramId, count + 1)
	return true
}
