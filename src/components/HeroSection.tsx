import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import EdgeBlurMarqueeHero from "@/components/ui/edge-blur-marquee-hero";
import { HERO_MARQUEE_ROWS } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative h-screen min-h-[680px] w-full pt-16 bg-[#FFFFFF] overflow-hidden"
    >
      <EdgeBlurMarqueeHero
        rowImages={HERO_MARQUEE_ROWS}
        rows={3}
        speed={30}
        draggable={true}
        hoverPause={false}
        cardWidth={340}
        cardHeight={250}
        phoneCardWidth={165}
        phoneCardHeight={125}
        cardGap={24}
        rowGap={24}
        radius={14}
        sharp={50}
        curve={85}
        depth={65}
        blur={16}
        stretch={120}
        smear={45}
        rainbow={40}
        wobble={16}
        backdrop={true}
        backdropShape="rect"
        backdropWidth={62}
        backdropHeight={68}
        backdropSoftness={24}
        backdropOpacity={94}
        backdropBlur={12}
        background="#FFFFFF"
        backdropColor="#FFFFFF"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="flex flex-col items-center text-center px-2 sm:px-6"
        >
          {/* Small golden decorative line */}
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#C5A04B]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A04B]" />
            <span className="h-[1px] w-10 bg-[#C5A04B]" />
          </div>

          <h1 className="font-serif-luxury text-3xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.12] tracking-tight text-[#242424] text-balance max-w-3xl">
            {t.hero.heading}
          </h1>

          <p className="mt-5 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#77736B] text-pretty">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#collections"
              className="inline-flex items-center justify-center rounded-full bg-[#C5A04B] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] shadow-[0_8px_24px_rgba(197,160,75,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D4AF62]"
            >
              {t.hero.exploreBtn}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-[#C5A04B] bg-[#FFFFFF]/90 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#C5A04B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FAF8F2]"
            >
              {t.hero.contactBtn}
            </a>
          </div>
        </motion.div>
      </EdgeBlurMarqueeHero>

      {/* Elegant Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#77736B] hover:text-[#C5A04B] transition-colors"
      >
        <span>{t.hero.scrollHint}</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#C5A04B]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
