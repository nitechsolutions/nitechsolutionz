"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CtaSection() {
  return (
    <section
      id="start"
      aria-labelledby="cta-heading"
      className="w-full bg-gradient-to-br from-[#DBEAFE] via-[#EFF6FF] to-[#C7DBFF] px-6 py-24 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-3xl"
      >
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">Ready to Start?</p>
        <h2 id="cta-heading" className="mt-5 text-4xl font-bold leading-tight text-ink sm:text-6xl">
          Your Next Big Idea Starts With a Website.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted">
          Let’s discuss your business goals and create a digital experience that helps you move
          forward.
        </p>
        <a
          href="#contact"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-blue-700 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-700/30 transition hover:-translate-y-0.5 hover:bg-ink"
        >
          Book a Free Consultation <ArrowRight size={18} aria-hidden="true" />
        </a>
        <p className="mt-4 text-sm text-muted">
          No obligation. Just a conversation about your project.
        </p>
      </motion.div>
    </section>
  );
}