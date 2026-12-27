import { NextResponse, type NextRequest } from "next/server"

const COOKIE_NAME = "guest_token"
const MONTH_SECONDS = 30 * 24 * 60 * 60

export const config = { matcher: "/writing/checker/:path*" }

export function proxy(request: NextRequest) {
	const response = NextResponse.next()
	const token = request.cookies.get(COOKIE_NAME)?.value

	if (token)
		response.cookies.set(COOKIE_NAME, token, {
			httpOnly: true,
			sameSite: "lax",
			secure: process.env.NODE_ENV === "production",
			maxAge: MONTH_SECONDS,
		})
	return response
}
