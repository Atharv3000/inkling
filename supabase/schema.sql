-- Inkling database schema for Supabase. Paste into the SQL editor and run once.

-- Public profile: just a username for leaderboards.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique check (username ~ '^[A-Za-z0-9_]{3,20}$'),
  created_at timestamptz not null default now()
);
create unique index if not exists profiles_username_lower on public.profiles (lower(username));

-- One row per player, per game, per daily puzzle.
create table if not exists public.results (
  user_id uuid not null references auth.users(id) on delete cascade,
  game text not null check (length(game) <= 40),
  day int not null check (day between 1 and 100000),
  won boolean not null default false,
  score int,
  bucket text check (length(bucket) <= 20),
  detail jsonb check (pg_column_size(detail) <= 4000),
  created_at timestamptz not null default now(),
  primary key (user_id, game, day)
);
create index if not exists results_game_day on public.results (game, day);

alter table public.profiles enable row level security;
alter table public.results enable row level security;

-- Table access for the site's visitors. Row level security (below) still decides which rows each person can touch.
-- (Explicit, so it works even when "Grant API access to new tables automatically" is off.)
grant usage on schema public to anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant insert, update on public.profiles to authenticated;
grant select, insert on public.results to authenticated;

-- Anyone can see usernames; you can only create or change your own.
drop policy if exists "profiles readable" on public.profiles;
create policy "profiles readable" on public.profiles for select using (true);
drop policy if exists "own profile insert" on public.profiles;
create policy "own profile insert" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- You can only read and write your own results. Results can't be edited once saved (no update policy).
drop policy if exists "own results read" on public.results;
create policy "own results read" on public.results for select using (auth.uid() = user_id);
drop policy if exists "own results insert" on public.results;
create policy "own results insert" on public.results for insert with check (auth.uid() = user_id);

-- Create a profile automatically at sign-up, using the username chosen on the form when it is free.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare u text := new.raw_user_meta_data->>'username';
begin
  if u is null or u !~ '^[A-Za-z0-9_]{3,20}$' or exists (select 1 from public.profiles where lower(username) = lower(u)) then
    u := 'player_' || substr(replace(new.id::text, '-', ''), 1, 8);
  end if;
  insert into public.profiles (id, username) values (new.id, u) on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Daily leaderboard: top players for one game and day, showing only username and score.
drop function if exists public.leaderboard(text, int);
create or replace function public.leaderboard(p_game text, p_day int, p_limit int default 20)
returns table (username text, score int, won boolean)
language sql stable security definer set search_path = public as $$
  select p.username, r.score, r.won
  from public.results r join public.profiles p on p.id = r.user_id
  where r.game = p_game and r.day = p_day and p.username is not null
  order by r.won desc, r.score desc nulls last, r.created_at asc
  limit least(greatest(coalesce(p_limit, 20), 1), 100);
$$;
grant execute on function public.leaderboard(text, int, int) to anon, authenticated;

-- Where the signed-in player placed for one game and day.
create or replace function public.my_rank(p_game text, p_day int)
returns table (rank int, total int, score int)
language sql stable security definer set search_path = public as $$
  with ranked as (
    select r.user_id, r.score,
           (row_number() over (order by r.won desc, r.score desc nulls last, r.created_at asc))::int as rank,
           (count(*) over ())::int as total
    from public.results r join public.profiles p on p.id = r.user_id
    where r.game = p_game and r.day = p_day and p.username is not null
  )
  select rank, total, score from ranked where user_id = auth.uid();
$$;
grant execute on function public.my_rank(text, int) to authenticated;

-- Most games solved on one day.
create or replace function public.daily_solvers(p_day int)
returns table (username text, solved int, played int)
language sql stable security definer set search_path = public as $$
  select p.username, (count(*) filter (where r.won))::int as solved, count(*)::int as played
  from public.results r join public.profiles p on p.id = r.user_id
  where r.day = p_day and p.username is not null
  group by p.username
  order by solved desc, played desc, p.username asc
  limit 50;
$$;
grant execute on function public.daily_solvers(int) to anon, authenticated;

-- Longest winning streaks still going (last win on p_day or the day before), one row per player and game.
create or replace function public.streak_board(p_day int)
returns table (username text, game text, streak int)
language sql stable security definer set search_path = public as $$
  with w as (
    select user_id, game, day, day - (row_number() over (partition by user_id, game order by day))::int as grp
    from public.results where won and day <= p_day
  ), runs as (
    select user_id, game, max(day) as last_day, count(*)::int as len from w group by user_id, game, grp
  )
  select p.username, runs.game, runs.len
  from runs join public.profiles p on p.id = runs.user_id
  where runs.last_day >= p_day - 1 and p.username is not null
  order by runs.len desc, p.username asc
  limit 50;
$$;
grant execute on function public.streak_board(int) to anon, authenticated;
