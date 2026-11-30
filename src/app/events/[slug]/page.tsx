import type { Metadata } from "next";
import { ArrowLeft, CalendarDays, Clock3, MapPin } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPreviewDate, previewEvents } from "@/lib/preview-data";

type EventPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return previewEvents.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = previewEvents.find((item) => item.slug === slug);
  if (!event) notFound();

  return {
    title: event.title,
    description: "A fictional sample event in the Book Club preview.",
  };
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = previewEvents.find((item) => item.slug === slug);
  if (!event) notFound();

  return (
    <main id="main-content" tabIndex={-1} className="container content-section narrow-content">
      <Link href="/events" className="text-link back-link">
        <ArrowLeft size={16} aria-hidden="true" /> Back to events
      </Link>
      <article className="detail-panel">
        <p className="eyebrow">SAMPLE EVENT &middot; {event.type}</p>
        <h1 className="detail-title">{event.title}</h1>
        <p className="detail-copy">{event.description}</p>
        <dl className="event-details">
          <div>
            <dt><CalendarDays size={19} aria-hidden="true" /> Date</dt>
            <dd>
              {formatPreviewDate(event.date, {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </dd>
          </div>
          <div>
            <dt><Clock3 size={19} aria-hidden="true" /> Time</dt>
            <dd>{event.time} (Asia/Kolkata)</dd>
          </div>
          <div>
            <dt><MapPin size={19} aria-hidden="true" /> Place</dt>
            <dd>{event.location}</dd>
          </div>
        </dl>
        {event.book && (
          <p className="detail-copy">
            Sample book:{" "}
            <Link href={`/library/${event.book.slug}`} className="inline-link">
              {event.book.title}
            </Link>
          </p>
        )}
        <section className="detail-subsection">
          <h2>Will you be there?</h2>
          <p>This event is fictional. RSVPs and calendar exports are not connected yet.</p>
          <div className="detail-actions">
            <button type="button" className="button button-primary" disabled>Going</button>
            <button type="button" className="button button-outline" disabled>Maybe</button>
            <button type="button" className="button button-outline" disabled>Not going</button>
            <button type="button" className="button button-outline" disabled>Add to calendar</button>
          </div>
        </section>
      </article>
    </main>
  );
}
