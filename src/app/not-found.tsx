import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="container state-page">
      <p className="eyebrow">A page out of place</p>
      <h1>Page not found</h1>
      <p>We could not find the page you were looking for.</p>
      <Link href="/" className="button button-outline">
        Return to home
      </Link>
    </main>
  );
}
