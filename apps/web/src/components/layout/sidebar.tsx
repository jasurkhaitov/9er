import { FileCheckIcon, LayoutGridIcon } from "lucide-react"
import { usePathname } from "next/navigation"

import { NavItem } from "@/components/layout/nav-item"
import { ProfileDialog } from "@/components/layout/profile-dialog"
import { SettingsDialog } from "@/components/layout/settings-dialog"
import { authClient } from "@/lib/auth-client"

export function Sidebar() {
	const pathname = usePathname()
	const { data: session } = authClient.useSession()

	return (
		<nav
			aria-label='Sections'
			className='flex w-60 shrink-0 flex-col overflow-x-hidden overflow-y-auto border-r bg-surface py-2 transition-[width,translate,visibility] duration-300 motion-reduce:transition-none max-md:invisible max-md:absolute max-md:inset-y-0 max-md:left-0 max-md:z-40 max-md:-translate-x-full max-md:shadow-panel max-md:group-data-toggled/shell:visible max-md:group-data-toggled/shell:translate-x-0 md:w-16 md:group-data-toggled/shell:w-60'
		>
			<NavItem
				icon={LayoutGridIcon}
				label='Overview'
				href='/'
				active={pathname === "/"}
			/>
			<hr className='my-2' />
			<NavItem
				icon={FileCheckIcon}
				label='AI Writing Checker'
				href='/writing/checker'
				active={pathname.startsWith("/writing")}
			/>
			<hr className='my-2' />
			<SettingsDialog />
			{session && (
				<div className='mt-auto'>
					<ProfileDialog
						name={session.user.name}
						phone={session.user.phone}
					/>
				</div>
			)}
		</nav>
	)
}
