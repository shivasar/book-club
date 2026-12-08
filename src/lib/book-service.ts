import { supabase } from '@/lib/supabase-client';
import type { Book, ShelfEntry } from '@/lib/book-types';
import { MOCK_BOOKS } from '@/lib/book-types';

// For now, use mock data. Later, replace with real API or database queries
const USE_MOCK_DATA = true;

export async function getBooks(filters?: { genre?: string; year?: number; search?: string }): Promise<Book[]> {
  if (USE_MOCK_DATA) {
    let books = [...MOCK_BOOKS];

    if (filters?.genre) {
      books = books.filter((b) => b.genre === filters.genre);
    }

    if (filters?.year) {
      books = books.filter((b) => b.publication_year === filters.year);
    }

    if (filters?.search) {
      const query = filters.search.toLowerCase();
      books = books.filter(
        (b) =>
          b.title.toLowerCase().includes(query) ||
          b.author.toLowerCase().includes(query) ||
          b.description.toLowerCase().includes(query)
      );
    }

    return books;
  }

  // TODO: Replace with real database query
  const { data, error } = await supabase.from('books').select('*');
  if (error) throw error;
  return data as Book[];
}

export async function getBookById(id: string): Promise<Book | null> {
  if (USE_MOCK_DATA) {
    return MOCK_BOOKS.find((b) => b.id === id) || null;
  }

  // TODO: Replace with real database query
  const { data, error } = await supabase.from('books').select('*').eq('id', id).single();
  if (error) return null;
  return data as Book;
}

export async function getShelfEntry(userId: string, bookId: string): Promise<ShelfEntry | null> {
  const { data, error } = await supabase
    .from('shelf_entries')
    .select('*')
    .eq('user_id', userId)
    .eq('book_id', bookId)
    .single();

  if (error || !data) return null;
  return data as ShelfEntry;
}

export async function getUserShelf(userId: string, shelf: string): Promise<ShelfEntry[]> {
  const { data, error } = await supabase
    .from('shelf_entries')
    .select('*')
    .eq('user_id', userId)
    .eq('shelf', shelf);

  if (error) return [];
  return data as ShelfEntry[];
}

export async function addToShelf(
  userId: string,
  bookId: string,
  shelf: 'want_to_read' | 'currently_reading' | 'read',
  rating?: number,
  notes?: string
): Promise<ShelfEntry | null> {
  const { data, error } = await supabase
    .from('shelf_entries')
    .upsert(
      {
        user_id: userId,
        book_id: bookId,
        shelf,
        rating,
        notes,
      },
      { onConflict: 'user_id,book_id' }
    )
    .select()
    .single();

  if (error) {
    console.error('Error adding to shelf:', error);
    return null;
  }

  return data as ShelfEntry;
}

export async function removeFromShelf(userId: string, bookId: string): Promise<boolean> {
  const { error } = await supabase
    .from('shelf_entries')
    .delete()
    .eq('user_id', userId)
    .eq('book_id', bookId);

  if (error) {
    console.error('Error removing from shelf:', error);
    return false;
  }

  return true;
}

export async function updateShelfEntry(
  entryId: string,
  updates: Partial<Omit<ShelfEntry, 'id' | 'user_id' | 'book_id' | 'created_at'>>
): Promise<ShelfEntry | null> {
  const { data, error } = await supabase
    .from('shelf_entries')
    .update(updates)
    .eq('id', entryId)
    .select()
    .single();

  if (error) {
    console.error('Error updating shelf entry:', error);
    return null;
  }

  return data as ShelfEntry;
}
