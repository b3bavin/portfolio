import { useRef, useState, useEffect, useCallback } from "react";

interface TiltState {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
}

export function use3DTilt(maxDeg = 12) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<TiltState>({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const raf = useRef(0);
  const target = useRef<TiltState>({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const smooth = useCallback(() => {
    setTilt((prev) => ({
      rotateX: prev.rotateX + (target.current.rotateX - prev.rotateX) * 0.12,
      rotateY: prev.rotateY + (target.current.rotateY - prev.rotateY) * 0.12,
      glareX: prev.glareX + (target.current.glareX - prev.glareX) * 0.12,
      glareY: prev.glareY + (target.current.glareY - prev.glareY) * 0.12,
    }));
    raf.current = requestAnimationFrame(smooth);
  }, []);

  useEffect(() => {
    raf.current = requestAnimationFrame(smooth);
    return () => cancelAnimationFrame(raf.current);
  }, [smooth]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      target.current = {
        rotateX: (y - 0.5) * -maxDeg * 2,
        rotateY: (x - 0.5) * maxDeg * 2,
        glareX: x * 100,
        glareY: y * 100,
      };
    };

    const onLeave = () => {
      target.current = { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 };
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [maxDeg]);

  const style = {
    transform: `perspective(1000px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg)`,
    transition: "box-shadow 0.3s ease",
  };

  const glareStyle = {
    background: `radial-gradient(circle at ${tilt.glareX.toFixed(1)}% ${tilt.glareY.toFixed(1)}%, color-mix(in oklab, var(--primary) 25%, transparent), transparent 60%)`,
    opacity: Math.abs(tilt.rotateX) + Math.abs(tilt.rotateY) > 0.5 ? 1 : 0,
    transition: "opacity 0.3s ease",
  };

  return { ref, style, glareStyle };
}
