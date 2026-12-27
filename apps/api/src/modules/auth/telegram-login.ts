import type { BetterAuthPlugin } from "better-auth"
import { APIError, createAuthEndpoint } from "better-auth/api"
import { setSessionCookie } from "better-auth/cookies"
import { z } from "zod"

import { CLIENT_IP_HEADER } from "../../lib/get-client-ip.js"
import {
	GUEST_COOKIE,
	GUEST_SECONDS,
	guestCookieOptions,
	readGuestToken,
} from "../guest/guest-cookie.js"
import { moveGuestToUser } from "../guest/guest.service.js"
import { addTry, removeTry } from "./code-tries.js"
import { TELEGRAM_PROVIDER, useCode } from "./login-code.service.js"
import { showLoggedIn } from "./telegram-bot.js"

const codeSchema = z.object({ code: z.string().regex(/^\d{6}$/) })

export const telegramLogin = () =>
	({
		id: "telegram-login",
		endpoints: {
			verifyTelegramCode: createAuthEndpoint(
				"/telegram/verify",
				{ method: "POST", body: codeSchema },
				async ctx => {
					const ip = ctx.headers?.get(CLIENT_IP_HEADER) ?? "unknown"
					if (!addTry(ip))
						throw new APIError("TOO_MANY_REQUESTS", {
							code: "TOO_MANY_CODES",
							message: "Too many wrong codes. Please try again in 10 minutes.",
						})

					const person = await useCode(ctx.body.code)
					if (!person)
						throw new APIError("BAD_REQUEST", {
							code: "WRONG_CODE",
							message:
								"This code is wrong or too old. Get a new one from our Telegram bot.",
						})
					removeTry(ip)

					const { internalAdapter } = ctx.context
					const key = {
						providerId: TELEGRAM_PROVIDER,
						accountId: person.telegramId,
					}
					const profile = {
						name: person.name,
						email: `${person.telegramId}@telegram.invalid`,
						emailVerified: false,
						phone: person.phone,
					}
					const account = await internalAdapter.findAccountByKey(key)
					const user = account
						? await internalAdapter.findUserById(account.userId)
						: (await internalAdapter.createOAuthUser(profile, key)).user
					if (!user) throw new Error("The user was not found")

					const guestToken = readGuestToken(ctx.headers?.get("cookie"))
					const nextGuestToken =
						guestToken && (await moveGuestToUser(guestToken, user.id))

					const session = await internalAdapter.createSession(user.id)
					await setSessionCookie(ctx, { session, user })
					ctx.setCookie(GUEST_COOKIE, nextGuestToken || "", {
						...guestCookieOptions,
						maxAge: nextGuestToken ? GUEST_SECONDS : 0,
					})
					if (person.messageId)
						void showLoggedIn(person.telegramId, person.messageId)
					return ctx.json({ success: true })
				}
			),
		},
	}) satisfies BetterAuthPlugin
