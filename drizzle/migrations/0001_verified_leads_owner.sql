CREATE TYPE public.app_role AS ENUM ('leads_owner');
CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
CREATE FUNCTION public.is_leads_owner() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles r JOIN auth.users u ON u.id = r.user_id
    WHERE r.user_id = (SELECT auth.uid()) AND r.role = 'leads_owner'
      AND lower(u.email) = 'marek@jay23.com' AND u.email_confirmed_at IS NOT NULL
  );
$$;
REVOKE ALL ON FUNCTION public.is_leads_owner() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_leads_owner() TO authenticated;
CREATE FUNCTION public.assign_verified_leads_owner() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF lower(NEW.email) = 'marek@jay23.com' AND NEW.email_confirmed_at IS NOT NULL THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'leads_owner') ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.assign_verified_leads_owner() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER assign_verified_leads_owner AFTER INSERT OR UPDATE OF email, email_confirmed_at ON auth.users FOR EACH ROW EXECUTE FUNCTION public.assign_verified_leads_owner();
INSERT INTO public.user_roles (user_id, role) SELECT id, 'leads_owner' FROM auth.users WHERE lower(email) = 'marek@jay23.com' AND email_confirmed_at IS NOT NULL ON CONFLICT (user_id, role) DO NOTHING;
REVOKE ALL ON public.saved_leads FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.saved_leads TO authenticated;
GRANT ALL ON public.saved_leads TO service_role;
ALTER TABLE public.saved_leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Verified owner manages saved contacts" ON public.saved_leads FOR ALL TO authenticated USING ((SELECT public.is_leads_owner())) WITH CHECK ((SELECT public.is_leads_owner()));