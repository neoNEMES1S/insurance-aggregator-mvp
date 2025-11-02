# Deployment Guide - Insurance Aggregator MVP

This guide will walk you through deploying your Insurance Aggregator application to production.

## Prerequisites

- ✅ GitHub account
- ✅ Vercel account (free tier)
- ✅ Supabase project (created and configured)
- ✅ All code pushed to GitHub repository

## Table of Contents

1. [Supabase Setup](#1-supabase-setup)
2. [Deploy to Vercel](#2-deploy-to-vercel)
3. [Environment Variables](#3-environment-variables)
4. [Post-Deployment Setup](#4-post-deployment-setup)
5. [Testing Production](#5-testing-production)
6. [Troubleshooting](#6-troubleshooting)

---

## 1. Supabase Setup

### A. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in details:
   - **Name**: insurance-aggregator
   - **Database Password**: (Create a strong password - save it!)
   - **Region**: Choose closest to your target users
4. Wait 2-3 minutes for project creation

### B. Run Database Schema

1. Go to **SQL Editor** in Supabase Dashboard
2. Click "New Query"
3. Copy contents from `supabase/schema.sql`
4. Click **Run** (Ctrl/Cmd + Enter)
5. Verify: "Success. No rows returned"

### C. Seed Sample Data

1. Create another new query
2. Copy contents from `supabase/seed.sql`
3. Click **Run**
4. Verify: You should see "Database seeded successfully!" message

### D. Get API Credentials

1. Go to **Project Settings** > **API**
2. Copy these values (you'll need them for Vercel):
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### E. Configure Authentication

1. Go to **Authentication** > **URL Configuration**
2. Add your Vercel URL (after deployment):
   - Site URL: `https://your-app.vercel.app`
   - Redirect URLs: `https://your-app.vercel.app/**`

### F. (Optional) Create Admin User

1. Sign up through your app once deployed
2. Go to **Authentication** > **Users** in Supabase
3. Find your user, click edit icon
4. In **User Metadata**, add:
```json
{
  "role": "admin",
  "full_name": "Admin User"
}
```
5. Save - you now have admin access!

---

## 2. Deploy to Vercel

### A. Push Code to GitHub

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Insurance Aggregator MVP"

# Create repo on GitHub, then:
git remote add origin https://github.com/yourusername/insurance-aggregator.git
git branch -M main
git push -u origin main
```

### B. Import to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click **"Add New..."** > **"Project"**
4. Import your GitHub repository
5. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./`
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

### C. Add Environment Variables

Before clicking "Deploy", add these environment variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**How to add:**
1. Scroll to "Environment Variables" section
2. Add each variable:
   - Name: `NEXT_PUBLIC_SUPABASE_URL`
   - Value: (paste from Supabase)
   - Environment: Production, Preview, Development (select all)
3. Click "Add"
4. Repeat for `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### D. Deploy!

1. Click **"Deploy"**
2. Wait 2-3 minutes for build to complete
3. Once done, you'll see "Congratulations!" with your live URL
4. Copy your deployment URL (e.g., `https://your-app.vercel.app`)

---

## 3. Environment Variables

### Production Variables

| Variable Name | Where to Get It | Required |
|--------------|----------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard > Settings > API | ✅ Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard > Settings > API | ✅ Yes |

### Additional Variables (Future)

For payment and email features:

```bash
# Razorpay (when implementing payment)
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Resend (for email notifications)
RESEND_API_KEY=your_resend_api_key
```

---

## 4. Post-Deployment Setup

### A. Update Supabase URLs

1. Go back to Supabase Dashboard
2. Navigate to **Authentication** > **URL Configuration**
3. Update:
   - **Site URL**: `https://your-app.vercel.app`
   - **Redirect URLs**: Add `https://your-app.vercel.app/**`
4. Save changes

### B. Test Authentication

1. Visit your deployed site
2. Click "Sign Up"
3. Create an account
4. Check your email for verification link
5. Verify email and log in

### C. Configure Custom Domain (Optional)

1. In Vercel Dashboard, go to your project
2. Click **Settings** > **Domains**
3. Add your custom domain
4. Follow DNS configuration instructions
5. Wait for DNS propagation (5-60 minutes)
6. Update Supabase URLs with custom domain

---

## 5. Testing Production

### Quick Checklist

- [ ] Home page loads correctly
- [ ] Can sign up for new account
- [ ] Can log in with credentials
- [ ] Email verification works
- [ ] Can view insurance plans
- [ ] Can filter plans by type
- [ ] Can select plans for comparison
- [ ] Compare page shows selected plans
- [ ] Can calculate quote with custom inputs
- [ ] Can submit quote request (logged in)
- [ ] Dashboard shows user quotes
- [ ] Admin user can access admin panel
- [ ] Admin can approve/reject quotes
- [ ] Admin can add/edit/delete plans
- [ ] Profile page shows user info
- [ ] Can log out successfully

### Performance Testing

Test on different devices:
- ✅ Desktop (Chrome, Firefox, Safari)
- ✅ Mobile (iOS Safari, Android Chrome)
- ✅ Tablet

Check Vercel Analytics for:
- Page load times
- Core Web Vitals
- Error rates

---

## 6. Troubleshooting

### Common Issues

#### 1. "Supabase client error" / 401 Unauthorized

**Problem**: Environment variables not set correctly

**Solution**:
- Verify variables in Vercel: Settings > Environment Variables
- Make sure variable names start with `NEXT_PUBLIC_`
- Redeploy after adding variables

#### 2. Authentication Redirect Error

**Problem**: Redirect URLs not configured in Supabase

**Solution**:
- Add your Vercel URL to Supabase redirect URLs
- Include both `http://localhost:3000/**` (dev) and `https://your-app.vercel.app/**` (prod)

#### 3. Database Connection Errors

**Problem**: RLS policies or missing tables

**Solution**:
- Re-run `schema.sql` in Supabase SQL Editor
- Check if all tables exist in Database > Tables
- Verify RLS is enabled on all tables

#### 4. Build Fails on Vercel

**Problem**: Dependencies or TypeScript errors

**Solution**:
```bash
# Test build locally first
npm run build

# Fix any TypeScript errors
# Fix any ESLint warnings

# Commit and push fixes
git add .
git commit -m "Fix build errors"
git push
```

#### 5. Plans Not Showing

**Problem**: Database not seeded

**Solution**:
- Run `seed.sql` in Supabase SQL Editor
- Check Database > Table Editor > insurance_plans
- Should have 20 plans across 4 types

#### 6. Admin Panel Not Accessible

**Problem**: User metadata not set correctly

**Solution**:
- Go to Supabase > Authentication > Users
- Edit your user
- Add `"role": "admin"` to user metadata JSON
- Log out and log back in

---

## Production Best Practices

### Security

1. **Never commit `.env.local`** to git (already in .gitignore)
2. **Use strong passwords** for database
3. **Enable MFA** on Supabase and Vercel accounts
4. **Review RLS policies** regularly
5. **Rotate keys** periodically

### Performance

1. **Enable Vercel Analytics** for monitoring
2. **Use Vercel Image Optimization** for any images
3. **Monitor Supabase usage** in dashboard
4. **Set up database backups** (automatic in Supabase)

### Monitoring

1. **Check Vercel Logs**: Deployment > Functions > Logs
2. **Monitor Supabase Logs**: Logs section in dashboard
3. **Set up alerts**: Vercel > Settings > Notifications
4. **Track errors**: Consider Sentry integration

---

## Continuous Deployment

Vercel automatically deploys on every push to `main` branch:

```bash
# Make changes
git add .
git commit -m "Add new feature"
git push

# Vercel automatically:
# 1. Detects push
# 2. Runs build
# 3. Deploys if successful
# 4. Sends notification
```

### Preview Deployments

Every pull request gets a preview URL:
- Test changes before merging
- Share with team for review
- No impact on production

---

## Scaling Considerations

### When you grow:

1. **Upgrade Supabase Plan**
   - Free tier: 500MB database, 2GB bandwidth
   - Pro tier: 8GB database, 50GB bandwidth

2. **Upgrade Vercel Plan**
   - Hobby: Free (perfect for MVP)
   - Pro: $20/month (team collaboration)

3. **Add CDN for Assets**
   - Vercel automatically provides CDN
   - Consider Cloudflare for additional caching

4. **Database Optimization**
   - Add indexes for frequently queried fields
   - Use database connection pooling
   - Consider read replicas for high traffic

---

## Support & Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Vercel Docs](https://vercel.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Community
- [Next.js Discord](https://nextjs.org/discord)
- [Supabase Discord](https://discord.supabase.com)
- [Vercel Support](https://vercel.com/support)

### Monitoring Tools
- [Vercel Analytics](https://vercel.com/analytics)
- [Supabase Logs](https://supabase.com/dashboard)
- [Google PageSpeed Insights](https://pagespeed.web.dev)

---

## 🎉 Congratulations!

Your Insurance Aggregator MVP is now live in production!

**Next Steps:**
1. ✅ Share with beta users
2. ✅ Gather feedback
3. ✅ Iterate on features
4. ✅ Add payment integration (Razorpay)
5. ✅ Implement KYC verification
6. ✅ Add more insurance providers
7. ✅ Build mobile app

**Need Help?**
- Check troubleshooting section above
- Review README.md for local development
- Check Supabase and Vercel logs for errors

---

## Update History

- **v1.0.0** - Initial MVP deployment
- Includes: Auth, Plans, Compare, Quotes, Admin Panel
- Missing: Payment, KYC (planned for v1.1.0)

