import type { Mistake } from "types"

export type EssayPart = { start: number; text: string; mistake?: number }

export function splitEssay(essay: string, mistakes: Mistake[]): EssayPart[] {
	const marks: { start: number; end: number; mistake: number }[] = []

	mistakes.forEach(({ quote }, mistake) => {
		let start = essay.indexOf(quote)
		while (start !== -1) {
			const from = start
			const end = from + quote.length
			if (!marks.some(mark => from < mark.end && mark.start < end)) {
				marks.push({ start: from, end, mistake })
				return
			}
			start = essay.indexOf(quote, from + 1)
		}
	})
	marks.sort((a, b) => a.start - b.start)

	const parts: EssayPart[] = []
	let position = 0
	for (const { start, end, mistake } of marks) {
		if (start > position)
			parts.push({ start: position, text: essay.slice(position, start) })
		parts.push({ start, text: essay.slice(start, end), mistake })
		position = end
	}
	if (position < essay.length)
		parts.push({ start: position, text: essay.slice(position) })
	return parts
}
