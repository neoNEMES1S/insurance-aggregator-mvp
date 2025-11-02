-- Script to upgrade an existing user to admin
-- Run this in your Supabase SQL Editor

-- Method 1: Upgrade user by email
-- Replace 'your-email@example.com' with the actual user's email
UPDATE auth.users
SET raw_user_meta_data = 
  jsonb_set(
    COALESCE(raw_user_meta_data, '{}'::jsonb),
    '{role}',
    '"admin"'
  )
WHERE email = 'your-email@example.com';

-- Verify the update
SELECT 
  id,
  email,
  raw_user_meta_data->>'role' as role,
  raw_user_meta_data->>'full_name' as full_name,
  created_at
FROM auth.users
WHERE email = 'your-email@example.com';

-- ============================================
-- Alternative Method 2: Upgrade user by ID
-- ============================================
-- If you know the user ID, use this instead:
-- 
-- UPDATE auth.users
-- SET raw_user_meta_data = 
--   jsonb_set(
--     COALESCE(raw_user_meta_data, '{}'::jsonb),
--     '{role}',
--     '"admin"'
--   )
-- WHERE id = 'user-uuid-here';

-- ============================================
-- Method 3: List all users to find the right one
-- ============================================
-- Run this first if you're not sure which email to use:
-- 
-- SELECT 
--   id,
--   email,
--   raw_user_meta_data->>'role' as role,
--   raw_user_meta_data->>'full_name' as full_name,
--   created_at
-- FROM auth.users
-- ORDER BY created_at DESC;

-- ============================================
-- Method 4: Downgrade admin back to regular user
-- ============================================
-- If you need to remove admin access:
-- 
-- UPDATE auth.users
-- SET raw_user_meta_data = 
--   jsonb_set(
--     COALESCE(raw_user_meta_data, '{}'::jsonb),
--     '{role}',
--     '"user"'
--   )
-- WHERE email = 'your-email@example.com';

