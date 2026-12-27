import type { z } from "zod"

import { HttpError } from "./http-error.js"

export function parseInput<Schema extends z.ZodType>(
	schema: Schema,
	input: unknown
): z.output<Schema> {
	const result = schema.safeParse(input)
	if (result.success) return result.data

	throw new HttpError(
		400,
		"INVALID_INPUT",
		"Please check what you entered.",
		result.error.issues.map(({ path, message }) => ({
			field: path.join("."),
			message,
		}))
	)
}
