import { LoaderCircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export function Spinner({ className }: { className?: string }) {
	return (
		<LoaderCircleIcon
			className={cn("animate-spin text-brand", className)}
			aria-hidden
		/>
	)
}
