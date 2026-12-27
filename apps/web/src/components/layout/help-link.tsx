import { CircleQuestionMarkIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip"

const telegramUrl = "https://t.me/jasurkhaitov"

export function HelpLink() {
	return (
		<Tooltip>
			<TooltipTrigger
				render={
					<a
						href={telegramUrl}
						target='_blank'
						rel='noopener noreferrer'
						aria-label='Help'
						className={buttonVariants({ variant: "ghost", size: "round" })}
					/>
				}
			>
				<CircleQuestionMarkIcon />
			</TooltipTrigger>
			<TooltipContent>Help</TooltipContent>
		</Tooltip>
	)
}
