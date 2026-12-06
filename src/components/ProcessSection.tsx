import { TranslationContent } from "../i18n/translations";
import { ArrowIcon } from "./Icons";

export function ProcessSection({ process }: { process: TranslationContent["process"] }) {
  return (
    <section id="ablauf" className="bg-[#e8e5dc] px-6 py-24 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto grid max-w-[1312px] gap-16 lg:grid-cols-[.78fr_1.22fr] lg:gap-24">
        <div className="lg:sticky lg:top-20 lg:self-start" data-reveal>
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#51655b]">{process.eyebrow}</p>
          <h2 className="mt-5 max-w-[530px] font-serif text-5xl leading-[.98] tracking-[-0.04em] sm:text-7xl">
            {process.titleLine1}
            <br /><span className="italic text-[#687b70]">{process.titleLine2}</span>
          </h2>
          <p className="mt-8 max-w-[470px] text-base leading-7 text-[#5e6c65]">{process.description}</p>
          <a
            className="group mt-9 inline-flex items-center gap-3 border-b border-[#102f26]/30 pb-2 text-sm font-bold"
            href="#kontakt"
          >
            {process.startCta} <ArrowIcon />
          </a>
        </div>

        <div
          className="relative before:absolute before:top-0 before:bottom-20 before:-left-3 before:w-px before:content-[''] before:bg-[linear-gradient(to_bottom,#153a30,#e9c86f_70%,transparent)] sm:before:-left-[1.3rem]"
          data-reveal
        >
          {process.steps.map((step, index) => (
            <article
              className={`reveal-card relative mb-5 border border-[#102f26]/9 bg-[#f4f1e9] p-7 shadow-[0_15px_40px_rgb(16_47_38/4%)] transition-[transform,box-shadow,opacity] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-[2] hover:-translate-x-2 hover:shadow-[0_24px_60px_rgb(16_47_38/10%)] sm:p-9 ${
                index % 2 ? "lg:ml-16" : "lg:mr-16"
              }`}
              key={step.title}
              style={{ transitionDelay: `${(index % 3) * 80}ms` }}
            >
              <span className="absolute -left-4 top-7 flex h-10 w-10 items-center justify-center rounded-full bg-[#e9c86f] font-serif text-lg italic text-[#102f26] shadow-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[.17em] text-[#78847c]">
                {index < 2 ? process.phases.initial : index < 4 ? process.phases.review : process.phases.closing}
              </p>
              <h3 className="max-w-[520px] font-serif text-3xl leading-none tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-4 max-w-[560px] text-sm leading-6 text-[#657069]">{step.text}</p>
            </article>
          ))}
          <a
            className="group mt-8 inline-flex items-center gap-5 rounded-full bg-[#153a30] py-2.5 pr-3 pl-6 text-sm font-bold text-white transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] hover:shadow-[0_14px_35px_rgb(0_0_0/18%)]"
            href="#kontakt"
          >
            {process.cta}
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9c86f] text-[#102f26]">
              <ArrowIcon />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
