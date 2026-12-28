# 🎯 9er

An IELTS practice platform for Writing, Reading, Listening and Speaking.

## ✅ What works today

- 📝 **AI Writing Checker** for Task 1 (Academic and General) and Task 2: band scores for each criterion, mistakes with corrections, and advice
- 📷 **Scan**: turn a photo of a question or an essay into text
- 🔐 **Login with Telegram**: a bot sends a 6-digit code
- 👤 **Guest mode**: one free check a day without an account
- 🌗 Light and dark mode

## 🚧 Planned

- 📚 Practice questions and full tests for all four skills
- 📊 An admin panel for questions and statistics

## 🧱 Tech stack

| Folder | What it is |
| --- | --- |
| 🖥️ `apps/web` | Next.js 16, Tailwind CSS v4 |
| ⚙️ `apps/api` | Express 5, Zod, Better Auth, grammY |
| 🗄️ `packages/db` | Drizzle ORM, PostgreSQL |
| 🧩 `packages/types` | Shared TypeScript types |

🤖 Essays are checked by Gemini or Claude. You choose the provider in `.env`.

## 🚀 Run it locally

You need Node.js 22, pnpm 9, a PostgreSQL database and a Telegram bot from [@BotFather](https://t.me/BotFather).

1. Install the packages:

   ```bash
   pnpm install
   ```

2. Create a `.env` file in the project root:

   ```bash
   DATABASE_URL=
   BETTER_AUTH_SECRET=
   TELEGRAM_BOT_TOKEN=
   AI_PROVIDER=sample
   ```

   - `DATABASE_URL`: your PostgreSQL connection string
   - `BETTER_AUTH_SECRET`: a random string of at least 32 characters
   - `TELEGRAM_BOT_TOKEN`: the token from BotFather
   - `AI_PROVIDER`: `sample` gives test results without an AI key. For real checks, use `gemini` with `GEMINI_API_KEY` or `claude` with `ANTHROPIC_API_KEY`, and set the model in `AI_MODEL`

3. Put your bot's username in `apps/web/src/lib/telegram-bot.ts`.

4. Create the database tables:

   ```bash
   pnpm db:migrate
   ```

5. Start the site and the API:

   ```bash
   pnpm dev
   ```

🌐 Open http://localhost:3000.
