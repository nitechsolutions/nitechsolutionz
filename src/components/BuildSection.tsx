"use client";

import { motion } from "framer-motion";
import { ArrowRight , CircleCheck, Clock, MonitorSmartphone } from "lucide-react";

const features = [
  ["Modern & Responsive Design", "Works seamlessly across mobile, tablet, and desktop."],
  ["Fast Loading Performance", "Optimized assets and efficient development."],
  ["SEO-Friendly Structure", "Built with search engine visibility in mind."],
  ["Professional User Experience", "Clear navigation and conversion-focused layouts."],
];

const tech = ["Next.js", "React.js", "Angular.js", "Node.js", "Express.js", "Tailwind CSS", "Supabase", "MongoDB", "MySQL", "Framer Motion"];

const tile = "rounded-2xl border border-white bg-white/70 p-4 shadow-sm";

export default function BuildSection() {
  return (
    <section
      id="services"
      className="scroll-mt-24 h-screen py-15 bg-[#FAF8F7] bg-[radial-gradient(circle_at_10%_10%,#EDE7FF,transparent_45%),radial-gradient(circle_at_90%_90%,#FFEDE5,transparent_45%)] px-6"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">
            What are you looking to build?
          </p>
          <h2 className="mt-5 text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Let’s Build Something That <span className="text-brand">Moves Your Business</span> Forward.
          </h2>
          <p className="mt-6 leading-8 text-muted">
            Whether you’re starting from scratch or taking your existing business online, we create
            websites designed around your goals.
          </p>
          <a href="#solutions" className="mt-8 text-sm font-semibold inline-flex items-center gap-2 rounded-full bg-white px-7 py-4  text-ink shadow-md hover:text-brand">
            See What We Build <ArrowRight size={18} className="text-brand" aria-hidden="true" />
          </a>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="rounded-[2rem] border border-white bg-white/60 p-6 shadow-2xl shadow-brand/10 backdrop-blur-xl sm:p-8"
        >
          <div className="flex items-center">
          <span className="grid size-12 place-items-center rounded-2xl bg-ink text-white">
          
            <MonitorSmartphone aria-hidden="true" />
          </span>
          <h3 className="ml-2 text-2xl font-bold text-ink">Fast & Modern Business Website</h3>
        </div>
          <p className="mt-2 leading-7 text-sm text-muted">
            Get a professional online presence with a modern, responsive website designed to
            showcase your business.
          </p>

          <div className={`${tile} mt-6`}>
            <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted">
              <Clock size={14} className="text-brand" aria-hidden="true" /> Estimated delivery
            </p>
            <p className="mt-1 text-lg font-bold text-ink">5–10 Working Days</p>
            <p className="text-xs text-muted">Depending on project scope</p>
          </div>

          <ul className={`${tile} mt-3 grid gap-4 sm:grid-cols-2`}>
            {features.map(([title]) => (
              <li key={title} className="flex gap-2">
                <CircleCheck size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <h4 className="text-sm  text-ink">{title}</h4>
                </div>
              </li>
            ))}
          </ul>

          <h4 className="mt-6 text-xs uppercase tracking-widest text-muted">Technologies we use</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {tech.map((name) => (
              <li key={name} className="rounded-full bg-white px-3 py-1.5 font-mono text-xs font-semibold text-ink shadow-sm">
                {name}
              </li>
            ))}
          </ul>

        </motion.article>
      </div>
    </section>
  );
}