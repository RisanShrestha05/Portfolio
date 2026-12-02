"use client";

import { motion, useReducedMotion } from "framer-motion";

/* ------------------------------------------------------------------
   CONTENT: edit the text here, the layout below never needs to change.
   Image files live in public/ui-ux-projects/ and are used as
   "/ui-ux-projects/..." (not "/public/...").
------------------------------------------------------------------- */
const CASE = {
  title: "Ivory & Elm",
  role: "UI Designer",
  scope: "Landing Page Redesign",
  tools: "Figma",
  duration: "8-10 days",

  images: {
    hero: "/ui-ux-projects/Ivory&Elm.png",
    side: "/ui-ux-projects/Shop - Listing.png",
    v1: "/ui-ux-projects/V1 design.png",
    v2: "/ui-ux-projects/Ivory&Elm.png",
  },

  description: [
    "Ivory & Elm is a website for a furniture and interior goods brand. The goal was a minimalistic site with a smooth experience and simple, easy-to-use functionality.",
    "I designed the landing page once, saw where it fell short, and rebuilt it from scratch.",
  ],

  whatIDid: [
    "I designed the first version of the landing page: a hero, a most-sold row, a block each for chairs, tables and sofas, and a reasons-to-choose-us strip.",
    "After critiquing it honestly, I redesigned the whole page. I moved to a dark charcoal base with warm walnut and beige tones, set large serif headings over quiet body text, and varied the layout so each section has a clear purpose and one clear action.",
    "I also simplified the navigation to Home, Collection, About us and Contact, and replaced the generic reasons strip with a single-line contact section.",
  ],

  whyRedesign: [
    "Version 1 worked as a template but not as a brand. Nothing guided the eye, the text was hard to read over the photos, and the page looked like any other furniture store.",
    "Version 2 keeps the same simple goal, but gives the page a clear hierarchy, a consistent palette and a stronger first impression. Scroll inside each frame to compare the full pages.",
  ],

  problems: [
    {
      title: "Flat hierarchy",
      problem:
        "Navigation links, product names, prices, body copy and buttons were all a similar small size, so nothing told the eye where to look first.",
      fix: "Large serif headings now lead each section, with small, quiet body text beneath, so importance is clear at a glance.",
    },
    {
      title: "Poor contrast",
      problem:
        "White headlines sat on a pale hero wall and on a busy photo in the closing banner, which made them hard to read.",
      fix: "Light text now sits on a dark charcoal base and over darkened, warm photography, so every headline stays readable.",
    },
    {
      title: "Weak calls to action",
      problem:
        "Small outlined \u201CShop now\u201D buttons were easy to miss and repeated in every section.",
      fix: "A clear \u201CStart your project\u201D button, a solid \u201CBrowse our collection\u201D band and \u201CView all\u201D links give each section one obvious next step. The main action now fits how people buy interiors: with a conversation, not a quick checkout.",
    },
    {
      title: "No consistent identity",
      problem:
        "White, gray, pale blue and dark sections, plus photos with different lighting, made the page feel like a template.",
      fix: "A single palette of charcoal, walnut and beige, with photography matched to the same warm tones, makes the page feel like one brand.",
    },
    {
      title: "Repetitive layout",
      problem:
        "Chairs, tables and sofas each used the same image and text block with similar copy, which was easy to scan but forgettable.",
      fix: "Full-width image bands, a category list, a product row and a chair, table and lamp trio give the scroll a rhythm, while a moving Furniture / Interior / Design band adds character without clutter.",
    },
    {
      title: "Weak information sections",
      problem:
        "The reasons-to-choose-us strip was a row of tiny icons and labels, and the product cards were small and hard to judge.",
      fix: "Products now sit in a clean row with names and prices, and the contact section is one input line: \u201CTell us about your space and we\u2019ll take it from there.\u201D",
    },
  ],

  learned: [
    "Being able to critique my own work matters as much as making it.",
    "Hierarchy, contrast and a consistent palette make a site feel like a brand more than extra features do.",
    "Varying the layout keeps a long page interesting, but each section still needs one clear action.",
    "Version 2 can still improve: the hero headline overlaps its small inset images, nav links and captions are small on the dark background, and the hero button is light next to the headline.",
  ],
};

/* ------------------------------------------------------------------ */

const heading =
  "text-4xl font-extrabold leading-none tracking-[-0.04em] md:text-6xl";
const body = "text-lg leading-relaxed text-[#e6e6e6]/80 md:text-xl";

function Section({ title, center = false, children, className = "" }) {
  return (
    <section
      className={`mx-auto w-full max-w-6xl px-6 py-16 md:px-10 md:py-24 ${className}`}
    >
      <h2 className={`${heading} ${center ? "mx-auto max-w-4xl text-center" : ""}`}>
        {title}
      </h2>
      <div className="mt-8 md:mt-12">{children}</div>
    </section>
  );
}

function Frame({ src, badge, caption }) {
  return (
    <figure className="flex min-w-0 flex-col gap-3 border border-white/10 bg-[#1E1E1E] p-4 md:p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[#e6e6e6]/75">
          {badge}
        </span>
      </div>
      <div
        className="max-h-[70vh] overflow-y-auto bg-[#121212] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6e6e6]"
        tabIndex={0}
        role="region"
        aria-label={`${badge} full landing page, scrollable`}
      >
        <img
          src={src}
          alt={`${badge} of the Ivory & Elm landing page`}
          draggable={false}
          className="block h-auto w-full select-none"
        />
      </div>
      <figcaption className="text-[14px] font-medium text-[#e6e6e6]/70">
        {caption}
      </figcaption>
    </figure>
  );
}

