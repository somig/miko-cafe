import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function About() {
  return (
    <section id="about" className="flex flex-col md:flex-row h-full">
      {/* Text half */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 py-20 md:py-32 bg-[#F8F2E5]">
        <Reveal>
          <p className="overline text-[#03090D]/50 mb-8">О нас</p>
        </Reveal>
        <Reveal delay={80}>
          <h2
            className="display text-[#03090D] mb-10"
            style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)" }}
          >
            Тепло, вкус<br />и семья
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="text-[#03090D]/70 text-sm leading-relaxed max-w-xs mb-10">
            Мы создали MIKO как место, куда хочется возвращаться. Настоящая еда,
            уютная атмосфера и забота о каждой семье — с 2017 года в Астане.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <ArrowLink href="#locations" dark>
            Наши локации
          </ArrowLink>
        </Reveal>
      </div>

      {/* Visual half — MIKO storefront */}
      <div className="flex-1 relative min-h-[400px] md:min-h-0 overflow-hidden bg-[#2d1810]">
        <img
          src="/images/about.jpg"
          alt="Витрина семейного кафе MIKO в кламейшн-стиле — повар, семья и доставка"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
