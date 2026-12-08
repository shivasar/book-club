# Quick Setup Checklist - Book Club V1 Deployment

A quick reference for getting the Book Club website live. For detailed instructions, see [DEPLOYMENT_SETUP.md](./DEPLOYMENT_SETUP.md).

---

## ✅ Phase 1: Accounts & Services (Already Done)
- [x] GitHub account: `shivasar`
- [x] Supabase projects created (dev + prod)
- [x] Vercel account ready
- [x] Repository: https://github.com/shivasar/book-club

---

## ☐ Phase 2: Git & Repository

```bash
# Verify remote
git remote -v

# Initial push (if not done)
git add .
git commit -m "Initial commit: Book Club v1 foundation"
git push -u origin main
```

**To-Do:**
- [ ] Push code to GitHub
- [ ] Set up branch protection for `main`
- [ ] Add GitHub Secrets for CI/CD (see DEPLOYMENT_SETUP.md)

---

## ☐ Phase 3: Supabase Database Setup

**Two Projects:**
- **Dev**: `Book-club` - for testing
- **Prod**: `book-club-prod` - for live users

**Tables to Create in BOTH projects:**
- [ ] `users` - User profiles & roles
- [ ] `books` - Book catalog
- [ ] `shelves` - User book collections
- [ ] `posts` - Reviews & discussions
- [ ] `comments` - Post comments
- [ ] `events` - Club events
- [ ] `event_registrations` - RSVPs
- [ ] `newsletter_subscriptions` - Email list

**Security:**
- [ ] Enable Row-Level Security (RLS) on all tables
- [ ] Set up RLS policies for data access
- [ ] Enable automated backups

**Commands:**
See SQL scripts in DEPLOYMENT_SETUP.md → "Supabase Database Setup"

---

## ☐ Phase 4: Environment Variables

**Local Development (`.env.local` - already exists):**
```
NEXT_PUBLIC_SUPABASE_URL=https://wlpxnqhyljtzxulibiuw.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_4h6GB_cHANQ9vEqusx9OgQ_YuINQJYJ
```

**Production (`.env.production` - DO NOT COMMIT):**
- [ ] Create `.env.production` file locally
- [ ] Add Supabase production URLs & keys
- [ ] Add Google OAuth keys (if using)
- [ ] Add email service API key (SendGrid/Resend)
- [ ] Generate and add `NEXTAUTH_SECRET`
- [ ] Set `NEXT_PUBLIC_APP_URL` to your domain

**Never commit secrets to Git!**

---

## ☐ Phase 5: Email Service Setup

Choose one:
- [ ] **SendGrid** (recommended)
  - Sign up at https://sendgrid.com
  - Create API key with "Mail Send" permission
  - Verify sender email/domain
  - Add to environment variables

- [ ] **Resend**
  - Sign up at https://resend.com
  - Create API key
  - Add to environment variables

**Verify in Vercel:**
- [ ] `SENDGRID_API_KEY` or equivalent is set
- [ ] `SENDGRID_FROM_EMAIL` is configured
- [ ] Test email sending works

---

## ☐ Phase 6: Deploy to Vercel

```bash
# 1. Connect GitHub repository
# Go to: https://vercel.com/dashboard
# Click: Add New → Project
# Import: book-club repository from GitHub

# 2. Configure environment variables in Vercel UI
# Settings → Environment Variables
# Add all keys from .env.production
```

