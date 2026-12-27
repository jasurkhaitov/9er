"use client"

import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import { FieldError } from "@/components/ui/field-error"
import { OTPField } from "@/components/ui/otp-field"
import { Spinner } from "@/components/ui/spinner"
import { authClient } from "@/lib/auth-client"
import { verifyCode } from "@/lib/telegram-login"

const AFTER_LOGIN = "/writing/checker"

export function LoginForm() {
	const router = useRouter()
	const { data: session, refetch } = authClient.useSession()
	const [code, setCode] = useState("")
	const [codeError, setCodeError] = useState<string>()
	const [checking, setChecking] = useState(false)
	const inputRef = useRef<HTMLInputElement>(null)

	useEffect(() => {
		if (!checking) inputRef.current?.focus()
	}, [checking])

	useEffect(() => {
		if (session) router.replace(AFTER_LOGIN)
	}, [session, router])

	async function handleComplete(value: string) {
		if (checking) return
		setChecking(true)
		setCodeError(undefined)

		const { error } = await verifyCode(value)
		if (!error) {
			await refetch()
			router.replace(AFTER_LOGIN)
			return
		}
		setCode("")
		setCodeError(error)
		setChecking(false)
	}

	return (
		<div className='flex w-full flex-col items-center gap-3'>
			<label htmlFor='login-code' className='text-label'>
				Enter the code
			</label>
			<OTPField
				id='login-code'
				inputRef={inputRef}
				autoFocus
				length={6}
				value={code}
				onValueChange={setCode}
				onValueComplete={handleComplete}
				disabled={checking}
			/>
			<FieldError>{codeError}</FieldError>
			{checking && (
				<p
					role='status'
					className='flex items-center gap-1.5 text-caption text-ink-muted'
				>
					<Spinner className='size-4.5' />
					Logging you in
				</p>
			)}
		</div>
	)
}
