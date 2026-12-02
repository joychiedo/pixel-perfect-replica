export const categories = ["Sandals", "Flats", "Heels", "Sneakers", "Slippers"] as const;

export type ProductCategory = (typeof categories)[number];

export type Product = {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  image: string;
  description: string;
  badge?: "New arrival" | "Best seller";
  available: boolean;
  newestRank: number;
  featured: boolean;
};

export const products: Product[] = [
  {
    id: "everyday-comfort-sandals",
    name: "Everyday Comfort Sandals",
    price: 32000,
    category: "Sandals",
    image: "/images/helen-product-01.webp",
    description: "Soft woven straps and an easy flat sole make this the pair you reach for from morning errands to slow weekends.",
    badge: "Best seller",
    available: true,
    newestRank: 7,
    featured: true,
  },
  {
    id: "classic-soft-slides",
    name: "Classic Soft Slides",
    price: 18500,
    category: "Slippers",
    image: "/images/helen-product-02.webp",
    description: "A quietly polished slide with a cushioned feel for unhurried days at home and close by.",
    available: true,
    newestRank: 5,
    featured: true,
  },
  {
    id: "bella-block-heels",
    name: "Bella Block Heels",
    price: 48000,
    category: "Heels",
    image: "/images/helen-product-03.webp",
    description: "A graceful low block heel and rich wine finish bring a little occasion to everyday dressing.",
    badge: "Best seller",
    available: true,
    newestRank: 6,
    featured: true,
  },
  {
    id: "grace-pointed-flats",
    name: "Grace Pointed Flats",
    price: 35000,
    category: "Flats",
    image: "/images/helen-product-04.webp",
    description: "A delicate bow and softly pointed toe lend a refined finish to this comfortable everyday flat.",
    available: true,
    newestRank: 4,
    featured: true,
  },
  {
    id: "everyday-chic-sneakers",
    name: "Everyday Chic Sneakers",
    price: 42000,
    category: "Sneakers",
    image: "/images/helen-product-05.webp",
    description: "Clean white leather-look uppers and a supportive sole make this an easy companion for busy days.",
    badge: "Best seller",
    available: true,
    newestRank: 3,
    featured: true,
  },
  {
    id: "cloud-soft-house-slippers",
    name: "Cloud-Soft House Slippers",
    price: 17500,
    category: "Slippers",
    image: "/images/helen-product-06.webp",
    description: "Plush, warm and wonderfully simple: a soft landing for the first and last steps of your day.",
    available: true,
    newestRank: 2,
    featured: false,
  },
  {
    id: "woven-grace-mules",
    name: "Woven Grace Mules",
    price: 38000,
    category: "Flats",
    image: "/images/helen-product-07.webp",
    description: "A woven finish and easy slip-on shape bring thoughtful texture to a comfortable flat mule.",
    badge: "New arrival",
    available: true,
    newestRank: 11,
    featured: true,
  },
  {
    id: "luna-strappy-sandals",
    name: "Luna Strappy Sandals",
    price: 36000,
    category: "Sandals",
    image: "/images/helen-product-08.webp",
    description: "Fine straps and a wearable heel make Luna an elegant choice for celebrations and dinner dates.",
    badge: "New arrival",
    available: true,
    newestRank: 10,
    featured: true,
  },
  {
    id: "weekday-leather-loafers",
    name: "Weekday Leather Loafers",
    price: 39500,
    category: "Flats",
    image: "/images/helen-product-09.webp",
    description: "A timeless loafer shape with a neat apron seam, made to move easily between work and weekend.",
    available: true,
    newestRank: 1,
    featured: false,
  },
  {
    id: "rose-slingback-flats",
    name: "Rosé Slingback Flats",
    price: 37000,
    category: "Flats",
    image: "/images/helen-product-10.webp",
    description: "A soft rose tone and an open slingback make this pointed flat an understated statement.",
    badge: "New arrival",
    available: true,
    newestRank: 12,
    featured: true,
  },
  {
    id: "pearl-strap-heels",
    name: "Pearl Strap Heels",
    price: 52000,
    category: "Heels",
    image: "/images/helen-product-11.webp",
    description: "Pearl-like detailing and a stable heel add a refined finish to special plans and evening looks.",
    badge: "New arrival",
    available: true,
    newestRank: 9,
    featured: true,
  },
  {
    id: "autumn-block-booties",
    name: "Autumn Block Booties",
    price: 56000,
    category: "Heels",
    image: "/images/helen-product-12.webp",
    description: "A softly structured ankle boot with a comfortable block heel for a confident, polished step.",
    available: true,
    newestRank: 8,
    featured: false,
  },
];

export const categoryHighlights: { category: ProductCategory; image: string; note: string }[] = [
  { category: "Sandals", image: "/images/helen-product-01.webp", note: "Easy days, beautifully styled" },
  { category: "Flats", image: "/images/helen-product-10.webp", note: "Polished from the ground up" },
  { category: "Heels", image: "/images/helen-product-11.webp", note: "A little lift for every plan" },
  { category: "Sneakers", image: "/images/helen-product-05.webp", note: "Comfort on the move" },
  { category: "Slippers", image: "/images/helen-product-06.webp", note: "A softer kind of homecoming" },
];

export const DEMO_WHATSAPP_NUMBER = "2348000000000";
export const DEMO_WHATSAPP_LABEL = "+234 800 000 0000";
export const DEMO_EMAIL = "hello@heleneasywear.example";