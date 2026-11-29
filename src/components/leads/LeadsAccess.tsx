import { useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, LogIn, LogOut } from "lucide-react";
import SEOHead from "@/components/SEOHead";

export default function LeadsAccess({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<"loading" | "signed-out" | "denied" | "owner">("loading");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    let revision = 0;
    async function checkAccess() {
      const current = ++revision;
      const { data, error } = await supabase.auth.getSession();
      if (!active || current !== revision) return;
      if (error || !data.session) {
        setStatus("signed-out");
        return;
      }
      // A browser session alone never grants contact access.
      const result = await supabase.rpc("is_leads_owner");
      if (active && current === revision) setStatus(!result.error && result.data === true ? "owner" : "denied");
    }
    void checkAccess();
    const { data: listener } = supabase.auth.onAuthStateChange(() => {
      ++revision;
      setStatus("loading");
      // Run outside the auth callback to avoid holding the auth lock.
      window.setTimeout(() => { if (active) void checkAccess(); }, 0);
    });
    return () => { active = false; listener.subscription.unsubscribe(); };
  }, []);

  async function sendLink(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setMessage("");
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { shouldCreateUser: true, emailRedirectTo: `${window.location.origin}/leads` },
      });
      setMessage(error ? "Nie udało się wysłać linku. Spróbuj ponownie później." : "Sprawdź skrzynkę i potwierdź adres, klikając link logowania.");
    } catch {
      setMessage("Nie udało się wysłać linku. Spróbuj ponownie później.");
    } finally {
      setSending(false);
    }
  }

  if (status === "owner") return <>{children}</>;

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 py-12">
      <SEOHead title="Kontakty - JAY-23" description="Prywatny panel kontaktów JAY-23." noIndex />
      <section className="w-full max-w-sm space-y-6">
        <h1 className="font-heading text-3xl font-bold">Kontakty JAY-23</h1>
        {status === "loading" ? <p role="status" className="flex items-center gap-2"><Loader2 className="size-4 animate-spin" /> Sprawdzam dostęp...</p> : status === "denied" ? <>
          <p role="alert">To konto nie ma dostępu do zapisanych kontaktów.</p>
          <Button variant="outline" onClick={() => void supabase.auth.signOut()}><LogOut className="mr-2 size-4" /> Wyloguj się</Button>
        </> : <form onSubmit={sendLink} className="space-y-4">
          <p className="text-muted-foreground">Zaloguj się na konto właściciela.</p>
          <div className="space-y-2">
            <label htmlFor="leads-email" className="text-sm font-medium">Adres e-mail</label>
            <Input id="leads-email" type="email" autoComplete="email" placeholder="twoj@email.pl" required value={email} onChange={event => setEmail(event.target.value)} disabled={sending} />
          </div>
          <Button type="submit" disabled={sending} className="w-full">
            {sending ? <Loader2 className="mr-2 size-4 animate-spin" /> : <LogIn className="mr-2 size-4" />}
            {sending ? "Wysyłam..." : "Wyślij link logowania"}
          </Button>
          {message && <p role="status" className="text-sm">{message}</p>}
        </form>}
      </section>
    </main>
  );
}