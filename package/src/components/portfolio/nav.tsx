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
  { href: "#coding-profiles", label: "Coding" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = links
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.1, 0.4, 0.7] },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}
    >
      <a href="#home" className="site-brand" aria-label="Bavinbala, home">
        <span className="site-brand-mark">
          B<span>Λ</span>
        </span>
        <span className="site-brand-name">
          BAVIN<span>BALA</span>
        </span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            onClick={() => setActive(href)}
            aria-current={active === href ? "location" : undefined}
            className={active === href ? "nav-link nav-link--active" : "nav-link"}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <a href="/bavin-resume.doc" download className="nav-resume">
          <Download className="h-4 w-4" />
          <span>Resume</span>
        </a>
        <ThemeToggle />
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="nav-menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mobile-nav"
          >
            {links.map(({ href, label }, index) => (
              <a
                key={href}
                href={href}
                onClick={() => {
                  setActive(href);
                  setOpen(false);
                }}
                aria-current={active === href ? "location" : undefined}
                className={active === href ? "nav-link nav-link--active" : "nav-link"}
              >
                <span className="mobile-nav-index">0{index + 1}</span>
                {label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
