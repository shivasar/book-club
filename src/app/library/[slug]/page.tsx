import type { Metadata } from "next";
import { ArrowLeft, BookmarkPlus } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCover } from "@/components/book-cover";
import { PostCard } from "@/components/post-card";
import { previewBooks, previewPosts } from "@/lib/preview-data";

type BookPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return previewBooks.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = previewBooks.find((item) => item.slug === slug);
  if (!book) notFound();

  return {
    title: book.title,
    description: `A fictional sample book by ${book.author} in the Book Club preview.`,
  };
}

export default async function BookPage({ params }: BookPageProps) {
  const { slug } = await params;
  const book = previewBooks.find((item) => item.slug === slug);
  if (!book) notFound();
  const posts = previewPosts.filter((post) => post.book.slug === book.slug);

  return (
    <main id="main-content" tabIndex={-1} className="container content-section">
      <Link href="/library" className="text-link back-link">
        <ArrowLeft size={16} aria-hidden="true" /> Back to the library
      </Link>
      <div className="detail-layout">
        <div className="detail-cover">
          <BookCover book={book} />
          <p className="detail-caption">Illustrated sample cover</p>
        </div>
        <div>
          <p className="eyebrow">SAMPLE BOOK &middot; {book.genre}</p>
          <h1 className="detail-title">{book.title}</h1>
          <p className="detail-byline">by {book.author}</p>
          <div className="detail-meta">
            <span className="detail-chip">{book.genre}</span>
            <span className="detail-chip">{book.year}</span>
            <span className="detail-chip">{book.rating.toFixed(1)} sample rating</span>
          </div>
          <p className="detail-hook">{book.hook}</p>
          <p className="detail-copy">{book.description}</p>
          <div className="detail-actions">
            <button type="button" className="button button-primary" disabled>
              <BookmarkPlus size={17} aria-hidden="true" /> Add to my shelf
            </button>
            <Link href="/community" className="button button-outline">
              Explore discussions
            </Link>
          </div>
          <p className="action-note">Bookshelves will be available when accounts are connected.</p>
          <section className="detail-subsection">
            <h2>Sample community thoughts</h2>
            <p>These are fictional posts to show how book discussions will appear.</p>
            {posts.length ? (
              <div className="feed-stack detail-posts">
                {posts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            ) : (
              <div className="empty-state detail-posts">
                <strong>No sample posts for this title</strong>
                <p>Discussions and reviews will appear here when the community is connected.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
