# AgunaSolutions - Insurance Aggregator MVP

A modern, full-stack insurance aggregator platform built with Next.js 14, Supabase, and Tailwind CSS.

## Features

- 🔐 **Authentication** - Secure email/password authentication with Supabase
- 📋 **Insurance Plans** - Browse and compare insurance plans across different categories
- 🔍 **Smart Comparison** - Compare up to 4 plans side-by-side
- 💰 **Quote Generation** - Get personalized premium quotes based on your inputs
- 👨‍💼 **Admin Dashboard** - Manage plans, view analytics, and handle user queries
- 📧 **Email Notifications** - Automated notifications for quotes and payments
- 🎨 **Premium UI** - Beautiful, minimalistic design with royal purple theme

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database & Auth**: Supabase
- **Styling**: Tailwind CSS
- **UI Components**: ShadCN/UI + Radix UI
- **Icons**: Lucide React
- **Language**: TypeScript

## Prerequisites

- Node.js 18+ and npm/yarn
- A Supabase account (free tier works)

## Getting Started

### 1. Clone and Install

\`\`\`bash
git clone <your-repo-url>
cd InsuranceScraper
npm install
\`\`\`

### 2. Setup Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings > API
3. Copy your project URL and anon key

### 3. Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
\`\`\`

### 4. Database Setup

Run the SQL schema in your Supabase SQL Editor:

1. **Run Schema** (`supabase/schema.sql`):
   - Creates tables for insurance types, plans, quotes, payments, and KYC
   - Configures Row Level Security (RLS) policies

2. **Run Seed Data** (`supabase/seed.sql`):
   - Populates database with sample insurance plans

3. **Create Admin User** (`supabase/upgrade-to-admin.sql`):
   - First, create a user account through the signup page
   - Then run the upgrade script in Supabase SQL Editor
   - Replace `'your-email@example.com'` with your email
   - This gives you access to the Admin Dashboard at `/admin/dashboard`

4. **Admin Functions** (`supabase/admin-functions.sql`):
   - Run this to enable user information display in admin panel
   - Allows admins to see user details when reviewing quotes

### 5. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

\`\`\`
├── app/                    # Next.js 14 App Router
│   ├── (auth)/            # Authentication routes
│   ├── admin/             # Admin dashboard
│   ├── plans/             # Insurance plans listing
│   ├── compare/           # Plan comparison
│   └── dashboard/         # User dashboard
├── components/            # React components
│   ├── ui/               # ShadCN UI components
│   └── ...               # Custom components
├── lib/                   # Utilities and configurations
│   ├── supabase.ts       # Supabase client
│   └── utils.ts          # Helper functions
├── types/                 # TypeScript type definitions
├── hooks/                 # Custom React hooks
└── supabase/             # Supabase related files
    ├── schema.sql        # Database schema
    └── seed.sql          # Sample data
\`\`\`

## Admin Access

### Creating an Admin User

1. **Sign up** for a regular user account at `/signup`
2. Go to your **Supabase Dashboard** → SQL Editor
3. Run the upgrade script from `supabase/upgrade-to-admin.sql`:
   ```sql
   UPDATE auth.users
   SET raw_user_meta_data = 
     jsonb_set(
       COALESCE(raw_user_meta_data, '{}'::jsonb),
       '{role}',
       '"admin"'
     )
   WHERE email = 'your-email@example.com';
   ```
4. **Log out and log back in** for changes to take effect
5. Access the Admin Dashboard at `/admin/dashboard`

### Admin Features

- **View Analytics**: See total quotes, approvals, revenue, and active plans
- **Manage Quotes**: Approve or reject customer quote requests with full visibility
  - View user details (name, email, user ID)
  - See all customer input data (age, coverage, health conditions, etc.)
  - Review plan details and calculated premiums
  - Quick approve/reject actions from table or detailed modal
- **Manage Plans**: Add, edit, or remove insurance plans
- **User Information**: See complete user information for better decision-making

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Features Roadmap

- [x] Project setup with Next.js 14
- [x] Authentication system
- [x] Insurance plans listing and filtering
- [x] Plan comparison (up to 4 plans)
- [x] Quote generation with premium calculation
- [x] Admin dashboard with analytics
- [x] Email notifications
- [ ] Payment integration (Razorpay)
- [ ] KYC document upload and verification
- [ ] Advanced analytics
- [ ] Mobile app (React Native)

## Deployment

### Quick Deployment

See [QUICK_DEPLOY.md](./QUICK_DEPLOY.md) for a quick reference guide.

### Detailed Deployment Guide

See [GITHUB_AND_VERCEL_DEPLOYMENT.md](./GITHUB_AND_VERCEL_DEPLOYMENT.md) for step-by-step instructions.

### Summary

1. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Import from GitHub at [vercel.com](https://vercel.com)
   - Add environment variables (Supabase URL and Anon Key)
   - Deploy!

3. **Configure Supabase**:
   - Add Vercel URL to Supabase redirect URLs
   - Create admin user on production

✅ **Automatic deployments**: Every push to GitHub auto-deploys to Vercel!

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues and questions, please open an issue on GitHub.

# insurance-aggregator-mvp
