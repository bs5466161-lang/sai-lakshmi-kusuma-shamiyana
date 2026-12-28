export const BUSINESS_CONFIG = {
  name: {
    en: "Sai Lakshmi Kusuma Shamiyana's",
    te: "సాయి లక్ష్మి కుసుమ షామియానాస్",
    line1: "SAI LAKSHMI",
    line2: "KUSUMA SHAMIYANA'S",
  },
  // Editable proprietor name from a single configuration file
  proprietor: {
    en: "Sri. G. Srinivas Kumar",
    te: "శ్రీ జి. శ్రీనివాస్ కుమార్",
    image: "/images/proprietor.jpg",
  },
  tagline: {
    en: "Elegant Celebrations. Beautiful Memories.",
    te: "అందమైన వేడుకలకు అద్భుతమైన అలంకరణ.",
  },
  category: {
    en: "Shamiyana | Event Rentals | Lighting | Decoration | Furniture",
    te: "షామియానా | ఈవెంట్ రెంటల్స్ | లైటింగ్ | అలంకరణ | ఫర్నిచర్",
  },
  address: {
    en: "Rajula Ramalayam Street, Poolapalli, Palakollu, Andhra Pradesh, India.",
    shortEn: "Poolapalli, Palakollu, Andhra Pradesh",
    te: "రాజుల రామాలయం వీధి, పూలపల్లి – పాలకొల్లు, ఆంధ్రప్రదేశ్.",
    shortTe: "పూలపల్లి, పాలకొల్లు",
  },
  phones: [
    { display: "92474 61483", raw: "9247461483" },
    { display: "93916 89324", raw: "9391689324" },
    { display: "94919 73364", raw: "9491973364" },
  ],
  whatsappNumber: "919247461483",
  // Configurable Google Maps link — owner can replace with exact Google Maps embed/place URL
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Poolapalli+Palakollu+Andhra+Pradesh",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Poolapalli,Palakollu,Andhra+Pradesh,India&output=embed",
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
