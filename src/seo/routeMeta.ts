/**
 * SINGLE SOURCE OF TRUTH for per-route head metadata.
 *
 * Both consumers read from here, so the prerendered head and the hydrated head
 * can never drift:
 *   - runtime: page components pass these values into <SEOHead />
 *   - build time: src/seo/prerenderRoutes.ts derives PRERENDER_ROUTES from it
 *     and the vite plugin writes dist/<path>/index.html
 *
 * Keep this file dependency-free (pure data only) — it is imported from the app,
 * from vite.config.ts (Node) and from the sitemap generator.
 */
import { translations } from "../i18n/translations";
import { liveEn, livePl } from "../content/liveCopy";
import { LANDING_FAQS } from "./landingFaqs";
import { playbookCopy } from "../content/mvaPlaybook";
import { faq as wirtualnaFaq } from "../content/wirtualnaRecepcjaPLCopy";
import { LEGACY_SLUGS } from "./legacySlugs";
import { GUIDES, GUIDES_INDEX } from "../content/guides";

export const BASE_URL = "https://jay23.com";
export const DEFAULT_OG = `${BASE_URL}/og-default.jpg`;

export type Lang = "en" | "pl";

export interface RouteMeta {
  /** URL path, no trailing slash. */
  path: string;
  lang: Lang;
  title: string;
  description: string;
  ogImage?: string;
  ogImageAlt?: string;
  type?: "website" | "article";
  /**
   * Absolute EN + PL counterpart URLs. Omit for pages that exist in one
   * language only — then no hreflang is emitted at all.
   */
  alternates?: { en: string; pl: string };
  noIndex?: true;
  /** Absolute canonical URL when it differs from BASE_URL + path (aliases, retired slugs). */
  canonical?: string;
  /** Explicit robots directive (retired slugs use "noindex,follow"). */
  robots?: string;
  /** Non-locale alias or retired slug: prerendered, but never listed in llms.txt / RSS. */
  alias?: true;
  /** Homepages skip the BreadcrumbList. */
  homepage?: true;
  /** Trailing crumb label; falls back to a humanized slug. */
  breadcrumbName?: string;
  /** Present on service landings → Service JSON-LD. */
  serviceType?: string;
  /** Service areaServed override (defaults to Worldwide). */
  areaServed?: string;
  /** First breadcrumb label override (defaults to Home). */
  homeCrumbName?: string;
  /** Present → FAQPage JSON-LD. */
  faqs?: { q: string; a: string }[];
  publishedAt?: string;
  author?: string;
}

const BRAND_SUFFIX = " | MVA Framework by JAY-23";

/** Identical rule used by SEOHead at runtime and by the prerenderer. */
export const withBrandSuffix = (title: string) =>
  title.includes("MVA") || title.includes("JAY-23") || title.length + BRAND_SUFFIX.length > 60
    ? title
    : `${title}${BRAND_SUFFIX}`;

const pair = (en: string, pl: string) => ({ en: `${BASE_URL}${en}`, pl: `${BASE_URL}${pl}` });
const same = (p: string) => pair(`/en${p}`, `/pl${p}`);

const t = translations as Record<string, Record<string, { en: string; pl: string }>>;

