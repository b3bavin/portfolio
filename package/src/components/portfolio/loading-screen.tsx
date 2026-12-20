import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
        >
          <div className="flex flex-col items-center gap-6">
            <div style={{ perspective: "800px" }}>
              <motion.div
                initial={{ scale: 0.6, opacity: 0, rotateY: 180 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative flex h-24 w-24 items-center justify-center rounded-3xl text-3xl font-bold text-primary-foreground shadow-glow"
                style={{ background: "var(--gradient-primary)", transformStyle: "preserve-3d" }}
              >
                B
                <motion.div
                  className="absolute inset-0 rounded-3xl"
                  animate={{ boxShadow: ["0 0 0 0 rgba(120,120,255,0.4)", "0 0 0 30px rgba(120,120,255,0)"] }}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                />
              </motion.div>
            </div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 200 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="h-0.5 rounded-full"
              style={{ background: "var(--gradient-primary)" }}
            />
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Loading Portfolio</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
