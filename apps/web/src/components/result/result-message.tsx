type ResultMessageProps = {
	title: string
	text: string
	children: React.ReactNode
}

export function ResultMessage({ title, text, children }: ResultMessageProps) {
	return (
		<div className='mx-auto grid max-w-md justify-items-center gap-4 py-16 text-center'>
			<h1 className='text-heading'>{title}</h1>
			<p className='text-ink-muted'>{text}</p>
			{children}
		</div>
	)
}
