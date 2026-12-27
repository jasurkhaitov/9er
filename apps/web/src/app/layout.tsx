import type { Metadata } from "next"
import { Mulish } from "next/font/google"
import { ThemeProvider } from "next-themes"
import { AppShell } from "@/components/layout/app-shell"
import "./globals.css"

const mulish = Mulish({ subsets: ["latin"], variable: "--font-mulish" })

export const metadata: Metadata = {
	title: "IELTS Practice Online",
	description:
		"IELTS practice platform for Writing, Reading, Listening and Speaking",
}

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang='en' className={mulish.variable} suppressHydrationWarning>
			<body className='min-h-dvh antialiased' suppressHydrationWarning>
				<ThemeProvider attribute='class' defaultTheme='system' enableSystem>
					<AppShell>{children}</AppShell>
				</ThemeProvider>
			</body>
		</html>
	)
}
