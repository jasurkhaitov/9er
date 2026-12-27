import { createHash, randomBytes } from "node:crypto"

import { and, eq, essays, guests, isNull, lt, sql } from "db"

import { db } from "../../db.js"
import { getGuestChecks, saveGuestChecks } from "../usage/usage.service.js"
import { GUEST_DAYS } from "./guest-cookie.js"

const HOUR_MS = 60 * 60 * 1000

const hashToken = (token: string) =>
	createHash("sha256").update(token).digest("hex")

export async function findGuestId(token: string | undefined) {
	if (!token) return undefined

	const guest = await db.query.guests.findFirst({
		columns: { id: true, lastSeenAt: true },
		where: (table, { and, eq, isNull }) =>
			and(eq(table.tokenHash, hashToken(token)), isNull(table.userId)),
	})
	if (!guest || guest.lastSeenAt.getTime() > Date.now() - HOUR_MS)
		return guest?.id

	const [seen] = await db
		.update(guests)
		.set({ lastSeenAt: sql`now()` })
		.where(and(eq(guests.id, guest.id), isNull(guests.userId)))
		.returning({ id: guests.id })
	return seen?.id
}

async function createGuest(database: Pick<typeof db, "insert">) {
	const token = randomBytes(32).toString("base64url")
	const [guest] = await database
		.insert(guests)
		.values({ tokenHash: hashToken(token) })
		.returning({ id: guests.id })
	if (!guest) throw new Error("The guest was not saved")

	return { id: guest.id, token }
}

export async function getOrCreateGuest(token: string | undefined) {
	const id = await findGuestId(token)
	if (id && token) return { id, token }

	return createGuest(db)
}

export async function moveGuestToUser(token: string, userId: string) {
	return db.transaction(async tx => {
		const [guest] = await tx
			.update(guests)
			.set({ userId })
			.where(and(eq(guests.tokenHash, hashToken(token)), isNull(guests.userId)))
			.returning({ id: guests.id })
		if (!guest) return undefined

		await tx
			.update(essays)
			.set({ userId, guestId: null })
			.where(eq(essays.guestId, guest.id))

		const checks = await getGuestChecks(guest.id, tx)
		if (checks === 0) return undefined

		const nextGuest = await createGuest(tx)
		await saveGuestChecks(nextGuest.id, checks, tx)
		return nextGuest.token
	})
}

export async function deleteUnusedGuests() {
	const { rowCount } = await db
		.delete(guests)
		.where(
			lt(guests.lastSeenAt, sql`now() - make_interval(days => ${GUEST_DAYS})`)
		)
	return rowCount ?? 0
}
