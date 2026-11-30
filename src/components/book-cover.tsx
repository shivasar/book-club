import type { PreviewBook } from "@/lib/preview-data";

export function BookCover({ book }: { book: PreviewBook }) {
  return (
    <div
      className={`book-cover book-cover--${book.tone}`}
      aria-hidden="true"
    >
      <span className="book-cover__edition">A BOOK CLUB PREVIEW</span>
      <span className="book-cover__ornament">
        <span />
      </span>
      <span className="book-cover__title">{book.title}</span>
      <span className="book-cover__author">{book.author}</span>
    </div>
  );
}
