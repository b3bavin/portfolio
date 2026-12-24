import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  GraduationCap,
  MapPin,
  Award,
  Code2,
  Briefcase,
  Send,
  CheckCircle2,
  Trophy,
  X,
  Play,
  BookOpen,
  Calendar,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Sparkles,
  Coffee,
  type LucideIcon,
} from "lucide-react";
import { Section } from "./section";
import { SkillsMarquee } from "./skills-marquee";
import {
  getCodolioActivityCalendar,
  getCodolioHeatmapCells,
  getCodolioLeetCodeStats,
  type CodolioLeetCodeStats,
  type CodolioProfileResponse,
} from "./codolio-activity";
import { projects as projectData, type Project } from "@/data/projects";
import generatedDescriptions from "@/data/generated/project-descriptions.json";

const CODOLIO_URL = "https://codolio.com/profile/Bavinb3";
const CODOLIO_API_URL = "https://api.codolio.com/profile?userKey=Bavinb3";
const LEETCODE_URL = "https://leetcode.com/u/UTuHo955mv/";
const LEETCODE_API_URL = "https://alfa-leetcode-api.onrender.com/userProfile/UTuHo955mv";
const BLOG_URL = "https://artificialintelligenceguidence.blogspot.com/2026/06/what-is-ai.html";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/b3bavin" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/bavinbala-b-a31418330" },
  { icon: Trophy, label: "Codolio", href: CODOLIO_URL },
  { icon: Code2, label: "LeetCode", href: LEETCODE_URL },
  { icon: Mail, label: "Email", href: "mailto:bavinbala2006@outlook.com" },
];

/* ────────── ABOUT ────────── */
export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          A curious builder shaping <span className="text-gradient">the future web</span>
        </>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass relative overflow-hidden rounded-3xl p-8 sm:p-12"
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-30 blur-3xl"
          style={{ background: "var(--gradient-primary)" }}
        />
        <p className="font-serif text-2xl italic text-muted-foreground sm:text-3xl">
          "Design is not just what it looks like — it's how it works."
        </p>
        <p className="mt-6 text-lg leading-relaxed text-foreground/90">
          I'm <span className="font-semibold text-gradient">Bavinbala B</span>, a passionate Full
          Stack Developer and third-year B.E. Computer Science student at PSVPEC, Chennai. I turn
          complex problems into simple, beautiful interfaces — blending engineering rigor with a
          designer's eye.
        </p>
        <p className="mt-4 text-muted-foreground">
          When I'm not shipping code, I'm sharpening my algorithms on DSA problems, exploring cloud
          architecture, and studying design systems from Apple, Stripe, Linear, and Vercel.
        </p>
        <p className="mt-4 text-muted-foreground">
          I enjoy working across the stack—from shaping responsive interfaces with React and
          TypeScript to connecting them with APIs, databases, and cloud services. I focus on making
          useful, polished experiences and keep learning by turning ideas into practical projects.
        </p>
        <p className="mt-4 text-muted-foreground">
          Music production is another creative outlet I enjoy, giving me a different way to
          experiment with rhythm, details, and ideas.
        </p>
        <div className="mt-8">
          <InfoRow icon={MapPin} label="Location" value="Chennai, India" />
        </div>
      </motion.div>
    </Section>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.02 }}
      className="glass flex items-center gap-3 rounded-2xl px-4 py-3"
    >
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-glow"
        style={{ background: "var(--gradient-primary)" }}
      >
        <Icon className="h-4 w-4 text-primary-foreground" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-semibold">{value}</p>
      </div>
    </motion.div>
  );
}

