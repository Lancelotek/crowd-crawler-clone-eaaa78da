import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";
import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { LanguageRedirect } from "@/i18n/LanguageRedirect";
import SEOHead from "@/components/SEOHead";
import { RETIRED_BLOG_SLUGS } from "@/lib/retiredBlogSlugs";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
const Index = lazy(() => import("./pages/Index"));
import MailerLiteLoader from "./components/MailerLiteLoader";

const BookCall = lazy(() => import("./pages/BookCall"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Impressum = lazy(() => import("./pages/Impressum"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Process = lazy(() => import("./pages/Process"));
const ThankYou = lazy(() => import("./pages/ThankYou"));
const Leads = lazy(() => import("./pages/Leads"));
const SeoDashboard = lazy(() => import("./pages/SeoDashboard"));
const InternalLinksAudit = lazy(() => import("./pages/InternalLinksAudit"));
const FAQ = lazy(() => import("./pages/FAQ"));
const About = lazy(() => import("./pages/About"));
const Report = lazy(() => import("./pages/Report"));
const Packages = lazy(() => import("./pages/Packages"));
const Quiz = lazy(() => import("./pages/Quiz"));
const LP = lazy(() => import("./pages/LP"));
const FounderInfluencer = lazy(() => import("./pages/FounderInfluencer"));
const Gamefound = lazy(() => import("./pages/Gamefound"));
const SaasPrelaunch = lazy(() => import("./pages/SaasPrelaunch"));
const SaasPrelaunchPL = lazy(() => import("./pages/SaasPrelaunchPL"));
const WirtualnaRecepcjaPL = lazy(() => import("./pages/WirtualnaRecepcjaPL"));
const EcommercePrelaunch = lazy(() => import("./pages/EcommercePrelaunch"));
const EcommercePrelaunchPL = lazy(() => import("./pages/EcommercePrelaunchPL"));
const Click2Pack = lazy(() => import("./pages/Click2Pack"));
const KickstarterAgency = lazy(() => import("./pages/KickstarterAgency"));
const CrowdfundingAgency = lazy(() => import("./pages/CrowdfundingAgency"));
const ProductLaunchAgency = lazy(() => import("./pages/ProductLaunchAgency"));
const KickstarterMarketingAgency = lazy(() => import("./pages/KickstarterMarketingAgency"));
const LaunchBoomAlternative = lazy(() => import("./pages/LaunchBoomAlternative"));
const Agency2Alternative = lazy(() => import("./pages/Agency2Alternative"));
const JellopAlternative = lazy(() => import("./pages/JellopAlternative"));
const PrelaunchPlaybook = lazy(() => import("./pages/PrelaunchPlaybook"));
const GuidePage = lazy(() => import("./pages/Guide"));
const GuidesIndex = lazy(() => import("./pages/Guide").then((m) => ({ default: m.GuidesIndex })));
const PlaybookThankYou = lazy(() => import("./pages/PlaybookThankYou"));
const TikTokShopAgency = lazy(() => import("./pages/TikTokShopAgency"));
const TikTokShopAgencyPL = lazy(() => import("./pages/TikTokShopAgencyPL"));
const Live = lazy(() => import("./pages/Live"));
const MvaPlaybook = lazy(() => import("./pages/MvaPlaybook"));
const MvaPlaybookThankYou = lazy(() => import("./pages/MvaPlaybookThankYou"));

const queryClient = new QueryClient();

const PageFallback = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const ContactRedirect = () => {
  const { lang } = useParams();
  const navigate = useNavigate();
  const safeLang = lang === "pl" ? "pl" : "en";
  const target = `/${safeLang}/book`;
  const title = safeLang === "pl"
    ? "Kontakt — Umów rozmowę strategiczną | JAY-23"
    : "Contact — Book a Strategy Call | JAY-23";
  const description = safeLang === "pl"
    ? "Najlepszy sposób kontaktu z JAY-23 to bezpłatna 30-minutowa rozmowa strategiczna. Przekierowujemy do formularza rezerwacji."
    : "The best way to reach JAY-23 is a free 30-minute strategy call. Redirecting you to the booking page.";

  useEffect(() => {
    const id = window.setTimeout(() => navigate(target, { replace: true }), 0);
    return () => window.clearTimeout(id);
  }, [navigate, target]);

  return (
    <SEOHead
      title={title}
      description={description}
      canonical={target}
      lang={safeLang}
      hreflangOverrides={{ en: "/en/book", pl: "/pl/book" }}
      schemaJson={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: title,
        description,
        url: `https://jay23.com${target}`,
        inLanguage: safeLang,
        mainEntityOfPage: `https://jay23.com${target}`,
        isPartOf: { "@id": "https://jay23.com/#website" },
        publisher: { "@id": "https://jay23.com/#organization" },
       potentialAction: {
          "@type": "ReserveAction",
          target: `https://jay23.com${target}`,
          name: safeLang === "pl" ? "Umów rozmowę" : "Book a call",
        },
      }}
    />
  );
};

/** Retired blog slugs 301 to their replacement page instead of soft-404'ing. */
const BlogPostOrRedirect = () => {
  const { lang, slug } = useParams();
  const target = slug ? RETIRED_BLOG_SLUGS[slug] : undefined;
  if (target) return <Navigate to={`/${lang || "en"}${target}`} replace />;
  return <BlogPost />;
};

const TikTokShopAgencyByLang = () => {
  const { lang } = useParams();
  return lang === "pl" ? <TikTokShopAgencyPL /> : <TikTokShopAgency />;
};

/** Wraps children with LanguageProvider (reads :lang from URL) */
const LangRoutes = () => {
  const { lang } = useParams();
  // Only /en and /pl are real prefixes — anything else is a 404, not the homepage.
  if (lang !== "en" && lang !== "pl")
    return (
      <Suspense fallback={<PageFallback />}>
        <NotFound />
      </Suspense>
    );
  return (
  <LanguageProvider>
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route index element={<Index />} />
        <Route path="book" element={<BookCall />} />
        <Route path="process" element={<Process />} />
        <Route path="thank-you" element={<ThankYou />} />
        <Route path="report" element={<Report />} />
        <Route path="packages" element={<Packages />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="lp" element={<LP />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPostOrRedirect />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="impressum" element={<Impressum />} />
        <Route path="terms-of-service" element={<TermsOfService />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<ContactRedirect />} />
        <Route path="founder-influencer" element={<FounderInfluencer />} />
        <Route path="gamefound" element={<Gamefound />} />
        <Route path="saas-prelaunch-marketing-agency" element={<SaasPrelaunch />} />
        <Route path="ecommerce-prelaunch-agency" element={<EcommercePrelaunch />} />
        <Route path="agencja-prelaunch-saas" element={<SaasPrelaunchPL />} />
        <Route path="agencja-prelaunch-ecommerce" element={<EcommercePrelaunchPL />} />
        <Route path="click2pack" element={<Click2Pack />} />
        <Route path="kickstarter-agency" element={<KickstarterAgency />} />
        <Route path="crowdfunding-agency" element={<CrowdfundingAgency />} />
        <Route path="product-launch-agency" element={<ProductLaunchAgency />} />
        <Route path="kickstarter-marketing-agency" element={<KickstarterMarketingAgency />} />
        <Route path="launchboom-alternative" element={<LaunchBoomAlternative />} />
        <Route path="agency-2-0-alternative" element={<Agency2Alternative />} />
        <Route path="jellop-alternative" element={<JellopAlternative />} />
        <Route path="prelaunch-marketing-playbook" element={<PrelaunchPlaybook />} />
        <Route path="guides" element={<GuidesIndex />} />
        <Route path="guides/:slug" element={<GuidePage />} />
        <Route path="playbook-thank-you" element={<PlaybookThankYou />} />
        <Route path="tiktok-shop-agency" element={<TikTokShopAgencyByLang />} />
        <Route path="live" element={<Live />} />
        <Route path="wirtualna-recepcja" element={lang === "pl" ? <WirtualnaRecepcjaPL /> : <NotFound />} />
        <Route path="mva-playbook" element={lang === "en" ? <MvaPlaybook /> : <NotFound />} />
        <Route path="mva-playbook/thank-you" element={lang === "en" ? <MvaPlaybookThankYou /> : <NotFound />} />
        <Route path="*" element={<NotFound />} />

      </Routes>
    </Suspense>
  </LanguageProvider>
  );
};

const App = () => (
  <MotionConfig reducedMotion="user">
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <MailerLiteLoader />
        <Routes>
          {/* Language-prefixed routes */}
          <Route path="/:lang/*" element={<LangRoutes />} />
          {/* Bare paths → redirect to detected language */}
          <Route path="/" element={<LanguageRedirect />} />
          <Route path="/book" element={<LanguageRedirect />} />
          <Route path="/process" element={<LanguageRedirect />} />
          <Route path="/thank-you" element={<LanguageRedirect />} />
          <Route path="/blog" element={<LanguageRedirect />} />
          <Route path="/blog/:slug" element={<LanguageRedirect />} />
          <Route path="/packages" element={<LanguageRedirect />} />
          <Route path="/quiz" element={<LanguageRedirect />} />
          <Route path="/live" element={<LanguageRedirect />} />
          <Route path="/lp" element={<LanguageRedirect />} />
          <Route path="/privacy-policy" element={<LanguageRedirect />} />
          <Route path="/impressum" element={<LanguageRedirect />} />
          <Route path="/terms-of-service" element={<LanguageRedirect />} />
          <Route path="/faq" element={<LanguageRedirect />} />
          <Route path="/about" element={<LanguageRedirect />} />
          <Route path="/contact" element={<LanguageRedirect />} />
          <Route path="/founder-influencer" element={<LanguageRedirect />} />
          <Route path="/click2pack" element={<LanguageRedirect />} />
          <Route path="/report" element={<LanguageRedirect />} />

          <Route path="/leads" element={<Suspense fallback={<PageFallback />}><Leads /></Suspense>} />
          <Route path="/seo" element={<Suspense fallback={<PageFallback />}><SeoDashboard /></Suspense>} />
          <Route path="/seo/internal-links" element={<Suspense fallback={<PageFallback />}><InternalLinksAudit /></Suspense>} />
          <Route path="*" element={<Suspense fallback={<PageFallback />}><NotFound /></Suspense>} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </MotionConfig>
);

export default App;
