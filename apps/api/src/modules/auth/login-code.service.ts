import { createHmac, randomInt } from "node:crypto"

import {
	accounts,
	and,
	eq,
	gt,
	isNotNull,
	isNull,
	loginCodes,
	lt,
	sessions,
	sql,
} from "db"

import { db } from "../../db.js"
import { env } from "../../env.js"

export const TELEGRAM_PROVIDER = "telegram"

export const CODE_MS = 2 * 60 * 1000
const MAX_SAVES = 5
const UNIQUE_VIOLATION = "23505"

type Person = { telegramId: string; name: string; phone?: string }

const hashCode = (code: string) =>
	createHmac("sha256", env.BETTER_AUTH_SECRET)
		.update(`login-code:${code}`)
		.digest("hex")

const isTaken = (error: unknown) =>
	error instanceof Error &&
	error.cause instanceof Error &&
	"code" in error.cause &&
	error.cause.code === UNIQUE_VIOLATION

export async function isKnown(telegramId: string) {
	const [[account], [pending]] = await Promise.all([
		db
			.select({ id: accounts.id })
			.from(accounts)
			.where(
				and(
					eq(accounts.providerId, TELEGRAM_PROVIDER),
					eq(accounts.accountId, telegramId)
				)
			),
		db
			.select({ telegramId: loginCodes.telegramId })
			.from(loginCodes)
			.where(eq(loginCodes.telegramId, telegramId)),
	])
	return Boolean(account ?? pending)
}

export async function createCode(
	{ telegramId, name, phone }: Person,
	savesLeft = MAX_SAVES
): Promise<string> {
	const code = String(randomInt(1_000_000)).padStart(6, "0")
	const values = {
		name,
		codeHash: hashCode(code),
		messageId: null,
		expiresAt: new Date(Date.now() + CODE_MS),
	}
	try {
		await db
			.insert(loginCodes)
			.values({ telegramId, phone, ...values })
			.onConflictDoUpdate({
				target: loginCodes.telegramId,
				set: {
					...values,
					phone: sql`coalesce(excluded.phone, ${loginCodes.phone})`,
				},
			})
		return code
	} catch (error) {
		if (savesLeft <= 1 || !isTaken(error)) throw error
		return createCode({ telegramId, name, phone }, savesLeft - 1)
	}
}

export async function findCodeMessage(telegramId: string) {
	const [row] = await db
		.select({ messageId: loginCodes.messageId })
		.from(loginCodes)
		.where(eq(loginCodes.telegramId, telegramId))
	return row?.messageId
}

export const saveCodeMessage = (
	telegramId: string,
	code: string,
	messageId: number
) =>
	db
		.update(loginCodes)
		.set({ messageId })
		.where(
			and(
				eq(loginCodes.telegramId, telegramId),
				eq(loginCodes.codeHash, hashCode(code))
			)
		)

export async function takeExpiredMessages() {
	const expired = and(
		isNotNull(loginCodes.messageId),
		lt(loginCodes.expiresAt, new Date())
	)
	const messages = await db
		.select({
			telegramId: loginCodes.telegramId,
			messageId: loginCodes.messageId,
		})
		.from(loginCodes)
		.where(expired)
	if (messages.length > 0)
		await db.update(loginCodes).set({ messageId: null }).where(expired)
	return messages
}

export const returnExpiredMessage = (telegramId: string, messageId: number) =>
	db
		.update(loginCodes)
		.set({ messageId })
		.where(
			and(
				eq(loginCodes.telegramId, telegramId),
				isNull(loginCodes.messageId),
				lt(loginCodes.expiresAt, new Date())
			)
		)

export async function useCode(code: string) {
	const [person] = await db
		.delete(loginCodes)
		.where(
			and(
				eq(loginCodes.codeHash, hashCode(code)),
				gt(loginCodes.expiresAt, new Date())
			)
		)
		.returning()
	return person
}

export async function deleteExpiredLogins() {
	const now = new Date()
	await db
		.delete(loginCodes)
		.where(and(lt(loginCodes.expiresAt, now), isNull(loginCodes.messageId)))
	await db.delete(sessions).where(lt(sessions.expiresAt, now))
}