export const ROUTE_META: RouteMeta[] = [
  {
    path: "/pl/wirtualna-recepcja",
    lang: "pl",
    title: "Wirtualna Recepcja AI dla gabinetów i firm | JAY-23",
    description: "AI recepcja odbiera każdy telefon, umawia wizyty w FELG Dent i ZnanyLekarz, a call tracking pokazuje, która reklama przyniosła pacjenta. Policz, ile tracisz.",
    ogImage: DEFAULT_OG,
    breadcrumbName: "Wirtualna Recepcja",
    homeCrumbName: "Strona główna",
    serviceType: "Wirtualna recepcja AI i call tracking",
    areaServed: "Polska",
    faqs: wirtualnaFaq.items,
  },
  {
    path: "/en/mva-playbook",
    lang: "en",
    title: "MVA Playbook — Build a Paying Audience for $7 | JAY-23",
    description: "Build your ICP, test ad angles and collect $1-3 pre-payments before launch. Get the $7 MVA Playbook with a 30-day money-back guarantee.",
    breadcrumbName: "MVA Playbook",
    faqs: playbookCopy.faqs,
  },
  {
    path: "/en/mva-playbook/thank-you",
    lang: "en",
    title: "Your MVA Playbook Is on Its Way | JAY-23",
    description: "Your MVA Playbook is on its way. Add a 1-hour strategic audit to build your ICP, ad angles and pre-payment plan with JAY-23.",
    noIndex: true,
    robots: "noindex,follow",
    breadcrumbName: "Thank you",
  },
  // ─── Homepages ────────────────────────────────────────────
  {
    path: "/en",
    lang: "en",
    homepage: true,
    title: "Pre-Launch Agency: Prove Demand Before Production | JAY-23",
    description:
      "For companies testing a new product or service: we collect real pre-payments before you move from prototype to full production. 90-day MVA Framework.",
    alternates: pair("/en", "/pl"),
  },
  {
    path: "/pl",
    lang: "pl",
    homepage: true,
    title: "Agencja prelaunch: sprawdź popyt przed produkcją | JAY-23",
    description:
      "Dla firm, które testują nowy produkt lub usługę: zbieramy przedpłaty od klientów, zanim przejdziesz z prototypu do pełnej produkcji. 90-dniowy MVA Framework.",
    alternates: pair("/en", "/pl"),
  },

  // ─── Core pages (copy lives in the i18n dictionary) ───────
  {
    path: "/en/blog",
    lang: "en",
    title: t.blog.seoTitle.en,
    description: t.blog.seoDesc.en,
    breadcrumbName: "Blog",
    alternates: same("/blog"),
  },
  {
    path: "/pl/blog",
    lang: "pl",
    title: t.blog.seoTitle.pl,
    description: t.blog.seoDesc.pl,
    breadcrumbName: "Blog",
    alternates: same("/blog"),
  },
  {
    path: "/en/process",
    lang: "en",
    title: t.process.seoTitle.en,
    description: t.process.seoDesc.en,
    breadcrumbName: "Process",
    alternates: same("/process"),
  },
  {
    path: "/pl/process",
    lang: "pl",
    title: t.process.seoTitle.pl,
    description: t.process.seoDesc.pl,
    breadcrumbName: "Proces",
    alternates: same("/process"),
  },
  {
    path: "/en/book",
    lang: "en",
    title: "Book a discovery call — 30 minutes, no commitment",
    description:
      "30 minutes, no commitment, no pitch. You tell us what you're building — you leave with a concrete first step.",
    breadcrumbName: "Book a call",
    alternates: same("/book"),
  },
  {
    path: "/pl/book",
    lang: "pl",
    title: "Umów discovery call — 30 minut bez zobowiązań | JAY-23",
    description:
      "30 minut, bez zobowiązań, bez pitchu. Opowiadasz, co budujesz — wychodzisz z konkretnym pomysłem na pierwszy krok.",
    breadcrumbName: "Umów rozmowę",
    alternates: same("/book"),
  },
  {
    path: "/en/faq",
    lang: "en",
    title: "Kickstarter Prelaunch FAQ — Pricing & Process | JAY-23",
    description:
      "Answers about promoting a Kickstarter campaign, MVA Framework pricing, the 90-day process, expected CPL, and working with JAY-23.",
    breadcrumbName: "FAQ",
    alternates: same("/faq"),
  },
  {
    path: "/pl/faq",
    lang: "pl",
    title: "FAQ Kickstarter — Cena, Proces, Wyniki Kampanii | JAY-23",
    description:
      "Odpowiedzi na pytania o promocję Kickstarter w Polsce: ile kosztuje agencja, jak działa framework MVA, ile trwa kampania, jakie wyniki przynosi.",
    breadcrumbName: "FAQ",
    alternates: same("/faq"),
  },
  {
    path: "/en/about",
    lang: "en",
    title: "About JAY-23 — Prelaunch Growth Agency by Marek Cieśla",
    description:
      "JAY-23 is a prelaunch growth agency founded by Marek Cieśla. Kickstarter, TikTok Shop, SaaS and sales-led launches - $1.2M+ raised across 46 client campaigns.",
    breadcrumbName: "About",
    alternates: same("/about"),
  },
  {
    path: "/pl/about",
    lang: "pl",
    title: "O JAY-23 — agencja Kickstarter Marka Cieśli",
    description:
      "JAY-23 to agencja wzrostu prelaunch założona przez Marka Cieślę. Kickstarter, TikTok Shop, SaaS i sales-led launchy - $1,2M+ zebrane przez kampanie klientów.",
    breadcrumbName: "O nas",
    alternates: same("/about"),
  },
  {
    path: "/en/quiz",
    lang: "en",
    title: "MVA Calculator — How Many True Fans You Need Before Launch",
    description:
      "Free Minimum Viable Audience calculator. Answer 6 questions and get the exact number of true fans you need before launching your product.",
    breadcrumbName: "MVA Calculator",
    alternates: same("/quiz"),
  },
  {
    path: "/pl/quiz",
    lang: "pl",
    title: "Kalkulator MVA — ilu fanów potrzebujesz | JAY-23",
    description:
      "Sprawdź w 60 sekund, ilu prawdziwych fanów potrzebujesz, żeby Twoja kampania Kickstarter się udała. Darmowy kalkulator MVA od JAY-23.",
    breadcrumbName: "Kalkulator MVA",
    alternates: same("/quiz"),
  },
  {
    path: "/en/packages",
    lang: "en",
    title: "MVA Pricing — Kickstarter, TikTok Shop, SaaS | JAY-23",
    description:
      "Full MVA: 4 months, 90 days of build + 30 days of launch support. $1,500/month, $6,000 total, VAT for EU clients. Kickstarter, TikTok Shop and SaaS.",
    breadcrumbName: "Packages",
    alternates: same("/packages"),
  },
  {
    path: "/pl/packages",
    lang: "pl",
    title: "Cennik MVA — Kickstarter, TikTok Shop, SaaS | JAY-23",
    description:
      "Full MVA: 4 miesiące: 90 dni budowy + 30 dni wsparcia startu · 6 000 PLN netto/mies. · 24 000 PLN netto łącznie · + VAT.",
    breadcrumbName: "Pakiety",
    alternates: same("/packages"),
  },

  // ─── Service landings ─────────────────────────────────────
  {
    path: "/en/ecommerce-prelaunch-agency",
    lang: "en",
    title: "eCommerce Pre-Launch Agency for DTC and Crowdfunding",
    description:
      "Pre-launch agency for eCommerce and DTC founders. 90-day MVA Framework validates demand and builds 1,000+ buyers. $1.2M+ raised by client campaigns.",
    ogImage: DEFAULT_OG,
    ogImageAlt: "eCommerce Pre-Launch Marketing Agency — JAY-23",
    breadcrumbName: "eCommerce Pre-Launch Agency",
    serviceType: "eCommerce pre-launch marketing agency",
    alternates: pair("/en/ecommerce-prelaunch-agency", "/pl/agencja-prelaunch-ecommerce"),
  },
  {
    path: "/pl/agencja-prelaunch-ecommerce",
    lang: "pl",
    title: "Agencja prelaunch eCommerce — MVA Framework | JAY-23",
    description:
      "Agencja prelaunch dla founderów eCommerce i DTC. 90-dniowy MVA Framework waliduje popyt i buduje 1000+ kupujących przed startem sprzedaży.",
    ogImage: DEFAULT_OG,
    ogImageAlt: "Agencja ecommerce dla założycieli przed startem — JAY-23",
    breadcrumbName: "Agencja prelaunch eCommerce",
    serviceType: "Agencja prelaunch eCommerce",
    alternates: pair("/en/ecommerce-prelaunch-agency", "/pl/agencja-prelaunch-ecommerce"),
  },
  {
    path: "/en/saas-prelaunch-marketing-agency",
    lang: "en",
    title: "SaaS Go-to-Market & Pre-Launch Marketing Agency | JAY-23",
    description:
      "SaaS go-to-market strategy that ships: the 90-day MVA Framework validates demand and lands day-one paying users. $1.2M+ raised across 46 client campaigns.",
    ogImage: DEFAULT_OG,
    ogImageAlt: "SaaS Pre-Launch Marketing Agency — JAY-23",
    breadcrumbName: "SaaS Pre-Launch Agency",
    serviceType: "SaaS pre-launch marketing agency",
    alternates: pair("/en/saas-prelaunch-marketing-agency", "/pl/agencja-prelaunch-saas"),
  },
  {
    path: "/pl/agencja-prelaunch-saas",
    lang: "pl",
    title: "Agencja prelaunch SaaS — marketing przed startem | JAY-23",
    description:
      "Agencja prelaunch dla SaaS: 90-dniowy MVA Framework, walidacja popytu, 1000+ leadów i launch z płacącymi użytkownikami od dnia pierwszego.",
    ogImage: DEFAULT_OG,
    ogImageAlt: "Agencja prelaunch SaaS — JAY-23",
    breadcrumbName: "Agencja prelaunch SaaS",
    serviceType: "Agencja prelaunch SaaS",
    alternates: pair("/en/saas-prelaunch-marketing-agency", "/pl/agencja-prelaunch-saas"),
  },
  {
    path: "/en/kickstarter-agency",
    lang: "en",
    title: "Kickstarter Agency for Day-One Fully Funded Campaigns",
    description:
      "Kickstarter agency that builds 1,000+ true fans before launch. 90-day MVA Framework, fixed fee, no revenue share. $1.2M+ raised across 46 client campaigns.",
    ogImage: DEFAULT_OG,
    breadcrumbName: "Kickstarter Agency",
    serviceType: "Kickstarter marketing agency",
    faqs: LANDING_FAQS["/en/kickstarter-agency"],
  },
  {
    path: "/en/kickstarter-marketing-agency",
    lang: "en",
    title: "Kickstarter Marketing Agency — Fixed Fee, No Revenue Share",
    description:
      "Kickstarter marketing agency: paid ads, pre-launch funnels and email sequences. Fixed monthly fee, no revenue share. $1.2M+ raised across 46 client campaigns.",
    ogImage: DEFAULT_OG,
    breadcrumbName: "Kickstarter Marketing Agency",
    serviceType: "Kickstarter marketing and paid ads agency",
    faqs: LANDING_FAQS["/en/kickstarter-marketing-agency"],
  },
  {
    path: "/en/crowdfunding-agency",
    lang: "en",
    title: "Crowdfunding Agency for Kickstarter, Indiegogo & Gamefound",
    description:
      "Crowdfunding agency for Kickstarter, Indiegogo and Gamefound. 90-day MVA Framework, 1,000+ pre-qualified backers, $1.2M+ raised across 46 client campaigns.",
    ogImage: DEFAULT_OG,
    breadcrumbName: "Crowdfunding Agency",
    serviceType: "Crowdfunding marketing agency",
    faqs: LANDING_FAQS["/en/crowdfunding-agency"],
  },
  {
    path: "/en/product-launch-agency",
    lang: "en",
    title: "Product Launch Agency — Demand Before Launch Day | JAY-23",
    description:
      "Product launch agency that builds demand before launch day. 90-day MVA Framework: 1,000+ pre-qualified buyers and day-one revenue, not day-one silence.",
    ogImage: DEFAULT_OG,
    breadcrumbName: "Product Launch Agency",
    serviceType: "Product launch marketing agency",
    faqs: LANDING_FAQS["/en/product-launch-agency"],
  },
  {
    path: "/en/launchboom-alternative",
    lang: "en",
    title: "LaunchBoom Alternative: Pricing, Reviews & Fixed Fee",
    description:
      "LaunchBoom alternative compared: revenue share vs fixed monthly fee, what LaunchBoom actually costs, and when a founder-led team fits better.",
    ogImage: DEFAULT_OG,
    breadcrumbName: "LaunchBoom Alternative",
    serviceType: "Kickstarter pre-launch agency (LaunchBoom alternative)",
    faqs: LANDING_FAQS["/en/launchboom-alternative"],
  },
  {
    path: "/en/jellop-alternative",
    lang: "en",
    title: "Jellop Alternative: Reviews, Pricing & Full-Funnel Option",
    description:
      "Jellop alternative compared: 25% performance cut vs fixed fee, and why pre-launch beats live-campaign-only ads. $1.2M+ raised across 46 client campaigns.",
    ogImage: DEFAULT_OG,
    breadcrumbName: "Jellop Alternative",
    serviceType: "Kickstarter ad agency (Jellop alternative)",
    faqs: LANDING_FAQS["/en/jellop-alternative"],
  },
  {
    path: "/en/agency-2-0-alternative",
    lang: "en",
    title: "Agency 2.0 Alternative — No 7-Figure Minimum | JAY-23",
    description:
      "Agency 2.0 alternative: JAY-23 runs the 90-day MVA Framework: fixed fee, no minimum raise, founder-led. $1.2M+ raised across 46 client campaigns.",
    ogImage: DEFAULT_OG,
    breadcrumbName: "Agency 2.0 Alternative",
    serviceType: "Crowdfunding agency (Agency 2.0 alternative)",
    faqs: LANDING_FAQS["/en/agency-2-0-alternative"],
  },
  {
    path: "/en/tiktok-shop-agency",
    lang: "en",
    title: "TikTok Shop Agency — Creator Video & Live Selling | JAY-23",
    description:
      "TikTok Shop agency for brands selling through creators, shoppable video and live. Two months free, then performance fee on revenue. No retainer risk.",
    ogImage: DEFAULT_OG,
    breadcrumbName: "TikTok Shop Agency",
    serviceType: "TikTok Shop agency",
    alternates: same("/tiktok-shop-agency"),
  },
  {
    path: "/pl/tiktok-shop-agency",
    lang: "pl",
    title: "Agencja TikTok Shop — video, live i influencerzy | JAY-23",
    description:
      "Agencja TikTok Shop dla marek sprzedających przez twórców, shoppable video i live. Dwa miesiące za darmo, potem prowizja od revenue. Bez retainera.",
    ogImage: DEFAULT_OG,
    breadcrumbName: "Agencja TikTok Shop",
    serviceType: "Agencja TikTok Shop",
    alternates: same("/tiktok-shop-agency"),
  },
  {
    path: "/en/gamefound",
    lang: "en",
    title: "Gamefound Agency — Pre-Launch Campaigns That Fund | JAY-23",
    description:
      "Gamefound agency running full campaigns: 1,000+ Early Birds before launch, launch-day support and Late Pledge. $1.2M+ raised across 46 client campaigns.",
    ogImage: `${BASE_URL}/og/gamefound-pl.jpg`,
    ogImageAlt: "Gamefound agency — JAY-23",
    breadcrumbName: "Gamefound Agency",
    serviceType: "Gamefound campaign agency",
    alternates: same("/gamefound"),
  },
  {
    path: "/pl/gamefound",
    lang: "pl",
    title: "Agencja Gamefound — kampanie na polskiej platformie | JAY-23",
    description:
      "Prowadzimy kampanie Gamefound: lista 1000+ Early Birds przed startem, launch day support i Late Pledge. 46 kampanii, $1,2M+ zebrane przez kampanie klientów.",
    ogImage: `${BASE_URL}/og/gamefound-pl.jpg`,
    ogImageAlt: "Agencja Gamefound — JAY-23",
    breadcrumbName: "Agencja Gamefound",
    serviceType: "Agencja kampanii Gamefound",
    alternates: same("/gamefound"),
  },
  {
    path: "/en/live",
    lang: "en",
    title: liveEn.meta.title,
    description: liveEn.meta.description,
    ogImage: `${BASE_URL}/og/live.jpg`,
    ogImageAlt: liveEn.meta.title,
    breadcrumbName: "Live Selling",
    serviceType: "Live selling agency",
    alternates: same("/live"),
  },
  {
    path: "/pl/live",
    lang: "pl",
    title: livePl.meta.title,
    description: livePl.meta.description,
    ogImage: `${BASE_URL}/og/live.jpg`,
    ogImageAlt: livePl.meta.title,
    breadcrumbName: "Sprzedaż na żywo",
    serviceType: "Agencja sprzedaży na żywo",
    alternates: same("/live"),
  },
  {
    path: "/en/click2pack",
    lang: "en",
    title: "click2pack — creator commerce catalogue & storefronts",
    description:
      "A multi-supplier product catalogue, a network of creators and one system handling orders from streams, videos and creator storefronts. Starting with beauty.",
    ogImage: `${BASE_URL}/og/click2pack.jpg`,
    ogImageAlt: "click2pack — creator commerce",
    breadcrumbName: "click2pack",
    alternates: same("/click2pack"),
  },
  {
    path: "/pl/click2pack",
    lang: "pl",
    title: "click2pack — commerce dla twórców | katalog i sklepy",
    description:
      "Katalog produktów wielu dostawców, sieć twórców i system, który obsługuje zamówienia z transmisji, filmów i sklepów twórców. Beauty na start.",
    ogImage: `${BASE_URL}/og/click2pack.jpg`,
    ogImageAlt: "click2pack — commerce dla twórców",
    breadcrumbName: "click2pack",
    alternates: same("/click2pack"),
  },
  {
    path: "/en/founder-influencer",
    lang: "en",
    title: "HeyGen Alternative for Founders — AI Avatar | JAY-23",
    description:
      "AI avatar (HeyGen, Synthesia, Argil) + 90-day personal branding plan for founders. Zero hours on camera. 1,000 true fans. Free 47-page Playbook.",
    breadcrumbName: "Founder Influencer",
    alternates: same("/founder-influencer"),
  },
  {
    path: "/pl/founder-influencer",
    lang: "pl",
    title: "HeyGen po polsku dla founderów — AI avatar | JAY-23",
    description:
      "AI avatar (HeyGen, Synthesia, Argil) + 90-dniowy plan budowy marki osobistej foundera. Zero godzin przed kamerą. 1000 prawdziwych fanów. Bezpłatny Playbook.",
    breadcrumbName: "Founder Influencer",
    alternates: same("/founder-influencer"),
  },
  {
    path: "/en/prelaunch-marketing-playbook",
    lang: "en",
    type: "article",
    title: "The Complete Pre-Launch Marketing Playbook (2026)",
    description:
      "A 3,500-word operator's playbook for pre-launch marketing. Validate demand, build 1,000+ true fans, ship a launch day that produces real revenue. By JAY-23.",
    ogImage: DEFAULT_OG,
    ogImageAlt: "The Complete Pre-Launch Marketing Playbook — JAY-23",
    breadcrumbName: "Pre-Launch Marketing Playbook",
    publishedAt: "2026-06-24",
    author: "Marek Cieśla",
  },

  // ─── Guides (content in src/content/guides) ───────────────
  {
    path: "/en/guides",
    lang: "en",
    title: GUIDES_INDEX.en.title,
    description: GUIDES_INDEX.en.description,
    ogImage: DEFAULT_OG,
    breadcrumbName: "Guides",
  },
  ...GUIDES.map((g): RouteMeta => ({
    path: `/${g.lang}${g.slug}`,
    lang: g.lang,
    type: "article",
    title: g.title,
    description: g.description,
    ogImage: DEFAULT_OG,
    ogImageAlt: g.title,
    breadcrumbName: g.breadcrumbName,
    publishedAt: g.publishedAt,
    author: g.author,
    faqs: g.faqs,
  })),

  // ─── Legal ────────────────────────────────────────────────
  {
    path: "/en/privacy-policy",
    lang: "en",
    title: "Privacy Policy — Data, Cookies & GDPR Rights | JAY-23",
    description:
      "How JAY23 LLC collects, processes and stores personal data from forms, cookies and email — your GDPR and CCPA rights, retention periods and contact details.",
    breadcrumbName: "Privacy Policy",
    alternates: same("/privacy-policy"),
  },
  {
    path: "/pl/privacy-policy",
    lang: "pl",
    title: "Polityka prywatności — RODO i cookies | JAY-23",
    description:
      "Polityka prywatności JAY23 LLC: jakie dane zbieramy, na jakiej podstawie RODO, jak długo je przechowujemy i jak skorzystać z praw użytkownika.",
    breadcrumbName: "Polityka prywatności",
    alternates: same("/privacy-policy"),
  },
  {
    path: "/en/terms-of-service",
    lang: "en",
    title: "Terms of Service — JAY-23 Website Terms of Use",
    description:
      "Terms of use for the JAY-23 website and JAY23 LLC services: scope of work, payments, liability and intellectual property.",
    breadcrumbName: "Terms of Service",
    alternates: same("/terms-of-service"),
  },
  {
    path: "/pl/terms-of-service",
    lang: "pl",
    title: "Regulamin serwisu JAY-23 | Warunki korzystania",
    description:
      "Regulamin korzystania ze strony JAY-23 i usług JAY23 LLC: zakres usług, płatności, odpowiedzialność i prawa autorskie.",
    breadcrumbName: "Regulamin",
    alternates: same("/terms-of-service"),
  },
  {
    path: "/en/impressum",
    lang: "en",
    title: "Impressum — JAY23 LLC Company Details | JAY-23",
    description:
      "Registered details for JAY23 LLC (Wyoming, USA), operator of the JAY-23 site and the MVA Framework. Address, contact and legal information.",
    breadcrumbName: "Impressum",
    alternates: same("/impressum"),
  },
  {
    path: "/pl/impressum",
    lang: "pl",
    title: "Impressum — dane firmy JAY23 LLC | JAY-23",
    description:
      "Dane rejestrowe JAY23 LLC (Wyoming, USA), operatora strony JAY-23 i frameworku MVA. Adres, kontakt i informacje prawne.",
    breadcrumbName: "Impressum",
    alternates: same("/impressum"),
  },

  // ─── noindex utility pages ────────────────────────────────
  {
    path: "/en/lp",
    lang: "en",
    noIndex: true,
    title: "MVA Framework — Build Your Audience Before Launch",
    description: "90-day program for founders. 46 campaigns, $1.2M+ raised by client campaigns.",
  },
  {
    path: "/pl/lp",
    lang: "pl",
    noIndex: true,
    title: "MVA Framework — Zbuduj publiczność przed startem",
    description: "90-dniowy program dla founderów. 46 kampanii, $1,2M+ zebrane przez kampanie klientów.",
  },
  {
    path: "/en/thank-you",
    lang: "en",
    noIndex: true,
    title: "You're in! — MVA Framework",
    description: "Thank you for signing up. Check your inbox and join our Discord community.",
  },
  {
    path: "/pl/thank-you",
    lang: "pl",
    noIndex: true,
    title: "Dziękujemy! — MVA Framework",
    description: "Dziękujemy za zapisanie się. Sprawdź skrzynkę i dołącz do społeczności na Discord.",
  },
  {
    path: "/en/playbook-thank-you",
    lang: "en",
    noIndex: true,
    title: "Your Pre-Launch Checklist is on the way — JAY-23",
    description:
      "Your download has started. Next: book a free 30-min strategy call and turn the checklist into a real MVA plan.",
  },
  {
    path: "/pl/playbook-thank-you",
    lang: "pl",
    noIndex: true,
    title: "Twoja checklista pre-launch jest w drodze — JAY-23",
    description:
      "Pobieranie się rozpoczęło. Następny krok: umów bezpłatną rozmowę i zamień checklistę w konkretny plan MVA.",
  },
  {
    path: "/en/report",
    lang: "en",
    noIndex: true,
    title: "MVA Report — launch readiness audit | JAY-23",
    description:
      "Free MVA report: we check whether your product has an audience ready to buy on launch day. Result within 48 hours.",
  },
  {
    path: "/pl/report",
    lang: "pl",
    noIndex: true,
    title: "Raport MVA — audyt gotowości do launchu | JAY-23",
    description:
      "Bezpłatny raport MVA: sprawdzamy, czy Twój produkt ma zbudowaną publiczność gotową kupić w dniu startu. Wynik w 48 godzin.",
  },
];

