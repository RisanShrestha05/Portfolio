import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Signature } from "@/components/ui/signature";
import { AnimatedNavFramer } from "@/components/ui/navigation-menu";
import { ChromeArcs } from "@/components/ui/chrome-arcs";
import { DockTabs } from "@/components/ui/dock-tabs";
import { ProjectsTabs } from "@/components/projects/projects-tabs";
import { UxProjects } from "@/components/projects/ui-ux-projects";
import { EmailDesigns } from "@/components/projects/email-designs";
import { SideQuests } from "@/components/projects/side-quests";
import { FloatingPathsBackground } from "@/components/ui/floating-paths";
import { CtaButton } from "@/components/ui/cta-button";
import { WordmarkRevealFooter } from "@/components/ui/wordmark-reveal-footer";
import { IvoryAndElmCaseStudy } from "@/components/projects/ivory-elm-case-study";
import { EmailScraperCaseStudy } from "@/components/projects/email-scraper-case-study";
import figma from "devicon/icons/figma/figma-original.svg";
import canva from "devicon/icons/canva/canva-original.svg";
import notion from "devicon/icons/notion/notion-original.svg";
import vscode from "devicon/icons/vscode/vscode-original.svg";
import git from "devicon/icons/git/git-original.svg";
import github from "devicon/icons/github/github-original.svg";
import html5 from "devicon/icons/html5/html5-original.svg";
import css3 from "devicon/icons/css3/css3-original.svg";
import javascript from "devicon/icons/javascript/javascript-original.svg";
import react from "devicon/icons/react/react-original.svg";

const LINKEDIN = "https://www.linkedin.com/in/risan-shrestha-1a3755404/";
const GITHUB = "https://github.com/RisanShrestha05";
const INSTAGRAM = "https://www.instagram.com/fordnblululu/";
const EMAIL = "risanshrestha@gmail.com";
const INK = "#1f1f1f";
const PAPER = "#e6e6e6";
const RED = "#e5262b";
const clamp = (v) => Math.min(1, Math.max(0, v));

/* ---------- today's date, e.g. "27 Nov, 2026" ---------- */
function formatToday() {
  const d = new Date();
  const month = d.toLocaleDateString("en-US", { month: "short" });
  return `${d.getDate()} ${month}, ${d.getFullYear()}`;
}

