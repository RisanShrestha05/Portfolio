"use client";

import { motion, useReducedMotion } from "framer-motion";

/* ------------------------------------------------------------------
   CONTENT: edit the text here, the layout below never needs to change.
   Image files live in public/ui-ux-projects/ and are used as
   "/ui-ux-projects/..." (not "/public/...").
------------------------------------------------------------------- */
const CASE = {
  title: "Email Scraper",
  role: "UI Designer, Intern at Article Craft",
  scope: "Website & Dashboard UI",
  tools: "Figma",
  duration: "4 weeks",

  images: {
    hero: "/ui-ux-projects/Email Scraper.png",
    website: "/ui-ux-projects/Email Scraper.png",
    dashboard: "/ui-ux-projects/dashboard.png",
  },

  description: [
    "Email Scraper is a lead-generation tool designed during my internship at Article Craft Pvt Ltd. The project covered two connected surfaces: a marketing website to explain the product and a web dashboard where users run and manage scrapes.",
    "Working alongside the team, I focused on making a technical workflow feel straightforward from the first landing-page visit through to exporting results inside the app.",
  ],

  whatIDid: [
    "I started with low-fidelity wireframes to map how a new visitor understands the tool on the website and transitions into creating a scraping task in the dashboard.",
    "In Figma, I designed the marketing landing page with clear feature sections, usage flow, and calls to action, then built out the dashboard views for entering targets, monitoring progress, and reviewing extracted emails.",
    "I also created interactive prototypes to review states and navigation with the team before handoff.",
  ],

  whyStructure: [
    "Marketing websites and product dashboards solve different problems. The website needs to communicate value quickly, while the dashboard needs to stay calm and scannable when handling lists of extracted contacts.",
    "Designing both together kept the typography, spacing, and visual language consistent across the entire experience.",
  ],

  challenges: [
    {
      title: "Explaining a technical tool simply",
      problem:
        "Email scraping involves filters, verification, and export steps that can overwhelm first-time visitors on a landing page.",
      fix: "Structured the website around a clear value proposition, step-by-step workflow blocks, and focused calls to action.",
    },
    {
      title: "Dense dashboard data",
      problem:
        "Extracted email lists, statuses, and sources can quickly clutter the screen and make scanning difficult.",
      fix: "Organized results into clean tabular rows with clear status indicators, spacing, and scannable column hierarchy.",
    },
    {
      title: "Keeping primary actions obvious",
      problem:
        "Users need to start a new scrape, filter results, or export lists without hunting through nested menus.",
      fix: "Placed the main scrape input and primary export actions prominently at the top of the workspace with consistent button hierarchy.",
    },
    {
      title: "Consistency across two surfaces",
      problem:
        "When the website and app are designed separately, users feel a jarring visual shift after signing in.",
      fix: "Shared color tokens, type scale, and component patterns across both the marketing site and the dashboard.",
    },
  ],

  learned: [
    "Designing a marketing site and an application dashboard together forces you to think about the full user journey, not isolated screens.",
    "Wireframing and prototyping early made team feedback faster and prevented layout rework later.",
    "In data-heavy tools, restraint in color and spacing does more for usability than decorative elements.",
    "Collaborating closely with the team at Article Craft taught me how design decisions translate into real implementation constraints.",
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

function Frame({ src, label, badge, caption, objectPosition = "50% 50%" }) {
  return (
    <figure className="flex min-w-0 flex-col gap-3 border border-white/10 bg-[#1E1E1E] p-4 md:p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#e6e6e6]">
          {label}
        </span>
        <span className="text-xs font-medium text-[#e6e6e6]/60">{badge}</span>
      </div>
      <div className="overflow-hidden bg-[#121212]">
        <img
          src={src}
          alt={`${label} of the Email Scraper project`}
          draggable={false}
          className="aspect-[16/10] w-full object-cover select-none"
          style={{ objectPosition }}
        />
      </div>
      <figcaption className="text-[14px] font-medium text-[#e6e6e6]/70">
        {caption}
      </figcaption>
    </figure>
  );
}

export function EmailScraperCaseStudy({ onBack }) {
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

      {/* overview & what I did */}
      <Section title="Overview">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex max-w-[60ch] flex-col gap-4">
            {CASE.description.map((p) => (
              <p key={p} className={body}>
                {p}
              </p>
            ))}
          </div>

          <div className="border-t border-white/10 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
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
      </Section>

      {/* side-by-side showcase: website left, dashboard right */}
      <Section title="Website & dashboard" center>
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <Frame
            src={CASE.images.website}
            label="Website"
            badge="Landing page"
            objectPosition="50% 0%"
            caption="Public landing page introducing the tool and its workflow."
          />
          <Frame
            src={CASE.images.dashboard}
            label="Dashboard"
            badge="Web app"
            objectPosition="50% 0%"
            caption="Workspace for running scrapes, filtering results, and exporting."
          />
        </div>
        <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-5 text-center md:mt-14">
          {CASE.whyStructure.map((p) => (
            <p key={p} className={body}>
              {p}
            </p>
          ))}
        </div>
      </Section>

      {/* challenges and solutions */}
      <Section title="Challenges & design solutions" center>
        <div className="grid gap-6 md:grid-cols-2">
          {CASE.challenges.map((item, idx) => (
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

export default EmailScraperCaseStudy;
