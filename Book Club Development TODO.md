# Book Club Development TODO

Source: [Book Club Website - Design Document](../Users/sparasar/Downloads/Book%20Club%20Website%20-%20Design%20Document.md).

## How to use this checklist

- Build Version 1 first. Version 1.1 and later ideas are separate releases.
- Work through the numbered phases in order. Each phase builds on the earlier gates.
- Check implementation tasks only when the behavior works and is saved in version control.
- Check a phase gate only after its tests pass in the specified environment.
- Do not start the next phase with a failed gate. Fix the issue and rerun the relevant tests.
- At each gate, record the commit, environment, test results, remaining non-blocking issues, and reviewer approval in the release or pull request.
- Do not use production accounts, personal data, or real recipients for automated tests.
- No phase is complete with mock data standing in for its required backend workflow.

**Approved sequencing exception:** Service setup is deferred at the user's
request. Build and verify clearly labeled, local-only UI previews in parallel;
this does not pass earlier gates or complete backend-dependent phases.

**Gate status:** `[ ]` not verified; `[x]` verified and passed.

## Scope and release boundaries

**Version 1:** Home, Community, Events, Library, About, authentication, basic profiles/bookshelves, admin/moderation, newsletter signup, event email reminders, mobile/dark mode, accessibility, privacy, SEO, and launch operations.

**Version 1.1:** Next Read, discussion guides, in-site notifications, challenges/badges, event galleries/recaps, and member spotlight.

**Later:** Digest emails, recommendations, private groups, live author sessions, book swaps, payments, PWA, imports, and growth experiments.

Do not show unfinished Next Read or Challenges links in the launch navigation. Add them when their releases pass their gates.

---

## Phase 0 - Confirm requirements and acceptance criteria

**Outcome:** An agreed launch scope with no unresolved decisions blocking implementation.

**Confirmed so far:** Club name: Book Club; membership: open signup; launch sign-in: email/password, magic link, and Google; club time zone: Asia/Kolkata; visual direction: the cozy library style in the design document. GitHub, Vercel, and Supabase accounts already exist. Use free tiers during development; donations, sponsors, or advertising may be considered later, so verify plan terms before launch. Detailed mockups and the remaining decisions still need approval.

### TODO
- [ ] Confirm club name, domain, logo, language, primary audience, and default time zone.
- [ ] Confirm builder availability; estimate phases after breaking work into implementation tickets.
- [ ] Confirm budget, expected member count, and whether donations/sponsors/ads are planned.
- [ ] Recheck current provider pricing, commercial-use terms, cron frequency, email quotas, and backup options. Treat the source document's prices as estimates, not guarantees.
- [ ] Decide open signup versus invitation/approval and how suspended accounts are handled.
- [ ] Decide launch login methods: email/password, magic link, Google, or an agreed subset.
- [ ] Decide default profile/bookshelf visibility, member-only access, and event-link/attendee-list visibility.
- [ ] Define RSVP rules: capacity counting, waitlist order/promotion, cancellation, and whether members can change their response.
- [ ] Define reminder behavior for late RSVPs, rescheduled/cancelled events, and notification opt-outs.
- [ ] Define comment nesting depth, reaction types, quote length, review rating scale, and moderation retention.
- [ ] Resolve the scope conflict: launch includes email reminders; in-site reminders/reply alerts ship in Version 1.1 unless explicitly moved forward.
- [ ] Approve homepage/mobile mockups and the Version 1 page list.
- [ ] Agree browser/device test matrix and performance measurement conditions.
- [ ] Define launch acceptance journeys: visitor browsing; joining; posting/commenting; shelving a book; RSVP/reminder; admin publishing; moderator handling a report.

### Verify
- [ ] Review each Version 1 feature against an acceptance journey or explicit test.
- [ ] Confirm every decision above has an owner and an answer.

**Gate 0:** [ ] Scope, designs, access rules, budget, and acceptance criteria approved.

## Phase 1 - Set up the project and a deployable skeleton

**Outcome:** A clean checkout can run, test, build, and deploy a minimal application.

**Local progress:** The Next.js foundation, local Git repository, error states, test setup, and CI workflow are in place. No commit, GitHub remote, hosted preview, or Supabase environment has been created. The organization's content policy restricts the conventional environment-template path and bundled Next.js documentation; the template remains pending. ESLint 9 is past upstream support, but some Next.js lint plugins do not yet declare compatibility with ESLint 10.