export function IvoryAndElmCaseStudy({ onBack }) {
  const reduce = useReducedMotion();

  const handleBack = (e) => {
    if (!onBack) return;
    e.preventDefault();
    onBack();
  };

  return (
    <main
      className="min-h-screen bg-[#121212] text-[#e6e6e6] antialiased"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {/* hero */}
      <header className="relative flex h-[70vh] min-h-[420px] items-center justify-center overflow-hidden border-b border-white/10">
        <img
          src={CASE.images.hero}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-[#121212]"
          aria-hidden="true"
        />

        <a
          href="/#projects"
          onClick={handleBack}
          className="absolute left-6 top-6 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-[14px] font-medium text-[#e6e6e6]/90 backdrop-blur-sm transition-colors hover:border-white/50 hover:text-[#e6e6e6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6e6e6] md:left-10"
        >
          &larr; Back to portfolio
        </a>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10 px-6 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#e6e6e6]/65">
            Case Study
          </p>
          <h1
            className="text-balance text-6xl uppercase leading-[0.95] md:text-8xl lg:text-9xl"
            style={{
              fontFamily: "'Anton', 'Bebas Neue', Impact, sans-serif",
              fontWeight: 400,
            }}
          >
            {CASE.title}
          </h1>
        </motion.div>
      </header>

      {/* role, scope, tools & duration */}
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-6 border-b border-white/10 px-6 py-10 md:grid-cols-4 md:gap-8 md:px-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#e6e6e6]/50">
            Role
          </p>
          <p className="mt-2 text-base font-semibold text-[#e6e6e6] md:text-lg">
            {CASE.role}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#e6e6e6]/50">
            Scope
          </p>
          <p className="mt-2 text-base font-semibold text-[#e6e6e6] md:text-lg">
            {CASE.scope}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#e6e6e6]/50">
            Tools
          </p>
          <p className="mt-2 text-base font-semibold text-[#e6e6e6] md:text-lg">
            {CASE.tools}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#e6e6e6]/50">
            Duration
          </p>
          <p className="mt-2 text-base font-semibold text-[#e6e6e6] md:text-lg">
            {CASE.duration}
          </p>
        </div>
      </div>

      {/* overview + what I did alongside featured image */}
      <Section title="Overview">
        <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="flex max-w-[60ch] flex-col gap-10">
            <div className="flex flex-col gap-4">
              {CASE.description.map((p) => (
                <p key={p} className={body}>
                  {p}
                </p>
              ))}
            </div>

            <div className="border-t border-white/10 pt-8">
              <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
                What I did
              </h3>
              <div className="mt-4 flex flex-col gap-4">
                {CASE.whatIDid.map((p) => (
                  <p key={p} className={body}>
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[#1E1E1E] p-3 md:p-4">
            <img
              src={CASE.images.side}
              alt="Ivory & Elm collection section"
              draggable={false}
              className="block h-auto w-full select-none"
            />
          </div>
        </div>
      </Section>

      {/* why redesigning was necessary */}
      <Section title="Why redesigning was necessary" center>
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <Frame
            src={CASE.images.v1}
            badge="First version"
            caption="Initial template-style landing page before critique."
          />
          <Frame
            src={CASE.images.v2}
            badge="Redesign"
            caption="Rebuilt with a cohesive palette, contrast, and clear hierarchy."
          />
        </div>
        <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-5 text-center md:mt-14">
          {CASE.whyRedesign.map((p) => (
            <p key={p} className={body}>
              {p}
            </p>
          ))}
        </div>
      </Section>

      {/* problems and fixes */}
      <Section title="Problems & how the redesign fixed them" center>
        <div className="grid gap-6 md:grid-cols-2">
          {CASE.problems.map((item, idx) => (
            <article
              key={item.title}
              className="flex flex-col justify-between gap-5 border border-white/10 bg-[#1E1E1E] p-6 md:p-8"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#e6e6e6]/45">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-xl font-bold tracking-tight md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#e6e6e6]/65">
                  <span className="font-semibold text-[#e6e6e6]/90">
                    Problem:{" "}
                  </span>
                  {item.problem}
                </p>
              </div>
              <p className="border-t border-white/10 pt-4 text-base leading-relaxed text-[#e6e6e6]">
                <span className="font-semibold">Fix: </span>
                {item.fix}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* what I learned */}
      <Section title="What I learned" className="pb-28 md:pb-36">
        <div className="grid gap-5 md:grid-cols-2">
          {CASE.learned.map((point, idx) => (
            <div
              key={point}
              className="flex gap-4 border border-white/10 bg-[#1E1E1E] p-6"
            >
              <span className="text-sm font-bold tabular-nums text-[#e6e6e6]/45">
                0{idx + 1}
              </span>
              <p className="text-base leading-relaxed text-[#e6e6e6]/85 md:text-lg">
                {point}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}

export default IvoryAndElmCaseStudy;
