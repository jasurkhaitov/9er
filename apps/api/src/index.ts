import { app } from "./app.js"
import { startCleanup } from "./cleanup.js"
import { env } from "./env.js"
import { startBot } from "./modules/auth/telegram-bot.js"

app.listen(env.PORT, env.HOST, error => {
	if (error) throw error
	console.log(`API: http://${env.HOST}:${env.PORT}`)
	startCleanup()
	void startBot()
})