/* ---------- scroll + viewport state for the hero circle ---------- */
function useScrollState() {
  const [s, setS] = useState({ y: 0, w: 1200, h: 800 });
  useEffect(() => {
    const update = () =>
      setS({ y: window.scrollY, w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return s;
}

/* ---------- window height ---------- */
function useViewportHeight() {
  const [vh, setVh] = useState(800);
  useEffect(() => {
    const update = () => setVh(window.innerHeight);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return vh;
}

/* ---------- natural height of an element (not affected by animations) ---------- */
function useElementHeight(ref) {
  const [h, setH] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setH(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return h;
}

/* ---------- the hero layout, drawn twice (dark ink / light ink) ---------- */
function HeroContent({ ink, date }) {
  return (
    <div
      className="absolute inset-0 flex flex-col px-6 pb-6 pt-[88px] md:px-10 lg:pt-6"
      style={{ color: ink }}
    >
      <nav className="flex shrink-0 items-start justify-between whitespace-nowrap text-[14px] leading-[20px] [text-size-adjust:none]">
        <span className="font-semibold">Risan Shrestha</span>
        <div className="flex items-start gap-4 sm:gap-6">
          <span>{date}</span>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            className="hover:underline focus-visible:underline"
          >
            LinkedIn
          </a>
        </div>
      </nav>

      <div className="relative flex flex-1 items-center justify-center">
        <h1 className="select-none text-[17vw] font-extrabold leading-none tracking-[-0.075em]">
          portfolio
        </h1>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="-rotate-[4deg]">
            <Signature
              text="Risan Shrestha"
              color={RED}
              fontSize={100}
              className="h-auto w-[33vw]"
              duration={2}
              delay={0.6}
            />
          </div>
        </div>
      </div>

      <p className="shrink-0 whitespace-nowrap text-[14px] leading-[20px] [text-size-adjust:none]">
        UI/UX and product designer, Kathmandu, Nepal
      </p>
    </div>
  );
}

/* ---------- hero: circle rises, then expands and inverts the page ---------- */
function Hero() {
  const { y, w, h } = useScrollState();
  const date = formatToday();

  const p1 = clamp(y / h);
  const p2 = clamp((y - h) / h);
  const p1e = p1 < 0.5 ? 8 * p1 ** 4 : 1 - (-2 * p1 + 2) ** 4 / 2;
  const p2e = p2 * p2;

  const base = Math.min(380, w * 0.85);
  const yOff = (1 - p1e) * (h / 2 + base / 2);
  const cover = Math.max(w, h) * 2.8;
  const ball = base + p2e * (cover - base);

  return (
    <div id="home" className="relative h-[300vh]">
      <section
        className="sticky top-0 h-screen overflow-hidden"
        style={{ background: PAPER }}
      >
        <div
          className="absolute left-1/2 top-1/2 rounded-full will-change-transform"
          style={{
            width: ball,
            height: ball,
            background: INK,
            transform: `translate(-50%, calc(-50% + ${yOff}px))`,
          }}
        />

        <div className="absolute inset-0 z-[2]">
          <HeroContent ink={INK} date={date} />
        </div>

        <div
          className="pointer-events-none absolute inset-0 z-[3]"
          style={{ clipPath: `circle(${ball / 2}px at ${w / 2}px ${h / 2 + yOff}px)` }}
          aria-hidden="true"
        >
          <HeroContent ink={PAPER} date={date} />
        </div>
      </section>
    </div>
  );
}

/* ---------- about: approved text ---------- */
const ABOUT_TEXT =
  "I'm a UI/UX and product designer based in Kathmandu. I combine my love for technology with my passion for art and design. With a background in UI/UX, front-end development and computer science, I focus on hands-on work that looks good and works for the people using it. I believe in continuous learning, and I'm always open to a fresh challenge.";

/* Saved for later, not shown on the site yet */
const STORY = [
  {
    big: true,
    text: "I'm Risan, a designer from Kathmandu who keeps asking how a product feels in the hands of the person using it.",
  },
  {
    text: "After finishing +2 in Computer Science in 2023, I went on to study at KIIT University in Bhubaneswar, where I'm working toward a B.Tech in Computer Science and Engineering. Code taught me how things are built. Design taught me why people use them.",
  },
  {
    text: "Since then I've worked on both sides. As an intern at Article Craft, I designed the website and dashboard for an email scraping tool. I led a team of three to build Polario Photobooth, turned a simple idea into Mixtape, and I now lead development on the VCH app.",
  },
  {
    text: "I like work that gets built and used, and I lean on AI tools to move faster through research. Right now I'm looking for collaborations and internships where design and craft meet.",
  },
];

/* ---------- word-by-word scroll reveal pieces ---------- */
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}

/* Saved for later: reveal for a normal paragraph (not used right now) */
function Reveal({ text, className }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const start = (i / words.length) * 0.8;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, start + 0.2]}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}

/* ---------- pop-in animation (plays once when scrolled to) ---------- */
const pop = {
  hidden: { opacity: 0, y: 48, scale: 0.9 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", damping: 14, stiffness: 120, delay },
  }),
};

/* ---------- skills data (real logos) ---------- */
const logo = (src) => (
  <img src={src} alt="" draggable={false} className="h-full w-full select-none object-contain" />
);

const FramerLogo = (
  <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
    <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" fill="#000" />
  </svg>
);

const IllustratorLogo = (
  <svg viewBox="0 0 128 128" className="h-full w-full" aria-hidden="true">
    <rect x="4" y="4" width="120" height="120" rx="26" fill="#330000" />
    <rect x="4" y="4" width="120" height="120" rx="26" fill="none" stroke="#FF9A00" strokeWidth="5" />
    <text
      x="64"
      y="84"
      textAnchor="middle"
      fontFamily="Arial, Helvetica, sans-serif"
      fontWeight="700"
      fontSize="60"
      fill="#FF9A00"
    >
      Ai
    </text>
  </svg>
);

const InDesignLogo = (
  <svg viewBox="0 0 128 128" className="h-full w-full" aria-hidden="true">
    <rect x="4" y="4" width="120" height="120" rx="26" fill="#49021F" />
    <rect x="4" y="4" width="120" height="120" rx="26" fill="none" stroke="#FF3366" strokeWidth="5" />
    <text
      x="64"
      y="84"
      textAnchor="middle"
      fontFamily="Arial, Helvetica, sans-serif"
      fontWeight="700"
      fontSize="60"
      fill="#FF3366"
    >
      Id
    </text>
  </svg>
);

const SKILL_GROUPS = [
  {
    label: "Tools",
    items: [
      { id: "figma", name: "Figma", icon: logo(figma) },
      { id: "framer", name: "Framer", icon: FramerLogo },
      { id: "illustrator", name: "Adobe Illustrator", icon: IllustratorLogo },
      { id: "indesign", name: "Adobe InDesign", icon: InDesignLogo },
      { id: "canva", name: "Canva", icon: logo(canva) },
      { id: "notion", name: "Notion", icon: logo(notion) },
      { id: "vscode", name: "VS Code", icon: logo(vscode) },
      { id: "git", name: "Git", icon: logo(git) },
      { id: "github", name: "GitHub", icon: logo(github) },
    ],
  },
  {
    label: "Front-End",
    items: [
      { id: "html", name: "HTML", icon: logo(html5) },
      { id: "css", name: "CSS", icon: logo(css3) },
      { id: "js", name: "JavaScript", icon: logo(javascript) },
      { id: "react", name: "React", icon: logo(react) },
    ],
  },
];

/* ---------- one shader + floating paths that stay behind About, Skills, Projects and the list below ---------- */
function ShaderZone({ children }) {
  return (
    <div className="relative" style={{ background: "#000" }}>
      <div className="sticky top-0 z-0 h-screen" aria-hidden="true">
        <ChromeArcs interactive={false} className="h-full w-full" />
        <div className="absolute inset-0 bg-black/40" />

        {/* floating paths: always there, one layer flowing each way, no section edges */}
        <FloatingPathsBackground
          position={1}
          className="absolute inset-0"
          opacity={0.2}
          colorClassName="text-white"
        />
        <FloatingPathsBackground
          position={-1}
          flip
          className="absolute inset-0"
          opacity={0.2}
          colorClassName="text-white"
        />
      </div>

      {/* soft fade from the hero gray into the shader, so there is no hard line */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[50vh]"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to bottom, #1f1f1f 0%, rgba(31,31,31,0.85) 20%, rgba(31,31,31,0.5) 50%, rgba(31,31,31,0.18) 80%, rgba(31,31,31,0) 100%)",
        }}
      />

      <div className="relative z-10 -mt-[100vh]">{children}</div>
    </div>
  );
}

function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center px-6 py-24 md:px-10 md:py-32"
      style={{ color: PAPER }}
    >
      <div className="mx-auto w-full max-w-5xl">
        <motion.h2
          variants={pop}
          custom={0}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="text-6xl font-extrabold leading-none tracking-[-0.05em] md:text-8xl lg:text-9xl"
        >
          About
        </motion.h2>
        <motion.p
          variants={pop}
          custom={0.2}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-8 max-w-3xl text-lg font-medium leading-[1.35] md:mt-10 md:text-2xl"
        >
          {ABOUT_TEXT}
        </motion.p>
      </div>
    </section>
  );
}

