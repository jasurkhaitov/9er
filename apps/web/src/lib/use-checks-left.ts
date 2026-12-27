"use client"

import { useEffect, useState } from "react"

export type ChecksLeftCount = number | "unlimited"

async function fetchChecksLeft() {
	try {
		const response = await fetch("/api/checker/usage", {
			signal: AbortSignal.timeout(10_000),
		})
		if (!response.ok) return null

		const { checksLeft } = (await response.json()) as {
			checksLeft: ChecksLeftCount
		}
		return checksLeft
	} catch {
		return null
	}
}

export function useChecksLeft(member: boolean) {
	const [count, setCount] = useState<ChecksLeftCount | null>()
	const checksLeft = count ?? (member ? "unlimited" : count)

	useEffect(() => {
		let active = true
		fetchChecksLeft().then(count => active && setCount(count))
		return () => {
			active = false
			setCount(undefined)
		}
	}, [])

	return {
		checksLeft,
		loading: checksLeft === undefined,
		refresh: async () => setCount(await fetchChecksLeft()),
	}
}
