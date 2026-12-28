import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "@/config/business";
import { useLanguage } from "@/context/LanguageContext";

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="bg-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A04B]">
            {t.services.eyebrow}
          </p>
          <h2 className="mt-3 font-serif-luxury text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#242424]">
            {t.services.title}
          </h2>
          <div className="mx-auto my-5 h-[1px] w-20 bg-[#C5A04B]" />
          <p className="text-sm sm:text-base leading-relaxed text-[#77736B]">
            {t.services.subtitle}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {t.services.list.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group flex flex-col border border-[#E9DFC9] bg-[#FFFFFF] shadow-[0_6px_24px_rgba(36,36,36,0.03)] transition-all duration-300 hover:border-[#C5A04B] hover:shadow-[0_14px_36px_rgba(197,160,75,0.12)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#FAF8F2]">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif-luxury text-xl font-semibold text-[#242424]">
                  {service.title}
                </h3>
                <div className="my-3 h-[1px] w-12 bg-[#E9D9B2] transition-all duration-300 group-hover:w-20 group-hover:bg-[#C5A04B]" />
                <p className="flex-1 text-sm leading-relaxed text-[#77736B]">
                  {service.desc}
                </p>
                <div className="mt-6">
                  <a
                    href={getWhatsAppUrl(
                      `Hello ${BUSINESS_CONFIG.name.en}, I would like to enquire about ${service.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#C5A04B] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#C5A04B] transition-all duration-300 hover:bg-[#C5A04B] hover:text-[#FFFFFF]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{t.services.enquireBtn}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
