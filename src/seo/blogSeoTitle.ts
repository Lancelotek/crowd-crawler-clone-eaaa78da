/**
 * Blog SEO titles. Shared by BlogPost (runtime) and the build-time prerenderer
 * so the two can never disagree. Keep dependency-free (Node imports this).
 */
const SEO_TITLE_OVERRIDES: Record<string, string> = {
  "go-to-market-strategy-template-saas": "Go-to-Market Strategy Template for SaaS Founders (2026)",
  // GSC: "product launch framework", "launch framework", "launcher product framework" at pos 10-18.
  "product-launch-strategy-90-day-framework": "Product Launch Framework: The 90-Day Strategy (2026)",
  // GSC: "launch framework for hardware startups" at pos 18.
  "hardware-startup-marketing-strategy-pre-launch": "Hardware Startup Launch Framework: Pre-Launch Marketing",
};

export function buildSeoTitle(title: string, slug?: string): string {
  const override = slug ? SEO_TITLE_OVERRIDES[slug] : undefined;
  if (override) return override;
  const suffix = " | JAY-23";
  const max = 60;
  if (title.length + suffix.length <= max) return `${title}${suffix}`;
  if (title.length <= max) return title;
  const cut = title.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 30 ? cut.slice(0, lastSpace) : cut).replace(/[\s—–\-–(,:;]+$/, "");
}
