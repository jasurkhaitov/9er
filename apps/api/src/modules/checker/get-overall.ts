import type { Criterion } from "types"

export function getOverall(bands: Record<Criterion, number>) {
	const { taskResponse, coherence, vocabulary, grammar } = bands
	return Math.round((taskResponse + coherence + vocabulary + grammar) / 2) / 2
}
