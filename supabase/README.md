# Supabase Setup Instructions

This directory contains SQL scripts to set up your Supabase database for the Insurance Aggregator MVP.

## Setup Steps

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in your project details:
   - Name: `insurance-aggregator` (or your preferred name)
   - Database Password: (Create a strong password)
   - Region: (Choose closest to your users)
5. Wait for project to be created (~2 minutes)

### 2. Get Your API Credentials

1. Go to Project Settings > API
2. Copy these values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Add them to your `.env.local` file in the project root

### 3. Run Database Schema

1. Go to SQL Editor in your Supabase dashboard
2. Click "New Query"
3. Copy and paste the contents of `schema.sql`
4. Click "Run" or press `Ctrl/Cmd + Enter`
5. You should see: "Success. No rows returned"

This creates:
- 5 tables: `insurance_types`, `insurance_plans`, `quotes`, `payments`, `kyc_records`
- Row Level Security (RLS) policies for data protection
- Indexes for better query performance

### 4. Seed Sample Data

1. Create another new query
2. Copy and paste the contents of `seed.sql`
3. Click "Run"
4. You should see: "Database seeded successfully! Insurance types and plans created."

This populates:
- 4 insurance types (Health, Motor, Life, Travel)
- 20 sample insurance plans (5 per category)

### 5. Create an Admin User (Optional)

To create an admin user:

1. Sign up for an account through your application
2. Go to Authentication > Users in Supabase dashboard
3. Find your user and click the edit icon
4. In "User Metadata" section, add:
```json
{
  "role": "admin",
  "full_name": "Admin User"
}
```
5. Click "Save"

Now this user will have access to the admin dashboard.

## Database Structure

### Tables

- **insurance_types**: Categories of insurance (Health, Motor, Life, Travel)
- **insurance_plans**: Individual plans from different providers
- **quotes**: User quote requests with calculated premiums
- **payments**: Payment transactions (for future integration)
- **kyc_records**: KYC document uploads (for future integration)

### Security

All tables have Row Level Security (RLS) enabled:
- Insurance types and plans: Public read access, admin-only write
- Quotes: Users can only see their own quotes
- Payments: Users can only see their own payments
- KYC Records: Users can only see their own records
- Admins can see all records across all tables

## Troubleshooting

### Error: "relation already exists"
- Tables already exist. You can either:
  - Drop existing tables: `DROP TABLE IF EXISTS table_name CASCADE;`
  - Skip schema.sql and just run seed.sql

### Error: "permission denied for schema public"
- Make sure you're running the queries in the SQL Editor
- Check that your database user has proper permissions

### No data showing in app
- Verify seed.sql ran successfully
- Check browser console for errors
- Verify `.env.local` has correct credentials

### RLS Policy Issues
- If you can't access data, temporarily disable RLS for testing:
  ```sql
  ALTER TABLE table_name DISABLE ROW LEVEL SECURITY;
  ```
- Don't forget to re-enable it for production!

## Modifying the Schema

If you need to add or modify tables:

1. Make changes in `schema.sql`
2. Document changes here
3. Test in a development Supabase project first
4. Apply to production when ready

## Support

For Supabase-specific issues, check:
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord](https://discord.supabase.com)

