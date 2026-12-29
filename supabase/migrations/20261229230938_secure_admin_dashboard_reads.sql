CREATE OR REPLACE FUNCTION private.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM private.admin_users a WHERE a.user_id = auth.uid()
  );
$function$;

REVOKE ALL ON FUNCTION private.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.is_admin() TO authenticated;

DROP POLICY IF EXISTS "admin reads all profiles" ON public.profiles;
CREATE POLICY "admin reads all profiles" ON public.profiles
  FOR SELECT TO authenticated USING (private.is_admin());

DROP POLICY IF EXISTS "admin reads all messages" ON public.messages;
CREATE POLICY "admin reads all messages" ON public.messages
  FOR SELECT TO authenticated USING (private.is_admin());

DROP POLICY IF EXISTS "admin reads all premium orders" ON public.premium_orders;
CREATE POLICY "admin reads all premium orders" ON public.premium_orders
  FOR SELECT TO authenticated USING (private.is_admin());

CREATE OR REPLACE FUNCTION public.admin_dashboard_stats()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path TO 'pg_catalog', 'public', 'private'
AS $function$
BEGIN
  IF auth.uid() IS NULL OR NOT private.is_admin() THEN
    RAISE EXCEPTION 'admin_only' USING errcode = '42501';
  END IF;

  RETURN jsonb_build_object(
    'registered_users', (SELECT count(*) FROM public.profiles),
    'confirmed_revenue_cup', (SELECT coalesce(sum(amount_cup),0) FROM public.premium_orders WHERE status = 'confirmed'),
    'pending_orders', (SELECT count(*) FROM public.premium_orders WHERE status = 'pending'),
    'pending_amount_cup', (SELECT coalesce(sum(amount_cup),0) FROM public.premium_orders WHERE status = 'pending'),
    'confirmed_orders', (SELECT count(*) FROM public.premium_orders WHERE status = 'confirmed'),
    'total_messages', (SELECT count(*) FROM public.messages)
  );
END;
$function$;

REVOKE ALL ON FUNCTION public.admin_dashboard_stats() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_dashboard_stats() TO authenticated;
