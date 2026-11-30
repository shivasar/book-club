import { ArrowRight, BookOpenText } from "lucide-react";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-intro">
            <Link href="/" className="footer-brand">
              <BookOpenText size={23} aria-hidden="true" />
              <span>the book club</span>
            </Link>
            <p>A little corner of the internet for people who love a good story.</p>
            <span className="footer-preview">A PREVIEW, MADE FOR READERS</span>
          </div>
          <div className="footer-links">
            <h2>Explore</h2>
            <Link href="/community">Community</Link>
            <Link href="/events">Events</Link>
            <Link href="/library">Library</Link>
            <Link href="/about">About the club</Link>
          </div>
          <div className="footer-links">
            <h2>Good to know</h2>
            <Link href="/about#conduct">Code of conduct</Link>
            <Link href="/about#faq">FAQs</Link>
            <Link href="/about#contact">Contact</Link>
            <span>Privacy &amp; terms coming soon</span>
          </div>
          <div className="footer-newsletter">
            <h2>A little note from us</h2>
            <p>Bookish updates will have a home here soon.</p>
            <label htmlFor="newsletter-preview">Email address</label>
            <div className="newsletter-field">
              <input
                id="newsletter-preview"
                type="email"
                placeholder="Your email address"
                disabled
              />
              <button type="button" disabled aria-label="Newsletter signup is not connected">
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
            <p className="footer-small">Newsletter signup is not connected in this preview.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Book Club &middot; Preview edition</span>
          <span>Made for stories worth sharing.</span>
        </div>
      </div>
    </footer>
  );
}
