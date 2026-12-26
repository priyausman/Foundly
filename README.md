# Foundly

**Find the co-founder your startup is missing.**

Foundly helps startup founders find co-founders with the skills their team lacks. A founder describes an idea, sees which skill areas are missing, and posts clear commitments (hours, investment, equity). Others see how well their skills match, send a request, and the founder accepts or rejects. After acceptance, both can open a WhatsApp chat.

## Features

- **Skill Gap Checker** with a Team Puzzle ring that shows what the team is missing
- **Match %** on every post, based on your skills
- **Commitment Card** showing hours, investment, equity and location
- **AI Idea Analyzer** and **AI Icebreaker**, with a rule-based fallback
- **Verified badge** for Google or GitHub sign-ins with a complete profile
- Accept or reject requests, cancel a request, delete a post
- WhatsApp numbers stay hidden until a request is accepted
- Light and dark theme

## Tech Stack

Next.js 14, React 18, Tailwind CSS, Supabase (PostgreSQL, Auth, Row Level Security), Vercel

## Run Locally

1. Run `npm install`
2. Create a free Supabase project, then run `supabase/schema.sql` in its SQL Editor (optional: `supabase/seed.sql` for sample data)
3. Copy `.env.local.example` to `.env.local` and fill in the values below
4. In Supabase, enable GitHub and Google sign-in, and add `http://localhost:3000/login` to Redirect URLs
5. Run `npm run dev` and open http://localhost:3000

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | `https://YOUR-REF.supabase.co` (nothing after `.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Your publishable (anon) key |
| `ANTHROPIC_API_KEY` | No | Server only. Without it, AI buttons use built-in rules |

## Note

The Verified badge means "signed in with Google or GitHub and profile complete". It is not proof of identity.
