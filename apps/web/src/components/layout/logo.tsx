import Image from "next/image"
import Link from "next/link"

export function Logo() {
	return (
		<Link href='/' className='shrink-0 rounded-control'>
			<Image
				src='/logo.svg'
				alt='9er'
				width={231}
				height={96}
				className='h-9 w-auto dark:hidden'
			/>
			<Image
				src='/logo-dark.svg'
				alt='9er'
				width={231}
				height={96}
				className='hidden h-9 w-auto dark:block'
			/>
		</Link>
	)
}
