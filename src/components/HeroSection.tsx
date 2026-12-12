
import {
  ArrowUpRight,
  Code2,
  PenTool,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";

const chips = [
  { label: "Design", Icon: PenTool, pos: "right-0 top-12" },
  { label: "Development", Icon: Code2, pos: "left-0 bottom-14" },
  { label: "Growth", Icon: TrendingUp, pos: "-right-2 bottom-32" },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-36 lg:px-10 lg:pt-30"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">

        {/* LEFT CONTENT */}
        <div className="w-full min-w-0">

          {/* Badge */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand/15 bg-white/80 px-3 py-2 text-[10px] font-medium text-muted shadow-sm backdrop-blur sm:px-4 sm:text-xs lg:text-sm">
            <span className="size-2 shrink-0 rounded-full bg-accent" />
            <span>Digital solutions for growing businesses</span>
          </div>

          {/* Heading */}
          <h1 className="mt-6 max-w-4xl break-words text-[clamp(2.5rem,8vw,5rem)] font-extrabold leading-[1.08] tracking-tight text-ink sm:mt-7 sm:leading-[1.08] lg:text-5xl">
            We build{" "}
            <span className="gradient-text">
              digital experiences
            </span>{" "}
            that move you forward.
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:mt-7 sm:text-lg sm:leading-8 lg:text-lg">
            Your business deserves more than just a website.
            We create modern, responsive and high-performance
            websites that help your business stand out online.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand/90 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition-all duration-300 hover:bg-brand hover:-translate-y-1 hover:shadow-xl sm:w-auto sm:px-7 sm:py-4 sm:text-base"
            >
              Start a Project
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>

            <a
              href="#expertise"
              className="inline-flex w-full items-center justify-center rounded-xl border border-brand/25 bg-white/80 px-6 py-3.5 text-sm font-semibold text-brand transition-all duration-300 hover:-translate-y-1 hover:bg-ice sm:w-auto sm:px-7 sm:py-4 sm:text-base"
            >
              Explore Our Services
            </a>
          </div>

          {/* Bottom Text */}
          <p className="mt-7 flex items-center gap-2 text-xs text-muted sm:text-sm">
            <span className="text-brand">✦</span>
            Crafted with creativity. Built for performance.
          </p>
        </div>

        {/* RIGHT VISUAL */}
        <div
          className="relative mx-auto hidden size-80 w-full max-w-md items-center justify-center lg:flex xl:size-[26rem]"
          aria-hidden="true"
        >
          {/* Outer Circle */}
          <div className="absolute inset-4 animate-[spin_2s_linear_infinite_reverse] rounded-full border border-cyan-300/60 border-b-blue-500"/>

          {/* Middle Circle */}
          <div className="absolute inset-14 animate-[spin_2s_linear_infinite] rounded-full border border-blue-300/50 border-t-blue-600"/>


          {/* Inner Circle */}
          <div className="absolute inset-24 flex flex-col items-center justify-center rounded-full text-white shadow-2xl shadow-brand/30">
            <Image src="/logo_niTech.png" alt="logo" height={100} width={100}></Image>
            <small className="mt-1 text-sm gradient-text font-bold text-brand">
              NiTechSolutionz
            </small>
          </div>


          {/* Floating Chips */}
          {chips.map(({ label, Icon, pos }) => (
            <div
              key={label}
              className={`absolute ${pos} flex items-center gap-2  rounded-xl border border-white/80 bg-white/85 px-4 py-3 text-sm font-semibold text-ink shadow-lg backdrop-blur-xl`}
            >
              <Icon size={16} className="text-brand" />
              {label}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
