import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { accounts, sessions, users, verifications } from "db"

import { db } from "../../db.js"
import { env } from "../../env.js"
import { CLIENT_IP_HEADER } from "../../lib/get-client-ip.js"
import { telegramLogin } from "./telegram-login.js"

const DAY_SECONDS = 24 * 60 * 60

export const auth = betterAuth({
	appName: "9er",
	baseURL: env.WEB_URL,
	basePath: "/auth",
	secret: env.BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, {
		provider: "pg",
		schema: {
			user: users,
			session: sessions,
			account: accounts,
			verification: verifications,
		},
	}),
	user: {
		additionalFields: {
			phone: { type: "string", required: false, input: false },
		},
	},
	session: { expiresIn: 30 * DAY_SECONDS, updateAge: DAY_SECONDS },
	rateLimit: { enabled: true },
	advanced: {
		database: { generateId: "uuid" },
		ipAddress: { ipAddressHeaders: [CLIENT_IP_HEADER] },
	},
	plugins: [telegramLogin()],
})
