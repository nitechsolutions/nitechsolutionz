
"use client";

import { useState } from "react";

interface GlassButtonProps {
  children?: React.ReactNode;
  activeText?: string;
  className?: string;
}

export default function GlassButton({
  children = "Get Started"
}: GlassButtonProps) {

  return (
    <div
      className={` group relative isolate overflow-hidden rounded-full border border-white/60 px-3 py-1 md:px-6 md:py-2.5 text-sm font-medium text-slate-800 shadow-[0_4px_20px_rgba(80,120,180,0.12)] backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/90 hover:shadow-[0_8px_28px_rgba(80,120,180,0.2)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 bg-white/30"}`}>
      {/* Glass reflection */}
      <span
        className=" pointer-events-none absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-white/80 via-white/20 to-white/5 opacity-80 transition-opacity duration-300 group-hover:opacity-100"/>

      {/* Top optical highlight */}
      <span
        className="pointer-events-none absolute left-[12%] right-[12%] top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"/>

      {/* Light reflection */}
      <span
        className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-700 group-hover:left-full group-hover:opacity-100"/>

      <span className="relative z-10 flex items-center gap-2">
        { children}
      </span>
    </div>
  );
}
