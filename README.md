# EventBrut

A small full-stack event management app. Event Managers create and manage events; Customers browse events and register for them.

## Stack

- **Client**: React (Vite), React Router, Tailwind CSS v4, Axios
- **Server**: Node.js, Express, Prisma, PostgreSQL
- **Auth**: username/password, JWT stored in an httpOnly cookie

## Prerequisites

- Node.js 20+
- A running PostgreSQL instance and an empty database for this app

## Setup

1. Install dependencies for the root, client, and server:

   ```
   npm run install:all
   ```

2. Create env files from the examples and fill in your own values:

   ```
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```

   `server/.env` needs a valid `DATABASE_URL` pointing at your PostgreSQL database and a `JWT_SECRET`.

3. Run the initial database migration:

   ```
   cd server
   npx prisma migrate dev
   ```

4. From the project root, start both the client and server in dev mode:

   ```
   npm run dev
   ```

   Client: http://localhost:5173
   Server: http://localhost:5000

## Roles

On sign up, choose a role:

- **Event Manager** — create, edit, and delete events; view who has registered for each event.
- **Customer** — browse events, register (subject to capacity), and cancel their own registrations from "My Registrations".
