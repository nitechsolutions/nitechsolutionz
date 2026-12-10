"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, ChevronRight, CircleCheck, GraduationCap, HeartPulse, LayoutDashboard } from "lucide-react";

const solutions = [
  { Icon: Briefcase, title: "Business Portfolio Website", tag: "Brand presence",
    text: "Showcase your company, services, achievements, and contact information in one professional platform.",
    benefits: ["Stronger brand credibility", "Clear service showcase", "Achievements in focus", "Easy ways to get in touch"] },
  { Icon: HeartPulse, title: "Healthcare Website", tag: "Hospitals and clinics",
    text: "Help hospitals, clinics, and healthcare providers showcase doctors, departments, facilities, and appointment information.",
    benefits: ["Doctor profiles", "Department pages", "Facility highlights", "Clear appointment details"] },
  { Icon: GraduationCap, title: "Educational Website", tag: "Schools and institutes",
    text: "Give schools, colleges, and coaching institutes a professional platform to present courses, facilities, and admissions information.",
    benefits: ["Organised course listings", "Admissions information", "Facility showcase", "Simple enquiry path"] },
  { Icon: LayoutDashboard, title: "Custom Business Website", tag: "Tailored to you",
    text: "Tailored website solutions for real estate, fitness, industrial, and other business requirements.",
    benefits: ["Designed around your goals", "Industry-specific sections", "Responsive on every device", "Room to grow"] },
];

export default function SolutionsSection() {
  const [active, setActive] = useState(0);
  const { Icon, title, tag, text, benefits } = solutions[active];

  return (
    <section id="solutions" className=" bg-[#F4F2FF] px-6 py-24">
      <div className="mx-auto max-w-6xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand sm:text-xs sm:tracking-[0.22em]">
            <span className="">✧</span> What are we build
          </p>
        <header className="mt-4 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
          <h2 className="text-[clamp(2.5rem,8vw,5rem)] font-extrabold leading-[1.08] tracking-tight sm:leading-[1.08] lg:text-5xl text-ink">
            Digital Solutions Designed <span className="gradient-text">Around Your Business.</span>
          </h2>
          <p className="text-sm sm:text-base sm:leading-8 lg:text-lg text-muted">
            Every business has different goals. We create tailored website solutions that help you
            present your brand professionally and connect with your audience.
          </p>
        </header>

        <div className="mt-12 grid gap-6 lg:grid-cols-[2fr_3fr]">
          <div className="space-y-4">
            {solutions.map((s, i) => (
              <button key={s.title} type="button" onClick={() => setActive(i)} aria-pressed={active === i}
                className={`flex w-full items-center gap-4 rounded-3xl border p-5 text-left transition ${active === i ? "border-brand/30 bg-white shadow-xl shadow-brand/15" : "border-white bg-white/50 hover:bg-white"}`}>
                <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${active === i ? "bg-ink text-white" : "bg-white text-brand"}`}>
                  <s.Icon size={22} aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold text-ink sm:text-xl lg:text-xl">{s.title}</span>
                  <span className="sm:text-sm text-xs text-muted">{s.tag}</span>
                </span>
                <ChevronRight className={active === i ? "bg-brand text-white rounded-full" : "text-muted"} aria-hidden="true" />
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.article key={title} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
              className="relative flex flex-col items-start overflow-hidden rounded-[2rem] border border-white bg-white p-8 shadow-2xl shadow-brand/10 sm:p-10">
              <Icon size={220} strokeWidth={0.7} className="absolute -right-10 -top-10 text-brand/10" aria-hidden="true" />
              <span className="rounded-full bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand">{tag}</span>
              <h3 className="mt-6 text-md font-bold leading-snug sm:text-xl lg:text-2xl  text-ink">{title}</h3>
              <p className="mt-4 text-xs sm:text-sm leading-7 text-muted">{text}</p>
              <ul className="mb-8 mt-6 grid w-full gap-4 rounded-2xl bg-ice p-5 sm:grid-cols-2">
                {benefits.map((b) => (
                  <li key={b} className="flex gap-2 text-sm text-ink">
                    <CircleCheck size={18} className="shrink-0 text-brand" aria-hidden="true" /> {b}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="mt-auto inline-flex items-center gap-2 rounded-full bg-brand/80 px-6 py-3 font-semibold text-white hover:bg-brand">
                Learn More <ChevronRight size={18} aria-hidden="true" />
              </a>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}