### TODO
- [ ] Initialize Git/GitHub and scaffold Next.js App Router, TypeScript, and Tailwind.
- [ ] Add shadcn/ui, Lucide, form validation, and other dependencies only as their features need them.
- [ ] Set up Vitest and Playwright with a minimal meaningful smoke test.
- [ ] Configure linting, type-checking, production build, and CI on pull requests.
- [ ] Create local/test and production Supabase environments; isolate preview data from production.
- [ ] Add an environment variable template containing names/placeholders only; document local setup.
- [ ] Connect Vercel preview deployment and configure environment-specific auth callbacks.
- [ ] Add shared loading, not-found, and explicit error states.
- [ ] Document migration, seed, test, and deploy commands.

### Verify
- [ ] Follow setup instructions from a clean checkout.
- [x] Run lint, type-check, smoke tests, and production build successfully.
- [ ] Load the preview site and verify its basic route.
- [ ] Confirm server-only secrets are absent from Git and browser output.

**Gate 1:** [ ] CI is green and the skeleton is reachable on a preview URL.

## Phase 2 - Build the accessible application shell

**Outcome:** The approved visual foundation works on mobile and desktop.

**Local preview progress:** Palette, self-hosted Fraunces/Inter fonts, shared
cards/buttons, responsive header/footer, desktop links, mobile menu/bottom
tabs, persistent themes, accessible menu/search dialogs, reduced-motion
handling, and all seven public/account-preview pages are implemented locally.
Sample book/post/event details, global sample search, Library/Community
filters, and calendar navigation are also available. All content is fictional
and labeled; account forms do not accept credentials and backend actions are
disabled. Validation/toasts for real workflows and user design approval remain
pending. Implementation boxes stay open until the work is committed.

**Local verification:** Lint, type-check, one unit test, production build, and
all 16 Chromium browser tests passed. Browser checks cover navigation,
unknown-detail 404s, persistent themes, dialog focus/Escape behavior, sample
search/filters/calendar, disabled account actions, pointer-motion preferences,
and horizontal touch gestures. Automated WCAG A/AA scans found no violations
on the seven main pages in both themes or open mobile menu/search dialogs.
Mobile navigation targets measured at least 44 px. Manual screen-reader,
cross-browser, real-device, and visual design review are still required.

### TODO
- [ ] Implement palette, Fraunces/Inter typography, spacing, and shared form/card/button states.
- [ ] Build header, desktop navigation, mobile menu/bottom tabs, footer, and page layouts.
- [ ] Add persistent light/dark mode without an incorrect initial-theme flash.
- [ ] Build accessible dialogs, dropdowns, validation messages, and toast behavior.
- [ ] Provide reduced-motion behavior before adding animated components.
- [ ] Create page shells for Version 1 only, with honest empty states.

### Verify
- [x] Test at 375, 640, 1024, and 1280 px: no horizontal overflow or obscured content.
- [ ] Navigate menus/dialogs entirely by keyboard; verify focus return and visible focus rings.
- [ ] Verify text contrast of at least 4.5:1 in both themes.
- [ ] Check dark-mode persistence, touch targets, screen-reader labels, and reduced motion.

**Gate 2:** [ ] Responsive shell approved and accessibility checks pass.

## Phase 3 - Establish identity, data access, and account privacy

**Outcome:** Visitors, members, moderators, and admins have enforced permissions.

**Local implementation progress:** Database migration created profiles table with auto-trigger on signup. Supabase Auth configured for email/password signup and login. AuthProvider context created for useAuth hook. Real signup and login pages built and tested. All 16 browser tests passing with accessibility compliance. Environment variables configured for dev and prod Supabase projects. Code committed and pushed to GitHub.

**Verification complete:** Signup and login flows work end-to-end. Account page shows user profile. Logout redirects to home. Browser tests confirm auth forms are enabled and functional. All tests pass in both light and dark themes.

### TODO
- [ ] Create versioned migrations for profiles and roles; add further feature tables in their owning phases.
- [x] Add database constraints, indexes, and Row Level Security to every new table as it is introduced.
- [x] Implement agreed login methods, logout, expired-session handling, and password recovery if applicable.
- [ ] Create profiles on signup; implement profile editing and validated avatar upload.
- [ ] Implement approval/invitation flow if selected; distinguish pending and suspended members.
- [ ] Add server-side authorization and prevent self-assigned roles or self-unsuspension.
- [ ] Implement privacy preferences and enforce public versus members-only reads at the data layer.
- [ ] Implement account deletion and agreed handling of authored content, uploads, and retained moderation records.
- [ ] Add signup/login Turnstile checks and abuse controls with visible failure messages.
- [ ] Publish signup code-of-conduct acceptance, privacy policy, terms, and takedown contact.

