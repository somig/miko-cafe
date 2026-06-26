"use client";

import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="bg-[#F8F2E5] py-20 md:py-32 px-6 md:px-16">
      <Reveal>
        <p className="overline text-[#03090D]/40 mb-4">Байланыс / Контакты</p>
        <h2
          className="display text-[#03090D] mb-14"
          style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
        >
          Забронируйте<br />столик
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
        {/* Contact info */}
        <Reveal delay={80}>
          <div className="flex flex-col gap-6">
            <div>
              <p className="overline text-[#03090D]/40 mb-2">Instagram</p>
              <a
                href="https://www.instagram.com/miko_kafe_astana/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#03090D] hover:opacity-60 transition-opacity text-sm"
              >
                @miko_kafe_astana
              </a>
            </div>
            <div>
              <p className="overline text-[#03090D]/40 mb-2">Для организаций</p>
              <p className="text-[#03090D]/60 text-sm leading-relaxed">
                Корпоративные мероприятия, детские праздники, банкеты —<br />
                свяжитесь с нами для уточнения условий.
              </p>
            </div>
            <div>
              <p className="overline text-[#03090D]/40 mb-2">Сеть</p>
              <p className="text-[#03090D]/60 text-sm">6 локаций в Астане</p>
            </div>
          </div>
        </Reveal>

        {/* Booking form */}
        <Reveal delay={160}>
          <form
            className="flex flex-col gap-5"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Форма бронирования"
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="overline text-[#03090D]/40">Ваше имя</label>
              <input
                id="name"
                type="text"
                required
                autoComplete="name"
                className="bg-transparent border-b border-[#03090D]/20 text-[#03090D] text-sm py-3 outline-none focus:border-[#03090D] transition-colors duration-200 placeholder:text-[#03090D]/30"
                placeholder="Имя / Атыңыз"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="phone" className="overline text-[#03090D]/40">Телефон</label>
              <input
                id="phone"
                type="tel"
                required
                autoComplete="tel"
                className="bg-transparent border-b border-[#03090D]/20 text-[#03090D] text-sm py-3 outline-none focus:border-[#03090D] transition-colors duration-200 placeholder:text-[#03090D]/30"
                placeholder="+7 (___) ___-__-__"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="location" className="overline text-[#03090D]/40">Локация</label>
              <select
                id="location"
                className="bg-transparent border-b border-[#03090D]/20 text-[#03090D] text-sm py-3 outline-none focus:border-[#03090D] transition-colors duration-200 cursor-pointer"
              >
                <option value="" className="bg-[#F8F2E5]">Выберите адрес</option>
                <option value="abaya" className="bg-[#F8F2E5]">Абая 40</option>
                <option value="momysh" className="bg-[#F8F2E5]">Момышұлы 23</option>
                <option value="imanova" className="bg-[#F8F2E5]">Иманова 26</option>
                <option value="balkantau48" className="bg-[#F8F2E5]">Балқантау 48</option>
                <option value="balkantau129" className="bg-[#F8F2E5]">Балқантау 129</option>
                <option value="abylay" className="bg-[#F8F2E5]">Абылайхан 29</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="message" className="overline text-[#03090D]/40">Комментарий</label>
              <textarea
                id="message"
                rows={3}
                className="bg-transparent border-b border-[#03090D]/20 text-[#03090D] text-sm py-3 outline-none focus:border-[#03090D] transition-colors duration-200 resize-none placeholder:text-[#03090D]/30"
                placeholder="Кол-во гостей, дата..."
              />
            </div>
            <button
              type="submit"
              className="mt-4 border border-[#03090D]/30 text-[#03090D] overline px-6 py-4 hover:opacity-70 transition-opacity cursor-pointer self-start"
              style={{ borderRadius: "var(--radius-btn)" }}
            >
              Отправить →
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
