-- Create books table
create table public.books (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  author text not null,
  description text,
  cover_url text,
  genre text,
  publication_year integer,
  isbn text unique,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

-- Create shelf_entries table (many-to-many between users and books)
create type public.shelf_type as enum ('want_to_read', 'currently_reading', 'read');

create table public.shelf_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  book_id uuid not null references public.books(id) on delete cascade,
  shelf public.shelf_type not null default 'want_to_read',
  rating integer check (rating is null or (rating >= 1 and rating <= 5)),
  notes text,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  unique(user_id, book_id)
);

-- Enable Row Level Security
alter table public.books enable row level security;
alter table public.shelf_entries enable row level security;

-- Books are publicly readable
create policy "Books are publicly readable"
  on public.books for select
  using (true);

-- Users can read their own shelf entries
create policy "Users can read their own shelf entries"
  on public.shelf_entries for select
  using (auth.uid() = user_id);

-- Users can insert shelf entries for themselves
create policy "Users can insert shelf entries for themselves"
  on public.shelf_entries for insert
  with check (auth.uid() = user_id);

-- Users can update their own shelf entries
create policy "Users can update their own shelf entries"
  on public.shelf_entries for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Users can delete their own shelf entries
create policy "Users can delete their own shelf entries"
  on public.shelf_entries for delete
  using (auth.uid() = user_id);

-- Service role can manage books
create policy "Service role can manage books"
  on public.books for all
  using (auth.role() = 'service_role');

-- Create indexes for better performance
create index books_genre_idx on public.books(genre);
create index books_publication_year_idx on public.books(publication_year);
create index books_title_idx on public.books(title);
create index shelf_entries_user_id_idx on public.shelf_entries(user_id);
create index shelf_entries_book_id_idx on public.shelf_entries(book_id);
create index shelf_entries_shelf_idx on public.shelf_entries(shelf);
