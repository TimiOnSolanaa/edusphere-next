-- Run this in your Supabase SQL editor to set up the database

-- Chat messages
create table if not exists messages (
  id uuid default gen_random_uuid() primary key,
  user_id text not null,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamp with time zone default now()
);

-- Flashcard sets
create table if not exists flashcard_sets (
  id uuid default gen_random_uuid() primary key,
  user_id text not null,
  topic text not null,
  cards jsonb not null default '[]',
  created_at timestamp with time zone default now()
);

-- Quiz results
create table if not exists quiz_results (
  id uuid default gen_random_uuid() primary key,
  user_id text not null,
  topic text not null,
  score integer not null,
  total integer not null,
  questions jsonb not null default '[]',
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security (keeps data private per user)
alter table messages enable row level security;
alter table flashcard_sets enable row level security;
alter table quiz_results enable row level security;
