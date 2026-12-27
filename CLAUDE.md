Quyidagi kontekstni CLAUDE.md ga saqla (fayl bor bo'lsa, birlashtir), keyin oxiridagi "Keyingi qadamlar" bo'yicha davom et.

# 9er
To'liq IELTS practice platformasi: Writing, Reading, Listening, Speaking. Foydalanuvchi har bir bo'limni alohida mashq qiladi. Loyiha haqidagi matnlarda uni faqat Writing platformasi deb yozma.

## Stack
- pnpm monorepo, TypeScript. Muhit: Windows, Git Bash, Node 22, pnpm 9
- apps/web: Next.js 16 (App Router), Tailwind v4, shadcn/ui, next-themes. Faqat frontend
- apps/api: Express 5, Zod. Butun backend shu yerda, modullar src/modules/<nom>
- packages/db: Drizzle ORM, pg, PostgreSQL (Neon, Frankfurt)
- packages/types: umumiy tiplar

## Mahsulot qarorlari
- UI faqat inglizcha

## Admin panel
- Savollarni (Task 1 va Task 2) yuklash va tahrirlash
- Userlar soni o'sishi va tushishi grafigi
- Nechta user taskni boshlagani va nechtasi tugatgani statistikasi

## Dizayn
- Tilmoch.ai uslubidagi yashil UI, light va dark mode, Mulish shrifti
- Rang, radius, shrift o'lchami va soya faqat apps/web/src/app/globals.css tokenlaridan olinadi
- Yangi qiymat kerak bo'lsa, avval globals.css ga token qo'shiladi
- Asosiy yashil #2EC262, ustidagi matn oq
- shadcn komponentlari shu tokenlarga moslanadi
- Logo va ikonkalar o'zimizniki, Tilmoch'niki ishlatilmaydi

## Qoidalar
### Kod yozishda qat'iy qoidalar
- Custom rang, o'lcham va shunga o'xshash style qiymatlari yozilmaydi, faqat variable (token) ishlatiladi
- Berilgan vazifadan tashqariga chiqilmaydi, o'zingdan hech nima qo'shilmaydi
- Aytilmagan joy o'zgartirilmaydi
- Har bir ishda xavfsizlikka (security) qaraladi
- Kod optimizatsiyasiga e'tibor beriladi
- Bir xil UI ko'p joyda ishlatilsa, alohida reusable component qilib yoziladi
- Xato xabari userga aniq sababini tushunarli qilib aytadi, faqat "error" so'zi chiqarilmaydi

### Loyiha qoidalari
- Auth: Better Auth, Express ichida. Neon Auth ishlatilmaydi
- Lokal ishda Neon'ning dev branch'i, production emas
- .env commit qilinmaydi, DATABASE_URL chatga yozilmaydi
- Audio fayllar keyin Cloudflare R2'da
- Katta o'zgarishdan oldin reja ko'rsat va tasdiqni kut

## Taklif, hali tasdiqlanmagan
- `/` darhol practice sahifasi, alohida landing yo'q
- (Tasdiqlangan) Savol tanlash login'siz. Mashq va full test Start'ida login so'raladi. Essay checker guest uchun ochiq, natijani saqlash uchun login so'raladi
- SEO sahifalar: /writing/task-1, /writing/task-2
- (Tasdiqlangan) Login: Telegram bot. Kontakt yuboriladi, 6 xonali kod keladi (2 daqiqa ishlaydi), kod saytga yoziladi
- Deploy: web Vercel yoki Cloudflare Workers'da, api Railway, Render yoki Fly.io'da, DNS Cloudflare'da
- Domen: 9er brendiga mos nom sotib olishdan oldin tanlanadi, "IELTS" savdo belgisi ekani hisobga olinadi

## Etaplar (taklif, hali tasdiqlanmagan)
1. Asos va savol tanlash
2. Yozish ekrani
3. Login va saqlash
4. Admin: savollarni yuklash va tahrirlash
5. Essay checker, natija sahifasi, AI limiti
6. Mashqqa AI tekshiruv va qayta yozish
7. Full test
8. Profil, admin statistikasi, ishga tushirish

Admin panelga faqat admin deb belgilangan akkaunt kiradi (taklif).

## Keyingi qadamlar
1. Hozirgi holatni tekshir: globals.css va layout.tsx yangilanganmi, commit bormi. Style ulanmagan bo'lsa, globals.css faylini mendan so'ra
2. Tasdiqlanmagan takliflarni mendan bittalab so'ra va javoblarni CLAUDE.md ga yoz
3. Root'da `pnpm dev`: web va api birga ishga tushsin
4. apps/api: Express server, tsconfig, GET /health
5. packages/db: Drizzle config va Neon dev branch'iga ulanish, .env.example
6. Auth, keyin Writing sahifalari

Hozir faqat 1 va 2 ni bajar, keyin 3-5 uchun reja ko'rsat. Tasdiqlamagunimcha kod yozma.