import { deleteExpiredLogins } from "./modules/auth/login-code.service.js"
import { deleteUnusedGuests } from "./modules/guest/guest.service.js"
import { deleteOldUsage } from "./modules/usage/usage.service.js"

const DAY_MS = 24 * 60 * 60 * 1000

async function cleanUp() {
	try {
		const guests = await deleteUnusedGuests()
		const counts = await deleteOldUsage()
		await deleteExpiredLogins()
		if (guests || counts)
			console.log(`Cleanup: ${guests} guests, ${counts} daily counts deleted`)
	} catch (error) {
		console.error("Cleanup failed:", error)
	}
}

export function startCleanup() {
	void cleanUp()
	setInterval(cleanUp, DAY_MS)
}
