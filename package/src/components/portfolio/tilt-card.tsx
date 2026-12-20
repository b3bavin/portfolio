import { useRef, useState, useEffect, useCallback, type ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxDeg?: number;
}

export function TiltCard({ children, className = "", maxDeg = 12 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const raf = useRef(0);
  const target = useRef({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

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

    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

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

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg)`,
        transformStyle: "preserve-3d",
        transition: "transform 0.1s ease-out, box-shadow 0.3s ease",
        willChange: "transform",
      }}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          background: `radial-gradient(circle at ${tilt.glareX.toFixed(1)}% ${tilt.glareY.toFixed(1)}%, color-mix(in oklab, var(--primary) 20%, transparent), transparent 60%)`,
          opacity: Math.abs(tilt.rotateX) + Math.abs(tilt.rotateY) > 0.5 ? 0.6 : 0,
          transition: "opacity 0.3s ease",
        }}
      />
    </div>
  );
}
