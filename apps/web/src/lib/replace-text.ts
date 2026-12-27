export function replaceText(
	field: HTMLTextAreaElement | null,
	text: string
): boolean {
	if (!field) return false
	field.focus()
	field.select()
	return document.execCommand(text ? "insertText" : "delete", false, text)
}
