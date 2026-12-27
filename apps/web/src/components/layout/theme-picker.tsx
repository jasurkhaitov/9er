"use client"

import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import { Segmented, SegmentedItem } from "@/components/ui/segmented"

const themes = [
	{ value: "light", label: "Light", icon: SunIcon },
	{ value: "dark", label: "Dark", icon: MoonIcon },
	{ value: "system", label: "System", icon: MonitorIcon },
]

export function ThemePicker() {
	const { theme, setTheme } = useTheme()

	return (
		<div className='grid gap-2'>
			<p id='theme-label' className='text-label'>
				Theme
			</p>
			<Segmented
				aria-labelledby='theme-label'
				value={theme}
				onValueChange={value => value && setTheme(value)}
				className='gap-1 rounded-panel border bg-sunken p-1'
			>
				{themes.map(({ value, label, icon: Icon }) => (
					<SegmentedItem key={value} value={value} className='flex-1'>
						<Icon className='size-4' aria-hidden />
						{label}
					</SegmentedItem>
				))}
			</Segmented>
		</div>
	)
}
