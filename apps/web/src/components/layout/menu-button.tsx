import { MenuIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function MenuButton({ onClick }: { onClick: () => void }) {
	return (
		<Button
			variant='ghost'
			size='round'
			aria-label='Menu'
			onClick={onClick}
			className='rounded-control'
		>
			<MenuIcon />
		</Button>
	)
}
