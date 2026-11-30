import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CommunityFeed } from "@/components/community-feed";
import { featuredBook } from "@/lib/preview-data";

export const metadata: Metadata = {
  title: "Community",
  description: "Preview the Book Club community and its conversations.",
};

export default function CommunityPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <header className="page-hero">
        <div className="container page-hero__inner">
          <p className="eyebrow">PULL UP A CHAIR</p>
          <h1>The best stories start a conversation.</h1>
          <p className="page-hero__description">
            A space for the thoughts, questions, and little moments that stay
            with you after the last page.
          </p>
        </div>
      </header>
      <section className="container content-section content-layout" aria-label="Community preview">
        <div>
          <p className="preview-note">
            These posts, members, and activity counts are fictional. Filters
            work on sample posts only; nothing can be posted or saved yet.
          </p>
          <CommunityFeed />
        </div>
        <aside className="sidebar-stack" aria-label="Community information">
          <div className="sidebar-card">
            <p className="eyebrow">THE WEEKLY SAMPLE READ</p>
            <h2>{featuredBook.title}</h2>
            <p>by {featuredBook.author}</p>
            <p>{featuredBook.hook}</p>
            <Link href={`/library/${featuredBook.slug}`} className="text-link">
              Explore the book <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="sidebar-card">
            <h2>Have something to share?</h2>
            <p>Member posts and replies will open when accounts are connected.</p>
            <button type="button" className="button button-primary" disabled>
              Start a post
            </button>
          </div>
        </aside>
      </section>
    </main>
  );
}
