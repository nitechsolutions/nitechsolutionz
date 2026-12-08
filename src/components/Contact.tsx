"use client";

import { FormEvent, useState } from "react";
import { Building2, CalendarClock, ListChecks, Mail, MapPin, Phone, Target } from "lucide-react";

// TODO: replace with your real details
const EMAIL = "you@yourbusiness.com";
const PHONE = "+91 88897 06313";
// digits only, with country code, e.g. 919876543210
const WHATSAPP = "918889706313";

const points = [
  [Building2, "Your Business", "Tell us about your company, industry, and target audience."],
  [ListChecks, "Your Requirements", "Explain the type of website and features you need."],
  [Target, "Your Goals", "Tell us what you want to achieve through your website."],
  [CalendarClock, "Your Timeline", "Let us know when you want your website to be ready."],
] as const;

const selects = [
  ["website_type", "What type of website do you need?", ["Business Portfolio", "Hospital / Healthcare", "Education", "Real Estate", "Fitness / Gym", "Industrial", "Other"]],
  ["has_website", "Do you already have a website?", ["Yes", "No"]],
  ["budget", "What is your estimated budget?", ["Under ₹15,000", "₹15,000–₹30,000", "₹30,000–₹60,000", "Above ₹60,000", "Not sure yet"]],
  ["timeline", "Expected project timeline", ["As soon as possible", "Within 2 weeks", "Within 1 month", "1–3 months", "Flexible"]],
] as const;

const inputs = [
  ["full_name", "Full Name", "text", true, "name"],
  ["company", "Business / Company Name", "text", false, "organization"],
  ["email", "Email Address", "email", true, "email"],
  ["phone", "Phone / WhatsApp Number", "tel", true, "tel"],
] as const;

const field = "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-ink focus:border-brand focus:outline-2 focus:outline-brand/30";

export default function ContactSection() {
  const [link, setLink] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const labels = [...inputs, ...selects, ["requirements", "Project requirements"] as const];
    const lines = labels
      .map(([name, label]) => [label, String(data.get(name) ?? "").trim()])
      .filter(([, value]) => value)
      .map(([label, value]) => `*${label}*: ${value}`);
    const message = ["Hello NiTechSolutionz, I would like to discuss a project.", "", ...lines].join("\n");
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">Let’s Discuss Your Project</p>
        <h2 className="mt-4 text-4xl font-bold text-ink sm:text-5xl">Tell Us What You Want to Build.</h2>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          Have an idea for your business website? Share your requirements with us. We’ll review your
          project and get back to you to discuss the next steps.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <h3 className="text-xl font-semibold text-ink">Before submitting your proposal</h3>
            <ul className="mt-6 space-y-5">
              {points.map(([Icon, title, text]) => (
                <li key={title} className="flex gap-4">
                  <Icon className="shrink-0 text-brand" aria-hidden="true" />
                  <p className="text-muted"><strong className="block text-ink">{title}</strong>{text}</p>
                </li>
              ))}
            </ul>
            <address className="mt-8 space-y-3 rounded-2xl bg-ice p-6 not-italic text-ink">
              <p className="flex gap-3"><Mail className="shrink-0 text-brand" aria-hidden="true" />Email: {EMAIL}</p>
              <p className="flex gap-3"><Phone className="shrink-0 text-brand" aria-hidden="true" />Phone/WhatsApp: {PHONE}</p>
              <p className="flex gap-3"><MapPin className="shrink-0 text-brand" aria-hidden="true" />Location: India</p>
            </address>
          </div>

            <form onSubmit={submit}
              className="grid gap-5 rounded-3xl border border-brand/10 bg-ice p-6 sm:grid-cols-2 sm:p-8">
              <h3 className="font-semibold text-ink sm:col-span-2">Personal Information</h3>
              {inputs.map(([name, label, type, required, auto]) => (
                <label key={name} className="text-sm font-medium text-ink">
                  {label}{required && " *"}
                  <input name={name} type={type} required={required} autoComplete={auto} maxLength={120}
                    pattern={type === "tel" ? "[0-9+ ()\\-]{7,20}" : undefined} className={field} />
                </label>
              ))}
              <h3 className="font-semibold text-ink sm:col-span-2">Project Information</h3>
              {selects.map(([name, label, options]) => (
                <label key={name} className="text-sm font-medium text-ink">
                  {label}
                  <select name={name} defaultValue="" className={field}>
                    <option value="">Select an option</option>
                    {options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </label>
              ))}
              <label className="text-sm font-medium text-ink sm:col-span-2">
                Project requirements
                <textarea name="requirements" rows={5} maxLength={3000} className={field} />
              </label>
              <button className="rounded-xl bg-[#0F7A43] px-6 py-4 font-semibold text-white hover:bg-ink sm:col-span-2">
                Send on WhatsApp
              </button>
              {link && (
                <p role="status" className="text-sm text-ink sm:col-span-2">
                  Press Send in WhatsApp to share your project with us. Didn’t open?{" "}
                  <a href={link} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline">
                    Open WhatsApp
                  </a>
                </p>
              )}
            </form>
        </div>
      </div>
    </section>
  );
}