/**
 * Publicly reachable non-locale aliases. Each one is prerendered with its own
 * head, but canonicalises to the /en equivalent so it never competes with it.
 */
const ALIAS_TARGETS: Record<string, string> = {
  "/": "/en",
  "/blog": "/en/blog",
  "/process": "/en/process",
  "/packages": "/en/packages",
  "/quiz": "/en/quiz",
  "/book": "/en/book",
  "/about": "/en/about",
  "/faq": "/en/faq",
  "/report": "/en/report",
  "/impressum": "/en/impressum",
  "/privacy-policy": "/en/privacy-policy",
  "/terms-of-service": "/en/terms-of-service",
  "/lp": "/en/lp",
  "/thank-you": "/en/thank-you",
};

const byPathDraft = new Map(ROUTE_META.map((r) => [r.path, r]));

for (const [alias, target] of Object.entries(ALIAS_TARGETS)) {
  const base = byPathDraft.get(target);
  if (!base) continue;
  ROUTE_META.push({
    ...base,
    path: alias,
    alias: true,
    canonical: `${BASE_URL}${target}`,
    alternates: base.alternates ?? {
      en: `${BASE_URL}${target}`,
      pl: `${BASE_URL}${target.replace(/^\/en/, "/pl")}`,
    },
  });
}