/* ────────── EDUCATION ────────── */
export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title={
        <>
          My <span className="text-gradient">academic journey</span>
        </>
      }
      subtitle="Building a strong foundation in computer science while applying it through practical projects."
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="glass relative mx-auto max-w-5xl overflow-hidden rounded-3xl shadow-elevate"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{ background: "var(--gradient-hero)" }}
        />

        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border/60 bg-background/20">
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:px-8">
                  Qualification
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:px-8">
                  Institution
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:px-8">
                  Score
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  level: "B.E. — Computer Science",
                  school: "Prince Shri Venkateshwara Padmavathy Engineering College",
                  location: "Chennai, India",
                  score: "7.63",
                  mark: "CGPA",
                },
                {
                  level: "Higher Secondary — 12th",
                  school: "Jeeva Velu International School",
                  location: "Tiruvannamalai",
                  score: "69.4%",
                  mark: "Percentage",
                },
                {
                  level: "Secondary — 10th",
                  school: "Jeeva Velu International School",
                  location: "Tiruvannamalai",
                  score: "69.6%",
                  mark: "Percentage",
                },
              ].map((row, index) => (
                <motion.tr
                  key={row.level}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.45, delay: 0.1 + index * 0.08 }}
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.055)" }}
                  className="group border-b border-border/40 last:border-b-0"
                >
                  <td className="px-6 py-5 sm:px-8">
                    <div className="flex items-center gap-3">
                      <motion.div
                        whileHover={{ rotate: -8, scale: 1.08 }}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-primary-foreground shadow-glow"
                        style={{ background: "var(--gradient-primary)" }}
                      >
                        <GraduationCap className="h-5 w-5" />
                      </motion.div>
                      <span className="font-semibold text-foreground">{row.level}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 sm:px-8">
                    <p className="font-medium">{row.school}</p>
                    <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      {row.location}
                    </p>
                  </td>
                  <td className="px-6 py-5 text-right sm:px-8">
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      className="inline-flex min-w-24 flex-col items-center rounded-2xl px-4 py-3"
                      style={{ background: "var(--gradient-primary)" }}
                    >
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/80">
                        {row.mark}
                      </span>
                      <span className="mt-0.5 font-display text-xl font-bold text-primary-foreground">
                        {row.score}
                      </span>
                    </motion.div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </Section>
  );
}

/* ────────── SKILLS ────────── */
export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={
        <>
          Technologies I use to <span className="text-gradient">build & ship</span>
        </>
      }
      subtitle="A practical stack across programming, frontend, backend, cloud, data, and developer tooling."
    >
      <SkillsMarquee />
    </Section>
  );
}

/* ────────── PROJECTS ────────── */
const projects: Project[] = projectData.map((p) => ({
  ...p,
  aiDescription: (generatedDescriptions as Record<string, string>)[p.title] || p.aiDescription,
}));

