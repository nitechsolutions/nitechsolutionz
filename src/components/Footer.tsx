
import Image from "next/image";
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

// Contact details
const EMAIL = "you@yourbusiness.com";
const PHONE = "+91 88897 06313";
const WHATSAPP = "918889706313";

// Social links
const socials = [
  {
    name: "Instagram",
    image: "/instagram.png",
    href: "https://instagram.com/",
  },
  {
    name: "LinkedIn",
    image: "/linkedin.png",
    href: "https://linkedin.com/",
  },
  {
    name: "GitHub",
    image: "/github.png",
    href: "https://github.com/nitechsolutions",
  },
];

// Navigation links
const quickLinks = [
  ["Home", "#home"],
  ["Our Services", "#services"],
  ["Business Solutions", "#solutions"],
  ["How We Work", "#process"],
  ["Contact Us", "#contact"],
];

// Services
const services = [
  "Business Portfolio Websites",
  "Healthcare Websites",
  "Education Websites",
  "Custom Website Development",
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#F6F4FB]">

      {/* =================================
          GLASS BACKGROUND IMAGE
      ================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full overflow-hidden sm:w-[75%] lg:w-[58%]"
      >
        <Image
          src="/glasss.jpg"
          alt=""
          fill className=" "
        />

        {/* Gradient blending */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F6F4FB] via-[#F6F4FB]/80 to-[#F6F4FB]/10
        " />

        {/* Bottom soft fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#F6F4FB]/4 via-transparent to-[#F6F4FB]/20
        " />
      </div>

      {/* Decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 z-0 size-64 rounded-full bg-[#50C5B7]/10 blur-[100px]"
      />

      {/* =================================
       MAIN FOOTER CONTENT
      ================================== */}

      <div className=" relative z-10 mx-auto max-w-6xl px-5 pt-12 pb-6 sm:px-8
      ">
     {/* Main Grid */} 
     
     <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr] lg:gap-8">

          {/* BRAND COLUMN */}
          <div className="max-w-xs">

            <a
              href="#home"
              className="inline-flex items-center w-full "
              aria-label="NiTechSolutionz Home"
            >
              <Image src='/NiTechSolutionz.png' height={100} width={200} alt="nitech solutionz" className=" object-cover "/>
            </a>

            <p className="mt-2 text-sm leading-6 text-[#64748B]">
              Building modern digital experiences for growing
              businesses. We turn your ideas into professional
              online experiences.
            </p>

            {/* Social Links */}
            <div className="mt-5 flex items-center gap-2">

              {socials.map(({ name, href, image }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="grid size-9 place-items-center rounded-xl border border-[#E2DDF5] bg-white/70 text-[#64748B] transition-all duration-300 hover:-translate-y-1  hover:text-white "
                >
                 <Image src={image} height={25} width={25} alt="nitech solutionz" className=" object-cover "/>
                </a>
              ))}

            </div>
          </div>

          {/* QUICK LINKS */}
          <div>

            <h3 className="text-sm font-semibold text-[#102044]">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-2.5">

              {quickLinks.map(([label, href]) => (
                <li key={href}>
                  <a href={href}className="   text-[13px]   text-[#64748B]   transition-colors   hover:text-[#7046E8] ">
                    {label}
                  </a>
                </li>
              ))}

            </ul>
          </div>

          {/* SERVICES */}
          <div>

            <h3 className="text-sm font-semibold text-[#102044]">
              Our Services
            </h3>

            <ul className="mt-4 space-y-2.5">

              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#solutions"
                    className="text-[13px] text-[#64748B] transition-colors hover:text-[#7046E8] "
                  >
                    {service}
                  </a>
                </li>
              ))}

            </ul>
          </div>

          {/* CONTACT */}
          <address className="not-italic">

            <h3 className="text-sm font-semibold text-[#102044]">
              Get in Touch
            </h3>

            <ul className="mt-4 space-y-3">

              {/* Email */}
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-start gap-2.5 text-[13px] text-[#64748B] transition-colors hover:text-[#7046E8]"
                >
                  <Mail
                    size={16}
                    className="mt-0.5 shrink-0 text-[#7046E8]"
                  />
                  <span className="break-all">{EMAIL}</span>
                </a>
              </li>

              {/* Phone */}
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[13px] text-[#64748B] transition-colors hover:text-[#7046E8]"
                >
                  <Phone
                    size={16}
                    className="shrink-0 text-[#7046E8]"
                  />
                  {PHONE}
                </a>
              </li>

              {/* Location */}
              <li className="
                flex items-center gap-2.5
                text-[13px] text-[#64748B]
              ">
                <MapPin
                  size={16}
                  className="shrink-0 text-[#7046E8]"
                />
                India
              </li>

            </ul>

            {/* Project CTA */}
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#7046E8] transition-all duration-300 hover:gap-2.5 "
            >
              Start a Project
              <ArrowUpRight size={15} />
            </a>

          </address>

        </div>

        {/* =================================
            BOTTOM FOOTER
        ================================== */}

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#102044]/10 pt-5 text-center sm:flex-row sm:text-left ">

          <p className="text-xs  text-[#64748B]">
            ©2026 NiTechSolutionz.
            All rights reserved.
          </p>

          <div className="flex items-center gap-5">

            <p className="text-xs text-[#64748B]">
              Designed & Developed by{" "}
              <span className="font-semibold text-[#102044]">
                NiTechSolutionz
              </span>
            </p>

            {/* Back to top */}
            <a
              href="#home"
              aria-label="Back to top"
              className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#102044] text-white shadow-md shadow-[#102044]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#7046E8] "
            >
              <ArrowUp size={16} />
            </a>

          </div>
        </div>

      </div>
    </footer>
  );
}
