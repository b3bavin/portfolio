import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import heroPortrait from "@/assets/bavin-hero.jpg";

export function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative flex min-h-screen items-center overflow-hidden"
    >
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-sticker hero-sticker--top">
        <Sparkles className="h-4 w-4" />
        <span>Curiosity → craft</span>
      </div>
      <div aria-hidden="true" className="hero-orbit">
        <span />
      </div>

      <div className="hero-content">
        <div className="hero-copy">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="hero-kicker"
          >
            <span className="hero-status-dot" />
            Computer Science Student <span aria-hidden="true">/</span> Developer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="hero-title"
          >
            <span className="hero-title-intro">Hey, I&apos;m</span>
            <span className="hero-wordmark" aria-label="Bavin">
              B<span>Λ</span>VIN<span className="hero-period">.</span>
            </span>
            <span className="hero-title-caption">Bavinbala B. · Chennai, India</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="hero-description"
          >
            I build useful things for the web—thoughtful interfaces, full-stack products, and the
            details that make them feel just right.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="hero-actions"
          >
            <a href="#projects" className="brutal-button brutal-button--yellow">
              View projects <ArrowDownRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="brutal-button brutal-button--light">
              Contact me <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            className="hero-footnote"
          >
            Currently studying B.E. Computer Science at PSVPEC
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 28, rotate: 2 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="hero-portrait"
        >
          <div aria-hidden="true" className="hero-portrait-backdrop" />
          <div className="hero-portrait-frame">
            <img
              src={heroPortrait}
              alt="Portrait of Bavinbala B"
              className="hero-portrait-image"
              fetchPriority="high"
            />
            <span className="hero-photo-label">DEVELOPER IN PROGRESS ↗</span>
          </div>
          <div className="hero-speech">
            <span className="hero-speech-mark" aria-hidden="true">
              ✳
            </span>
            <p>Building with intention. Learning out loud.</p>
          </div>
          <span aria-hidden="true" className="hero-scribble">
            B.
          </span>
        </motion.div>
      </div>
      <a href="#about" className="hero-scroll" aria-label="Scroll to about">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDownRight className="h-4 w-4" />
      </a>
    </section>
  );
}
