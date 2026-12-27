"use client"

import { ImagePlusIcon, Trash2Icon } from "lucide-react"
import Image from "next/image"
import { useEffect, useEffectEvent, useId, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field-error"
import { cn } from "@/lib/utils"

const imageTypes = ["image/jpeg", "image/png", "image/webp"]
export const maxImageMb = 5

export const imageRules = `JPEG, JPG, PNG or WebP, up to ${maxImageMb} MB`

function getImageError(file: File) {
	if (!imageTypes.includes(file.type)) {
		return "This file is not a JPEG, JPG, PNG or WebP picture."
	}
	if (file.size > maxImageMb * 1024 * 1024) {
		return `This picture is larger than ${maxImageMb} MB.`
	}
	return null
}

type ImageFieldProps = {
	label: string
	value: File | null
	onChange: (file: File | null) => void
	problem?: string
	inputRef?: React.Ref<HTMLInputElement>
}

export function ImageField({
	label,
	value,
	onChange,
	problem,
	inputRef,
}: ImageFieldProps) {
	const [error, setError] = useState<string | null>(null)
	const fieldRef = useRef<HTMLDivElement>(null)
	const errorId = useId()
	const emptyError = error ?? problem

	function addFile(file: File) {
		const fileError = getImageError(file)
		setError(fileError)
		onChange(fileError ? null : file)
	}

	function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
		const file = event.target.files?.[0]
		event.target.value = ""
		if (file) addFile(file)
	}

	const handlePaste = useEffectEvent((event: ClipboardEvent) => {
		const file = event.clipboardData?.files[0]
		if (value && !problem) return
		if (!file || event.clipboardData?.getData("text/plain")) return

		const dialog = document.querySelector("[role=dialog]")
		if (dialog && !dialog.contains(fieldRef.current)) return

		event.preventDefault()
		addFile(file)
	})

	useEffect(() => {
		const listener = (event: ClipboardEvent) => handlePaste(event)
		document.addEventListener("paste", listener)
		return () => document.removeEventListener("paste", listener)
	}, [])

	return (
		<div ref={fieldRef} className='grid grid-cols-1 gap-1'>
			<span className='text-label'>{label}</span>
			{value ? (
				<div
					className={cn(
						"flex items-center gap-4 rounded-panel border p-3",
						problem && "border-danger"
					)}
				>
					<ImagePreview file={value} />
					<div className='min-w-0 flex-1'>
						<p className='truncate'>{value.name}</p>
						{problem ? (
							<FieldError>{problem}</FieldError>
						) : (
							<p className='text-caption text-ink-muted'>Added</p>
						)}
					</div>
					<Button
						variant='ghost'
						size='round'
						aria-label='Remove picture'
						onClick={() => onChange(null)}
					>
						<Trash2Icon />
					</Button>
				</div>
			) : (
				<label className='relative grid justify-items-center gap-1 rounded-panel border border-dashed border-switch-off p-6 text-center hover:bg-canvas has-focus-visible:border-brand has-aria-invalid:border-danger'>
					<ImagePlusIcon aria-hidden />
					<span className='text-action-text'>Add a picture</span>
					<span className='text-caption text-ink-muted'>
						Drop it here, paste it or choose a file.
					</span>
					{emptyError && (
						<span
							id={errorId}
							role='alert'
							className='text-caption text-danger'
						>
							{emptyError}
						</span>
					)}
					<input
						ref={inputRef}
						type='file'
						aria-invalid={Boolean(emptyError)}
						aria-describedby={errorId}
						accept={imageTypes.join(",")}
						onChange={handleFile}
						className='absolute inset-0 cursor-pointer opacity-0'
					/>
				</label>
			)}
		</div>
	)
}

function ImagePreview({ file }: { file: File }) {
	const [url, setUrl] = useState<string>()

	useEffect(() => {
		const reader = new FileReader()
		reader.onload = () => setUrl(reader.result as string)
		reader.readAsDataURL(file)
		return () => reader.abort()
	}, [file])

	return (
		<div className='relative h-15 w-15 shrink-0 overflow-hidden rounded-control border bg-canvas @4xl:w-30'>
			{url && (
				<Image src={url} alt='' fill unoptimized className='object-contain' />
			)}
		</div>
	)
}