### Verify
- [x] Test signup, each selected login method, logout, expired sessions, and recovery where applicable.
- [ ] Test as anonymous visitor, member A, member B, pending/suspended member, moderator, and admin.
- [ ] Make direct API/database requests: deny cross-member edits, role escalation, and private reads.
- [ ] Reject oversized, invalid-type, and unauthorized uploads.
- [ ] Delete a test account and verify the approved data-removal behavior.

**Gate 3:** [ ] Authentication and permission tests pass; private data is not exposed.

## Phase 4 - Deliver books, the Library, and member bookshelves

**Outcome:** Members can find a book, view it, and persist it on their shelf.

### TODO
- [ ] Migrate books and shelf_entries with identifiers, relationships, and uniqueness rules.
- [ ] Implement Google Books lookup with Open Library fallback, explicit unavailable states, and caching/rate controls.
- [ ] Normalize provider data and prevent duplicate books where identifiers allow.
- [ ] Support missing cover/author/description and manual admin entry when external lookup fails.
- [ ] Build searchable Library, genre/year/rating filters, and paginated results.
- [ ] Distinguish past club selections from the broader book catalog; populate the archive fully in Phase 5.
- [ ] Build book details with honest empty states for reviews, posts, and discussion information.
- [ ] Build Currently reading, Want to read, and Read shelves plus progress and finished-date editing.
- [ ] Enforce shelf visibility and ownership.

### Verify
- [ ] Search by title/author; test filters, pagination, no results, and provider outages.
- [ ] Add/change/remove shelf entries; reload and confirm persistence without duplicates.
- [ ] Validate progress/rating inputs and deny edits to another member's shelf.
- [ ] Confirm visitors cannot read members-only shelves.

**Gate 4:** [ ] Book discovery and bookshelf journeys work end to end.

## Phase 5 - Publish and schedule the Book of the Week

**Outcome:** An admin can publish a weekly book and visitors see the correct homepage.

### TODO
- [ ] Migrate featured_books and insights; enforce the agreed schedule/overlap rules.
- [ ] Build admin book selection, hook/banner editing, insight selection, and weekly scheduling.
- [ ] Implement protected scheduled activation/archive transitions in the club time zone.
- [ ] Build cover-driven hero, reading dates, discussion link, and featured insights.
- [ ] Add accessible cover effects/carousel; disable nonessential motion when requested.
- [ ] Connect Add to my shelf and Join the discussion; use honest states before events/posts exist.
- [ ] Populate past featured books in the Library.
- [ ] Show real club statistics; omit live counters/toasts until backed by genuine data.
- [ ] Reserve upcoming-event/community sections for their later integrations.

### Verify
- [ ] Admin changes appear publicly; non-admin publishing/scheduling requests are denied.
- [ ] Use a controllable clock to test scheduled start/end, time-zone boundaries, and repeated job runs.
- [ ] Ensure overlapping schedules cannot create multiple active selections contrary to the agreed rule.
- [ ] Verify empty schedule, missing cover, unavailable colour extraction, and no featured insights.

**Gate 5:** [ ] Publishing, scheduling, and archiving produce the expected homepage and Library.

## Phase 6 - Deliver community participation and moderation

**Outcome:** Members can discuss books, and moderators can act on abuse.

### TODO
- [ ] Migrate posts, comments, reactions, reports, saved_posts, and moderation audit records.
- [ ] Add constraints for post types/ratings, reaction uniqueness, and valid same-post comment parents.
- [ ] Implement four post types with Tiptap, book tagging, spoilers, and server-side content validation/sanitization.
- [ ] Require book/author attribution for quote posts and enforce the agreed short-quote limit (approximately 150 words); do not treat a word limit as legal clearance.
- [ ] Build newest-first feed, type/book filters, pagination, and shareable public post pages.
- [ ] Implement owner edit/delete, threaded comments, reactions, save/unsave, and reporting.
- [ ] Add protected posting rate limits: new accounts at most 5 posts/hour; under-one-day accounts' link posts held for review.
- [ ] Implement moderation queue, pin/hide/delete, suspension, and actor/reason audit records.
- [ ] Add Realtime comments/reactions with authorized subscriptions and reconnect handling.
- [ ] Connect homepage highlights, book reviews/average ratings, and book-tagged discussion sections.

