"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { previewBooks } from "@/lib/preview-data";
import { BookCard } from "./book-card";

const genres = [...new Set(previewBooks.map((book) => book.genre))].sort();
const years = [...new Set(previewBooks.map((book) => book.year))].sort(
  (a, b) => b - a,
);

export function LibraryBrowser() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState("");
  const search = query.trim().toLowerCase();
  const results = previewBooks.filter(
    (book) =>
      `${book.title} ${book.author}`.toLowerCase().includes(search) &&
      (!genre || book.genre === genre) &&
      (!year || book.year === Number(year)) &&
      (!rating || book.rating >= Number(rating)),
  );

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
              placeholder="Find a sample book"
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
            {genres.map((item) => (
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
        <div className="toolbar-field">
          <label htmlFor="book-rating">Minimum sample rating</label>
          <select
            id="book-rating"
            value={rating}
            onChange={(event) => setRating(event.target.value)}
          >
            <option value="">Any rating</option>
            <option value="4.5">4.5 and up</option>
            <option value="4.7">4.7 and up</option>
          </select>
        </div>
      </div>
      <p className="results-count" role="status">
        Showing {results.length} sample {results.length === 1 ? "book" : "books"}
      </p>
      {results.length ? (
        <div className="book-grid">
          {results.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <strong>No sample books found</strong>
          <p>Try a different search or change your filters.</p>
        </div>
      )}
    </>
  );
}
