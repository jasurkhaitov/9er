import type { Request, Response } from "express"

import { findUserId, type Owner } from "../auth/find-owner.js"
import { readGuestToken, setGuestToken } from "../guest/guest-cookie.js"
import { getOrCreateGuest } from "../guest/guest.service.js"
import { returnUsage, takeUsage } from "./usage.service.js"

export async function runWithLimit<Result>(
	req: Request,
	res: Response,
	run: (owner: Owner) => Promise<Result>
) {
	const userId = await findUserId(req)
	if (userId) return run({ userId })

	const guest = await getOrCreateGuest(readGuestToken(req.headers.cookie))
	setGuestToken(res, guest.token)
	const usage = await takeUsage(guest.id)

	try {
		return await run({ guestId: guest.id })
	} catch (error) {
		await returnUsage(usage).catch(reason =>
			console.error("Usage was not returned:", reason)
		)
		throw error
	}
}
