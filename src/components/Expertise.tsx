
"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CircleCheck,
  Clock,
  MonitorSmartphone,
} from "lucide-react";

const features = [
  {
    title: "Modern & Responsive Design",
    description: "Works seamlessly across mobile, tablet, and desktop.",
  },
  {
    title: "Fast Loading Performance",
    description: "Optimized assets and efficient development.",
  },
  {
    title: "SEO-Friendly Structure",
    description: "Built with search engine visibility in mind.",
  },
  {
    title: "Professional User Experience",
    description: "Clear navigation and conversion-focused layouts.",
  },
];

const tech = [
  "Next.js",
  "React.js",
  "Angular.js",
  "Node.js",
  "Express.js",
  "Tailwind CSS",
  "Supabase",
  "MongoDB",
  "MySQL",
  "Framer Motion",
];

const tile =
  "rounded-xl border border-white/80 bg-white/75 p-4 shadow-sm sm:rounded-2xl sm:p-5";

export default function Expertise() {
  return (
    <section
      id="expertise"
      className="relative overflow-hidden bg-[#FAF8F7] bg-[radial-gradient(circle_at_10%_10%,#EDE7FF,transparent_45%),radial-gradient(circle_at_90%_90%,#FFEDE5,transparent_45%)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">

        {/* LEFT CONTENT */}
        <div className="w-full min-w-0">

          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand sm:text-xs sm:tracking-[0.22em]">
            What are you looking to build?
          </p>

          <h2 className="mt-7 max-w-md text-[clamp(2.5rem,8vw,5rem)] font-extrabold leading-[1.08] tracking-tight sm:leading-[1.08] lg:text-5xl text-ink">
            Let’s Build Something That{" "}
            <span className="text-brand">
              Moves Your Business
            </span>{" "}
            Forward.
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
            Whether you’re starting from scratch or taking your
            existing business online, we create websites designed
            around your goals.
          </p>

          <a
            href="#solutions"
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-md transition-all duration-300 hover:-translate-y-1 hover:text-brand hover:shadow-lg sm:mt-8 sm:w-auto sm:px-7 sm:py-4 sm:text-base"
          >
            See What We Build
            <ArrowRight
              size={18}
              className="text-brand"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* RIGHT CONTENT CARD */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full min-w-0 rounded-2xl border border-white/80 bg-white/65 p-4 shadow-xl shadow-brand/10 backdrop-blur-xl sm:rounded-[2rem] sm:p-6 md:p-8"
        >

          {/* CARD HEADER */}
          <div className="flex items-center gap-3 sm:gap-4">

            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-white sm:size-14 sm:rounded-2xl">
              <MonitorSmartphone
                size={23}
                className="sm:size-7"
                aria-hidden="true"
              />
            </span>

            <h3 className="min-w-0 text-base font-bold leading-snug text-ink sm:text-xl lg:text-2xl">
              Fast & Modern Business Website
            </h3>
          </div>

          <p className="mt-4 text-xs leading-6 text-muted sm:text-sm sm:leading-7">
            Get a professional online presence with a modern,
            responsive website designed to showcase your business.
          </p>

          {/* DELIVERY TIME */}
          <div className={`${tile} mt-5 sm:mt-6`}>
            <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-wider text-muted sm:text-xs">
              <Clock
                size={15}
                className="shrink-0 text-brand"
                aria-hidden="true"
              />
              Estimated delivery
            </p>

            <p className="mt-2 text-lg font-bold text-ink sm:text-xl">
              5–10 Working Days
            </p>

            <p className="mt-1 text-[11px] text-muted sm:text-xs">
              Depending on project scope
            </p>
          </div>

          {/* FEATURES */}
          <ul className={`${tile} mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5`}>
            {features.map((feature) => (
              <li
                key={feature.title}
                className="flex min-w-0 items-start gap-2.5"
              >
                <CircleCheck
                  size={18}
                  className="mt-0.5 shrink-0 text-brand"
                  aria-hidden="true"
                />

                <div className="min-w-0">
                  <h4 className="text-xs font-semibold leading-5 text-ink sm:text-sm">
                    {feature.title}
                  </h4>

                  <p className="mt-1 text-[11px] leading-5 text-muted sm:text-xs">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* TECHNOLOGIES */}
          <div className="mt-5 sm:mt-6">
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted sm:text-xs sm:tracking-widest">
              Technologies we use
            </h4>

            <ul className="mt-3 flex flex-wrap gap-2">
              {tech.map((name) => (
                <li
                  key={name}
                  className="max-w-full break-words rounded-full border border-brand/10 bg-white px-3 py-1.5 text-[10px] font-semibold text-ink shadow-sm sm:text-xs"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>

        </motion.article>
      </div>
    </section>
  );
}
