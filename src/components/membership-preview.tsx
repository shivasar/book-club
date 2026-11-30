import { BookOpen, CalendarDays, MessageCircle } from "lucide-react";
import Link from "next/link";

export function MembershipPreview({ mode }: { mode: "join" | "login" }) {
  const isJoin = mode === "join";

  return (
    <main id="main-content" tabIndex={-1} className="container content-section auth-layout">
      <section className="auth-intro">
        <p className="eyebrow">A PLACE FOR EVERY READER</p>
        <h1>{isJoin ? "There is a seat for you here." : "Welcome back to your next chapter."}</h1>
        <p>
          A little space to discover your next favorite book, share a thought,
          and find good company along the way.
        </p>
        <ul className="auth-benefits">
          <li><BookOpen size={19} aria-hidden="true" /> Keep track of your reading</li>
          <li><MessageCircle size={19} aria-hidden="true" /> Join thoughtful conversations</li>
          <li><CalendarDays size={19} aria-hidden="true" /> Find your next club gathering</li>
        </ul>
      </section>
      <section className="auth-card" aria-labelledby="membership-title">
        <p className="eyebrow">MEMBERSHIP PREVIEW</p>
        <h2 id="membership-title">
          {isJoin ? "Make yourself at home." : "It is lovely to see you."}
        </h2>
        <p>
          {isJoin
            ? "Membership will be free to join when signups open."
            : "Log in will be available when accounts are connected."}
        </p>
        <p className="preview-note">
          Accounts are not connected yet. These controls are disabled and do not collect information.
        </p>
        <fieldset className="preview-form" disabled>
          <legend className="sr-only">Account options are unavailable in the preview</legend>
          <button type="button" className="button button-outline">
            Continue with Google
          </button>
          <span className="auth-divider">OR CONTINUE WITH EMAIL</span>
          <label htmlFor="account-email">Email address</label>
          <input id="account-email" type="email" placeholder="you@example.com" />
          <label htmlFor="account-password">Password</label>
          <input id="account-password" type="password" placeholder="Your password" />
          <button type="button" className="button button-primary">
            {isJoin ? "Create an account" : "Log in"}
          </button>
          <button type="button" className="button button-outline">Email me a magic link</button>
          {!isJoin && (
            <button type="button" className="button button-outline">Reset password</button>
          )}
        </fieldset>
        <p className="auth-switch">
          {isJoin ? "Already a member? " : "New to Book Club? "}
          <Link href={isJoin ? "/login" : "/join"} className="inline-link">
            {isJoin ? "Preview log in" : "Preview joining"}
          </Link>
        </p>
        <p className="auth-footnote">
          Our <Link href="/about#conduct" className="inline-link">community guidelines</Link>{" "}
          are available in draft form.
        </p>
      </section>
    </main>
  );
}
