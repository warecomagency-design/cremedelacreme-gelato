export const site = {
  name: "Crème de la Crème",
  legal: "Production, trade and services company NG747 Ilinden",
  tagline: "Artisan Gelato · Authentic Italian",
  city: "Skopje",
  country: "North Macedonia",
  address: "St. 19 no 109 Ilinden, 1000 Skopje, N. Macedonia",
  vat: "4032022552485",
  email: "ng747.mk@gmail.com",
  phone: "+389 72 207 487",
  phoneHref: "+38972207487",
  hours: [
    { d: "Monday – Friday", h: "08:00 – 16:00" },
    { d: "Saturday – Sunday & Holidays", h: "Closed" },
  ],
  people: [
    { role: "Owner", name: "Ramazan Goktas", phone: "+90 538 358 66 06", phoneHref: "+905383586606" },
    { role: "CEO", name: "ing. Marija Krsteva", phone: "+389 72 207 487", phoneHref: "+38972207487", email: "marijakrsteva71@gmail.com" },
  ],
  maps: "https://www.google.com/maps/search/?api=1&query=Ilinden+1000+Skopje+North+Macedonia",
  mapEmbed:
    "https://www.google.com/maps?q=Ilinden%2C%201000%20Skopje%2C%20North%20Macedonia&output=embed",
} as const;

export const nav = [
  { label: "Flavours", href: "#flavours" },
  { label: "Craft", href: "#craft" },
  { label: "Partners", href: "#partners" },
  { label: "Visit", href: "#visit" },
] as const;

export type Flavour = {
  slug: string;
  n: string;
  kind: string;
  name: string;
  en: string;
  blurb: string;
  note: string;
  tags: string[];
  jar: string;
  tint: string;
  accent: string;
  soft: string;
};

export const flavours: Flavour[] = [
  {
    slug: "lampone",
    n: "01",
    kind: "Sorbetto",
    name: "Sorbetto al lampone",
    en: "Raspberry",
    blurb:
      "A vibrant and fruity burst of sweet-tart raspberry that stays refreshingly smooth and creamy.",
    note: "Nourish your heart",
    tags: ["Low fat", "Vegan", "Gluten free"],
    jar: "/flavours/lampone.png",
    tint: "#FBDCE3",
    accent: "#D0455F",
    soft: "#F7C4D1",
  },
  {
    slug: "vaniglia",
    n: "02",
    kind: "Classico",
    name: "Vaniglia",
    en: "Vanilla",
    blurb:
      "Rich and velvety-smooth, carried by the sweet, warm and slightly floral notes of pure vanilla.",
    note: "Simple & sweet",
    tags: ["Gluten free", "Hand made"],
    jar: "/flavours/vaniglia.png",
    tint: "#FAEED4",
    accent: "#C9962F",
    soft: "#F3E0B7",
  },
  {
    slug: "pistacchio",
    n: "03",
    kind: "Nutty",
    name: "Pistacchio",
    en: "Pistachio",
    blurb:
      "Wonderfully nutty, subtly sweet and slightly savoury — the true essence of roasted pistachio nuts.",
    note: "The green pleasure",
    tags: ["Gluten free", "Hand made"],
    jar: "/flavours/pistacchio.png",
    tint: "#E6F0D8",
    accent: "#6E9448",
    soft: "#D2E5BC",
  },
  {
    slug: "fragola",
    n: "04",
    kind: "Fruity",
    name: "Fragola al latte",
    en: "Strawberry & milk",
    blurb:
      "Bright and sweet with ripe, sun-kissed strawberries — a fruity delight that is creamy and tangy at once.",
    note: "Fruitful joy",
    tags: ["Gluten free", "Hand made"],
    jar: "/flavours/fragola.png",
    tint: "#FBDDE4",
    accent: "#E06A85",
    soft: "#F6C6D3",
  },
  {
    slug: "nocciola",
    n: "05",
    kind: "Nutty",
    name: "Nocciola",
    en: "Hazelnut",
    blurb:
      "Rich, nutty and slightly toasted with a creamy texture — a luscious and indulgent dessert.",
    note: "Embrace the crunch",
    tags: ["Gluten free", "Hand made"],
    jar: "/flavours/nocciola.png",
    tint: "#F1E3D2",
    accent: "#A9743F",
    soft: "#E4CFB4",
  },
  {
    slug: "fondente",
    n: "06",
    kind: "Dark",
    name: "Cioccolato fondente",
    en: "Dark chocolate",
    blurb:
      "Bold cocoa with a deep, slightly bitter undertone — complex and intensely satisfying for the connoisseur.",
    note: "Dark desire",
    tags: ["Low fat", "Vegan", "Sugar free", "Gluten free"],
    jar: "/flavours/cioccolato-fondente.png",
    tint: "#E9DDD2",
    accent: "#4A2E23",
    soft: "#D8C6B6",
  },
  {
    slug: "cioccolato",
    n: "07",
    kind: "Classico",
    name: "Cioccolato",
    en: "Chocolate",
    blurb:
      "Luxuriously intense cocoa, remarkably smooth and decadently creamy — a deeply satisfying taste.",
    note: "Rich chocolate taste",
    tags: ["Gluten free", "Hand made"],
    jar: "/flavours/cioccolato.png",
    tint: "#EFDFD1",
    accent: "#7A4A2B",
    soft: "#E1CAB4",
  },
];

