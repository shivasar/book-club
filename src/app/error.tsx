"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Book Club page failed to load:", error);
  }, [error]);

  return (
    <main id="main-content" tabIndex={-1} className="container state-page">
      <h1>Something went wrong</h1>
      <p role="alert">
        We could not load this page. Please try again.
      </p>
      <div className="state-page__actions">
        <button
          type="button"
          onClick={reset}
          className="button button-primary"
        >
          Try again
        </button>
        <Link href="/" className="button button-outline">
          Return to home
        </Link>
      </div>
    </main>
  );
}
