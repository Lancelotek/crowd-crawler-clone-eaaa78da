import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("saved contact access while owner setup is pending", () => {
  it("denies anonymous reads through the real data endpoint", async () => {
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/saved_leads?select=id&limit=0`,
      { headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY } },
    );
    expect([401, 403]).toContain(response.status);
    const body = await response.json();
    expect(body.code).toBe("42501");
  }, 15000);

  it("revokes all visitor permissions and removes the unrestricted policy", () => {
    const sql = readFileSync("drizzle/migrations/0000_lock_saved_leads_until_owner_setup.sql", "utf8");
    expect(sql).toContain('DROP POLICY IF EXISTS "Allow all access to saved_leads" ON public.saved_leads;');
    expect(sql).toContain("REVOKE ALL ON TABLE public.saved_leads FROM anon, authenticated;");
    expect(sql).toContain("ALTER TABLE public.saved_leads ENABLE ROW LEVEL SECURITY;");
  });
});