export const marqueeWords = [
  "GELATO", "SORBETTO", "HAND MADE", "PRIVATE LABEL", "HORECA",
  "GLUTEN FREE", "VEGAN", "SUGAR FREE", "AUTHENTIC ITALIAN",
] as const;

export const lanes = [
  { n: "01", title: "Classico", desc: "Vaniglia and cioccolato, churned slow — the comfort lane.", img: "/flavours/s-vaniglia.png", tint: "#FAEED4", accent: "#C9962F" },
  { n: "02", title: "Fruttato", desc: "Fragola and lampone. Bright, fruit-led, always fresh.", img: "/flavours/s-lampone.png", tint: "#FBDCE3", accent: "#D0455F" },
  { n: "03", title: "Nocciolato", desc: "Pistacchio and nocciola — roasted, buttery, grown-up.", img: "/flavours/s-pistacchio.png", tint: "#E6F0D8", accent: "#6E9448" },
  { n: "04", title: "Fondente", desc: "Deep cocoa. Vegan, sugar free and seriously dark.", img: "/flavours/s-fondente.png", tint: "#EFE1D4", accent: "#4A2E23" },
] as const;

export const moments = [
  { title: "Retail shelves", caption: "Freezer-ready jars with a long, stable shelf life.", img: "/photos/gelato-1.jpg" },
  { title: "Hotels & HORECA", caption: "Bulk pans and special gelato packaging for service.", img: "/photos/gelato-2.jpg" },
  { title: "Cafés & dessert bars", caption: "Signature scoops that finish a menu properly.", img: "/photos/dessert-bowl.png" },
  { title: "Private label", caption: "Your brand, our recipes and production line.", img: "/photos/handmade.jpg" },
  { title: "Export pallets", caption: "Cold-chain shipping from Skopje into Europe.", img: "/photos/plant-day.jpg" },
] as const;

export const capabilities = [
  { k: "Flavour innovation", v: "New flavours inspired by local and international culinary trends, for adventurous palates." },
  { k: "Premium ingredients", v: "Organic fruits, premium nuts and high-quality chocolate, sourced with care." },
  { k: "Artisanal approach", v: "Time-honoured Italian method, kept intact at industrial capacity." },
  { k: "Health-conscious options", v: "Low-sugar, dairy-free and vegan builds with natural sweeteners and plant milks." },
  { k: "Private label", v: "Hospitality, retail, hotels, restaurants and cafés with special gelato packaging." },
  { k: "International expansion", v: "Built to travel — stable shelf life and cold-chain ready from day one." },
] as const;

export const stats = [
  { v: 7, suffix: "", label: "Signature flavours in the core range" },
  { v: 100, suffix: "%", label: "Hand-made, traditional Italian method" },
  { v: 1, suffix: "", label: "EU-facing plant in Ilinden, Skopje" },
] as const;

export const gallery = [
  "/photos/gelato-3.jpg",
  "/photos/ingredients.jpg",
  "/photos/gelato-5.jpg",
  "/photos/plant-night.jpg",
  "/photos/gelato-4.jpg",
  "/photos/banner-chocolate.jpg",
  "/photos/heritage-1.jpg",
  "/photos/heritage-2.jpg",
] as const;
