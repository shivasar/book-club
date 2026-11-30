# Book Club

This is a local, interactive UI preview of the Book Club website. All books,
people, posts, events, and statistics are clearly labeled fictional samples,
not live club data. See the
[development checklist](./Book%20Club%20Development%20TODO.md) for phase gates
and remaining work.

## What works locally

- Home, Community, Events, Library, About, Join, and Log in previews.
- Sample book, post, and event detail pages, with real 404s for unknown samples.
- Responsive navigation, a keyboard-accessible mobile menu and search dialog,
  mobile bottom tabs, and persistent light/dark mode.
- Search across sample books, posts, and events; Library search/filters,
  Community filters, and a navigable sample event calendar.
- Pointer/touch cover tilt that respects reduced-motion preferences.

Account forms do not accept credentials. Posting, shelving, RSVP, calendar
export, newsletter, and contact actions remain disabled with preview notices.
There is no authentication, database, external book lookup, email delivery,
admin/moderation backend, or deployment yet. Sample dates are fixed December
2026 examples displayed in `Asia/Kolkata`, not an upcoming live schedule.

## Prerequisites

- Node.js 24.15 or later in the Node 24 release line is recommended. Node
  22.22.2+ or 26+ also meets the project's dependency requirements.
- Git.
- A Chromium browser installed by Playwright for the browser tests.

Windows PowerShell may block `npm.ps1`; use `npm.cmd` and `npx.cmd` as shown
below without changing the system's execution policy.

## Local development

From the project directory in PowerShell:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000). Stop the development
server with Ctrl+C. No environment variables or service accounts are required
for this preview. Dependencies are already installed in the current workspace;
`npm.cmd ci` is for a fresh checkout or restoring dependencies.

## Checks

Install Playwright's browser once:

```powershell
npx.cmd playwright install chromium
```

Then run:

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
```

The browser tests use the production build and start a temporary server on
`127.0.0.1:3100`. They fail rather than reuse an existing server on that port.
The server is stopped after the tests. Once connected to GitHub, the configured
CI workflow is intended to run the same checks on Node 24.
The browser suite covers preview navigation and interactions, unknown-route
404s, theme persistence, keyboard focus behavior, reduced motion, touch gestures,
44 px mobile navigation targets, and layouts at 375, 640, 1024, and 1280 px.
It also runs automated WCAG A/AA scans across the seven main pages in both
themes and open mobile dialogs. These scans do not replace manual assistive
technology testing or constitute a full accessibility certification.

The Next.js lint configuration currently includes plugins whose declared peer
support stops at ESLint 9, so installation reports its upstream end-of-support
warning. Revisit this when compatible tooling is available.

## Deployment and service setup

Only a local Git repository has been initialized. A GitHub remote, Vercel
preview deployment, and separate Supabase environments still need to be set up
before the Phase 1 gate can pass. Never put real secrets in Git; provider
configuration will be documented when integrations are added.
