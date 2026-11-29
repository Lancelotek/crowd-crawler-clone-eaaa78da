import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import LeadsAccess from "@/components/leads/LeadsAccess";

const auth = vi.hoisted(() => ({ getSession: vi.fn(), rpc: vi.fn(), unsubscribe: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {
  auth: { getSession: auth.getSession, onAuthStateChange: () => ({ data: { subscription: { unsubscribe: auth.unsubscribe } } }) },
  rpc: auth.rpc,
} }));
vi.mock("@/components/SEOHead", () => ({ default: () => null }));

beforeEach(() => {
  vi.clearAllMocks();
  auth.getSession.mockResolvedValue({ data: { session: { user: { email: "marek@jay23.com" } } }, error: null });
});
afterEach(cleanup);

describe("owner-only dashboard", () => {
  it("mounts contacts only after the server verifies owner access", async () => {
    auth.rpc.mockResolvedValue({ data: true, error: null });
    render(<LeadsAccess><div data-testid="contacts" /></LeadsAccess>);
    expect(screen.queryByTestId("contacts")).toBeNull();
    await waitFor(() => expect(screen.getByTestId("contacts")).toBeInTheDocument());
    expect(auth.rpc).toHaveBeenCalledWith("is_leads_owner");
  });

  it("does not trust a session claiming the owner's email", async () => {
    auth.rpc.mockResolvedValue({ data: false, error: null });
    render(<LeadsAccess><div data-testid="contacts" /></LeadsAccess>);
    await screen.findByRole("alert");
    expect(screen.queryByTestId("contacts")).toBeNull();
  });

  it("fails closed when the owner check fails", async () => {
    auth.rpc.mockResolvedValue({ data: true, error: { message: "permission denied" } });
    render(<LeadsAccess><div data-testid="contacts" /></LeadsAccess>);
    await screen.findByRole("alert");
    expect(screen.queryByTestId("contacts")).toBeNull();
  });

  it("never mounts contacts for signed-out visitors", async () => {
    auth.getSession.mockResolvedValue({ data: { session: null }, error: null });
    render(<LeadsAccess><div data-testid="contacts" /></LeadsAccess>);
    await screen.findByRole("textbox");
    expect(screen.queryByTestId("contacts")).toBeNull();
    expect(auth.rpc).not.toHaveBeenCalled();
  });
});