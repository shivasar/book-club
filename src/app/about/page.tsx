import type { Metadata } from "next";
import { BookOpen, HeartHandshake, MessagesSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about the Book Club preview.",
};

const values = [
  {
    icon: BookOpen,
    title: "Read your way",
    body: "Make time for stories at your own pace, one page at a time.",
  },
  {
    icon: MessagesSquare,
    title: "Share a thought",
    body: "Bring your questions, favorite moments, and different perspectives.",
  },
  {
    icon: HeartHandshake,
    title: "Find your people",
    body: "Make space for thoughtful conversation and a little more connection.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <header className="page-hero">
        <div className="container page-hero__inner">
          <p className="eyebrow">A LITTLE MORE TO THE STORY</p>
          <h1>Good books are better together.</h1>
          <p className="page-hero__description">
            A welcoming corner for curious readers, thoughtful conversations,
            and the stories we carry with us.
          </p>
        </div>
      </header>
      <div className="container content-section about-content">
        <p className="preview-note">
          This is draft preview copy. The club&apos;s real story, meeting
          details, contact information, and policies will be added before launch.
        </p>
        <section className="about-section">
          <p className="eyebrow">OUR STORY</p>
          <h2>Every club begins with a shared story.</h2>
          <p>
            This space is being built for people who love to read and connect.
            The real club story and team introduction will find their home here.
          </p>
        </section>
        <section className="about-section" aria-labelledby="how-it-works">
          <p className="eyebrow">A LITTLE OF WHAT TO EXPECT</p>
          <h2 id="how-it-works">A club that leaves room for you.</h2>
          <div className="value-grid">
            {values.map(({ icon: Icon, title, body }) => (
              <article className="value-card" key={title}>
                <span><Icon size={20} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="conduct" className="about-section">
          <p className="eyebrow">A KINDER CORNER</p>
          <h2>Community guidelines</h2>
          <p>These are draft principles, not the final published policy.</p>
          <ul className="guideline-list">
            <li>Be kind and make room for different points of view.</li>
            <li>No harassment, hate, or unwanted promotion.</li>
            <li>Mark spoilers so everyone can enjoy the story.</li>
            <li>Respect authors, creators, and each other&apos;s privacy.</li>
          </ul>
        </section>
        <section id="faq" className="about-section">
          <p className="eyebrow">GOOD TO KNOW</p>
          <h2>Frequently asked questions</h2>
          <div className="faq-list">
            <details>
              <summary>How do I join?</summary>
              <p>Signups are not connected yet. Open membership is planned for launch.</p>
            </details>
            <details>
              <summary>Are the books and events real?</summary>
              <p>No. The titles, people, and events shown on this site are fictional preview content.</p>
            </details>
            <details>
              <summary>Where will the club meet?</summary>
              <p>Meeting locations and links will be confirmed when real events are added.</p>
            </details>
          </div>
        </section>
        <section id="contact" className="about-section">
          <p className="eyebrow">SAY HELLO</p>
          <h2>We would love to hear from you.</h2>
          <p>Contact details and the message form are not connected in this preview.</p>
          <fieldset className="preview-form" disabled>
            <legend className="sr-only">Contact form is unavailable in the preview</legend>
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" placeholder="Your name" />
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" type="email" placeholder="you@example.com" />
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" rows={4} placeholder="Your message" />
            <button type="button" className="button button-primary">Send message</button>
          </fieldset>
        </section>
      </div>
    </main>
  );
}
