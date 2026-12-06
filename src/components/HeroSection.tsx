import { TranslationContent } from "../i18n/translations";
import { ArrowIcon } from "./Icons";

export function HeroSection({ hero }: { hero: TranslationContent["hero"] }) {
  return (
    <section className="editorial-hero relative min-h-[850px] overflow-hidden bg-[#153a30]">
      <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgb(255_255_255/7%)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/7%)_1px,transparent_1px)] bg-[length:54px_54px] sm:bg-[length:88px_88px] [mask-image:linear-gradient(to_right,black,transparent_76%)]" />
      <div className="absolute -left-24 bottom-[-20rem] h-[38rem] w-[38rem] rounded-full border border-white/10" />
      <div className="absolute -left-10 bottom-[-15rem] h-[28rem] w-[28rem] rounded-full border border-white/10" />

      <div className="relative z-10 mx-auto grid min-h-[850px] max-w-[1440px] items-center gap-10 px-6 pt-32 pb-14 sm:px-10 lg:grid-cols-[1.12fr_.88fr] lg:px-16">
        <div className="relative z-10 max-w-[800px]">
          <div className="animate-[hero-rise_800ms_180ms_both_cubic-bezier(0.22,1,0.36,1)] mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#e9c86f]">
            <span className="h-px w-8 bg-[#e9c86f]" />
            {hero.eyebrow}
          </div>
          <h1 className="animate-[hero-rise_800ms_280ms_both_cubic-bezier(0.22,1,0.36,1)] max-w-[900px] font-serif text-[clamp(4.2rem,7.5vw,8.4rem)] leading-[0.79] tracking-[-0.055em] text-white">
            {hero.titleLine1}
            <br />
            <span className="ml-[.55em] italic text-[#e9c86f]">{hero.titleLine2}</span>
            <br />
            <span className="relative z-20">{hero.titleLine3}</span>
          </h1>
          <p className="animate-[hero-rise_800ms_400ms_both_cubic-bezier(0.22,1,0.36,1)] mt-10 max-w-[570px] text-base leading-7 text-white/70 sm:ml-[18%] sm:text-lg sm:leading-8">
            {hero.subtitle}
          </p>
          <div className="animate-[hero-rise_800ms_520ms_both_cubic-bezier(0.22,1,0.36,1)] mt-9 flex flex-col gap-5 sm:ml-[18%] sm:flex-row sm:items-center">
            <a
              className="group flex w-fit items-center gap-5 rounded-full bg-[#e9c86f] py-2.5 pr-3 pl-6 text-sm font-bold text-[#102f26] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] hover:shadow-[0_14px_35px_rgb(0_0_0/18%)]"
              href="#kontakt"
            >
              {hero.cta}
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#153a30] text-white">
                <ArrowIcon />
              </span>
            </a>
          </div>
        </div>

        <div className="animate-[hero-rise_800ms_400ms_both_cubic-bezier(0.22,1,0.36,1)] relative mx-auto w-full max-w-[470px] lg:ml-[-12%] lg:mt-16">
          <div className="relative h-[480px] overflow-hidden [clip-path:polygon(12%_0,100%_0,100%_89%,83%_100%,0_100%,0_12%)] shadow-[0_35px_90px_rgb(0_0_0/28%)] sm:h-[610px]">
            <img
              alt={hero.imageAlt}
              className="h-full w-full object-cover object-center"
              decoding="async"
              fetchPriority="high"
              src="/huurbaken-building.jpg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102f26]/40 via-transparent to-transparent" />
          </div>
          <div className="absolute -right-5 -bottom-5 flex h-36 w-36 rotate-6 flex-col justify-between bg-[#f4f1e9] p-5 text-[#102f26] shadow-2xl sm:-right-12 sm:h-44 sm:w-44 sm:p-6">
            <span className="text-[10px] font-bold uppercase tracking-[.2em]">{hero.principleLabel}</span>
            <p className="font-serif text-2xl leading-none sm:text-3xl">{hero.principleText}</p>
          </div>
          <div className="absolute -left-5 top-14 hidden h-28 w-28 -rotate-6 items-center justify-center rounded-full border border-[#e9c86f] bg-[#153a30] text-center text-[10px] font-bold uppercase leading-4 tracking-[.16em] text-[#e9c86f] sm:flex">
            {hero.badgeLine1}
            <br />{hero.badgeLine2}
          </div>
        </div>
      </div>
      <p className="absolute right-6 bottom-5 hidden origin-bottom-right -rotate-90 text-[10px] font-semibold uppercase tracking-[.22em] text-white/35 lg:block">
        {hero.verticalLabel}
      </p>
    </section>
  );
}
