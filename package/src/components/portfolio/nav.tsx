import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#blog", label: "Blog" },
  { href: "#certifications", label: "Certs" },
  { href: "#coding-profiles", label: "Coding Profiles" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-4 z-50 mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all sm:px-6 ${
        scrolled ? "glass-strong shadow-elevate" : "glass"
      }`}
    >
      <a href="#home" className="flex items-center gap-2 pl-2">
        <motion.span
          whileHover={{ rotate: 12, scale: 1.1 }}
          className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-primary-foreground shadow-glow"
          style={{ background: "var(--gradient-primary)" }}
        >
          B
        </motion.span>
        <span className="font-display text-base font-bold tracking-tight">bavin<span className="text-gradient">bala</span></span>
      </a>

      <nav className="hidden items-center gap-0.5 lg:flex">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {l.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <a
          href="/bavin-resume.doc"
          download
          title="Download resume"
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-primary-foreground shadow-glow sm:px-4 sm:text-sm"
          style={{ background: "var(--gradient-primary)" }}
        >
          <Download className="h-3.5 w-3.5" />
          Resume
        </a>
        <ThemeToggle />
        <button
          onClick={() => setOpen(!open)}
          className="glass flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-strong absolute inset-x-0 top-full mt-2 flex flex-col gap-1 rounded-2xl p-3 lg:hidden"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm hover:bg-secondary"
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