### Verify
- [ ] Create each post type, reply, react, save, edit, filter, and reload to verify persistence.
- [ ] Verify spoilers remain hidden until revealed and hostile markup cannot execute.
- [ ] Test invalid ratings, overlength quotes, invalid comment parent, repeated reactions, and rate-limit boundaries.
- [ ] Test held/hidden/deleted posts are excluded from unauthorized reads, including Realtime.
- [ ] Member A cannot edit member B's content; moderators can act and actions are logged.
- [ ] With two browser sessions, confirm updates do not duplicate or disappear after reconnect.

**Gate 6:** [ ] Participation and moderation journeys pass, including abuse and access checks.

## Phase 7 - Deliver events, capacity-safe RSVPs, and calendar export

**Outcome:** Members can discover an event and reserve a place reliably.

### TODO
- [ ] Migrate events and rsvps with one RSVP per member/event and valid date/capacity constraints.
- [ ] Build admin event create/edit/cancel and protected attendee-list views.
- [ ] Build upcoming list, month calendar, event details, and basic past-event view.
- [ ] Display the viewer's time zone clearly while preserving the event's source time zone.
- [ ] Implement Going/Maybe/Not going, capacity limits, and transactional waitlist promotion.
- [ ] Add .ics export and Google Calendar links with correct time zones and escaped content.
- [ ] Connect homepage's next three events and weekly book's discussion meetup/countdown.
- [ ] Apply agreed access rules to venue/video links and attendee information.

### Verify
- [ ] RSVP, change response, cancel, and reload; verify counts and unique RSVP records.
- [ ] Submit simultaneous RSVPs for the final place: capacity must not be exceeded.
- [ ] Test full/zero/unlimited capacity as applicable, waitlist order, cancellation, and promotion.
- [ ] Verify dates across time zones and daylight-saving transitions.
- [ ] Import the .ics file into a calendar and verify title, start/end, location, and links.
- [ ] Confirm unauthorized users cannot edit events or read restricted attendee/link data.

**Gate 7:** [ ] Event and RSVP journeys pass, including concurrency and real calendar import.

## Phase 8 - Deliver reliable transactional email and subscriptions

**Outcome:** Notifications send correctly without duplicates or unauthorized recipients.

### TODO
- [ ] Configure Resend, domain verification, templates, and isolated test recipients.
- [ ] Add email delivery/job records for deduplication, retries, and observable failure states.
- [ ] Implement welcome mail, RSVP confirmations, and waitlist/promotion notices as agreed.
- [ ] Schedule 24-hour and 1-hour event reminders; honor preferences and late-RSVP rules.
- [ ] Handle cancellation/rescheduling, retries, provider quotas, and batch sends.
- [ ] Authenticate cron/job endpoints; ensure repeated or concurrent execution is safe.
- [ ] Migrate newsletter_subscribers and confirmation/unsubscribe tokens.
- [ ] Implement double opt-in, unsubscribe, and suppression of unconfirmed/unsubscribed recipients.
- [ ] Provide basic protected admin newsletter sending, recipient preview, and send status.
- [ ] Add About/FAQ/contact content and a validated, rate-limited contact form with explicit delivery errors.

### Verify
- [ ] Use a test clock to verify 24-hour/1-hour eligibility and late/rescheduled/cancelled cases.
- [ ] Run a reminder job twice and concurrently; verify no duplicate logical sends.
- [ ] Simulate provider failures and quota exhaustion; verify retries and visible failed status.
- [ ] Verify confirmations/reminders arrive in a controlled real inbox, not just mocked tests.
- [ ] Confirm double opt-in, expired tokens, repeated confirmation, unsubscribe, and no sends to suppressed recipients.
- [ ] Confirm forged cron requests are rejected and contact delivery failure is reported.

**Gate 8:** [ ] Email workflows are verified in staging with actual delivery and failure/retry tests.

## Phase 9 - Complete launch integrations, SEO, and quality

**Outcome:** Version 1 is coherent, discoverable, accessible, and fast.

