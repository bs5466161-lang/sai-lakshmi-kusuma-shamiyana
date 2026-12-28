export interface ProductCategory {
  id: string;
  number: string;
  titleEn: string;
  titleTe: string;
  descriptionEn: string;
  descriptionTe: string;
  image: string;
  itemsEn: string[];
  itemsTe: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "shamiyana-tents",
    number: "01",
    titleEn: "Shamiyana & Tents",
    titleTe: "షామియానా & టెంట్లు",
    descriptionEn:
      "Grand wedding shamiyanas, decorative canopies, and protective event shelters crafted for auspicious gatherings.",
    descriptionTe:
      "శుభకార్యాలకు తగిన వివాహ షామియానాలు, అలంకరణ పందిళ్లు మరియు ఈవెంట్ షెల్టర్లు.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    itemsEn: [
      "Wedding shamiyana",
      "Decorative tents",
      "Canopies",
      "Event shelters",
    ],
    itemsTe: [
      "వివాహ షామియానా",
      "అలంకరణ టెంట్లు",
      "కానోపీలు",
      "ఈవెంట్ షెల్టర్లు",
    ],
  },
  {
    id: "fans-cooling",
    number: "02",
    titleEn: "Fans & Cooling",
    titleTe: "ఫ్యాన్లు & కూలింగ్",
    descriptionEn:
      "Reliable air circulation solutions including high-velocity pedestal fans and table fans for guest comfort.",
    descriptionTe:
      "అతిథుల సౌకర్యం కోసం హై-స్పీడ్ పెడెస్టల్ ఫ్యాన్లు, టేబుల్ ఫ్యాన్లు మరియు కూలింగ్ పరికరాలు.",
    image:
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=1200&q=80",
    itemsEn: ["Pedestal fans", "Table fans", "Cooling equipment"],
    itemsTe: ["పెడెస్టల్ ఫ్యాన్లు", "టేబుల్ ఫ్యాన్లు", "కూలింగ్ పరికరాలు"],
  },
  {
    id: "professional-lighting",
    number: "03",
    titleEn: "Professional Lighting",
    titleTe: "ప్రొఫెషనల్ లైటింగ్",
    descriptionEn:
      "Warm golden ambiance, vibrant RGB stage lighting, floodlights, and decorative illumination stands.",
    descriptionTe:
      "గోల్డెన్ లైటింగ్, RGB స్టేజ్ లైట్లు, ఫ్లడ్‌లైట్లు మరియు అలంకరణ లైటింగ్ స్టాండ్‌లు.",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
    itemsEn: [
      "LED stage lights",
      "RGB lighting",
      "Floodlights",
      "Decorative lights",
      "Lighting stands",
    ],
    itemsTe: [
      "LED స్టేజ్ లైట్లు",
      "RGB లైటింగ్",
      "ఫ్లడ్‌లైట్లు",
      "అలంకరణ లైట్లు",
      "లైటింగ్ స్టాండ్‌లు",
    ],
  },
  {
    id: "furniture-tables",
    number: "04",
    titleEn: "Furniture & Tables",
    titleTe: "ఫర్నిచర్ & టేబుల్స్",
    descriptionEn:
      "Sturdy steel and iron tables, dining arrangements, guest chairs, and crisp draped table covers.",
    descriptionTe:
      "స్టీల్ టేబుల్స్, ఐరన్ టేబుల్స్, డైనింగ్ టేబుల్స్, కుర్చీలు మరియు టేబుల్ కవర్లు.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
    itemsEn: [
      "Steel tables",
      "Iron tables",
      "Dining tables",
      "Chairs",
      "Table covers",
    ],
    itemsTe: [
      "స్టీల్ టేబుల్స్",
      "ఐరన్ టేబుల్స్",
      "డైనింగ్ టేబుల్స్",
      "కుర్చీలు",
      "టేబుల్ కవర్లు",
    ],
  },
  {
    id: "stage-wedding-decoration",
    number: "05",
    titleEn: "Stage & Wedding Decoration",
    titleTe: "స్టేజ్ & వివాహ అలంకరణ",
    descriptionEn:
      "Bespoke wedding stage backdrops, floral arrangements, flowing curtains, and grand entrance arches.",
    descriptionTe:
      "వివాహ వేదిక అలంకరణ, పూల అలంకరణలు, కర్టెన్లు, స్వాగత ద్వారం మరియు స్టేజ్ బ్యాక్‌డ్రాప్స్.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    itemsEn: [
      "Wedding stage decoration",
      "Decorative curtains",
      "Flower arrangements",
      "Entrance decoration",
      "Stage backdrops",
    ],
    itemsTe: [
      "వివాహ వేదిక అలంకరణ",
      "అలంకరణ కర్టెన్లు",
      "పూల అలంకరణలు",
      "ప్రవేశ ద్వార అలంకరణ",
      "స్టేజ్ బ్యాక్‌డ్రాప్స్",
    ],
  },
  {
    id: "sound-electrical",
    number: "06",
    titleEn: "Sound & Electrical Equipment",
    titleTe: "సౌండ్ & ఎలక్ట్రికల్ పరికరాలు",
    descriptionEn:
      "Clear audio systems, speakers, and dependable electrical distribution accessories for seamless events.",
    descriptionTe:
      "స్పీకర్లు, ఆడియో సిస్టమ్స్ మరియు వేడుకలకు అవసరమైన ఎలక్ట్రికల్ యాక్సెసరీలు.",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80",
    itemsEn: ["Speakers", "Audio equipment", "Electrical accessories"],
    itemsTe: ["స్పీకర్లు", "ఆడియో పరికరాలు", "ఎలక్ట్రికల్ యాక్సెసరీలు"],
  },
  {
    id: "catering-equipment",
    number: "07",
    titleEn: "Catering Equipment",
    titleTe: "కేటరింగ్ పరికరాలు",
    descriptionEn:
      "Hygienic stainless steel vessels, traditional biryani handis, and complete food serving essentials.",
    descriptionTe:
      "స్టెయిన్‌లెస్ స్టీల్ పాత్రలు, బిర్యానీ వెసెల్స్, భోజన వడ్డింపు మరియు కేటరింగ్ పరికరాలు.",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80",
    itemsEn: [
      "Stainless steel vessels",
      "Biryani vessels",
      "Food serving equipment",
      "Catering accessories",
    ],
    itemsTe: [
      "స్టెయిన్‌లెస్ స్టీల్ పాత్రలు",
      "బిర్యానీ పాత్రలు",
      "భోజన వడ్డింపు పరికరాలు",
      "కేటరింగ్ యాక్సెసరీలు",
    ],
  },
];

