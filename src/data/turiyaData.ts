export type CategoryId = "groceries" | "wooden" | "clothing";

export interface Product {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  category: CategoryId;
  price: number;
  mrp: number;
  discountBadge?: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  image: string;
  gallery: string[];
  description: string;
  dimensionsMaterial: string;
  deliveryReturns: string;
  highlights: string[];
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  image: string;
  qty: number;
  price: number;
  placedOn: string;
  status: "Delivered" | "Shipped" | "Processing" | "Returns";
  category: CategoryId;
}

export interface ReviewItem {
  id: string;
  name: string;
  initial: string;
  rating: number;
  city: string;
  product: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = "919876543210";
export const WHATSAPP_DISPLAY = "+91 98765 43210";
export const SUPPORT_EMAIL = "support@turiya.in";

export const HERO_SLIDES = [
  {
    id: "wooden",
    image: "/hero-wooden.png",
    eyebrow: "Authentic",
    title: "Etikoppaka\nWooden Toys",
    subtitle: "Traditional Handcrafted\nToys from Andhra Pradesh",
    cta: "Shop Now",
    category: "wooden" as CategoryId,
  },
  {
    id: "groceries",
    image: "/hero-groceries.png",
    eyebrow: "Farm-Fresh",
    title: "Pure & Organic\nDaily Groceries",
    subtitle: "Unpolished Pulses, Aged Rice\n& Cold-Pressed Oils",
    cta: "Shop Groceries",
    category: "groceries" as CategoryId,
  },
  {
    id: "clothing",
    image: "/hero-clothing.png",
    eyebrow: "Heritage Weaves",
    title: "Handloom Sarees\n& Ethnic Wear",
    subtitle: "Timeless Zari Craftsmanship\nfor Every Celebration",
    cta: "Explore Clothing",
    category: "clothing" as CategoryId,
  },
];

export const CATEGORIES = [
  {
    id: "groceries" as CategoryId,
    name: "Groceries",
    shortName: "Groceries",
    description: "Daily Essentials, Fresh & Organic Products",
    image: "/images/cat-groceries.png",
    homeImage: "/images/prod-groceries.png",
  },
  {
    id: "wooden" as CategoryId,
    name: "Etikoppaka Wooden",
    shortName: "Etikoppaka Wooden",
    description: "Traditional Handmade Wooden Toys & Décor from Andhra",
    image: "/images/cat-wooden.png",
    homeImage: "/images/prod-couple.png",
  },
  {
    id: "clothing" as CategoryId,
    name: "Clothing",
    shortName: "Clothing",
    description: "Sarees, Ethnic Wear & Daily Wear for All Occasions",
    image: "/images/cat-clothing.png",
    homeImage: "/images/prod-saree.png",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "etikoppaka-ganesha",
    name: "Etikoppaka Wooden Ganesha Idol",
    shortName: "Etikoppaka Ganesha Idol",
    subtitle: "Handcrafted • Eco-friendly • Authentic Andhra Craft",
    category: "wooden",
    price: 699,
    mrp: 799,
    rating: 4.8,
    reviewsCount: 236,
    inStock: true,
    image: "/images/prod-ganesha.png",
    gallery: [
      "/images/ganesha-hero.png",
      "/images/ganesha-thumb-1.png",
      "/images/ganesha-thumb-2.png",
      "/images/ganesha-thumb-3.png",
      "/images/ganesha-thumb-4.png",
    ],
    description:
      "Hand-turned from sustainably sourced Ankudu (Wrightia tinctoria) softwood by master artisans of Etikoppaka, Andhra Pradesh. Finished using 100% natural vegetable dyes and lacquered with pure beeswax for a warm, heirloom gloss.",
    dimensionsMaterial:
      "Height: 15 cm | Base Diameter: 8.5 cm | Material: Seasoned Ankudu Wood & Natural Lacquer | Weight: 280g.",
    deliveryReturns:
      "Dispatched within 24 hours in signature Turiya protective gift packaging. Free delivery above ₹499 and 7-day easy replacement.",
    highlights: [
      "Handcrafted by Artisans",
      "Non-Toxic Natural Colors",
      "Eco-Friendly & Safe",
      "Perfect Gift Choice",
    ],
  },
  {
    id: "daily-groceries-combo",
    name: "Daily Groceries Combo (5 Items)",
    shortName: "Daily Groceries Combo (5 Items)",
    subtitle: "Farm-Direct • Unpolished • Chemical-Free Staples",
    category: "groceries",
    price: 499,
    mrp: 555,
    discountBadge: "10% OFF",
    rating: 4.8,
    reviewsCount: 256,
    inStock: true,
    image: "/images/prod-groceries.png",
    gallery: [
      "/images/prod-groceries.png",
      "/images/cat-groceries.png",
      "/images/story-purity.png",
    ],
    description:
      "A curated family essentials combo featuring aged Sona Masoori rice, unpolished Toor Dal, cold-pressed groundnut oil, organic turmeric powder, and farm-fresh seasonal produce sourced directly from trusted rural growers.",
    dimensionsMaterial:
      "Net Weight: 4.5 kg Combo Pack | Hygienically sealed in food-grade eco pouches | Shelf Life: 6 Months.",
    deliveryReturns:
      "Same-day dispatch for Hyderabad & Andhra/Telangana hubs; 2-4 days pan-India. Freshness guaranteed or instant refund.",
    highlights: [
      "100% Natural Produce",
      "Zero Artificial Polish",
      "Farm-to-Home Direct",
      "Lab-Tested Purity",
    ],
  },
  {
    id: "traditional-cotton-saree",
    name: "Traditional Cotton Saree (Handloom)",
    shortName: "Traditional Saree (Cotton)",
    subtitle: "Pure Mercerized Cotton • Zari Border • Breathable Weave",
    category: "clothing",
    price: 1199,
    mrp: 1399,
    discountBadge: "15% OFF",
    rating: 4.7,
    reviewsCount: 320,
    inStock: true,
    image: "/images/prod-saree.png",
    gallery: [
      "/images/prod-saree.png",
      "/images/cat-clothing.png",
    ],
    description:
      "Woven on traditional pit looms with rich royal magenta-purple body and classic temple gold zari border. Lightweight, breathable, and elegant for festive pujas, weddings, and graceful everyday wear.",
    dimensionsMaterial:
      "Length: 5.5m Saree + 0.8m Unstitched Blouse Piece | Fabric: 100% Pure Handloom Cotton | Care: Gentle Cold Hand Wash.",
    deliveryReturns:
      "Ships in a reusable cotton muslin saree bag. 7-day hassle-free exchange if unworn with tags intact.",
    highlights: [
      "Authentic Handloom Weave",
      "Rich Temple Zari Border",
      "Skin-Friendly Cotton",
      "Includes Blouse Piece",
    ],
  },
  {
    id: "etikoppaka-couple-doll",
    name: "Etikoppaka Couple Doll (Set of 2)",
    shortName: "Etikoppaka Couple Doll (Set of 2)",
    subtitle: "Traditional Kondapalli & Etikoppaka Heritage Pair",
    category: "wooden",
    price: 799,
    mrp: 899,
    rating: 4.8,
    reviewsCount: 142,
    inStock: true,
    image: "/images/prod-couple.png",
    gallery: [
      "/images/prod-couple.png",
      "/images/cat-wooden.png",
    ],
    description:
      "Iconic traditional Indian couple dolls hand-painted in vibrant crimson, emerald green, and gold leaf accents. A cherished centerpiece for Navaratri Golu displays, living room showcases, and wedding favors.",
    dimensionsMaterial:
      "Height: 18 cm each | Set of 2 Figurines | Material: Natural Ankudu Wood & Organic Lac Dye.",
    deliveryReturns:
      "Cushioned gift box delivery across India within 3-5 business days. 7-day replacement guarantee.",
    highlights: [
      "Master Artisan Craft",
      "Vibrant Natural Dyes",
      "Heirloom Collectible",
      "Child-Safe Finish",
    ],
  },
  {
    id: "wooden-storage-jar-set",
    name: "Wooden Storage Jar Set (Etikoppaka)",
    shortName: "Wooden Storage Jar Set (Etikoppaka)",
    subtitle: "Hand-Turned Kitchen & Dry-Fruit Jars (Set of 3)",
    category: "wooden",
    price: 599,
    mrp: 699,
    rating: 4.7,
    reviewsCount: 98,
    inStock: true,
    image: "/images/prod-jars.png",
    gallery: ["/images/prod-jars.png"],
    description:
      "Set of three graduated wooden storage jars adorned with delicate hand-painted gold floral motifs. Ideal for storing dry fruits, spices, mukhwas, or dressing table keepsakes.",
    dimensionsMaterial:
      "Set of 3 (Small 150ml, Medium 250ml, Large 400ml) | Food-safe natural beeswax polish.",
    deliveryReturns:
      "Free shipping on orders above ₹499. Wipe clean with a dry cloth.",
    highlights: [
      "Food-Safe Beeswax Seal",
      "Hand-Painted Motifs",
      "Snug-Fit Lids",
      "Sustainable Timber",
    ],
  },
  {
    id: "embroidered-kurta-set",
    name: "Embroidered Kurta Set (Women)",
    shortName: "Embroidered Kurta Set (Women)",
    subtitle: "Festive Floral Threadwork • Soft Cotton-Silk Blend",
    category: "clothing",
    price: 1499,
    mrp: 1799,
    rating: 4.8,
    reviewsCount: 210,
    inStock: true,
    image: "/images/prod-kurta.png",
    gallery: [
      "/images/prod-kurta.png",
      "/images/cat-clothing.png",
    ],
    description:
      "Ivory-cream straight-cut kurta featuring intricate floral resham embroidery along the yoke, paired with comfortable tailored trousers. Effortlessly blends traditional artistry with modern comfort.",
    dimensionsMaterial:
      "Sizes: S, M, L, XL, XXL | Fabric: Cotton-Silk Chanderi Blend with Soft Mulmul Lining.",
    deliveryReturns:
      "Free size exchange within 7 days of delivery. Dry clean or gentle cold wash recommended.",
    highlights: [
      "Intricate Yoke Embroidery",
      "Breathable Mulmul Lining",
      "Tailored Comfort Fit",
      "Festive & Office Ready",
    ],
  },
];

export const INITIAL_ORDERS: OrderItem[] = [
  {
    id: "#TY12543",
    productId: "etikoppaka-ganesha",
    productName: "Etikoppaka Ganesha Idol (Handcrafted)",
    image: "/images/prod-ganesha.png",
    qty: 1,
    price: 699,
    placedOn: "24 Dec 2026",
    status: "Delivered",
    category: "wooden",
  },
  {
    id: "#TY12491",
    productId: "traditional-cotton-saree",
    productName: "Traditional Cotton Saree (Handloom)",
    image: "/images/prod-saree.png",
    qty: 1,
    price: 1199,
    placedOn: "20 Dec 2026",
    status: "Shipped",
    category: "clothing",
  },
  {
    id: "#TY12455",
    productId: "etikoppaka-couple-doll",
    productName: "Etikoppaka Couple Doll (Set of 2)",
    image: "/images/prod-couple.png",
    qty: 1,
    price: 799,
    placedOn: "18 Dec 2026",
    status: "Processing",
    category: "wooden",
  },
  {
    id: "#TY12398",
    productId: "daily-groceries-combo",
    productName: "Daily Groceries Combo (5 Items)",
    image: "/images/prod-groceries.png",
    qty: 1,
    price: 499,
    placedOn: "15 Dec 2026",
    status: "Delivered",
    category: "groceries",
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Srinivas",
    initial: "S",
    rating: 5,
    city: "Hyderabad",
    product: "Daily Groceries Combo",
    quote:
      "The unpolished dal and cold-pressed oil quality is genuinely authentic. Reminds me of the pure village staples we grew up with!",
  },
  {
    id: "rev-2",
    name: "Shilpa",
    initial: "S",
    rating: 5,
    city: "Visakhapatnam",
    product: "Etikoppaka Ganesha Idol",
    quote:
      "My kids and elders both loved the Etikoppaka Ganesha idol! The natural lacquer finish and packaging felt like opening a royal heirloom.",
  },
  {
    id: "rev-3",
    name: "Lakshmi Narayana",
    initial: "L",
    rating: 5,
    city: "Bengaluru",
    product: "Traditional Handloom Saree",
    quote:
      "Ordered the magenta handloom cotton saree for my mother—the zari border and soft drape exceeded expectations. Truly crafted for generations.",
  },
  {
    id: "rev-4",
    name: "Ananya Rao",
    initial: "A",
    rating: 5,
    city: "Vijayawada",
    product: "Etikoppaka Couple Doll",
    quote:
      "Safe non-toxic colors, zero chemical smell, and fast delivery. Turiya has become our go-to store for traditional gifts and weekly groceries.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Are Turiya's Etikoppaka wooden toys safe for children?",
    answer:
      "Yes! Every Etikoppaka toy is hand-turned from soft Ankudu wood and colored exclusively with natural vegetable dyes (turmeric, indigo, kumkum, and lac) sealed with pure beeswax—100% non-toxic and child-safe.",
  },
  {
    id: "faq-2",
    question: "How are your daily groceries sourced and packed?",
    answer:
      "We partner directly with small-holder farmers across Andhra Pradesh and Telangana. Our grains, pulses, and cold-pressed oils are unpolished, chemical-free, and packed in hygienic food-grade pouches.",
  },
  {
    id: "faq-3",
    question: "Do you offer Cash on Delivery & pan-India shipping?",
    answer:
      "Yes, we deliver across India with free shipping on orders above ₹499. You can pay via UPI, Cards, Net Banking, or Cash on Delivery.",
  },
  {
    id: "faq-4",
    question: "What is your return and replacement policy?",
    answer:
      "We offer a 7-day hassle-free replacement or refund for any damaged wooden crafts, unworn handloom clothing with tags, or quality issues in groceries.",
  },
];