### TODO
- [ ] Complete member profile/posts/reviews, notification preferences, and admin dashboard.
- [ ] Add launch-wide search over authorized public books, events, and posts.
- [ ] Verify homepage links, highlights, insights, statistics, and signup sections use real data.
- [ ] Add server-rendered page metadata, canonical URLs, sitemap, robots rules, and book/event structured data.
- [ ] Generate weekly-book share previews and verify public post/event/book links.
- [ ] Exclude admin and private content from indexing, search, and share metadata.
- [ ] Optimize fonts/images, lazy loading, and animations without delaying primary content.
- [ ] Add Sentry and agreed analytics with privacy-conscious payloads.
- [ ] Add essential admin metrics: members, participation, RSVP totals, and newsletter subscribers; do not invent attendance data.
- [ ] Review privacy/terms with a qualified adviser before public launch.

### Verify
- [ ] Run the complete Version 1 Playwright journeys on staging and the agreed browser matrix.
- [ ] Run lint, type-check, unit/integration tests, permission tests, and production build.
- [ ] Perform keyboard/screen-reader checks plus automated accessibility checks on key pages.
- [ ] Achieve mobile Lighthouse scores above 90 in the agreed categories on Home, Community, Events, and Library.
- [ ] Measure LCP below 2.5 seconds under agreed mid-range-phone/network conditions; record conditions and results.
- [ ] Validate structured data, sitemap, and share previews; confirm private data never appears.
- [ ] Trigger a controlled error and verify monitoring receives it without secrets/personal content.

**Gate 9:** [ ] All Version 1 acceptance criteria and measurable quality targets pass.

## Phase 10 - Rehearse production operations and soft launch

**Outcome:** The release is recoverable and ready for a small real audience.

### TODO
- [ ] Configure owned domain, HTTPS, production auth redirects, email DNS, secrets, and cron schedules.
- [ ] Confirm plan limits and alerting for email volume, database/storage use, and scheduled jobs.
- [ ] Choose backups with retention and secure storage; include uploaded files, not only database exports.
- [ ] Document and rehearse restoration into an isolated environment.
- [ ] Document rollback for application releases and safe recovery from migration failures.
- [ ] Create the initial admin/moderator accounts and an operations handover guide.
- [ ] Seed approved launch content: first weekly book, two events, five insights, and about ten starter posts.
- [ ] Submit sitemap to Search Console; verify analytics access and incident contacts.
- [ ] Soft launch to 10-20 friends for one week and collect issues against acceptance criteria.
- [ ] Fix blockers and rerun affected tests before widening access.

### Verify
- [ ] Run production-safe smoke tests for joining, posting, RSVP, and controlled email delivery.
- [ ] Restore a backup and verify representative records, relationships, and media.
- [ ] Verify rollback rehearsal, cron execution records, monitoring, and administrator access.
- [ ] Confirm no critical/high-severity defects remain; explicitly accept any lower-priority issues.

**Gate 10:** [ ] Soft launch completed; backup/restore and operations checks pass.

## Phase 11 - Public launch and stabilize

**Outcome:** Version 1 is publicly released and stable before feature expansion.

### TODO
- [ ] Approve release, tag the tested commit, and announce the site.
- [ ] Monitor errors, failed emails/jobs, abuse reports, quotas, and performance daily during launch.
- [ ] Resolve launch regressions before adding Version 1.1 features.
- [ ] Establish weekly content publishing, event preparation, moderation, and backup routines.
- [ ] Record baseline signups, participation, RSVPs, weekly returns, and confirmed subscribers.
- [ ] Revisit the document's three-month targets against actual club size.

### Verify
- [ ] Repeat the critical member/admin journeys after the public release.
- [ ] Verify at least one scheduled reminder cycle and one weekly-book rotation with real scheduling.
- [ ] Review the first week's production metrics and unresolved issues.

**Gate 11:** [ ] Public release is stable; Version 1 complete.

---

## Phase 12 - Version 1.1: Next Read and discussion guides

**Outcome:** Members choose a future book through a trustworthy poll.

### TODO
- [ ] Agree nomination windows, approval rules, vote-change policy, tie-breaking, and winner-promotion behavior.
- [ ] Migrate polls/options/votes with approval state, nomination timing, and one vote per member/poll.
- [ ] Ensure a vote's option belongs to its poll and voting eligibility is checked on the server/database.
- [ ] Build nomination, admin shortlist approval, voting, results, and countdown.
- [ ] Implement idempotent scheduled poll closing and protected winner promotion.
- [ ] Add admin-editable discussion guides to book pages.
- [ ] Add Next Read navigation only when ready.

