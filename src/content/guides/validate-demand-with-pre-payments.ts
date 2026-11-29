import type { Guide } from "./types";

export const guide: Guide = {
  slug: "/guides/validate-demand-with-pre-payments",
  lang: "en",
  title: "How to Validate Demand With Pre-Payments Before You Build",
  description:
    "Sign-ups don't prove demand. Pre-payments do. How we use $4 paid early access and a 60-payment threshold to decide if a product goes to production.",
  breadcrumbName: "Validate demand with pre-payments",
  publishedAt: "2026-11-29",
  author: "Marek Cieśla",
  eyebrow: "Guide · Demand validation",
  h1Lead: "Validate demand with ",
  h1Accent: "pre-payments",
  answer:
    "Put a $4 paid early-access offer in front of the people who signed up for your product. When 60 or more of them pay before you've built it, you've got demand worth funding production for. Below 60, change the offer or the audience before you spend on development, tooling or inventory.",
  sections: [
    {
      id: "why-signups-lie",
      h2: "Why a waitlist doesn't prove anything",
      paras: [
        "An email address costs nothing to give. People sign up out of curiosity, politeness or because the ad looked nice. I've seen lists of thousands that produced almost no buyers on launch day.",
        "Money changes the question. When someone pays, even a few dollars, they're telling you the problem hurts enough to act now. That's the only signal I trust before a company commits to full development or a production run.",
        "Twenty paying people tell you more than twenty thousand email addresses. We told the Wellbri team exactly that, and those payments are what opened their investment round.",
      ],
    },
    {
      id: "how-it-works",
      h2: "How the pre-payment test works",
      paras: ["The setup is two pages, one payment link and paid traffic."],
      bullets: [
        "Landing page: the problem, the product and one email field. Asking for money on this page kills conversion.",
        "Thank-you page: right after sign-up, an offer to pay $4 for early access, credited against the final price.",
        "Meta ads to the landing page, split by audience segment, so you see which group pays and which group only signs up.",
        "A short email sequence to everyone who signed up but didn't pay, with the offer repeated.",
      ],
      after: [
        "Splitting the email and the payment into two steps matters. You get permission to talk first, then you find out who's serious.",
      ],
    },
    {
      id: "why-4-and-60",
      h2: "Why $4 and why 60",
      paras: [
        "$4 is low enough that nobody has to think about the price, and high enough that nobody pays it by accident.",
        "Sixty pre-payments is my threshold for a go decision. Below that, the numbers swing too much from one ad set to the next to plan production on. Above it, you've got a real cohort: you can see which segment converts, what a paying customer costs you and how many of them answer your emails.",
        "Watch one number above all: the share of sign-ups who pay. That's your conversion from interest to money, and it tells you more about the offer than any survey.",
      ],
    },
    {
      id: "wellbri",
      h2: "Example: Wellbri, 240 leads and 20 paid reservations in two weeks",
      paras: [
        "Wellbri builds a wearable device that measures breathing: FEV1, FVC and PEF. When they came to us they had a working prototype with exposed cables and a 3D-printed case, no audience, and investors asking for proof that people wanted it.",
        "We ran a two-week test with a $1 reservation on the thank-you page and Meta ads aimed at three segments: people with asthma or COPD, endurance athletes and biohackers.",
        "The result was 240 leads and 20 paid reservations, about 8% of sign-ups. People managing a respiratory condition had the lowest cost per lead and paid most often. Athletes were the most expensive and the least engaged, so we cut them after a few days.",
        "Those 20 payments went into the investor deck as traction. Since then I've raised early access to $4 and keep the test running until there are 60+ payments before a production decision.",
      ],
    },
    {
      id: "decide",
      h2: "What to do with the result",
      bullets: [
        "60 or more pre-payments: go. Fund development or the first production batch, and treat the people who paid as your first customers and testers.",
        "Plenty of sign-ups, few payments: people like the idea but the offer doesn't land. Change the price, the promise or the product before you build.",
        "Few sign-ups: the message or the audience is wrong. Test new angles and segments before you test the offer again.",
      ],
    },
    {
      id: "software-and-hardware",
      h2: "Software prototypes and hardware samples",
      paras: [
        "The test runs the same way whether you've got a vibe-coded app or a hardware sample. What changes is what the money buys. For software it's early access and a founding-member price. For hardware it's a place in the first production batch at the lowest price.",
        "With hardware the stakes are higher. Injection molds, certification and inventory are where budgets disappear, so run the test before you order any of them.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is a pre-payment the same as a pre-order?",
      a: "No. A $4 pre-payment buys early access and a better price. A pre-order is the full price for a product that ships later. Start with the small payment to prove demand, then open pre-orders once production is funded.",
    },
    {
      q: "How long does a pre-payment test take?",
      a: "Wellbri's test took two weeks. Plan for two to six weeks, depending on your ad budget and how fast you reach 60 payments.",
    },
    {
      q: "Do I need a Kickstarter campaign for this?",
      a: "No. Pre-payments work on your own site with a Stripe payment link. Crowdfunding is one option for the launch that comes after the test.",
    },
    {
      q: "What if fewer than 60 people pay?",
      a: "Then you've saved the money you'd have spent on development or tooling. Change the offer or the audience and run the test again.",
    },
  ],
  related: [
    { href: "/en/product-launch-agency", label: "Product launch agency: how we run the full 90 days" },
    { href: "/en/prelaunch-marketing-playbook", label: "The complete pre-launch marketing playbook" },
    { href: "/pl/blog/case-study-wellbri-prelaunch-240-leadow-20-rezerwacji", label: "Wellbri case study (in Polish)" },
  ],
  cta: {
    title: "Run a pre-payment test on your product",
    body: "Book a 30-minute call. Bring your prototype or sample, and I'll show you how we'd test it.",
    button: "Book a call with Marek",
    source: "guide-validate-demand",
  },
};