/* ---------- skills (stays pinned) + quote that reveals word by word beneath it ---------- */
const QUOTE =
  "I design products and make them look and feel better for real users, not just for mockups.";

const TOP_SPACE = 80; // clearance for the nav pill
const BOTTOM_SPACE = 104; // empty space at the bottom (keep until told to remove)

function Skills() {
  const ref = useRef(null);
  const contentRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Pinned frame is as tall as its content needs. If that is taller than the window,
  // it pins slightly higher so the bottom of the quote (and the bottom space) stays visible.
  const vh = useViewportHeight();
  const contentH = useElementHeight(contentRef);
  const frameH = Math.max(vh, TOP_SPACE + contentH + BOTTOM_SPACE);
  const stickyTop = Math.min(0, vh - frameH);

  // opening mark joins the first word, closing mark joins the last word
  const words = QUOTE.split(" ").map((word, i, all) => {
    if (i === 0) return `\u201C${word}`;
    if (i === all.length - 1) return `${word}\u201D`;
    return word;
  });

  return (
    <section
      ref={ref}
      id="skills"
      className="relative h-[250vh]"
      style={{ color: PAPER }}
    >
      <div
        className="sticky flex flex-col items-center justify-center px-6 md:px-10"
        style={{
          top: stickyTop,
          height: frameH,
          paddingTop: TOP_SPACE,
          paddingBottom: BOTTOM_SPACE,
        }}
      >
        <div ref={contentRef} className="flex w-full max-w-5xl flex-col items-center">
          <motion.div
            variants={pop}
            custom={0}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="w-full max-w-4xl rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-md md:p-10"
          >
            <h2 className="mb-10 text-center text-4xl font-extrabold leading-none tracking-[-0.04em] md:mb-12 md:text-6xl">
              Skills
            </h2>
            <DockTabs groups={SKILL_GROUPS} />
          </motion.div>

          <blockquote className="mt-12 w-full text-center text-2xl font-semibold leading-[1.3] tracking-tight md:mt-16 md:text-4xl">
            <span className="sr-only">{`\u201C${QUOTE}\u201D`}</span>
            <span aria-hidden="true">
              {words.map((word, i) => {
                const start = (i / words.length) * 0.7;
                return (
                  <Word key={i} progress={scrollYProgress} range={[start, start + 0.12]}>
                    {word}
                  </Word>
                );
              })}
            </span>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

/* ---------- projects: tabs with a description on the left and the project on the right ---------- */
const DEV_PROJECTS = [
  {
    value: "photobooth",
    label: "Polario Photobooth",
    content: {
      role: "Team Leader, UI Designer",
      title: "Polario Photobooth",
      description:
        "An online photobooth where users pick a polaroid layout, take photos, customize them and download polaroid-style outputs. I led a team of 3, designed the flow and interface in Figma, and helped build the front end.",
      linkText: "View on GitHub",
      href: "https://github.com/RisanShrestha05/Polario-Photobooth",
      image: "/dev-projects/polario.png",
    },
  },
  {
    value: "mixtape",
    label: "Mixtape",
    content: {
      role: "Designer, Developer",
      title: "Mixtape",
      description:
        "A platform to pick songs, leave a note and share a link. The recipient opens it to read the note and play the songs.",
      linkText: "View on GitHub",
      href: "https://github.com/RisanShrestha05/Mixtape",
      image: "/dev-projects/mixtape.png",
    },
  },
  {
    value: "vch",
    label: "VCH App",
    content: {
      role: "CE Lead (in development)",
      title: "VCH App",
      description:
        "A simulation app for the VCH framework, currently in development. I lead its development.",
      linkText: "View on GitHub",
      href: "https://github.com/VCH-Team/VCH-App",
      image: "/dev-projects/vch.png",
    },
  },
];

/* ---------- UI/UX projects: stacked one under the other inside one box, info left, image right ---------- */
const UX_PROJECTS = [
  {
    value: "ivory-elm",
    role: "UI Designer",
    title: "Ivory & Elm",
    description: "A website UI designed for an interior design brand.",
    tags: ["Figma", "Prototyping", "Wireframe", "User Interface"],
    caseStudy: "ivory-elm",
    image: "/ui-ux-projects/Ivory&Elm.png",
  },
  {
    value: "email-scraper",
    role: "UI Designer, Intern at Article Craft Pvt Ltd",
    title: "Email Scraper Website and Dashboard",
    description:
      "The website and dashboard UI for an email scraping tool, designed during my internship at Article Craft.",
    tags: ["Figma", "Prototyping", "Wireframe", "User Interface", "Team Collaboration"],
    caseStudy: "email-scraper",
    image: "/ui-ux-projects/Email Scraper.png",
  },
  {
    value: "trails-nepal",
    role: "UI Designer",
    title: "TrailsNepal",
    description:
      "A website UI built around the Himalayas, with a full-screen mountain hero, an About Us section and an Explore Us section featuring the peaks.",
    tags: ["Figma", "Prototyping", "Wireframe", "User Interface", "Scroll Animation"],
    image: "/ui-ux-projects/TrailsNepal.png",
  },
];

/* ---------- email marketing designs: 5 across, each at its full natural length ---------- */
/* Image paths start at the site root: files in public/emails/ are used as "/emails/..." (not "/public/emails/...") */
const EMAIL_DESIGNS = [
  { value: "email-1", title: "Email design 1", image: "/emails/email-1.png" },
  { value: "email-2", title: "Email design 2", image: "/emails/email-2.png" },
  { value: "email-3", title: "Email design 3", image: "/emails/email-3.png" },
  { value: "email-4", title: "Email design 4", image: "/emails/email-4.png" },
  { value: "email-5", title: "Email design 5", image: "/emails/email-5.png" },
];

/* The headings below are the section's titles, so there is no separate "Projects" title */
function Projects({ onOpenCaseStudy }) {
  return (
    <section
      id="projects"
      aria-label="Projects"
      className="relative z-10 px-6 pt-24 pb-0 md:px-10 md:pt-32 md:pb-0"
      style={{ color: PAPER }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <ProjectsTabs subheading="Dev Projects" tabs={DEV_PROJECTS} />
        <UxProjects
          subheading="UI/UX Projects"
          projects={UX_PROJECTS}
          onOpenCaseStudy={onOpenCaseStudy}
        />
        <EmailDesigns subheading="Email Marketing Designs" designs={EMAIL_DESIGNS} />
        <SideQuests />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative z-10 scroll-mt-24 px-6 pt-24 pb-12 md:scroll-mt-32 md:px-10 md:pt-32 md:pb-16"
      style={{ color: PAPER }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto flex w-full max-w-6xl flex-col gap-12 rounded-3xl bg-[#1E1E1E] p-6 md:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:p-14"
      >
        <h2 className="flex shrink-0 flex-col items-start text-5xl font-extrabold leading-[0.92] tracking-[-0.05em] sm:text-6xl md:text-7xl lg:text-8xl">
          <motion.span
            variants={pop}
            custom={0}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
          >
            Let&apos;s
          </motion.span>
          <motion.span
            variants={pop}
            custom={0.1}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
          >
            Work
          </motion.span>
          <motion.span
            variants={pop}
            custom={0.2}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
          >
            Together
          </motion.span>
        </h2>

        <motion.div
          variants={pop}
          custom={0.25}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="flex max-w-[34ch] flex-col items-start gap-6 text-left lg:items-end lg:text-right"
        >
          <p className="text-lg leading-relaxed text-[#e6e6e6]/80 md:text-xl">
            I&apos;m confident that my creativity and curiosity would make me a valuable addition to your team.
          </p>
          <CtaButton
            label="Get in Touch"
            onClick={() => window.open(LINKEDIN, "_blank", "noopener,noreferrer")}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

const FOOTER_NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const FOOTER_SOCIALS = [
  {
    label: "Instagram",
    href: INSTAGRAM,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: LINKEDIN,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: GITHUB,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
];

export default function App() {
  const [hash, setHash] = useState(() =>
    typeof window !== "undefined" ? window.location.hash : "",
  );

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const caseStudy =
    hash === "#case-study/ivory-elm"
      ? "ivory-elm"
      : hash === "#case-study/email-scraper"
        ? "email-scraper"
        : null;

  useEffect(() => {
    if (caseStudy) {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (hash === "#projects") {
      requestAnimationFrame(() => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "instant" });
      });
    }
  }, [caseStudy, hash]);

  if (caseStudy === "ivory-elm") {
    return (
      <IvoryAndElmCaseStudy
        onBack={() => {
          window.location.hash = "#projects";
        }}
      />
    );
  }

  if (caseStudy === "email-scraper") {
    return (
      <EmailScraperCaseStudy
        onBack={() => {
          window.location.hash = "#projects";
        }}
      />
    );
  }

  return (
    <main className="antialiased" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <AnimatedNavFramer />
      <Hero />
      <ShaderZone>
        <About />
        <Skills />
        <Projects
          onOpenCaseStudy={(slug) => {
            window.location.hash = `#case-study/${slug}`;
          }}
        />
        <Contact />
        <WordmarkRevealFooter
          wordmark="RISAN"
          brand={{
            name: "Risan Shrestha",
            blurb: "Don't forget to reach out.",
          }}
          cta={{
            label: "Get in Touch",
            onClick: () => {
              window.location.href = `mailto:${EMAIL}`;
            },
          }}
          navLinks={FOOTER_NAV}
          reachOut={{
            label: "Reach out",
            email: EMAIL,
            socials: FOOTER_SOCIALS,
          }}
          offices={[{ city: "Kathmandu", timeZone: "Asia/Kathmandu" }]}
        />
      </ShaderZone>
    </main>
  );
}