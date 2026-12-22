import { motion } from "framer-motion";

type Skill = { name: string; slug: string; color?: string; mark?: string };

const programmingLanguages: Skill[] = [
  { name: "Java", slug: "openjdk", color: "ED8B00" },
  { name: "Python", slug: "python", color: "3776AB" },
  { name: "C", slug: "c", color: "A8B9CC" },
  { name: "C++", slug: "cplusplus", color: "00599C" },
  { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
  { name: "TypeScript", slug: "typescript", color: "3178C6" },
];

const frontendBackend: Skill[] = [
  { name: "React", slug: "react", color: "61DAFB" },
  { name: "HTML5", slug: "html5", color: "E34F26" },
  { name: "CSS3", slug: "css", color: "1572B6" },
  { name: "Tailwind CSS", slug: "tailwindcss", color: "06B6D4" },
  { name: "Spring Boot", slug: "springboot", color: "6DB33F" },
  { name: "Node.js", slug: "nodedotjs", color: "5FA04E" },
  { name: "Express", slug: "express" },
];

const databasesCloud: Skill[] = [
  { name: "MySQL", slug: "mysql", color: "4479A1" },
  { name: "MongoDB", slug: "mongodb", color: "47A248" },
  { name: "Firebase", slug: "firebase", color: "DD2C00" },
  { name: "PostgreSQL", slug: "postgresql", color: "4169E1" },
  { name: "Azure", slug: "microsoftazure", color: "0078D4", mark: "Az" },
];

const aiTools: Skill[] = [
  { name: "ChatGPT", slug: "openai", mark: "AI" },
  { name: "Gemini", slug: "googlegemini", color: "8E75B2" },
  { name: "Claude", slug: "anthropic" },
  { name: "GitHub Copilot", slug: "githubcopilot" },
  { name: "Cursor", slug: "cursor" },
  { name: "Claude Code", slug: "anthropic" },
  { name: "OpenAI Codex", slug: "openai", mark: "AI" },
  { name: "Lovable", slug: "lovable", mark: "Lo" },
  { name: "v0", slug: "vercel" },
  { name: "Canva AI", slug: "canva", mark: "Ca" },
  { name: "Figma AI", slug: "figma" },
];

const developerTools: Skill[] = [
  { name: "Git", slug: "git", color: "F05032" },
  { name: "GitHub", slug: "github" },
  { name: "Postman", slug: "postman", color: "FF6C37" },
  { name: "IntelliJ IDEA", slug: "intellijidea", color: "000000" },
  { name: "VS Code", slug: "visualstudiocode", color: "007ACC", mark: "VS" },
  { name: "Docker", slug: "docker", color: "2496ED" },
  { name: "Vercel", slug: "vercel" },
];

function logoUrl(s: Skill) {
  return `https://cdn.simpleicons.org/${s.slug}${s.color ? `/${s.color}` : ""}`;
}

function Row({ items, reverse = false }: { items: Skill[]; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className="skills-row relative overflow-hidden py-2">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <div
        className={`skills-track flex w-max gap-4 ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}
      >
        {row.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.12, y: -6, rotate: [-1, 2, -1] }}
            className="skills-item glass flex min-w-[9rem] items-center gap-3 rounded-2xl px-5 py-3 text-sm font-medium"
          >
            {s.mark ? (
              <span
                aria-hidden="true"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-secondary text-[9px] font-bold"
                style={{ color: s.color ? `#${s.color}` : undefined }}
              >
                {s.mark}
              </span>
            ) : (
              <img
                src={logoUrl(s)}
                alt=""
                width={22}
                height={22}
                loading="lazy"
                className="h-6 w-6 shrink-0"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            )}
            <span>{s.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Group({
  title,
  emoji,
  items,
  reverse,
}: {
  title: string;
  emoji: string;
  items: Skill[];
  reverse?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="skills-group glass rounded-3xl p-6 sm:p-8"
    >
      <div className="skills-group-heading mb-4 flex items-baseline gap-3">
        <span className="animate-wiggle inline-block text-2xl">{emoji}</span>
        <h3 className="skills-group-title font-display text-xl font-bold tracking-tight sm:text-2xl">
          {title}
        </h3>
        <span className="skills-group-count ml-auto font-mono text-xs text-muted-foreground">
          {items.length} technologies
        </span>
      </div>
      <Row items={items} reverse={reverse} />
    </motion.div>
  );
}

export function SkillsMarquee() {
  return (
    <div className="skills-groups grid gap-5">
      <Group title="Programming Languages" emoji="⌨️" items={programmingLanguages} />
      <Group title="Frontend & Backend" emoji="🧩" items={frontendBackend} reverse />
      <Group title="Databases & Cloud" emoji="☁️" items={databasesCloud} />
      <Group title="AI Tools" emoji="🤖" items={aiTools} reverse />
      <Group title="Developer Tools" emoji="🛠️" items={developerTools} />
    </div>
  );
}
