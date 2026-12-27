import { getSessionCookie } from "better-auth/cookies"
import type { Metadata } from "next"
import { headers } from "next/headers"

import { CheckerForm } from "@/components/checker/checker-form"

export const metadata: Metadata = {
	title: "AI Writing Checker",
}

export const instant = false

export default async function CheckerPage() {
	const member = Boolean(getSessionCookie(await headers()))

	return (
		<main className='flex min-h-full flex-col p-3 md:px-6 md:pt-4 md:pb-6 lg:px-10 2xl:px-0'>
			<h1 className='sr-only'>AI Writing Checker</h1>
			<div className='mx-auto flex w-full flex-1 flex-col gap-3 md:gap-4 2xl:w-11/12'>
				<CheckerForm member={member} />
			</div>
		</main>
	)
}
