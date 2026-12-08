# Book Club V1 - Deployment & Setup Guide

This guide walks you through everything needed to get the Book Club website up and running for public access.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [GitHub Repository Setup](#github-repository-setup)
3. [Supabase Database Setup](#supabase-database-setup)
4. [Environment Variables](#environment-variables)
5. [Vercel Deployment](#vercel-deployment)
6. [Domain & DNS Configuration](#domain--dns-configuration)
7. [Email & Notifications Setup](#email--notifications-setup)
8. [Admin & Moderation Setup](#admin--moderation-setup)
9. [Launch Checklist](#launch-checklist)

---

## Prerequisites

Before starting, ensure you have:

- **Node.js**: Version 24.15+ or 26+ installed ([Download](https://nodejs.org))
- **Git**: Installed and configured with your GitHub credentials
- **GitHub Account**: With access to the [book-club repository](https://github.com/shivasar/book-club)
- **Supabase Account**: Two separate projects (dev and production)
- **Vercel Account**: For hosting the application
- **Domain Name** (optional): For custom domain hosting
- **Email Service**: For sending event reminders, newsletters, and system notifications

### Accounts Already Created:
- ✅ GitHub: `shivasar`
- ✅ Supabase Project (Dev): `Book-club` - `sb_publishable_4h6GB_cHANQ9vEqusx9OgQ_YuINQJYJ`
- ✅ Supabase Project (Prod): `book-club-prod` - `sb_publishable_a6Nz_LbdMeVVligkm2WS1g_cVkVMyUu`
- ✅ Vercel Account: Ready for deployment

---

## GitHub Repository Setup

### Step 1: Verify Remote Repository

The repository is already created at: `https://github.com/shivasar/book-club.git`

Verify the remote is configured:

```bash
git remote -v
```

You should see:
```
origin  https://github.com/shivasar/book-club.git (fetch)
origin  https://github.com/shivasar/book-club.git (push)
```

### Step 2: Initial Push

If this is the first push, run:

```bash
git add .
git commit -m "Initial commit: Book Club v1 foundation

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
git push -u origin main
```

### Step 3: Protect Main Branch (Recommended)

1. Go to: `https://github.com/shivasar/book-club/settings/branches`
2. Add rule for `main` branch:
   - Require pull request reviews before merging
   - Dismiss stale pull request approvals when new commits are pushed
   - Require branches to be up to date before merging

### Step 4: Set Up GitHub Secrets

For CI/CD and secure deployments, add these secrets:

1. Go to: `https://github.com/shivasar/book-club/settings/secrets/actions`
2. Add the following (values provided in later sections):
   - `SUPABASE_URL_DEV` - Development Supabase URL
   - `SUPABASE_ANON_KEY_DEV` - Development Supabase anonymous key
   - `SUPABASE_SERVICE_ROLE_KEY_DEV` - Development Supabase service role key
   - `SUPABASE_URL_PROD` - Production Supabase URL
   - `SUPABASE_ANON_KEY_PROD` - Production Supabase anonymous key
   - `SUPABASE_SERVICE_ROLE_KEY_PROD` - Production Supabase service role key

---

## Supabase Database Setup

### Step 1: Create Tables

You have two Supabase projects:
- **Development**: `Book-club` (for testing and development)
- **Production**: `book-club-prod` (for live users)

#### Essential Tables to Create:

**1. Users (Authentication + Profile)**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT NOT NULL UNIQUE,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  role VARCHAR(50) DEFAULT 'member' -- member, moderator, admin
);
```

**2. Books**
```sql
CREATE TABLE books (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  isbn TEXT UNIQUE,
  description TEXT,
  cover_url TEXT,
  publication_year INT,
  genre VARCHAR(100),
  rating DECIMAL(3,2),
  created_at TIMESTAMP DEFAULT now()
);
```

**3. User Shelves**
```sql
CREATE TABLE shelves (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  book_id UUID NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  shelf VARCHAR(50) NOT NULL, -- 'want_to_read', 'currently_reading', 'read'
  status VARCHAR(50),
  rating INT, -- 1-5 star rating
  notes TEXT,
  date_added TIMESTAMP DEFAULT now(),
  date_finished TIMESTAMP,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  UNIQUE(user_id, book_id)
);
```

**4. Posts/Reviews**
```sql
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  book_id UUID REFERENCES books(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  post_type VARCHAR(50), -- 'review', 'discussion', 'announcement'
  visibility VARCHAR(50) DEFAULT 'public', -- 'public', 'members_only'
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);
```

**5. Comments**
```sql
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  parent_comment_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);
```

**6. Events**
```sql
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  slug TEXT UNIQUE,
  event_date TIMESTAMP NOT NULL,
  event_time TIME,
  duration_minutes INT,
  location TEXT,
  event_type VARCHAR(50), -- 'reading', 'discussion', 'author_chat', 'other'
  capacity INT,
  image_url TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);
```

**7. Event Registrations (RSVPs)**
```sql
CREATE TABLE event_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(50) DEFAULT 'registered', -- 'registered', 'attended', 'cancelled', 'waitlist'
  rsvp_date TIMESTAMP DEFAULT now(),
  reminder_sent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  UNIQUE(event_id, user_id)
);
```

**8. Newsletter Subscriptions**
```sql
CREATE TABLE newsletter_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  subscribed BOOLEAN DEFAULT TRUE,
  subscription_date TIMESTAMP DEFAULT now(),
  unsubscribe_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT now()
);
```

### Step 2: Set Row-Level Security (RLS) Policies

Enable RLS for each table and set appropriate policies:

```sql
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE shelves ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;

-- Example: Allow users to read all public data
CREATE POLICY "Users can view public posts" ON posts
  FOR SELECT
  USING (visibility = 'public' OR auth.uid() = user_id);
```

### Step 3: Create Database Backups

1. Go to your Supabase project settings
2. Enable automatic daily backups in the Backups section
3. For production, consider more frequent backups

### Step 4: Seed Initial Data

Create a seed script at `supabase/seed.sql` with your initial books, events, and sample data. Run it in both dev and production when ready.

---

## Environment Variables

### Step 1: Create `.env.production` File

This file should NOT be committed to Git. Create it in the project root:

```bash
# Supabase Production URLs & Keys
NEXT_PUBLIC_SUPABASE_URL=https://yodiqyxrwqstwyisaprb.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_a6Nz_LbdMeVVligkm2WS1g_cVkVMyUu

# Server-side only (never expose to browser)
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Google OAuth (if using Google login)
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Email Service (SendGrid, Resend, etc.)
SENDGRID_API_KEY=your_sendgrid_api_key
SENDGRID_FROM_EMAIL=noreply@yourdomainclubname.com

# App URLs
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=generate_a_random_secret_key

# Logging & Monitoring (optional)
SENTRY_DSN=your_sentry_dsn_if_using
```

### Step 2: Secure Secret Generation

Generate secure secrets with:

```bash
# On PowerShell
$secureString = -join ((48..57) + (97..122) | Get-Random -Count 32 | % {[char]$_})
Write-Host $secureString
```

### Step 3: Sensitive Data Checklist

✅ Never commit `.env.production` to Git  
✅ Never share API keys in chat or emails  
✅ Rotate keys periodically  
✅ Use different keys for dev and production  
✅ Store secrets in GitHub Secrets and Vercel project settings only  

---

## Vercel Deployment

### Step 1: Connect GitHub Repository to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **Add New** → **Project**
3. Import the `book-club` GitHub repository
4. Select `Next.js` as the framework
5. Click **Import**

### Step 2: Configure Environment Variables in Vercel

1. Go to your Vercel project settings
2. Navigate to **Settings** → **Environment Variables**
3. Add all variables from `.env.production`:
   - Set `NEXT_PUBLIC_*` for all environments (Preview, Production, Development)
   - Set non-public keys for **Production only**

### Step 3: Configure Deployment Settings

In Vercel project settings:

**Build & Deploy:**
- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm ci`

**Deployment Protection:**
- Enable **Vercel Authentication** for preview deployments (optional, for security)
- Set preview deployment protection if needed

### Step 4: Set Up Preview Deployments

Preview deployments are created automatically for every pull request. Configure them:

1. Go to **Settings** → **Git**
2. Enable automatic deployments from pull requests
3. Configure environment variables for preview (can use dev Supabase if needed)

### Step 5: Enable Custom Domain (Optional)

If you have a domain:

1. Go to **Settings** → **Domains**
2. Add your domain (e.g., `bookclub.example.com`)
3. Follow Vercel's DNS setup instructions
4. Update your domain's DNS records

### Step 6: Test Preview Deployment

1. After the first successful build, Vercel provides a preview URL
2. Test the site thoroughly:
   - Navigation works correctly
   - Forms submit properly
   - No console errors
   - Performance is acceptable (use Lighthouse)

### Step 7: Promote to Production

Once preview is verified:

```bash
git push origin main
```

Vercel automatically deploys to production. Monitor the deployment in the Vercel dashboard.

---

## Domain & DNS Configuration

### Step 1: Choose & Register Domain

If you don't have one:
- Register with services like Vercel Domains, Namecheap, GoDaddy, etc.
- Recommended: Use a service that integrates with Vercel for simpler setup

### Step 2: Configure DNS Records

If using Vercel Domains:
1. Go to Vercel project → Settings → Domains
2. Add domain (Vercel handles DNS automatically)

If using external DNS:
1. Add these DNS records:
   ```
   Type: A
   Name: @
   Value: 76.76.19.165 (Vercel IP - check Vercel docs for current)
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

2. Update nameservers if needed to point to your DNS provider

### Step 3: Enable HTTPS

Vercel automatically provides free HTTPS certificates. No additional setup needed.

### Step 4: Verify Domain

Check domain propagation:
```bash
nslookup yourdomain.com
```

---

## Email & Notifications Setup

### Step 1: Choose Email Service

Options:
- **SendGrid** (recommended, free tier: 100 emails/day)
- **Resend** (great for Next.js, free tier)
- **Mailgun** (free tier available)

### Step 2: Configure SendGrid (Example)

1. Sign up at [SendGrid](https://sendgrid.com)
2. Create API key:
   - Go to **Settings** → **API Keys**
   - Create new Restricted Access API Key
   - Assign "Mail Send" permissions only
3. Add to your environment variables:
   ```
   SENDGRID_API_KEY=SG.xxxxxxxxxxxxxxxx
   SENDGRID_FROM_EMAIL=noreply@yourdomain.com
   ```

### Step 3: Verify Sender Email

For production, verify your sender email:
1. Go to **Settings** → **Sender Authentication**
2. Verify domain or single sender email
3. Wait for verification (up to 48 hours)

### Step 4: Set Up Email Templates

Create templates for:
- **Event Reminders**: 24 hours before event
- **Newsletter**: Weekly/monthly digest
- **Welcome Email**: For new members
- **System Notifications**: Password reset, account updates

Example email trigger (server-side only):

```typescript
// src/lib/email-service.ts
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export async function sendEventReminder(email: string, eventTitle: string) {
  await sgMail.send({
    to: email,
    from: process.env.SENDGRID_FROM_EMAIL!,
    subject: `Reminder: ${eventTitle}`,
    html: `<p>Your event ${eventTitle} is coming up!</p>`,
  });
}
```

### Step 5: Handle Unsubscribes

Add unsubscribe link to all emails:
```html
<a href="https://yourdomain.com/unsubscribe?email={{ user_email }}">Unsubscribe</a>
```

Track unsubscribes in the `newsletter_subscriptions` table.

---

## Admin & Moderation Setup

### Step 1: Set Up Admin Role

1. Create admin users in Supabase Auth
2. Add them to the `users` table with `role = 'admin'`
3. Create admin dashboard (future feature)

### Step 2: Create Moderation Policies

Define in your database:

```sql
CREATE TABLE moderation_policies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rule_name TEXT NOT NULL,
  description TEXT,
  action VARCHAR(50), -- 'warn', 'hide', 'delete', 'suspend'
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE content_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reported_by_user_id UUID REFERENCES users(id),
  content_type VARCHAR(50), -- 'post', 'comment', 'user'
  content_id UUID NOT NULL,
  reason TEXT,
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'reviewed', 'dismissed', 'actioned'
  created_at TIMESTAMP DEFAULT now(),
  reviewed_at TIMESTAMP,
  reviewed_by UUID REFERENCES users(id)
);
```

### Step 3: Set Up Spam Protection

- Use CAPTCHA on signup form
- Rate limit API endpoints
- Monitor for suspicious activity

### Step 4: Create Suspension System

```sql
CREATE TABLE suspended_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES users(id),
  reason TEXT,
  suspended_at TIMESTAMP DEFAULT now(),
  suspended_until TIMESTAMP,
  suspended_by UUID REFERENCES users(id)
);
```

---

## Launch Checklist

### Pre-Launch (2-4 weeks before)

- [ ] **Testing**
  - [ ] Test all features on staging environment
  - [ ] Run E2E tests: `npm run test:e2e`
  - [ ] Test on multiple browsers and devices
  - [ ] Accessibility audit with keyboard navigation
  - [ ] Performance testing with Lighthouse
  - [ ] Load testing (simulate 100+ concurrent users)

- [ ] **Security**
  - [ ] Run security audit: `npm audit`
  - [ ] Review all environment variables are secure
  - [ ] Test XSS/CSRF protections
  - [ ] Verify HTTPS is enforced
  - [ ] Check API rate limiting is in place

- [ ] **Database**
  - [ ] All migrations tested and reversible
  - [ ] Backup system tested and verified
  - [ ] RLS policies reviewed and secure
  - [ ] Seed data looks good

- [ ] **Documentation**
  - [ ] README updated with deployment info
  - [ ] API documentation complete (if applicable)
  - [ ] Admin guide written
  - [ ] Moderation guidelines documented

### Launch Week

- [ ] **Final Checks**
  - [ ] All secrets configured in Vercel
  - [ ] Domain DNS verified
  - [ ] Email service working
  - [ ] Error logging/monitoring active (Sentry, etc.)
  - [ ] Analytics configured (optional)

- [ ] **Deployment**
  - [ ] Merge final PR to main
  - [ ] Verify production build succeeds
  - [ ] Smoke test production site
  - [ ] Monitor for errors/issues (first 24 hours)

- [ ] **Communication**
  - [ ] Announce launch on social media
  - [ ] Send welcome emails to early members
  - [ ] Share documentation links
  - [ ] Set up support contact (email/form)

- [ ] **Post-Launch Monitoring**
  - [ ] Watch error logs for first week
  - [ ] Respond to user feedback promptly
  - [ ] Monitor performance metrics
  - [ ] Handle any urgent issues

### Post-Launch (First Month)

- [ ] **Gather Feedback**
  - [ ] User feedback survey
  - [ ] Usage analytics review
  - [ ] Bug reports triage

- [ ] **Optimize**
  - [ ] Fix critical bugs
  - [ ] Improve performance if needed
  - [ ] Refine UX based on feedback

- [ ] **Plan Next Release**
  - [ ] Review Phase 1.1 features
  - [ ] Update TODO list
  - [ ] Plan sprint for next release

---

## Troubleshooting

### Deployment Issues

**Build fails on Vercel:**
- Check build logs in Vercel dashboard
- Verify environment variables are set
- Run `npm run build` locally to replicate

**Site is slow:**
- Check Lighthouse scores
- Optimize images (use Next.js Image component)
- Review database queries
- Enable caching headers

**Email not sending:**
- Verify API key and sender email
- Check email service documentation
- Review rate limits

### Database Issues

**Migrations failing:**
- Run migrations locally first
- Check for conflicting schema changes
- Verify RLS policies aren't blocking operations

**Data corruption:**
- Restore from backup
- Run integrity checks
- Review recent changes

---

## Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **GitHub Issues**: https://github.com/shivasar/book-club/issues

For deployment questions, create an issue on GitHub with the `deployment` label.

---

**Last Updated**: December 2026  
**Version**: 1.0 (Pre-Launch)
