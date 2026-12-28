import { type FormEvent, useState } from "react";
import { MapPin, Phone, MessageCircle, ExternalLink } from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "@/config/business";
import { useLanguage } from "@/context/LanguageContext";

export function ContactSection() {
  const { lang, t } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    location: "",
    equipment: "",
    details: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `*New Event Enquiry — ${BUSINESS_CONFIG.name.en}*`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.date ? `Event Date: ${form.date}` : "",
      form.location ? `Event Location: ${form.location}` : "",
      form.equipment ? `Equipment Required: ${form.equipment}` : "",
      form.details ? `Additional Details: ${form.details}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(getWhatsAppUrl(lines), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="bg-[#FAF8F2] py-20 sm:py-28 border-t border-[#E9DFC9]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A04B]">
            {t.contact.eyebrow}
          </p>
          <h2 className="mt-3 font-serif-luxury text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#242424]">
            {t.contact.title}
          </h2>
          <div className="mx-auto my-5 h-[1px] w-20 bg-[#C5A04B]" />
          <p className="text-sm sm:text-base leading-relaxed text-[#77736B]">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Address, 3 Phone Buttons, WhatsApp, Map */}
          <div className="lg:col-span-5 space-y-6">
            {/* Address Card */}
            <div className="border border-[#E9DFC9] bg-[#FFFFFF] p-6 sm:p-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-[#C5A04B] shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif-luxury text-lg font-semibold text-[#242424]">
                    {t.contact.addressTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#77736B]">
                    {lang === "en"
                      ? BUSINESS_CONFIG.address.en
                      : BUSINESS_CONFIG.address.te}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Phone Numbers */}
            <div className="border border-[#E9DFC9] bg-[#FFFFFF] p-6 sm:p-7">
              <h3 className="font-serif-luxury text-lg font-semibold text-[#242424] mb-4">
                {t.contact.phoneTitle}
              </h3>
              <div className="space-y-3">
                {BUSINESS_CONFIG.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={`tel:+91${phone.raw}`}
                    className="flex items-center justify-between border border-[#E9DFC9] bg-[#FAF8F2] px-4 py-3 text-sm font-medium text-[#242424] transition-all hover:border-[#C5A04B] hover:text-[#C5A04B]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-[#C5A04B]" />
                      <span>
                        {t.contact.callNow} — {phone.display}
                      </span>
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-[#FAF8F2]">
                <a
                  href={getWhatsAppUrl(
                    `Hello ${BUSINESS_CONFIG.name.en}, I would like to enquire about an upcoming event.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C5A04B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:bg-[#D4AF62]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
              </div>
            </div>

            {/* Configurable Google Maps Card */}
            <div className="border border-[#E9DFC9] bg-[#FFFFFF] p-4">
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
                  {t.contact.mapTitle}
                </span>
                <a
                  href={BUSINESS_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#C5A04B] hover:underline"
                >
                  <span>{t.contact.openMap}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="aspect-[16/9] w-full overflow-hidden border border-[#E9DFC9] bg-[#FAF8F2]">
                <iframe
                  title="Sai Lakshmi Kusuma Shamiyana's Location"
                  src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>

          {/* Right Column: WhatsApp Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="border border-[#E9DFC9] bg-[#FFFFFF] p-6 sm:p-10 shadow-[0_12px_40px_rgba(36,36,36,0.04)]"
            >
              <h3 className="font-serif-luxury text-2xl font-semibold text-[#242424]">
                {t.contact.form.title}
              </h3>
              <div className="my-4 h-[1px] w-16 bg-[#C5A04B]" />

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2">
                    {t.contact.form.name} *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t.contact.form.placeholderName}
                    className="w-full border border-[#E9DFC9] bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#242424] outline-none transition-colors focus:border-[#C5A04B] focus:bg-[#FFFFFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2">
                    {t.contact.form.phone} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={t.contact.form.placeholderPhone}
                    className="w-full border border-[#E9DFC9] bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#242424] outline-none transition-colors focus:border-[#C5A04B] focus:bg-[#FFFFFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2">
                    {t.contact.form.date}
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full border border-[#E9DFC9] bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#242424] outline-none transition-colors focus:border-[#C5A04B] focus:bg-[#FFFFFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2">
                    {t.contact.form.location}
                  </label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) =>
                      setForm({ ...form, location: e.target.value })
                    }
                    placeholder={t.contact.form.placeholderLocation}
                    className="w-full border border-[#E9DFC9] bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#242424] outline-none transition-colors focus:border-[#C5A04B] focus:bg-[#FFFFFF]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2">
                    {t.contact.form.equipment}
                  </label>
                  <input
                    type="text"
                    value={form.equipment}
                    onChange={(e) =>
                      setForm({ ...form, equipment: e.target.value })
                    }
                    placeholder={t.contact.form.placeholderEquipment}
                    className="w-full border border-[#E9DFC9] bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#242424] outline-none transition-colors focus:border-[#C5A04B] focus:bg-[#FFFFFF]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2">
                    {t.contact.form.details}
                  </label>
                  <textarea
                    rows={4}
                    value={form.details}
                    onChange={(e) =>
                      setForm({ ...form, details: e.target.value })
                    }
                    placeholder={t.contact.form.placeholderDetails}
                    className="w-full border border-[#E9DFC9] bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#242424] outline-none transition-colors focus:border-[#C5A04B] focus:bg-[#FFFFFF]"
                  />
                </div>
              </div>

              <div className="mt-7">
                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#C5A04B] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] shadow-[0_8px_24px_rgba(197,160,75,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D4AF62] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.contact.form.submit}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
