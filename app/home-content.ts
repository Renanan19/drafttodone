import { SITE_NAME, SITE_URL, type Locale } from "./blog-content";
import type { HeroBriefCopy } from "./hero-brief";
import type { FlipbookCopy } from "./sample-flipbook";

/* The live app (sign up, subscribe, generate). */
export const APP_URL = "https://app.drafttodone.io";
export const APP_SIGNUP_URL =
  "https://app.drafttodone.io/signup?utm_source=drafttodone.io&utm_medium=owned_web&utm_campaign=seo_content";

/**
 * The Founding Operator cohort.
 *
 * A capped first cohort is the launch mechanic: it constrains supply against
 * demand, and it keeps the number of people to support small enough that every
 * one of them can actually be talked to.
 *
 * These are hand-maintained on purpose — the site is static, and a seat counter
 * that invents its own numbers is worse than no counter. Update CLAIMED as
 * seats are filled.
 */
export const FOUNDING_SEATS_TOTAL = 50;
export const FOUNDING_SEATS_CLAIMED = 2;
export const foundingSeatsLeft = () =>
  Math.max(FOUNDING_SEATS_TOTAL - FOUNDING_SEATS_CLAIMED, 0);

export type HomeCopy = {
  meta: { title: string; description: string };
  nav: { blog: string; pricing: string; openApp: string };
  hero: {
    eyebrow: string;
    /** The real book shown beside the brief box (public/sample, Silent Leverage). */
    proof: { alt: string; caption: string; cta: string };
    h1main: string;
    h1accent: string;
    /**
     * The challenger headline (Ogilvy's split: two promises, half the
     * visitors each, count the signups). h1main/h1accent stay the control.
     * Assigned in SiteDocument's head script, carried as utm_content.
     */
    h1test: { main: string; accent: string };
    sub: string;
    subHighlight: string;
    microcopy: string;
    chips: string[];
    caption: string;
    openApp: string;
    /** The brief box: the visitor writes the book before making an account. */
    brief: HeroBriefCopy;
  };
  origin: {
    eyebrow: string;
    h2: string;
    pre: string;
    money: string;
    mid: string;
    ban: string;
    post: string;
    mrr: string;
    sign: string;
  };
  /** A real book the engine produced, shown as generated (public/sample). */
  sample: {
    eyebrow: string;
    h2: string;
    sub: string;
    wrapAlt: string;
    wrapCaption: string;
    pages: { src: string; alt: string; caption: string }[];
    /** The leaf-through viewer (app/sample-flipbook.tsx): real pages, read before being chosen. */
    flip: FlipbookCopy;
    /** A wall of covers the engine drew from one-line briefs (public/sample/wall). */
    wall: { h3: string; caption: string };
    facts: string[];
    note: string;
    cta: string;
  };
  /** Brief, free preview, whole book: the three steps, in order. */
  how: { eyebrow: string; h2: string; steps: { title: string; text: string }[] };
  /** Measured facts instead of testimonials we do not have. */
  facts: { items: { value: string; label: string }[]; source: string };
  comparison: {
    eyebrow: string;
    h2: string;
    sub: string;
    rows: { label: string; manual: string; drafttodone: string }[];
  };
  tools: {
    eyebrow: string;
    h2: string;
    sub: string;
    items: { title: string; text: string; href: string }[];
    blogTitle: string;
    blogText: string;
    blogCta: string;
    explore: string;
  };
  faqHeading: string;
  faq: { q: string; a: string }[];
  pricing: {
    eyebrow: string;
    h2: string;
    sub: string;
    cta: string;
    best: string;
    includes: string[];
    note: string;
    /** Risk reversal: only finished books are paid for. */
    guarantee: string;
    plans: { name: string; price: string; period: string; credits: string; perBook: string; highlight: boolean }[];
  };
  /** The capped first cohort: the launch mechanic, and the email capture. */
  founding: {
    eyebrow: string;
    h2: string;
    sub: string;
    /** Tokens {left} and {total} are substituted at render time. */
    seats: string;
    includes: string[];
    playbookLine: string;
    playbookCta: string;
  };
  cta: { h2: string; sub: string };
  share: { line: string; cta: string; text: string };
  footer: string;
};

