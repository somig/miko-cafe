import Image from "next/image";

export function FullBleed() {
  return (
    <div
      className="w-full relative overflow-hidden"
      style={{ height: "clamp(300px, 60vh, 640px)" }}
      aria-hidden="true"
    >
      <Image
        src="/images/fullbleed.jpg"
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      {/* Fallback gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#C2644F]/80 via-[#2d1810] to-[#2B1B12]" />
    </div>
  );
}
