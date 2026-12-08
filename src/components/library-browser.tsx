"use client";

import { Search } from "lucide-react";
import { useState, useEffect } from "react";
import { getBooks } from "@/lib/book-service";
import type { Book } from "@/lib/book-types";
import { GENRES } from "@/lib/book-types";
import Link from "next/link";

export function LibraryBrowser() {
  const [books, setBooks] = useState<Book[]>([]);
  const [results, setResults] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    async function loadBooks() {
      setLoading(true);
      const allBooks = await getBooks();
      setBooks(allBooks);
      setResults(allBooks);
      setLoading(false);
    }
    loadBooks();
  }, []);

  useEffect(() => {
    async function applyFilters() {
      const filtered = await getBooks({
        search: query || undefined,
        genre: genre || undefined,
        year: year ? parseInt(year) : undefined,
      });
      setResults(filtered);
    }
    applyFilters();
  }, [query, genre, year]);

  const years = [...new Set(books.map((b) => b.publication_year))].sort((a, b) => b - a);

  return (
    <>
      <div className="toolbar library-toolbar">
        <div className="toolbar-field">
          <label htmlFor="book-search">Search by title or author</label>
          <div className="input-with-icon">
            <Search size={18} aria-hidden="true" />
            <input
              id="book-search"
              type="search"
              placeholder="Find a book"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>
        <div className="toolbar-field">
          <label htmlFor="book-genre">Genre</label>
          <select
            id="book-genre"
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
          >
            <option value="">All genres</option>
            {GENRES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="toolbar-field">
          <label htmlFor="book-year">Year</label>
          <select
            id="book-year"
            value={year}
            onChange={(event) => setYear(event.target.value)}
          >
            <option value="">All years</option>
            {years.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>
      <p className="results-count" role="status">
        {loading ? "Loading..." : `Showing ${results.length} ${results.length === 1 ? "book" : "books"}`}
      </p>
      {loading ? (
        <div className="empty-state">
          <p>Loading books...</p>
        </div>
      ) : results.length ? (
        <div className="book-grid">
          {results.map((book) => (
            <Link key={book.id} href={`/library/${book.id}`} className="book-card">
              <div className="book-cover">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={book.cover_url} alt={book.title} />
              </div>
              <div className="book-info">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">{book.author}</p>
                <p className="book-genre">{book.genre}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <strong>No books found</strong>
          <p>Try a different search or change your filters.</p>
        </div>
      )}
    </>
  );
}
