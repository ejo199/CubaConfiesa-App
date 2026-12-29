REVOKE INSERT, UPDATE ON public.profiles FROM authenticated;
GRANT INSERT (id, username, phone_e164, avatar_url) ON public.profiles TO authenticated;
GRANT UPDATE (username, phone_e164, avatar_url, updated_at) ON public.profiles TO authenticated;

REVOKE UPDATE ON public.messages FROM authenticated;
GRANT UPDATE (status) ON public.messages TO authenticated;

GRANT INSERT (reporter_id, message_id, reason, details) ON public.reports TO authenticated;
