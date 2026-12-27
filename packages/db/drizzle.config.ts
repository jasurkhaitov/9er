import { config } from "dotenv"
import { defineConfig } from "drizzle-kit"

config({ path: "../../.env", quiet: true })

const url = process.env.DATABASE_URL
if (!url && process.argv.includes("migrate"))
	throw new Error("DATABASE_URL is missing. Add it to the .env file in the project root.")

export default defineConfig({
	dialect: "postgresql",
	schema: "./src/schema.ts",
	out: "./migrations",
	dbCredentials: { url: url ?? "" },
})
