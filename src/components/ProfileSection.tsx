import { TranslationContent } from "../i18n/translations";

export function ProfileSection({ profile }: { profile: TranslationContent["profile"] }) {
  return (
    <section id="ankaufsprofil" className="relative px-6 py-24 sm:px-10 lg:px-16 lg:py-36">
      <span className="section-watermark absolute -right-8 top-5 font-serif text-[18vw] leading-none text-[#153a30]/[.035]">
        {profile.watermark}
      </span>
      <div className="mx-auto max-w-[1312px]" data-reveal>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#51655b]">{profile.eyebrow}</p>
            <h2 className="mt-5 max-w-[690px] font-serif text-5xl leading-[.95] tracking-[-0.04em] sm:text-7xl">
              {profile.titleLine1}
              <br /><span className="italic text-[#6c7e70]">{profile.titleLine2}</span>
            </h2>
          </div>
          <p className="max-w-[520px] self-end border-l border-[#9da99f] pl-6 text-base leading-8 text-[#52625b]">
            {profile.description}
          </p>
        </div>

        <div className="mt-20 grid items-start gap-5 md:grid-cols-2 lg:gap-8">
          {profile.propertyTypes.map((type, index) => (
            <article
              className={`reveal-card relative min-h-[340px] overflow-hidden p-8 transition-[transform,box-shadow,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:-rotate-[0.35deg] hover:shadow-[0_30px_70px_rgb(16_47_38/14%)] sm:p-11 ${
                index
                  ? "mt-0 bg-[#e9c86f] text-[#102f26] md:mt-24"
                  : "bg-[#153a30] text-white"
              }`}
              key={type.number}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <span className={`absolute -right-3 -top-10 font-serif text-[11rem] leading-none ${index ? "text-[#102f26]/[.07]" : "text-white/[.06]"}`}>
                {type.number}
              </span>
              <div className={`flex h-12 w-12 items-center justify-center rounded-full border ${index ? "border-[#102f26]/25" : "border-white/25"}`}>
                <span className="h-2 w-2 rounded-full bg-current" />
              </div>
              <h3 className="mt-20 max-w-[380px] font-serif text-4xl leading-none tracking-[-0.03em] sm:text-5xl">{type.title}</h3>
              <p className={`mt-5 max-w-[470px] text-sm leading-7 ${index ? "text-[#31463e]" : "text-white/60"}`}>{type.text}</p>
            </article>
          ))}
        </div>

        <div className="relative z-10 -mt-1 ml-auto flex max-w-[760px] flex-col gap-4 border border-[#b9c0b6] bg-[#f4f1e9] p-7 sm:flex-row sm:items-center sm:justify-between lg:mr-14 lg:p-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#617168]">{profile.regionsLabel}</p>
            <p className="mt-2 text-base font-semibold">{profile.regionsList}</p>
          </div>
          <p className="text-sm text-[#68736c]">{profile.regionsNote}</p>
        </div>
      </div>
    </section>
  );
}
