
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Loading() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let value = 0;

    const interval = window.setInterval(() => {
      value += Math.floor(Math.random() * 8) + 3;

      if (value >= 100) {
        value = 100;
        window.clearInterval(interval);

        window.setTimeout(() => {
          setIsVisible(false);
        }, 450);
      }

      setProgress(value);
    }, 100);

    return () => window.clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={` fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#f5faff] transition-opacity duration-500 ${progress === 100 ? "pointer-events-none opacity-0" : "opacity-100"} `}>
      {/* Background glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-300/20 blur-[100px]"/>

      {/* Loading content */}
      <div className="relative z-10 flex flex-col items-center">

        {/* Liquid glass orb */}
        <div className="relative mb-3 flex h-24 w-24 items-center justify-center">

          <div className="absolute inset-0 animate-[spin_2s_linear_infinite] rounded-full border border-blue-300/50 border-t-blue-600"/>

          <div className="absolute inset-2 animate-[spin_1s_linear_infinite_reverse] rounded-full border border-cyan-300/60 border-b-blue-500"/>

          <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-white/80 bg-gradient-to-br from-white/90 via-blue-100/60 to-cyan-200/50 shadow-[inset_0_2px_12px_rgba(255,255,255,0.9),0_8px_30px_rgba(59,130,246,0.2)] backdrop-blur-2xl">
            <div className="absolute -left-3 top-1 h-10 w-10 rounded-full bg-white/80 blur-xl"/>

            <span className="relative text-2xl font-semibold tracking-tight">
              <Image src="/logo_niTech.png" height={50} width={50} alt="logo" />
            </span>
          </div>
        </div>

        {/* Brand */}
        <h1 className="text-xl font-semibold tracking-[0.18em] gradient-text">
          NiTech Solutionz
        </h1>

        {/* Progress */}
        <div className="mt-5 w-48">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] tracking-widest text-slate-400">
              LOADING
            </span>
            <span className="text-xs font-medium tabular-nums text-blue-600">
              {progress}%
            </span>
          </div>

          <div className="h-[3px] overflow-hidden rounded-full bg-blue-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8c9bff]  via-cyan-400 to-[#54c3b6] transition-[width] duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
