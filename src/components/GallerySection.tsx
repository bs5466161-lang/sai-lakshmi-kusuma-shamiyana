import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";

export function GallerySection() {
  const { lang, t } = useLanguage();
  const [activeCat, setActiveCat] = useState<string>("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    activeCat === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCat);

  return (
    <section
      id="gallery"
      className="bg-[#FAF8F2] py-20 sm:py-28 border-t border-[#E9DFC9]/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A04B]">
            {t.gallery.eyebrow}
          </p>
          <h2 className="mt-3 font-serif-luxury text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#242424]">
            {t.gallery.title}
          </h2>
          <div className="mx-auto my-5 h-[1px] w-20 bg-[#C5A04B]" />
          <p className="text-sm sm:text-base leading-relaxed text-[#77736B]">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {t.gallery.categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeCat === cat
                  ? "bg-[#C5A04B] text-[#FFFFFF] shadow-sm"
                  : "border border-[#E9DFC9] bg-[#FFFFFF] text-[#77736B] hover:border-[#C5A04B] hover:text-[#242424]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Masonry Grid */}
        <motion.div
          layout
          className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightbox(item)}
                className="group relative break-inside-avoid cursor-pointer overflow-hidden border border-[#E9DFC9] bg-[#FFFFFF] p-2.5 shadow-[0_6px_24px_rgba(36,36,36,0.04)] transition-all duration-300 hover:border-[#C5A04B]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.titleEn}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#222019]/0 transition-colors duration-300 group-hover:bg-[#222019]/35 flex items-center justify-center">
                    <span className="opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF]/95 text-[#C5A04B] shadow-lg">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                </div>
                <div className="pt-3 pb-1 px-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A04B]">
                    {item.category}
                  </p>
                  <p className="font-serif-luxury text-base font-medium text-[#242424] mt-0.5">
                    {lang === "en" ? item.titleEn : item.titleTe}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#222019]/85 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#FFFFFF] p-3 border border-[#C5A04B]"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="absolute -top-4 -right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF] text-[#242424] border border-[#C5A04B] shadow-md hover:text-[#C5A04B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightbox.image}
                alt={lightbox.titleEn}
                className="max-h-[78vh] w-full object-contain bg-[#FAF8F2]"
              />
              <div className="pt-3 pb-1 px-2 flex items-center justify-between">
                <p className="font-serif-luxury text-lg font-semibold text-[#242424]">
                  {lang === "en" ? lightbox.titleEn : lightbox.titleTe}
                </p>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A04B]">
                  {lightbox.category}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
