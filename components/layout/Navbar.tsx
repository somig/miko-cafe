"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "#menu", label: "Меню" },
  { href: "#locations", label: "Локации" },
  { href: "#about", label: "О нас" },
  { href: "#contact", label: "Контакты" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onPageChange = (e: Event) => {
      setScrolled((e as CustomEvent<{ page: number }>).detail.page > 0);
    };
    window.addEventListener("fullpage-change", onPageChange);
    return () => window.removeEventListener("fullpage-change", onPageChange);
  }, []);

  const pillBase =
    "fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between gap-6 px-5 py-3 transition-all duration-400";
  const pillBg = scrolled
    ? "bg-[#FAF3E8] border border-[#D3CFC5] shadow-sm"
    : "bg-[rgba(43,27,18,0.06)] border border-white/8 backdrop-blur-[8px]";
  const textColor = scrolled ? "text-[#2B1B12]" : "text-white";
  const btnBorder = scrolled ? "border-[#2B1B12] text-[#2B1B12]" : "border-white/25 text-white";

  return (
    <>
      <nav
        className={`${pillBase} ${pillBg} rounded-[14px] w-[calc(100%-32px)] max-w-3xl`}
        aria-label="Основная навигация"
      >
        {/* Book Now */}
        <Link
          href="#contact"
          className={`overline border px-4 py-2 hover:opacity-70 transition-opacity duration-200 cursor-pointer ${btnBorder}`}
          style={{ borderRadius: "var(--radius-btn)" }}
        >
          Забронировать
        </Link>

        {/* Logo */}
        <Link href="/" className={`overline font-medium tracking-widest text-sm ${textColor}`}>
          MIKO
        </Link>

        {/* Hamburger */}
        <button
          aria-label="Открыть меню"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className={`flex flex-col gap-[5px] cursor-pointer p-1 ${textColor}`}
        >
          <span
            className={`block h-px w-6 bg-current transition-transform duration-200 ${open ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-current transition-transform duration-200 ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 bg-[#2B1B12] flex flex-col items-center justify-center gap-8"
        >
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-white overline text-2xl tracking-widest hover:opacity-60 transition-opacity"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 border border-white/25 text-white overline px-8 py-4 hover:opacity-70 transition-opacity"
            style={{ borderRadius: "var(--radius-btn)" }}
          >
            Забронировать столик
          </Link>
        </div>
      )}
    </>
  );
}
