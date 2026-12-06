import { TranslationContent } from "../i18n/translations";

export function AboutSection({ about }: { about: TranslationContent["about"] }) {
  return (
    <section id="ueber-uns" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16 lg:py-36">
      <span className="absolute -right-10 top-0 font-serif text-[24rem] leading-none text-[#153a30]/[.035]">H</span>
      <div className="mx-auto grid max-w-[1312px] gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center" data-reveal>
        <div className="relative">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#51655b]">{about.eyebrow}</p>
          <h2 className="mt-5 font-serif text-5xl leading-[.95] tracking-[-0.04em] sm:text-7xl">
            {about.titleLine1}
            <br /><span className="italic text-[#6c7e70]">{about.titleLine2}</span>
          </h2>
          <div className="mt-10 flex items-center gap-5">
            <div className="flex -space-x-3">
              {["A", "J", "M"].map((initial, index) => (
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#f4f1e9] font-serif text-lg ${
                    index === 1 ? "bg-[#e9c86f]" : "bg-[#153a30] text-white"
                  }`}
                  key={initial}
                >
                  {initial}
                </span>
              ))}
            </div>
            <p className="max-w-[190px] text-xs leading-5 text-[#68746d]">{about.teamNote}</p>
          </div>
        </div>
        <div className="relative border-l border-[#aeb7ab] pl-7 sm:pl-12">
          <span className="absolute -left-5 -top-8 bg-[#f4f1e9] px-2 font-serif text-7xl text-[#e0bd5f]">“</span>
          <p className="font-serif text-3xl leading-[1.2] tracking-[-0.02em] text-[#31483e] sm:text-4xl">
            {about.quote}
          </p>
          <p className="mt-5 text-base leading-7 text-[#68746d]">{about.description}</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {about.pillars.map((pillar) => (
              <div className="border-l border-[#aeb7ab] pl-4" key={pillar.title}>
                <p className="font-serif text-2xl">{pillar.title}</p>
                <p className="mt-1 text-xs text-[#727e76]">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
