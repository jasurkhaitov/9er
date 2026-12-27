import { fromNodeHeaders } from "better-auth/node"
import type { Request } from "express"

import { readGuestToken } from "../guest/guest-cookie.js"
import { findGuestId } from "../guest/guest.service.js"
import { auth } from "./auth.js"

export type Owner =
	| { userId: string; guestId?: undefined }
	| { guestId: string; userId?: undefined }

export async function findUserId(req: Request) {
	const session = await auth.api.getSession({
		headers: fromNodeHeaders(req.headers),
		query: { disableRefresh: true },
	})
	return session?.user.id
}

export async function findOwner(req: Request): Promise<Owner | undefined> {
	const userId = await findUserId(req)
	if (userId) return { userId }

	const guestId = await findGuestId(readGuestToken(req.headers.cookie))
	return guestId ? { guestId } : undefined
}
