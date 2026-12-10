
"use client";

import { useEffect, useState } from "react";
import {
  House,
  Cpu,
  LayoutGrid,
  BadgeCheck,
  StairsArrowUpRight,
} from "lucide-react";

import LiquidGlass from "./LiquidGlass";

const navItems = [
  { id: "home", label: "Home", Icon: House },
  { id: "expertise", label: "Expertise", Icon: Cpu },
  { id: "solutions", label: "Solutions", Icon: LayoutGrid },
  { id: "about", label: "Why Us", Icon: BadgeCheck },
  { id: "process", label: "Process", Icon: StairsArrowUpRight },
];

export default function BottomNavbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const update = () => {
      let current = "home";
      const threshold = window.innerHeight * 0.35;

      for (const { id } of navItems) {
        const section = document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top <= threshold
        ) {
          current = id;
        }
      }

      setActive(current);
    };

    update();

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const handleNavigation = (id: string) => {
    const section = document.getElementById(id);

    if (!section) return;

    setActive(id);

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className=" fixed bottom-3 left-1/2 z-[100] w-[calc(100%-24px)] max-w-[440px] -translate-x-1/2 sm:hidden"
    >
      <LiquidGlass
        radius={28}
        bezel={24}
        strength={55}
        style={{
          background: "rgba(255,255,255,0.28)",
        }}
      >
        <div
          className=" flex items-center justify-around px-1.5 py-2"
        >
          {navItems.map(({ id, label, Icon }) => {
            const isActive = active === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNavigation(id)}
                aria-label={`Navigate to ${label}`}
                aria-current={isActive ? "location" : undefined}
                className={` relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-0.5 py-2 transition-all duration-300 active:scale-95 ${isActive ? "bg-[#7348e8]/10 text-[#7348e8]" : "text-slate-600 hover:bg-white/30" } `}
              >
                <Icon
                  size={21}
                  strokeWidth={isActive ? 2.3 : 1.7}
                  className="transition-all duration-300"
                />

                <span
                  className={`whitespace-nowrap text-[10px] leading-tight ${isActive ? "font-semibold" : "font-medium" }`}
                >
                  {label}
                </span>

                {isActive && (
                  <span
                    className="absolute bottom-0 h-0.5 w-5 rounded-full bg-[#7348e8]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </LiquidGlass>
    </nav>
  );
}
