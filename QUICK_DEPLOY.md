# 🚀 Quick Deployment Reference

## GitHub Push Commands

```bash
# First time setup (already done)
cd /Users/ankitjohri/Developer/InsuranceScraper
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

## Making Updates & Pushing to GitHub

```bash
cd /Users/ankitjohri/Developer/InsuranceScraper

# Check what changed
git status

# Stage all changes
git add .

# Commit with a message
git commit -m "Your descriptive message here"

# Push to GitHub (triggers automatic Vercel deployment)
git push origin main
```

## Common Commit Messages

```bash
git commit -m "feat: add new feature name"
git commit -m "fix: resolve bug in component"
git commit -m "style: update UI/styling"
git commit -m "docs: update documentation"
git commit -m "refactor: improve code structure"
```

---

## Vercel Environment Variables

**Required:**
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Where to get:**
- Supabase Dashboard → Project Settings → API

**Where to add:**
- Vercel Dashboard → Project → Settings → Environment Variables

---

## Post-Deployment Supabase Configuration

### 1. Add Vercel URLs to Supabase

Supabase Dashboard → Authentication → URL Configuration:
- Site URL: `https://your-app.vercel.app`
- Redirect URLs: `https://your-app.vercel.app/**`

### 2. Run Database Scripts

In Supabase SQL Editor:

```sql
-- Schema (if not already done)
-- Copy from supabase/schema.sql

-- Seed data (if not already done)
-- Copy from supabase/seed.sql

-- Admin functions
-- Copy from supabase/admin-functions.sql
```

### 3. Create Admin User

```sql
-- Create admin
UPDATE auth.users
SET 
  email_confirmed_at = NOW(),
  raw_user_meta_data = jsonb_build_object(
    'role', 'admin',
    'full_name', 'Your Name'
  )
WHERE email = 'your-email@example.com';
```

---

## Testing Checklist

After deployment, test:

- [ ] Homepage loads
- [ ] Sign up works
- [ ] Login works
- [ ] Browse plans
- [ ] Get a quote
- [ ] Admin login
- [ ] Admin panel accessible
- [ ] Approve/reject quotes
- [ ] Manage plans

---

## Quick Links

**Local:**
- Development: `http://localhost:3000`
- Admin Panel: `http://localhost:3000/admin/dashboard`

**Production (after deployment):**
- Live Site: `https://your-app.vercel.app`
- Admin Panel: `https://your-app.vercel.app/admin/dashboard`

**Dashboards:**
- Vercel: https://vercel.com/dashboard
- Supabase: https://app.supabase.com
- GitHub: https://github.com/YOUR_USERNAME/YOUR_REPO_NAME

---

## Troubleshooting

**Build fails on Vercel:**
```bash
# Check locally first
npm run build

# Fix errors, then push
git add .
git commit -m "fix: resolve build errors"
git push origin main
```

**Environment variables not working:**
1. Go to Vercel Dashboard → Settings → Environment Variables
2. Add/update variables
3. Go to Deployments → Latest → "..." → Redeploy

**Can't login after deployment:**
1. Check Supabase redirect URLs include Vercel domain
2. Verify environment variables in Vercel
3. Check browser console for errors

---

## Development Workflow

```bash
# 1. Make changes locally
# 2. Test locally
npm run dev

# 3. Commit changes
git add .
git commit -m "describe your changes"

# 4. Push to GitHub (auto-deploys to Vercel)
git push origin main

# 5. Wait 2-5 minutes
# 6. Check live site
```

---

**For detailed instructions, see [GITHUB_AND_VERCEL_DEPLOYMENT.md](./GITHUB_AND_VERCEL_DEPLOYMENT.md)**