export interface GalleryItem {
  id: string;
  category:
    | "Shamiyana"
    | "Lighting"
    | "Wedding Decoration"
    | "Furniture"
    | "Catering";
  titleEn: string;
  titleTe: string;
  image: string;
  aspect?: "tall" | "wide" | "square";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    category: "Shamiyana",
    titleEn: "Grand Royal Wedding Canopy",
    titleTe: "రాయల్ వివాహ షామియానా పందిరి",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80",
    aspect: "tall",
  },
  {
    id: "g2",
    category: "Wedding Decoration",
    titleEn: "Floral Mandapam & Stage Backdrop",
    titleTe: "పూల మండపం & వేదిక అలంకరణ",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
    aspect: "wide",
  },
  {
    id: "g3",
    category: "Lighting",
    titleEn: "Warm Golden Chandelier & String Lights",
    titleTe: "గోల్డెన్ లైటింగ్ అలంకరణ",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80",
    aspect: "square",
  },
  {
    id: "g4",
    category: "Furniture",
    titleEn: "Draped Dining & Banquet Seating",
    titleTe: "డైనింగ్ & అతిథుల ఆసన ఏర్పాట్లు",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80",
    aspect: "tall",
  },
  {
    id: "g5",
    category: "Catering",
    titleEn: "Traditional Stainless Steel Catering Setup",
    titleTe: "కేటరింగ్ వడ్డింపు పరికరాలు",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=80",
    aspect: "square",
  },
  {
    id: "g6",
    category: "Wedding Decoration",
    titleEn: "Grand Floral Entrance Arch",
    titleTe: "స్వాగత తోరణ అలంకరణ",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=80",
    aspect: "wide",
  },
  {
    id: "g7",
    category: "Lighting",
    titleEn: "Evening Reception Stage Illumination",
    titleTe: "రిసెప్షన్ స్టేజ్ లైటింగ్",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80",
    aspect: "square",
  },
  {
    id: "g8",
    category: "Shamiyana",
    titleEn: "Outdoor Pavilion & Drapery",
    titleTe: "అవుట్‌డోర్ షామియానా & కర్టెన్లు",
    image:
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=80",
    aspect: "tall",
  },
];

export const HERO_MARQUEE_ROWS = [
  [
    {
      src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
      alt: "Luxury wedding shamiyana pavilion",
    },
    {
      src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      alt: "Indian wedding floral stage decoration",
    },
    {
      src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
      alt: "Draped banquet tables and chairs",
    },
    {
      src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
      alt: "Evening wedding celebration lighting",
    },
  ],
  [
    {
      src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80",
      alt: "Professional stage lighting setup",
    },
    {
      src: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80",
      alt: "Catering serving vessels and setup",
    },
    {
      src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
      alt: "White and gold wedding canopy",
    },
    {
      src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
      alt: "Grand celebration illumination",
    },
  ],
  [
    {
      src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80",
      alt: "Event sound and lighting atmosphere",
    },
    {
      src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
      alt: "Decorated wedding tent",
    },
    {
      src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      alt: "Traditional floral mandap",
    },
    {
      src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
      alt: "Elegant dining arrangement",
    },
  ],
];
