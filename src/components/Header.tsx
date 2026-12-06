import { Locale, TranslationContent } from "../i18n/translations";
import { ArrowIcon, LogoIcon } from "./Icons";

interface HeaderProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  nav: TranslationContent["nav"];
}

export function Header({ locale, onLocaleChange, nav }: HeaderProps) {
  return (
    <header className="animate-[hero-fade_700ms_100ms_both_cubic-bezier(0.22,1,0.36,1)] absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-5 sm:px-10 sm:py-6 lg:px-16">
        <a className="flex shrink-0 items-center gap-2 text-white sm:gap-2.5" href="#">
          <LogoIcon className="h-6 w-6 sm:h-8 sm:w-8" />
          <span className="text-base font-semibold tracking-[-0.03em] sm:text-[19px]">Huurbaken</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-[13px] text-white/80 lg:flex">
          <a className="transition-colors hover:text-white" href="#ankaufsprofil">{nav.profile}</a>
          <a className="transition-colors hover:text-white" href="#ablauf">{nav.process}</a>
          <a className="transition-colors hover:text-white" href="#ueber-uns">{nav.about}</a>
          <a className="transition-colors hover:text-white" href="#faq">{nav.faq}</a>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div
            aria-label={nav.languageLabel}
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
                onClick={() => onLocaleChange(option)}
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
            {nav.cta}
            <ArrowIcon />
          </a>
        </div>
      </div>
    </header>
  );
}
