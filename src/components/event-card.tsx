import Link from "next/link";
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { formatPreviewDate, type PreviewEvent } from "@/lib/preview-data";

export function EventCard({ event }: { event: PreviewEvent }) {
  return (
    <article>
      <Link href={`/events/${event.slug}`} className="event-card">
        <div className="event-date" aria-hidden="true">
          <span>{formatPreviewDate(event.date, { month: "short" })}</span>
          <strong>{formatPreviewDate(event.date, { day: "2-digit" })}</strong>
        </div>
        <div className="event-card__content">
          <span className="eyebrow">{event.type} &middot; Sample</span>
          <h3>{event.title}</h3>
          <p className="event-card__meta">
            <Clock3 size={15} aria-hidden="true" />
            <span>
              {formatPreviewDate(event.date, {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
              {" · "}
              {event.time}
            </span>
          </p>
          <p className="event-card__meta">
            <MapPin size={15} aria-hidden="true" />
            {event.location}
          </p>
        </div>
        <ArrowUpRight className="event-card__arrow" size={18} aria-hidden="true" />
      </Link>
    </article>
  );
}
