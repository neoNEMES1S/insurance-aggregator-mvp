# Admin Quotes Management - New Features

## Overview
The admin panel now includes comprehensive user details and quote information to help you make better decisions when approving or rejecting insurance quotes.

## What's New? ✨

### 1. User Information in Quotes Table
The quotes table now displays:
- **User Name**: Full name of the customer
- **User Email**: Contact email address

### 2. "View Details" Button (👁️ Eye Icon)
Click the eye icon to open a detailed modal showing:

#### User Information Section (Blue)
- Full Name
- Email Address
- User ID
- Quote Submission Date & Time

#### Insurance Plan Details Section (Purple)
- Provider Name
- Insurance Type
- Base Premium
- Calculated Premium (highlighted)

#### Customer Details & Requirements Section (Gray)
Shows all input data submitted by the customer:
- Age
- Coverage Amount
- Policy Tenure (for Life insurance)
- Vehicle Age (for Motor insurance)
- Trip Duration (for Travel insurance)
- Occupation (for Life insurance)
- Pre-existing Conditions (Yes/No with color coding)
- Smoker Status (Yes/No with color coding)

#### Actions
- Current Status badge
- **Approve Quote** button (green)
- **Reject Quote** button (red)

## Setup Instructions

### Step 1: Run the Admin Functions SQL

Go to your **Supabase Dashboard** → **SQL Editor** and run:

```sql
-- File: supabase/admin-functions.sql

CREATE OR REPLACE FUNCTION get_users_info(user_ids UUID[])
RETURNS TABLE (
  id UUID,
  email TEXT,
  raw_user_meta_data JSONB
) 
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM auth.users
    WHERE auth.users.id = auth.uid()
    AND auth.users.raw_user_meta_data->>'role' = 'admin'
  ) THEN
    RAISE EXCEPTION 'Access denied. Admin privileges required.';
  END IF;

  RETURN QUERY
  SELECT 
    auth.users.id,
    auth.users.email,
    auth.users.raw_user_meta_data
  FROM auth.users
  WHERE auth.users.id = ANY(user_ids);
END;
$$;

GRANT EXECUTE ON FUNCTION get_users_info(UUID[]) TO authenticated;
```

### Step 2: Test the Feature

1. **Log in** to your admin account
2. Go to `/admin/dashboard`
3. Click on **"Quotes Management"** tab
4. You should now see:
   - User names and emails in the table
   - Eye icon (👁️) button for each quote
5. Click the **eye icon** to view complete details
6. Review all information and click **Approve** or **Reject**

## Features Breakdown

### Table View
```
┌────┬────────────────────┬──────────┬──────┬─────────┬────────┬──────┬──────────┐
│ ID │ User               │ Plan     │ Type │ Premium │ Status │ Date │ Actions  │
├────┼────────────────────┼──────────┼──────┼─────────┼────────┼──────┼──────────┤
│ 1  │ John Doe           │ HDFC     │ Life │ ₹24,000 │ ●      │ Nov 2│ 👁️ ✓ ✗  │
│    │ john@example.com   │          │      │         │        │      │          │
└────┴────────────────────┴──────────┴──────┴─────────┴────────┴──────┴──────────┘
```

### Modal View Sections
```
┌─────────────────────────────────────────────┐
│  Quote Details #1                           │
│  Review complete information...             │
├─────────────────────────────────────────────┤
│                                             │
│  👤 USER INFORMATION                        │
│  ┌──────────────┬──────────────────────┐   │
│  │ Full Name    │ Email                │   │
│  │ User ID      │ Quote Date           │   │
│  └──────────────┴──────────────────────┘   │
│                                             │
│  📋 INSURANCE PLAN DETAILS                  │
│  ┌──────────────┬──────────────────────┐   │
│  │ Provider     │ Type                 │   │
│  │ Base Premium │ Calculated Premium   │   │
│  └──────────────┴──────────────────────┘   │
│                                             │
│  📝 CUSTOMER DETAILS & REQUIREMENTS         │
│  ┌──────────────┬──────────────────────┐   │
│  │ Age          │ Coverage Amount      │   │
│  │ Tenure       │ Occupation           │   │
│  │ Smoker       │ Pre-existing         │   │
│  └──────────────┴──────────────────────┘   │
│                                             │
│  Status: ● Requested                        │
│  [Reject Quote] [Approve Quote]             │
└─────────────────────────────────────────────┘
```

## Benefits

✅ **Better Decision Making**: See all customer information before approval
✅ **Risk Assessment**: Review health conditions, smoking status, age
✅ **Quick Actions**: Approve/reject from table or detailed view
✅ **Complete Visibility**: No need to contact users for missing info
✅ **Audit Trail**: See submission dates and user IDs

## Fallback System

The system has a built-in fallback:
1. **Primary**: Fetches user info from auth.users via RPC function
2. **Fallback**: Uses user info stored in quote input_data
3. **Last Resort**: Shows "Unknown" for missing data

This ensures you always see some user information even if the RPC function isn't set up yet.

## Security

- Only **admin users** can access the `get_users_info()` function
- Function uses `SECURITY DEFINER` to safely query auth.users
- RLS policies ensure data protection
- User IDs are displayed for audit purposes

## Future Enhancements

Potential additions:
- Export quotes to CSV
- Bulk approve/reject
- Email notifications to users
- Comments/notes on quotes
- Quote history and revisions
- User verification status
- KYC document links

---

**Need Help?**
If you encounter any issues, check:
1. Admin functions SQL is executed
2. You're logged in as admin
3. Quotes exist in the database
4. Browser console for errors

