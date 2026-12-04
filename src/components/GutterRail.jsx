const NUMS = Array.from({ length: 18 }, (_, i) =>
  String(i + 1).padStart(2, "0"),
);

export const GutterRail = () => (
  <div
    className="hidden md:flex flex-col justify-between py-6 px-3 border-r border-white/5 w-12 shrink-0 select-none font-mono text-[11px] text-zinc-600 z-20"
    data-testid="editor-gutter-rail"
  >
    <div className="flex flex-col gap-1.5">
      {NUMS.map((n) => (
        <span
          key={n}
          className={
            n === "07" ? "text-phosphor text-right" : "text-right"
          }
        >
          {n === "07" ? "\u276F 07" : n}
        </span>
      ))}
    </div>
    <span className="text-zinc-700 rotate-180 [writing-mode:vertical-rl] tracking-[0.3em] text-[10px]">
      handshake --rfc 0001
    </span>
  </div>
);

export const StatusRail = () => (
  <div className="hidden lg:flex flex-col justify-center items-center gap-8 py-6 px-2 border-l border-white/5 w-10 shrink-0 select-none font-mono text-[10px] text-zinc-500 [writing-mode:vertical-rl] tracking-[0.3em] uppercase z-20">
    <span className="text-phosphor/80">merge clean</span>
    <span>raft consensus</span>
    <span>0 conflicts</span>
    <span className="text-codeamber/70">signed: gpg</span>
  </div>
);
