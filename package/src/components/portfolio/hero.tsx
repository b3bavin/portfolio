import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroPortrait from "@/assets/bavin-professional.png";

export function Hero() {
  return (
    <section
      id="home"
      className="bg-hero-radial relative flex min-h-screen w-full items-center overflow-hidden"
    >
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="animate-float absolute left-[8%] top-[18%] h-72 w-72 rounded-full opacity-40 blur-3xl"
          style={{ background: "var(--glow)" }}
        />
        <div
          className="animate-float absolute right-[10%] top-[35%] h-80 w-80 rounded-full opacity-30 blur-3xl"
          style={{ animationDelay: "2s", background: "var(--glow-2)" }}
        />
      </div>

      <div className="hero-content">
        <div className="hero-copy text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:text-sm"
          >
            <span className="h-2 w-2 rounded-full bg-primary" />
            Full Stack Developer <span className="text-primary">•</span> Chennai, India
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="font-display text-6xl font-extrabold leading-[0.92] tracking-tight sm:text-7xl lg:text-8xl xl:text-[7.5rem]"
          >
            <span className="block">Hey, I&apos;m</span>
            <span className="mt-2 block font-serif font-normal italic text-gradient">
              Bavinbala B.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl lg:mx-0"
          >
            I build full-stack products and thoughtful web experiences, from responsive interfaces
            to backend APIs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8"
          >
            <p className="mb-3 text-sm font-semibold text-foreground/90">Have a project in mind?</p>
            <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <motion.a
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow"
                style={{ background: "var(--gradient-primary)" }}
              >
                Let&apos;s discuss it
                <ArrowRight className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                href="#projects"
                className="group glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                Explore my work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="hero-portrait"
        >
          <div aria-hidden className="hero-portrait-backdrop" />
          <div className="hero-portrait-frame">
            <img src={heroPortrait} alt="Bavinbala B" className="hero-portrait-image" />
          </div>

          <div className="hero-speech glass-strong">
            <p className="text-sm font-semibold leading-relaxed">
              I turn ideas into practical, polished digital experiences.
            </p>
            <span
              aria-hidden
              className="absolute -bottom-2 left-8 h-4 w-4 rotate-45 border-b border-r border-border/70 bg-card"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
