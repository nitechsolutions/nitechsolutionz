import { ArrowUpRight, Code2, PenTool, TrendingUp } from "lucide-react";

const chips = [
  { label: "Design", Icon: PenTool, pos: "right-0 top-12" },
  { label: "Development", Icon: Code2, pos: "left-0 bottom-14" },
  { label: "Growth", Icon: TrendingUp, pos: "-right-2 bottom-32" },
];

export default function HeroSection() {
  return (
    <section id="home" className="px-6 h-screen pt-30">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-brand/15 bg-white px-4 py-2 text-sm font-medium text-muted shadow-sm">
            <span className="size-2 rounded-full bg-accent" />
            Digital solutions for growing businesses
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-6xl">
            We build <span className="gradient-text">digital experiences</span> that move you forward.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            Your business deserves more than just a website. We create modern, responsive and
            high-performance websites that help your business stand out online.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 hover:bg-ink">
              Start a Project <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href="#services" className="rounded-xl border border-brand/25 bg-white px-6 py-3.5 font-semibold text-brand hover:bg-ice">
              Explore Our Services
            </a>
          </div>

          <p className="mt-6 text-sm text-muted"><span>✦</span> Crafted with creativity. Built for performance.</p>
        </div>

        <div className="relative mx-auto hidden size-96 lg:block" aria-hidden="true">
          <div className="absolute inset-4 rounded-full border border-brand/15" />
          <div className="absolute inset-14 rounded-full border border-brand/25" />
          <div className="absolute inset-24 flex flex-col items-center justify-center rounded-full bg-brand text-white shadow-2xl shadow-brand/30">
            <span className="text-6xl font-extrabold">N</span>
            <small className="mt-1 font-medium">NiTechSolutionz</small>
          </div>
          {chips.map(({ label, Icon, pos }) => (
            <div key={label} className={`absolute ${pos} flex items-center gap-2 rounded-xl border border-white bg-white/80 px-4 py-3 text-sm font-semibold text-ink shadow-lg backdrop-blur`}>
              <Icon size={16} className="text-brand" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}