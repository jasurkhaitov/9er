const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_IP = 30
const MAX_TOTAL = 300

const triesByIp = new Map<string, number>()
let total = 0
let windowEndsAt = 0

export function addTry(ip: string) {
	if (Date.now() >= windowEndsAt) {
		triesByIp.clear()
		total = 0
		windowEndsAt = Date.now() + WINDOW_MS
	}
	const tries = triesByIp.get(ip) ?? 0
	if (tries >= MAX_PER_IP || total >= MAX_TOTAL) return false

	triesByIp.set(ip, tries + 1)
	total += 1
	if (total === MAX_TOTAL)
		console.warn("Login: too many wrong codes, login is paused for a while.")
	return true
}

export function removeTry(ip: string) {
	const tries = triesByIp.get(ip)
	if (!tries) return

	triesByIp.set(ip, tries - 1)
	total -= 1
}