export const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    meta: {
      title: `AI Book Generator for Amazon KDP — ${SITE_NAME}`,
      description:
        "One sentence in, a complete KDP book out in about 30 minutes: manuscript, 6×9 interior PDF, wrap cover, listing. Free preview, then €10 a book.",
    },
    nav: { blog: "Blog", pricing: "Pricing", openApp: "Free preview" },
    hero: {
      eyebrow: "AI book generator for Amazon KDP",
      proof: {
        alt: "Silent Leverage: front cover, table of contents and the first page of chapter 1",
        caption: "Silent Leverage, 132 pages. A real book DraftToDone generated from one brief, shown as generated.",
        cta: "Leaf through it",
      },
      h1main: "Turn one idea into a complete",
      h1accent: "KDP book.",
      h1test: { main: "See your book's title and cover in a minute, free.", accent: "Get the whole book in about 30 minutes." },
      sub: "For KDP publishers building a catalog: DraftToDone generates the manuscript, front and back cover, title, description, keywords, and pen name from a single niche brief.",
      subHighlight: "Built for a reviewable KDP workflow. Check every manuscript, cover and listing before you submit.",
      microcopy: "Free preview with 1-click email signup · No credit card · Failed books cost nothing · From €3.75/book",
      chips: ["Manuscript", "Front cover", "Back cover", "Invented pen name"],
      caption: "One book at a time, or two a week. Reviewed before every upload.",
      openApp: "Preview my book, free",
      brief: {
        label: "One or two sentences: who the book is for and what it promises them.",
        placeholder: "A practical guide for introverted software engineers who want a higher salary without the awkward conversation…",
        submit: "Preview my book, free",
        examplesLabel: "Try:",
        examples: [
          "A 30-day guide for short-term rental hosts who want fewer bad reviews",
          "Container gardening on a small city balcony, for complete beginners",
          "A cozy mystery novel set in a seaside bookshop",
        ],
      },
    },
    origin: {
      eyebrow: "Why we built DraftToDone",
      h2: "One controlled pipeline instead of five fragile tools.",
      pre: "Publishing a serious book on Amazon KDP used to mean stitching together",
      money: "five separate tools",
      mid: "— an AI chat, a formatter, a cover designer, a keyword spreadsheet and a compliance checklist — and hoping the spine width and margins survived",
      ban: "KDP print review.",
      post: "I built DraftToDone to run the entire production loop from one niche brief: structured manuscript, 6×9 interior PDF, full-wrap cover sized to the exact page count, and listing metadata —",
      mrr: "ready for your final edit.",
      sign: "Antoine — Founder, DraftToDone",
    },
    sample: {
      eyebrow: "A real book, not a mockup",
      h2: "One brief went in. This came out.",
      sub: "Three non-fiction books DraftToDone generated, each from a single niche brief. Pick one and leaf through it: the pages are shown exactly as generated, not retouched.",
      wrapAlt: "Full KDP paperback cover of Silent Leverage: back cover text, spine with title and author, and a cream front cover with a single office chair under the title",
      wrapCaption: "The KDP cover PDF of Silent Leverage: back, spine and front, sized for the page count",
      pages: [
        { src: "/sample/cover-v2.webp", alt: "Front cover of Silent Leverage by Nathaniel Reed", caption: "Front cover" },
        { src: "/sample/page-7.webp", alt: "Page 7 of the interior PDF: the opening of the introduction", caption: "Page 7, the introduction" },
        { src: "/sample/page-13.webp", alt: "Page 13 of the interior PDF: the opening page of chapter 1", caption: "Page 13, chapter 1" },
      ],
      flip: {
        label: "Flip through a real book",
        prev: "Previous page",
        next: "Next page",
        counter: "Page {n} of {total} shown · {pages} in the book",
        shelf: "Pick a book",
        books: [
          {
            id: "silent-leverage",
            title: "Silent Leverage",
            meta: "Guide · 132 pages",
            pageCount: 132,
            cover: "/sample/cover-v2.webp",
            pages: [
          { src: "/sample/cover-v2.webp", caption: "Front cover", alt: "Silent Leverage — Front cover" },
          { src: "/sample/flip/p1.webp", caption: "Title page", alt: "Silent Leverage — Title page" },
          { src: "/sample/flip/p3.webp", caption: "Table of contents", alt: "Silent Leverage — Table of contents" },
          { src: "/sample/flip/p7.webp", caption: "Introduction, p. 7", alt: "Silent Leverage — Introduction, p. 7" },
          { src: "/sample/flip/p13.webp", caption: "Chapter 1, p. 13", alt: "Silent Leverage — Chapter 1, p. 13" },
          { src: "/sample/flip/p32.webp", caption: "An exercise, p. 32", alt: "Silent Leverage — An exercise, p. 32" },
          { src: "/sample/flip/p56.webp", caption: "A negotiation script, p. 56", alt: "Silent Leverage — A negotiation script, p. 56" },
          { src: "/sample/flip/p65.webp", caption: "A recruiter script, p. 65", alt: "Silent Leverage — A recruiter script, p. 65" },
          { src: "/sample/flip/p73.webp", caption: "A chapter summary, p. 73", alt: "Silent Leverage — A chapter summary, p. 73" },
          { src: "/sample/flip/p115.webp", caption: "Conclusion, p. 115", alt: "Silent Leverage — Conclusion, p. 115" },
            ],
          },
          {
            id: "twelve-paychecks",
            title: "Twelve Paychecks from Panic to Paid",
            meta: "Guide · 421 pages",
            pageCount: 421,
            cover: "/sample/twelve/cover.webp",
            pages: [
          { src: "/sample/twelve/cover.webp", caption: "Front cover", alt: "Twelve Paychecks from Panic to Paid — Front cover" },
          { src: "/sample/twelve/p1.webp", caption: "Title page", alt: "Twelve Paychecks from Panic to Paid — Title page" },
          { src: "/sample/twelve/p3.webp", caption: "Table of contents", alt: "Twelve Paychecks from Panic to Paid — Table of contents" },
          { src: "/sample/twelve/p8.webp", caption: "Introduction, p. 8", alt: "Twelve Paychecks from Panic to Paid — Introduction, p. 8" },
          { src: "/sample/twelve/p14.webp", caption: "Chapter 1, p. 14", alt: "Twelve Paychecks from Panic to Paid — Chapter 1, p. 14" },
          { src: "/sample/twelve/p17.webp", caption: "The numbers that matter, p. 17", alt: "Twelve Paychecks from Panic to Paid — The numbers that matter, p. 17" },
          { src: "/sample/twelve/p25.webp", caption: "Your debt inventory, p. 25", alt: "Twelve Paychecks from Panic to Paid — Your debt inventory, p. 25" },
          { src: "/sample/twelve/p156.webp", caption: "Avalanche, worked example, p. 156", alt: "Twelve Paychecks from Panic to Paid — Avalanche, worked example, p. 156" },
          { src: "/sample/twelve/p158.webp", caption: "Snowball, same three cards, p. 158", alt: "Twelve Paychecks from Panic to Paid — Snowball, same three cards, p. 158" },
            ],
          },
          {
            id: "six-herbs",
            title: "Six Herbs, One Sunny Sill",
            meta: "Guide · 437 pages",
            pageCount: 437,
            cover: "/sample/herbs/cover.webp",
            pages: [
          { src: "/sample/herbs/cover.webp", caption: "Front cover", alt: "Six Herbs, One Sunny Sill — Front cover" },
          { src: "/sample/herbs/p1.webp", caption: "Title page", alt: "Six Herbs, One Sunny Sill — Title page" },
          { src: "/sample/herbs/p3.webp", caption: "Table of contents", alt: "Six Herbs, One Sunny Sill — Table of contents" },
          { src: "/sample/herbs/p7.webp", caption: "Introduction, p. 7", alt: "Six Herbs, One Sunny Sill — Introduction, p. 7" },
          { src: "/sample/herbs/p102.webp", caption: "Mapping your window, p. 102", alt: "Six Herbs, One Sunny Sill — Mapping your window, p. 102" },
          { src: "/sample/herbs/p120.webp", caption: "The light audit, p. 120", alt: "Six Herbs, One Sunny Sill — The light audit, p. 120" },
          { src: "/sample/herbs/p121.webp", caption: "A worked example, p. 121", alt: "Six Herbs, One Sunny Sill — A worked example, p. 121" },
          { src: "/sample/herbs/p209.webp", caption: "Transplanting, worked example, p. 209", alt: "Six Herbs, One Sunny Sill — Transplanting, worked example, p. 209" },
          { src: "/sample/herbs/p262.webp", caption: "Feeding, p. 262", alt: "Six Herbs, One Sunny Sill — Feeding, p. 262" },
          { src: "/sample/herbs/p340.webp", caption: "The four pests, p. 340", alt: "Six Herbs, One Sunny Sill — The four pests, p. 340" },
            ],
          },
        ],
      },
      wall: { h3: "Fifteen briefs, fifteen covers", caption: "Each cover drawn by DraftToDone from a one-line niche brief, title and pen name included, shown as generated. Sample previews, not published books." },
      facts: ["6×9 interior PDF, ready for KDP", "Editable Word manuscript", "Front cover + full KDP wrap", "Description, 7 keywords, 3 categories", "Invented pen name"],
      note: "The pen name was invented by the engine. Review every book before you publish it.",
      cta: "Preview my book, free",
    },
    how: {
      eyebrow: "How it works",
      h2: "From one sentence to a finished KDP book.",
      steps: [
        { title: "Write your brief", text: "One or two sentences: who the book is for and what it promises them. That is the whole setup." },
        { title: "See your free preview", text: "Your title, promise, pen name and cover in about a minute. No credit card." },
        { title: "Get the whole book", text: "Subscribe or buy the book: manuscript, 6×9 interior PDF, full KDP cover and listing arrive in about 30 minutes, written from that exact preview. You review, then publish." },
      ],
    },
    facts: {
      items: [
        { value: "≈ 1 min", label: "Free preview: title, promise, pen name and cover" },
        { value: "≈ 30 min", label: "Complete book package, 20 to 45 min" },
        { value: "130–450", label: "Print-ready 6×9 pages (samples below)" },
        { value: "€10", label: "Pay per book — or down to €3.75/book" },
      ],
      source: "Measured on the real unretouched sample books shown below.",
    },
    comparison: {
      eyebrow: "Why switch",
      h2: "Stop stitching together half-products.",
      sub: "DraftToDone is for the publisher who wants the whole KDP product, not another tab in the prompt stack.",
      rows: [
        { label: "Starting point", manual: "Blank doc, prompt stack, design tabs", drafttodone: "One niche brief" },
        { label: "What you get", manual: "Text first; cover and metadata later", drafttodone: "Manuscript, wrap cover, metadata together" },
        { label: "Cost logic", manual: "Subscriptions plus hours", drafttodone: "Credits tied to finished books" },
        { label: "Best for", manual: "One book you want to craft manually", drafttodone: "Repeatable KDP catalog operations" },
      ],
    },
    tools: {
      eyebrow: "Free tools & guides",
      h2: "Plan your next book before you write a word.",
      sub: "Free calculators and in-depth guides — then open the app to generate the whole book.",
      items: [
        { title: "KDP royalty calculator", text: "Model ebook and paperback payouts before you set a price.", href: "/en/kdp-royalty-calculator" },
        { title: "AI book cover generator", text: "Front cover, spine and back — print-ready for KDP.", href: "/en/ai-book-cover-generator" },
        { title: "Free KDP interior formatter", text: "Turn your .docx into a print-ready 6 × 9 interior PDF in the browser.", href: "/en/kdp-interior-formatter" },
      ],
      blogTitle: "The publishing blog",
      blogText: "In-depth guides on KDP formatting, keywords, pricing, covers and the AI-content rules.",
      blogCta: "Read the blog",
      explore: "Explore",
    },
    faqHeading: "Questions, answered.",
    faq: [
      { q: "What is DraftToDone?", a: "DraftToDone is an AI book generator for Amazon KDP. From one brief it produces the whole book product — manuscript, 6×9 interior PDF, front and back cover, title, description and keywords — as KDP-sized files you review before uploading. A book takes about 30 minutes and costs €10, or less on subscription." },
      { q: "How is this different from ChatGPT?", a: "ChatGPT gives you text in a chat window. You still have to plan the chapters, keep them consistent, lay out a 6×9 interior, design a cover whose spine fits the page count, and write the listing. DraftToDone does that whole job from one brief: an editable Word manuscript, a print-ready interior PDF, a front cover plus the full KDP wrap, and the description, 7 keywords and 3 categories. You stay the editor." },
      { q: "Who is it for?", a: "People who run a catalog of books on Amazon KDP and want each new title to arrive as a complete package. If you want to craft one book by hand, line by line, a writing app will suit you better." },
      { q: "Is the writing good enough to sell?", a: "Judge for yourself: the sample book on this page is shown exactly as generated, not retouched. The engine plans the book before writing it, and fiction runs a story bible, continuity checks and review passes. That is why a book takes about 30 minutes, not a few minutes. You still read every book before you publish it." },
      { q: "Is the content allowed on Amazon KDP?", a: "DraftToDone is built around KDP content and AI-disclosure rules, and it invents a pen name rather than borrowing a real one; check that name yourself. Amazon can still reject a book, and you stay responsible for reviewing each book and disclosing AI use as KDP requires." },
      { q: "Do I own what I create, and can I sell it?", a: "Yes. Our terms transfer to you the rights DraftToDone holds in what is generated for your account. You publish from your own KDP account, so royalties go straight to you; DraftToDone never takes a cut of your sales. Two honest limits: AI output may not be exclusive, and in some countries, the US included, purely AI-generated text gets little or no copyright protection. Your own edits are the part you own most clearly." },
      { q: "What can I realistically expect to earn?", a: "We will not promise a number. Sales depend on your niche, cover, price and promotion, and a book can sell nothing. That is why we show full unretouched sample books instead of income forecasts. What we do promise is the package: a complete, reviewable KDP book from one brief." },
      { q: "How many books can I publish?", a: "One credit makes one complete book package. Buy credits outright at €10 a book with no subscription, or take the weekly plan for 2 books a week." },
    ],
    pricing: {
      eyebrow: "Pricing",
      h2: "Simple plans. Real books.",
      sub: "Start with one book at €10 (no subscription), or lower your cost per book if you publish regularly.",
      cta: "Start free preview",
      best: "Best to start",
      includes: ["Full editable manuscript (.docx)", "Print-ready 6×9 interior PDF", "Front cover + KDP wrap PDF", "Description, 7 keywords & 3 categories", "Invented pen name"],
      note: "One free preview per account: your title, promise, pen name and cover, no credit card. Cancel subscriptions anytime.",
      guarantee: "You only pay for finished books: the credit is spent when the book is done, so a failed generation costs you nothing.",
      plans: [
        { name: "Pay per book", price: "€10", period: "/ book", credits: "No subscription · buy 1 or 20 credits", perBook: "Credits never expire", highlight: true },
        { name: "Weekly", price: "€7.50", period: "/ book", credits: "€14.99 a week for 2 books", perBook: "For active catalog publishers", highlight: false },
        { name: "Yearly", price: "€3.75", period: "/ book", credits: "€390 a year for 104 books", perBook: "Half the weekly rate", highlight: false },
      ],
    },
    founding: {
      eyebrow: "Founding operators",
      h2: "The first 50 operators get built around.",
      sub: "I am taking a small first cohort so I can talk to every one of them. Founding operators get the lowest price DraftToDone will ever have, kept for as long as they stay, and their feedback decides what gets built next.",
      seats: "{left} of {total} seats left",
      includes: [
        "Founding price, locked for as long as you stay",
        "A direct line to me — not a support form",
        "Your requests go to the top of the roadmap",
        "The operator kit: review checklist, brief templates, metadata worksheet",
      ],
      playbookLine: "Not ready to talk pricing? Start with the playbook — the whole loop, free, no signup.",
      playbookCta: "Read the operator playbook",
    },
    cta: { h2: "One brief. One complete KDP book.", sub: "Open the app, enter a niche brief, and build the full package instead of babysitting five disconnected tools." },
    share: {
      line: "One brief. One complete KDP book. That is DraftToDone.",
      cta: "Share this line",
      text: "One brief. One complete KDP book. DraftToDone turns a niche idea into manuscript, cover, and KDP metadata.",
    },
    footer: "© 2026 DraftToDone.io. Built in public.",
  },
  fr: {
    meta: {
      title: `Générateur de livres IA pour Amazon KDP — ${SITE_NAME}`,
      description:
        "Une phrase, et un livre KDP complet en 30 minutes environ : manuscrit, PDF intérieur 6×9, couverture, fiche. Aperçu gratuit, puis 10 € le livre.",
    },
    nav: { blog: "Blog", pricing: "Tarifs", openApp: "Aperçu gratuit" },
    hero: {
      eyebrow: "Générateur de livres IA pour Amazon KDP",
      proof: {
        alt: "Silent Leverage : couverture, table des matières et première page du chapitre 1",
        caption: "Silent Leverage, 132 pages. Un vrai livre généré par DraftToDone à partir d'un seul brief, montré tel quel.",
        cta: "Feuilletez-le",
      },
      h1main: "Transformez une idée en livre",
      h1accent: "KDP complet.",
      h1test: { main: "Voyez le titre et la couverture de votre livre en une minute, gratuitement.", accent: "Recevez le livre entier en 30 minutes environ." },
      sub: "Pour les éditeurs KDP qui construisent un catalogue : DraftToDone génère le manuscrit, la couverture recto-verso, le titre, la description, les mots-clés et le nom de plume depuis un seul brief de niche.",
      subHighlight: "Conçu pour un workflow KDP relu. Vérifiez chaque manuscrit, couverture et fiche avant de soumettre.",
      microcopy: "Aperçu gratuit, sans carte bancaire · Un livre raté ne vous coûte rien · Annulable à tout moment · Dès 3,75 € le livre",
      chips: ["Manuscrit", "Couverture", "Quatrième", "Nom de plume inventé"],
      caption: "Un livre à la fois, ou deux par semaine. Relus avant chaque upload.",
      openApp: "Voir mon aperçu gratuit",
      brief: {
        label: "Une ou deux phrases : pour qui est le livre et ce qu'il lui promet.",
        placeholder: "Un guide pratique pour les ingénieurs logiciels introvertis qui veulent un meilleur salaire sans la conversation gênante…",
        submit: "Voir mon aperçu gratuit",
        examplesLabel: "Essayez :",
        examples: [
          "Un guide de 30 jours pour hôtes Airbnb qui veulent moins de mauvais avis",
          "Le potager en pots sur un petit balcon, pour grands débutants",
          "Un roman policier cosy dans une librairie au bord de la mer",
        ],
      },
    },
    origin: {
      eyebrow: "Pourquoi DraftToDone",
      h2: "Une chaîne éditoriale maîtrisée au lieu de cinq outils fragiles.",
      pre: "Publier un livre propre sur Amazon KDP obligeait jusqu'ici à bricoler",
      money: "cinq outils séparés",
      mid: "— un chat IA, un logiciel de mise en page, un outil de couverture, un tableur de mots-clés et une checklist — en espérant que le dos et les marges passent",
      ban: "la vérification KDP.",
      post: "J'ai construit DraftToDone pour exécuter toute la production depuis un seul brief : manuscrit structuré, PDF intérieur 6×9, couverture complète calculée sur le nombre exact de pages et fiche produit —",
      mrr: "prêt pour votre relecture finale.",
      sign: "Antoine — Fondateur, DraftToDone",
    },
    sample: {
      eyebrow: "Un vrai livre, pas une maquette",
      h2: "Un brief en entrée. Voici ce qui en est sorti.",
      sub: "Trois livres pratiques générés par DraftToDone, chacun à partir d'un seul brief de niche. Choisis-en un et feuillette-le : les pages sont montrées telles que générées, sans retouche.",
      wrapAlt: "Couverture KDP complète de Silent Leverage : texte de quatrième, tranche avec titre et auteur, et première de couverture crème avec une seule chaise de bureau sous le titre",
      wrapCaption: "Le PDF de couverture KDP de Silent Leverage : quatrième, tranche et première, calculés pour le nombre de pages",
      pages: [
        { src: "/sample/cover-v2.webp", alt: "Première de couverture de Silent Leverage, par Nathaniel Reed", caption: "Première de couverture" },
        { src: "/sample/page-7.webp", alt: "Page 7 du PDF intérieur : le début de l'introduction", caption: "Page 7, l'introduction" },
        { src: "/sample/page-13.webp", alt: "Page 13 du PDF intérieur : l'ouverture du chapitre 1", caption: "Page 13, le chapitre 1" },
      ],
      flip: {
        label: "Feuilletez un vrai livre",
        prev: "Page précédente",
        next: "Page suivante",
        counter: "Page {n} sur {total} montrées · {pages} dans le livre",
        shelf: "Choisis un livre",
        books: [
          {
            id: "silent-leverage",
            title: "Silent Leverage",
            meta: "Guide · 132 pages",
            pageCount: 132,
            cover: "/sample/cover-v2.webp",
            pages: [
          { src: "/sample/cover-v2.webp", caption: "Couverture", alt: "Silent Leverage — Couverture" },
          { src: "/sample/flip/p1.webp", caption: "Page de titre", alt: "Silent Leverage — Page de titre" },
          { src: "/sample/flip/p3.webp", caption: "Table des matières", alt: "Silent Leverage — Table des matières" },
          { src: "/sample/flip/p7.webp", caption: "Introduction, p. 7", alt: "Silent Leverage — Introduction, p. 7" },
          { src: "/sample/flip/p13.webp", caption: "Chapitre 1, p. 13", alt: "Silent Leverage — Chapitre 1, p. 13" },
          { src: "/sample/flip/p32.webp", caption: "Un exercice, p. 32", alt: "Silent Leverage — Un exercice, p. 32" },
          { src: "/sample/flip/p56.webp", caption: "Un script de négociation, p. 56", alt: "Silent Leverage — Un script de négociation, p. 56" },
          { src: "/sample/flip/p65.webp", caption: "Un script face au recruteur, p. 65", alt: "Silent Leverage — Un script face au recruteur, p. 65" },
          { src: "/sample/flip/p73.webp", caption: "Le résumé d'un chapitre, p. 73", alt: "Silent Leverage — Le résumé d'un chapitre, p. 73" },
          { src: "/sample/flip/p115.webp", caption: "Conclusion, p. 115", alt: "Silent Leverage — Conclusion, p. 115" },
            ],
          },
          {
            id: "twelve-paychecks",
            title: "Twelve Paychecks from Panic to Paid",
            meta: "Guide · 421 pages",
            pageCount: 421,
            cover: "/sample/twelve/cover.webp",
            pages: [
          { src: "/sample/twelve/cover.webp", caption: "Couverture", alt: "Twelve Paychecks from Panic to Paid — Couverture" },
          { src: "/sample/twelve/p1.webp", caption: "Page de titre", alt: "Twelve Paychecks from Panic to Paid — Page de titre" },
          { src: "/sample/twelve/p3.webp", caption: "Sommaire", alt: "Twelve Paychecks from Panic to Paid — Sommaire" },
          { src: "/sample/twelve/p8.webp", caption: "Introduction, p. 8", alt: "Twelve Paychecks from Panic to Paid — Introduction, p. 8" },
          { src: "/sample/twelve/p14.webp", caption: "Chapitre 1, p. 14", alt: "Twelve Paychecks from Panic to Paid — Chapitre 1, p. 14" },
          { src: "/sample/twelve/p17.webp", caption: "Les chiffres qui comptent, p. 17", alt: "Twelve Paychecks from Panic to Paid — Les chiffres qui comptent, p. 17" },
          { src: "/sample/twelve/p25.webp", caption: "L'inventaire des dettes, p. 25", alt: "Twelve Paychecks from Panic to Paid — L'inventaire des dettes, p. 25" },
          { src: "/sample/twelve/p156.webp", caption: "Méthode avalanche, exemple chiffré, p. 156", alt: "Twelve Paychecks from Panic to Paid — Méthode avalanche, exemple chiffré, p. 156" },
          { src: "/sample/twelve/p158.webp", caption: "Méthode boule de neige, mêmes cartes, p. 158", alt: "Twelve Paychecks from Panic to Paid — Méthode boule de neige, mêmes cartes, p. 158" },
            ],
          },
          {
            id: "six-herbs",
            title: "Six Herbs, One Sunny Sill",
            meta: "Guide · 437 pages",
            pageCount: 437,
            cover: "/sample/herbs/cover.webp",
            pages: [
          { src: "/sample/herbs/cover.webp", caption: "Couverture", alt: "Six Herbs, One Sunny Sill — Couverture" },
          { src: "/sample/herbs/p1.webp", caption: "Page de titre", alt: "Six Herbs, One Sunny Sill — Page de titre" },
          { src: "/sample/herbs/p3.webp", caption: "Sommaire", alt: "Six Herbs, One Sunny Sill — Sommaire" },
          { src: "/sample/herbs/p7.webp", caption: "Introduction, p. 7", alt: "Six Herbs, One Sunny Sill — Introduction, p. 7" },
          { src: "/sample/herbs/p102.webp", caption: "Observer sa fenêtre, p. 102", alt: "Six Herbs, One Sunny Sill — Observer sa fenêtre, p. 102" },
          { src: "/sample/herbs/p120.webp", caption: "L'audit de lumière, p. 120", alt: "Six Herbs, One Sunny Sill — L'audit de lumière, p. 120" },
          { src: "/sample/herbs/p121.webp", caption: "Un exemple chiffré, p. 121", alt: "Six Herbs, One Sunny Sill — Un exemple chiffré, p. 121" },
          { src: "/sample/herbs/p209.webp", caption: "Le rempotage, exemple, p. 209", alt: "Six Herbs, One Sunny Sill — Le rempotage, exemple, p. 209" },
          { src: "/sample/herbs/p262.webp", caption: "La fertilisation, p. 262", alt: "Six Herbs, One Sunny Sill — La fertilisation, p. 262" },
          { src: "/sample/herbs/p340.webp", caption: "Les quatre parasites, p. 340", alt: "Six Herbs, One Sunny Sill — Les quatre parasites, p. 340" },
            ],
          },
        ],
      },
      wall: { h3: "Quinze briefs, quinze couvertures", caption: "Chaque couverture est dessinée par DraftToDone à partir d'un brief d'une ligne, titre et nom de plume compris, montrée telle quelle. Des aperçus d'exemple, pas des livres publiés." },
      facts: ["PDF intérieur 6×9, prêt pour KDP", "Manuscrit Word modifiable", "Couverture + PDF KDP complet", "Description, 7 mots-clés, 3 catégories", "Nom de plume inventé"],
      note: "Cet exemple est en anglais ; DraftToDone écrit aussi en français. Le nom de plume a été inventé par le moteur. Relisez chaque livre avant de le publier.",
      cta: "Voir mon aperçu gratuit",
    },
    how: {
      eyebrow: "Comment ça marche",
      h2: "D'une phrase à un livre KDP terminé.",
      steps: [
        { title: "Écrivez votre brief", text: "Une ou deux phrases : pour qui est le livre et ce qu'il lui promet. C'est tout." },
        { title: "Voyez votre aperçu gratuit", text: "Titre, promesse, nom de plume et couverture en une minute environ. Sans carte bancaire." },
        { title: "Recevez le livre entier", text: "Abonnez-vous ou achetez le livre : manuscrit, PDF intérieur 6×9, couverture KDP complète et fiche arrivent en 30 minutes environ, écrits à partir de cet aperçu exact. Vous relisez, puis vous publiez." },
      ],
    },
    facts: {
      items: [
        { value: "≈ 1 min", label: "Aperçu gratuit : titre, promesse, nom de plume et couverture" },
        { value: "≈ 30 min", label: "Le pack livre complet, de 20 à 45 min" },
        { value: "130–450", label: "Pages 6×9 prêtes à imprimer (exemples ci-dessous)" },
        { value: "10 €", label: "À l'unité — ou dès 3,75 €/livre" },
      ],
      source: "Mesuré sur les vrais livres exemples non retouchés ci-dessous.",
    },
    comparison: {
      eyebrow: "Pourquoi changer",
      h2: "Arrêtez d'assembler des demi-produits.",
      sub: "DraftToDone s'adresse à l'éditeur qui veut tout le produit KDP, pas un onglet de plus dans une pile de prompts.",
      rows: [
        { label: "Point de départ", manual: "Page blanche, prompts, outils design", drafttodone: "Un brief de niche" },
        { label: "Résultat", manual: "Texte d'abord ; couverture et métadonnées ensuite", drafttodone: "Manuscrit, couverture complète et métadonnées ensemble" },
        { label: "Logique de coût", manual: "Abonnements plus heures de travail", drafttodone: "Crédits liés à des livres finis" },
        { label: "Idéal pour", manual: "Un livre à travailler manuellement", drafttodone: "Un catalogue KDP reproductible" },
      ],
    },
    tools: {
      eyebrow: "Outils & guides gratuits",
      h2: "Préparez votre prochain livre avant d'écrire un mot.",
      sub: "Des calculateurs gratuits et des guides détaillés — puis ouvrez l'app pour générer le livre entier.",
      items: [
        { title: "Calculateur de redevances KDP", text: "Modélisez les gains ebook et broché avant de fixer un prix.", href: "/fr/calculateur-redevances-kdp" },
        { title: "Générateur de couverture IA", text: "Première, dos et quatrième — prêts à imprimer pour KDP.", href: "/fr/generateur-couverture-livre-ia" },
        { title: "Formateur KDP gratuit", text: "Transformez votre .docx en PDF intérieur 6 × 9 prêt à imprimer, dans le navigateur.", href: "/fr/formateur-interieur-kdp" },
      ],
      blogTitle: "Le blog édition",
      blogText: "Des guides détaillés sur la mise en page KDP, les mots-clés, les prix, les couvertures et les règles IA.",
      blogCta: "Lire le blog",
      explore: "Découvrir",
    },
    faqHeading: "Vos questions, nos réponses.",
    faq: [
      { q: "Qu'est-ce que DraftToDone ?", a: "DraftToDone est un générateur de livres IA pour Amazon KDP. À partir d'un seul brief, il produit tout le produit livre — manuscrit, PDF intérieur 6×9, première et quatrième de couverture, titre, description et mots-clés — en fichiers aux dimensions KDP, à relire avant de les téléverser. Un livre prend environ 30 minutes et coûte 10 €, ou moins en abonnement." },
      { q: "Quelle différence avec ChatGPT ?", a: "ChatGPT vous donne du texte dans une fenêtre de chat. Il vous reste à bâtir le plan, garder les chapitres cohérents, mettre en page un intérieur 6×9, créer une couverture dont la tranche correspond au nombre de pages, et rédiger la fiche. DraftToDone fait tout ce travail à partir d'un seul brief : manuscrit Word modifiable, PDF intérieur prêt à imprimer, couverture plus la jaquette KDP complète, description, 7 mots-clés et 3 catégories. Vous restez l'éditeur." },
      { q: "Pour qui est-ce ?", a: "Pour ceux qui gèrent un catalogue de livres sur Amazon KDP et veulent que chaque nouveau titre arrive en pack complet. Si vous voulez façonner un seul livre à la main, ligne par ligne, un logiciel d'écriture vous conviendra mieux." },
      { q: "L'écriture est-elle assez bonne pour vendre ?", a: "Jugez vous-même : le livre exemple de cette page est montré tel que généré, sans retouche. Le moteur planifie le livre avant de l'écrire, et la fiction passe par une bible d'univers, des contrôles de continuité et des passes de relecture. C'est pour cela qu'un livre prend environ 30 minutes, pas quelques minutes. Vous relisez quand même chaque livre avant de le publier." },
      { q: "Le contenu est-il autorisé sur Amazon KDP ?", a: "DraftToDone est conçu autour des règles KDP de contenu et de divulgation IA, et il invente un nom de plume au lieu d'en emprunter un réel ; vérifiez ce nom vous-même. Amazon peut toujours refuser un livre, et vous restez responsable de relire chaque livre et de déclarer l'usage de l'IA comme l'exige KDP." },
      { q: "Les livres m'appartiennent-ils, et puis-je les vendre ?", a: "Oui. Nos CGV vous cèdent les droits dont DraftToDone dispose sur ce qui est généré pour votre compte. Vous publiez depuis votre propre compte KDP : les redevances vont directement chez vous, DraftToDone ne prend aucune commission sur vos ventes. Deux limites, honnêtement : un résultat d'IA peut ne pas être exclusif, et dans certains pays, dont les États-Unis, un texte entièrement généré par IA est peu ou pas protégé par le droit d'auteur. Vos propres corrections sont la part qui vous appartient le plus clairement." },
      { q: "Combien vais-je gagner, réalistement ?", a: "Nous ne promettrons pas de chiffre. Les ventes dépendent de la niche, de la couverture, du prix et de la promotion, et un livre peut ne rien vendre. C'est pourquoi nous montrons de vrais livres générés sans retouche plutôt que des promesses de revenus. Ce que nous promettons, c'est le pack : un livre KDP complet, à relire, à partir d'un seul brief." },
      { q: "Combien de livres puis-je publier ?", a: "1 crédit = 1 pack de livre complet. Achetez des crédits à l'unité, 10 € le livre sans abonnement, ou prenez l'offre hebdomadaire pour 2 livres par semaine." },
    ],
    pricing: {
      eyebrow: "Tarifs",
      h2: "Des offres simples. De vrais livres.",
      sub: "Commencez avec un livre à 10 € (sans abonnement), ou réduisez votre coût par livre si vous publiez régulièrement.",
      cta: "Démarrer l'aperçu gratuit",
      best: "Idéal pour débuter",
      includes: ["Manuscrit Word modifiable (.docx)", "PDF intérieur 6×9 prêt pour KDP", "Couverture + PDF complet KDP", "Description, 7 mots-clés & 3 catégories", "Nom de plume inventé"],
      note: "Un aperçu gratuit par compte : titre, promesse, nom de plume et couverture, sans carte bancaire. Annulable à tout moment.",
      guarantee: "Vous ne payez que des livres terminés : le crédit n'est débité qu'une fois le livre prêt, une génération ratée ne vous coûte rien.",
      plans: [
        { name: "À l'unité", price: "10 €", period: "/ livre", credits: "Sans abonnement · 1 ou 20 crédits", perBook: "Les crédits n'expirent pas", highlight: true },
        { name: "Hebdomadaire", price: "7,50 €", period: "/ livre", credits: "14,99 € par semaine pour 2 livres", perBook: "Pour les catalogues actifs", highlight: false },
        { name: "Annuel", price: "3,75 €", period: "/ livre", credits: "390 € par an pour 104 livres", perBook: "Moitié prix de l'hebdomadaire", highlight: false },
      ],
    },
    founding: {
      eyebrow: "Opérateurs fondateurs",
      h2: "Les 50 premiers opérateurs façonnent l'outil.",
      sub: "Je prends une première cohorte réduite pour pouvoir parler à chacun. Les opérateurs fondateurs obtiennent le prix le plus bas que DraftToDone aura jamais, conservé tant qu'ils restent, et ce sont leurs retours qui décident de la suite.",
      seats: "{left} places restantes sur {total}",
      includes: [
        "Le prix fondateur, bloqué tant que vous restez",
        "Une ligne directe avec moi — pas un formulaire de support",
        "Vos demandes passent en haut de la roadmap",
        "Le kit opérateur : checklist de relecture, modèles de brief, fiche métadonnées",
      ],
      playbookLine: "Pas encore prêt à parler tarifs ? Commencez par le playbook — toute la boucle, gratuite, sans inscription.",
      playbookCta: "Lire le playbook opérateur",
    },
    cta: { h2: "Un brief. Un livre KDP complet.", sub: "Ouvrez l'app, entrez une niche et construisez tout le pack au lieu de surveiller cinq outils séparés." },
    share: {
      line: "Un brief. Un livre KDP complet. Voilà DraftToDone.",
      cta: "Partager cette phrase",
      text: "Un brief. Un livre KDP complet. DraftToDone transforme une idée de niche en manuscrit, couverture et métadonnées KDP.",
    },
    footer: "© 2026 DraftToDone.io. Construit en public.",
  },
  it: {
    meta: {
      title: `Generatore di libri IA per Amazon KDP — ${SITE_NAME}`,
      description:
        "Una frase, e un libro KDP completo in circa 30 minuti: manoscritto, PDF interno 6×9, copertina, scheda. Anteprima gratis, poi 10 € a libro.",
    },
    nav: { blog: "Blog", pricing: "Prezzi", openApp: "Anteprima gratis" },
    hero: {
      eyebrow: "Generatore di libri IA per Amazon KDP",
      proof: {
        alt: "Silent Leverage: copertina, indice e prima pagina del capitolo 1",
        caption: "Silent Leverage, 132 pagine. Un libro vero generato da DraftToDone da un solo brief, mostrato così com'è.",
        cta: "Sfoglialo",
      },
      h1main: "Trasforma un'idea in un libro",
      h1accent: "KDP completo.",
      h1test: { main: "Guarda titolo e copertina del tuo libro in un minuto, gratis.", accent: "Ricevi il libro intero in circa 30 minuti." },
      sub: "DraftToDone genera manoscritto, copertina fronte-retro, titolo, descrizione, keyword e pseudonimo da un solo brief di nicchia.",
      subHighlight: "Pensato per un workflow KDP revisionabile. Controlla ogni manoscritto, copertina e scheda prima di inviare.",
      microcopy: "Anteprima gratuita · nessuna carta per iniziare · annulli quando vuoi · da 3,75 € a libro.",
      chips: ["Manoscritto", "Copertina", "Quarta di copertina", "Pseudonimo inventato"],
      caption: "Un libro alla volta, o due a settimana. Riletti prima di ogni upload.",
      openApp: "Vedi l'anteprima gratis",
      brief: {
        label: "Una o due frasi: per chi è il libro e cosa gli promette. I libri sono scritti in inglese o in francese.",
        placeholder: "A practical guide for introverted software engineers who want a higher salary without the awkward conversation…",
        submit: "Vedi l'anteprima gratis",
        examplesLabel: "Prova:",
        examples: [
          "A 30-day guide for short-term rental hosts who want fewer bad reviews",
          "Container gardening on a small city balcony, for complete beginners",
          "A cozy mystery novel set in a seaside bookshop",
        ],
      },
    },
    origin: {
      eyebrow: "Perché DraftToDone",
      h2: "Una pipeline controllata al posto di cinque tool fragili.",
      pre: "Pubblicare un libro curato su Amazon KDP significava finora combinare",
      money: "cinque strumenti separati",
      mid: "— una chat IA, un software di impaginazione, un tool per copertine, un foglio di keyword e una checklist — sperando che dorso e margini superassero",
      ban: "la verifica KDP.",
      post: "Ho creato DraftToDone per gestire l'intero ciclo produttivo da un solo brief: manoscritto strutturato, PDF interno 6×9, copertina completa calibrata sulle pagine e metadati —",
      mrr: "pronto per la tua revisione finale.",
      sign: "Antoine — Fondatore, DraftToDone",
    },
    sample: {
      eyebrow: "Un libro vero, non un mockup",
      h2: "È entrato un brief. È uscito questo.",
      sub: "Tre libri pratici generati da DraftToDone, ciascuno da un solo brief di nicchia. Scegline uno e sfoglialo: le pagine sono mostrate così come generate, senza ritocchi.",
      wrapAlt: "Copertina KDP completa di Silent Leverage: testo di quarta, dorso con titolo e autore, e prima di copertina color crema con una sola sedia da ufficio sotto il titolo",
      wrapCaption: "Il PDF di copertina KDP di Silent Leverage: quarta, dorso e prima, calcolati sul numero di pagine",
      pages: [
        { src: "/sample/cover-v2.webp", alt: "Prima di copertina di Silent Leverage, di Nathaniel Reed", caption: "Prima di copertina" },
        { src: "/sample/page-7.webp", alt: "Pagina 7 del PDF interno: l'inizio dell'introduzione", caption: "Pagina 7, l'introduzione" },
        { src: "/sample/page-13.webp", alt: "Pagina 13 del PDF interno: l'apertura del capitolo 1", caption: "Pagina 13, il capitolo 1" },
      ],
      flip: {
        label: "Sfoglia un libro vero",
        prev: "Pagina precedente",
        next: "Pagina successiva",
        counter: "Pagina {n} di {total} mostrate · {pages} nel libro",
        shelf: "Scegli un libro",
        books: [
          {
            id: "silent-leverage",
            title: "Silent Leverage",
            meta: "Guida · 132 pagine",
            pageCount: 132,
            cover: "/sample/cover-v2.webp",
            pages: [
          { src: "/sample/cover-v2.webp", caption: "Copertina", alt: "Silent Leverage — Copertina" },
          { src: "/sample/flip/p1.webp", caption: "Frontespizio", alt: "Silent Leverage — Frontespizio" },
          { src: "/sample/flip/p3.webp", caption: "Indice", alt: "Silent Leverage — Indice" },
          { src: "/sample/flip/p7.webp", caption: "Introduzione, p. 7", alt: "Silent Leverage — Introduzione, p. 7" },
          { src: "/sample/flip/p13.webp", caption: "Capitolo 1, p. 13", alt: "Silent Leverage — Capitolo 1, p. 13" },
          { src: "/sample/flip/p32.webp", caption: "Un esercizio, p. 32", alt: "Silent Leverage — Un esercizio, p. 32" },
          { src: "/sample/flip/p56.webp", caption: "Uno script di negoziazione, p. 56", alt: "Silent Leverage — Uno script di negoziazione, p. 56" },
          { src: "/sample/flip/p65.webp", caption: "Uno script per il recruiter, p. 65", alt: "Silent Leverage — Uno script per il recruiter, p. 65" },
          { src: "/sample/flip/p73.webp", caption: "Il riassunto di un capitolo, p. 73", alt: "Silent Leverage — Il riassunto di un capitolo, p. 73" },
          { src: "/sample/flip/p115.webp", caption: "Conclusione, p. 115", alt: "Silent Leverage — Conclusione, p. 115" },
            ],
          },
          {
            id: "twelve-paychecks",
            title: "Twelve Paychecks from Panic to Paid",
            meta: "Guida · 421 pagine",
            pageCount: 421,
            cover: "/sample/twelve/cover.webp",
            pages: [
          { src: "/sample/twelve/cover.webp", caption: "Copertina", alt: "Twelve Paychecks from Panic to Paid — Copertina" },
          { src: "/sample/twelve/p1.webp", caption: "Frontespizio", alt: "Twelve Paychecks from Panic to Paid — Frontespizio" },
          { src: "/sample/twelve/p3.webp", caption: "Indice", alt: "Twelve Paychecks from Panic to Paid — Indice" },
          { src: "/sample/twelve/p8.webp", caption: "Introduzione, p. 8", alt: "Twelve Paychecks from Panic to Paid — Introduzione, p. 8" },
          { src: "/sample/twelve/p14.webp", caption: "Capitolo 1, p. 14", alt: "Twelve Paychecks from Panic to Paid — Capitolo 1, p. 14" },
          { src: "/sample/twelve/p17.webp", caption: "I numeri che contano, p. 17", alt: "Twelve Paychecks from Panic to Paid — I numeri che contano, p. 17" },
          { src: "/sample/twelve/p25.webp", caption: "L'inventario dei debiti, p. 25", alt: "Twelve Paychecks from Panic to Paid — L'inventario dei debiti, p. 25" },
          { src: "/sample/twelve/p156.webp", caption: "Metodo valanga, esempio con i numeri, p. 156", alt: "Twelve Paychecks from Panic to Paid — Metodo valanga, esempio con i numeri, p. 156" },
          { src: "/sample/twelve/p158.webp", caption: "Metodo palla di neve, stesse carte, p. 158", alt: "Twelve Paychecks from Panic to Paid — Metodo palla di neve, stesse carte, p. 158" },
            ],
          },
          {
            id: "six-herbs",
            title: "Six Herbs, One Sunny Sill",
            meta: "Guida · 437 pagine",
            pageCount: 437,
            cover: "/sample/herbs/cover.webp",
            pages: [
          { src: "/sample/herbs/cover.webp", caption: "Copertina", alt: "Six Herbs, One Sunny Sill — Copertina" },
          { src: "/sample/herbs/p1.webp", caption: "Frontespizio", alt: "Six Herbs, One Sunny Sill — Frontespizio" },
          { src: "/sample/herbs/p3.webp", caption: "Indice", alt: "Six Herbs, One Sunny Sill — Indice" },
          { src: "/sample/herbs/p7.webp", caption: "Introduzione, p. 7", alt: "Six Herbs, One Sunny Sill — Introduzione, p. 7" },
          { src: "/sample/herbs/p102.webp", caption: "Studiare la finestra, p. 102", alt: "Six Herbs, One Sunny Sill — Studiare la finestra, p. 102" },
          { src: "/sample/herbs/p120.webp", caption: "L'audit della luce, p. 120", alt: "Six Herbs, One Sunny Sill — L'audit della luce, p. 120" },
          { src: "/sample/herbs/p121.webp", caption: "Un esempio pratico, p. 121", alt: "Six Herbs, One Sunny Sill — Un esempio pratico, p. 121" },
          { src: "/sample/herbs/p209.webp", caption: "Il rinvaso, esempio, p. 209", alt: "Six Herbs, One Sunny Sill — Il rinvaso, esempio, p. 209" },
          { src: "/sample/herbs/p262.webp", caption: "La concimazione, p. 262", alt: "Six Herbs, One Sunny Sill — La concimazione, p. 262" },
          { src: "/sample/herbs/p340.webp", caption: "I quattro parassiti, p. 340", alt: "Six Herbs, One Sunny Sill — I quattro parassiti, p. 340" },
            ],
          },
        ],
      },
      wall: { h3: "Quindici brief, quindici copertine", caption: "Ogni copertina è disegnata da DraftToDone a partire da un brief di una riga, titolo e pseudonimo compresi, mostrata così com'è. Anteprime di esempio, non libri pubblicati." },
      facts: ["PDF interno 6×9, pronto per KDP", "Manoscritto Word modificabile", "Copertina + PDF KDP completo", "Descrizione, 7 keyword, 3 categorie", "Pseudonimo inventato"],
      note: "Questo esempio è in inglese. Lo pseudonimo è stato inventato dal motore. Rileggi ogni libro prima di pubblicarlo.",
      cta: "Vedi l'anteprima gratis",
    },
    how: {
      eyebrow: "Come funziona",
      h2: "Da una frase a un libro KDP finito.",
      steps: [
        { title: "Scrivi il tuo brief", text: "Una o due frasi: per chi è il libro e cosa gli promette. Tutto qui." },
        { title: "Guarda l'anteprima gratuita", text: "Titolo, promessa, pseudonimo e copertina in circa un minuto. Senza carta." },
        { title: "Ricevi il libro intero", text: "Abbonati o compra il libro: manoscritto, PDF interno 6×9, copertina KDP completa e scheda arrivano in circa 30 minuti, scritti da quell'anteprima esatta. Rileggi, poi pubblichi." },
      ],
    },
    facts: {
      items: [
        { value: "≈ 1 min", label: "Anteprima gratuita: titolo, promessa, pseudonimo e copertina" },
        { value: "≈ 30 min", label: "Il pacchetto libro completo, da 20 a 45 min" },
        { value: "130–450", label: "Pagine 6×9 pronte per la stampa (esempi sotto)" },
        { value: "10 €", label: "A libro — o fino a 3,75 €/libro" },
      ],
      source: "Misurato sui libri d'esempio non ritoccati mostrati sotto.",
    },
    comparison: {
      eyebrow: "Perché cambiare",
      h2: "Smetti di assemblare mezzi prodotti.",
      sub: "DraftToDone è per chi vuole l'intero prodotto KDP, non un'altra tab nella pila di prompt.",
      rows: [
        { label: "Punto di partenza", manual: "Documento vuoto, prompt, tool design", drafttodone: "Un brief di nicchia" },
        { label: "Cosa ottieni", manual: "Prima testo; copertina e metadati dopo", drafttodone: "Manoscritto, copertina completa e metadati insieme" },
        { label: "Logica di costo", manual: "Abbonamenti più ore di lavoro", drafttodone: "Crediti legati a libri finiti" },
        { label: "Ideale per", manual: "Un libro da creare manualmente", drafttodone: "Operazioni KDP ripetibili a catalogo" },
      ],
    },
    tools: {
      eyebrow: "Strumenti e guide gratuiti",
      h2: "Pianifica il tuo prossimo libro prima di scrivere una parola.",
      sub: "Calcolatori gratuiti e guide approfondite — poi apri l'app per generare l'intero libro.",
      items: [
        { title: "Calcolatore royalty KDP", text: "Modella i guadagni ebook e cartaceo prima di fissare un prezzo.", href: "/it/calcolatore-royalty-kdp" },
        { title: "Generatore di copertine IA", text: "Fronte, dorso e retro — pronti per la stampa su KDP.", href: "/it/generatore-copertine-libri-ia" },
        { title: "Formattatore KDP gratuito", text: "Trasforma il tuo .docx in un PDF interno 6 × 9 pronto per la stampa, nel browser.", href: "/it/formattatore-interno-kdp" },
      ],
      blogTitle: "Il blog di editoria",
      blogText: "Guide approfondite su impaginazione KDP, keyword, prezzi, copertine e regole sui contenuti IA.",
      blogCta: "Leggi il blog",
      explore: "Scopri",
    },
    faqHeading: "Le tue domande, le nostre risposte.",
    faq: [
      { q: "Cos'è DraftToDone?", a: "DraftToDone è un generatore di libri IA per Amazon KDP. Da un solo brief produce l'intero prodotto libro — manoscritto, PDF interno 6×9, copertina anteriore e posteriore, titolo, descrizione e keyword — in file nei formati KDP, da rivedere prima del caricamento. Un libro richiede circa 30 minuti e costa 10 €, o meno in abbonamento." },
      { q: "Che differenza c'è con ChatGPT?", a: "ChatGPT ti dà del testo in una finestra di chat. Ti resta da costruire la struttura, tenere coerenti i capitoli, impaginare un interno 6×9, creare una copertina con il dorso adatto al numero di pagine e scrivere la scheda. DraftToDone fa tutto questo da un solo brief: manoscritto Word modificabile, PDF interno pronto per la stampa, copertina più la sovraccoperta KDP completa, descrizione, 7 parole chiave e 3 categorie. L'editore resti tu." },
      { q: "Per chi è?", a: "Per chi gestisce un catalogo di libri su Amazon KDP e vuole che ogni nuovo titolo arrivi come pacchetto completo. Se vuoi scrivere un solo libro a mano, riga per riga, un'app di scrittura ti servirà meglio." },
      { q: "La scrittura è abbastanza buona da vendere?", a: "Giudica tu: il libro d'esempio in questa pagina è mostrato così come è stato generato, senza ritocchi. Il motore pianifica il libro prima di scriverlo, e la narrativa passa per una bibbia della storia, controlli di continuità e passaggi di revisione. Per questo un libro richiede circa 30 minuti, non pochi minuti. Rileggi comunque ogni libro prima di pubblicarlo." },
      { q: "Il contenuto è ammesso su Amazon KDP?", a: "DraftToDone è costruito attorno alle regole KDP su contenuti e divulgazione dell'IA, e inventa uno pseudonimo invece di prenderne uno reale; controlla tu quel nome. Amazon può comunque rifiutare un libro, e resti responsabile di rivedere ogni libro e dichiarare l'uso dell'IA come richiede KDP." },
      { q: "I libri sono miei e posso venderli?", a: "Sì. Le nostre condizioni ti cedono i diritti che DraftToDone detiene su ciò che viene generato per il tuo account. Pubblichi dal tuo account KDP, quindi le royalty vanno direttamente a te; DraftToDone non prende commissioni sulle tue vendite. Due limiti, onestamente: un risultato dell'IA può non essere esclusivo, e in alcuni paesi, Stati Uniti compresi, un testo interamente generato dall'IA ha poca o nessuna tutela del diritto d'autore. Le tue modifiche sono la parte che ti appartiene più chiaramente." },
      { q: "Quanto posso guadagnare, realisticamente?", a: "Non promettiamo cifre. Le vendite dipendono da nicchia, copertina, prezzo e promozione, e un libro può non vendere nulla. Per questo mostriamo libri completi non ritoccati invece di previsioni di guadagno. Quello che promettiamo è il pacchetto: un libro KDP completo, da rivedere, da un solo brief." },
      { q: "Quanti libri posso pubblicare?", a: "1 credito = 1 pacchetto libro completo. Compra crediti singoli a 10 € a libro senza abbonamento, oppure prendi il piano settimanale per 2 libri a settimana." },
    ],
    pricing: {
      eyebrow: "Prezzi",
      h2: "Piani semplici. Libri veri.",
      sub: "Inizia con un libro a 10 € (senza abbonamento), oppure riduci il costo per libro se pubblichi con regolarità.",
      cta: "Avvia anteprima gratis",
      best: "Ideale per iniziare",
      includes: ["Manoscritto Word modificabile (.docx)", "PDF interno 6×9 pronto per KDP", "Copertina + PDF KDP completo", "Descrizione, 7 keyword e 3 categorie", "Pseudonimo inventato"],
      note: "Un'anteprima gratuita per account: titolo, promessa, pseudonimo e copertina, senza carta. Annulli quando vuoi.",
      guarantee: "Paghi solo libri finiti: il credito si spende quando il libro è pronto, una generazione fallita non ti costa nulla.",
      plans: [
        { name: "A libro", price: "10 €", period: "/ libro", credits: "Senza abbonamento · 1 o 20 crediti", perBook: "I crediti non scadono", highlight: true },
        { name: "Settimanale", price: "7,50 €", period: "/ libro", credits: "14,99 € a settimana per 2 libri", perBook: "Per cataloghi attivi", highlight: false },
        { name: "Annuale", price: "3,75 €", period: "/ libro", credits: "390 € all'anno per 104 libri", perBook: "Metà del prezzo settimanale", highlight: false },
      ],
    },
    founding: {
      eyebrow: "Operatori fondatori",
      h2: "I primi 50 operatori danno forma allo strumento.",
      sub: "Prendo una prima coorte ristretta per poter parlare con ognuno. Gli operatori fondatori ottengono il prezzo più basso che DraftToDone avrà mai, mantenuto finché restano, e sono i loro riscontri a decidere cosa viene costruito dopo.",
      seats: "{left} posti liberi su {total}",
      includes: [
        "Il prezzo fondatore, bloccato finché resti",
        "Una linea diretta con me — non un modulo di assistenza",
        "Le tue richieste vanno in cima alla roadmap",
        "Il kit operatore: checklist di revisione, modelli di brief, scheda metadati",
      ],
      playbookLine: "Non ancora pronto a parlare di prezzi? Parti dal playbook — tutto il ciclo, gratis, senza registrazione.",
      playbookCta: "Leggi il playbook operatore",
    },
    cta: { h2: "Un brief. Un libro KDP completo.", sub: "Apri l'app, inserisci una nicchia e costruisci tutto il pacchetto invece di sorvegliare cinque tool separati." },
    share: {
      line: "Un brief. Un libro KDP completo. Questo è DraftToDone.",
      cta: "Condividi la frase",
      text: "Un brief. Un libro KDP completo. DraftToDone trasforma un'idea di nicchia in manoscritto, copertina e metadati KDP.",
    },
    footer: "© 2026 DraftToDone.io. Costruito in pubblico.",
  },
  de: {
    meta: {
      title: `KI-Buchgenerator für Amazon KDP — ${SITE_NAME}`,
      description:
        "Ein Satz, und in etwa 30 Minuten ein komplettes KDP-Buch: Manuskript, 6×9-Innen-PDF, Umschlag, Listing. Gratis-Vorschau, dann 10 € pro Buch.",
    },
    nav: { blog: "Blog", pricing: "Preise", openApp: "Gratis-Vorschau" },
    hero: {
      eyebrow: "KI-Buchgenerator für Amazon KDP",
      proof: {
        alt: "Silent Leverage: Cover, Inhaltsverzeichnis und erste Seite von Kapitel 1",
        caption: "Silent Leverage, 132 Seiten. Ein echtes Buch, von DraftToDone aus einem einzigen Brief erzeugt, unverändert gezeigt.",
        cta: "Durchblättern",
      },
      h1main: "Mach aus einer Idee ein",
      h1accent: "komplettes KDP-Buch.",
      h1test: { main: "Sieh Titel und Cover deines Buchs in einer Minute, gratis.", accent: "Erhalte das ganze Buch in etwa 30 Minuten." },
      sub: "DraftToDone erzeugt Manuskript, Vorder- und Rückcover, Titel, Beschreibung, Keywords und Autorennamen aus einem einzigen Nischenbrief.",
      subHighlight: "Gebaut für einen prüfbaren KDP-Workflow. Prüfe jedes Manuskript, Cover und Listing vor dem Einreichen.",
      microcopy: "Gratis-Vorschau · keine Kreditkarte zum Start · jederzeit kündbar · ab 3,75 € pro Buch.",
      chips: ["Manuskript", "Cover", "Rückseite", "Erfundener Autorname"],
      caption: "Ein Buch nach dem anderen, oder zwei pro Woche. Vor jedem Upload geprüft.",
      openApp: "Gratis-Vorschau ansehen",
      brief: {
        label: "Ein oder zwei Sätze: Für wen ist das Buch und was verspricht es? Bücher werden auf Englisch oder Französisch geschrieben.",
        placeholder: "A practical guide for introverted software engineers who want a higher salary without the awkward conversation…",
        submit: "Gratis-Vorschau ansehen",
        examplesLabel: "Probieren:",
        examples: [
          "A 30-day guide for short-term rental hosts who want fewer bad reviews",
          "Container gardening on a small city balcony, for complete beginners",
          "A cozy mystery novel set in a seaside bookshop",
        ],
      },
    },
    origin: {
      eyebrow: "Warum DraftToDone",
      h2: "Eine kontrollierte Pipeline statt fünf fragiler Tools.",
      pre: "Ein sauberes Buch auf Amazon KDP zu veröffentlichen bedeutete bisher,",
      money: "fünf getrennte Tools",
      mid: "zusammenzuflicken — einen KI-Chat, ein Satzprogramm, ein Cover-Tool, eine Keyword-Tabelle und eine Checkliste — und zu hoffen, dass Buchrücken und Ränder",
      ban: "die KDP-Prüfung bestehen.",
      post: "Ich habe DraftToDone gebaut, um die gesamte Produktion aus einem einzigen Brief laufen zu lassen: strukturiertes Manuskript, 6×9-Innen-PDF, vollständiges Cover passend zur Seitenzahl und Metadaten —",
      mrr: "bereit für dein finales Lektorat.",
      sign: "Antoine — Gründer, DraftToDone",
    },
    sample: {
      eyebrow: "Ein echtes Buch, kein Mockup",
      h2: "Ein Briefing hinein. Das kam heraus.",
      sub: "Drei Ratgeber, die DraftToDone aus je einem einzigen Nischen-Briefing erzeugt hat. Such dir einen aus und blättere darin: Die Seiten werden so gezeigt, wie sie erzeugt wurden, ohne Nachbearbeitung.",
      wrapAlt: "Vollständiges KDP-Taschenbuchcover von Silent Leverage: Rückseitentext, Buchrücken mit Titel und Autor und eine cremefarbene Vorderseite mit einem einzelnen Bürostuhl unter dem Titel",
      wrapCaption: "Das KDP-Cover-PDF von Silent Leverage: Rückseite, Buchrücken und Vorderseite, passend zur Seitenzahl",
      pages: [
        { src: "/sample/cover-v2.webp", alt: "Vorderseite von Silent Leverage, von Nathaniel Reed", caption: "Vorderseite" },
        { src: "/sample/page-7.webp", alt: "Seite 7 des Innenteil-PDFs: der Anfang der Einleitung", caption: "Seite 7, die Einleitung" },
        { src: "/sample/page-13.webp", alt: "Seite 13 des Innenteil-PDFs: die Eröffnungsseite von Kapitel 1", caption: "Seite 13, Kapitel 1" },
      ],
      flip: {
        label: "Blättere in einem echten Buch",
        prev: "Vorherige Seite",
        next: "Nächste Seite",
        counter: "Seite {n} von {total} gezeigt · {pages} im Buch",
        shelf: "Buch wählen",
        books: [
          {
            id: "silent-leverage",
            title: "Silent Leverage",
            meta: "Ratgeber · 132 Seiten",
            pageCount: 132,
            cover: "/sample/cover-v2.webp",
            pages: [
          { src: "/sample/cover-v2.webp", caption: "Cover", alt: "Silent Leverage — Cover" },
          { src: "/sample/flip/p1.webp", caption: "Titelseite", alt: "Silent Leverage — Titelseite" },
          { src: "/sample/flip/p3.webp", caption: "Inhaltsverzeichnis", alt: "Silent Leverage — Inhaltsverzeichnis" },
          { src: "/sample/flip/p7.webp", caption: "Einleitung, S. 7", alt: "Silent Leverage — Einleitung, S. 7" },
          { src: "/sample/flip/p13.webp", caption: "Kapitel 1, S. 13", alt: "Silent Leverage — Kapitel 1, S. 13" },
          { src: "/sample/flip/p32.webp", caption: "Eine Übung, S. 32", alt: "Silent Leverage — Eine Übung, S. 32" },
          { src: "/sample/flip/p56.webp", caption: "Ein Verhandlungsskript, S. 56", alt: "Silent Leverage — Ein Verhandlungsskript, S. 56" },
          { src: "/sample/flip/p65.webp", caption: "Ein Recruiter-Skript, S. 65", alt: "Silent Leverage — Ein Recruiter-Skript, S. 65" },
          { src: "/sample/flip/p73.webp", caption: "Eine Kapitelzusammenfassung, S. 73", alt: "Silent Leverage — Eine Kapitelzusammenfassung, S. 73" },
          { src: "/sample/flip/p115.webp", caption: "Schluss, S. 115", alt: "Silent Leverage — Schluss, S. 115" },
            ],
          },
          {
            id: "twelve-paychecks",
            title: "Twelve Paychecks from Panic to Paid",
            meta: "Ratgeber · 421 Seiten",
            pageCount: 421,
            cover: "/sample/twelve/cover.webp",
            pages: [
          { src: "/sample/twelve/cover.webp", caption: "Vorderseite", alt: "Twelve Paychecks from Panic to Paid — Vorderseite" },
          { src: "/sample/twelve/p1.webp", caption: "Titelseite", alt: "Twelve Paychecks from Panic to Paid — Titelseite" },
          { src: "/sample/twelve/p3.webp", caption: "Inhaltsverzeichnis", alt: "Twelve Paychecks from Panic to Paid — Inhaltsverzeichnis" },
          { src: "/sample/twelve/p8.webp", caption: "Einleitung, S. 8", alt: "Twelve Paychecks from Panic to Paid — Einleitung, S. 8" },
          { src: "/sample/twelve/p14.webp", caption: "Kapitel 1, S. 14", alt: "Twelve Paychecks from Panic to Paid — Kapitel 1, S. 14" },
          { src: "/sample/twelve/p17.webp", caption: "Die Zahlen, die zählen, S. 17", alt: "Twelve Paychecks from Panic to Paid — Die Zahlen, die zählen, S. 17" },
          { src: "/sample/twelve/p25.webp", caption: "Deine Schuldenübersicht, S. 25", alt: "Twelve Paychecks from Panic to Paid — Deine Schuldenübersicht, S. 25" },
          { src: "/sample/twelve/p156.webp", caption: "Lawinenmethode, durchgerechnet, S. 156", alt: "Twelve Paychecks from Panic to Paid — Lawinenmethode, durchgerechnet, S. 156" },
          { src: "/sample/twelve/p158.webp", caption: "Schneeballmethode, dieselben Karten, S. 158", alt: "Twelve Paychecks from Panic to Paid — Schneeballmethode, dieselben Karten, S. 158" },
            ],
          },
          {
            id: "six-herbs",
            title: "Six Herbs, One Sunny Sill",
            meta: "Ratgeber · 437 Seiten",
            pageCount: 437,
            cover: "/sample/herbs/cover.webp",
            pages: [
          { src: "/sample/herbs/cover.webp", caption: "Cover", alt: "Six Herbs, One Sunny Sill — Cover" },
          { src: "/sample/herbs/p1.webp", caption: "Titelseite", alt: "Six Herbs, One Sunny Sill — Titelseite" },
          { src: "/sample/herbs/p3.webp", caption: "Inhaltsverzeichnis", alt: "Six Herbs, One Sunny Sill — Inhaltsverzeichnis" },
          { src: "/sample/herbs/p7.webp", caption: "Einleitung, S. 7", alt: "Six Herbs, One Sunny Sill — Einleitung, S. 7" },
          { src: "/sample/herbs/p102.webp", caption: "Das Fenster ausmessen, S. 102", alt: "Six Herbs, One Sunny Sill — Das Fenster ausmessen, S. 102" },
          { src: "/sample/herbs/p120.webp", caption: "Das Lichtaudit, S. 120", alt: "Six Herbs, One Sunny Sill — Das Lichtaudit, S. 120" },
          { src: "/sample/herbs/p121.webp", caption: "Ein Praxisbeispiel, S. 121", alt: "Six Herbs, One Sunny Sill — Ein Praxisbeispiel, S. 121" },
          { src: "/sample/herbs/p209.webp", caption: "Umtopfen, Beispiel, S. 209", alt: "Six Herbs, One Sunny Sill — Umtopfen, Beispiel, S. 209" },
          { src: "/sample/herbs/p262.webp", caption: "Düngen, S. 262", alt: "Six Herbs, One Sunny Sill — Düngen, S. 262" },
          { src: "/sample/herbs/p340.webp", caption: "Die vier Schädlinge, S. 340", alt: "Six Herbs, One Sunny Sill — Die vier Schädlinge, S. 340" },
            ],
          },
        ],
      },
      wall: { h3: "Fünfzehn Briefings, fünfzehn Cover", caption: "Jedes Cover hat DraftToDone aus einem einzeiligen Nischen-Briefing gezeichnet, Titel und Pseudonym inklusive, unverändert gezeigt. Beispielvorschauen, keine veröffentlichten Bücher." },
      facts: ["6×9-Innenteil-PDF, bereit für KDP", "Bearbeitbares Word-Manuskript", "Cover + vollständiges KDP-PDF", "Beschreibung, 7 Keywords, 3 Kategorien", "Erfundenes Pseudonym"],
      note: "Dieses Beispiel ist auf Englisch. Das Pseudonym hat die Engine erfunden. Prüfen Sie jedes Buch, bevor Sie es veröffentlichen.",
      cta: "Gratis-Vorschau ansehen",
    },
    how: {
      eyebrow: "So funktioniert's",
      h2: "Von einem Satz zum fertigen KDP-Buch.",
      steps: [
        { title: "Schreib deinen Brief", text: "Ein oder zwei Sätze: für wen das Buch ist und was es verspricht. Mehr braucht es nicht." },
        { title: "Sieh deine Gratis-Vorschau", text: "Titel, Versprechen, Autorenname und Cover in etwa einer Minute. Ohne Kreditkarte." },
        { title: "Erhalte das ganze Buch", text: "Abonniere oder kaufe das Buch: Manuskript, 6×9-Innen-PDF, vollständiges KDP-Cover und Produkttext kommen in etwa 30 Minuten, geschrieben aus genau dieser Vorschau. Du prüfst, dann veröffentlichst du." },
      ],
    },
    facts: {
      items: [
        { value: "≈ 1 Min.", label: "Gratis-Vorschau: Titel, Versprechen, Autorenname und Cover" },
        { value: "≈ 30 Min.", label: "Das komplette Buchpaket, 20 bis 45 Min." },
        { value: "130–450", label: "Druckfertige 6×9-Seiten (Beispiele unten)" },
        { value: "10 €", label: "Pro Buch — oder ab 3,75 €/Buch" },
      ],
      source: "Gemessen an den unbearbeiteten Beispielbüchern unten.",
    },
    comparison: {
      eyebrow: "Warum wechseln",
      h2: "Hör auf, halbe Produkte zusammenzukleben.",
      sub: "DraftToDone ist für Publisher, die das ganze KDP-Produkt wollen, nicht noch einen Tab im Prompt-Stapel.",
      rows: [
        { label: "Startpunkt", manual: "Leeres Dokument, Prompts, Design-Tools", drafttodone: "Ein Nischenbrief" },
        { label: "Ergebnis", manual: "Erst Text; Cover und Metadaten später", drafttodone: "Manuskript, komplettes Cover und Metadaten zusammen" },
        { label: "Kostenlogik", manual: "Abos plus Arbeitsstunden", drafttodone: "Credits für fertige Bücher" },
        { label: "Am besten für", manual: "Ein Buch, das du manuell bauen willst", drafttodone: "Wiederholbare KDP-Katalogarbeit" },
      ],
    },
    tools: {
      eyebrow: "Kostenlose Tools und Guides",
      h2: "Plane dein nächstes Buch, bevor du ein Wort schreibst.",
      sub: "Kostenlose Rechner und ausführliche Guides — dann öffne die App, um das ganze Buch zu erzeugen.",
      items: [
        { title: "KDP-Tantiemen-Rechner", text: "Modelliere Ebook- und Taschenbuch-Erlöse, bevor du einen Preis festlegst.", href: "/de/kdp-tantiemen-rechner" },
        { title: "KI-Buchcover-Generator", text: "Vorderseite, Rücken und Rückseite — druckfertig für KDP.", href: "/de/ki-buchcover-generator" },
        { title: "Kostenloser KDP-Formatierer", text: "Verwandle deine .docx im Browser in ein druckfertiges 6 × 9 Innenteil-PDF.", href: "/de/kdp-innenteil-formatierer" },
      ],
      blogTitle: "Der Publishing-Blog",
      blogText: "Ausführliche Guides zu KDP-Formatierung, Keywords, Preisen, Covern und den KI-Regeln.",
      blogCta: "Blog lesen",
      explore: "Entdecken",
    },
    faqHeading: "Deine Fragen, beantwortet.",
    faq: [
      { q: "Was ist DraftToDone?", a: "DraftToDone ist ein KI-Buchgenerator für Amazon KDP. Aus einem einzigen Brief entsteht das ganze Buchprodukt — Manuskript, 6×9-Innen-PDF, Vorder- und Rückseite, Titel, Beschreibung und Keywords — als Dateien in KDP-Maßen, die du vor dem Upload prüfst. Ein Buch dauert etwa 30 Minuten und kostet 10 €, im Abo weniger." },
      { q: "Was ist anders als bei ChatGPT?", a: "ChatGPT gibt dir Text in einem Chatfenster. Du musst noch die Gliederung bauen, die Kapitel stimmig halten, ein 6×9-Innenlayout setzen, ein Cover gestalten, dessen Buchrücken zur Seitenzahl passt, und den Produkttext schreiben. DraftToDone erledigt das alles aus einem Brief: bearbeitbares Word-Manuskript, druckfertiges Innen-PDF, Cover plus vollständiger KDP-Umschlag, Beschreibung, 7 Keywords und 3 Kategorien. Du bleibst der Lektor." },
      { q: "Für wen ist es?", a: "Für alle, die einen Buchkatalog auf Amazon KDP betreiben und jeden neuen Titel als komplettes Paket bekommen wollen. Wer ein einziges Buch Zeile für Zeile von Hand schreiben will, ist mit einer Schreib-App besser bedient." },
      { q: "Ist der Text gut genug zum Verkaufen?", a: "Urteile selbst: Das Beispielbuch auf dieser Seite ist so gezeigt, wie es erzeugt wurde, ohne Nachbearbeitung. Die Engine plant das Buch, bevor sie es schreibt, und Romane durchlaufen eine Story-Bibel, Kontinuitätsprüfungen und Überarbeitungsdurchgänge. Deshalb dauert ein Buch etwa 30 Minuten, nicht ein paar Minuten. Du liest trotzdem jedes Buch, bevor du es veröffentlichst." },
      { q: "Ist der Inhalt auf Amazon KDP erlaubt?", a: "DraftToDone ist um die KDP-Regeln zu Inhalten und KI-Offenlegung herum gebaut, und erfindet einen Autorennamen, statt einen echten zu übernehmen; prüfe diesen Namen selbst. Amazon kann ein Buch trotzdem ablehnen, und du bleibst verantwortlich, jedes Buch zu prüfen und die KI-Nutzung wie von KDP verlangt offenzulegen." },
      { q: "Gehören mir die Bücher, und darf ich sie verkaufen?", a: "Ja. Unsere AGB übertragen dir die Rechte, die DraftToDone an dem hat, was für dein Konto erzeugt wird. Du veröffentlichst über dein eigenes KDP-Konto, die Tantiemen gehen also direkt an dich; DraftToDone nimmt keinen Anteil an deinen Verkäufen. Zwei ehrliche Grenzen: KI-Ergebnisse sind nicht unbedingt exklusiv, und in manchen Ländern, auch in den USA, ist rein KI-generierter Text kaum oder gar nicht urheberrechtlich geschützt. Deine eigenen Überarbeitungen sind der Teil, der dir am klarsten gehört." },
      { q: "Was kann ich realistisch verdienen?", a: "Wir versprechen keine Zahl. Verkäufe hängen von Nische, Cover, Preis und Werbung ab, und ein Buch kann gar nichts verkaufen. Deshalb zeigen wir echte, unbearbeitete Beispielbücher statt Einnahmeprognosen. Was wir versprechen, ist das Paket: ein komplettes, prüfbares KDP-Buch aus einem Brief." },
      { q: "Wie viele Bücher kann ich veröffentlichen?", a: "1 Kredit = 1 komplettes Buchpaket. Kaufe Credits einzeln für 10 € pro Buch ohne Abo, oder nimm den Wochenplan für 2 Bücher pro Woche." },
    ],
    pricing: {
      eyebrow: "Preise",
      h2: "Einfache Pläne. Echte Bücher.",
      sub: "Starte mit einem Buch für 10 € (ohne Abo) oder senke deinen Preis pro Buch bei regelmäßigem Publishing.",
      cta: "Gratis-Vorschau starten",
      best: "Ideal zum Start",
      includes: ["Bearbeitbares Word-Manuskript (.docx)", "Druckfertiges 6×9-Innen-PDF", "Cover + vollständiges KDP-PDF", "Beschreibung, 7 Keywords & 3 Kategorien", "Erfundener Autorname"],
      note: "Eine Gratis-Vorschau pro Konto: Titel, Versprechen, Autorenname und Cover, ohne Kreditkarte. Jederzeit kündbar.",
      guarantee: "Du zahlst nur fertige Bücher: Der Credit wird erst abgebucht, wenn das Buch fertig ist, eine fehlgeschlagene Erzeugung kostet dich nichts.",
      plans: [
        { name: "Pro Buch", price: "10 €", period: "/ Buch", credits: "Ohne Abo · 1 oder 20 Credits", perBook: "Credits verfallen nie", highlight: true },
        { name: "Wöchentlich", price: "7,50 €", period: "/ Buch", credits: "14,99 € pro Woche für 2 Bücher", perBook: "Für aktive Kataloge", highlight: false },
        { name: "Jährlich", price: "3,75 €", period: "/ Buch", credits: "390 € pro Jahr für 104 Bücher", perBook: "Halber Wochenpreis", highlight: false },
      ],
    },
    founding: {
      eyebrow: "Gründungs-Operatoren",
      h2: "Die ersten 50 Operatoren formen das Tool.",
      sub: "Ich nehme eine kleine erste Kohorte auf, damit ich mit jedem einzelnen sprechen kann. Gründungs-Operatoren bekommen den niedrigsten Preis, den DraftToDone je haben wird — behalten, solange sie bleiben — und ihr Feedback entscheidet, was als Nächstes gebaut wird.",
      seats: "{left} von {total} Plätzen frei",
      includes: [
        "Der Gründungspreis, festgeschrieben solange du bleibst",
        "Eine direkte Leitung zu mir — kein Support-Formular",
        "Deine Wünsche gehen an die Spitze der Roadmap",
        "Das Operator-Kit: Prüfliste, Brief-Vorlagen, Metadaten-Arbeitsblatt",
      ],
      playbookLine: "Noch nicht bereit, über Preise zu reden? Fang mit dem Playbook an — die ganze Schleife, kostenlos, ohne Anmeldung.",
      playbookCta: "Operator-Playbook lesen",
    },
    cta: { h2: "Ein Brief. Ein komplettes KDP-Buch.", sub: "Öffne die App, gib eine Nische ein und baue das ganze Paket, statt fünf getrennte Tools zu überwachen." },
    share: {
      line: "Ein Brief. Ein komplettes KDP-Buch. Das ist DraftToDone.",
      cta: "Diesen Satz teilen",
      text: "Ein Brief. Ein komplettes KDP-Buch. DraftToDone macht aus einer Nischenidee Manuskript, Cover und KDP-Metadaten.",
    },
    footer: "© 2026 DraftToDone.io. Öffentlich gebaut.",
  },
};

