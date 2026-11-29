import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import SEOHead from "@/components/SEOHead";
import MvaNavbar from "@/components/mva/MvaNavbar";
import FooterSection from "@/components/mva/FooterSection";
import NotFound from "@/pages/NotFound";
import { GUIDES, GUIDES_INDEX, getGuide } from "@/content/guides";

const Shell = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-[hsl(var(--dark-bg))] text-white">
    <MvaNavbar />
    {children}
    <FooterSection />
  </div>
);

const Hero = ({ eyebrow, lead, accent, sub }: { eyebrow: string; lead: string; accent: string; sub?: string }) => (
  <section className="relative overflow-hidden bg-[hsl(var(--dark-bg))] pt-32 pb-14 border-b border-white/5">
    <div className="container mx-auto max-w-[820px] px-6 relative z-10">
      <p className="text-xs font-semibold tracking-[0.14em] uppercase text-primary/80 mb-6 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
        {eyebrow}
      </p>
      <h1 className="font-display text-[clamp(36px,5.2vw,64px)] font-extrabold uppercase leading-[1.02] tracking-[-1.8px] text-white mb-7">
        {lead}
        <span className="text-primary">{accent}</span>
      </h1>
      {sub && <p className="text-[clamp(16px,1.5vw,19px)] font-light text-white/65 leading-relaxed">{sub}</p>}
    </div>
  </section>
);

/** /:lang/guides - list of guides. */
export const GuidesIndex = () => {
  const { lang } = useLanguage();
  useEffect(() => window.scrollTo(0, 0), []);
  if (lang !== "en") return <NotFound />;
  const copy = GUIDES_INDEX.en;
  return (
    <Shell>
      <SEOHead title={copy.title} description={copy.description} canonical="/en/guides" lang="en" />
      <Hero eyebrow={copy.eyebrow} lead={copy.h1Lead} accent={copy.h1Accent} sub={copy.intro} />
      <section className="py-16">
        <div className="container mx-auto max-w-[820px] px-6 grid gap-4">
          {GUIDES.filter((g) => g.lang === "en").map((g) => (
            <Link
              key={g.slug}
              to={`/en${g.slug}`}
              className="block rounded-[12px] border border-white/10 bg-white/[0.03] p-6 hover:border-primary/60 transition-colors"
            >
              <h2 className="font-display text-[22px] font-bold uppercase tracking-[-0.5px] text-white mb-2">{g.title}</h2>
              <p className="text-[15px] text-white/65 leading-relaxed">{g.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </Shell>
  );
};

/** /:lang/guides/:slug - one guide. */
const GuidePage = () => {
  const { lang } = useLanguage();
  const { slug } = useParams();
  const guide = getGuide(lang, `/guides/${slug}`);
  useEffect(() => window.scrollTo(0, 0), [slug]);
  if (!guide) return <NotFound />;

  const bookLink = `/${guide.lang}/book?source=${guide.cta.source}`;

  return (
    <Shell>
      <SEOHead
        title={guide.title}
        description={guide.description}
        canonical={`/${guide.lang}${guide.slug}`}
        lang={guide.lang}
        type="article"
        publishedAt={guide.publishedAt}
        author={guide.author}
      />
      <Hero eyebrow={guide.eyebrow} lead={guide.h1Lead} accent={guide.h1Accent} />

      <article className="py-16">
        <div className="container mx-auto max-w-[760px] px-6">
          <p className="rounded-[12px] border border-primary/40 bg-primary/10 p-6 text-[18px] leading-[1.7] text-white mb-14">
            {guide.answer}
          </p>

          {guide.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 mb-14">
              <h2 className="font-display text-[clamp(24px,2.8vw,34px)] font-extrabold uppercase leading-[1.1] tracking-[-1px] text-white mb-5">
                {s.h2}
              </h2>
              <div className="space-y-5 text-[16.5px] text-white/70 leading-[1.75] font-light">
                {s.paras?.map((p) => <p key={p}>{p}</p>)}
                {s.bullets && (
                  <ul className="list-disc list-outside pl-5 space-y-2">
                    {s.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
                {s.after?.map((p) => <p key={p}>{p}</p>)}
              </div>
            </section>
          ))}

          <section id="faq" className="scroll-mt-28 mb-14">
            <h2 className="font-display text-[clamp(24px,2.8vw,34px)] font-extrabold uppercase leading-[1.1] tracking-[-1px] text-white mb-5">FAQ</h2>
            <div className="space-y-3">
              {guide.faqs.map((f) => (
                <details key={f.q} className="rounded-[12px] border border-white/10 bg-white/[0.03] p-5">
                  <summary className="cursor-pointer font-semibold text-white">{f.q}</summary>
                  <p className="mt-3 text-[15.5px] text-white/70 leading-[1.7]">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mb-4">
            <h2 className="font-display text-[20px] font-bold uppercase tracking-[-0.5px] text-white mb-4">Related</h2>
            <ul className="space-y-2">
              {guide.related.map((r) => (
                <li key={r.href}>
                  <a href={r.href} className="text-primary hover:underline">{r.label}</a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <section className="bg-primary py-16">
        <div className="container mx-auto max-w-[760px] px-6 text-center">
          <h2 className="font-display text-[clamp(26px,3vw,40px)] font-extrabold uppercase tracking-[-1.8px] text-white mb-4">{guide.cta.title}</h2>
          <p className="text-[17px] text-white/85 mb-8">{guide.cta.body}</p>
          <Link
            to={bookLink}
            className="inline-flex items-center gap-2 rounded-[28px] bg-white px-7 py-4 font-bold text-[15px] text-[#0b0b0f] hover:brightness-95"
          >
            {guide.cta.button} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </Shell>
  );
};

export default GuidePage;
