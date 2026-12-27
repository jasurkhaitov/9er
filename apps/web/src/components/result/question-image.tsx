"use client"

import Image from "next/image"
import { useState } from "react"

import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

type QuestionImageProps = {
	src: string
}

export function QuestionImage({ src }: QuestionImageProps) {
	const [status, setStatus] = useState<"loading" | "loaded" | "failed">(
		"loading"
	)

	return (
		<div className='relative grid aspect-4/3 place-items-center overflow-hidden rounded-control bg-sunken'>
			{status === "loading" && (
				<div role='status'>
					<Spinner className='size-6' />
					<span className='sr-only'>Loading the picture</span>
				</div>
			)}
			{status === "failed" ? (
				<p role='alert' className='p-4 text-center text-ink-muted'>
					We couldn’t load the picture. Refresh the page to try again.
				</p>
			) : (
				<Image
					src={src}
					alt='Picture of the question'
					fill
					loading='eager'
					unoptimized
					onLoad={() => setStatus("loaded")}
					onError={() => setStatus("failed")}
					className={cn(
						"object-scale-down",
						status === "loading" && "opacity-0"
					)}
				/>
			)}
		</div>
	)
}
