/** Guide registry. Pure data: imported by the app, the route registry and the prerenderer. */
import type { Guide } from "./types";
import { guide as validateDemand } from "./validate-demand-with-pre-payments";

export type { Guide } from "./types";

export const GUIDES: Guide[] = [validateDemand];

export const getGuide = (lang: string, slug: string): Guide | undefined =>
  GUIDES.find((g) => g.lang === lang && g.slug === slug);

export const GUIDES_INDEX = {
  en: {
    title: "Pre-Launch Guides: Validate Demand Before You Build",
    description:
      "Practical guides for companies testing a new product or service: pre-payments, launch plans and building a paying audience before production.",
    eyebrow: "Guides",
    h1Lead: "Guides for ",
    h1Accent: "launching with proof",
    intro:
      "How we test demand for new products and services before our clients fund development or a production run.",
    /** Contextual link to the demand-validation guide, shown on the homepage and under every EN article. */
    teaser: {
      href: "/en/guides/validate-demand-with-pre-payments",
      lead: "Testing a new product?",
      label: "How to validate demand with $4 pre-payments",
    },
  },
} as const;
