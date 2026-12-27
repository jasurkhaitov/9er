import type { Metadata } from "next"

import { LoginForm } from "@/components/login/login-form"
import { buttonVariants } from "@/components/ui/button"
import { BOT_NAME, BOT_URL } from "@/lib/telegram-bot"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
	title: "Log in",
}

export default function LoginPage() {
	return (
		<main className='flex min-h-full items-center justify-center p-3 md:p-6'>
			<div className='flex w-full max-w-md flex-col items-center gap-6 text-center'>
				<h1 className='text-heading'>Log in with Telegram</h1>
				<div className='flex flex-col items-center gap-3'>
					<p className='text-ink-muted'>
						Get a 6-digit code from our Telegram bot{" "}
						<a
							href={BOT_URL}
							target='_blank'
							rel='noopener noreferrer'
							className='text-ink underline underline-offset-4'
						>
							@{BOT_NAME}
						</a>
						.<br />
						New here? This also creates your account.
					</p>
					<a
						href={BOT_URL}
						target='_blank'
						rel='noopener noreferrer'
						className={cn(buttonVariants({ size: "panel" }))}
					>
						Open Telegram bot
					</a>
				</div>
				<LoginForm />
			</div>
		</main>
	)
}
