"use client";

import Link from "next/link";

const navLinks = [
  { href: "#menu", label: "Меню" },
  { href: "#locations", label: "Локации" },
  { href: "#about", label: "О нас" },
  { href: "#contact", label: "Контакты" },
];

export function Footer() {
  return (
    <footer className="bg-[#FAF3E8] overflow-hidden">
      {/* 3-col footer */}
      <div className="px-6 md:px-16 pt-16 pb-10 grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-[#D3CFC5]">
        {/* Col 1: About */}
        <div className="flex flex-col gap-4">
          <p className="overline text-[#2B1B12] font-medium tracking-widest">MIKO</p>
          <p className="text-sm text-[#2B1B12]/60 leading-relaxed max-w-[220px]">
            Семейное кафе в Астане. Уютное место для всей семьи — тепло, вкус и забота с 2017 года.
          </p>
          <a
            href="https://www.instagram.com/miko_kafe_astana/"
            target="_blank"
            rel="noopener noreferrer"
            className="overline text-[#2B1B12]/50 hover:text-[#2B1B12] transition-colors cursor-pointer"
          >
            Instagram ↗
          </a>
        </div>

        {/* Col 2: Nav */}
        <nav aria-label="Навигация в подвале" className="flex flex-col gap-3">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="overline text-[#2B1B12]/60 hover:text-[#2B1B12] transition-colors cursor-pointer"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Col 3: Newsletter */}
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => e.preventDefault()}
          aria-label="Подписка на новости"
        >
          <p className="overline text-[#2B1B12]/50">Email-рассылка</p>
          <div className="flex flex-col gap-1">
            <label htmlFor="footer-email" className="sr-only">Email</label>
            <input
              id="footer-email"
              type="email"
              required
              className="bg-transparent border-b border-[#2B1B12]/20 text-[#2B1B12] text-sm py-2 outline-none focus:border-[#2B1B12] transition-colors placeholder:text-[#2B1B12]/30"
              placeholder="Email"
            />
          </div>
          <button
            type="submit"
            className="overline text-[#2B1B12] border border-[#2B1B12]/30 px-4 py-2 hover:opacity-60 transition-opacity cursor-pointer self-start"
            style={{ borderRadius: "var(--radius-btn)" }}
          >
            Подписаться →
          </button>
        </form>
      </div>

      {/* Oversized wordmark */}
      <div
        className="px-4 py-6 overflow-hidden leading-[0.85] select-none pointer-events-none"
        aria-hidden="true"
      >
        <p
          className="text-[#2B1B12] font-medium uppercase tracking-tight"
          style={{ fontSize: "clamp(8rem, 22vw, 20rem)", lineHeight: 0.85 }}
        >
          MIKO
        </p>
      </div>

      {/* Copyright */}
      <div className="px-6 md:px-16 py-4 flex justify-between items-center text-[#2B1B12]/40 border-t border-[#D3CFC5]">
        <span className="overline">MIKO © {new Date().getFullYear()}</span>
        <span className="overline">Астана, Қазақстан</span>
      </div>
    </footer>
  );
}
