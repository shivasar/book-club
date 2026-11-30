import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import type { PreviewBook } from "@/lib/preview-data";
import { BookCover } from "./book-cover";

export function BookCard({ book }: { book: PreviewBook }) {
  return (
    <article className="book-card">
      <Link href={`/library/${book.slug}`} className="book-card__link">
        <BookCover book={book} />
        <div className="book-card__details">
          <div className="book-card__topline">
            <span className="eyebrow">{book.genre}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </div>
          <h3>{book.title}</h3>
          <p>by {book.author}</p>
          <span className="book-rating">
            <Star size={15} fill="currentColor" aria-hidden="true" />
            {book.rating.toFixed(1)} sample rating
          </span>
        </div>
      </Link>
    </article>
  );
}
