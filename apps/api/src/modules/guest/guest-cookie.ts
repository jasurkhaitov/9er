import type { Response } from "express"

import { env } from "../../env.js"

export const GUEST_COOKIE = "guest_token"

export const GUEST_DAYS = 30

export const GUEST_SECONDS = GUEST_DAYS * 24 * 60 * 60

const tokenPattern = new RegExp(`(?:^|;\\s*)${GUEST_COOKIE}=([\\w-]{43})(?:;|$)`)

export function readGuestToken(cookieHeader: string | null | undefined) {
	return cookieHeader?.match(tokenPattern)?.[1]
}

export const guestCookieOptions = {
	path: "/",
	httpOnly: true,
	sameSite: "lax",
	secure: env.NODE_ENV === "production",
} as const

export function setGuestToken(res: Response, token: string) {
	res.cookie(GUEST_COOKIE, token, {
		...guestCookieOptions,
		maxAge: GUEST_SECONDS * 1000,
	})
}
