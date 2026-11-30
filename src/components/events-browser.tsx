"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { previewEvents } from "@/lib/preview-data";
import { EventCard } from "./event-card";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function PreviewCalendar() {
  const [monthOffset, setMonthOffset] = useState(0);
  const monthDate = new Date(Date.UTC(2026, 11 + monthOffset, 1));
  const year = monthDate.getUTCFullYear();
  const month = monthDate.getUTCMonth();
  const firstDay = (monthDate.getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const weekCount = Math.ceil((firstDay + daysInMonth) / 7);
  const monthLabel = new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(monthDate);
  const monthPrefix = `${year}-${String(month + 1).padStart(2, "0")}-`;
  const monthEvents = previewEvents.filter((event) =>
    event.date.startsWith(monthPrefix),
  );

  return (
    <div className="calendar">
      <div className="calendar__heading">
        <h2>{monthLabel}</h2>
        <div className="calendar__controls">
          <button
            type="button"
            className="icon-button"
            aria-label="Previous month"
            onClick={() => setMonthOffset((offset) => offset - 1)}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label="Next month"
            onClick={() => setMonthOffset((offset) => offset + 1)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <table>
        <caption className="sr-only">Sample event calendar for {monthLabel}</caption>
        <thead>
          <tr>
            {weekdays.map((day) => (
              <th scope="col" key={day}>
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: weekCount }, (_, week) => (
            <tr key={week}>
              {weekdays.map((dayName, weekday) => {
                const day = week * 7 + weekday - firstDay + 1;
                const date = `${monthPrefix}${String(day).padStart(2, "0")}`;
                const events = monthEvents.filter((event) => event.date === date);

                return (
                  <td key={dayName}>
                    {day > 0 && day <= daysInMonth && (
                      <div className="calendar-day">
                        <span>{day}</span>
                        {events.map((event) => (
                          <Link key={event.slug} href={`/events/${event.slug}`}>
                            {event.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="results-count" role="status">
        {monthEvents.length
          ? `${monthEvents.length} sample ${monthEvents.length === 1 ? "event" : "events"} this month`
          : "No sample events this month."}
      </p>
    </div>
  );
}

export function EventsBrowser() {
  const [view, setView] = useState<"list" | "calendar">("list");

  return (
    <>
      <div className="view-switch" role="group" aria-label="Event view">
        <button
          type="button"
          aria-pressed={view === "list"}
          onClick={() => setView("list")}
        >
          List
        </button>
        <button
          type="button"
          aria-pressed={view === "calendar"}
          onClick={() => setView("calendar")}
        >
          Calendar
        </button>
      </div>
      <p className="results-count">
        These fictional dates and times are shown in Asia/Kolkata.
      </p>
      {view === "list" ? (
        <div className="events-stack">
          {previewEvents.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>
      ) : (
        <PreviewCalendar />
      )}
    </>
  );
}
