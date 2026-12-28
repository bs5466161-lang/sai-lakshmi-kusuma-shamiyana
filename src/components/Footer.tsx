import { MessageCircle, Phone, MapPin } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "@/config/business";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { lang, t } = useLanguage();

  const whatsappHref = getWhatsAppUrl(
    `Hello ${BUSINESS_CONFIG.name.en}, I would like to enquire about your event rentals.`
  );

  return (
    <footer className="bg-[#222019] text-[#E9DFC9] border-t border-[#C5A04B]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Proprietor */}
          <div className="space-y-5">
            <BrandLogo variant="light" />
            <p className="font-telugu text-sm text-[#D4AF62]">
              {BUSINESS_CONFIG.name.te}
            </p>
            <p className="text-sm leading-relaxed text-[#E9DFC9]/80">
              {lang === "en" ? BUSINESS_CONFIG.tagline.en : BUSINESS_CONFIG.tagline.te}
            </p>
            <div className="pt-2 border-t border-[#C5A04B]/20 text-xs text-[#E9DFC9]/75 space-y-1">
              <p>
                <span className="text-[#D4AF62]">{t.intro.proprietorLabel}:</span>{" "}
                {lang === "en" ? BUSINESS_CONFIG.proprietor.en : BUSINESS_CONFIG.proprietor.te}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif-luxury text-lg font-semibold text-[#FFFFFF] mb-5">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#home" className="hover:text-[#D4AF62] transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D4AF62] transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#D4AF62] transition-colors">
                  {t.nav.collections}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#D4AF62] transition-colors">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D4AF62] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D4AF62] transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-serif-luxury text-lg font-semibold text-[#FFFFFF] mb-5">
              {t.footer.categories}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#collections"
                    className="hover:text-[#D4AF62] transition-colors"
                  >
                    {lang === "en" ? cat.titleEn : cat.titleTe}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="space-y-4">
            <h3 className="font-serif-luxury text-lg font-semibold text-[#FFFFFF] mb-5">
              {t.footer.contactUs}
            </h3>
            <div className="flex items-start gap-3 text-sm text-[#E9DFC9]/85">
              <MapPin className="h-4 w-4 text-[#D4AF62] shrink-0 mt-1" />
              <span>
                {lang === "en" ? BUSINESS_CONFIG.address.en : BUSINESS_CONFIG.address.te}
              </span>
            </div>

            <div className="space-y-2 pt-1">
              {BUSINESS_CONFIG.phones.map((phone) => (
                <a
                  key={phone.raw}
                  href={`tel:+91${phone.raw}`}
                  className="flex items-center gap-3 text-sm text-[#E9DFC9]/90 hover:text-[#D4AF62] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4AF62]" />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF62] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF62] transition-all hover:bg-[#D4AF62] hover:text-[#222019]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.contact.whatsappBtn}</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#C5A04B]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9DFC9]/65">
          <p>
            © {new Date().getFullYear()} {BUSINESS_CONFIG.name.en}. {t.footer.rights}
          </p>
          <p className="font-serif-luxury italic text-sm text-[#D4AF62]">
            {t.footer.designedFor}
          </p>
        </div>
      </div>
    </footer>
  );
}
