import { Reveal } from "@/components/ui/Reveal";

const locations = [
  { name: "Абая 40", hours: "08:00 – 22:00", phone: "+7 (700) 000-00-01" },
  { name: "Момышұлы 23", hours: "08:00 – 22:00", phone: "+7 (700) 000-00-02" },
  { name: "Иманова 26", hours: "08:00 – 23:00", phone: "+7 (700) 000-00-03" },
  { name: "Балқантау 48", hours: "09:00 – 22:00", phone: "+7 (700) 000-00-04" },
  { name: "Балқантау 129", hours: "09:00 – 22:00", phone: "+7 (700) 000-00-05" },
  { name: "Абылайхан 29", hours: "08:00 – 23:00", phone: "+7 (700) 000-00-06" },
];

export function Locations() {
  return (
    <section
      id="locations"
      className="py-24 px-6 md:px-16 bg-[#FAF3E8] h-full overflow-y-auto flex flex-col justify-center"
    >
      <Reveal>
        <p className="overline text-[#2B1B12]/40 mb-4">Локациялар / Локации</p>
        <h2
          className="display text-[#2B1B12] mb-14"
          style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
        >
          Мы рядом —<br />6 адресов в Астане
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#D3CFC5]">
        {locations.map((loc, i) => (
          <Reveal key={loc.name} delay={i * 60}>
            <div className="bg-[#FAF3E8] p-8 flex flex-col gap-3 min-h-[160px] justify-between hover:bg-[#f3ead9] transition-colors duration-200">
              <h3
                className="text-[#2B1B12] font-medium uppercase tracking-wide"
                style={{ fontSize: "clamp(1rem, 1.5vw, 1.125rem)" }}
              >
                {loc.name}
              </h3>
              <div className="flex flex-col gap-1">
                <p className="text-[#2B1B12]/60 text-sm">{loc.hours}</p>
                <p className="text-[#2B1B12]/40 text-sm">{loc.phone}</p>
              </div>
              <span className="overline text-[#D13A22] hover:opacity-70 transition-opacity cursor-pointer">
                На карте →
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
