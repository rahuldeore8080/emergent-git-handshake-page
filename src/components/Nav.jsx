import { motion } from "framer-motion";
import LogoMark from "@/components/LogoMark";

const EASE = [0.16, 1, 0.3, 1];

const Nav = () => (
  <motion.header
    initial={{ y: -48, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.7, ease: EASE }}
    className="relative z-30 h-14 sm:h-16 shrink-0 border-b border-white/[0.08] bg-surface0/90 backdrop-blur-md flex items-center justify-between px-4 sm:px-8"
    data-testid="nav-header"
  >
    <a
      href="#"
      className="flex items-center gap-2.5 group"
      data-testid="brand-logo"
    >
      <span className="transition-transform duration-200 group-hover:-rotate-6">
        <LogoMark />
      </span>
      <span className="font-display font-extrabold text-bone text-base sm:text-lg tracking-[0.18em] uppercase">
        Hand<span className="text-phosphor">shake</span>
      </span>
    </a>

    <div className="hidden md:flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-lowgray">
      <span className="flex items-center gap-1.5 border border-white/[0.08] rounded-full px-3 py-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-phosphor animate-pulse-dot" />
        <span data-testid="status-mesh-ready">p2p_mesh_ready</span>
      </span>
      <span className="border border-white/[0.08] rounded-full px-3 py-1.5">
        v2.4.0-stable
      </span>
      <span className="border border-white/[0.08] rounded-full px-3 py-1.5 text-codecyan">
        latency: 12ms
      </span>
    </div>

    <div className="flex items-center gap-2 sm:gap-3">
      <a
        href="#"
        className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-midgray border border-white/[0.08] rounded-full px-3.5 py-2 hover:text-bone hover:border-white/25 hover:bg-white/[0.04] transition-colors duration-200"
        data-testid="nav-star-badge"
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
        12.4k
      </a>
      <a
        href="#"
        className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink bg-phosphor rounded-full px-4 py-2 hover:bg-[#1aff8c] hover:shadow-[0_0_25px_rgba(0,255,128,0.4)] transition-[background-color,box-shadow] duration-200"
        data-testid="nav-connect-button"
      >
        Connect
      </a>
    </div>
  </motion.header>
);

export default Nav;
