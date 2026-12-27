export type ErrorCode =
	| "INVALID_JSON"
	| "INVALID_INPUT"
	| "NOT_FOUND"
	| "CHECK_FAILED"
	| "SCAN_FAILED"
	| "NO_TEXT"
	| "UNREADABLE_PHOTO"
	| "CHECKER_UNAVAILABLE"
	| "LIMIT_REACHED"
	| "TOO_LARGE"
	| "BAD_REQUEST"
	| "SERVER_ERROR"

export type FieldError = { field: string; message: string }

export class HttpError extends Error {
	constructor(
		readonly status: number,
		readonly code: ErrorCode,
		message: string,
		readonly fields?: FieldError[]
	) {
		super(message)
	}
}
