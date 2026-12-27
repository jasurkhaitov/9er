import { and, dailyUsage, eq, gt, lt, sql } from "db"

import { db } from "../../db.js"
import { env } from "../../env.js"
import { HttpError } from "../../lib/http-error.js"
import type { Owner } from "../auth/find-owner.js"

export type Usage = { guestId: string; day: string }

const USAGE_DAYS = 3

type Database = Pick<typeof db, "select" | "insert">

const dayFormat = new Intl.DateTimeFormat("en-CA", {
	timeZone: "Asia/Tashkent",
})
const getToday = () => dayFormat.format(new Date())

const getSubject = (guestId: string) => `check:guest:${guestId}`

export async function getGuestChecks(guestId: string, database: Database = db) {
	const [row] = await database
		.select({ checks: dailyUsage.checks })
		.from(dailyUsage)
		.where(
			and(
				eq(dailyUsage.subject, getSubject(guestId)),
				eq(dailyUsage.day, getToday())
			)
		)
	return row?.checks ?? 0
}

export async function saveGuestChecks(
	guestId: string,
	checks: number,
	database: Database
) {
	await database
		.insert(dailyUsage)
		.values({ subject: getSubject(guestId), day: getToday(), checks })
}

const limitReached = () =>
	new HttpError(
		429,
		"LIMIT_REACHED",
		"You have no free checks left today. Come back tomorrow."
	)

export async function checkLimit(owner: Owner | undefined) {
	if ((await getChecksLeft(owner)) === 0) throw limitReached()
}

export async function takeUsage(guestId: string): Promise<Usage> {
	const day = getToday()
	const taken = await db
		.insert(dailyUsage)
		.values({ subject: getSubject(guestId), day, checks: 1 })
		.onConflictDoUpdate({
			target: [dailyUsage.subject, dailyUsage.day],
			set: { checks: sql`${dailyUsage.checks} + 1` },
			setWhere: lt(dailyUsage.checks, env.GUEST_CHECKS_PER_DAY),
		})
		.returning({ checks: dailyUsage.checks })
	if (taken.length === 0) throw limitReached()

	return { guestId, day }
}

export async function returnUsage({ guestId, day }: Usage) {
	await db
		.update(dailyUsage)
		.set({ checks: sql`${dailyUsage.checks} - 1` })
		.where(
			and(
				eq(dailyUsage.subject, getSubject(guestId)),
				eq(dailyUsage.day, day),
				gt(dailyUsage.checks, 0)
			)
		)
}

export async function getChecksLeft(owner: Owner | undefined) {
	if (owner?.userId) return "unlimited"

	const used = owner?.guestId ? await getGuestChecks(owner.guestId) : 0
	return Math.max(0, env.GUEST_CHECKS_PER_DAY - used)
}

export async function deleteOldUsage() {
	const { rowCount } = await db
		.delete(dailyUsage)
		.where(lt(dailyUsage.day, sql`current_date - ${USAGE_DAYS}::int`))
	return rowCount ?? 0
}
