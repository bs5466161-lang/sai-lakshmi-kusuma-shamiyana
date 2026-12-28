import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Maximize2, MessageCircle, Search, X } from "lucide-react";
import {
  CATALOGUE_CATEGORIES,
  CATALOGUE_PRODUCTS,
  type CatalogueCategoryId,
  type CatalogueProduct,
} from "@/data/catalogue";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "@/config/business";
import { useLanguage } from "@/context/LanguageContext";

function buildProductWhatsAppUrl(productName: string) {
  const message = `Hello ${BUSINESS_CONFIG.name.en},\n\nI am interested in hiring ${productName}.\n\nPlease share the rental price, availability and details.\n\nThank you.`;
  return getWhatsAppUrl(message);
}

export function CollectionsSection() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] =
    useState<CatalogueCategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] =
    useState<CatalogueProduct | null>(null);
  const [lightboxProduct, setLightboxProduct] =
    useState<CatalogueProduct | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOGUE_PRODUCTS.filter((p) => {
      const matchesCat =
        activeCategory === "all" || p.categoryId === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.nameEn.toLowerCase().includes(q) ||
        p.nameTe.toLowerCase().includes(q) ||
        p.categoryEn.toLowerCase().includes(q) ||
        p.categoryTe.toLowerCase().includes(q) ||
        p.descriptionEn.toLowerCase().includes(q) ||
        p.descriptionTe.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="collections" className="bg-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A04B]">
            {t.collections.eyebrow}
          </p>
          <h2 className="mt-3 font-serif-luxury text-3xl sm:text-4xl lg:text-[46px] font-semibold text-[#242424]">
            {lang === "en" ? "Our Collections" : "మా సామగ్రి కలెక్షన్"}
          </h2>
          <p className="mt-1 font-telugu text-sm text-[#C5A04B]">
            {lang === "en" ? "మా సామగ్రి కలెక్షన్" : "Our Collections"}
          </p>
          <div className="mx-auto my-5 h-[1px] w-20 bg-[#C5A04B]" />
          <p className="text-sm sm:text-base leading-relaxed text-[#77736B]">
            {t.collections.subtitle}
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="mt-10 space-y-6">
          {/* Search Input */}
          <div className="mx-auto max-w-md relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C5A04B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === "en"
                  ? "Search shamiyana, fans, lights, tables, catering..."
                  : "షామియానా, ఫ్యాన్లు, లైట్లు, టేబుల్స్ వెతకండి..."
              }
              className="w-full rounded-full border border-[#E9DFC9] bg-[#FAF8F2] py-3 pl-11 pr-10 text-sm text-[#242424] outline-none transition-colors focus:border-[#C5A04B] focus:bg-[#FFFFFF]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#77736B] hover:text-[#242424] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATALOGUE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#C5A04B] text-[#FFFFFF] shadow-sm"
                      : "border border-[#E9DFC9] bg-[#FAF8F2] text-[#77736B] hover:border-[#C5A04B] hover:text-[#242424]"
                  }`}
                >
                  {lang === "en" ? cat.nameEn : cat.nameTe}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Count */}
        <div className="mt-8 flex items-center justify-between border-b border-[#E9DFC9]/70 pb-3 text-xs text-[#77736B]">
          <span>
            {lang === "en"
              ? `Showing ${filteredProducts.length} items`
              : `${filteredProducts.length} సామగ్రి చూపబడుతున్నాయి`}
          </span>
          {activeCategory !== "all" && (
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className="text-[#C5A04B] font-medium hover:underline cursor-pointer"
            >
              {lang === "en" ? "View All Categories" : "అన్ని విభాగాలు చూడండి"}
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#77736B]">
            {lang === "en"
              ? "No products matched your search. Try another keyword."
              : "మీరు వెతికిన సామగ్రి కనుగొనబడలేదు."}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, idx) => {
              const title = lang === "en" ? product.nameEn : product.nameTe;
              const altTitle = lang === "en" ? product.nameTe : product.nameEn;
              const catLabel =
                lang === "en" ? product.categoryEn : product.categoryTe;
              const desc =
                lang === "en" ? product.descriptionEn : product.descriptionTe;
              const waUrl = buildProductWhatsAppUrl(product.nameEn);

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: (idx % 8) * 0.03 }}
                  className="group flex flex-col overflow-hidden border border-[#E9DFC9] bg-[#FFFFFF] shadow-[0_6px_24px_rgba(36,36,36,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A04B] hover:shadow-[0_14px_36px_rgba(197,160,75,0.12)]"
                >
                  {/* Product Image with Lightbox Trigger */}
                  <div
                    onClick={() => setLightboxProduct(product)}
                    className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#FAF8F2]"
                  >
                    <img
                      src={product.image}
                      alt={product.nameEn}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 bg-[#FFFFFF]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#C5A04B] border border-[#E9DFC9]">
                      {catLabel}
                    </span>
                    <span className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#C5A04B] shadow-sm">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif-luxury text-lg font-semibold text-[#242424] leading-snug">
                      {title}
                    </h3>
                    <p className="mt-0.5 font-telugu text-xs font-medium text-[#C5A04B]">
                      {altTitle}
                    </p>

                    <div className="my-3 h-[1px] w-10 bg-[#E9D9B2] transition-all duration-300 group-hover:w-16 group-hover:bg-[#C5A04B]" />

                    <p className="flex-1 text-xs sm:text-sm leading-relaxed text-[#77736B]">
                      {desc}
                    </p>

                    {/* Action Buttons */}
                    <div className="mt-5 flex items-center gap-2 pt-3 border-t border-[#FAF8F2]">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#E9DFC9] bg-[#FAF8F2] px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#242424] transition-colors hover:border-[#C5A04B] hover:text-[#C5A04B] cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{t.collections.viewDetails}</span>
                      </button>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#C5A04B] bg-[#C5A04B] px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#D4AF62]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{t.services.enquireBtn}</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Product Detail Popup Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#222019]/75 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden border border-[#C5A04B]/70 bg-[#FFFFFF] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label={t.collections.close}
                className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#242424] border border-[#E9DFC9] hover:border-[#C5A04B] hover:text-[#C5A04B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden bg-[#FAF8F2]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.nameEn}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A04B]">
                  {lang === "en"
                    ? selectedProduct.categoryEn
                    : selectedProduct.categoryTe}
                </span>
                <h3 className="mt-1 font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#242424]">
                  {lang === "en"
                    ? selectedProduct.nameEn
                    : selectedProduct.nameTe}
                </h3>
                <p className="mt-1 font-telugu text-sm text-[#77736B]">
                  {lang === "en"
                    ? selectedProduct.nameTe
                    : selectedProduct.nameEn}
                </p>

                <div className="my-4 h-[1px] w-16 bg-[#C5A04B]" />

                <p className="text-sm leading-relaxed text-[#77736B]">
                  {lang === "en"
                    ? selectedProduct.descriptionEn
                    : selectedProduct.descriptionTe}
                </p>

                <div className="mt-8 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="rounded-full border border-[#E9DFC9] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#77736B] hover:text-[#242424] cursor-pointer"
                  >
                    {t.collections.close}
                  </button>
                  <a
                    href={buildProductWhatsAppUrl(selectedProduct.nameEn)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C5A04B] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#D4AF62]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{t.collections.enquireWhatsapp}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Lightbox */}
      <AnimatePresence>
        {lightboxProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#222019]/85 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#FFFFFF] p-3 border border-[#C5A04B]"
            >
              <button
                type="button"
                onClick={() => setLightboxProduct(null)}
                aria-label="Close lightbox"
                className="absolute -top-4 -right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF] text-[#242424] border border-[#C5A04B] shadow-md hover:text-[#C5A04B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxProduct.image}
                alt={lightboxProduct.nameEn}
                className="max-h-[75vh] w-full object-contain bg-[#FAF8F2]"
              />
              <div className="pt-3 pb-1 px-2 flex items-center justify-between">
                <div>
                  <p className="font-serif-luxury text-lg font-semibold text-[#242424]">
                    {lang === "en"
                      ? lightboxProduct.nameEn
                      : lightboxProduct.nameTe}
                  </p>
                  <p className="text-xs text-[#C5A04B]">
                    {lang === "en"
                      ? lightboxProduct.categoryEn
                      : lightboxProduct.categoryTe}
                  </p>
                </div>
                <a
                  href={buildProductWhatsAppUrl(lightboxProduct.nameEn)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C5A04B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#D4AF62]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{t.services.enquireBtn}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
