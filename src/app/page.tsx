import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import Link from "next/link";
import { BookCard } from "@/components/book-card";
import { EventCard } from "@/components/event-card";
import { HeroBook } from "@/components/hero-book";
import { PostCard } from "@/components/post-card";
import {
  featuredBook,
  previewBooks,
  previewEvents,
  previewPosts,
} from "@/lib/preview-data";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow">
              <span className="eyebrow-dot" /> A CLUB FOR CURIOUS READERS
            </p>
            <h1>
              Good books.
              <br />
              <em>Better together.</em>
            </h1>
            <p className="hero__description">
              For the stories we love, the thoughts we share, and the people
              we meet along the way. There is always room for one more reader.
            </p>
            <div className="hero__actions">
              <Link href="/community" className="button button-primary">
                Explore the community <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/about" className="button button-outline">
                Get to know us
              </Link>
            </div>
            <div className="hero__note">
              <span className="hero__note-icon">
                <Sparkles size={18} aria-hidden="true" />
              </span>
              <p>
                <strong>A little more to the story.</strong>
                <span>Come as you are, read at your own pace.</span>
              </p>
            </div>
          </div>
          <div className="hero-feature">
            <div className="hero-feature__arch">
              <span className="hero-feature__label">THE WEEKLY READ &middot; SAMPLE</span>
              <span className="hero-feature__star hero-feature__star--one" aria-hidden="true">
                ✦
              </span>
              <span className="hero-feature__star hero-feature__star--two" aria-hidden="true">
                ✳
              </span>
              <HeroBook book={featuredBook} />
              <div className="hero-feature__card">
                <span className="eyebrow">ON OUR SAMPLE SHELF</span>
                <h2>{featuredBook.title}</h2>
                <p>by {featuredBook.author}</p>
                <Link href={`/library/${featuredBook.slug}`} className="text-link">
                  Discover the book <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="reading-strip">
        <div className="container reading-strip__inner">
          <span className="reading-strip__icon">
            <BookOpen size={19} aria-hidden="true" />
          </span>
          <p>
            <strong>Our sample read:</strong> {featuredBook.hook}
          </p>
          <Link href={`/library/${featuredBook.slug}`} className="text-link">
            Take a look <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE CONVERSATION</p>
            <h2>Stories are better shared.</h2>
            <p>A little peek at the kind of conversations waiting to happen.</p>
          </div>
          <Link href="/community" className="text-link">
            Explore the community <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="post-grid">
          {previewPosts.slice(0, 2).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SAVE A LITTLE TIME FOR STORIES</p>
              <h2>There is more to the meeting.</h2>
              <p>Here is how future club gatherings could look.</p>
            </div>
            <Link href="/events" className="text-link">
              See all sample events <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="events-stack">
            {previewEvents.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE CLUB SHELF</p>
            <h2>Find your next favorite.</h2>
            <p>A few fictional titles to show what the library will feel like.</p>
          </div>
          <Link href="/library" className="text-link">
            Browse the library <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="book-grid">
          {previewBooks.slice(0, 4).map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      </section>

      <section className="container join-banner">
        <div>
          <p className="eyebrow">YOUR NEXT CHAPTER AWAITS</p>
          <h2>There is a seat for you here.</h2>
          <p>
            Make space for good books and even better conversations. Membership
            will open when the site is ready.
          </p>
        </div>
        <Link href="/join" className="button button-amber">
          Explore membership <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
