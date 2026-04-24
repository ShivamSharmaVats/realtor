# Relatora Frontend (Next.js 16 + Prisma + Auth)

This app keeps the existing Relatora frontend style and adds:

- secure sign up / sign in / sign out
- role-based access (`USER`, `ADMIN`)
- protected admin dashboard
- full listing CRUD from admin
- database-backed listings for homepage, listings, rent, and house detail pages

## 1. Environment variables

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

Required values:

- `DATABASE_URL`
- `AUTH_SECRET`

Optional seed overrides:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `ADMIN_NAME`

## 2. Install and generate Prisma client

```bash
npm install
npm run prisma:generate
```

## 3. Run database migrations

```bash
npm run prisma:migrate -- --name init
```

## 4. Seed default admin + starter listings

```bash
npm run prisma:seed
```

Default admin if not overridden in `.env`:

- email: `admin@relatora.com`
- password: `Admin123!`

## 5. Run the app

```bash
npm run dev
```

Open `http://localhost:3000`.

## Key routes

- `/signin` - login page
- `/signup` - account creation
- `/admin` - protected admin dashboard (admin role only)
- `/listings` - active sale listings
- `/rent` - active rental listings
- `/house/[id]` - listing detail page

Legacy `.html` URLs are redirected in `next.config.ts`.
