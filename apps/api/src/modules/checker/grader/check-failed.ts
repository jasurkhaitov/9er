import { HttpError } from "../../../lib/http-error.js"

export const checkFailed = () =>
	new HttpError(
		502,
		"CHECK_FAILED",
		"We couldn’t check this essay. Please try again."
	)

export const scanFailed = () =>
	new HttpError(
		502,
		"SCAN_FAILED",
		"We couldn’t read this photo. Please try again."
	)

export const photoUnreadable = () =>
	new HttpError(
		422,
		"UNREADABLE_PHOTO",
		"We couldn’t read this photo. Try a clearer one."
	)
