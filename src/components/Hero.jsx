import { motion } from "framer-motion";
import Prompt from "@/components/Prompt";

const EASE = [0.16, 1, 0.3, 1];

const line = {
  hidden: { y: "115%" },
  visible: (i) => ({
    y: "0%",
    transition: { duration: 0.9, ease: EASE, delay: 0.25 + i * 0.12 },
  }),
};

const fade = {
  hidden: { opacity: 0, y: 18 },
  visible: (d) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay: d },
  }),
};

const CLONE_CMD = "git clone https://handshake.dev/cli";

const Hero = () => {
  const copyCmd = () => {
    navigator.clipboard
      .writeText(CLONE_CMD)
      .then(() => toastSuccess())
      .catch(() => toastSuccess());
  };

  return (
    <section className="relative z-10 h-full flex flex-col justify-center px-5 sm:px-10 lg:px-16 max-w-6xl w-full mx-auto py-4 sm:py-6">
      <motion.div variants={fade} initial="hidden" animate="visible" custom={0.15}>
        <Prompt />
      </motion.div>

      <h1
        className="mt-5 sm:mt-7 font-display font-black uppercase text-bone leading-[0.98] tracking-[-0.02em] text-[2.6rem] sm:text-6xl md:text-7xl xl:text-[5.4rem]"
        data-testid="hero-headline"
      >
        {["Where branches", "shake hands."].map((text, i) => (
          <span key={text} className="block overflow-hidden pb-1 -mb-1">
            <motion.span
              className="block will-change-transform"
              variants={line}
              initial="hidden"
              animate="visible"
              custom={i}
            >
              {i === 1 ? (
                <>
                  shake{" "}
                  <span className="text-phosphor underline decoration-phosphor/40 decoration-wavy underline-offset-[10px] md:underline-offset-[14px]">
                    hands
                  </span>
                  .
                </>
              ) : (
                text
              )}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.p
        variants={fade}
        initial="hidden"
        animate="visible"
        custom={0.75}
        className="mt-5 sm:mt-7 max-w-xl text-sm sm:text-base md:text-lg text-midgray leading-relaxed"
        data-testid="hero-subline"
      >
        The review layer for fast-moving teams. Propose, approve and merge
        atomic changes across every peer — without ever leaving your
        terminal.
      </motion.p>

      <motion.div
        variants={fade}
        initial="hidden"
        animate="visible"
        custom={0.9}
        className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
      >
        <a
          href="#"
          data-testid="hero-cta-primary"
          className="font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-ink bg-phosphor rounded-md px-6 sm:px-8 py-3.5 sm:py-4 hover:bg-[#1aff8c] hover:shadow-[0_0_35px_rgba(0,255,128,0.45)] hover:-translate-y-0.5 transition-[background-color,box-shadow,transform] duration-200"
        >
          Install_CLI
        </a>
        <a
          href="#"
          data-testid="hero-cta-secondary"
          className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-bone border border-white/15 rounded-md px-6 sm:px-8 py-3.5 sm:py-4 hover:border-phosphor/60 hover:text-phosphor hover:bg-white/[0.04] transition-[border-color,color,background-color] duration-200"
        >
          View_RFC_Docs
        </a>

        <button
          type="button"
          onClick={copyCmd}
          data-testid="hero-copy-command-button"
          className="group hidden md:flex items-center gap-3 font-mono text-xs text-lowgray border border-white/[0.08] bg-surface0/60 backdrop-blur-sm rounded-md pl-4 pr-3 py-3.5 hover:border-white/25 hover:text-midgray transition-[border-color,color] duration-200"
        >
          <span>
            <span className="text-phosphor">$</span> {CLONE_CMD}
          </span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-lowgray group-hover:text-phosphor transition-colors duration-200"
            aria-hidden="true"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        </button>
      </motion.div>

      <motion.div
        variants={fade}
        initial="hidden"
        animate="visible"
        custom={1.05}
        className="mt-6 sm:mt-8 flex flex-wrap gap-2 sm:gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-lowgray"
      >
        {["zero merge conflicts", "e2e encrypted crdt", "raft consensus"].map(
          (tag) => (
            <span
              key={tag}
              className="border border-white/[0.08] rounded-full px-3 py-1.5"
            >
              <span className="text-phosphor/70 mr-1.5">[ok]</span>
              {tag}
            </span>
          ),
        )}
      </motion.div>
    </section>
  );
};

const toastSuccess = () => import("sonner").then(({ toast }) =>
  toast.success("Copied to clipboard", {
    description: CLONE_CMD,
    duration: 2200,
  }),
);

export default Hero;
