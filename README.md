# Захиалга + Хүргэлт + Boost + Payroll (Full MVP)

**Stack:** Next.js 14 (App Router) + Prisma + PostgreSQL + TailwindCSS

## CodeSandbox дээр ажиллуулах
1) Repo-г upload/import хийнэ
2) **Environment Variables** хэсэгт:
```
DATABASE_URL=postgresql://<user>:<pass>@<host>:<port>/<db>?schema=public
```
(Supabase/Neon ашиглаж болно)
3) Terminal:
```
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed   # жишээ өгөгдөл
npm run dev
```
4) Routes:
- `/` Dashboard
- `/leads` Leads
- `/orders` Orders
- `/deliveries` Deliveries
- `/boosts` Boost campaigns & spend
- `/payroll` Operator/Courier цалин

## CPA логик
- Target: `1 USD/order` (100 cents) – Boosts хуудсан дээр өөрчилж болно
- Жишээ: $5 spend → Expected 5 orders → Actual 4 бол CPA=$1.25, Gap=1.
