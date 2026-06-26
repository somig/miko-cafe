import { Reveal } from "@/components/ui/Reveal";
import { VideoLoop } from "@/components/ui/VideoLoop";

interface VideoSectionProps {
  src: string;
  poster?: string;
  title: string;
  titleKz?: string;
  lead?: string;
  align?: "left" | "right";
}

export function VideoSection({
  src,
  poster,
  title,
  titleKz,
  lead,
  align = "left",
}: VideoSectionProps) {
  const isRight = align === "right";

  return (
    <section
      className="relative w-full overflow-hidden h-full"
    >
      {/* Video background — absolutely fills section */}
      <div className="absolute inset-0">
        {/* Fallback gradient — BEHIND the video */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#1a0f08] via-[#2d1810] to-[#2B1B12]"
          aria-hidden="true"
        />
        {/* Video */}
        <VideoLoop src={src} className="absolute inset-0 w-full h-full" />
        {/* Legibility gradient — dark at the bottom where text sits */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#2B1B12]/80 via-[#2B1B12]/10 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Text content — drives section height */}
      <div
        className={`relative z-10 flex items-end h-full px-6 md:px-16 pb-14 ${
          isRight ? "justify-end" : "justify-start"
        }`}
      >
        <div className={`max-w-sm ${isRight ? "text-right" : "text-left"}`}>
          {titleKz && (
            <Reveal>
              <p className="overline text-white/50 mb-3">{titleKz}</p>
            </Reveal>
          )}
          <Reveal delay={60}>
            <h2
              className="display text-white mb-5"
              style={{ fontSize: "clamp(2.25rem, 6vw, 4rem)" }}
            >
              {title}
            </h2>
          </Reveal>
          {lead && (
            <Reveal delay={140}>
              <p className="text-white/65 text-sm leading-relaxed">{lead}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
