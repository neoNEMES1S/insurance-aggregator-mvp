-- Admin Functions for fetching user information
-- Run this in your Supabase SQL Editor

-- Function to get user information (admin only)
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
  -- Check if the current user is an admin
  IF NOT EXISTS (
    SELECT 1 FROM auth.users
    WHERE auth.users.id = auth.uid()
    AND auth.users.raw_user_meta_data->>'role' = 'admin'
  ) THEN
    RAISE EXCEPTION 'Access denied. Admin privileges required.';
  END IF;

  -- Return user information
  RETURN QUERY
  SELECT 
    auth.users.id,
    auth.users.email,
    auth.users.raw_user_meta_data
  FROM auth.users
  WHERE auth.users.id = ANY(user_ids);
END;
$$;

-- Grant execute permission to authenticated users (function will check admin internally)
GRANT EXECUTE ON FUNCTION get_users_info(UUID[]) TO authenticated;

-- Success message
SELECT 'Admin functions created successfully!' as message;

