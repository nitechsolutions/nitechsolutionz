
"use client";

import { FormEvent, useState } from "react";

import {
  Building2,
  CalendarClock,
  ListChecks,
  Mail,
  MapPin,
  Phone,
  Target,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

// Replace with your actual business details
const EMAIL = "you@yourbusiness.com";
const PHONE = "+91 88897 06313";

// WhatsApp number: country code + number, digits only
const WHATSAPP = "918889706313";

const points = [
  {
    Icon: Building2,
    title: "Your Business",
    text: "Tell us about your company, industry, and target audience.",
  },
  {
    Icon: ListChecks,
    title: "Your Requirements",
    text: "Explain the type of website and features you need.",
  },
  {
    Icon: Target,
    title: "Your Goals",
    text: "Tell us what you want to achieve through your website.",
  },
  {
    Icon: CalendarClock,
    title: "Your Timeline",
    text: "Let us know when you want your website to be ready.",
  },
];

const selects = [
  [
    "website_type",
    "What type of website do you need?",
    [
      "Business Portfolio",
      "Hospital / Healthcare",
      "Education",
      "Real Estate",
      "Fitness / Gym",
      "Industrial",
      "Other",
    ],
  ],
  ["has_website", "Do you already have a website?", ["Yes", "No"]],
  [
    "budget",
    "What is your estimated budget?",
    [
      "Under ₹15,000",
      "₹15,000–₹30,000",
      "₹30,000–₹60,000",
      "Above ₹60,000",
      "Not sure yet",
    ],
  ],
  [
    "timeline",
    "Expected project timeline",
    [
      "As soon as possible",
      "Within 2 weeks",
      "Within 1 month",
      "1–3 months",
      "Flexible",
    ],
  ],
] as const;

const inputs = [
  ["full_name", "Full Name", "text", true, "name"],
  ["company", "Business / Company Name", "text", false, "organization"],
  ["email", "Email Address", "email", true, "email"],
  ["phone", "Phone / WhatsApp Number", "tel", true, "tel"],
] as const;

const field =
  "mt-2 block min-w-0 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-base font-normal text-ink shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/15 sm:px-4";

export default function ContactSection() {
  const [link, setLink] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const data = new FormData(e.currentTarget);

    const labels = [
      ...inputs,
      ...selects,
      ["requirements", "Project requirements"] as const,
    ];

    const lines = labels
      .map(([name, label]) => [
        label,
        String(data.get(name) ?? "").trim(),
      ])
      .filter(([, value]) => value)
      .map(([label, value]) => `*${label}*: ${value}`);

    const message = [
      "Hello NiTechSolutionz, I would like to discuss a project.",
      "",
      ...lines,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    setLink(url);

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contact"
      className=" relative overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl">

        {/* SECTION HEADER */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand sm:text-xs sm:tracking-[0.22em]">
            Let's Discuss Your Project
          </p>

          <h2 className="mt-4  text-[clamp(2.5rem,8vw,5rem)] font-extrabold leading-[1.08] tracking-tight sm:leading-[1.08] lg:text-5xl text-ink">
            Tell Us What You <span className="gradient-text">Want to Build.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:mt-5 sm:text-base sm:leading-8">
            Have an idea for your business website? Share your
            requirements with us. We'll review your project and
            get back to you to discuss the next steps.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="mt-10 grid min-w-0 grid-cols-1 items-start gap-8 sm:mt-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-12 xl:gap-16">

          {/* LEFT INFORMATION PANEL */}
          <div className="min-w-0">

            <h3 className="text-lg font-bold text-ink sm:text-xl">
              Before submitting your proposal
            </h3>

            <p className="mt-2 text-xs leading-6 text-muted sm:text-sm">
              A few details will help us understand your project
              and prepare the right solution.
            </p>

            {/* INFORMATION POINTS */}
            <ul className="mt-6 space-y-5 sm:mt-8 sm:space-y-7">
              {points.map(({ Icon, title, text }) => (
                <li
                  key={title}
                  className="flex min-w-0 items-start gap-3 sm:gap-4"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand sm:size-12 sm:rounded-2xl">
                    <Icon size={20} aria-hidden="true" />
                  </span>

                  <div className="min-w-0 pt-0.5">
                    <h4 className="text-sm font-semibold text-ink sm:text-base">
                      {title}
                    </h4>

                    <p className="mt-1 text-xs leading-6 text-muted sm:text-sm">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* CONTACT DETAILS */}
            <address className="mt-8 space-y-4 rounded-2xl border border-brand/10 bg-ice p-4 not-italic sm:mt-10 sm:rounded-3xl sm:p-6">

              <h4 className="text-sm font-bold text-ink sm:text-base">
                Get in touch
              </h4>

              <a
                href={`mailto:${EMAIL}`}
                className="flex min-w-0 items-center gap-3 text-xs text-ink transition-colors hover:text-brand sm:text-sm"
              >
                <Mail size={18} className="shrink-0 text-brand" />
                <span className="min-w-0 break-all">{EMAIL}</span>
              </a>

              <a
                href={`tel:${PHONE.replace(/[^\d+]/g, "")}`}
                className="flex min-w-0 items-center gap-3 text-xs text-ink transition-colors hover:text-brand sm:text-sm"
              >
                <Phone size={18} className="shrink-0 text-brand" />
                <span>{PHONE}</span>
              </a>

              <p className="flex items-center gap-3 text-xs text-ink sm:text-sm">
                <MapPin size={18} className="shrink-0 text-brand" />
                Location: India
              </p>

              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-brand shadow-sm transition-all hover:bg-brand hover:text-white"
              >
                <MessageCircle size={17} />
                Chat on WhatsApp
                <ArrowUpRight size={16} />
              </a>
            </address>
          </div>

          {/* RIGHT: CONTACT FORM */}
             <form
            onSubmit={submit}
            className="min-w-0 rounded-2xl border border-slate-200/80 bg-[#F7F9FF] p-4 shadow-sm sm:p-6 lg:p-6 xl:p-7"
          >

            {/* PERSONAL INFORMATION */}
            <div className="mb-5 border-b border-slate-200 pb-3">
              <h3 className="text-sm font-semibold text-ink sm:text-base">
                Personal Information
              </h3>

              <p className="mt-1 text-xs text-muted">
                Tell us how we can contact you.
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">

              {inputs.map(([name, label, type, required, auto]) => (
                <label
                  key={name}
                  className="block min-w-0 text-xs font-medium text-ink"
                >
                  {label}
                  {required && (
                    <span className="ml-1 text-red-500">*</span>
                  )}

                  <input
                    name={name}
                    type={type}
                    required={required}
                    autoComplete={auto}
                    maxLength={120}
                    placeholder={`Enter ${label.toLowerCase()}`}
                    pattern={
                      type === "tel"
                        ? "[0-9+ ()\\-]{7,20}"
                        : undefined
                    }
                    className={field}
                  />
                </label>
              ))}

            </div>

            {/* PROJECT INFORMATION */}
            <div className="mb-5 mt-7 border-b border-slate-200 pb-3">
              <h3 className="text-sm font-semibold text-ink sm:text-base">
                Project Information
              </h3>

              <p className="mt-1 text-xs text-muted">
                Help us understand what you want to build.
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">

              {selects.map(([name, label, options]) => (
                <label
                  key={name}
                  className="block min-w-0 text-xs font-medium text-ink"
                >
                  {label}

                  <select
                    name={name}
                    defaultValue=""
                    className={`${field} cursor-pointer`}
                  >
                    <option value="" disabled>
                      Select an option
                    </option>

                    {options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              ))}

            </div>

            {/* REQUIREMENTS */}
            <label className="mt-5 block text-xs font-medium text-ink">
              Project Requirements

              <textarea
                name="requirements"
                rows={4}
                maxLength={3000}
                placeholder="Describe your project and required features..."
                className={`${field} min-h-28 resize-y leading-6`}
              />
            </label>

            {/* SUBMIT */}
            <button
              type="submit"
              className="mt-6 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0F7A43] px-5 py-3 text-sm font-medium text-white transition duration-300 hover:bg-ink active:scale-[0.99]"
            >
              <MessageCircle size={17} />
              Send on WhatsApp
              <ArrowUpRight size={16} />
            </button>

            <p className="mt-3 text-center text-[10px] leading-5 text-muted">
              Your details will be prepared in WhatsApp for review.
            </p>

            {/* FALLBACK LINK */}
            {link && (
              <p
                role="status"
                className="mt-3 break-words text-center text-xs text-ink"
              >
                Didn't open WhatsApp?{" "}
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-brand underline underline-offset-4"
                >
                  Open WhatsApp manually
                </a>
              </p>
            )}

          </form>
        </div>
      </div>
    </section>
  );
}
