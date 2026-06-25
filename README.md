# Train Schedule Frontend

Web client for the Train Schedule application. Built with Next.js (App Router),
TypeScript and Tailwind CSS.

## Requirements

- Node.js 18+
- A running instance of the backend API (see `train_schedule_app_back`)

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create the environment file and point it at the backend:

   ```bash
   cp .env.example .env.local
   ```

   `.env.local`:

   ```
   NEXT_PUBLIC_API_URL=http://localhost:4000/api
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

The app runs on `http://localhost:3000`.

## Features

- Register and log in (the JWT is stored in the browser)
- View the train schedule (available to everyone, including guests)
- Create and edit trains (registered users)
- Delete trains (admin only)
- Add trains via station dropdowns and date/time pickers

## Roles

| Role | What they can do |
| --- | --- |
| Guest | View the schedule |
| User | View, create, edit |
| Admin | View, create, edit, delete |

To test the admin role, log in with the admin account created by the backend
seed (`admin@example.com` / `admin123` by default).

## Scripts

- `npm run dev` - start the dev server
- `npm run build` - production build
- `npm run start` - run the production build
- `npm run lint` - run ESLint
