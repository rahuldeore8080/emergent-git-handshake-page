import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const Background = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 });
  const sy = useSpring(my, { stiffness: 40, damping: 18 });

  const glowX = useTransform(sx, [-0.5, 0.5], [-36, 36]);
  const glowY = useTransform(sy, [-0.5, 0.5], [-28, 28]);
  const graphX = useTransform(sx, [-0.5, 0.5], [22, -22]);
  const graphY = useTransform(sy, [-0.5, 0.5], [18, -18]);

  const raf = useRef(null);
  useEffect(() => {
    const onMove = (e) => {
      if (raf.current) return;
      raf.current = requestAnimationFrame(() => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
        raf.current = null;
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [mx, my]);

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
      data-testid="hero-background"
    >
      <div className="absolute inset-0 bg-dotgrid [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_78%)]" />
      <div className="absolute inset-0 bg-scanlines" />

      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px]"
      >
        <div className="w-full h-full rounded-full bg-[radial-gradient(circle,rgba(0,255,128,0.13)_0%,rgba(0,255,128,0.04)_38%,transparent_68%)]" />
      </motion.div>

      <motion.svg
        style={{ x: graphX, y: graphY }}
        className="absolute -right-28 top-1/2 -translate-y-1/2 w-[560px] h-[860px] opacity-[0.55] hidden sm:block"
        viewBox="0 0 560 860"
        fill="none"
      >
        <path
          d="M120 -20 V 240 C 120 320 200 320 280 320 C 360 320 440 320 440 400 V 880"
          stroke="rgba(243,244,246,0.10)"
          strokeWidth="2"
        />
        <path
          d="M440 -20 V 180 C 440 260 360 260 280 260 C 200 260 120 260 120 340 V 880"
          stroke="rgba(0,255,128,0.22)"
          strokeWidth="2"
        />
        <path
          d="M280 260 V 620"
          stroke="rgba(89,194,255,0.18)"
          strokeWidth="2"
        />
        <circle cx="120" cy="340" r="7" stroke="rgba(0,255,128,0.5)" strokeWidth="2" fill="#08090a" />
        <circle cx="440" cy="180" r="7" stroke="rgba(243,244,246,0.35)" strokeWidth="2" fill="#08090a" />
        <circle cx="280" cy="260" r="8" fill="rgba(0,255,128,0.7)" />
        <circle cx="280" cy="620" r="7" stroke="rgba(89,194,255,0.45)" strokeWidth="2" fill="#08090a" />
        <circle cx="440" cy="400" r="7" stroke="rgba(243,244,246,0.3)" strokeWidth="2" fill="#08090a" />
        <circle cx="120" cy="700" r="7" stroke="rgba(0,255,128,0.4)" strokeWidth="2" fill="#08090a" />
      </motion.svg>

      <div className="absolute inset-0 bg-noise opacity-[0.05]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  );
};

export default Background;