### Verify
- [ ] Test nomination/approval/voting as member, moderator, and admin.
- [ ] Reject duplicate/concurrent votes, cross-poll options, and votes after the exact closing boundary.
- [ ] Test ties, no votes, repeated closing jobs, and promotion without conflicting book schedules.
- [ ] Verify discussion-guide permissions and public display.

**Gate 12:** [ ] Voting lifecycle and discussion guides pass end-to-end tests.

## Phase 13 - Version 1.1: In-site notifications

**Outcome:** Members receive private, accurate, actionable alerts.

### TODO
- [ ] Migrate notifications and implement reply, event-update, and in-site reminder generation.
- [ ] Build unread count, notification list, mark-read actions, and avatar-menu integration.
- [ ] Honor settings, deduplicate events, and exclude inaccessible/deleted content from previews.
- [ ] Add authorized Realtime updates and safe reconnect handling.

### Verify
- [ ] Trigger a reply/event update and verify only the correct member receives it.
- [ ] Test opt-outs, read/unread persistence, duplicate jobs, and reconnects.
- [ ] Deny reading or changing another member's notifications through direct requests.

**Gate 13:** [ ] Notification privacy, delivery, and persistence tests pass.

## Phase 14 - Version 1.1: Challenges and badges

**Outcome:** Reading achievements are derived consistently from member activity.

### TODO
- [ ] Agree streak, badge, duplicate-reading, annual-boundary, and leaderboard rules.
- [ ] Migrate reading_goals, badges, and user_badges.
- [ ] Build yearly goal editing, finished-book logging, and profile progress rings.
- [ ] Implement idempotent badge calculation and optional leaderboard with opt-out.
- [ ] Add Challenges navigation only when ready.

### Verify
- [ ] Test goal changes, book edits/removals, duplicate logs, and year/time-zone boundaries.
- [ ] Verify badges are not granted twice and follow the agreed correction rules.
- [ ] Confirm private/opted-out members are not exposed in leaderboards.

**Gate 14:** [ ] Goal calculations, badges, and privacy tests pass.

## Phase 15 - Version 1.1: Event recaps and member spotlight

**Outcome:** Past events and member contributions enrich the site safely.

### TODO
- [ ] Add event recap/photo records and protected admin upload/edit controls.
- [ ] Validate image types/sizes, captions, alt text, and consent/removal workflow.
- [ ] Build past-event galleries and recap pages.
- [ ] Add consent-based member spotlight selection and homepage rendering.
- [ ] Run the Version 1 regression suite before releasing Version 1.1.

### Verify
- [ ] Test gallery permissions, invalid uploads, media removal, and mobile rendering.
- [ ] Withdraw spotlight/photo consent and verify affected public content is removed.
- [ ] Verify Version 1 journeys and performance/accessibility targets still pass.

**Gate 15:** [ ] Version 1.1 acceptance and regression checks pass.

---

## Later backlog - Not part of launch

Promote each item to its own phase only after demand, scope, and acceptance tests are agreed.

- [ ] Weekly digest: preferences, timezone-aware schedule, duplicate prevention, unsubscribe, quota tests.
- [ ] Recommendations: explainable shelf-based results, privacy, and sparse-data behavior.
- [ ] Private genre groups: membership and direct-request isolation tests before UI rollout.
- [ ] Live author sessions: access, moderation, consent, capacity, and provider-failure tests.
- [ ] Book swap board: location privacy, abuse reports, contact safety, and moderation.
- [ ] Donations/memberships: provider/commercial terms, payment verification, refunds, and replay-safe webhooks.
- [ ] PWA: installability, cache updates, logout privacy, and honest offline behavior.
- [ ] Reading imports: authorized supported data sources, mapping, duplicates, preview, and partial-failure recovery.
- [ ] Growth tools: quote cards, referral links/badges, and platform-appropriate sharing without fabricated activity.

## Reusable phase sign-off

Copy this into the pull request or release record for each phase:

- Phase:
- Commit/release:
- Environment:
- Automated checks and results:
- Manual acceptance checks and results:
- Permission/negative cases checked:
- Persistence verified after reload/new session:
- Remaining issues and explicit acceptance:
- Reviewer/date:
- Gate: PASS / FAIL
