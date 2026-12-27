import type { LucideIcon } from "lucide-react"
import Link from "next/link"

export const navItemClass =
	"flex h-10 w-full items-center gap-3.5 pr-4 pl-5.5 text-caption font-medium whitespace-nowrap text-ink hover:bg-hover aria-[current=page]:bg-canvas aria-[current=page]:hover:bg-hover aria-[current=page]:font-bold aria-[current=page]:[&_svg]:text-brand"

export const navFadeClass =
	"transition-opacity duration-300 motion-reduce:transition-none md:opacity-0 md:group-data-toggled/shell:opacity-100"

type NavItemContentProps = {
	icon: LucideIcon
	label: string
}

export function NavItemContent({ icon: Icon, label }: NavItemContentProps) {
	return (
		<>
			<Icon className='size-5 shrink-0' aria-hidden />
			<span className={navFadeClass}>{label}</span>
		</>
	)
}

type NavItemProps = NavItemContentProps & {
	href: string
	active?: boolean
}

export function NavItem({ href, active, ...content }: NavItemProps) {
	return (
		<Link
			href={href}
			aria-current={active ? "page" : undefined}
			className={navItemClass}
		>
			<NavItemContent {...content} />
		</Link>
	)
}
