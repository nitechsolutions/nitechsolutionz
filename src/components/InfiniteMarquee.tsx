
"use client";

import { motion } from "framer-motion";

interface InfiniteMarqueeProps {
  tech?: string[];
  reverse?: boolean;
  speed?: number;
}

export default function InfiniteMarquee({
  tech = [],
  reverse = false,
  speed = 30,
}: InfiniteMarqueeProps) {
  if (tech.length === 0) return null;

  const techname = [...tech, ...tech];

  return (
    <div className="w-full overflow-hidden py-5">
      <motion.div
        className="flex w-max gap-4"
        animate={{
          x: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
        }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {techname.map((name, index) => (
          <span
            key={`${name}-${index}`}
            className="shrink-0 whitespace-nowrap rounded-full border border-white/80 bg-white/50 px-4 py-2 text-xs font-medium text-slate-700 shadow-sm shadow-blue-900/5 backdrop-blur-xl transition-all duration-300 hover:border-brand hover:bg-white hover:text-brand sm:px-5 sm:py-2.5 sm:text-sm">
            {name}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
