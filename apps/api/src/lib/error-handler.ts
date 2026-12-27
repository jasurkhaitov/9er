import type { ErrorRequestHandler, RequestHandler } from "express"

import { HttpError } from "./http-error.js"

export const notFound: RequestHandler = () => {
	throw new HttpError(404, "NOT_FOUND", "This address does not exist.")
}

function toHttpError(error: unknown) {
	if (error instanceof HttpError) return error

	const { status, type } = (error ?? {}) as { status?: number; type?: string }
	if (type === "entity.parse.failed")
		return new HttpError(400, "INVALID_JSON", "The request is not valid JSON.")
	if (status === 413)
		return new HttpError(413, "TOO_LARGE", "The request is too large.")
	if (status && status >= 400 && status < 500)
		return new HttpError(status, "BAD_REQUEST", "The request is not valid.")

	console.error(error instanceof Error && error.cause ? error.cause : error)
	return new HttpError(
		500,
		"SERVER_ERROR",
		"Something went wrong. Please try again."
	)
}

export const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
	if (res.headersSent) return next(error)

	const { status, code, message, fields } = toHttpError(error)
	res.status(status).json({ error: { code, message, fields } })
}
