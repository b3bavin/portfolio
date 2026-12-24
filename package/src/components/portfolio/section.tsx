import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="portfolio-section relative flex w-full items-center">
      <div className="portfolio-section-inner mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="section-heading mb-10 max-w-3xl"
        >
          <p className="section-eyebrow">{eyebrow}</p>
          <h2 className="section-title mt-3 font-display font-bold tracking-tight">{title}</h2>
          {subtitle && (
            <p className="section-subtitle mt-4 text-base text-muted-foreground sm:text-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