**Vercel Configuration:**
- [ ] Project imported from GitHub
- [ ] Environment variables configured
  - [ ] `NEXT_PUBLIC_SUPABASE_URL` (production)
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` (production)
  - [ ] `SUPABASE_SERVICE_ROLE_KEY` (production only)
  - [ ] Email service keys configured
  - [ ] Google OAuth keys (if using)
  - [ ] `NEXTAUTH_SECRET` generated and set
- [ ] Build command: `npm run build`
- [ ] Install command: `npm ci`
- [ ] Output directory: `.next`
- [ ] Preview deployments enabled
- [ ] First build successful

**Test Preview:**
- [ ] Vercel provides preview URL
- [ ] Site loads without errors
- [ ] Navigation works
- [ ] Run Lighthouse for performance

---

## ☐ Phase 7: Domain Setup (Optional)

**If using custom domain:**
- [ ] Domain registered (Vercel Domains, Namecheap, etc.)
- [ ] DNS records added/verified
  - [ ] A record pointing to Vercel IP
  - [ ] CNAME record for www (if using)
- [ ] HTTPS working (automatic with Vercel)
- [ ] Domain propagated (may take 24-48 hours)

**Verify domain:**
```bash
nslookup yourdomain.com
```

---

## ☐ Phase 8: Pre-Launch Testing

**Local Testing:**
```bash
npm run lint        # Check code quality
npm run typecheck   # Verify TypeScript
npm test           # Run unit tests
npm run build      # Build for production
npm run test:e2e   # Browser tests
```

**Staging/Production Testing:**
- [ ] Test all pages load
- [ ] Authentication works (login/signup)
- [ ] Can browse library & events
- [ ] Forms submit correctly
- [ ] Dark mode toggle works
- [ ] Mobile navigation works
- [ ] Keyboard navigation works
- [ ] Run Lighthouse audit
- [ ] Check console for errors
- [ ] Test on multiple browsers

**Security Checks:**
```bash
npm audit           # Check for vulnerabilities
```

- [ ] No sensitive data in Git
- [ ] All secrets in environment variables only
- [ ] HTTPS enforced
- [ ] Rate limiting configured
- [ ] CSRF protection enabled

---

## ☐ Phase 9: Admin Setup

Create admin users in Supabase:

```sql
-- After user signs up, manually set role to admin
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

**Admin Responsibilities:**
- [ ] Monitor site for errors
- [ ] Review user reports
- [ ] Manage events & announcements
- [ ] Handle moderation issues
- [ ] Monitor performance metrics

---

## ☐ Phase 10: Launch

**Final Checks (24 hours before):**
- [ ] All environment variables set in Vercel
- [ ] Database backups configured
- [ ] Email service tested
- [ ] Error logging active (Sentry, etc.)
- [ ] Analytics configured (optional)
- [ ] Support email configured
- [ ] README updated with deployment info

**Launch Day:**
```bash
# Merge to main branch
git push origin main

# Monitor Vercel deployment
# Verify production site works
# Monitor error logs for 24 hours
```

**Post-Launch:**
- [ ] Monitor error logs
- [ ] Check performance metrics
- [ ] Respond to user feedback
- [ ] Be ready to roll back if needed
- [ ] Send launch announcement

---

## 🔧 Useful Commands

```bash
# Local development
npm run dev              # Start dev server on localhost:3000

# Testing
npm run lint            # Check code style
npm run typecheck       # TypeScript check
npm test               # Unit tests
npm run build          # Production build
npm run test:e2e       # Browser tests

# Git operations
git status             # Check changes
git add .             # Stage all changes
git commit -m "..."   # Create commit
git push origin main  # Push to GitHub
git log --oneline     # View commit history

# Database (via Supabase CLI)
supabase db pull      # Pull latest schema
supabase db push      # Push schema changes
supabase start        # Local Supabase (if using)
```

---

## 🚨 Important Notes

**DO NOT:**
- ❌ Commit `.env.production` to Git
- ❌ Share API keys in messages/emails
- ❌ Use production database for testing
- ❌ Deploy without running tests
- ❌ Forget to enable HTTPS

**DO:**
- ✅ Use GitHub Secrets for CI/CD
- ✅ Use Vercel UI for environment variables
- ✅ Test thoroughly before launch
- ✅ Monitor logs after deployment
- ✅ Have rollback plan ready
- ✅ Keep backups current

---

## 📞 Support

If you encounter issues:

1. **Check DEPLOYMENT_SETUP.md** for detailed instructions
2. **Review error logs** in Vercel dashboard
3. **Check Supabase logs** for database issues
4. **GitHub Issues**: https://github.com/shivasar/book-club/issues
5. **Provider docs**:
   - Vercel: https://vercel.com/docs
   - Supabase: https://supabase.com/docs
   - Next.js: https://nextjs.org/docs

---

**Status**: Ready for deployment  
**Last Updated**: December 2026
