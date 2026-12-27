import {
	and,
	eq,
	essayResults,
	essays,
	guests,
	questionImages,
	sql,
} from "db"
import type { CheckResult, Mismatch } from "types"

import { db } from "../../db.js"
import { HttpError } from "../../lib/http-error.js"
import type { Owner } from "../auth/find-owner.js"
import type { CheckInput, MatchInput, ScanInput } from "./checker.schema.js"
import { getOverall } from "./get-overall.js"
import { grader } from "./grader/create-grader.js"
import { SAMPLE_MODEL } from "./grader/sample-grader.js"

const ownedEssay = (id: string, { userId, guestId }: Owner) =>
	and(
		eq(essays.id, id),
		userId ? eq(essays.userId, userId) : eq(essays.guestId, guestId!)
	)

export async function checkEssay(input: CheckInput, owner: Owner) {
	const { bands, feedback } = await grader.grade(input)
	const { questionType, resultType, question, image, essay } = input
	const isInEssay = ({ quote }: { quote: string }) =>
		quote !== "" && essay.includes(quote)

	return db.transaction(async tx => {
		const [guest] = owner.guestId
			? await tx
					.select({ userId: guests.userId })
					.from(guests)
					.where(eq(guests.id, owner.guestId))
					.for("share")
			: []
		const savedOwner = guest?.userId ? { userId: guest.userId } : owner

		const [saved] = await tx
			.insert(essays)
			.values({ ...savedOwner, questionType, resultType, question, essay })
			.returning({ id: essays.id })
		if (!saved) throw new Error("The essay was not saved")

		await tx.insert(essayResults).values({
			essayId: saved.id,
			...bands,
			overall: getOverall(bands),
			feedback: feedback && {
				...feedback,
				mistakes: feedback.mistakes.filter(isInEssay),
				wordChoices: feedback.wordChoices?.filter(isInEssay),
			},
			model: grader.model,
		})
		if (image)
			await tx.insert(questionImages).values({
				essayId: saved.id,
				type: image.type,
				data: Buffer.from(image.data, "base64"),
			})
		return saved
	})
}

export async function findMismatches(input: MatchInput): Promise<Mismatch[]> {
	const mismatches = await grader.findMismatches(input)
	const given = {
		questionType: true,
		question: Boolean(input.question),
		picture: Boolean(input.image),
		essay: true,
	}
	return mismatches.filter(({ part }) => given[part])
}

export async function scanText(input: ScanInput) {
	const text = (await grader.readText(input)).trim()
	if (!text)
		throw new HttpError(
			422,
			"NO_TEXT",
			"No text found. Try a clearer photo."
		)
	return { text }
}

export async function getResult(
	id: string,
	owner: Owner | undefined
): Promise<CheckResult> {
	const row =
		owner &&
		(await db.query.essays.findFirst({
			where: ownedEssay(id, owner),
			with: { result: true, image: { columns: { essayId: true } } },
		}))
	if (!row || !row.result)
		throw new HttpError(404, "NOT_FOUND", "This result does not exist.")

	const { questionType, question, image, essay, result } = row
	const { taskResponse, coherence, vocabulary, grammar } = result
	return {
		id,
		questionType,
		question,
		hasImage: Boolean(image),
		essay,
		overall: result.overall,
		bands: { taskResponse, coherence, vocabulary, grammar },
		feedback: result.feedback,
		sample: result.model === SAMPLE_MODEL,
	}
}

export async function getQuestionImage(
	id: string,
	owner: Owner | undefined,
	isCached: boolean
) {
	const [image] = owner
		? await db
				.select({
					type: questionImages.type,
					data: isCached
						? sql<null>`null`
						: sql<string>`encode(${questionImages.data}, 'base64')`,
				})
				.from(questionImages)
				.innerJoin(essays, eq(essays.id, questionImages.essayId))
				.where(ownedEssay(id, owner))
		: []
	if (!image)
		throw new HttpError(404, "NOT_FOUND", "This picture does not exist.")

	return {
		type: image.type,
		data: image.data === null ? null : Buffer.from(image.data, "base64"),
	}
}
