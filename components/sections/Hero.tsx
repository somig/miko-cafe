"use client";

import { Reveal } from "@/components/ui/Reveal";
import { VideoLoop } from "@/components/ui/VideoLoop";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[600px] flex items-end overflow-hidden"
      aria-label="Главный экран"
    >
      {/* Background — video over fallback gradient */}
      <div className="absolute inset-0">
        {/* Fallback gradient — sits BEHIND the video, shows only if it fails */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#1a0f08] via-[#2d1810] to-[#03090D]"
          aria-hidden="true"
        />
        {/* Video background */}
        <VideoLoop src="/video/hero.mp4" className="absolute inset-0 w-full h-full" />
        {/* Legibility gradient — dark only at the bottom where text sits */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#03090D]/80 via-[#03090D]/15 to-[#03090D]/10"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-16 pb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div className="max-w-3xl">
          <Reveal>
            <h1 className="display text-white" style={{ fontSize: "clamp(3rem, 9vw, 5.5rem)" }}>
              Отбасыға арналған<br />жайлы мекен
            </h1>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4 md:items-end md:text-right">
          <Reveal delay={120}>
            <p className="text-white/70 text-sm leading-relaxed max-w-[220px]">
              Семейное кафе в Астане — уютное место для всей семьи. 6 локаций.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <ArrowLink href="#menu">Смотреть меню</ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