export function homePath(locale: Locale) {
  return locale === "en" ? "/" : `/${locale}`;
}

export function homeUrl(locale: Locale) {
  return locale === "en" ? SITE_URL : `${SITE_URL}/${locale}`;
}

export function getHomeAlternates() {
  return {
    en: "/",
    fr: "/fr",
    "x-default": "/",
  };
}


/** Covers on the sample wall: drawn by the cover engine from one-line briefs (2026-10-10), not edited. */
export const SAMPLE_WALL: { src: string; alt: string }[] = [
  { src: "/sample/wall/01.webp", alt: "The Perfect Replacement by Sarah J. Miller" },
  { src: "/sample/wall/02.webp", alt: "Murder at Low Tide by Eleanor H. Sterling" },
  { src: "/sample/wall/03.webp", alt: "Where the Embers Bloom by Elena Hayes" },
  { src: "/sample/wall/04.webp", alt: "The Cartographer’s Reach by Edwin Kemble" },
  { src: "/sample/wall/05.webp", alt: "The Last Harvest at Miller’s Creek by Leah Novak" },
  { src: "/sample/wall/06.webp", alt: "Henry’s Hidden Note by Daniel Walsh" },
  { src: "/sample/wall/07.webp", alt: "The Infinite Pause by Nathan Price" },
  { src: "/sample/wall/08.webp", alt: "The 30s Pivot by Theo Tate" },
  { src: "/sample/wall/09.webp", alt: "The 30-Minute Mediterranean Table by Elena Rossi" },
  { src: "/sample/wall/10.webp", alt: "The Sourdough Starter Handbook by Sarah Jenkins" },
  { src: "/sample/wall/11.webp", alt: "The Europa Silence by Kevin Bishop" },
  { src: "/sample/wall/12.webp", alt: "The Cipher’s Shadow by Frank Grant" },
  { src: "/sample/wall/13.webp", alt: "Stronger Every Decade by Nina Shaw" },
  { src: "/sample/wall/14.webp", alt: "The Last Ridge by Carla Larsen" },
  { src: "/sample/wall/15.webp", alt: "Winged Neighbors by Greg Grant" },
];
