-- =====================================================================
-- Foundly database. Paste this whole file into Supabase > SQL Editor > Run.
-- Safe to run once on a fresh project.
-- =====================================================================

-- 1. PROFILES (one row per signed-in user; created automatically at sign-up)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default '' check (char_length(name) <= 80),
  bio text not null default '' check (char_length(bio) <= 500),
  experience text not null default 'Student' check (experience in ('Student','Beginner','Experienced')),
  skills text[] not null default '{}' check (cardinality(skills) <= 30),
  weekly_hours int not null default 10 check (weekly_hours between 0 and 168),
  investment_capacity bigint not null default 0 check (investment_capacity >= 0),
  linkedin_url text not null default '' check (char_length(linkedin_url) <= 200),
  github_url text not null default '' check (char_length(github_url) <= 200),
  whatsapp text not null default '' check (char_length(whatsapp) <= 20),
  auth_provider text not null default 'email',
  is_verified boolean not null default false,
  created_at timestamptz not null default now()
);

-- 2. POSTS (a founder's startup post)
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  startup_name text not null check (char_length(startup_name) between 1 and 80),
  idea text not null check (char_length(idea) between 15 and 1000),
  stage text not null check (stage in ('Idea','Prototype','Launched')),
  roles_needed jsonb not null check (jsonb_typeof(roles_needed) = 'array' and jsonb_array_length(roles_needed) between 1 and 6),
  hours_per_week int not null check (hours_per_week between 0 and 168),
  investment bigint not null default 0 check (investment >= 0),
  equity numeric not null default 0 check (equity between 0 and 100),
  location text not null check (location in ('Remote','Karachi','Hyderabad','Lahore','Islamabad')),
  ai_summary text not null default '' check (char_length(ai_summary) <= 200),
  created_at timestamptz not null default now()
);
create index posts_owner_idx on public.posts(owner_id);

-- 3. REQUESTS (an applicant says "I'm interested")
create table public.requests (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  applicant_id uuid not null references public.profiles(id) on delete cascade,
  message text not null check (char_length(message) between 1 and 600),
  status text not null default 'pending' check (status in ('pending','accepted','rejected')),
  created_at timestamptz not null default now(),
  unique (post_id, applicant_id)            -- one request per user per post
);
create index requests_post_idx on public.requests(post_id);
create index requests_applicant_idx on public.requests(applicant_id);

-- 4. AI USAGE (daily limit per user; only written by bump_ai_usage)
create table public.ai_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null default current_date,
  count int not null default 0,
  primary key (user_id, day)
);

-- =====================================================================
-- TRIGGERS
-- =====================================================================

-- Locks fields the browser must never control and computes the Verified badge.
create function public.profile_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    select coalesce(raw_app_meta_data->>'provider','email') into new.auth_provider
      from auth.users where id = new.id;
    new.auth_provider := coalesce(new.auth_provider, 'email');
  else
    new.id := old.id;
    new.auth_provider := old.auth_provider;
    new.created_at := old.created_at;
  end if;
  -- Verified = signed in with Google or GitHub + name, bio, a skill and WhatsApp filled
  new.is_verified := new.auth_provider in ('google','github')
    and btrim(new.name) <> '' and btrim(new.bio) <> ''
    and coalesce(array_length(new.skills,1),0) > 0
    and btrim(new.whatsapp) <> '';
  return new;
end $$;
create trigger profile_guard_trg before insert or update on public.profiles
  for each row execute function public.profile_guard();

-- Creates the profile row when someone signs up (name is pre-filled from Google/GitHub).
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name)
  values (new.id, left(coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''), 80))
  on conflict (id) do nothing;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- =====================================================================
-- ROW LEVEL SECURITY (who may read or change which rows)
-- =====================================================================
alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.requests enable row level security;
alter table public.ai_usage enable row level security;   -- no policies: only the function below can write