export function Projects() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const swipeStartX = useRef<number | null>(null);
  const swipeMoved = useRef(false);

  const allTags = useMemo(() => {
    const s = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => s.add(t)));
    return ["All", ...Array.from(s)];
  }, []);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter))),
    [filter],
  );

  const activeProject = filtered[activeIndex % filtered.length];
  const slideOffsets = filtered.length > 1 ? [-1, 0, 1] : [0];
  const moveSlide = (direction: number) => {
    setSlideDirection(direction > 0 ? 1 : -1);
    setActiveIndex((current) => (current + direction + filtered.length) % filtered.length);
  };

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={
        <>
          Selected <span className="text-gradient">work</span>
        </>
      }
      subtitle="A closer look at the things I build. Choose a stack, then swipe or use the controls to explore."
    >
      {/* Filter chips */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          Filter by:
        </span>
        {allTags.map((t) => (
          <motion.button
            key={t}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setFilter(t);
              setActiveIndex(0);
              setSlideDirection(1);
            }}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              filter === t
                ? "text-primary-foreground shadow-glow"
                : "glass text-muted-foreground hover:text-foreground"
            }`}
            style={filter === t ? { background: "var(--gradient-primary)" } : undefined}
          >
            {t}
          </motion.button>
        ))}
      </div>

      <div className="relative mx-auto mt-6 max-w-6xl [perspective:1400px]">
        <div
          role="region"
          aria-label="Projects"
          aria-roledescription="carousel"
          className="relative flex h-[410px] touch-pan-y select-none items-center justify-center overflow-hidden sm:h-[440px] lg:h-[460px]"
          onPointerDown={(event) => {
            swipeStartX.current = event.clientX;
            swipeMoved.current = false;
          }}
          onPointerUp={(event) => {
            if (swipeStartX.current === null) return;
            const distance = event.clientX - swipeStartX.current;
            swipeStartX.current = null;
            if (Math.abs(distance) > 45) {
              swipeMoved.current = true;
              moveSlide(distance < 0 ? 1 : -1);
            }
          }}
          onPointerCancel={() => {
            swipeStartX.current = null;
          }}
          onClickCapture={(event) => {
            if (swipeMoved.current) {
              event.preventDefault();
              event.stopPropagation();
              swipeMoved.current = false;
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") moveSlide(1);
            if (event.key === "ArrowLeft") moveSlide(-1);
          }}
          tabIndex={0}
        >
          <AnimatePresence initial={false}>
            {slideOffsets.map((offset) => {
              const projectIndex = (activeIndex + offset + filtered.length * 2) % filtered.length;
              const project = filtered[projectIndex];
              const isActive = offset === 0;

              return (
                <motion.article
                  key={`${project.title}-${offset}`}
                  role={isActive ? "group" : "button"}
                  aria-roledescription={isActive ? "slide" : undefined}
                  aria-label={
                    isActive
                      ? `${project.title}, project ${activeIndex + 1} of ${filtered.length}`
                      : `Show ${project.title}`
                  }
                  tabIndex={isActive ? undefined : 0}
                  onClick={() => {
                    if (!isActive) moveSlide(offset);
                  }}
                  onKeyDown={(event) => {
                    if (!isActive && (event.key === "Enter" || event.key === " ")) {
                      event.preventDefault();
                      moveSlide(offset);
                    }
                  }}
                  initial={{
                    x: `${offset * 47 + slideDirection * 12}%`,
                    scale: (isActive ? 1 : 0.78) * 0.94,
                    opacity: 0,
                  }}
                  animate={{
                    x: `${offset * 47}%`,
                    scale: isActive ? 1 : 0.78,
                    rotateY: offset * -16,
                    opacity: isActive ? 1 : 0.72,
                    zIndex: isActive ? 10 : 5,
                  }}
                  exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.18 } }}
                  transition={{ type: "spring", stiffness: 180, damping: 24 }}
                  whileHover={isActive ? { y: -4 } : undefined}
                  className={`absolute h-[330px] w-[min(64vw,520px)] sm:h-[350px] lg:h-[370px] ${
                    isActive ? "cursor-default" : "cursor-pointer"
                  }`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div
                    className={`glass relative flex h-full flex-col overflow-hidden rounded-3xl border border-primary/30 shadow-2xl ${
                      isActive ? "ring-1 ring-primary/40" : "pointer-events-none"
                    }`}
                    style={{ background: "var(--card)" }}
                  >
                    <div
                      className="relative h-36 shrink-0 overflow-hidden sm:h-40"
                      style={{ background: project.gradient }}
                    >
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={isActive ? `${project.title} project preview` : ""}
                          className="h-full w-full object-contain p-4"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <span className="text-6xl" aria-hidden="true">
                            {project.emoji}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                      <div className="absolute left-4 top-3 rounded-full border border-white/30 bg-black/25 px-2.5 py-0.5 font-mono text-[10px] text-white/90 backdrop-blur">
                        {String(projectIndex + 1).padStart(2, "0")}
                      </div>
                      <h3 className="absolute bottom-3 left-4 right-4 font-display text-2xl font-bold text-white drop-shadow-lg sm:text-3xl">
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5">
                      <p className="font-display text-base font-semibold">{project.tagline}</p>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {project.aiDescription || project.description}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-border/70 bg-background/40 px-2 py-0.5 font-mono text-[9px] text-primary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-2.5">
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noreferrer"
                          tabIndex={isActive ? 0 : -1}
                          className="glass inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold hover:text-primary"
                        >
                          <Github className="h-3 w-3" /> Source
                        </a>
                        {project.live && project.live !== "#" && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            tabIndex={isActive ? 0 : -1}
                            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold text-primary-foreground shadow-glow"
                            style={{ background: "var(--gradient-primary)" }}
                          >
                            <Play className="h-3 w-3" /> Live
                          </a>
                        )}
                        <button
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => setOpenIdx(projects.indexOf(project))}
                          className="ml-auto inline-flex items-center gap-1 text-[10px] font-semibold text-primary hover:underline"
                        >
                          <BookOpen className="h-3 w-3" /> Details
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => moveSlide(-1)}
            aria-label="Previous project"
            className="absolute left-1 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-primary/30 bg-background/80 text-primary shadow-lg backdrop-blur transition-colors hover:bg-primary hover:text-primary-foreground sm:left-3 sm:h-10 sm:w-10"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => moveSlide(1)}
            aria-label="Next project"
            className="absolute right-1 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-primary/30 bg-background/80 text-primary shadow-lg backdrop-blur transition-colors hover:bg-primary hover:text-primary-foreground sm:right-3 sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-center gap-2" aria-label="Choose a project">
          {filtered.map((project, index) => (
            <button
              key={project.title}
              type="button"
              onClick={() => {
                setSlideDirection(index >= activeIndex ? 1 : -1);
                setActiveIndex(index);
              }}
              aria-label={`Show project ${index + 1}: ${project.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all ${
                index === activeIndex
                  ? "w-8 bg-primary"
                  : "w-2.5 bg-muted-foreground/40 hover:bg-primary/60"
              }`}
            />
          ))}
        </div>

        <p
          aria-live="polite"
          className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
        >
          {activeProject.title} · {activeIndex + 1} / {filtered.length}
          <span className="ml-2 hidden sm:inline">— Swipe or use controls</span>
        </p>
      </div>

      {/* Case study modal */}
      <AnimatePresence>
        {openIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setOpenIdx(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 24, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-8 shadow-elevate"
            >
              <button
                onClick={() => setOpenIdx(null)}
                className="glass absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              {(() => {
                const p = projects[openIdx];
                return (
                  <>
                    <div className="text-4xl">{p.emoji}</div>
                    <h3 className="mt-3 font-display text-3xl font-bold tracking-tight">
                      {p.title}
                    </h3>
                    <p className="font-serif italic text-muted-foreground">{p.tagline}</p>
                    <div className="mt-6 space-y-5">
                      <CaseBlock label="Problem" text={p.caseStudy.problem} />
                      <CaseBlock label="Approach" text={p.caseStudy.approach} />
                      <CaseBlock label="Outcome" text={p.caseStudy.outcome} />
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="glass rounded-full px-3 py-1 font-mono text-[11px]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex gap-2">
                      {p.live && p.live !== "#" && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-primary-foreground shadow-glow"
                          style={{ background: "var(--gradient-primary)" }}
                        >
                          <Play className="h-3.5 w-3.5" /> Open Live
                        </a>
                      )}
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                      >
                        <Github className="h-3.5 w-3.5" /> Source
                      </a>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

function CaseBlock({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary">{label}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">{text}</p>
    </div>
  );
}

/* ────────── CERTIFICATIONS ────────── */
type Cert = {
  org: string;
  title: string;
  blurb: string;
  href: string;
  emoji: string;
  date: string;
};

const certs: Cert[] = [
  {
    org: "Microsoft",
    title: "Azure Fundamentals — AZ-900",
    blurb: "Cloud concepts, core Azure services, security, pricing & support.",
    href: "#",
    emoji: "☁️",
    date: "2025",
  },
];

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title={
        <>
          Verified <span className="text-gradient">credentials</span>
        </>
      }
      subtitle="Ongoing learning, verified by the platforms that issued them."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certs.map((c, i) => (
          <motion.a
            key={c.title}
            href={c.href}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -8, rotate: -0.5 }}
            className="glass group relative flex flex-col overflow-hidden rounded-3xl p-6"
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-50"
              style={{ background: "var(--gradient-primary)" }}
            />
            <div className="relative flex items-start justify-between">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl text-3xl shadow-glow"
                style={{ background: "var(--gradient-primary)" }}
              >
                {c.emoji}
              </div>
              <CheckCircle2 className="h-5 w-5 text-primary" />
            </div>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              {c.org} • {c.date}
            </p>
            <h3 className="mt-1 font-display text-xl font-bold tracking-tight">{c.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{c.blurb}</p>
            <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-primary">
              Verify <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </motion.a>
        ))}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass flex flex-col items-center justify-center rounded-3xl border-2 border-dashed p-8 text-center"
        >
          <div className="animate-wiggle text-4xl">🎯</div>
          <p className="mt-3 font-display text-lg font-bold">More on the way</p>
          <p className="mt-1 text-xs text-muted-foreground">AWS · GCP · Full Stack pathways</p>
        </motion.div>
      </div>
    </Section>
  );
}

/* ────────── BLOG ────────── */
type Post = {
  title: string;
  excerpt: string;
  tag: string;
  date: string;
  readTime: string;
  thumb: string;
  href: string;
};

const posts: Post[] = [
  {
    title: "What is AI? A friendly primer",
    excerpt:
      "Kicking off the AI Guidance blog with a clear, no-jargon intro to artificial intelligence — what it is, how it learns, and why it matters.",
    tag: "AI",
    date: "Jun 2026",
    readTime: "5 min",
    thumb: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    href: BLOG_URL,
  },
];

export function Blog() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true });
  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  return (
    <Section
      id="blog"
      eyebrow="Blog"
      title={
        <>
          Notes from the <span className="text-gradient">build log</span>
        </>
      }
      subtitle="Essays on AI, frontend craft, algorithms, and cloud — written as I learn."
    >
      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {posts.map((p, i) => (
              <motion.a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="group relative flex min-w-0 shrink-0 grow-0 basis-[85%] flex-col overflow-hidden rounded-[2rem] border border-border bg-card/80 shadow-sm transition-shadow duration-300 hover:shadow-md sm:basis-[60%] md:basis-[45%] lg:basis-[32%]"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={p.thumb}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="w-fit rounded-full border border-primary/30 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-primary">
                    {p.tag}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {p.date}
                    </span>
                    <span>{p.readTime} read</span>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Read{" "}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <a
            href={BLOG_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            View all posts
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <div className="flex gap-2">
            <button
              onClick={scrollPrev}
              aria-label="Previous"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={scrollNext}
              aria-label="Next"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ────────── CODING PROFILES ────────── */
export function CodingProfiles() {
  const [stats, setStats] = useState<CodolioLeetCodeStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [codolioRefresh, setCodolioRefresh] = useState(0);
  const [codolioCalendar, setCodolioCalendar] = useState<Record<string, number> | null>(null);
  const [codolioLoading, setCodolioLoading] = useState(true);
  const [codolioError, setCodolioError] = useState(false);

  useEffect(() => {
    let active = true;

    const loadStats = async () => {
      try {
        setLoading(true);
        setError(false);
        const response = await fetch(LEETCODE_API_URL);
        if (!response.ok) throw new Error("Unable to load LeetCode stats");

        const data = await response.json();
        if (!active) return;
        if (typeof data.totalSolved !== "number") throw new Error("LeetCode profile unavailable");

        const allSubmissions = data.totalSubmissions?.find(
          (item: { difficulty: string }) => item.difficulty === "All",
        );
        const acceptedSubmissions = allSubmissions?.count ?? data.totalSolved;
        const totalSubmissionCount = allSubmissions?.submissions ?? acceptedSubmissions;

        setStats({
          totalSolved: data.totalSolved ?? 0,
          easySolved: data.easySolved ?? 0,
          mediumSolved: data.mediumSolved ?? 0,
          hardSolved: data.hardSolved ?? 0,
          ranking: data.ranking ?? 0,
          acceptanceRate: totalSubmissionCount
            ? Math.round((acceptedSubmissions / totalSubmissionCount) * 100)
            : 0,
        });
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadStats();
    const interval = window.setInterval(loadStats, 5 * 60 * 1000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    let active = true;

    const loadCodolioActivity = async () => {
      try {
        setCodolioLoading(true);
        setCodolioError(false);
        const response = await fetch(CODOLIO_API_URL, { cache: "no-store" });
        if (!response.ok) throw new Error("Unable to load Codolio activity");

        const profile: CodolioProfileResponse = await response.json();
        const platformProfiles = profile.data?.platformProfiles?.platformProfiles;
        if (!Array.isArray(platformProfiles)) throw new Error("Codolio activity is unavailable");
        const leetcodeStats = getCodolioLeetCodeStats(profile);
        if (active) {
          if (leetcodeStats) setStats(leetcodeStats);
          setCodolioCalendar(getCodolioActivityCalendar(profile));
        }
      } catch {
        if (active) setCodolioError(true);
      } finally {
        if (active) setCodolioLoading(false);
      }
    };

    loadCodolioActivity();
    const interval = window.setInterval(loadCodolioActivity, 5 * 60 * 1000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, [codolioRefresh]);

  const difficultyStats = [
    { label: "Easy", value: stats?.easySolved, color: "text-emerald-400", dot: "bg-emerald-400" },
    { label: "Medium", value: stats?.mediumSolved, color: "text-amber-400", dot: "bg-amber-400" },
    { label: "Hard", value: stats?.hardSolved, color: "text-rose-400", dot: "bg-rose-400" },
  ];
  const codolioHeatmapCells = getCodolioHeatmapCells(codolioCalendar ?? {});
  const codolioTotalActivity = Object.values(codolioCalendar ?? {}).reduce(
    (total, count) => total + count,
    0,
  );
  const codolioActiveDays = Object.values(codolioCalendar ?? {}).filter(
    (count) => count > 0,
  ).length;

  return (
    <Section
      id="coding-profiles"
      eyebrow="Coding Profiles"
      title={
        <>
          Problem-solving <span className="text-gradient">in motion</span>
        </>
      }
      subtitle="Live LeetCode and Codolio profiles, connected to my coding activity."
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass mx-auto max-w-6xl rounded-3xl p-6 sm:p-8"
      >
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0">
            {loading && !stats ? (
              <div className="grid gap-4 sm:grid-cols-4">
                {[0, 1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-28 animate-pulse rounded-2xl border border-border bg-muted/30"
                  />
                ))}
              </div>
            ) : error && !stats ? (
              <div className="text-center">
                <p className="text-muted-foreground">Live stats are temporarily unavailable.</p>
                <a
                  href={LEETCODE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  View LeetCode profile <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-2xl border border-border/70 bg-background/40 p-5 text-center">
                    <Code2 className="mx-auto h-5 w-5 text-primary" />
                    <p className="mt-3 font-display text-3xl font-bold">
                      {stats?.totalSolved ?? 0}
                    </p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Solved
                    </p>
                  </div>
                  {difficultyStats.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-border/70 bg-background/40 p-5 text-center"
                    >
                      <span className={`mx-auto block h-2.5 w-2.5 rounded-full ${item.dot}`} />
                      <p className={`mt-3 font-display text-3xl font-bold ${item.color}`}>
                        {item.value ?? 0}
                      </p>
                      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border/70 bg-background/40 px-5 py-4 sm:flex-row">
                  <div className="flex gap-6 text-sm">
                    <div>
                      <span className="text-muted-foreground">Global rank </span>
                      <span className="font-semibold">
                        {stats?.ranking ? stats.ranking.toLocaleString() : "N/A"}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Acceptance </span>
                      <span className="font-semibold">
                        {stats?.acceptanceRate ? `${stats.acceptanceRate}%` : "N/A"}
                      </span>
                    </div>
                  </div>
                  <a
                    href={LEETCODE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    View LeetCode <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </>
            )}
          </div>

          <aside className="min-w-0 rounded-2xl border border-border/70 bg-background/40 p-5 lg:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    Codolio
                  </p>
                  <p className="mt-1 text-sm font-semibold">Live heatmap &amp; activity</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCodolioRefresh((value) => value + 1)}
                className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {codolioLoading ? "Updating…" : "Refresh"}
              </button>
            </div>
            {codolioError && !codolioCalendar ? (
              <p className="mt-4 rounded-xl border border-border/60 bg-card p-5 text-sm text-muted-foreground">
                Codolio activity is temporarily unavailable. Try refreshing or open your Codolio
                profile.
              </p>
            ) : codolioLoading && !codolioCalendar ? (
              <div className="mt-4 h-32 animate-pulse rounded-xl border border-border/60 bg-card" />
            ) : codolioHeatmapCells.length > 0 ? (
              <>
                <div className="mt-4 flex flex-wrap gap-3 text-xs">
                  <span className="rounded-full border border-border/60 bg-card px-3 py-1.5">
                    <strong>{codolioTotalActivity.toLocaleString()}</strong> submissions
                  </span>
                  <span className="rounded-full border border-border/60 bg-card px-3 py-1.5">
                    <strong>{codolioActiveDays.toLocaleString()}</strong> active days
                  </span>
                  <span className="rounded-full border border-border/60 bg-card px-3 py-1.5 text-muted-foreground">
                    All available history · Since{" "}
                    {codolioHeatmapCells.find((cell) => cell.count > 0)?.date}
                  </span>
                </div>
                <div className="mt-4 overflow-x-auto rounded-xl border border-border/60 bg-card p-4">
                  <div
                    className="grid w-max grid-flow-col grid-rows-7 auto-cols-[12px] gap-1"
                    aria-label="Codolio all-time coding activity heatmap"
                  >
                    {codolioHeatmapCells.map((cell) => {
                      const level =
                        cell.count === 0
                          ? 0
                          : cell.count < 3
                            ? 1
                            : cell.count < 6
                              ? 2
                              : cell.count < 10
                                ? 3
                                : 4;
                      const colors = [
                        "bg-muted/50",
                        "bg-emerald-400/30",
                        "bg-emerald-400/50",
                        "bg-emerald-400/75",
                        "bg-emerald-400",
                      ];
                      return (
                        <span
                          key={cell.date}
                          title={`${cell.date}: ${cell.count} submission${cell.count === 1 ? "" : "s"}`}
                          className={`h-3 w-3 rounded-[3px] ${colors[level]}`}
                        />
                      );
                    })}
                  </div>
                  <div className="mt-3 flex items-center justify-end gap-1 text-[10px] text-muted-foreground">
                    <span>Less</span>
                    {[
                      "bg-muted/50",
                      "bg-emerald-400/30",
                      "bg-emerald-400/50",
                      "bg-emerald-400/75",
                      "bg-emerald-400",
                    ].map((color) => (
                      <span key={color} className={`h-3 w-3 rounded-[3px] ${color}`} />
                    ))}
                    <span>More</span>
                  </div>
                </div>
              </>
            ) : (
              <p className="mt-4 rounded-xl border border-border/60 bg-card p-5 text-sm text-muted-foreground">
                No coding activity is available on Codolio yet.
              </p>
            )}
            <a
              href={CODOLIO_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"
              style={{ background: "var(--gradient-primary)" }}
            >
              Open Codolio <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </aside>
        </div>
      </motion.div>
    </Section>
  );
}

/* ────────── EXPERIENCE ────────── */
const careerTimeline = [
  {
    category: "Leadership",
    title: "Creatives Head",
    organization: "Rotaract Club of PSVPEC",
    period: "2026–2027 Rotary Year",
    description:
      "Leading the club's creative direction through visual campaigns, event promotion, and engaging communications.",
    icon: Sparkles,
  },
  {
    category: "Internship",
    title: "Web Development Intern",
    organization: "D.L.K Technologies Private Limited",
    period: "16 Nov – 16 Dec 2026",
    description:
      "Built RentMyThings, a full-stack rental marketplace with a React frontend, Spring Boot backend, MySQL database, and REST APIs. Gained hands-on experience with authentication and Razorpay payment integration.",
    icon: Briefcase,
    link: "https://github.com/b3bavin/RentMyThings",
  },
];

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          Career <span className="text-gradient">journey</span>
        </>
      }
      subtitle="A timeline of the roles and experiences shaping my path in technology and creative leadership."
    >
      <div className="relative mx-auto max-w-5xl py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent lg:left-1/2"
        />
        <div className="space-y-8 lg:space-y-12">
          {careerTimeline.map((entry, index) => {
            const Icon = entry.icon;
            const cardSide = index % 2 === 0 ? "lg:col-start-3" : "lg:col-start-1";

            return (
              <div
                key={entry.title}
                className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-4 lg:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)] lg:gap-x-0"
              >
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, type: "spring", stiffness: 260 }}
                  className="relative z-10 col-start-1 row-start-1 flex justify-center pt-6 lg:col-start-2 lg:pt-7"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-glow">
                    <Icon className="h-4 w-4" />
                  </span>
                </motion.div>

                <motion.article
                  initial={{ opacity: 0, x: index % 2 === 0 ? 32 : -32, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className={`glass group relative col-start-2 row-start-1 overflow-hidden rounded-3xl p-6 shadow-elevate sm:p-8 lg:col-span-1 ${cardSide}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20 transition-opacity group-hover:opacity-35"
                    style={{ background: "var(--gradient-hero)" }}
                  />
                  <div className="relative">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                        {entry.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        <Calendar className="h-3.5 w-3.5" />
                        {entry.period}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                      {entry.title}
                    </h3>
                    <p className="mt-2 font-semibold text-foreground/90">{entry.organization}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {entry.description}
                    </p>
                    {entry.link && (
                      <a
                        href={entry.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"
                        style={{ background: "var(--gradient-primary)" }}
                      >
                        View RentMyThings <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

/* ────────── CONTACT ────────── */
export function Contact() {
  const [openingEmail, setOpeningEmail] = useState(false);
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Let's build <span className="text-gradient">something great</span>
        </>
      }
      subtitle="Open to internships, freelance projects, and collaborations. Say hi — I reply fast."
    >
      <div className="grid gap-6 lg:grid-cols-5">
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const subject = String(formData.get("subject") ?? "Portfolio enquiry");
            const name = String(formData.get("name") ?? "");
            const email = String(formData.get("email") ?? "");
            const message = String(formData.get("message") ?? "");
            const body = `From: ${name} (${email})\n\n${message}`;
            setOpeningEmail(true);
            window.location.href = `mailto:bavinbala2006@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.setTimeout(() => setOpeningEmail(false), 3000);
          }}
          className="glass space-y-4 rounded-3xl p-8 lg:col-span-3"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" name="name" placeholder="Your name" />
            <Field label="Email" name="email" type="email" placeholder="you@domain.com" />
          </div>
          <Field label="Subject" name="subject" placeholder="What's this about?" />
          <div>
            <label
              htmlFor="message"
              className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
            >
              Message
            </label>
            <textarea
              required
              id="message"
              name="message"
              rows={5}
              placeholder="Tell me about your project or opportunity…"
              className="glass w-full rounded-2xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow sm:w-auto"
            style={{ background: "var(--gradient-primary)" }}
          >
            {openingEmail ? (
              <>
                <Send className="h-4 w-4" /> Opening email app
              </>
            ) : (
              <>
                Open email app <Send className="h-4 w-4" />
              </>
            )}
          </motion.button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-3 lg:col-span-2"
        >
          {socials.map(({ icon: Icon, label, href }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ x: 6, scale: 1.02 }}
              className="glass group flex items-center gap-4 rounded-2xl p-4"
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl shadow-glow"
                style={{ background: "var(--gradient-primary)" }}
              >
                <Icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-sm font-semibold">Connect →</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
      >
        {label}
      </label>
      <input
        required
        type={type}
        name={name}
        id={name}
        placeholder={placeholder}
        className="glass w-full rounded-2xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}

/* ────────── FOOTER ────────── */
const footerLinks = {
  Explore: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Blog", href: "#blog" },
    { label: "Coding Profiles", href: "#coding-profiles" },
  ],
  Elsewhere: [
    { label: "GitHub", href: "https://github.com/b3bavin" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bavinbala-b-a31418330" },
    { label: "Codolio", href: CODOLIO_URL },
    { label: "LeetCode", href: LEETCODE_URL },
    { label: "Blog", href: BLOG_URL },
  ],
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/60">
      {/* Giant background wordmark */}
      <div
        className="pointer-events-none absolute inset-x-0 -bottom-10 select-none text-center font-display text-[26vw] font-black leading-none tracking-tighter text-transparent opacity-[0.08] sm:text-[22vw]"
        style={{
          WebkitTextStroke: "1px currentColor",
        }}
        aria-hidden
      >
        BAVINBALA
      </div>
      <div
        className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--gradient-primary)" }}
      />

      <div className="relative mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-black text-primary-foreground shadow-glow"
                style={{ background: "var(--gradient-primary)" }}
              >
                B
              </span>
              <span className="font-display text-xl font-black">
                Bavinbala <span className="text-gradient">B</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm font-serif text-base italic text-muted-foreground">
              "Ship kind software. Sweat the details. Keep the coffee close."
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-primary" /> Available for internships
              </span>
              <span className="inline-flex items-center gap-1">
                <Coffee className="h-3.5 w-3.5 text-primary" /> Powered by filter coffee
              </span>
            </div>
          </div>

          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group}>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
                {group}
              </p>
              <ul className="mt-4 space-y-2">
                {items.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span>{l.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Bavinbala B — Crafted with{" "}
            <Heart className="inline h-3 w-3 fill-primary text-primary" /> in Chennai.
          </p>
          <div className="flex gap-2">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="glass flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-110 hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
