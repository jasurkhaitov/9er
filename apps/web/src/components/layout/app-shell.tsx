"use client"

import { useRef } from "react"

import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"

export function AppShell({ children }: { children: React.ReactNode }) {
	const shellRef = useRef<HTMLDivElement>(null)

	function toggleSidebar() {
		shellRef.current?.toggleAttribute("data-toggled")
	}

	return (
		<div ref={shellRef} className='group/shell flex h-dvh flex-col'>
			<Header onMenuClick={toggleSidebar} />
			<div className='relative flex min-h-0 flex-1'>
				<Sidebar />
				<div className='min-w-0 flex-1 overflow-y-auto'>{children}</div>
			</div>
		</div>
	)
}