-- Profiles: you can read and edit ONLY your own full row (it contains your WhatsApp number).
create policy profiles_select_own on public.profiles for select to authenticated using (id = auth.uid());
create policy profiles_insert_own on public.profiles for insert to authenticated with check (id = auth.uid());
create policy profiles_update_own on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Posts: everyone signed in can read; only the owner can create or delete.
create policy posts_select on public.posts for select to authenticated using (true);
create policy posts_insert on public.posts for insert to authenticated with check (owner_id = auth.uid());
create policy posts_delete on public.posts for delete to authenticated using (owner_id = auth.uid());

-- Requests: the applicant and the post owner can read. Only an applicant can create (never on their own post).
create policy requests_select on public.requests for select to authenticated using (
  applicant_id = auth.uid()
  or exists (select 1 from public.posts p where p.id = post_id and p.owner_id = auth.uid()));
create policy requests_insert on public.requests for insert to authenticated with check (
  applicant_id = auth.uid() and status = 'pending'
  and exists (select 1 from public.posts p where p.id = post_id and p.owner_id <> auth.uid()));
-- An applicant can cancel (delete) their own request, but only while it is pending.
create policy requests_cancel on public.requests for delete to authenticated using (
  applicant_id = auth.uid() and status = 'pending');
-- There is NO update policy: accept and reject go through respond_to_request() below.

-- =====================================================================
-- PUBLIC PROFILE VIEW (everything except the WhatsApp number)
-- =====================================================================
create view public.public_profiles as
  select id, name, bio, experience, skills, weekly_hours, investment_capacity,
         linkedin_url, github_url, is_verified
  from public.profiles;
revoke all on public.public_profiles from public, anon;
grant select on public.public_profiles to authenticated;

-- =====================================================================
-- FUNCTIONS THE APP CALLS
-- =====================================================================

-- Accept or reject. Only the post owner, and only while the request is pending.
create function public.respond_to_request(p_request uuid, p_status text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_status not in ('accepted','rejected') then raise exception 'Invalid status'; end if;
  update public.requests r set status = p_status
   from public.posts p
   where r.id = p_request and p.id = r.post_id and p.owner_id = auth.uid() and r.status = 'pending';
  if not found then raise exception 'Request not found, already decided, or you are not the owner.'; end if;
end $$;

-- WhatsApp numbers are revealed only between two people linked by an ACCEPTED request.
create function public.contacts_for(p_ids uuid[]) returns table (id uuid, whatsapp text)
language sql stable security definer set search_path = public as $$
  select pr.id, pr.whatsapp from public.profiles pr
  where pr.id = any(p_ids) and pr.whatsapp <> ''
    and exists (
      select 1 from public.requests r join public.posts p on p.id = r.post_id
      where r.status = 'accepted'
        and ((r.applicant_id = auth.uid() and p.owner_id = pr.id)
          or (p.owner_id = auth.uid() and r.applicant_id = pr.id)));
$$;

-- Counts one AI call for today and says whether the user is still under the daily limit.
create function public.bump_ai_usage(p_limit int) returns boolean
language plpgsql security definer set search_path = public as $$
declare c int;
begin
  if auth.uid() is null then return false; end if;
  insert into public.ai_usage (user_id, day, count) values (auth.uid(), current_date, 1)
  on conflict (user_id, day) do update set count = public.ai_usage.count + 1
  returning count into c;
  return c <= p_limit;
end $$;

-- Only signed-in users may call these.
revoke execute on function public.respond_to_request(uuid, text) from public, anon;
revoke execute on function public.contacts_for(uuid[]) from public, anon;
revoke execute on function public.bump_ai_usage(int) from public, anon;
grant execute on function public.respond_to_request(uuid, text) to authenticated;
grant execute on function public.contacts_for(uuid[]) to authenticated;
grant execute on function public.bump_ai_usage(int) to authenticated;
-- TABLE PERMISSIONS (needed on newer Supabase projects, harmless on older ones)
grant usage on schema public to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, delete on public.posts to authenticated;
grant select, insert, delete on public.requests to authenticated;