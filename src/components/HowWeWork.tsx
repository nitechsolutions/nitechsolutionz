"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, Code2, MessagesSquare, PenTool, Rocket, ShieldCheck } from "lucide-react";

const steps = [
  { Icon: MessagesSquare, title: "Understanding Your Requirements", text: "We discuss your business, target audience, goals, and website requirements." },
  { Icon: PenTool, title: "Planning & Design", text: "We create the website structure, layout, and visual direction based on your brand." },
  { Icon: Code2, title: "Development", text: "We transform the approved design into a responsive, fast, and functional website." },
  { Icon: ClipboardCheck, title: "Testing & Optimization", text: "We test responsiveness, performance, navigation, and functionality across devices." },
  { Icon: Rocket, title: "Launch & Delivery", text: "We deploy your website and provide the final handover." },
];

export default function ProcessSection() {
  return (
    <section id="process" className=" bg-[#b7d9ff]/20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">How we work</p>
          <h2 className="mt-4 max-w-2xl text-[clamp(2.0rem,6vw,3rem)] font-extrabold leading-[1.08] tracking-tight sm:leading-[1.08] lg:text-5xl text-ink">
            From Your Idea to a <span className="gradient-text">Live Website.</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
            Our process is simple, transparent, and focused on delivering the right solution for
            your business.
          </p>
        </header>

        {/* vertical below lg, horizontal from lg up */}
        <ol className="mt-16 grid lg:grid-cols-5 lg:gap-5">
          {steps.map(({ Icon, title, text }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:pb-0 lg:text-center"
            >
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-7 top-14 w-px bg-brand/25 lg:bottom-auto lg:left-1/2 lg:top-7 lg:h-px lg:w-[calc(100%+1.25rem)]"
                />
              )}
              <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl border border-brand/20 bg-[#F4F2FF] text-brand transition group-hover:bg-brand group-hover:text-white">
                <Icon aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-brand">Step 0{i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold leading-snug text-ink">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-[#a4aec4]">{text}</p>
              </div>
            </motion.li>
          ))}
        </ol>

      </div>
    </section>
  );
}