# Foundly backend (Supabase + Next.js API routes)

This folder is an OVERLAY for the Foundly frontend project. Copy its contents into the frontend folder
and say yes when asked to replace files. (Or just use `foundly-fullstack.zip`, which is already merged.)

## What is inside
| Path | Job |
|---|---|
| `supabase/schema.sql` | Tables, security rules (RLS), Verified badge logic, accept/reject function, WhatsApp privacy |
| `supabase/seed.sql` | OPTIONAL demo founders and 6 sample posts |
| `lib/supabase.js` | Browser connection to Supabase |
| `lib/api.js` | The 17 functions the screens call (now real, no mock data) |
| `lib/server.js` | Server-only helpers for the AI routes |
| `app/api/analyze-idea/route.js` | AI Idea Analyzer |
| `app/api/icebreaker/route.js` | AI Icebreaker |
| `app/login`, `app/profile`, `app/posts/[id]`, `app/create`, `app/requests/[postId]` | Small edits: real sign-in, Sign out, error handling |
| `.env.local.example` | Your keys go here (copy to `.env.local`) |

## Setup (about 20 minutes)
1. **Create a project** at supabase.com (free). Wait until it is ready.
2. **Database**: open SQL Editor, paste all of `supabase/schema.sql`, click Run. Optionally run `seed.sql` too.
3. **Keys**: Project Settings > API. Copy the Project URL and the `anon` public key into `.env.local` (copy `.env.local.example`). Never use or share the `service_role` key.
4. **Redirect URLs**: Authentication > URL Configuration. Set Site URL to `http://localhost:3000` and add `http://localhost:3000/login` to Redirect URLs.
5. **GitHub sign-in**: github.com > Settings > Developer settings > OAuth Apps > New. Callback URL: `https://YOUR-REF.supabase.co/auth/v1/callback`. Paste the Client ID and Secret in Supabase > Authentication > Providers > GitHub, and enable it.
6. **Google sign-in**: Google Cloud Console > APIs & Services > Credentials > OAuth client ID (Web). Authorized redirect URI: `https://YOUR-REF.supabase.co/auth/v1/callback`. Paste the Client ID and Secret in Supabase > Authentication > Providers > Google, and enable it.
7. **Run**: `npm install` then `npm run dev`, open http://localhost:3000.
8. **Optional real AI**: put `ANTHROPIC_API_KEY` in `.env.local` and restart. Without it, the AI buttons still work using built-in rules. Check the current model name in Anthropic's docs and set `AI_MODEL` if needed.

## Deploy (Vercel)
Import the project, add the same environment variables, deploy. Then add your Vercel URL to Supabase Site URL and Redirect URLs (`https://YOUR-APP.vercel.app/login`).

## Security design (what protects your users)
- Row Level Security is ON for every table. The browser only uses the public anon key.
- You can read only your own full profile. Everyone else sees `public_profiles`, which has no WhatsApp number.
- WhatsApp numbers are released only between two people linked by an accepted request (`contacts_for`).
- Only the post owner can accept or reject (`respond_to_request`). There is no direct update on requests.
- Only the owner can delete a post. Only the applicant can cancel, and only while pending.
- Nobody can apply to their own post, or twice to the same post.
- `is_verified` and `auth_provider` are set by database triggers. The browser cannot fake them.
- AI keys stay on the server. Each user has a daily AI limit, with a rule-based fallback.

## Known simplifications
- Skills are stored as a list on the profile, and roles as JSON on the post (simpler than extra tables).
- The Verified badge means "signed in with Google or GitHub and profile complete", not proof of real identity.
- No email or push notifications yet.
