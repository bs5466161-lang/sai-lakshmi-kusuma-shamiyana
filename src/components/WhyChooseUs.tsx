import { motion } from "framer-motion";
import { Layers, CalendarCheck, Sparkles, PhoneCall } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ICONS = [Layers, CalendarCheck, Sparkles, PhoneCall];

export function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#FFFFFF] py-20 sm:py-24 border-t border-[#E9DFC9]/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A04B]">
            {t.whyUs.eyebrow}
          </p>
          <h2 className="mt-3 font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#242424]">
            {t.whyUs.title}
          </h2>
          <div className="mx-auto my-5 h-[1px] w-20 bg-[#C5A04B]" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.whyUs.items.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="border border-[#E9DFC9] bg-[#FFFFFF] p-7 text-center transition-all duration-300 hover:border-[#C5A04B] hover:shadow-[0_10px_30px_rgba(197,160,75,0.08)]"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#E9D9B2] bg-[#FAF8F2] text-[#C5A04B]">
                  <Icon className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h3 className="mt-5 font-serif-luxury text-lg font-semibold text-[#242424]">
                  {item.title}
                </h3>
                <div className="mx-auto my-3 h-[1px] w-10 bg-[#E9D9B2]" />
                <p className="text-sm leading-relaxed text-[#77736B]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
