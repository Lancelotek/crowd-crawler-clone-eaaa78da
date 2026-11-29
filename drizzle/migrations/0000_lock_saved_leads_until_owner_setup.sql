DROP POLICY IF EXISTS "Allow all access to saved_leads" ON public.saved_leads;
REVOKE ALL ON TABLE public.saved_leads FROM anon, authenticated;
GRANT ALL ON TABLE public.saved_leads TO service_role;
ALTER TABLE public.saved_leads ENABLE ROW LEVEL SECURITY;