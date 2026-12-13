import {
  ArrowRight,
  Check,
  Menu,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { blogIndexPath, locales, SITE_URL, type Locale } from "./blog-content";
import {
  APP_SIGNUP_URL,
  APP_URL,
  homePath,
  homeUrl,
  SAMPLE_WALL,
  type HomeCopy,
} from "./home-content";
import { HeroBrief } from "./hero-brief";
import { SampleFlipbook } from "./sample-flipbook";
import { LeadCapture } from "./lead-capture";
import { ScrollReveal } from "./scroll-reveal";
import { playbookPath } from "./playbook-content";
import { LATEST_CONTENT_UPDATE } from "./answer-engine-content";
import { editorialPath, getEditorialPage } from "./seo-pages";
import { FooterMoneyNav } from "./footer-links";
import { legalFooterLinks } from "./glance-content";
import {
  aggregateOffer,
  GITHUB_REPO_URL,
  itemListNode,
  softwareRef,
  speakableSpec,
  webPageNode,
} from "./structured-data";
import { productJsonLd } from "./site-layout";

/* -------------------------------------------------------------------------- */
/*  Logo                                                                      */
/* -------------------------------------------------------------------------- */
function Logo({ locale }: { locale: Locale }) {
  return (
    <a href={homePath(locale)} className="flex items-center gap-2.5">
      <span className="grid h-8 w-8 place-items-center rounded-[3px] bg-ink">
        <Check className="h-4 w-4 text-mint-soft" strokeWidth={3} />
      </span>
      <span className="font-display text-[19px] font-medium tracking-tight text-ink">
        DraftToDone<span className="text-mint">.io</span>
      </span>
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*  Language links (URL-based, one indexable landing per locale)              */
/* -------------------------------------------------------------------------- */
function LanguageLinks({ locale }: { locale: Locale }) {
  return (
    <nav className="inline-flex items-center gap-0.5 text-[12px] font-medium">
      {locales.map((l) => (
        <a
          key={l}
          href={homePath(l)}
          aria-current={locale === l ? "page" : undefined}
          className={`px-2 py-1 uppercase tracking-wide transition-colors ${
            locale === l ? "text-ink underline decoration-ink underline-offset-[6px]" : "text-muted hover:text-ink"
          }`}
        >
          {l}
        </a>
      ))}
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*  Primary CTA → the live app                                                */
/* -------------------------------------------------------------------------- */
function OpenAppButton({
  label,
  size = "lg",
  tone = "dark",
}: {
  label: string;
  size?: "lg" | "md";
  tone?: "dark" | "light";
}) {
  const pad = size === "lg" ? "px-7 py-4 text-base" : "px-6 py-3.5 text-[15px]";
  return (
    <a
      href="#brief"
      className={`group inline-flex items-center justify-center gap-2 rounded-md ${pad} font-medium transition-colors duration-200 ${
        tone === "dark" ? "bg-ink text-paper hover:bg-ink-soft" : "bg-paper text-ink hover:bg-paper-2"
      }`}
    >
      {label}
      <ArrowRight
        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
        strokeWidth={2.25}
      />
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*  Measured facts (Ogilvy's Rolls-Royce: facts, no adjectives)               */
/* -------------------------------------------------------------------------- */
function FactsStrip({ facts }: { facts: HomeCopy["facts"] }) {
  return (
    <section className="border-t border-line/70 bg-paper-2">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {facts.items.map((f, i) => (
            <div key={f.label} data-reveal style={{ transitionDelay: `${i * 70}ms` }} className="reveal-up text-center md:border-l md:border-line md:first:border-0">
              <dt className="font-display text-[40px] font-medium leading-none tracking-[-0.02em] text-ink">
                {f.value}
              </dt>
              <dd className="mx-auto mt-3 max-w-[16rem] text-[14px] leading-snug text-muted">{f.label}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-center text-[12px] text-faint">{facts.source}</p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  How it works: brief, free preview, whole book                             */
/* -------------------------------------------------------------------------- */
function HowSection({ how, cta }: { how: HomeCopy["how"]; cta: string }) {
  return (
    <section id="how" className="relative border-t border-line/70 bg-paper-2">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p data-reveal className="reveal-up mb-3 text-[14px] font-medium text-mint-deep">
            {how.eyebrow}
          </p>
          <h2
            data-reveal
            style={{ transitionDelay: "60ms" }}
            className="reveal-up text-balance font-display text-4xl font-medium tracking-[-0.015em] text-ink sm:text-5xl"
          >
            {how.h2}
          </h2>
        </div>
        <ol className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {how.steps.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={{ transitionDelay: `${i * 90}ms` }}
              className="reveal-up relative border-t border-ink/80 pt-5"
            >
              <span className="block font-display text-[44px] leading-none text-ink">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-2xl font-medium text-ink">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{step.text}</p>
              {i === 1 && (
                <span className="mt-4 inline-flex rounded-sm border border-mint px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-mint-deep">
                  0 €
                </span>
              )}
            </li>
          ))}
        </ol>
        <div className="mt-12 flex justify-center">
          <OpenAppButton label={cta} size="lg" />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero book: real output, in view before any scroll                         */
/* -------------------------------------------------------------------------- */
function HeroBook({ proof }: { proof: HomeCopy["hero"]["proof"] }) {
  // Silent Leverage (book 7b68aacb): cover, table of contents, chapter 1 opener,
  // exported from its PDFs without retouching. The cover is the LCP image.
  const page = "absolute top-[9%] h-auto w-[40%] rounded-[2px] bg-paper shadow-[0_14px_30px_-18px_rgba(20,16,8,0.45)] ring-1 ring-black/10";
  return (
    <figure
      style={{ animationDelay: "320ms" }}
      className="reveal-load relative mx-auto w-full max-w-[26rem]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[45%] h-[80%] w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-[radial-gradient(closest-side,rgba(126,224,203,0.45),rgba(191,233,255,0.18),transparent)] blur-2xl"
      />
      <a href="#sample" className="relative block aspect-[5/4]">
        <img src="/sample/flip/p3.webp" alt="" width={720} height={1082} decoding="async" className={`${page} left-[3%] -rotate-[7deg]`} />
        <img src="/sample/flip/p13.webp" alt="" width={720} height={1082} decoding="async" className={`${page} right-[3%] rotate-[7deg]`} />
        <img
          src="/sample/cover-v2.webp"
          alt={proof.alt}
          width={640}
          height={954}
          fetchPriority="high"
          className="absolute left-1/2 top-0 h-auto w-[46%] -translate-x-1/2 rounded-[3px] shadow-[0_24px_48px_-20px_rgba(20,16,8,0.55)] ring-1 ring-black/10"
        />
      </a>
      <figcaption className="relative mx-auto mt-5 max-w-sm text-center text-[13px] leading-relaxed text-muted">
        {proof.caption}{" "}
        <a href="#sample" className="whitespace-nowrap font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink">
          {proof.cta}
        </a>
      </figcaption>
    </figure>
  );
}

// Intrinsic sizes of the exported sample images, so the browser reserves
// their space before they load (no layout shift).
const SAMPLE_IMAGE_SIZES: Record<string, [number, number]> = {
  "/sample/cover-v2.webp": [640, 954],
  "/sample/page-7.webp": [600, 902],
  "/sample/page-13.webp": [600, 902],
};

function SampleSection({ sample }: { sample: HomeCopy["sample"] }) {
  // Real output from book 7b68aacb (public/sample), exported from its PDFs
  // without retouching. Images are lazy: the section sits below the fold.
  return (
    <section id="sample" className="relative border-t border-line/70">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p data-reveal className="reveal-up mb-3 text-[14px] font-medium text-mint-deep">
            {sample.eyebrow}
          </p>
          <h2
            data-reveal
            style={{ transitionDelay: "60ms" }}
            className="reveal-up text-balance font-display text-4xl font-medium tracking-[-0.015em] text-ink sm:text-5xl"
          >
            {sample.h2}
          </h2>
          <p
            data-reveal
            style={{ transitionDelay: "120ms" }}
            className="reveal-up mt-5 text-balance text-lg leading-relaxed text-muted"
          >
            {sample.sub}
          </p>
        </div>

        <figure data-reveal style={{ transitionDelay: "160ms" }} className="reveal-up mx-auto mt-14 max-w-5xl">
          <div className="overflow-hidden border border-line bg-paper-2 p-3 sm:p-5">
            <img
              src="/sample/wrap-v2.webp"
              alt={sample.wrapAlt}
              width={1400}
              height={1032}
              loading="lazy"
              decoding="async"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-center text-[13px] text-faint">{sample.wrapCaption}</figcaption>
        </figure>

        <SampleFlipbook copy={sample.flip} />

        <div className="mx-auto mt-16 max-w-5xl">
          <h3 className="text-center font-display text-[26px] font-medium tracking-tight text-ink">{sample.wall.h3}</h3>
          <p className="mx-auto mt-2 max-w-2xl text-center text-[13px] text-faint">{sample.wall.caption}</p>
          <ul className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-5">
            {SAMPLE_WALL.map((c) => (
              <li key={c.src}>
                <img
                  src={c.src}
                  alt={c.alt}
                  width={400}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[2/3] h-auto w-full rounded-[2px] ring-1 ring-black/10"
                />
              </li>
            ))}
          </ul>
        </div>

        <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-x-7 gap-y-2 border-t border-line pt-5">
          {sample.facts.map((fact) => (
            <li
              key={fact}
              className="inline-flex items-center gap-2 text-[14px] text-ink-soft"
            >
              <Check className="h-3.5 w-3.5 text-mint" strokeWidth={3} />
              {fact}
            </li>
          ))}
        </ul>

        <div className="mt-9 flex flex-col items-center gap-3">
          <OpenAppButton label={sample.cta} size="md" />
          <p className="max-w-md text-center text-[13px] text-faint">{sample.note}</p>
        </div>
      </div>
    </section>
  );
}

function ComparisonSection({ comparison }: { comparison: HomeCopy["comparison"] }) {
  return (
    <section className="relative border-t border-line/70 bg-paper-2">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p data-reveal className="reveal-up mb-3 text-[14px] font-medium text-mint-deep">
            {comparison.eyebrow}
          </p>
          <h2
            data-reveal
            style={{ transitionDelay: "60ms" }}
            className="reveal-up text-balance font-display text-4xl font-medium tracking-[-0.015em] text-ink sm:text-5xl"
          >
            {comparison.h2}
          </h2>
          <p
            data-reveal
            style={{ transitionDelay: "120ms" }}
            className="reveal-up mx-auto mt-5 max-w-xl text-balance text-lg text-muted"
          >
            {comparison.sub}
          </p>
        </div>

        <div
          data-reveal
          style={{ transitionDelay: "160ms" }}
          className="reveal-up mx-auto mt-12 max-w-4xl divide-y divide-line border-y border-ink"
        >
          {comparison.rows.map((row) => (
            <div key={row.label} className="grid gap-4 p-5 sm:grid-cols-[0.7fr_1fr_1fr] sm:items-center sm:p-6">
              <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-muted">{row.label}</p>
              <p className="text-[15px] leading-relaxed text-muted">{row.manual}</p>
              <p className="flex gap-2.5 border-l-2 border-mint pl-4 text-[15px] font-medium leading-relaxed text-ink">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-deep" strokeWidth={3} />
                {row.drafttodone}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShareFooter({ locale, share }: { locale: Locale; share: HomeCopy["share"] }) {
  const shareHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(share.text)}&url=${encodeURIComponent(homeUrl(locale))}`;

  return (
    <section className="border-t border-line/70 bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-balance font-display text-2xl font-medium leading-tight sm:text-3xl">
          {share.line}
        </p>
        <a
          href={shareHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-paper px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-paper-2"
        >
          <Share2 className="h-4 w-4" strokeWidth={2.2} />
          {share.cta}
        </a>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Home view (locale-driven)                                                 */
/* -------------------------------------------------------------------------- */
export function HomeView({ copy, locale }: { copy: HomeCopy; locale: Locale }) {
  const t = copy;

  const canonicalUrl = homeUrl(locale);

  const homeJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      inLanguage: locale,
      speakable: speakableSpec,
      mainEntity: t.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    webPageNode({
      url: canonicalUrl,
      name: t.meta.title,
      description: t.meta.description,
      locale,
      dateModified: LATEST_CONTENT_UPDATE,
      image: { url: `${SITE_URL}/opengraph-image`, caption: t.hero.caption },
      primaryEntity: softwareRef,
      extra: {
        // The hero and the comparison table answer "what is it / who is it for /
        // how is it different" before any scroll.
        abstract: `${t.hero.h1main} ${t.hero.h1accent} — ${t.hero.sub}`,
        significantLink: [APP_SIGNUP_URL, `${SITE_URL}${blogIndexPath(locale)}`],
      },
    }),
    // The free tools, as an enumerable list rather than three anchors.
    itemListNode({
      id: `${canonicalUrl}#tools`,
      name: t.tools.h2,
      description: t.tools.sub,
      locale,
      items: t.tools.items.map((item) => ({
        name: item.title,
        url: `${SITE_URL}${item.href}`,
        description: item.text,
      })),
    }),
    // Plans as real Offers: price, currency, validity and what one credit buys.
    {
      "@context": "https://schema.org",
      "@type": "OfferCatalog",
      "@id": `${canonicalUrl}#plans`,
      name: t.pricing.h2,
      inLanguage: locale,
      itemListElement: aggregateOffer().offers,
    },
    ...productJsonLd,
  ];

  const blogPath = `/${locale}/blog`;

  return (
    <div lang={locale} className="relative min-h-screen bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <ScrollReveal />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
          <Logo locale={locale} />
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:block">
              <LanguageLinks locale={locale} />
            </div>
            <a
              href={blogPath}
              className="hidden text-sm text-muted transition-colors hover:text-ink sm:inline-flex"
            >
              {t.nav.blog}
            </a>
            <a
              href="#pricing"
              className="hidden text-sm text-muted transition-colors hover:text-ink sm:inline-flex"
            >
              {t.nav.pricing}
            </a>
            {/* Visible at every width: on a phone it used to be the logo alone. */}
            <a
              href="#brief"
              className="inline-flex whitespace-nowrap rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-ink-soft"
            >
              {t.nav.openApp}
            </a>
            {/* Mobile menu: keeps Blog, Pricing, Tools and language switcher reachable on < sm */}
            <details className="relative sm:hidden">
              <summary
                aria-label="Menu"
                className="grid h-9 w-9 cursor-pointer list-none place-items-center rounded-md border border-line bg-paper text-ink transition-colors hover:border-ink/30 [&::-webkit-details-marker]:hidden"
              >
                <Menu className="h-4 w-4" strokeWidth={2.2} />
              </summary>
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-line bg-paper p-3 shadow-lg">
                <div className="flex flex-col gap-1">
                  <a
                    href="#pricing"
                    className="rounded-md px-2.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-paper-2"
                  >
                    {t.nav.pricing}
                  </a>
                  <a
                    href="#tools"
                    className="rounded-md px-2.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-paper-2"
                  >
                    {t.tools.eyebrow}
                  </a>
                  <a
                    href={blogPath}
                    className="rounded-md px-2.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-paper-2"
                  >
                    {t.nav.blog}
                  </a>
                </div>
                <div className="mt-2 border-t border-line pt-2">
                  <LanguageLinks locale={locale} />
                </div>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main>
        {/* Hero: the brief on one side, a real generated book on the other */}
        <section className="relative overflow-hidden">
          <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-16 pt-12 sm:px-6 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10 lg:pb-24">
            <div className="text-center lg:text-left">
              <p className="reveal-load mb-5 text-[14px] font-medium text-mint-deep">{t.hero.eyebrow}</p>

              <h1
                style={{ animationDelay: "80ms" }}
                className="reveal-load mx-auto max-w-[20rem] text-balance font-display text-[2.05rem] font-medium leading-[1.05] tracking-[-0.005em] text-ink sm:max-w-2xl sm:text-5xl sm:tracking-[-0.02em] lg:mx-0 lg:text-[3.3rem]"
              >
                {t.hero.h1main}{" "}
                <em className="italic text-mint-deep">{t.hero.h1accent}</em>
              </h1>

              <p
                style={{ animationDelay: "160ms" }}
                className="reveal-load mx-auto mt-5 max-w-[20rem] text-balance text-base leading-relaxed text-muted sm:max-w-xl sm:text-lg lg:mx-0"
              >
                {t.hero.sub} <span className="font-medium text-ink">{t.hero.subHighlight}</span>
              </p>

              <div style={{ animationDelay: "240ms" }} className="reveal-load mt-8">
                <HeroBrief copy={t.hero.brief} locale={locale} note={t.hero.microcopy} />
              </div>
            </div>

            <HeroBook proof={t.hero.proof} />
          </div>
        </section>

        <FactsStrip facts={t.facts} />

        {/* A real generated book, before any claim about it */}
        <SampleSection sample={t.sample} />

        <HowSection how={t.how} cta={t.hero.openApp} />

        {/* Pricing */}
        <section id="pricing" className="relative border-t border-line/70">
          <div className="mx-auto max-w-5xl px-5 py-24 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p data-reveal className="reveal-up mb-3 text-[14px] font-medium text-mint-deep">
                {t.pricing.eyebrow}
              </p>
              <h2
                data-reveal
                style={{ transitionDelay: "60ms" }}
                className="reveal-up text-balance font-display text-4xl font-medium tracking-[-0.015em] text-ink sm:text-5xl"
              >
                {t.pricing.h2}
              </h2>
              <p
                data-reveal
                style={{ transitionDelay: "120ms" }}
                className="reveal-up mx-auto mt-5 max-w-xl text-balance text-lg text-muted"
              >
                {t.pricing.sub}
              </p>
            </div>

            <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-3">
              {t.pricing.plans.map((p, i) => (
                <article
                  key={p.name}
                  data-reveal
                  style={{ transitionDelay: `${i * 90}ms` }}
                  className={`reveal-up relative flex flex-col rounded-xl border p-7 ${
                    p.highlight ? "border-ink bg-paper-2" : "border-line bg-paper"
                  }`}
                >
                  {p.highlight && (
                    <span className="absolute right-5 top-5 rounded-sm bg-ink px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-paper">
                      {t.pricing.best}
                    </span>
                  )}
                  <h3 className="font-display text-xl font-medium text-ink">{p.name}</h3>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="font-display text-[40px] font-medium leading-none text-ink">
                      {p.price}
                    </span>
                    <span className="text-[14px] text-muted">{p.period}</span>
                  </div>
                  <p className="mt-2 text-[15px] text-ink-soft">{p.credits}</p>
                  <p className="mt-0.5 text-[13px] text-muted">{p.perBook}</p>

                  <ul className="mt-6 grid gap-2.5">
                    {t.pricing.includes.map((inc) => (
                      <li key={inc} className="flex items-center gap-2.5 text-[14px] text-muted">
                        <Check className="h-3.5 w-3.5 shrink-0 text-mint" strokeWidth={2.5} />
                        {inc}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`${APP_URL}/signup?utm_source=drafttodone.io&utm_medium=owned_web&utm_campaign=pricing&plan=${(["pay_per_book", "weekly", "yearly"] as const)[i] ?? "pay_per_book"}&lang=${locale}`}
                    className={`group mt-7 inline-flex items-center justify-center gap-2 rounded-md px-5 py-3.5 text-[15px] font-medium transition-colors duration-200 ${
                      p.highlight
                        ? "bg-ink text-paper hover:bg-ink-soft"
                        : "border border-ink/60 bg-paper text-ink hover:border-ink"
                    }`}
                  >
                    {t.pricing.cta}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2.25}
                    />
                  </a>
                </article>
              ))}
            </div>

            <p className="mx-auto mt-10 flex max-w-2xl items-start justify-center gap-2.5 text-center text-[15px] font-medium text-ink-soft">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-mint" strokeWidth={2.25} />
              <span>{t.pricing.guarantee}</span>
            </p>
            <p className="mt-3 text-center text-sm text-faint">{t.pricing.note}</p>
          </div>
        </section>

        <ComparisonSection comparison={t.comparison} />

        {/* Origin story */}
        <section className="relative border-t border-line/70">
          <div className="mx-auto max-w-3xl px-5 py-24 sm:px-6">
            <p data-reveal className="reveal-up mb-3 text-[14px] font-medium text-mint-deep">
              {t.origin.eyebrow}
            </p>
            <h2
              data-reveal
              style={{ transitionDelay: "60ms" }}
              className="reveal-up font-display text-4xl font-medium tracking-[-0.015em] text-ink sm:text-5xl"
            >
              {t.origin.h2}
            </h2>

            <div
              data-reveal
              style={{ transitionDelay: "120ms" }}
              className="reveal-up relative mt-9 border-l-2 border-ink pl-6 sm:pl-8"
            >
              <p className="text-balance text-xl leading-relaxed text-ink-soft sm:text-2xl">
                {t.origin.pre} <span className="font-semibold text-ink">{t.origin.money}</span>{" "}
                {t.origin.mid} <span className="text-mint-deep">{t.origin.ban}</span> {t.origin.post}{" "}
                <span className="font-semibold text-ink">{t.origin.mrr}</span>
              </p>
              <p className="mt-7 text-[13px] font-medium uppercase tracking-[0.14em] text-faint">
                {t.origin.sign}
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="relative border-t border-line/70 bg-paper-2">
          <div className="mx-auto max-w-3xl px-5 py-24 sm:px-6">
            <h2
              data-reveal
              className="reveal-up text-balance text-center font-display text-4xl font-medium tracking-[-0.015em] text-ink sm:text-5xl"
            >
              {t.faqHeading}
            </h2>
            <div
              data-reveal
              style={{ transitionDelay: "80ms" }}
              className="reveal-up mt-10 divide-y divide-line border-y border-ink"
            >
              {t.faq.map((f) => (
                <div key={f.q} className="py-6">
                  <h3 className="font-display text-xl font-medium text-ink">{f.q}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tools & guides (internal links to money pages) */}
        <section id="tools" className="relative border-t border-line/70">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p data-reveal className="reveal-up mb-3 text-[14px] font-medium text-mint-deep">
                {t.tools.eyebrow}
              </p>
              <h2
                data-reveal
                style={{ transitionDelay: "60ms" }}
                className="reveal-up text-balance font-display text-4xl font-medium tracking-[-0.015em] text-ink sm:text-5xl"
              >
                {t.tools.h2}
              </h2>
              <p
                data-reveal
                style={{ transitionDelay: "120ms" }}
                className="reveal-up mx-auto mt-5 max-w-xl text-balance text-lg text-muted"
              >
                {t.tools.sub}
              </p>
            </div>

            <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-3">
              {t.tools.items.map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  data-reveal
                  style={{ transitionDelay: `${i * 90}ms` }}
                  className="reveal-up group relative border-t border-ink/80 pt-5"
                >
                  <h3 className="font-display text-xl font-medium text-ink">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-line underline-offset-4 transition-colors group-hover:decoration-ink">
                    {t.tools.explore}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.25} />
                  </span>
                </a>
              ))}
            </div>

            <a
              href={blogPath}
              data-reveal
              className="reveal-up group mt-12 flex flex-col items-start justify-between gap-5 border-y border-line py-7 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="font-display text-xl font-medium text-ink">{t.tools.blogTitle}</h3>
                <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">{t.tools.blogText}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-md border border-ink px-5 py-3 text-sm font-medium text-ink transition-colors group-hover:bg-ink group-hover:text-paper">
                {t.tools.blogCta}
                <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
              </span>
            </a>
          </div>
        </section>

        {/* Founding cohort — the capped launch offer, and the email capture */}
        <section id="founding" className="relative border-t border-line/70 bg-paper-2">
          <div className="mx-auto max-w-3xl px-5 py-24 sm:px-6">
            <p
              data-reveal
              className="reveal-up mb-3 text-[14px] font-medium text-mint-deep"
            >
              {t.founding.eyebrow}
            </p>
            <h2
              data-reveal
              style={{ transitionDelay: "60ms" }}
              className="reveal-up text-balance font-display text-4xl font-medium tracking-[-0.015em] text-ink sm:text-5xl"
            >
              {t.founding.h2}
            </h2>
            <p
              data-reveal
              style={{ transitionDelay: "120ms" }}
              className="reveal-up mt-5 text-lg leading-relaxed text-muted"
            >
              {t.founding.sub}
            </p>

            {/* No seat counter: "48 of 50 left" told every visitor we had two
                customers. The cap stays in home-content.ts for when it reads
                as scarcity, not as an empty room. */}
            <ul className="mt-7 grid gap-3">
              {t.founding.includes.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-mint" strokeWidth={2.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <LeadCapture locale={locale} source="founding-cohort" />
            </div>

            <p className="mt-8 text-[15px] leading-relaxed text-muted">
              {t.founding.playbookLine}{" "}
              <a
                href={playbookPath(locale)}
                className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
              >
                {t.founding.playbookCta}
              </a>
            </p>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="relative border-t border-line/70">
          <div className="mx-auto max-w-5xl px-5 py-24 sm:px-6">
            <div
              data-reveal
              className="reveal-up relative rounded-2xl bg-ink px-6 py-16 text-center text-paper sm:px-12"
            >
              <h2 className="mx-auto max-w-3xl text-balance font-display text-4xl font-medium tracking-[-0.015em] text-paper sm:text-5xl">
                {t.cta.h2}
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-balance text-lg text-paper/70">{t.cta.sub}</p>
              <div className="mt-9 flex flex-col items-center gap-3">
                <OpenAppButton label={t.hero.openApp} size="lg" tone="light" />
                <p className="text-sm text-paper/60">{t.hero.microcopy}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ShareFooter locale={locale} share={t.share} />

      {/* Footer */}
      <footer className="border-t border-line/70">
        <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-6">
          <FooterMoneyNav locale={locale} />
        </div>
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm sm:flex-row sm:px-6">
          <Logo locale={locale} />
          <p className="text-faint">{t.footer}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href={blogPath} className="text-muted transition-colors hover:text-ink">
              {t.nav.blog}
            </a>
            <a
              href={editorialPath(locale)}
              className="text-muted transition-colors hover:text-ink"
            >
              {getEditorialPage().translations[locale].eyebrow}
            </a>
            <a href="/site-map" className="text-muted transition-colors hover:text-ink">
              Sitemap
            </a>
            {legalFooterLinks(locale).map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-ink"
            >
              GitHub
            </a>
            <a
              href="https://useneedle.net/directory/drafttodone"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-ink"
            >
              Needle Directory
            </a>
            <a
              href="https://www.uneed.best/tool/drafttodone"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-ink"
            >
              Uneed
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
