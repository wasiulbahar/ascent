-- Week 10: expert link checks. Run once in the Supabase SQL editor, after week7.sql.
-- Candidate free links the automatic check couldn't confirm (data/link_candidates.json) are shown on
-- the Review screen. A reviewer approves or rejects each one; approved links appear to learners at once.

create table if not exists public.link_reviews (
  kind text not null check (kind in ('book', 'alt')),  -- a free copy of a work, or a free option for a stage
  path text not null,
  ref text not null,                                   -- the work id (book) or the stage number (alt)
  url text not null check (url ~ '^https://\S+$'),
  item jsonb not null default '{}',                    -- for alt: type, title, creator, length
  decision text not null check (decision in ('approve', 'reject')),
  reviewer_id uuid not null references auth.users on delete cascade,
  decided_at timestamptz not null default now(),
  primary key (kind, path, ref, url)
);
alter table public.link_reviews enable row level security;

-- Learners (signed in or not) see approved links; reviewers see every decision.
drop policy if exists "anyone reads approved links" on public.link_reviews;
create policy "anyone reads approved links" on public.link_reviews for select using (decision = 'approve' or public.is_reviewer());

-- Reviewers decide on the paths assigned to them; editors and admins on any path.
drop policy if exists "reviewers decide links" on public.link_reviews;
create policy "reviewers decide links" on public.link_reviews for insert with check (
  reviewer_id = auth.uid() and (public.is_staff() or (public.is_reviewer() and exists (
    select 1 from public.review_assignments a where a.reviewer_id = auth.uid() and a.path = link_reviews.path))));
drop policy if exists "reviewers change links" on public.link_reviews;
create policy "reviewers change links" on public.link_reviews for update
  using (public.is_staff() or (public.is_reviewer() and exists (
    select 1 from public.review_assignments a where a.reviewer_id = auth.uid() and a.path = link_reviews.path)))
  with check (reviewer_id = auth.uid());

grant select on public.link_reviews to anon, authenticated;
grant insert, update on public.link_reviews to authenticated;
