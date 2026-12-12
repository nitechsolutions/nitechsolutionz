"use client";

import { useEffect, useState } from "react";
import LiquidGlass from "./LiquidGlass";
import Image from "next/image";
import GlassButton from "./GlassButton";

const links = [
  { id: "home", label: "Home" },
  { id: "expertise", label: "Expertise" },
  { id: "solutions", label: "Solutions" },
  { id: "about", label: "Why Us" },
  { id: "process", label: "Process" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const update = () => {
      // highlight the section currently under the navbar
      let current = "home";
      for (const { id } of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);

      // switch to light text over sections marked data-nav="dark"
      setDark(
        Array.from(document.querySelectorAll('[data-nav="dark"]')).some(
          (el) => {
            const r = el.getBoundingClientRect();
            return r.top <= 48 && r.bottom >= 48;
          },
        ),
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 16,
        zIndex: 50,
        left: "50%",
        transform: "translateX(-50%)",
        width: "min(72rem, calc(100% - 24px))",
      }}
    >
      <LiquidGlass
        radius={28}
        bezel={24}
        strength={55}
        style={{
          background: dark ? "rgba(10,20,45,.35)" : "rgba(255,255,255,.22)",
        }}
      >
        <nav
          className={`lg-nav flex items-center justify-between h-16 px-4 ${dark ? "is-dark" : ""}`}
        >
          <a href="#home" className="brand  flex items-center justify-center">
            <Image
              src="/Nitech_arcc.png"
              height={50}
              width={140}
              alt="logo"
              className="h-7 w-full"
            />
          </a>

          <div className="nav-links">
            {links.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className=""
                aria-current={active === id ? "true" : undefined}
              >
                {label}
              </a>
            ))}
          </div>
          <GlassButton>
            <a href="#contact" className="nav-cta">
              Let’s Talk <span aria-hidden="true">↗</span>
            </a>
          </GlassButton>
        </nav>
      </LiquidGlass>

      <style>{`
        .lg-nav { --ink: #0f1f3d; color: var(--ink); }
        .lg-nav.is-dark { --ink: #fff; }
        .lg-nav .brand, .lg-nav .brand-light,
        .lg-nav .nav-links a, .lg-nav .nav-cta { color: var(--ink); opacity: 100; }
        .lg-nav .brand-icon { color: #fff; }
        .lg-nav .nav-links a { padding: 8px 14px; border-radius: 999px; font-weight: 500; }
        .lg-nav .nav-links a[aria-current] {
          background: rgba(0, 140, 186, 0.5));
          box-shadow: inset 1px 1px 1px 2px rgba(155,155,155,.6);
        }
      `}</style>
    </header>
  );
}
