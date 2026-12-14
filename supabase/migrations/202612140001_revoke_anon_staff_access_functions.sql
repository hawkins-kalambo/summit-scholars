-- Supabase grants EXECUTE to anon directly by default, so "revoke ... from public"
-- in 202609160001_staff_access.sql did not remove it. Staff access requests and
-- decisions require a signed-in user.
revoke execute on function public.request_staff_access(text,public.portal_role,text,text), public.decide_staff_access(uuid,boolean,text) from anon;
