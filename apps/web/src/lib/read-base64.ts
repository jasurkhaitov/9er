export function readBase64(file: File) {
	return new Promise<string>((resolve, reject) => {
		const reader = new FileReader()
		reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "")
		reader.onerror = () => reject(reader.error)
		reader.readAsDataURL(file)
	})
}
