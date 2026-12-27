import Link from "next/link"

import { HelpLink } from "@/components/layout/help-link"
import { Logo } from "@/components/layout/logo"
import { MenuButton } from "@/components/layout/menu-button"
import { buttonVariants } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

export function Header({ onMenuClick }: { onMenuClick: () => void }) {
	const { data: session, isPending } = authClient.useSession()

	return (
		<header className='flex h-14 shrink-0 items-center gap-2 border-b bg-surface pr-3 pl-2 md:h-16 md:gap-6 md:pr-6 md:pl-4'>
			<MenuButton onClick={onMenuClick} />
			<div className='mr-auto md:-ml-3'>
				<Logo />
			</div>
			<HelpLink />
			{!session && (
				<Link
					href='/login'
					className={cn(
						buttonVariants({ variant: "action", size: "control" }),
						"max-md:px-4.5",
						isPending &&
							"pointer-events-none animate-pulse bg-line text-transparent"
					)}
				>
					Login
				</Link>
			)}
		</header>
	)
}
