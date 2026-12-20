import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  Github, Linkedin, Mail, ExternalLink, GraduationCap, MapPin, Award,
  Code2, Briefcase, Send, CheckCircle2, Trophy, X, Play, BookOpen, Calendar,
  ArrowUpRight, ChevronLeft, ChevronRight, Heart, Sparkles, Coffee,
} from "lucide-react";
import { Section } from "./section";
import { SkillsMarquee } from "./skills-marquee";
import { projects as projectData, type Project } from "@/data/projects";
import generatedDescriptions from "@/data/generated/project-descriptions.json";

const CODOLIO_URL = "https://codolio.com/profile/Bavinb3";
const BLOG_URL = "https://artificialintelligenceguidence.blogspot.com/2026/06/what-is-ai.html";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/b3bavin" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/bavinbala-b-a31418330" },
  { icon: Trophy, label: "Codolio", href: CODOLIO_URL },
  { icon: Mail, label: "Email", href: "mailto:bavinbala2006@outlook.com" },
];

/* ────────── ABOUT ────────── */
export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={<>A curious builder shaping <span className="text-gradient">the future web</span></>}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass relative overflow-hidden rounded-3xl p-8 sm:p-12"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ background: "var(--gradient-primary)" }} />
        <p className="font-serif text-2xl italic text-muted-foreground sm:text-3xl">"Design is not just what it looks like — it's how it works."</p>
        <p className="mt-6 text-lg leading-relaxed text-foreground/90">
          I'm <span className="font-semibold text-gradient">Bavinbala B</span>, a passionate Full Stack Developer and third-year
          B.E. Computer Science student at PSVPEC, Chennai. I turn complex problems into
          simple, beautiful interfaces — blending engineering rigor with a designer's eye.
        </p>
        <p className="mt-4 text-muted-foreground">
          When I'm not shipping code, I'm sharpening my algorithms on DSA problems,
          exploring cloud architecture, and studying design systems from Apple, Stripe,
          Linear, and Vercel.
        </p>
        <p className="mt-4 text-muted-foreground">
          I enjoy working across the stack—from shaping responsive interfaces with
          React and TypeScript to connecting them with APIs, databases, and cloud
          services. I focus on making useful, polished experiences and keep learning
          by turning ideas into practical projects.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <InfoRow icon={GraduationCap} label="Education" value="B.E. CSE, PSVPEC" />
          <InfoRow icon={Award} label="CGPA" value="7.63 / 10" />
          <InfoRow icon={MapPin} label="Location" value="Chennai, India" />
          <InfoRow icon={Code2} label="Focus" value="Full Stack + DSA" />
        </div>
      </motion.div>
    </Section>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <motion.div whileHover={{ y: -3, scale: 1.02 }} className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-glow" style={{ background: "var(--gradient-primary)" }}>
        <Icon className="h-4 w-4 text-primary-foreground" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-semibold">{value}</p>
      </div>
    </motion.div>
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
  aiDescription:
    (generatedDescriptions as Record<string, string>)[p.title] || p.aiDescription,
}));

export function Projects() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");

  const allTags = useMemo(() => {
    const s = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => s.add(t)));
    return ["All", ...Array.from(s)];
  }, []);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter))),
    [filter],
  );

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={<>Selected <span className="text-gradient">work</span></>}
      subtitle="A collection of my recent work and personal projects. Filter by stack, click for a case study, or jump straight to Source / Demo."
    >
      {/* Filter chips */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Filter by:</span>
        {allTags.map((t) => (
          <motion.button
            key={t}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter(t)}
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

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.article
              key={p.title}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="glass group relative flex flex-col overflow-hidden rounded-3xl shadow-elevate"
            >
              {/* Colored hero banner */}
              <div
                className="relative flex aspect-[16/10] items-center justify-center overflow-hidden"
                style={{ background: p.gradient }}
              >
                {p.image ? (
                  <>
                    <img
                      src={p.image}
                      alt={`${p.title} thumbnail`}
                      className="absolute inset-0 h-full w-full object-contain p-6"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-6 pb-4 pt-10">
                      <h4 className="text-center font-display text-2xl font-black leading-tight text-white drop-shadow-lg sm:text-3xl">
                        {p.title}
                      </h4>
                    </div>
                  </>
                ) : (
                  <>
                    <motion.h4
                      whileHover={{ scale: 1.05 }}
                      className="px-6 text-center font-display text-2xl font-black leading-tight text-white/95 drop-shadow-lg sm:text-3xl"
                    >
                      {p.title}
                    </motion.h4>
                    <span className="absolute right-3 top-3 text-3xl">{p.emoji}</span>
                  </>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-bold tracking-tight">{p.tagline}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.aiDescription || p.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="glass rounded-full px-2.5 py-0.5 font-mono text-[10px] text-primary">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border/60 pt-4">
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold hover:text-primary"
                  >
                    <Github className="h-3.5 w-3.5" /> Source
                  </a>
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-primary-foreground shadow-glow"
                      style={{ background: "var(--gradient-primary)" }}
                    >
                      <Play className="h-3.5 w-3.5" /> Live Demo
                    </a>
                  )}
                  <button
                    onClick={() => setOpenIdx(projects.indexOf(p))}
                    className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Case
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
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
                    <h3 className="mt-3 font-display text-3xl font-bold tracking-tight">{p.title}</h3>
                    <p className="font-serif italic text-muted-foreground">{p.tagline}</p>
                    <div className="mt-6 space-y-5">
                      <CaseBlock label="Problem" text={p.caseStudy.problem} />
                      <CaseBlock label="Approach" text={p.caseStudy.approach} />
                      <CaseBlock label="Outcome" text={p.caseStudy.outcome} />
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="glass rounded-full px-3 py-1 font-mono text-[11px]">{t}</span>
                      ))}
                    </div>
                    <div className="mt-6 flex gap-2">
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-primary-foreground shadow-glow" style={{ background: "var(--gradient-primary)" }}>
                          <Play className="h-3.5 w-3.5" /> Open Live
                        </a>
                      )}
                      <a href={p.repo} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold">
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
type Cert = { org: string; title: string; blurb: string; href: string; emoji: string; date: string };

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
      title={<>Verified <span className="text-gradient">credentials</span></>}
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
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-50" style={{ background: "var(--gradient-primary)" }} />
            <div className="relative flex items-start justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl text-3xl shadow-glow" style={{ background: "var(--gradient-primary)" }}>
                {c.emoji}
              </div>
              <CheckCircle2 className="h-5 w-5 text-primary" />
            </div>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{c.org} • {c.date}</p>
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
    excerpt: "Kicking off the AI Guidance blog with a clear, no-jargon intro to artificial intelligence — what it is, how it learns, and why it matters.",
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
      title={<>Notes from the <span className="text-gradient">build log</span></>}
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
                    Read <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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

