"use client";

import type { PointerEvent } from "react";
import type { PreviewBook } from "@/lib/preview-data";
import { BookCover } from "./book-cover";

export function HeroBook({ book }: { book: PreviewBook }) {
  function resetTilt(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cover = event.currentTarget;
    const bounds = cover.getBoundingClientRect();
    const x = Math.max(-0.5, Math.min(0.5, (event.clientX - bounds.left) / bounds.width - 0.5));
    const y = Math.max(-0.5, Math.min(0.5, (event.clientY - bounds.top) / bounds.height - 0.5));
    cover.style.setProperty("--tilt-x", `${-y * 10}deg`);
    cover.style.setProperty("--tilt-y", `${x * 10}deg`);
  }

  return (
    <div
      className="hero-feature__cover"
      onPointerDown={(event) => {
        if (event.pointerType === "touch") event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
      onPointerUp={resetTilt}
      onPointerCancel={resetTilt}
    >
      <BookCover book={book} />
    </div>
  );
}
