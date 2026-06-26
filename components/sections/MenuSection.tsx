import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";

const categories = [
  {
    id: "breakfast",
    label: "Завтрак / Бранч",
    kz: "Таңертеңгілік",
    desc: "Омлеты, каши, авокадо-тосты, блинчики и свежий сок — идеальное начало дня.",
    emoji: null,
    bg: "#FB472F",
    text: "#F8F2E5",
  },
  {
    id: "lunch",
    label: "Обед / Ужин",
    kz: "Түскі / Кешкі ас",
    desc: "Горячие блюда, супы, паста и гриль — сытный обед для всей семьи.",
    emoji: null,
    bg: "#03090D",
    text: "#F8F2E5",
  },
  {
    id: "kids",
    label: "Детское меню",
    kz: "Балалар мәзірі",
    desc: "Специальные блюда для маленьких гостей: мини-бургеры, паста и сок.",
    emoji: null,
    bg: "#779580",
    text: "#F8F2E5",
  },
  {
    id: "drinks",
    label: "Напитки / Десерты",
    kz: "Сусындар / Тәттілер",
    desc: "Авторские лимонады, свежевыжатые соки, торты и выпечка.",
    emoji: null,
    bg: "#D3CFC5",
    text: "#03090D",
  },
];

export function MenuSection() {
  return (
    <section id="menu" className="bg-[#F8F2E5] py-20 md:py-32 px-6 md:px-16 h-full overflow-y-auto">
      <Reveal>
        <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
          <div>
            <p className="overline text-[#03090D]/50 mb-4">Мәзір / Меню</p>
            <h2
              className="display text-[#03090D]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
            >
              Вкусно<br />для каждого
            </h2>
          </div>
          <ArrowLink href="/menu" dark>
            Полное меню
          </ArrowLink>
        </div>
      </Reveal>

      {/* 2×2 grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categories.map((cat, i) => (
          <Reveal key={cat.id} delay={i * 80}>
            <div
              className="rounded-[12px] overflow-hidden p-10 flex flex-col gap-4 min-h-[260px] justify-between cursor-pointer group"
              style={{ background: cat.bg, color: cat.text }}
            >
              <div>
                <p className="overline opacity-60 mb-3">{cat.kz}</p>
                <h3
                  className="font-medium uppercase tracking-wide leading-tight"
                  style={{ fontSize: "clamp(1.125rem, 2vw, 1.375rem)" }}
                >
                  {cat.label}
                </h3>
              </div>
              <p className="text-sm opacity-75 leading-relaxed max-w-xs">
                {cat.desc}
              </p>
              <span className="overline opacity-60 group-hover:opacity-100 transition-opacity">
                Смотреть →
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
