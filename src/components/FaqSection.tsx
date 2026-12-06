import { TranslationContent } from "../i18n/translations";

export function FaqSection({ faq }: { faq: TranslationContent["faq"] }) {
  return (
    <section id="faq" className="relative overflow-hidden bg-[#153a30] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
      <span className="absolute -left-8 bottom-[-7rem] font-serif text-[20rem] leading-none text-white/[.025]">?</span>
      <div className="mx-auto grid max-w-[1312px] gap-12 lg:grid-cols-[.64fr_1.36fr]" data-reveal>
        <div className="lg:sticky lg:top-20 lg:self-start">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#e9c86f]">{faq.eyebrow}</p>
          <h2 className="mt-5 font-serif text-5xl leading-[.95] tracking-[-0.04em] sm:text-7xl">
            {faq.titleLine1}
            <br /><span className="italic text-[#e9c86f]">{faq.titleLine2}</span>
          </h2>
        </div>
        <div className="border-t border-white/20 lg:mt-24">
          {faq.items.map((item, index) => (
            <details
              className="reveal-card group border-b border-white/20 py-7"
              key={item.question}
              open={index === 0}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
                <span className="flex items-center gap-5">
                  <span className="font-serif text-lg italic text-[#e9c86f]">0{index + 1}</span>
                  <span className="text-lg font-semibold">{item.question}</span>
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 text-xl font-light transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-[720px] pt-4 pr-10 text-sm leading-7 text-white/65">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
