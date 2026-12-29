DROP POLICY IF EXISTS "profile owner reads own profile" ON public.profiles;
DROP POLICY IF EXISTS "admin reads all profiles" ON public.profiles;
CREATE POLICY "profiles owner or admin reads" ON public.profiles
  FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = id OR private.is_admin());

DROP POLICY IF EXISTS "recipient reads own messages" ON public.messages;
DROP POLICY IF EXISTS "admin reads all messages" ON public.messages;
CREATE POLICY "messages recipient or admin reads" ON public.messages
  FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = recipient_id OR private.is_admin());

DROP POLICY IF EXISTS "user reads own premium orders" ON public.premium_orders;
DROP POLICY IF EXISTS "admin reads all premium orders" ON public.premium_orders;
CREATE POLICY "premium orders owner or admin reads" ON public.premium_orders
  FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = user_id OR private.is_admin());
