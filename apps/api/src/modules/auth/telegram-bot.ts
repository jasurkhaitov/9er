import { setTimeout as wait } from "node:timers/promises"

import { Bot, type Context, GrammyError, InlineKeyboard, Keyboard } from "grammy"
import type { User } from "grammy/types"

import { env } from "../../env.js"
import { addRequest } from "./code-requests.js"
import {
	CODE_MS,
	createCode,
	findCodeMessage,
	isKnown,
	returnExpiredMessage,
	saveCodeMessage,
	takeExpiredMessages,
} from "./login-code.service.js"

const RETRY_MS = 5000
const EXPIRY_DELAY_MS = 1000
const EXPIRY_RETRY_MS = 60 * 1000
const WRONG_TOKEN_CODES = [401, 404]
const TOO_MANY_REQUESTS = 429

const helpText = "Send /login to get a login code."
const tooManyText = "Too many codes. Please try again in 10 minutes."

const contactKeyboard = new Keyboard()
	.requestContact("Share my phone number")
	.resized()
	.oneTime()
const removeKeyboard = { remove_keyboard: true } as const
const renewKeyboard = new InlineKeyboard().text("🔄 Renew", "renew")

const bot = new Bot(env.TELEGRAM_BOT_TOKEN)

const logError = (error: unknown) =>
	console.error(
		"Telegram bot:",
		error instanceof Error ? error.message : "Unknown error"
	)

const isRefused = (error: unknown) =>
	error instanceof GrammyError &&
	error.error_code < 500 &&
	error.error_code !== TOO_MANY_REQUESTS

async function showExpired(telegramId: string, messageId: number) {
	try {
		await bot.api.editMessageText(
			telegramId,
			messageId,
			"🔒 Code expired. Press <b>Renew</b> to get a new one.",
			{ parse_mode: "HTML", reply_markup: renewKeyboard }
		)
		return true
	} catch (error) {
		return isRefused(error)
	}
}

export async function showLoggedIn(telegramId: string, messageId: number) {
	try {
		await bot.api.editMessageText(
			telegramId,
			messageId,
			"✅ You're logged in to 9er."
		)
	} catch (error) {
		logError(error)
	}
}

async function expireMessages() {
	try {
		for (const { telegramId, messageId } of await takeExpiredMessages()) {
			if (!messageId || (await showExpired(telegramId, messageId))) continue
			await returnExpiredMessage(telegramId, messageId)
			setTimeout(expireMessages, EXPIRY_RETRY_MS)
		}
	} catch (error) {
		logError(error)
	}
}

const planExpiry = () => setTimeout(expireMessages, CODE_MS + EXPIRY_DELAY_MS)

async function showCode(ctx: Context, code: string, messageId?: number) {
	const text = `🔐 Your 9er code: <code>${code}</code>\n\nIt works for 2 minutes. Do not share it with anyone.`
	if (messageId)
		try {
			await ctx.editMessageText(text, { parse_mode: "HTML" })
			return messageId
		} catch (error) {
			logError(error)
		}
	const message = await ctx.reply(text, { parse_mode: "HTML" })
	return message.message_id
}

async function sendCode(
	ctx: Context,
	from: User,
	{ phone, messageId }: { phone?: string; messageId?: number } = {}
) {
	const telegramId = String(from.id)
	const oldMessageId = await findCodeMessage(telegramId)
	const code = await createCode({
		telegramId,
		name: [from.first_name, from.last_name].filter(Boolean).join(" "),
		phone,
	})
	planExpiry()
	const newMessageId = await showCode(ctx, code, messageId)
	await saveCodeMessage(telegramId, code, newMessageId)

	if (oldMessageId && oldMessageId !== newMessageId)
		await showExpired(telegramId, oldMessageId)
}

const askContact = (ctx: Context) =>
	ctx.reply(
		"Welcome to 9er! Press the button below to share your phone number, and we will send you a code.",
		{ reply_markup: contactKeyboard }
	)

const privateChat = bot.chatType("private")

privateChat.command(["start", "login"], async ctx => {
	const telegramId = String(ctx.from.id)
	if (!(await isKnown(telegramId))) return askContact(ctx)
	if (!addRequest(telegramId)) return ctx.reply(tooManyText)

	return sendCode(ctx, ctx.from)
})

privateChat.on("message:contact", async ctx => {
	const { user_id: ownerId, phone_number: phone } = ctx.message.contact
	if (ownerId !== ctx.from.id)
		return ctx.reply("Please share your own number with the button below.", {
			reply_markup: contactKeyboard,
		})
	if (!addRequest(String(ctx.from.id))) return ctx.reply(tooManyText)

	await ctx.reply("Thank you!", { reply_markup: removeKeyboard })
	return sendCode(ctx, ctx.from, { phone: `+${phone.replace(/\D/g, "")}` })
})

privateChat.on("callback_query:data", async ctx => {
	const telegramId = String(ctx.from.id)
	if (!(await isKnown(telegramId))) {
		await ctx.answerCallbackQuery()
		return askContact(ctx)
	}
	if (!addRequest(telegramId))
		return ctx.answerCallbackQuery({ text: tooManyText, show_alert: true })

	await ctx.answerCallbackQuery()
	return sendCode(ctx, ctx.from, {
		messageId: ctx.callbackQuery.message?.message_id,
	})
})

privateChat.on("message", ctx =>
	ctx.reply(helpText, { reply_markup: removeKeyboard })
)

async function setUpBot() {
	void expireMessages()
	planExpiry()
	try {
		await bot.api.setMyCommands(
			[{ command: "login", description: "Get a login code" }],
			{ scope: { type: "all_private_chats" } }
		)
	} catch (error) {
		logError(error)
	}
}

bot.catch(({ error }) => logError(error))

export async function startBot() {
	try {
		await bot.start({
			allowed_updates: ["message", "callback_query"],
			onStart: ({ username }) => {
				console.log(`Telegram bot: @${username}`)
				void setUpBot()
			},
		})
	} catch (error) {
		if (
			error instanceof GrammyError &&
			WRONG_TOKEN_CODES.includes(error.error_code)
		) {
			console.error("Telegram bot: TELEGRAM_BOT_TOKEN in .env is not valid.")
			return
		}
		logError(error)
		await wait(RETRY_MS)
		return startBot()
	}
}
