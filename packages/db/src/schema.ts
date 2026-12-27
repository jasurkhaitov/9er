import { relations, sql } from "drizzle-orm"
import {
	boolean,
	check,
	customType,
	date,
	index,
	integer,
	jsonb,
	numeric,
	pgEnum,
	pgTable,
	primaryKey,
	text,
	timestamp,
	uniqueIndex,
	uuid,
} from "drizzle-orm/pg-core"
import type { Feedback } from "types"

export const questionType = pgEnum("question_type", [
	"task1-academic",
	"task1-general",
	"task2",
])

export const resultType = pgEnum("result_type", ["detailed", "score"])

const createdAt = () =>
	timestamp("created_at", { withTimezone: true }).notNull().defaultNow()

const updatedAt = () =>
	timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()

export const users = pgTable("users", {
	id: uuid().primaryKey().defaultRandom(),
	name: text().notNull(),
	email: text().notNull().unique(),
	emailVerified: boolean("email_verified").notNull().default(false),
	image: text(),
	phone: text(),
	createdAt: createdAt(),
	updatedAt: updatedAt(),
})

export const sessions = pgTable(
	"sessions",
	{
		id: uuid().primaryKey().defaultRandom(),
		userId: uuid("user_id")
			.notNull()
			.references(() => users.id, { onDelete: "cascade" }),
		token: text().notNull().unique(),
		expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
		ipAddress: text("ip_address"),
		userAgent: text("user_agent"),
		createdAt: createdAt(),
		updatedAt: updatedAt(),
	},
	table => [index("sessions_user_id_idx").on(table.userId)]
)

export const accounts = pgTable(
	"accounts",
	{
		id: uuid().primaryKey().defaultRandom(),
		userId: uuid("user_id")
			.notNull()
			.references(() => users.id, { onDelete: "cascade" }),
		providerId: text("provider_id").notNull(),
		accountId: text("account_id").notNull(),
		accessToken: text("access_token"),
		refreshToken: text("refresh_token"),
		idToken: text("id_token"),
		accessTokenExpiresAt: timestamp("access_token_expires_at", {
			withTimezone: true,
		}),
		refreshTokenExpiresAt: timestamp("refresh_token_expires_at", {
			withTimezone: true,
		}),
		scope: text(),
		password: text(),
		createdAt: createdAt(),
		updatedAt: updatedAt(),
	},
	table => [
		uniqueIndex("accounts_provider_account_idx").on(
			table.providerId,
			table.accountId
		),
		index("accounts_user_id_idx").on(table.userId),
	]
)

export const verifications = pgTable(
	"verifications",
	{
		id: uuid().primaryKey().defaultRandom(),
		identifier: text().notNull(),
		value: text().notNull(),
		expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
		createdAt: createdAt(),
		updatedAt: updatedAt(),
	},
	table => [index("verifications_identifier_idx").on(table.identifier)]
)

export const loginCodes = pgTable("login_codes", {
	telegramId: text("telegram_id").primaryKey(),
	name: text().notNull(),
	phone: text(),
	codeHash: text("code_hash").notNull().unique(),
	messageId: integer("message_id"),
	expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
})

export const guests = pgTable("guests", {
	id: uuid().primaryKey().defaultRandom(),
	tokenHash: text("token_hash").notNull().unique(),
	userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
	createdAt: timestamp("created_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
	lastSeenAt: timestamp("last_seen_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
})

export const essays = pgTable(
	"essays",
	{
		id: uuid().primaryKey().defaultRandom(),
		guestId: uuid("guest_id").references(() => guests.id, {
			onDelete: "cascade",
		}),
		userId: uuid("user_id").references(() => users.id, {
			onDelete: "cascade",
		}),
		questionType: questionType("question_type").notNull(),
		resultType: resultType("result_type").notNull(),
		question: text().notNull().default(""),
		essay: text().notNull(),
		createdAt: timestamp("created_at", { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	table => [
		index("essays_guest_id_idx").on(table.guestId),
		index("essays_user_id_idx").on(table.userId),
	]
)

const bytea = customType<{ data: Buffer }>({ dataType: () => "bytea" })

export const questionImages = pgTable("question_images", {
	essayId: uuid("essay_id")
		.primaryKey()
		.references(() => essays.id, { onDelete: "cascade" }),
	type: text().notNull(),
	data: bytea().notNull(),
})

const band = (name: string) =>
	numeric(name, { precision: 2, scale: 1, mode: "number" }).notNull()

export const essayResults = pgTable(
	"essay_results",
	{
		essayId: uuid("essay_id")
			.primaryKey()
			.references(() => essays.id, { onDelete: "cascade" }),
		overall: band("overall"),
		taskResponse: band("task_response"),
		coherence: band("coherence"),
		vocabulary: band("vocabulary"),
		grammar: band("grammar"),
		feedback: jsonb().$type<Feedback>(),
		model: text().notNull(),
		createdAt: timestamp("created_at", { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	table => [
		check(
			"bands_in_range",
			sql`least(${table.overall}, ${table.taskResponse}, ${table.coherence}, ${table.vocabulary}, ${table.grammar}) >= 0 and greatest(${table.overall}, ${table.taskResponse}, ${table.coherence}, ${table.vocabulary}, ${table.grammar}) <= 9`
		),
	]
)

export const essaysRelations = relations(essays, ({ one }) => ({
	result: one(essayResults, {
		fields: [essays.id],
		references: [essayResults.essayId],
	}),
	image: one(questionImages, {
		fields: [essays.id],
		references: [questionImages.essayId],
	}),
}))

export const dailyUsage = pgTable(
	"daily_usage",
	{
		subject: text().notNull(),
		day: date().notNull(),
		checks: integer().notNull().default(0),
	},
	table => [primaryKey({ columns: [table.subject, table.day] })]
)
