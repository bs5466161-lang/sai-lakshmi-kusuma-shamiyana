import { motion } from "framer-motion";
import { MapPin, Sparkles, User } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { useLanguage } from "@/context/LanguageContext";

export function IntroSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="about" className="bg-[#FAF8F2] py-20 sm:py-28 border-t border-[#E9DFC9]/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Large Wedding/Event Photography + Proprietor Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden border border-[#E9DFC9] bg-[#FFFFFF] p-3 shadow-[0_16px_48px_rgba(36,36,36,0.06)]">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80"
                  alt="Sai Lakshmi Kusuma Shamiyana's Wedding Setup"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Proprietor Large Framed Portrait */}
            <div className="mt-6 sm:mt-0 sm:absolute sm:-bottom-10 sm:-right-8 flex flex-col sm:flex-row items-center sm:items-end gap-4 border border-[#C5A04B] bg-[#FFFFFF] p-4 shadow-[0_16px_44px_rgba(36,36,36,0.14)] max-w-sm">
              <img
                src={BUSINESS_CONFIG.proprietor.image}
                alt={BUSINESS_CONFIG.proprietor.en}
                className="h-36 w-32 sm:h-40 sm:w-36 shrink-0 object-cover object-top border border-[#E9DFC9]"
              />
              <div className="text-center sm:text-left pb-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A04B]">
                  {t.intro.proprietorLabel}
                </p>
                <p className="font-serif-luxury text-xl font-semibold text-[#242424] mt-1">
                  {lang === "en"
                    ? BUSINESS_CONFIG.proprietor.en
                    : BUSINESS_CONFIG.proprietor.te}
                </p>
                <p className="text-xs text-[#77736B] mt-1">
                  {lang === "en"
                    ? BUSINESS_CONFIG.address.shortEn
                    : BUSINESS_CONFIG.address.shortTe}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Business Introduction */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 lg:pl-4"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A04B]">
              {t.intro.eyebrow}
            </p>
            <h2 className="mt-3 font-serif-luxury text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-tight text-[#242424]">
              {t.intro.title}
            </h2>

            <div className="my-6 h-[1px] w-20 bg-[#C5A04B]" />

            <p className="text-base leading-relaxed text-[#242424]/90">
              {t.intro.body}
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#77736B]">
              {t.intro.proprietorNote}
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#77736B]">
              {lang === "en"
                ? "From grand wedding shamiyanas and floral mandapam stages to high-velocity cooling, warm architectural lighting, banquet furniture, sound systems, and hygienic stainless steel catering vessels, every item is inspected, cleaned, and delivered on schedule."
                : "గ్రాండ్ వివాహ షామియానాలు మరియు పూల మండపాల నుండి హై-స్పీడ్ కూలింగ్, గోల్డెన్ లైటింగ్, డైనింగ్ ఫర్నిచర్, సౌండ్ సిస్టమ్స్ మరియు శుభ్రమైన స్టీల్ కేటరింగ్ పాత్రల వరకు ప్రతి సామగ్రిని జాగ్రత్తగా తనిఖీ చేసి సమయానికి అందిస్తాము."}
            </p>

            {/* Key Details */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 border-y border-[#E9DFC9] py-6">
              <div className="flex items-start gap-3">
                <User className="h-4 w-4 text-[#C5A04B] shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#77736B]">
                    {t.intro.proprietorLabel}
                  </p>
                  <p className="text-sm font-medium text-[#242424] mt-0.5">
                    {lang === "en"
                      ? BUSINESS_CONFIG.proprietor.en
                      : BUSINESS_CONFIG.proprietor.te}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#C5A04B] shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#77736B]">
                    {t.intro.locationLabel}
                  </p>
                  <p className="text-sm font-medium text-[#242424] mt-0.5">
                    {lang === "en"
                      ? BUSINESS_CONFIG.address.shortEn
                      : BUSINESS_CONFIG.address.shortTe}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sparkles className="h-4 w-4 text-[#C5A04B] shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#77736B]">
                    {t.intro.categoryLabel}
                  </p>
                  <p className="text-sm font-medium text-[#242424] mt-0.5">
                    {lang === "en"
                      ? "Event equipment & decoration"
                      : "ఈవెంట్ పరికరాలు & అలంకరణ"}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#collections"
                className="inline-flex items-center justify-center rounded-full border border-[#C5A04B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A04B] transition-all duration-300 hover:bg-[#C5A04B] hover:text-[#FFFFFF]"
              >
                {t.intro.cta}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
