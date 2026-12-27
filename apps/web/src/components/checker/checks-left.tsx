import { SparklesIcon } from "lucide-react"
import Link from "next/link"

import { Spinner } from "@/components/ui/spinner"

function getCountText(checksLeft: number) {
	if (checksLeft === 0) return "No free AI checks left today"
	return `${checksLeft} free AI ${checksLeft === 1 ? "check" : "checks"} left today`
}

type ChecksLeftProps = {
	checksLeft: number | null | undefined
	loading: boolean
}

export function ChecksLeft({ checksLeft, loading }: ChecksLeftProps) {
	return (
		<div className='flex items-start gap-1.5'>
			{loading ? (
				<Spinner className='mt-px size-4.5 shrink-0' />
			) : (
				<SparklesIcon className='mt-px size-4.5 shrink-0' aria-hidden />
			)}
			<div>
				<p aria-live='polite' className='min-h-5'>
					{loading && "Counting your free AI checks"}
					{typeof checksLeft === "number" && getCountText(checksLeft)}
				</p>
				{!loading && checksLeft !== 0 && (
					<Link
						href='/login'
						className='text-ink underline underline-offset-4 hover:text-brand-hover'
					>
						Register for more free checks
					</Link>
				)}
			</div>
		</div>
	)
}
