<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/a689dfa1-9f08-474d-b61b-a8333670dd79

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Start backend server:
   `npm run server:dev`
4. In another terminal, run the app:
   `npm run dev`

## Backend API

- `GET /api/health` - health check
- `POST /api/contact` - submit contact form (`name`, `email`, `subject`, `message`)
- `GET /api/contact` - list submitted messages (Supabase)

## Supabase setup

1. Create a table named `contact_messages` (or set `SUPABASE_CONTACT_TABLE`) with columns:
   - `id uuid primary key default gen_random_uuid()`
   - `name text not null`
   - `email text not null`
   - `subject text not null`
   - `message text not null`
   - `created_at timestamptz not null default now()`
2. Add these vars in your `.env`:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SUPABASE_CONTACT_TABLE` (optional, default: `contact_messages`)
