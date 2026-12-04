const ITEMS = [
  "git handshake link --peer=cluster-alpha",
  "SHA256: 7f8a91b… MERGE_OK",
  "crdt: 4 nodes synchronized in 3.4ms",
  "handshake cherry-pick --consensus=raft",
  "gpg: signature verified [handshake-daemon]",
  "0 uncommitted stashes",
  "no lock contention detected",
];

const Track = ({ hidden }) => (
  <div
    aria-hidden={hidden || undefined}
    className="flex shrink-0 items-center"
  >
    {ITEMS.map((item) => (
      <span
        key={item}
        className="flex shrink-0 items-center text-xs tracking-widest text-zinc-500"
      >
        <span className="px-5 whitespace-nowrap">{item}</span>
        <span className="text-phosphor/50">•</span>
      </span>
    ))}
  </div>
);

const Marquee = () => (
  <footer className="relative z-20 h-10 sm:h-11 shrink-0 border-t border-white/[0.08] bg-ink flex items-stretch overflow-hidden marquee-paused">
    <span className="shrink-0 flex items-center gap-1.5 bg-phosphor/10 text-phosphor px-3 sm:px-4 text-[10px] tracking-widest uppercase font-bold border-r border-phosphor/20">
      <span className="w-1.5 h-1.5 rounded-full bg-phosphor animate-pulse-dot" />
      live mesh
    </span>
    <div
      className="relative flex-1 overflow-hidden flex items-center"
      data-testid="git-commands-marquee-strip"
    >
      <div className="flex animate-marquee will-change-transform">
        <Track />
        <Track hidden />
      </div>
    </div>
  </footer>
);

export default Marquee;