/**
 * Retired blog slugs. They still resolve (client-side redirect) — the
 * prerendered head points crawlers straight at the replacement page.
 */
const RETIRED: Record<string, string> = {
  "heygen-alternatives-for-founders": "/founder-influencer",
  "heygen-alternative-for-founders": "/founder-influencer",
};

for (const [slug, target] of Object.entries(RETIRED)) {
  for (const lang of ["en", "pl"] as Lang[]) {
    const base = byPathDraft.get(`/${lang}${target}`);
    if (!base) continue;
    ROUTE_META.push({
      ...base,
      path: `/${lang}/blog/${slug}`,
      alias: true,
      canonical: `${BASE_URL}/${lang}${target}`,
      robots: "noindex,follow",
      breadcrumbName: base.breadcrumbName,
    });
  }
}

/**
 * Legacy posts from the pre-agency archive (see legacySlugs.ts). The host serves
 * the homepage shell for any path without a prerendered file, so crawlers saw
 * the homepage under these URLs. Give each one its own static head instead:
 * noindex,follow with the blog index as canonical, so they drop out of the index.
 */
const blogIndexEn = byPathDraft.get("/en/blog");
if (blogIndexEn) {
  for (const slug of LEGACY_SLUGS) {
    ROUTE_META.push({
      ...blogIndexEn,
      path: `/en/blog/${slug}`,
      alias: true,
      canonical: `${BASE_URL}/en/blog`,
      robots: "noindex,follow",
    });
  }
}

const BY_PATH = new Map(ROUTE_META.map((r) => [r.path, r]));

export const getRouteMeta = (path: string) => BY_PATH.get(path.replace(/\/+$/, "") || "/");

/** Every route flagged noIndex — consumed by the sitemap generator too. */
export const NOINDEX_PATHS = new Set(
  ROUTE_META.filter((r) => r.noIndex).map((r) => r.path),
);

/** Metadata that Google would truncate. Used by the build-time assertion. */
export const findMetaLengthViolations = () => {
  const problems: string[] = [];
  for (const meta of ROUTE_META) {
    const title = withBrandSuffix(meta.title);
    if ([...title].length > 60)
      problems.push(`${meta.path} — title ${[...title].length}/60: "${title}"`);
    if ([...meta.description].length > 158)
      problems.push(`${meta.path} — description ${[...meta.description].length}/158`);
  }
  return problems;
};
