# Admin Setup Guide

This guide will help you set up admin access to manage quotes and insurance plans.

## Quick Steps

### Step 1: Create a User Account
1. Navigate to `http://localhost:3000/signup` in your browser
2. Fill in your details and create an account
3. Note the email address you used

### Step 2: Upgrade to Admin
1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Click on **SQL Editor** in the left sidebar
4. Click **New Query**
5. Copy and paste this SQL (replace the email):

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

6. Click **Run** (or press Cmd+Enter / Ctrl+Enter)

### Step 3: Verify the Update
Run this query to confirm the role was updated:

```sql
SELECT 
  email,
  raw_user_meta_data->>'role' as role,
  raw_user_meta_data->>'full_name' as full_name
FROM auth.users
WHERE email = 'your-email@example.com';
```

You should see `role` = `admin`

### Step 4: Access Admin Dashboard
1. **Log out** from your application (if logged in)
2. **Log back in** with your credentials
3. Navigate to `http://localhost:3000/admin/dashboard`
4. You should now see the Admin Dashboard! 🎉

## What You Can Do as Admin

### Manage Quotes
- View all quote requests from users
- Approve or reject quotes
- See quote details and calculated premiums
- Track pending vs approved quotes

### Manage Insurance Plans
- Add new insurance plans
- Edit existing plans
- Delete plans
- Set coverage amounts and premiums

### View Analytics
- Total quotes count
- Pending quotes
- Approved quotes
- Total payments/revenue
- Active insurance plans

## Troubleshooting

### "Access Denied" or redirected to dashboard
- Make sure you ran the SQL script correctly
- Verify the email matches exactly (case-sensitive)
- Log out completely and log back in
- Clear your browser cache and cookies

### Can't see Admin Dashboard link
- The Admin Dashboard link only appears in the navigation if you're logged in as admin
- Direct URL: `http://localhost:3000/admin/dashboard`

### Role not updating
- Check if the SQL query executed successfully
- Verify you're connected to the correct Supabase project
- Make sure you have permissions to modify auth.users table

### Need to list all users first?
Run this to see all users in your system:

```sql
SELECT 
  id,
  email,
  raw_user_meta_data->>'role' as role,
  raw_user_meta_data->>'full_name' as full_name,
  created_at
FROM auth.users
ORDER BY created_at DESC;
```

## Security Notes

- Only grant admin access to trusted users
- Admin users can approve/reject quotes and manage all plans
- Consider using environment variables for admin emails in production
- Regularly audit admin users

## Removing Admin Access

To downgrade an admin back to a regular user:

```sql
UPDATE auth.users
SET raw_user_meta_data = 
  jsonb_set(
    COALESCE(raw_user_meta_data, '{}'::jsonb),
    '{role}',
    '"user"'
  )
WHERE email = 'admin-email@example.com';
```

## Need Help?

If you encounter any issues:
1. Check the Supabase logs in your dashboard
2. Check browser console for errors (F12)
3. Verify your database schema is set up correctly
4. Ensure RLS policies are enabled

---

**Happy Managing!** 🚀

