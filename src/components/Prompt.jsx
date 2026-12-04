import { useEffect, useState } from "react";

const FULL = "handshake peer connect git://cluster.mesh/origin";

const Prompt = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= FULL.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), 34 + Math.random() * 46);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <div
      className="font-mono text-xs sm:text-sm md:text-base text-phosphor tracking-wide flex flex-wrap items-center gap-x-2 gap-y-1 max-w-full"
      data-testid="terminal-prompt-typewriter"
    >
      <span className="text-lowgray">$</span>
      <span className="text-midgray">npx</span>
      <span>{FULL.slice(0, count)}</span>
      <span className="inline-block w-[9px] h-[18px] sm:h-[20px] bg-phosphor animate-blink -mb-0.5" />
    </div>
  );
};

export default Prompt;
