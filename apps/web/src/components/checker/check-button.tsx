import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

type CheckButtonProps = {
	loading: boolean
	onClick?: () => void
	ref?: React.Ref<HTMLButtonElement>
}

export function CheckButton({ loading, onClick, ref }: CheckButtonProps) {
	return (
		<Button
			ref={ref}
			size='panel'
			className='relative'
			disabled={loading}
			aria-label={loading ? "Loading" : undefined}
			onClick={onClick}
		>
			<span className={loading ? "invisible" : undefined}>Check my essay</span>
			{loading && <Spinner className='absolute text-current' />}
		</Button>
	)
}
