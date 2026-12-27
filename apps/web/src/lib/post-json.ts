type ErrorBody = {
	error: { code: string; message: string; fields?: { message: string }[] }
}

export async function postJson<Data extends object>(
	path: string,
	body: object,
	signal?: AbortSignal
): Promise<Data | { errors: string[]; code?: string }> {
	const response = await fetch(`/api${path}`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body),
		signal,
	})
	if (response.ok) return (await response.json()) as Data

	const { error }: ErrorBody = await response.json()
	return {
		errors: error.fields?.map(field => field.message) ?? [error.message],
		code: error.code,
	}
}
