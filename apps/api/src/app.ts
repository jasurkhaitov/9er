import { toNodeHandler } from "better-auth/node"
import express from "express"

import { env } from "./env.js"
import { errorHandler, notFound } from "./lib/error-handler.js"
import { CLIENT_IP_HEADER, getClientIp } from "./lib/get-client-ip.js"
import { auth } from "./modules/auth/auth.js"
import { checkerRouter } from "./modules/checker/checker.router.js"

export const app = express()

app.disable("x-powered-by")
app.set("trust proxy", env.TRUST_PROXY_HOPS ?? 1)

app.get("/health", (_req, res) => {
	res.json({ status: "ok" })
})
app.all("/auth/*path", (req, res) => {
	req.headers[CLIENT_IP_HEADER] = getClientIp(req).replace("/64", "")
	return toNodeHandler(auth)(req, res)
})
app.use("/checker", checkerRouter)

app.use(notFound)
app.use(errorHandler)
