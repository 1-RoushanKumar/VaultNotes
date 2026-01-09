-- Notes Table:
create table notes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null default auth.uid(),
  title text,
  content text,
  created_at timestamptz default now()
);