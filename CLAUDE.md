Save the context below to CLAUDE.md (merge it if the file already exists), then continue with "Next steps" at the end.

# 9er
A complete IELTS practice platform: Writing, Reading, Listening, Speaking. Users practise each section separately. In texts about the project, do not describe it as a Writing platform only.

## Stack
- pnpm monorepo, TypeScript. Environment: Windows, Git Bash, Node 22, pnpm 9
- apps/web: Next.js 16 (App Router), Tailwind v4, shadcn/ui, next-themes. Frontend only
- apps/api: Express 5, Zod. The whole backend is here, modules in src/modules/<name>
- packages/db: Drizzle ORM, pg, PostgreSQL (Neon, Frankfurt)
- packages/types: shared types

## Product decisions
- The UI is in English only

## Admin panel
- Upload and edit questions (Task 1 and Task 2)
- A chart of growth and decline in the number of users
- Statistics on how many users started a task and how many finished it

## Design
- Green UI in the style of Tilmoch.ai, light and dark mode, Mulish font
- Colors, radii, font sizes and shadows come only from the tokens in apps/web/src/app/globals.css
- If a new value is needed, add a token to globals.css first
- The main green is #2EC262, with white text on it
- shadcn components are adapted to these tokens
- The logo and icons are our own, Tilmoch's are not used

## Rules
### Strict rules for writing code
- Do not write custom colors, sizes or similar style values, use only variables (tokens)
- Do not go beyond the given task and do not add anything on your own
- Do not change anything that was not mentioned
- Consider security in every task
- Pay attention to code optimization
- If the same UI is used in many places, write it as a separate reusable component
- An error message tells the user the exact reason in a clear way, never just the word "error"

### Project rules
- Auth: Better Auth, inside Express. Neon Auth is not used
- Local work uses Neon's dev branch, not production
- .env is not committed, and DATABASE_URL is not written in the chat
- Audio files will go to Cloudflare R2 later
- Before a big change, show a plan and wait for approval

## Proposals, not approved yet
- `/` is the practice page right away, with no separate landing page
- (Approved) Choosing a question needs no login. Login is required at the Start of a practice or a full test. The essay checker is open to guests, and login is required to save a result
- SEO pages: /writing/task-1, /writing/task-2
- (Approved) Login: Telegram bot. The user sends their contact, gets a 6-digit code (valid for 2 minutes) and types the code on the site
- Deploy: web on Vercel or Cloudflare Workers, api on Railway, Render or Fly.io, DNS on Cloudflare
- Domain: a name that fits the 9er brand is chosen before buying, keeping in mind that "IELTS" is a trademark

## Stages (proposal, not approved yet)
1. Foundation and question selection
2. Writing screen
3. Login and saving
4. Admin: uploading and editing questions
5. Essay checker, result page, AI limit
6. AI check and rewriting in practice
7. Full test
8. Profile, admin statistics, launch

Only accounts marked as admin can open the admin panel (proposal).

## Next steps
1. Check the current state: are globals.css and layout.tsx updated, is there a commit. If the styles are not connected, ask me for the globals.css file
2. Ask me about the unapproved proposals one by one and write the answers to CLAUDE.md
3. `pnpm dev` in the root: web and api start together
4. apps/api: Express server, tsconfig, GET /health
5. packages/db: Drizzle config and connection to the Neon dev branch, .env.example
6. Auth, then the Writing pages

Do only 1 and 2 now, then show a plan for 3-5. Do not write code until I approve.
