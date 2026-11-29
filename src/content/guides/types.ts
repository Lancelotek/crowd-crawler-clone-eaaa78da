/** A guide page: pure data shared by the React page, the no-JS body and the route registry. */
export type GuideSection = {
  id: string;
  h2: string;
  paras?: string[];
  bullets?: string[];
  /** Paragraphs rendered after the bullet list. */
  after?: string[];
};

export type Guide = {
  /** Path without language prefix, e.g. "/guides/validate-demand-with-pre-payments". */
  slug: string;
  lang: "en" | "pl";
  /** Meta title (≤60 chars) and description (≤158 chars). */
  title: string;
  description: string;
  breadcrumbName: string;
  publishedAt: string;
  author: string;
  eyebrow: string;
  h1Lead: string;
  h1Accent: string;
  /** Direct answer shown first: the passage search engines and AI assistants quote. */
  answer: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
  cta: { title: string; body: string; button: string; source: string };
};
