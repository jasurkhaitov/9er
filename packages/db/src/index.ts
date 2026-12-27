import { drizzle } from "drizzle-orm/node-postgres"
import { Pool } from "pg"

import * as schema from "./schema.js"

export {
	and,
	eq,
	gt,
	inArray,
	isNotNull,
	isNull,
	lt,
	sql,
} from "drizzle-orm"
export * from "./schema.js"

const IDLE_TIMEOUT_MS = 4 * 60 * 1000

export function createDb(connectionString: string) {
	const pool = new Pool({
		connectionString,
		max: 5,
		idleTimeoutMillis: IDLE_TIMEOUT_MS,
		keepAlive: true,
	})
	pool.on("error", error => console.error("Database:", error.message))

	return drizzle({ client: pool, schema })
}
