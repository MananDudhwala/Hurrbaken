import { FormEvent, useEffect, useState } from "react";
import { Locale, translations } from "./i18n/translations";
import { savePropertyInquiry } from "./lib/firebase";

function getInitialLocale(): Locale {
  if (typeof window !== "undefined") {
    const saved = window.localStorage.getItem("huurbaken-locale");
    if (saved === "en" || saved === "nl") {
      return saved;
    }
    if (window.navigator.language.toLowerCase().startsWith("nl")) {
      return "nl";
    }
  }
  return "en";
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M5 12h14m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
      <path
        d="m5 12 4 4L19 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const t = translations[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title;
    window.localStorage.setItem("huurbaken-locale", locale);
  }, [locale, t.meta.title]);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    const formData = new FormData(event.currentTarget);

    try {
      await savePropertyInquiry({
        address: String(formData.get("address") ?? "").trim(),
        propertyType: String(formData.get("propertyType") ?? "").trim(),
        units: Number(formData.get("units") ?? 0),
        livingArea: String(formData.get("livingArea") ?? "").trim(),
        netColdRent: String(formData.get("netColdRent") ?? "").trim(),
        name: String(formData.get("name") ?? "").trim(),
        contact: String(formData.get("contact") ?? "").trim(),
        locale,
      });
      setSent(true);
    } catch {
      setSubmitError(t.contact.form.error);
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    let frame = 0;

    function updateProgress() {
      frame = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0);
    }

    function onScroll() {
      if (!frame) {
        frame = window.requestAnimationFrame(updateProgress);
      }
    }

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <div className="min-h-screen overflow-hidden bg-[#f4f1e9] text-[#102f26]">
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#e9c86f] transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <header className="animate-[hero-fade_700ms_100ms_both_cubic-bezier(0.22,1,0.36,1)] absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-5 sm:px-10 sm:py-6 lg:px-16">
          <a className="flex shrink-0 items-center gap-2 text-white sm:gap-2.5" href="#">
            <svg aria-hidden="true" className="h-6 w-6 sm:h-8 sm:w-8" fill="none" viewBox="0 0 36 36">
              <path
                d="M7 28V13l11-7 11 7v15M12 28V16l6-4 6 4v12M16 28v-7h4v7"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
            <span className="text-base font-semibold tracking-[-0.03em] sm:text-[19px]">Huurbaken</span>
          </a>

          <nav className="hidden items-center gap-7 text-[13px] text-white/80 lg:flex">
            <a className="transition-colors hover:text-white" href="#ankaufsprofil">{t.nav.profile}</a>
            <a className="transition-colors hover:text-white" href="#ablauf">{t.nav.process}</a>
            <a className="transition-colors hover:text-white" href="#ueber-uns">{t.nav.about}</a>
            <a className="transition-colors hover:text-white" href="#faq">{t.nav.faq}</a>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              aria-label={t.nav.languageLabel}
              className="flex items-center rounded-full border border-white/20 bg-white/5 p-0.5 text-[11px] font-semibold sm:p-1 sm:text-xs"
              role="group"
            >
              {(["en", "nl"] as const).map((option) => (
                <button
                  aria-pressed={locale === option}
                  className={`rounded-full px-2 py-1 uppercase transition sm:px-2.5 ${
                    locale === option
                      ? "bg-[#e9c86f] text-[#102f26]"
                      : "text-white/75 hover:text-white"
                  }`}
                  key={option}
                  onClick={() => setLocale(option)}
                  type="button"
                >
                  {option}
                </button>
              ))}
            </div>

            <a
              className="group flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#e9c86f] px-3 py-2 text-xs font-semibold text-[#102f26] transition hover:bg-[#f1d98f] sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
              href="#kontakt"
            >
              {t.nav.cta}
              <ArrowIcon />
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="editorial-hero relative min-h-[850px] overflow-hidden bg-[#153a30]">
          <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgb(255_255_255/7%)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/7%)_1px,transparent_1px)] bg-[length:54px_54px] sm:bg-[length:88px_88px] [mask-image:linear-gradient(to_right,black,transparent_76%)]" />
          <div className="absolute -left-24 bottom-[-20rem] h-[38rem] w-[38rem] rounded-full border border-white/10" />
          <div className="absolute -left-10 bottom-[-15rem] h-[28rem] w-[28rem] rounded-full border border-white/10" />

          <div className="relative z-10 mx-auto grid min-h-[850px] max-w-[1440px] items-center gap-10 px-6 pt-32 pb-14 sm:px-10 lg:grid-cols-[1.12fr_.88fr] lg:px-16">
            <div className="relative z-10 max-w-[800px]">
              <div className="animate-[hero-rise_800ms_180ms_both_cubic-bezier(0.22,1,0.36,1)] mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#e9c86f]">
                <span className="h-px w-8 bg-[#e9c86f]" />
                {t.hero.eyebrow}
              </div>
              <h1 className="animate-[hero-rise_800ms_280ms_both_cubic-bezier(0.22,1,0.36,1)] max-w-[900px] font-serif text-[clamp(4.2rem,7.5vw,8.4rem)] leading-[0.79] tracking-[-0.055em] text-white">
                {t.hero.titleLine1}
                <br />
                <span className="ml-[.55em] italic text-[#e9c86f]">{t.hero.titleLine2}</span>
                <br />
                <span className="relative z-20">{t.hero.titleLine3}</span>
              </h1>
              <p className="animate-[hero-rise_800ms_400ms_both_cubic-bezier(0.22,1,0.36,1)] mt-10 max-w-[570px] text-base leading-7 text-white/70 sm:ml-[18%] sm:text-lg sm:leading-8">
                {t.hero.subtitle}
              </p>
              <div className="animate-[hero-rise_800ms_520ms_both_cubic-bezier(0.22,1,0.36,1)] mt-9 flex flex-col gap-5 sm:ml-[18%] sm:flex-row sm:items-center">
                <a
                  className="group flex w-fit items-center gap-5 rounded-full bg-[#e9c86f] py-2.5 pr-3 pl-6 text-sm font-bold text-[#102f26] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] hover:shadow-[0_14px_35px_rgb(0_0_0/18%)]"
                  href="#kontakt"
                >
                  {t.hero.cta}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#153a30] text-white">
                    <ArrowIcon />
                  </span>
                </a>
              </div>
            </div>

            <div className="animate-[hero-rise_800ms_400ms_both_cubic-bezier(0.22,1,0.36,1)] relative mx-auto w-full max-w-[470px] lg:ml-[-12%] lg:mt-16">
              <div className="relative h-[480px] overflow-hidden [clip-path:polygon(12%_0,100%_0,100%_89%,83%_100%,0_100%,0_12%)] shadow-[0_35px_90px_rgb(0_0_0/28%)] sm:h-[610px]">
                <img
                  alt={t.hero.imageAlt}
                  className="h-full w-full object-cover object-center"
                  decoding="async"
                  fetchPriority="high"
                  src="/huurbaken-building.jpg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102f26]/40 via-transparent to-transparent" />
              </div>
              <div className="absolute -right-5 -bottom-5 flex h-36 w-36 rotate-6 flex-col justify-between bg-[#f4f1e9] p-5 text-[#102f26] shadow-2xl sm:-right-12 sm:h-44 sm:w-44 sm:p-6">
                <span className="text-[10px] font-bold uppercase tracking-[.2em]">{t.hero.principleLabel}</span>
                <p className="font-serif text-2xl leading-none sm:text-3xl">{t.hero.principleText}</p>
              </div>
              <div className="absolute -left-5 top-14 hidden h-28 w-28 -rotate-6 items-center justify-center rounded-full border border-[#e9c86f] bg-[#153a30] text-center text-[10px] font-bold uppercase leading-4 tracking-[.16em] text-[#e9c86f] sm:flex">
                {t.hero.badgeLine1}
                <br />{t.hero.badgeLine2}
              </div>
            </div>
          </div>
          <p className="absolute right-6 bottom-5 hidden origin-bottom-right -rotate-90 text-[10px] font-semibold uppercase tracking-[.22em] text-white/35 lg:block">
            {t.hero.verticalLabel}
          </p>
        </section>

        <section id="ankaufsprofil" className="relative px-6 py-24 sm:px-10 lg:px-16 lg:py-36">
          <span className="section-watermark absolute -right-8 top-5 font-serif text-[18vw] leading-none text-[#153a30]/[.035]">{t.profile.watermark}</span>
          <div className="mx-auto max-w-[1312px]" data-reveal>
            <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
              <div>
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#51655b]">{t.profile.eyebrow}</p>
                <h2 className="mt-5 max-w-[690px] font-serif text-5xl leading-[.95] tracking-[-0.04em] sm:text-7xl">
                  {t.profile.titleLine1}
                  <br /><span className="italic text-[#6c7e70]">{t.profile.titleLine2}</span>
                </h2>
              </div>
              <p className="max-w-[520px] self-end border-l border-[#9da99f] pl-6 text-base leading-8 text-[#52625b]">
                {t.profile.description}
              </p>
            </div>

            <div className="mt-20 grid items-start gap-5 md:grid-cols-2 lg:gap-8">
              {t.profile.propertyTypes.map((type, index) => (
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
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#617168]">{t.profile.regionsLabel}</p>
                <p className="mt-2 text-base font-semibold">
                  {t.profile.regionsList}
                </p>
              </div>
              <p className="text-sm text-[#68736c]">{t.profile.regionsNote}</p>
            </div>
          </div>
        </section>

        <section className="relative bg-[#153a30] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
          <div className="mx-auto grid max-w-[1312px] items-center gap-12 lg:grid-cols-[.92fr_1.08fr]">
          <div className="image-reveal relative min-h-[480px] overflow-visible lg:min-h-[680px]" data-reveal>
            <div className="absolute inset-x-10 inset-y-0 overflow-hidden rounded-t-[14rem]">
            <img
              alt={t.directPurchase.imageAlt}
              className="h-full w-full object-cover object-center grayscale-[15%]"
              decoding="async"
              loading="lazy"
              src="/huurbaken-building.jpg"
            />
            <div className="absolute inset-0 bg-[#b99950]/10 mix-blend-multiply" />
            </div>
            <div className="absolute right-0 bottom-12 max-w-[230px] bg-[#e9c86f] p-6 text-[#102f26] shadow-xl">
              <p className="font-serif text-3xl leading-none">{t.directPurchase.cardTitle}</p>
              <p className="mt-3 text-xs leading-5">{t.directPurchase.cardText}</p>
            </div>
          </div>
          <div className="flex items-center lg:pl-12">
            <div className="max-w-[570px]" data-reveal>
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#e9c86f]">{t.directPurchase.eyebrow}</p>
              <h2 className="mt-5 font-serif text-5xl leading-[.96] tracking-[-0.04em] sm:text-7xl">
                {t.directPurchase.titleLine1}
                <br /><span className="italic text-[#e9c86f]">{t.directPurchase.titleLine2}</span>
              </h2>
              <p className="mt-7 text-base leading-7 text-white/70">
                {t.directPurchase.paragraph1}
              </p>
              <p className="mt-5 text-base leading-7 text-white/70">
                {t.directPurchase.paragraph2}
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {t.directPurchase.highlights.map((item) => (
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

        <section id="ablauf" className="bg-[#e8e5dc] px-6 py-24 sm:px-10 lg:px-16 lg:py-36">
          <div className="mx-auto grid max-w-[1312px] gap-16 lg:grid-cols-[.78fr_1.22fr] lg:gap-24">
            <div className="lg:sticky lg:top-20 lg:self-start" data-reveal>
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#51655b]">{t.process.eyebrow}</p>
                <h2 className="mt-5 max-w-[530px] font-serif text-5xl leading-[.98] tracking-[-0.04em] sm:text-7xl">
                  {t.process.titleLine1}
                  <br /><span className="italic text-[#687b70]">{t.process.titleLine2}</span>
                </h2>
              <p className="mt-8 max-w-[470px] text-base leading-7 text-[#5e6c65]">
                {t.process.description}
              </p>
              <a
                className="group mt-9 inline-flex items-center gap-3 border-b border-[#102f26]/30 pb-2 text-sm font-bold"
                href="#kontakt"
              >
                {t.process.startCta} <ArrowIcon />
              </a>
            </div>

            <div className="relative before:absolute before:top-0 before:bottom-20 before:-left-3 before:w-px before:content-[''] before:bg-[linear-gradient(to_bottom,#153a30,#e9c86f_70%,transparent)] sm:before:-left-[1.3rem]" data-reveal>
              {t.process.steps.map((step, index) => (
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
                    {index < 2 ? t.process.phases.initial : index < 4 ? t.process.phases.review : t.process.phases.closing}
                  </p>
                  <h3 className="max-w-[520px] font-serif text-3xl leading-none tracking-[-0.02em]">{step.title}</h3>
                  <p className="mt-4 max-w-[560px] text-sm leading-6 text-[#657069]">{step.text}</p>
                </article>
              ))}
              <a
                className="group mt-8 inline-flex items-center gap-5 rounded-full bg-[#153a30] py-2.5 pr-3 pl-6 text-sm font-bold text-white transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] hover:shadow-[0_14px_35px_rgb(0_0_0/18%)]"
                href="#kontakt"
              >
                {t.process.cta}
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9c86f] text-[#102f26]"><ArrowIcon /></span>
              </a>
            </div>
          </div>
        </section>

        <section id="ueber-uns" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16 lg:py-36">
          <span className="absolute -right-10 top-0 font-serif text-[24rem] leading-none text-[#153a30]/[.035]">H</span>
          <div className="mx-auto grid max-w-[1312px] gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center" data-reveal>
            <div className="relative">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#51655b]">{t.about.eyebrow}</p>
              <h2 className="mt-5 font-serif text-5xl leading-[.95] tracking-[-0.04em] sm:text-7xl">
                {t.about.titleLine1}
                <br /><span className="italic text-[#6c7e70]">{t.about.titleLine2}</span>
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
                <p className="max-w-[190px] text-xs leading-5 text-[#68746d]">{t.about.teamNote}</p>
              </div>
            </div>
            <div className="relative border-l border-[#aeb7ab] pl-7 sm:pl-12">
              <span className="absolute -left-5 -top-8 bg-[#f4f1e9] px-2 font-serif text-7xl text-[#e0bd5f]">“</span>
              <p className="font-serif text-3xl leading-[1.2] tracking-[-0.02em] text-[#31483e] sm:text-4xl">
                {t.about.quote}
              </p>
              <p className="mt-5 text-base leading-7 text-[#68746d]">
                {t.about.description}
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {t.about.pillars.map((pillar) => (
                  <div className="border-l border-[#aeb7ab] pl-4" key={pillar.title}>
                    <p className="font-serif text-2xl">{pillar.title}</p>
                    <p className="mt-1 text-xs text-[#727e76]">{pillar.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="relative overflow-hidden bg-[#153a30] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
          <span className="absolute -left-8 bottom-[-7rem] font-serif text-[20rem] leading-none text-white/[.025]">?</span>
          <div className="mx-auto grid max-w-[1312px] gap-12 lg:grid-cols-[.64fr_1.36fr]" data-reveal>
            <div className="lg:sticky lg:top-20 lg:self-start">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#e9c86f]">{t.faq.eyebrow}</p>
              <h2 className="mt-5 font-serif text-5xl leading-[.95] tracking-[-0.04em] sm:text-7xl">
                {t.faq.titleLine1}
                <br /><span className="italic text-[#e9c86f]">{t.faq.titleLine2}</span>
              </h2>
            </div>
            <div className="border-t border-white/20 lg:mt-24">
              {t.faq.items.map((faq, index) => (
                <details
                  className="reveal-card group border-b border-white/20 py-7"
                  key={faq.question}
                  open={index === 0}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
                    <span className="flex items-center gap-5">
                      <span className="font-serif text-lg italic text-[#e9c86f]">0{index + 1}</span>
                      <span className="text-lg font-semibold">{faq.question}</span>
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 text-xl font-light transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-[720px] pt-4 pr-10 text-sm leading-7 text-white/65">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="kontakt" className="relative overflow-hidden bg-[#e9c86f] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
          <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full border border-[#102f26]/10" />
          <div className="absolute -right-24 -top-24 h-[22rem] w-[22rem] rounded-full border border-[#102f26]/10" />
          <div className="mx-auto grid max-w-[1312px] gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-24" data-reveal>
            <div>
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#51655b]">{t.contact.eyebrow}</p>
              <h2 className="mt-5 max-w-[500px] font-serif text-5xl leading-[.94] tracking-[-0.045em] sm:text-7xl">
                {t.contact.titleLine1}
                <br /><span className="italic">{t.contact.titleLine2}</span>
              </h2>
              <p className="mt-6 max-w-[430px] text-base leading-7 text-[#3f5149]">
                {t.contact.description}
              </p>
              <div className="mt-9 border-t border-[#102f26]/25 pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#506058]">{t.contact.callLabel}</p>
                <a className="mt-2 block font-serif text-3xl transition hover:opacity-65" href="tel:+493000000000">
                  +49 (0) 30 000 00 00
                </a>
                <p className="mt-2 text-xs text-[#5d675f]">{t.contact.callHours}</p>
              </div>
            </div>

            {sent ? (
              <div className="flex min-h-[390px] items-center justify-center border border-[#102f26]/20 bg-[#f4f1e9]/55 p-10 text-center">
                <div>
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#153a30] text-white"><CheckIcon /></span>
                  <h3 className="mt-5 font-serif text-3xl">{t.contact.sentTitle}</h3>
                  <p className="mt-2 text-sm text-[#52625b]">{t.contact.sentText}</p>
                </div>
              </div>
            ) : (
              <form className="grid gap-x-5 gap-y-6 sm:grid-cols-2" onSubmit={handleSubmit}>
                <label className="flex flex-col gap-[0.6rem] sm:col-span-2">
                  <span className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#31463e]">{t.contact.form.addressLabel}</span>
                  <input className="w-full rounded-none border-0 border-b border-[#102f26]/35 bg-transparent pt-[0.55rem] pb-[0.85rem] text-[0.9rem] text-[#102f26] placeholder:text-[#102f26]/48 outline-none transition-[border-color] duration-180 ease-in-out focus:border-[#102f26]" name="address" placeholder={t.contact.form.addressPlaceholder} required />
                </label>
                <label className="flex flex-col gap-[0.6rem]">
                  <span className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#31463e]">{t.contact.form.typeLabel}</span>
                  <select className="w-full rounded-none border-0 border-b border-[#102f26]/35 bg-transparent pt-[0.55rem] pb-[0.85rem] text-[0.9rem] text-[#102f26] outline-none transition-[border-color] duration-180 ease-in-out focus:border-[#102f26]" defaultValue="" name="propertyType" required>
                    <option disabled value="">{t.contact.form.typePlaceholder}</option>
                    {t.contact.form.typeOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-[0.6rem]">
                  <span className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#31463e]">{t.contact.form.unitsLabel}</span>
                  <input className="w-full rounded-none border-0 border-b border-[#102f26]/35 bg-transparent pt-[0.55rem] pb-[0.85rem] text-[0.9rem] text-[#102f26] placeholder:text-[#102f26]/48 outline-none transition-[border-color] duration-180 ease-in-out focus:border-[#102f26]" min="1" name="units" placeholder={t.contact.form.unitsPlaceholder} type="number" required />
                </label>
                <label className="flex flex-col gap-[0.6rem]">
                  <span className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#31463e]">{t.contact.form.areaLabel}</span>
                  <input className="w-full rounded-none border-0 border-b border-[#102f26]/35 bg-transparent pt-[0.55rem] pb-[0.85rem] text-[0.9rem] text-[#102f26] placeholder:text-[#102f26]/48 outline-none transition-[border-color] duration-180 ease-in-out focus:border-[#102f26]" name="livingArea" placeholder={t.contact.form.areaPlaceholder} />
                </label>
                <label className="flex flex-col gap-[0.6rem]">
                  <span className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#31463e]">{t.contact.form.rentLabel}</span>
                  <input className="w-full rounded-none border-0 border-b border-[#102f26]/35 bg-transparent pt-[0.55rem] pb-[0.85rem] text-[0.9rem] text-[#102f26] placeholder:text-[#102f26]/48 outline-none transition-[border-color] duration-180 ease-in-out focus:border-[#102f26]" name="netColdRent" placeholder={t.contact.form.rentPlaceholder} />
                </label>
                <label className="flex flex-col gap-[0.6rem]">
                  <span className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#31463e]">{t.contact.form.nameLabel}</span>
                  <input className="w-full rounded-none border-0 border-b border-[#102f26]/35 bg-transparent pt-[0.55rem] pb-[0.85rem] text-[0.9rem] text-[#102f26] placeholder:text-[#102f26]/48 outline-none transition-[border-color] duration-180 ease-in-out focus:border-[#102f26]" name="name" placeholder={t.contact.form.namePlaceholder} required />
                </label>
                <label className="flex flex-col gap-[0.6rem]">
                  <span className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#31463e]">{t.contact.form.contactLabel}</span>
                  <input className="w-full rounded-none border-0 border-b border-[#102f26]/35 bg-transparent pt-[0.55rem] pb-[0.85rem] text-[0.9rem] text-[#102f26] placeholder:text-[#102f26]/48 outline-none transition-[border-color] duration-180 ease-in-out focus:border-[#102f26]" name="contact" placeholder={t.contact.form.contactPlaceholder} required />
                </label>
                <div className="sm:col-span-2">
                  {submitError && (
                    <p className="mb-4 text-sm font-medium text-[#7f1d1d]" role="alert">
                      {submitError}
                    </p>
                  )}
                  <button
                    className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#153a30] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#0d2c24] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    disabled={submitting}
                    type="submit"
                  >
                    {submitting ? t.contact.form.submitting : t.contact.form.submit}
                    <ArrowIcon />
                  </button>
                  <p className="mt-4 text-xs text-[#576158]">
                    {t.contact.form.privacy}
                  </p>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="bg-[#102f26] px-6 py-10 text-white sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1312px] flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <a className="flex items-center gap-2 text-lg font-semibold" href="#">
            <span className="font-serif text-2xl">H</span>
            Huurbaken
          </a>
          <div className="flex flex-wrap gap-6 text-xs text-white/55">
            <a className="hover:text-white" href="#">{t.footer.address}</a>
            <a className="hover:text-white" href="#kontakt">{t.footer.contact}</a>
            <a className="hover:text-white" href="#">{t.footer.imprint}</a>
            <a className="hover:text-white" href="#">{t.footer.privacy}</a>
          </div>
          <p className="text-xs text-white/40">{t.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}
