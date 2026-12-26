import {createClient} from '@supabase/supabase-js';
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const configured=!!(url&&key);
// Placeholders keep the build working before .env.local exists; api.js shows a clear message instead.
export const supabase=createClient(url||'https://placeholder.supabase.co',key||'placeholder-key',{auth:{flowType:'pkce'}});
