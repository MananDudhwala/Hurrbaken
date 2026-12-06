import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { DirectPurchaseSection } from "./components/DirectPurchaseSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ProcessSection } from "./components/ProcessSection";
import { ProfileSection } from "./components/ProfileSection";
import { useLocale } from "./hooks/useLocale";
import { useScrollProgress } from "./hooks/useScrollProgress";
import { useScrollReveal } from "./hooks/useScrollReveal";

export default function App() {
  const { locale, setLocale, t } = useLocale();
  const scrollProgress = useScrollProgress();

  useScrollReveal();

  return (
    <div className="min-h-screen overflow-hidden bg-[#f4f1e9] text-[#102f26]">
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#e9c86f] transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <Header locale={locale} nav={t.nav} onLocaleChange={setLocale} />

      <main>
        <HeroSection hero={t.hero} />
        <ProfileSection profile={t.profile} />
        <DirectPurchaseSection directPurchase={t.directPurchase} />
        <ProcessSection process={t.process} />
        <AboutSection about={t.about} />
        <FaqSection faq={t.faq} />
        <ContactSection contact={t.contact} locale={locale} />
      </main>

      <Footer footer={t.footer} />
    </div>
  );
}
