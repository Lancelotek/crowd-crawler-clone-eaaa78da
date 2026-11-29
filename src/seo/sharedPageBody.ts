import * as ecommerce from "../content/ecommercePrelaunchCopy";
import * as ecommercePl from "../content/ecommercePrelaunchPLCopy";
import * as saas from "../content/saasPrelaunchCopy";
import * as saasPl from "../content/saasPrelaunchPLCopy";
import { copy as gamefound } from "../content/gamefoundCopy";
import { COPY as founder } from "../content/founderInfluencerCopy";
import { COPY as click2pack } from "../content/click2PackCopy";
import { PAGE_COPY as packagesProse, getPackagesContent } from "../content/packagesCopy";
import { PAGE_COPY as guide } from "../content/prelaunchPlaybookCopy";
import { PAGE_COPY as quiz } from "../content/quizCopy";
import { PAGE_COPY as privacy } from "../content/privacyPolicyCopy";
import { PAGE_COPY as terms } from "../content/termsOfServiceCopy";
import { PAGE_COPY as impressum } from "../content/impressumCopy";
import * as recepcja from "../content/wirtualnaRecepcjaPLCopy";
import { GUIDES, GUIDES_INDEX, getGuide } from "../content/guides";

type Lang = "en" | "pl";
type Copy = { text: string[]; blocks: Record<Lang, { tag: string; parts: { text?: number; literal?: string }[] }[]> };
const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const paragraph = (value: string) => `<p>${escape(value)}</p>`;
const prose = (copy: Copy, lang: Lang) => copy.blocks[lang].map(block => {
  const text = block.parts.map(part => typeof part.text === "number" ? copy.text[part.text] : part.literal ?? "").join("");
  return `<${block.tag}>${escape(text)}</${block.tag}>`;
}).join("");

