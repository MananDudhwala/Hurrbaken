import { TranslationContent } from "../i18n/translations";

export function Footer({ footer }: { footer: TranslationContent["footer"] }) {
  return (
    <footer className="bg-[#102f26] px-6 py-10 text-white sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-[1312px] flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <a className="flex items-center gap-2 text-lg font-semibold" href="#">
          <span className="font-serif text-2xl">H</span>
          Huurbaken
        </a>
        <div className="flex flex-wrap gap-6 text-xs text-white/55">
          <a className="hover:text-white" href="#">{footer.address}</a>
          <a className="hover:text-white" href="#kontakt">{footer.contact}</a>
          <a className="hover:text-white" href="#">{footer.imprint}</a>
          <a className="hover:text-white" href="#">{footer.privacy}</a>
        </div>
        <p className="text-xs text-white/40">{footer.copyright}</p>
      </div>
    </footer>
  );
}
