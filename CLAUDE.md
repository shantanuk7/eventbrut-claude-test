# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

**EventBrut** — a full-stack event management app. Event Managers create and manage events; Customers browse events and register for them (capacity-limited). Stack: React 19 + Vite client, Express + Prisma + PostgreSQL server, JWT auth stored in an httpOnly cookie.

## Commands

Setup:
```
npm run install:all                         # installs root, client, server deps
cp server/.env.example server/.env          # then fill in DATABASE_URL + JWT_SECRET
cp client/.env.example client/.env
cd server && npx prisma migrate dev
```

Dev (from root, runs client + server concurrently):
```
npm run dev        # client: http://localhost:5173, server: http://localhost:5000
```

Client-only (`cd client`):
```
npm run dev        # vite dev server
npm run build       # vite build
npm run lint        # oxlint (Rust-based linter, NOT eslint)
npm run preview     # vite preview
```

Server-only (`cd server`):
```
npm run dev              # nodemon src/index.js
npm run start            # node src/index.js
npm run prisma:migrate
npm run prisma:generate
npm run prisma:studio
```

**No test framework is configured anywhere in this repo** — no jest/vitest/playwright, no test files, no `test` script in any package.json. Don't assume test infrastructure exists.

## Architecture

**Backend request flow**: `routes/` (declarative permission chains — `requireAuth`, `requireRole('MANAGER')`) → `controllers/` (thin, `asyncHandler`-wrapped, delegate only) → `services/` (Prisma queries + business rules) → Prisma → PostgreSQL.

- Resource-level authorization (e.g. "does this manager own this event?") lives in services via helpers like `assertOwnership`, not in middleware — middleware only handles authentication and coarse role checks.
- Error handling: services/controllers throw typed `AppError` subclasses (`server/src/utils/errors.js`) — `BadRequestError`, `ConflictError`, `UnauthorizedError`, `ForbiddenError`, `NotFoundError`. Only the centralized `errorHandler` middleware writes error responses (it also special-cases Prisma's `P2002` unique-constraint violation to a 409).
- `registration.service.js` wraps its capacity-check + duplicate-check + create inside a `prisma.$transaction`, double-guarding against races by also catching `P2002` inside the transaction.
- Auth: username/password + bcrypt, JWT signed as `{ sub: user.id, role }`, stored in an httpOnly cookie (`sameSite: lax`, `secure` only in production, 7-day expiry). Middleware in `server/src/middleware/`: `requireAuth`, `attachUserIfPresent` (optional auth for public routes), `requireRole(role)`.

**Data model** (`server/prisma/schema.prisma`):
- `User` — `role` enum `MANAGER | CUSTOMER`; owns `Event[]` and `Registration[]`.
- `Event` — belongs to a manager (`managerId`, cascade delete); `capacity` is nullable (`null` = unlimited).
- `Registration` — unique constraint on `[eventId, customerId]` prevents duplicate signups; cascade deletes on both FKs.

**Client**: `AuthContext`/`useAuth` (plain React Context, no Redux/Zustand) hydrates the session on mount via `authApi.me()`. `client/src/api/*.js` is one thin axios-wrapper file per resource (`auth.js`, `events.js`, `registrations.js`), all sharing a single `axios.create({ withCredentials: true })` instance in `api/client.js` — cookie-based auth relies on `withCredentials`. No React Query/SWR; components manage their own loading/error state. Routing (`App.jsx`) is a flat `react-router-dom` v7 tree with role-gated route groups wrapped in `<Route element={<ProtectedRoute role="MANAGER"/>}>` (outlet-based guard), not per-page guards.

**Design system**: Tailwind v4 is configured entirely in CSS (`client/src/index.css` `@theme` block) — there is no `tailwind.config.js`, and Vite integration is via the `@tailwindcss/vite` plugin. This defines the neo-brutalist tokens: `brutal-*` colors (yellow/pink/blue/green/red/black/white/gray) and hard-edged offset shadows `shadow-brutal-sm|brutal|brutal-lg` (no blur). `client/src/components/ui/` primitives (`Button`, `Card`, `Badge`, `Input`, `Modal`, `Select`, `Textarea`) hard-code this look, including a "press" interaction on click (`active:translate-x-1 active:translate-y-1 active:shadow-none`). New UI should reuse these existing primitives and the `brutal-*`/`shadow-brutal*` tokens rather than inventing new colors or shadows — `Button.jsx`'s `VARIANTS` map is the pattern to follow for variant-based styling.

## Environment variables

Server (`server/.env`, validated at startup in `server/src/config/env.js` — missing `DATABASE_URL`/`JWT_SECRET` throws):
- `DATABASE_URL` — Postgres connection string
- `JWT_SECRET` — required, no default
- `JWT_EXPIRES_IN` — default `7d`
- `PORT` — default `5000`
- `CLIENT_ORIGIN` — default `http://localhost:5173` (used for CORS)
- `NODE_ENV`

Client (`client/.env`):
- `VITE_API_URL` — e.g. `http://localhost:5000/api`