/** Only already-visible content: never include metadata, errors, success states or URLs. */
const dataBody = (value: unknown, key = ""): string => {
  if (/^(seo|meta|og|icon|nav|footer|.*Error|.*Ph$|success|micro|submit|consent|email|invalid|.*Slug|.*Link)/i.test(key) || key === "h1") return "";
  if (typeof value === "string") {
    if (/^(https?:|\/|#)/.test(value)) return "";
    const tag = /^(h2|.*Title|.*Heading|s\dh|brandH|.*h3)$/.test(key) ? "h2" : "p";
    return `<${tag}>${escape(value)}</${tag}>`;
  }
  if (Array.isArray(value)) return value.map(item => dataBody(item)).join("");
  if (value && typeof value === "object") return Object.entries(value).map(([k, v]) => dataBody(v, k)).join("");
  return "";
};

const guideBody = (slug: string, lang: Lang): string | undefined => {
  if (slug === "/guides" && lang === "en") {
    const c = GUIDES_INDEX.en;
    return `<h1>${escape(c.h1Lead + c.h1Accent)}</h1>${paragraph(c.intro)}<ul>${GUIDES.filter(g => g.lang === "en").map(g => `<li><a href="/en${g.slug}">${escape(g.title)}</a> - ${escape(g.description)}</li>`).join("")}</ul>`;
  }
  const g = getGuide(lang, slug);
  if (!g) return undefined;
  const list = (items?: string[]) => items?.length ? `<ul>${items.map(i => `<li>${escape(i)}</li>`).join("")}</ul>` : "";
  return `<h1>${escape(g.h1Lead + g.h1Accent)}</h1>${paragraph(g.answer)}`
    + g.sections.map(s => `<h2>${escape(s.h2)}</h2>${(s.paras ?? []).map(paragraph).join("")}${list(s.bullets)}${(s.after ?? []).map(paragraph).join("")}`).join("")
    + `<h2>FAQ</h2>${g.faqs.map(f => `<h3>${escape(f.q)}</h3>${paragraph(f.a)}`).join("")}`
    + `<h2>Related</h2><ul>${g.related.map(r => `<li><a href="${r.href}">${escape(r.label)}</a></li>`).join("")}</ul>`
    + `<h2>${escape(g.cta.title)}</h2>${paragraph(g.cta.body)}<p><a href="/${g.lang}/book?source=${g.cta.source}">${escape(g.cta.button)}</a></p>`;
};

export const sharedPageBody = (slug: string, lang: Lang): string | undefined => {
  const guidePage = guideBody(slug, lang);
  if (guidePage) return guidePage;
  let body: string | undefined;
  switch (slug) {
    case "/ecommerce-prelaunch-agency": body = prose(ecommerce.PAGE_COPY, "en") + dataBody({ reasons: ecommerce.reasons, phases: ecommerce.phases, deliverables: ecommerce.deliverables, comparison: ecommerce.comparison, faqs: ecommerce.faqs }); break;
    case "/agencja-prelaunch-ecommerce": body = prose(ecommercePl.PAGE_COPY, "pl") + dataBody({ reasons: ecommercePl.reasons, phases: ecommercePl.phases, deliverables: ecommercePl.deliverables, comparison: ecommercePl.comparison, faqs: ecommercePl.faqs }); break;
    case "/saas-prelaunch-marketing-agency": body = prose(saas.PAGE_COPY, "en") + dataBody({ reasons: saas.reasons, phases: saas.phases, deliverables: saas.deliverables, comparison: saas.comparison, faqs: saas.faqs }); break;
    case "/agencja-prelaunch-saas": body = prose(saasPl.PAGE_COPY, "pl") + dataBody({ reasons: saasPl.reasons, phases: saasPl.phases, deliverables: saasPl.deliverables, comparison: saasPl.comparison, faqs: saasPl.faqs }); break;
    case "/packages": body = prose(packagesProse, lang) + dataBody(getPackagesContent(lang === "pl", `/${lang}`)); break;
    case "/prelaunch-marketing-playbook": body = prose(guide, "en"); break;
    case "/quiz": body = prose(quiz, lang); break;
    case "/privacy-policy": body = prose(privacy, lang); break;
    case "/terms-of-service": body = prose(terms, lang); break;
    case "/impressum": body = prose(impressum, lang); break;
    case "/gamefound": {
      const c = gamefound[lang];
      body = `<h1>${escape(`${c.h1Lead} ${c.h1Accent} ${c.h1Tail}`)}</h1>` + dataBody(c);
      break;
    }
    case "/wirtualna-recepcja": {
      const r = recepcja;
      const rows = `<table><tr><th>${escape(r.compare.headFeature)}</th>${r.compare.headers.map(h => `<th>${escape(h.join(" "))}</th>`).join("")}</tr>${r.compare.rows.map(row => `<tr><td>${escape(row.feature)}</td>${row.cells.map(c => `<td>${escape([c.mark === "y" ? "tak" : c.mark === "h" ? "częściowo" : c.mark === "n" ? "nie" : c.text ?? "", c.note ?? ""].filter(Boolean).join(" — "))}</td>`).join("")}</tr>`).join("")}</table>`;
      body = `<h1>${escape(r.hero.h1Lead + r.hero.h1Accent)}</h1>` + dataBody({ hero: { eyebrow: r.hero.eyebrow, lead: r.hero.leadBefore + r.hero.leadStrong + r.hero.leadAfter }, callCard: r.callCard, proof: r.proofStats, problem: r.problem, calculator: { eyebrow: r.calculator.eyebrow, h2: r.calculator.h2, lead: r.calculator.lead, foot: r.calculator.foot }, how: r.how })
        + `<h2>${escape(r.compare.h2)}</h2><p>${escape(r.compare.lead)}</p>${rows}<p>${escape(r.compare.legendSource)}</p>`
        + dataBody({ cases: r.cases, pricing: r.pricing, faq: r.faq, finalCta: { eyebrow: r.finalCta.eyebrow, h2: r.finalCta.h2, lead: r.finalCta.lead, checks: r.finalCta.checks } })
        + r.demo.phones.map(p => `<p>${escape(p.label)}: <a href="tel:${p.tel}">${escape(p.number)}</a></p>`).join("");
      break;
    }
    case "/founder-influencer": body = `<h1>${escape(founder[lang].h1)}</h1>` + dataBody(founder[lang]); break;
    case "/click2pack": body = `<h1>${escape(click2pack[lang].hero.h1)}</h1>` + dataBody(click2pack[lang]); break;
  }
  return body;
};