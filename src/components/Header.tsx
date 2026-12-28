import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "@/config/business";

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#collections", label: t.nav.collections },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#services", label: t.nav.services },
    { href: "#contact", label: t.nav.contact },
  ];

  const whatsappHref = getWhatsAppUrl(
    `Hello ${BUSINESS_CONFIG.name.en}, I would like to enquire about event equipment and shamiyana rentals.`
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-t-2 border-t-[#C5A04B] transition-all duration-300 ${
        scrolled
          ? "bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E9DFC9] shadow-[0_6px_28px_rgba(36,36,36,0.06)] py-3.5"
          : "bg-[#FFFFFF]/88 backdrop-blur-md border-b border-[#E9DFC9]/50 py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo compact={scrolled} />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-9" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-[15px] font-medium tracking-wide text-[#242424] transition-colors hover:text-[#C5A04B] after:absolute after:-bottom-1.5 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C5A04B] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Language Switcher */}
          <div
            className="inline-flex items-center rounded-full border border-[#E9DFC9] bg-[#FAF8F2] p-0.5 text-xs font-medium"
            role="group"
            aria-label="Language Switcher"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-3 py-1 transition-all cursor-pointer ${
                lang === "en"
                  ? "bg-[#C5A04B] text-[#FFFFFF] shadow-sm"
                  : "text-[#77736B] hover:text-[#242424]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("te")}
              className={`rounded-full px-3 py-1 font-telugu transition-all cursor-pointer ${
                lang === "te"
                  ? "bg-[#C5A04B] text-[#FFFFFF] shadow-sm"
                  : "text-[#77736B] hover:text-[#242424]"
              }`}
            >
              తెలుగు
            </button>
          </div>

          {/* Golden Outlined WhatsApp Button */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#C5A04B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#C5A04B] transition-all duration-300 hover:bg-[#C5A04B] hover:text-[#FFFFFF]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{t.nav.whatsapp}</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "te" : "en")}
            className="rounded-full border border-[#E9DFC9] bg-[#FAF8F2] px-2.5 py-1 text-xs font-medium text-[#242424]"
          >
            {lang === "en" ? "తెలుగు" : "EN"}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E9DFC9] text-[#242424]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-[#E9DFC9] bg-[#FFFFFF]"
          >
            <div className="flex flex-col space-y-1 px-6 py-5">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-base font-medium text-[#242424] border-b border-[#FAF8F2] hover:text-[#C5A04B]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-[#C5A04B] bg-[#C5A04B] px-5 py-3 text-sm font-semibold text-[#FFFFFF]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.nav.whatsapp}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
