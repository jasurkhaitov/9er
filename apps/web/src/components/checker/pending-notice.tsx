import { DialogTitle } from "@/components/ui/dialog"
import { DotsSpinner } from "@/components/ui/dots-spinner"

type PendingNoticeProps = {
	title: string
	text: string
}

export function PendingNotice({ title, text }: PendingNoticeProps) {
	return (
		<div
			role='status'
			className='grid justify-items-center gap-6 py-4 text-center'
		>
			<DotsSpinner />
			<div className='grid gap-2'>
				<DialogTitle>{title}</DialogTitle>
				<p className='text-balance text-ink-muted'>{text}</p>
			</div>
		</div>
	)
}
