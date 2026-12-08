'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getBookById, getShelfEntry, addToShelf, removeFromShelf, updateShelfEntry } from '@/lib/book-service';
import type { Book, ShelfEntry } from '@/lib/book-types';
import { useAuth } from '@/components/auth-provider';
import { ChevronLeft, Star } from 'lucide-react';
import Link from 'next/link';

interface BookDetailProps {
  bookId: string;
}

export function BookDetail({ bookId }: BookDetailProps) {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [book, setBook] = useState<Book | null>(null);
  const [shelfEntry, setShelfEntry] = useState<ShelfEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [rating, setRating] = useState<number | null>(null);
  const [notes, setNotes] = useState('');
  const [selectedShelf, setSelectedShelf] = useState<'want_to_read' | 'currently_reading' | 'read'>('want_to_read');

  useEffect(() => {
    async function loadBook() {
      setLoading(true);
      const foundBook = await getBookById(bookId);
      setBook(foundBook);

      if (user && foundBook) {
        const entry = await getShelfEntry(user.id, foundBook.id);
        setShelfEntry(entry);
        if (entry) {
          setSelectedShelf(entry.shelf);
          setRating(entry.rating || null);
          setNotes(entry.notes || '');
        }
      }
      setLoading(false);
    }
    loadBook();
  }, [bookId, user]);

  if (loading || !book) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <div className="text-slate-600 dark:text-slate-400">Loading...</div>
      </div>
    );
  }

  const handleAddToShelf = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    setUpdating(true);
    const entry = await addToShelf(user.id, book.id, selectedShelf, rating || undefined, notes || undefined);
    if (entry) {
      setShelfEntry(entry);
    }
    setUpdating(false);
  };

  const handleRemoveFromShelf = async () => {
    if (!user) return;

    setUpdating(true);
    const success = await removeFromShelf(user.id, book.id);
    if (success) {
      setShelfEntry(null);
      setRating(null);
      setNotes('');
      setSelectedShelf('want_to_read');
    }
    setUpdating(false);
  };

  const handleUpdateRating = async (newRating: number) => {
    if (!user || !shelfEntry) return;

    setUpdating(true);
    const updated = await updateShelfEntry(shelfEntry.id, { rating: newRating });
    if (updated) {
      setRating(newRating);
      setShelfEntry(updated);
    }
    setUpdating(false);
  };

  return (
    <main id="main-content" className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:to-slate-800 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/library" className="inline-flex items-center text-amber-600 dark:text-amber-400 hover:underline mb-6">
          <ChevronLeft className="w-4 h-4" />
          Back to Library
        </Link>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 md:p-8">
            {/* Cover */}
            <div className="md:col-span-1">
              <div className="aspect-[3/4] overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-700">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={book.cover_url} alt={book.title} className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Details */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{book.title}</h1>
                <p className="text-lg text-slate-600 dark:text-slate-300">by {book.author}</p>
                <div className="flex gap-4 mt-4 text-sm text-slate-600 dark:text-slate-400">
                  <span>{book.genre}</span>
                  <span>•</span>
                  <span>{book.publication_year}</span>
                </div>
              </div>

              {book.description && (
                <div>
                  <h2 className="font-semibold text-slate-900 dark:text-white mb-2">About this book</h2>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{book.description}</p>
                </div>
              )}

              {/* Shelf Management */}
              {!authLoading && (
                <div className="border-t border-slate-200 dark:border-slate-700 pt-6">
                  {user ? (
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="shelf-select" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Add to shelf
                        </label>
                        <select
                          id="shelf-select"
                          value={selectedShelf}
                          onChange={(e) => setSelectedShelf(e.target.value as 'want_to_read' | 'currently_reading' | 'read')}
                          disabled={updating}
                          className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 dark:focus:ring-amber-400 disabled:opacity-50"
                        >
                          <option value="want_to_read">Want to read</option>
                          <option value="currently_reading">Currently reading</option>
                          <option value="read">Read</option>
                        </select>
                      </div>

                      {shelfEntry && (
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Your rating</label>
                          <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                onClick={() => handleUpdateRating(star)}
                                disabled={updating}
                                className="text-2xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                aria-label={`Rate ${star} stars`}
                              >
                                <Star
                                  className={`w-6 h-6 ${
                                    rating && rating >= star ? 'fill-yellow-400 text-yellow-400' : 'text-slate-400 dark:text-slate-600'
                                  }`}
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {shelfEntry && (
                        <div>
                          <label htmlFor="notes" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Notes
                          </label>
                          <textarea
                            id="notes"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Your thoughts about this book..."
                            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 dark:focus:ring-amber-400 disabled:opacity-50 resize-none"
                            rows={3}
                            disabled={updating}
                          />
                        </div>
                      )}

                      <div className="flex gap-2">
                        <button
                          onClick={handleAddToShelf}
                          disabled={updating}
                          className="flex-1 bg-amber-700 hover:bg-amber-800 dark:bg-amber-700 dark:hover:bg-amber-600 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {updating ? 'Saving...' : shelfEntry ? 'Update shelf' : 'Add to shelf'}
                        </button>
                        {shelfEntry && (
                          <button
                            onClick={handleRemoveFromShelf}
                            disabled={updating}
                            className="bg-red-700 hover:bg-red-800 dark:bg-red-700 dark:hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <p className="text-slate-600 dark:text-slate-400 mb-4">Sign in to save this book to your shelf</p>
                      <Link href="/login" className="inline-block bg-amber-700 hover:bg-amber-800 dark:bg-amber-700 dark:hover:bg-amber-600 text-white font-medium py-2 px-6 rounded-lg transition-colors">
                        Sign in
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
