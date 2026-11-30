import type { Metadata } from "next";
import { EventsBrowser } from "@/components/events-browser";

export const metadata: Metadata = {
  title: "Events",
  description: "Preview gatherings and events for the Book Club.",
};

export default function EventsPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <header className="page-hero">
        <div className="container page-hero__inner">
          <p className="eyebrow">MAKE A LITTLE ROOM IN YOUR CALENDAR</p>
          <h1>Good company, great stories.</h1>
          <p className="page-hero__description">
            From thoughtful discussions to quiet reading hours, there is always
            a reason to gather around a good book.
          </p>
        </div>
      </header>
      <section className="container content-section content-layout" aria-label="Sample events">
        <div>
          <p className="preview-note">
            These are fictional events for the design preview. No meetings are
            scheduled, and RSVPs are not connected.
          </p>
          <div className="events-browser">
            <EventsBrowser />
          </div>
        </div>
        <aside className="sidebar-stack" aria-label="Event information">
          <div className="sidebar-card">
            <h2>Everyone is welcome</h2>
            <p>
              Event details, meeting links, capacity, and reminders will appear
              here once the club is connected.
            </p>
          </div>
          <div className="sidebar-card">
            <h2>Past gatherings</h2>
            <p>Recaps and photos can be added in a later release.</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
