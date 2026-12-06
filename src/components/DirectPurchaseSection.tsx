import { TranslationContent } from "../i18n/translations";
import { CheckIcon } from "./Icons";

export function DirectPurchaseSection({
  directPurchase,
}: {
  directPurchase: TranslationContent["directPurchase"];
}) {
  return (
    <section className="relative bg-[#153a30] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto grid max-w-[1312px] items-center gap-12 lg:grid-cols-[.92fr_1.08fr]">
        <div className="image-reveal relative min-h-[480px] overflow-visible lg:min-h-[680px]" data-reveal>
          <div className="absolute inset-x-10 inset-y-0 overflow-hidden rounded-t-[14rem]">
            <img
              alt={directPurchase.imageAlt}
              className="h-full w-full object-cover object-center grayscale-[15%]"
              decoding="async"
              loading="lazy"
              src="/huurbaken-building.jpg"
            />
            <div className="absolute inset-0 bg-[#b99950]/10 mix-blend-multiply" />
          </div>
          <div className="absolute right-0 bottom-12 max-w-[230px] bg-[#e9c86f] p-6 text-[#102f26] shadow-xl">
            <p className="font-serif text-3xl leading-none">{directPurchase.cardTitle}</p>
            <p className="mt-3 text-xs leading-5">{directPurchase.cardText}</p>
          </div>
        </div>
        <div className="flex items-center lg:pl-12">
          <div className="max-w-[570px]" data-reveal>
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#e9c86f]">{directPurchase.eyebrow}</p>
            <h2 className="mt-5 font-serif text-5xl leading-[.96] tracking-[-0.04em] sm:text-7xl">
              {directPurchase.titleLine1}
              <br /><span className="italic text-[#e9c86f]">{directPurchase.titleLine2}</span>
            </h2>
            <p className="mt-7 text-base leading-7 text-white/70">{directPurchase.paragraph1}</p>
            <p className="mt-5 text-base leading-7 text-white/70">{directPurchase.paragraph2}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {directPurchase.highlights.map((item) => (
                <div className="flex items-center gap-2.5 text-sm font-semibold" key={item}>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-[#e9c86f]">
                    <CheckIcon />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
