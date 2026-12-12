"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Gauge, MessagesSquare, MonitorSmartphone, PenTool } from "lucide-react";

const features = [
  { Icon: PenTool, title: "Modern Design", text: "Clean layouts shaped around your brand and your audience." },
  { Icon: MonitorSmartphone, title: "Fully Responsive", text: "A smooth experience on mobile, tablet, and desktop." },
  { Icon: Gauge, title: "Fast Performance", text: "Efficient development and optimized assets for fast loading." },
  {
    Icon: PenTool,
    title: "Built Around Your Business",
    text: "Every website is designed around your business goals.",
  },
];

export default function WhyNitech() {
  return (
    <section id="about" className="  px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">
            Why choose NiTechSolutionz?
          </p>
          <h2 className="mt-5 text-[clamp(2.5rem,8vw,5rem)] font-extrabold leading-[1.08] tracking-tight sm:leading-[1.08] lg:text-5xl text-ink">
            Not just websites.
            <span className="gradient-text block w-fit">Digital experiences.</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
            We combine thoughtful design, modern technology and performance-focused development to
            create websites that make your business look professional.
          </p>
          <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white shadow-md px-6 py-3.5 font-semibold hover:text-white hover:bg-brand">
            Let’s build something great <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map(({ title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ transitionDelay: 0.5, y: -8}}
              className="rounded-3xl border border-brand/35 hover:shadow-brand bg-white/70 p-7 shadow-xl shadow-brand/10 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-brand">0{i + 1}</span>
              </div>
              <h3 className="mt-8  text-black">{title}</h3>
              <p className="mt-2 leading-7 text-[#a4aec4] text-xs">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}