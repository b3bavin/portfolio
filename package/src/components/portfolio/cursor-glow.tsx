import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useHasMounted } from "@/hooks/use-has-mounted";

export function CursorGlow() {
  const mounted = useHasMounted();
  const glowRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 300, damping: 25 });
  const springY = useSpring(y, { stiffness: 300, damping: 25 });
  const scale = useMotionValue(1);
  const springScale = useSpring(scale, { stiffness: 200, damping: 20 });

  useEffect(() => {
    if (!mounted) return;
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a, button, [role='button'], input, textarea, select") ||
        target.closest(".glass")
      ) {
        scale.set(1.8);
      } else {
        scale.set(1);
      }
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [mounted, x, y, scale]);

  if (!mounted) return null;

  return (
    <motion.div
      ref={glowRef}
      style={{
        x: springX,
        y: springY,
        scale: springScale,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] h-40 w-40 rounded-full mix-blend-screen"
      aria-hidden
    >
      <div
        className="h-full w-full rounded-full opacity-40"
        style={{
          background: "radial-gradient(circle, var(--glow) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />
    </motion.div>
  );
}
