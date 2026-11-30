-- Enable UUID extension
create extension if not exists "uuid-ossp" schema extensions;

-- Create enum for membership status
create type public.membership_status as enum ('pending', 'active', 'suspended');

-- Create profiles table
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  bio text,
  avatar_url text,
  membership_status public.membership_status not null default 'pending',
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;

-- Create policies for profiles
-- Users can read their own profile
create policy "Users can read their own profile"
  on public.profiles for select
  using (auth.uid() = id);

-- Users can read active members' profiles (non-sensitive fields)
create policy "Users can read active members' profiles"
  on public.profiles for select
  using (membership_status = 'active');

-- Users can update their own profile
create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Only service role can insert profiles (via trigger on signup)
create policy "Service role can insert profiles"
  on public.profiles for insert
  with check (auth.role() = 'service_role');

-- Create function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name, membership_status)
  values (new.id, new.email, 'pending');
  return new;
end;
$$ language plpgsql security definer set search_path = public;

-- Create trigger to auto-create profile on signup
create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Create indexes for better performance
create index profiles_membership_status_idx on public.profiles(membership_status);
create index profiles_created_at_idx on public.profiles(created_at desc);
