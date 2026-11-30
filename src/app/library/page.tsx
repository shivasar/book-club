import type { Metadata } from "next";
import { LibraryBrowser } from "@/components/library-browser";

export const metadata: Metadata = {
  title: "Library",
  description: "Explore a preview of the Book Club library.",
};

export default function LibraryPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <header className="page-hero">
        <div className="container page-hero__inner">
          <p className="eyebrow">THE CLUB SHELF</p>
          <h1>A shelf full of possibility.</h1>
          <p className="page-hero__description">
            From well-loved favorites to unexpected discoveries, every good
            story deserves a place on the shelf.
          </p>
        </div>
      </header>
      <section className="container content-section" aria-label="Sample library">
        <p className="preview-note">
          These books, covers, authors, and ratings are fictional samples. Search
          and filters work on this preview collection only.
        </p>
        <LibraryBrowser />
      </section>
    </main>
  );
}