/* ────────── CODOLIO ────────── */
export function Codolio() {
  return (
    <Section
      id="codolio"
      eyebrow="Codolio"
      title={<>Sharpening on <span className="text-gradient">algorithms</span></>}
      subtitle="Explore my problem-solving profile on Codolio."
    >
      <motion.a
        href={CODOLIO_URL}
        target="_blank"
        rel="noreferrer"
        whileHover={{ y: -3 }}
        className="mx-auto inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow"
        style={{ background: "var(--gradient-primary)" }}
      >
        Know more on Codolio <ExternalLink className="h-4 w-4" />
      </motion.a>
    </Section>
  );
}

/* ────────── EXPERIENCE ────────── */
export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title={<>Career <span className="text-gradient">so far</span></>}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass relative overflow-hidden rounded-3xl p-10 text-center sm:p-16"
      >
        <div className="absolute inset-0 opacity-30" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl shadow-glow"
            style={{ background: "var(--gradient-primary)" }}
          >
            <Briefcase className="h-8 w-8 text-primary-foreground" />
          </motion.div>
          <h3 className="mt-6 font-display text-2xl font-bold sm:text-3xl">
            Web Development Intern
          </h3>
          <p className="mt-2 text-base font-semibold text-primary">
            D.L.K Technologies Private Limited
          </p>
          <span className="mt-3 inline-flex rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
            16 Nov 2026 – 16 Dec 2026 · 1 month
          </span>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Built RentMyThings, a full-stack rental marketplace with a React frontend,
            Spring Boot backend, MySQL database, and REST APIs. Gained hands-on
            experience with authentication and Razorpay payment integration.
          </p>
          <a
            href="https://github.com/b3bavin/RentMyThings"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"
            style={{ background: "var(--gradient-primary)" }}
          >
            View RentMyThings <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </motion.div>
    </Section>
  );
}

/* ────────── CONTACT ────────── */
export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<>Let's build <span className="text-gradient">something great</span></>}
      subtitle="Open to internships, freelance projects, and collaborations. Say hi — I reply fast."
    >
      <div className="grid gap-6 lg:grid-cols-5">
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3000); }}
          className="glass space-y-4 rounded-3xl p-8 lg:col-span-3"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" name="name" placeholder="Your name" />
            <Field label="Email" name="email" type="email" placeholder="you@domain.com" />
          </div>
          <Field label="Subject" name="subject" placeholder="What's this about?" />
          <div>
            <label className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Message</label>
            <textarea
              required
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
            {sent ? (<><CheckCircle2 className="h-4 w-4" /> Message Sent</>) : (<>Send Message <Send className="h-4 w-4" /></>)}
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
              <div className="flex h-11 w-11 items-center justify-center rounded-xl shadow-glow" style={{ background: "var(--gradient-primary)" }}>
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

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        required
        type={type}
        name={name}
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
    { label: "Codolio", href: "#codolio" },
  ],
  Elsewhere: [
    { label: "GitHub", href: "https://github.com/b3bavin" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bavinbala-b-a31418330" },
    { label: "Codolio", href: CODOLIO_URL },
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
      <div className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full opacity-30 blur-3xl" style={{ background: "var(--gradient-primary)" }} />

      <div className="relative mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-black text-primary-foreground shadow-glow" style={{ background: "var(--gradient-primary)" }}>B</span>
              <span className="font-display text-xl font-black">Bavinbala <span className="text-gradient">B</span></span>
            </div>
            <p className="mt-4 max-w-sm font-serif text-base italic text-muted-foreground">
              "Ship kind software. Sweat the details. Keep the coffee close."
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Sparkles className="h-3.5 w-3.5 text-primary" /> Available for internships</span>
              <span className="inline-flex items-center gap-1"><Coffee className="h-3.5 w-3.5 text-primary" /> Powered by filter coffee</span>
            </div>
          </div>

          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group}>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary">{group}</p>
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
            © {new Date().getFullYear()} Bavinbala B — Crafted with <Heart className="inline h-3 w-3 fill-primary text-primary" /> in Chennai.
          </p>
          <div className="flex gap-2">
            {socials.map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="glass flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-110 hover:text-primary">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
