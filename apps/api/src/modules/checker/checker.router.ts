import express, { Router } from "express"

import { parseInput } from "../../lib/parse-input.js"
import { findOwner } from "../auth/find-owner.js"
import { runWithLimit } from "../usage/run-with-limit.js"
import { checkLimit, getChecksLeft } from "../usage/usage.service.js"
import {
	checkInputSchema,
	matchInputSchema,
	maxCheckBodySize,
	resultParamsSchema,
	scanInputSchema,
} from "./checker.schema.js"
import {
	checkEssay,
	findMismatches,
	getQuestionImage,
	getResult,
	scanText,
} from "./checker.service.js"

export const checkerRouter = Router()

checkerRouter.post(
	"/",
	express.json({ limit: maxCheckBodySize }),
	async (req, res) => {
		const input = parseInput(checkInputSchema, req.body)
		const saved = await runWithLimit(req, res, owner =>
			checkEssay(input, owner)
		)
		res.status(201).json(saved)
	}
)

checkerRouter.post(
	"/match",
	express.json({ limit: maxCheckBodySize }),
	async (req, res) => {
		const input = parseInput(matchInputSchema, req.body)
		await checkLimit(await findOwner(req))
		res
			.set("Cache-Control", "no-store")
			.json({ mismatches: await findMismatches(input) })
	}
)

checkerRouter.post(
	"/scan",
	express.json({ limit: maxCheckBodySize }),
	async (req, res) => {
		const input = parseInput(scanInputSchema, req.body)
		const result = await scanText(input)
		res.set("Cache-Control", "no-store").json(result)
	}
)

checkerRouter.get("/usage", async (req, res) => {
	const owner = await findOwner(req)
	res
		.set("Cache-Control", "private, no-store")
		.json({ checksLeft: await getChecksLeft(owner) })
})

checkerRouter.get("/:id", async (req, res) => {
	const { id } = parseInput(resultParamsSchema, req.params)
	const owner = await findOwner(req)
	res
		.set("Cache-Control", "private, no-store")
		.json(await getResult(id, owner))
})

checkerRouter.get("/:id/image", async (req, res) => {
	const { id } = parseInput(resultParamsSchema, req.params)
	const owner = await findOwner(req)
	const etag = `"${id}"`
	const { type, data } = await getQuestionImage(
		id,
		owner,
		req.get("If-None-Match") === etag
	)
	const cacheHeaders = { "Cache-Control": "private, no-cache", ETag: etag }
	if (!data) {
		res.writeHead(304, cacheHeaders).end()
		return
	}

	res
		.writeHead(200, {
			...cacheHeaders,
			"Content-Type": type,
			"X-Content-Type-Options": "nosniff",
		})
		.end(data)
})
