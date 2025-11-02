# GitHub & Vercel Deployment Guide

This guide will help you deploy your Insurance Aggregator MVP to GitHub and Vercel.

---

## 📋 Pre-Deployment Checklist

✅ Git initialized and initial commit created
✅ .gitignore configured (excludes node_modules, .env, etc.)
✅ All features tested locally
✅ Supabase project created and configured
✅ Environment variables documented

---

## Part 1: Push to GitHub

### Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and log in
2. Click the **"+"** button in the top-right corner
3. Select **"New repository"**
4. Configure your repository:
   - **Repository name**: `insurance-aggregator-mvp` (or your preferred name)
   - **Description**: "Full-stack insurance aggregator platform with admin panel"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

### Step 2: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Run these in your terminal:

```bash
cd /Users/ankitjohri/Developer/InsuranceScraper

# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.**

### Step 3: Verify Upload

1. Refresh your GitHub repository page
2. You should see all your files uploaded
3. Check that README.md is displayed properly

---

## Part 2: Deploy to Vercel

### Step 1: Sign Up / Log In to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** or **"Log In"**
3. **Sign in with GitHub** (recommended for easy integration)
4. Authorize Vercel to access your GitHub repositories

### Step 2: Import Your Project

1. On Vercel Dashboard, click **"Add New..." → "Project"**
2. Click **"Import Git Repository"**
3. Find your `insurance-aggregator-mvp` repository
4. Click **"Import"**

### Step 3: Configure Project Settings

#### Framework Preset
- Vercel should auto-detect **Next.js**
- If not, select **"Next.js"** from the dropdown

#### Root Directory
- Leave as **"./"** (root)

#### Build Command
- Default: `npm run build` (keep this)

#### Output Directory
- Default: `.next` (keep this)

#### Install Command
- Default: `npm install` (keep this)

### Step 4: Add Environment Variables

⚠️ **CRITICAL**: Add your environment variables before deploying!

Click on **"Environment Variables"** and add:

| Name | Value | Where to Get It |
|------|-------|-----------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase URL | Supabase Dashboard → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase Anon Key | Supabase Dashboard → Project Settings → API |

**How to add:**
1. Enter the name (e.g., `NEXT_PUBLIC_SUPABASE_URL`)
2. Paste the value from your Supabase dashboard
3. Click **"Add"**
4. Repeat for each variable

### Step 5: Deploy!

1. Click **"Deploy"**
2. Vercel will:
   - Install dependencies
   - Build your Next.js app
   - Deploy to production
3. Wait 2-5 minutes for deployment to complete

### Step 6: Verify Deployment

1. Once complete, Vercel will show:
   - ✅ Deployment successful
   - 🔗 Production URL (e.g., `your-app.vercel.app`)
2. Click **"Visit"** to open your live site
3. Test the following:
   - Homepage loads correctly
   - Sign up / Login works
   - Browse insurance plans
   - Admin panel accessible (after creating admin user)

---

## Part 3: Post-Deployment Setup

### Configure Supabase for Production

Your Supabase project needs to allow your Vercel domain:

1. Go to **Supabase Dashboard**
2. Navigate to **Authentication → URL Configuration**
3. Add your Vercel URLs to **Site URL** and **Redirect URLs**:
   - `https://your-app.vercel.app`
   - `https://your-app.vercel.app/**`

### Create Admin User on Production

Since your production database is separate:

1. Sign up on your live site with your email
2. Go to **Supabase Dashboard → SQL Editor**
3. Run the admin upgrade script:
   ```sql
   UPDATE auth.users
   SET 
     email_confirmed_at = NOW(),
     raw_user_meta_data = jsonb_build_object(
       'role', 'admin',
       'full_name', 'Your Name'
     )
   WHERE email = 'your-email@example.com';
   ```
4. Run the admin functions script:
   ```sql
   -- Copy and paste from supabase/admin-functions.sql
   ```

### Test Admin Features

1. Log out from your live site
2. Log back in
3. Navigate to `/admin/dashboard`
4. Verify you can:
   - See analytics
   - Manage quotes
   - Manage plans

---

## Part 4: Continuous Deployment (Automatic)

Vercel automatically deploys when you push to GitHub!

### Making Updates

```bash
# Make your changes in the code
git add .
git commit -m "Your commit message"
git push origin main
```

Vercel will automatically:
1. Detect the push
2. Build the new version
3. Deploy to production
4. Takes ~2-5 minutes

### View Deployment Status

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click on your project
3. See deployment history and logs

---

## Part 5: Custom Domain (Optional)

### Add Your Own Domain

1. In Vercel Dashboard, go to your project
2. Click **"Settings" → "Domains"**
3. Click **"Add Domain"**
4. Enter your domain (e.g., `insurance.yourdomain.com`)
5. Follow instructions to:
   - Add DNS records at your domain registrar
   - Verify domain ownership
6. Vercel automatically provides SSL certificate

---

## 🔧 Troubleshooting

### Build Fails

**Check:**
- All dependencies in `package.json` are correct
- Environment variables are set in Vercel
- No TypeScript errors locally

**Solution:**
- Check build logs in Vercel dashboard
- Fix errors and push again

### Environment Variables Not Working

**Check:**
- Variable names are exactly correct (case-sensitive)
- Values don't have extra spaces
- Variables start with `NEXT_PUBLIC_` for client-side access

**Solution:**
- Re-add environment variables in Vercel
- Redeploy (Settings → Deployments → click "..." → Redeploy)

### Supabase Connection Issues

**Check:**
- Supabase URL and keys are correct
- Vercel domain is added to Supabase redirect URLs
- RLS policies are properly configured

**Solution:**
- Verify environment variables
- Check Supabase authentication settings
- Test with Supabase logs

### 404 or Page Not Found

**Check:**
- Routes are correctly named in `app/` directory
- Dynamic routes use proper syntax

**Solution:**
- Check Vercel deployment logs
- Verify all pages exist in your repository

---

## 📊 Monitoring Your App

### Vercel Analytics

1. Go to your project in Vercel Dashboard
2. Click **"Analytics"** tab
3. See:
   - Page views
   - Visitor stats
   - Performance metrics

### Supabase Logs

1. Go to Supabase Dashboard
2. Click **"Logs"** in sidebar
3. Monitor:
   - Database queries
   - Authentication events
   - API errors

---

## 🔐 Security Best Practices

✅ Never commit `.env.local` or `.env` files
✅ Use environment variables for all sensitive data
✅ Keep Supabase service role key secure (don't use in frontend)
✅ Enable RLS (Row Level Security) on all tables
✅ Use HTTPS only (Vercel provides this automatically)
✅ Regularly update dependencies

---

## 🚀 Your Deployment URLs

After deployment, bookmark these:

- **Live Site**: `https://your-app.vercel.app`
- **Vercel Dashboard**: `https://vercel.com/dashboard`
- **Supabase Dashboard**: `https://app.supabase.com/project/YOUR_PROJECT_ID`
- **GitHub Repository**: `https://github.com/YOUR_USERNAME/YOUR_REPO_NAME`

---

## 📞 Need Help?

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **GitHub Docs**: https://docs.github.com

---

## ✅ Deployment Checklist

Use this checklist to track your deployment:

- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Project imported to Vercel
- [ ] Environment variables added
- [ ] Initial deployment successful
- [ ] Production site tested
- [ ] Supabase redirect URLs updated
- [ ] Admin user created on production
- [ ] Admin panel tested
- [ ] Custom domain added (optional)
- [ ] SSL certificate verified

---

**Congratulations! Your Insurance Aggregator MVP is now live! 🎉**

