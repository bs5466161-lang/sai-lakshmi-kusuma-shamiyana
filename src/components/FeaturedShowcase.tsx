import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const SHOWCASE_IMAGES = [
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
];

export function FeaturedShowcase() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#FAF8F2] py-20 sm:py-28 border-y border-[#E9DFC9]/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A04B]">
            {t.featured.eyebrow}
          </p>
          <h2 className="mt-3 font-serif-luxury text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#242424]">
            {t.featured.title}
          </h2>
          <div className="mx-auto my-5 h-[1px] w-20 bg-[#C5A04B]" />
          <p className="text-sm sm:text-base leading-relaxed text-[#77736B]">
            {t.featured.subtitle}
          </p>
        </div>

        {/* Asymmetric Editorial Layout */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 1 Large Featured Shamiyana Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 group border border-[#E9DFC9] bg-[#FFFFFF] p-3 shadow-[0_8px_28px_rgba(36,36,36,0.04)] transition-all duration-300 hover:shadow-[0_16px_40px_rgba(197,160,75,0.14)]"
          >
            <div className="aspect-[16/11] lg:aspect-auto lg:h-[440px] w-full overflow-hidden">
              <img
                src={SHOWCASE_IMAGES[0]}
                alt={t.featured.items[0].title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="pt-4 pb-2 px-1 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A04B]">
                  {t.featured.items[0].tag}
                </p>
                <h3 className="font-serif-luxury text-xl font-semibold text-[#242424] mt-0.5">
                  {t.featured.items[0].title}
                </h3>
              </div>
              <span className="h-[1px] w-10 bg-[#E9D9B2] transition-all duration-300 group-hover:w-20 group-hover:bg-[#C5A04B]" />
            </div>
          </motion.div>

          {/* Right Column: 2 Smaller Lighting + 1 Fan + 1 Furniture */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group border border-[#E9DFC9] bg-[#FFFFFF] p-2.5 shadow-[0_8px_24px_rgba(36,36,36,0.04)] transition-all duration-300 hover:shadow-[0_14px_32px_rgba(197,160,75,0.14)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={SHOWCASE_IMAGES[idx]}
                    alt={t.featured.items[idx].title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="pt-3 pb-1 px-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A04B]">
                    {t.featured.items[idx].tag}
                  </p>
                  <h3 className="font-serif-luxury text-base font-semibold text-[#242424] mt-0.5">
                    {t.featured.items[idx].title}
                  </h3>
                  <div className="mt-2 h-[1px] w-8 bg-[#E9D9B2] transition-all duration-300 group-hover:w-16 group-hover:bg-[#C5A04B]" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
