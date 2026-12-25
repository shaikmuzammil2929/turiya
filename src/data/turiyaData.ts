export type CategoryId = string;

export interface CategoryItem {
  id: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  homeImage: string;
  active: boolean;
  sortOrder: number;
}

export interface SubcategoryItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  image: string;
  active: boolean;
  sortOrder: number;
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  category: string;
  subcategory: string;
  price: number;
  mrp: number;
  discountBadge?: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  stock: number;
  brand: string;
  sizeOrWeight: string;
  featured: boolean;
  active: boolean;
  image: string;
  gallery: string[];
  description: string;
  dimensionsMaterial: string;
  deliveryReturns: string;
  highlights: string[];
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Processing"
  | "Packed"
  | "Shipped"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  image: string;
  qty: number;
  price: number;
  placedOn: string;
  status: OrderStatus;
  category: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  paymentMethod: string;
  paymentStatus: "Paid" | "Pending" | "Refunded";
  cancellationReason?: string;
}

export interface AddressItem {
  id: string;
  type: "Home" | "Friend" | "Family" | "Other";
  label: string;
  fullName: string;
  mobile: string;
  houseFlat: string;
  streetAddress: string;
  area: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export type TicketStatus = "Open" | "In Progress" | "Resolved" | "Closed";

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  orderId?: string;
  description: string;
  attachmentName?: string;
  status: TicketStatus;
  createdAt: string;
  customerName: string;
  adminNote?: string;
}

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  joinedOn: string;
  totalOrders: number;
  totalSpent: number;
  active: boolean;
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
    category: "wooden",
  },
  {
    id: "groceries",
    image: "/hero-groceries.png",
    eyebrow: "Farm-Fresh",
    title: "Pure & Organic\nDaily Groceries",
    subtitle: "Unpolished Pulses, Aged Rice\n& Cold-Pressed Oils",
    cta: "Shop Groceries",
    category: "groceries",
  },
  {
    id: "clothing",
    image: "/hero-clothing.png",
    eyebrow: "Heritage Weaves",
    title: "Handloom Sarees\n& Ethnic Wear",
    subtitle: "Timeless Zari Craftsmanship\nfor Every Celebration",
    cta: "Explore Clothing",
    category: "clothing",
  },
];

export const INITIAL_CATEGORIES: CategoryItem[] = [
  {
    id: "groceries",
    name: "Groceries",
    shortName: "Groceries",
    description: "Daily Essentials, Fresh & Organic Products",
    image: "/images/cat-groceries.png",
    homeImage: "/images/prod-groceries.png",
    active: true,
    sortOrder: 1,
  },
  {
    id: "wooden",
    name: "Etikoppaka Wooden",
    shortName: "Etikoppaka Wooden",
    description: "Traditional Handmade Wooden Toys & Décor from Andhra",
    image: "/images/cat-wooden.png",
    homeImage: "/images/prod-couple.png",
    active: true,
    sortOrder: 2,
  },
  {
    id: "clothing",
    name: "Clothing",
    shortName: "Clothing",
    description: "Kids, Women & Men Ethnic, Handloom & Daily Wear",
    image: "/images/cat-clothing.png",
    homeImage: "/images/prod-saree.png",
    active: true,
    sortOrder: 3,
  },
];

export const CATEGORIES = INITIAL_CATEGORIES;

export const INITIAL_SUBCATEGORIES: SubcategoryItem[] = [
  // Clothing
  { id: "kids", categoryId: "clothing", name: "Kids", description: "Traditional & Festive Kids Wear", image: "/images/cat-clothing.png", active: true, sortOrder: 1 },
  { id: "women", categoryId: "clothing", name: "Women", description: "Handloom Sarees, Kurtas & Ethnic Sets", image: "/images/prod-saree.png", active: true, sortOrder: 2 },
  { id: "men", categoryId: "clothing", name: "Men", description: "Handloom Kurtas, Dhotis & Shirts", image: "/images/prod-kurta.png", active: true, sortOrder: 3 },

  // Groceries
  { id: "vegetables", categoryId: "groceries", name: "Vegetables", description: "Farm-Fresh Chemical-Free Vegetables", image: "/images/prod-groceries.png", active: true, sortOrder: 1 },
  { id: "fruits", categoryId: "groceries", name: "Fruits", description: "Orchard-Fresh Seasonal Fruits", image: "/images/cat-groceries.png", active: true, sortOrder: 2 },
  { id: "rice", categoryId: "groceries", name: "Rice", description: "Aged Sona Masoori, Brown & Heritage Rice", image: "/images/prod-groceries.png", active: true, sortOrder: 3 },
  { id: "grains", categoryId: "groceries", name: "Grains", description: "Unpolished Millets & Whole Grains", image: "/images/cat-groceries.png", active: true, sortOrder: 4 },
  { id: "pulses", categoryId: "groceries", name: "Pulses", description: "Organic Toor, Moong & Chana Dal", image: "/images/prod-groceries.png", active: true, sortOrder: 5 },
  { id: "spices", categoryId: "groceries", name: "Spices", description: "Sun-Dried Turmeric, Chilli & Whole Spices", image: "/images/cat-groceries.png", active: true, sortOrder: 6 },
  { id: "dairy", categoryId: "groceries", name: "Dairy Products", description: "Pure A2 Milk, Bilona Ghee & Curd", image: "/images/sub-box.png", active: true, sortOrder: 7 },
  { id: "snacks", categoryId: "groceries", name: "Snacks", description: "Traditional Homemade Andhra Snacks", image: "/images/story-purity.png", active: true, sortOrder: 8 },
  { id: "organic", categoryId: "groceries", name: "Organic Products", description: "Certified Cold-Pressed Oils & Honey", image: "/images/prod-groceries.png", active: true, sortOrder: 9 },
  { id: "essentials", categoryId: "groceries", name: "Daily Essentials", description: "Family Monthly Staples & Combos", image: "/images/cat-groceries.png", active: true, sortOrder: 10 },

  // Etikoppaka Wooden
  { id: "idols", categoryId: "wooden", name: "Idols & Figurines", description: "Hand-Turned Ganesha & Traditional Idols", image: "/images/prod-ganesha.png", active: true, sortOrder: 1 },
  { id: "dolls", categoryId: "wooden", name: "Couple Dolls", description: "Heritage Kondapalli & Etikoppaka Dolls", image: "/images/prod-couple.png", active: true, sortOrder: 2 },
  { id: "decor", categoryId: "wooden", name: "Kitchen & Décor", description: "Wooden Storage Jars & Dining Crafts", image: "/images/prod-jars.png", active: true, sortOrder: 3 },
  { id: "toys", categoryId: "wooden", name: "Pull Toys", description: "Safe Non-Toxic Wooden Toys for Kids", image: "/images/cat-wooden.png", active: true, sortOrder: 4 },
];

interface SeedSpec {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  mrp: number;
  image: string;
  brand: string;
  sizeOrWeight: string;
  subtitle: string;
  featured?: boolean;
  discountBadge?: string;
}

function makeProduct(s: SeedSpec): Product {
  const pct = Math.round(((s.mrp - s.price) / s.mrp) * 100);
  return {
    id: s.id,
    name: s.name,
    shortName: s.name,
    subtitle: s.subtitle,
    category: s.category,
    subcategory: s.subcategory,
    price: s.price,
    mrp: s.mrp,
    discountBadge: s.discountBadge || (pct >= 10 ? `${pct}% OFF` : undefined),
    rating: 4.8,
    reviewsCount: 84 + (s.price % 200),
    inStock: true,
    stock: 28,
    brand: s.brand,
    sizeOrWeight: s.sizeOrWeight,
    featured: Boolean(s.featured),
    active: true,
    image: s.image,
    gallery: [s.image],
    description: `${s.name} — ${s.subtitle}. Authentic Turiya quality crafted and sourced directly from trusted artisans and rural farms.`,
    dimensionsMaterial: `Brand: ${s.brand} | Pack / Size: ${s.sizeOrWeight}`,
    deliveryReturns:
      "Fast pan-India dispatch within 24 hours. Free delivery above ₹499 and 7-day easy replacement.",
    highlights: [
      "100% Authentic",
      "Quality Checked",
      "Eco-Friendly Pack",
      "Direct Sourcing",
    ],
  };
}

export const INITIAL_PRODUCTS: Product[] = [
  // Core 6 Featured Products (matching exact IDs & galleries)
  {
    id: "etikoppaka-ganesha",
    name: "Etikoppaka Wooden Ganesha Idol",
    shortName: "Etikoppaka Ganesha Idol",
    subtitle: "Handcrafted • Eco-friendly • Authentic Andhra Craft",
    category: "wooden",
    subcategory: "idols",
    price: 699,
    mrp: 799,
    rating: 4.8,
    reviewsCount: 236,
    inStock: true,
    stock: 34,
    brand: "Turiya Heritage Crafts",
    sizeOrWeight: "15 cm Height (280g)",
    featured: true,
    active: true,
    image: "/images/prod-ganesha.png",
    gallery: [
      "/images/ganesha-hero.png",
      "/images/ganesha-thumb-1.png",
      "/images/ganesha-thumb-2.png",
      "/images/ganesha-thumb-3.png",
      "/images/prod-ganesha.png",
    ],
    description:
      "Hand-turned from sustainably sourced Ankudu (Wrightia tinctoria) softwood by master artisans of Etikoppaka, Andhra Pradesh. Finished using 100% natural vegetable dyes and lacquered with pure beeswax.",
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
    subcategory: "essentials",
    price: 499,
    mrp: 555,
    discountBadge: "10% OFF",
    rating: 4.8,
    reviewsCount: 256,
    inStock: true,
    stock: 52,
    brand: "Turiya Farm Fresh",
    sizeOrWeight: "4.5 kg Combo Pack",
    featured: true,
    active: true,
    image: "/images/prod-groceries.png",
    gallery: [
      "/images/prod-groceries.png",
      "/images/cat-groceries.png",
      "/images/story-purity.png",
    ],
    description:
      "A curated family essentials combo featuring aged Sona Masoori rice, unpolished Toor Dal, cold-pressed groundnut oil, organic turmeric powder, and farm-fresh seasonal produce.",
    dimensionsMaterial:
      "Net Weight: 4.5 kg Combo Pack | Hygienically sealed in food-grade eco pouches | Shelf Life: 6 Months.",
    deliveryReturns:
      "Same-day dispatch for Hyderabad & Andhra/Telangana hubs; 2-4 days pan-India.",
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
    subcategory: "women",
    price: 1199,
    mrp: 1399,
    discountBadge: "15% OFF",
    rating: 4.7,
    reviewsCount: 320,
    inStock: true,
    stock: 22,
    brand: "Turiya Handlooms",
    sizeOrWeight: "5.5m + 0.8m Blouse",
    featured: true,
    active: true,
    image: "/images/prod-saree.png",
    gallery: ["/images/prod-saree.png", "/images/cat-clothing.png"],
    description:
      "Woven on traditional pit looms with rich royal magenta-purple body and classic temple gold zari border.",
    dimensionsMaterial:
      "Length: 5.5m Saree + 0.8m Unstitched Blouse Piece | Fabric: 100% Pure Handloom Cotton.",
    deliveryReturns:
      "Ships in a reusable cotton muslin saree bag. 7-day hassle-free exchange.",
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
    subcategory: "dolls",
    price: 799,
    mrp: 899,
    rating: 4.8,
    reviewsCount: 142,
    inStock: true,
    stock: 19,
    brand: "Turiya Heritage Crafts",
    sizeOrWeight: "18 cm (Set of 2)",
    featured: true,
    active: true,
    image: "/images/prod-couple.png",
    gallery: ["/images/prod-couple.png", "/images/cat-wooden.png"],
    description:
      "Iconic traditional Indian couple dolls hand-painted in vibrant crimson, emerald green, and gold leaf accents.",
    dimensionsMaterial:
      "Height: 18 cm each | Set of 2 Figurines | Material: Natural Ankudu Wood & Organic Lac Dye.",
    deliveryReturns:
      "Cushioned gift box delivery across India within 3-5 business days.",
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
    subcategory: "decor",
    price: 599,
    mrp: 699,
    rating: 4.7,
    reviewsCount: 98,
    inStock: true,
    stock: 25,
    brand: "Turiya Heritage Crafts",
    sizeOrWeight: "Set of 3 Jars",
    featured: true,
    active: true,
    image: "/images/prod-jars.png",
    gallery: ["/images/prod-jars.png"],
    description:
      "Set of three graduated wooden storage jars adorned with delicate hand-painted gold floral motifs.",
    dimensionsMaterial:
      "Set of 3 (Small 150ml, Medium 250ml, Large 400ml) | Food-safe natural beeswax polish.",
    deliveryReturns: "Free shipping on orders above ₹499.",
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
    subcategory: "women",
    price: 1499,
    mrp: 1799,
    rating: 4.8,
    reviewsCount: 210,
    inStock: true,
    stock: 16,
    brand: "Turiya Handlooms",
    sizeOrWeight: "S, M, L, XL, XXL",
    featured: true,
    active: true,
    image: "/images/prod-kurta.png",
    gallery: ["/images/prod-kurta.png", "/images/cat-clothing.png"],
    description:
      "Ivory-cream straight-cut kurta featuring intricate floral resham embroidery along the yoke.",
    dimensionsMaterial:
      "Sizes: S, M, L, XL, XXL | Fabric: Cotton-Silk Chanderi Blend with Soft Mulmul Lining.",
    deliveryReturns: "Free size exchange within 7 days of delivery.",
    highlights: [
      "Intricate Yoke Embroidery",
      "Breathable Mulmul Lining",
      "Tailored Comfort Fit",
      "Festive & Office Ready",
    ],
  },

  // Clothing -> Kids (8+ items)
  makeProduct({ id: "kids-pattu-pavadai", name: "Kids Handloom Pattu Pavadai Set", category: "clothing", subcategory: "kids", price: 899, mrp: 1099, image: "/images/cat-clothing.png", brand: "Turiya Junior", sizeOrWeight: "2-8 Years", subtitle: "Traditional Temple Border Festive Set" }),
  makeProduct({ id: "kids-cotton-kurta-dhoti", name: "Boys Pure Cotton Kurta & Dhoti Set", category: "clothing", subcategory: "kids", price: 749, mrp: 899, image: "/images/prod-kurta.png", brand: "Turiya Junior", sizeOrWeight: "3-10 Years", subtitle: "Breathable Soft Mulmul Festive Wear" }),
  makeProduct({ id: "kids-zari-frock", name: "Girls Kalamkari Cotton Ethnic Frock", category: "clothing", subcategory: "kids", price: 649, mrp: 799, image: "/images/prod-saree.png", brand: "Turiya Junior", sizeOrWeight: "1-6 Years", subtitle: "Natural Vegetable Dye Print" }),
  makeProduct({ id: "kids-nehru-jacket", name: "Boys Handwoven Nehru Jacket Set", category: "clothing", subcategory: "kids", price: 999, mrp: 1199, image: "/images/cat-clothing.png", brand: "Turiya Junior", sizeOrWeight: "4-12 Years", subtitle: "Festive Ivory & Gold Button Detailing" }),
  makeProduct({ id: "kids-organic-jhabla", name: "Infant Organic Cotton Jhabla Pack (3)", category: "clothing", subcategory: "kids", price: 499, mrp: 599, image: "/images/prod-kurta.png", brand: "Turiya Junior", sizeOrWeight: "0-12 Months", subtitle: "Ultra-Soft Unbleached Organic Cotton" }),
  makeProduct({ id: "kids-lehenga-choli", name: "Girls Pochampally Ikat Lehenga Set", category: "clothing", subcategory: "kids", price: 1199, mrp: 1449, image: "/images/prod-saree.png", brand: "Turiya Junior", sizeOrWeight: "4-12 Years", subtitle: "Authentic Handloom Ikat Weave" }),

  // Clothing -> Women (additional)
  makeProduct({ id: "women-mangalagiri-saree", name: "Mangalagiri Handloom Silk-Cotton Saree", category: "clothing", subcategory: "women", price: 1699, mrp: 1999, image: "/images/cat-clothing.png", brand: "Turiya Handlooms", sizeOrWeight: "5.5m + Blouse", subtitle: "Nizam Zari Border Heritage Drape" }),
  makeProduct({ id: "women-kalamkari-dupatta", name: "Hand-Painted Kalamkari Cotton Dupatta", category: "clothing", subcategory: "women", price: 599, mrp: 749, image: "/images/prod-saree.png", brand: "Turiya Handlooms", sizeOrWeight: "2.4m Length", subtitle: "Srikalahasti Natural Dye Art" }),
  makeProduct({ id: "women-anarkali-set", name: "Chanderi Festive Anarkali Suit Set", category: "clothing", subcategory: "women", price: 1899, mrp: 2299, image: "/images/prod-kurta.png", brand: "Turiya Handlooms", sizeOrWeight: "S to XXL", subtitle: "Hand-Embroidered Festive Elegance" }),
  makeProduct({ id: "women-uppada-saree", name: "Uppada Tissue Zari Border Saree", category: "clothing", subcategory: "women", price: 2499, mrp: 2999, image: "/images/prod-saree.png", brand: "Turiya Handlooms", sizeOrWeight: "6.2m Total", subtitle: "Lightweight Bridal & Puja Classic" }),

  // Clothing -> Men
  makeProduct({ id: "men-panchakacham-dhoti", name: "Men's Pure Cotton Gold Zari Dhoti & Angavastram", category: "clothing", subcategory: "men", price: 949, mrp: 1149, image: "/images/cat-clothing.png", brand: "Turiya Handlooms", sizeOrWeight: "2m + 1.8m", subtitle: "Traditional Temple Border Set" }),
  makeProduct({ id: "men-khadi-kurta", name: "Men's Handspun Khadi Cotton Kurta", category: "clothing", subcategory: "men", price: 899, mrp: 1099, image: "/images/prod-kurta.png", brand: "Turiya Handlooms", sizeOrWeight: "M, L, XL, XXL", subtitle: "Breathable Summer & Festive Fit" }),
  makeProduct({ id: "men-ikat-shirt", name: "Men's Pochampally Ikat Formal Shirt", category: "clothing", subcategory: "men", price: 1199, mrp: 1399, image: "/images/cat-clothing.png", brand: "Turiya Handlooms", sizeOrWeight: "38 to 44", subtitle: "100% Handloom Mercerized Cotton" }),
  makeProduct({ id: "men-silk-kurta", name: "Men's Festive Raw Silk Kurta Pajama", category: "clothing", subcategory: "men", price: 1799, mrp: 2199, image: "/images/prod-kurta.png", brand: "Turiya Handlooms", sizeOrWeight: "M, L, XL, XXL", subtitle: "Royal Ivory & Antique Gold Trim" }),
  makeProduct({ id: "men-linen-shirt", name: "Men's Pure Flax Linen Casual Shirt", category: "clothing", subcategory: "men", price: 1299, mrp: 1599, image: "/images/cat-clothing.png", brand: "Turiya Handlooms", sizeOrWeight: "M, L, XL", subtitle: "Natural Breathable Everyday Weave" }),

  // Groceries -> Vegetables, Fruits, Rice, Grains, Pulses, Spices, Dairy, Snacks, Organic
  makeProduct({ id: "veg-farm-basket", name: "Fresh Farm Vegetables Weekly Basket", category: "groceries", subcategory: "vegetables", price: 349, mrp: 399, image: "/images/cat-groceries.png", brand: "Turiya Farm Fresh", sizeOrWeight: "3 kg Assorted", subtitle: "Harvested Morning-Fresh, Zero Pesticides" }),
  makeProduct({ id: "veg-desi-tomato", name: "Desi Country Tomatoes (1 kg)", category: "groceries", subcategory: "vegetables", price: 58, mrp: 72, image: "/images/prod-groceries.png", brand: "Turiya Farm Fresh", sizeOrWeight: "1 kg", subtitle: "Juicy Farm-Picked Red Tomatoes" }),
  makeProduct({ id: "fruits-seasonal-box", name: "Organic Seasonal Fruits Combo Box", category: "groceries", subcategory: "fruits", price: 399, mrp: 479, image: "/images/cat-groceries.png", brand: "Turiya Orchards", sizeOrWeight: "2.5 kg", subtitle: "Naturally Ripened Carbide-Free Fruits" }),
  makeProduct({ id: "rice-sona-masoori", name: "Aged Kurnool Sona Masoori Rice (5 kg)", category: "groceries", subcategory: "rice", price: 375, mrp: 425, image: "/images/prod-groceries.png", brand: "Turiya Grains", sizeOrWeight: "5 kg Burlap Pack", subtitle: "12-Month Aged Aromatic Daily Rice" }),
  makeProduct({ id: "rice-black-heritage", name: "Organic Black Kavuni Heritage Rice (1 kg)", category: "groceries", subcategory: "rice", price: 249, mrp: 299, image: "/images/story-purity.png", brand: "Turiya Grains", sizeOrWeight: "1 kg", subtitle: "Antioxidant-Rich Heirloom Variety" }),
  makeProduct({ id: "grains-foxtail-millet", name: "Unpolished Foxtail Millet (Korralu) 1 kg", category: "groceries", subcategory: "grains", price: 135, mrp: 165, image: "/images/cat-groceries.png", brand: "Turiya Millets", sizeOrWeight: "1 kg", subtitle: "Rich in Fiber & Natural Minerals" }),
  makeProduct({ id: "pulses-toor-dal", name: "Unpolished Organic Toor Dal (1 kg)", category: "groceries", subcategory: "pulses", price: 185, mrp: 215, image: "/images/prod-groceries.png", brand: "Turiya Farm Fresh", sizeOrWeight: "1 kg", subtitle: "Zero Oil/Water Polish, Cooks Soft" }),
  makeProduct({ id: "pulses-moong-dal", name: "Stone-Split Green Moong Dal (1 kg)", category: "groceries", subcategory: "pulses", price: 165, mrp: 195, image: "/images/cat-groceries.png", brand: "Turiya Farm Fresh", sizeOrWeight: "1 kg", subtitle: "High Protein Farm-Direct Lentils" }),
  makeProduct({ id: "spices-guntur-turmeric", name: "Pure Salem & Guntur Turmeric Powder (500g)", category: "groceries", subcategory: "spices", price: 179, mrp: 219, image: "/images/story-purity.png", brand: "Turiya Spices", sizeOrWeight: "500g Jar", subtitle: "High-Curcumin Sun-Dried Haldi" }),
  makeProduct({ id: "dairy-bilona-ghee", name: "Pure A2 Gir Cow Bilona Ghee (500ml)", category: "groceries", subcategory: "dairy", price: 699, mrp: 799, image: "/images/sub-box.png", brand: "Turiya Dairy", sizeOrWeight: "500 ml Glass Jar", subtitle: "Hand-Churned Cultured Curd Ghee" }),
  makeProduct({ id: "snacks-bellam-gavvalu", name: "Traditional Jaggery Gavvalu & Murukulu Pack", category: "groceries", subcategory: "snacks", price: 249, mrp: 299, image: "/images/story-purity.png", brand: "Turiya Kitchen", sizeOrWeight: "500g Pack", subtitle: "Made in Pure Cold-Pressed Groundnut Oil" }),
  makeProduct({ id: "organic-groundnut-oil", name: "Wood-Pressed Groundnut Oil (1 Litre)", category: "groceries", subcategory: "organic", price: 329, mrp: 379, image: "/images/prod-groceries.png", brand: "Turiya Organics", sizeOrWeight: "1 Litre", subtitle: "Kachi Ghani Cold-Pressed Unrefined Oil" }),

  // Etikoppaka Wooden -> Pull Toys
  makeProduct({ id: "wooden-pull-duck", name: "Etikoppaka Yellow Wooden Pull-Duck Toy", category: "wooden", subcategory: "toys", price: 299, mrp: 359, image: "/images/cat-wooden.png", brand: "Turiya Heritage Crafts", sizeOrWeight: "14 cm Length", subtitle: "Child-Safe Lacquer Rolling Duck" }),
  makeProduct({ id: "wooden-spinning-top", name: "Traditional Etikoppaka Spinning Tops (Set of 4)", category: "wooden", subcategory: "toys", price: 249, mrp: 299, image: "/images/prod-couple.png", brand: "Turiya Heritage Crafts", sizeOrWeight: "Set of 4", subtitle: "Natural Vegetable Dye Classic Lattu" }),
];

export const PRODUCTS = INITIAL_PRODUCTS;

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
    customerName: "Priya Reddy",
    customerPhone: "+91 98765 43210",
    deliveryAddress: "Flat 302, Sai Residency, Tellapur, Hyderabad - 502032",
    paymentMethod: "UPI",
    paymentStatus: "Paid",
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
    customerName: "Priya Reddy",
    customerPhone: "+91 98765 43210",
    deliveryAddress: "Flat 302, Sai Residency, Tellapur, Hyderabad - 502032",
    paymentMethod: "Credit / Debit Card",
    paymentStatus: "Paid",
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
    customerName: "Priya Reddy",
    customerPhone: "+91 98765 43210",
    deliveryAddress: "H.No. 12-34, Jubilee Enclave, Kondapur, Hyderabad - 500084",
    paymentMethod: "UPI",
    paymentStatus: "Paid",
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
    customerName: "Priya Reddy",
    customerPhone: "+91 98765 43210",
    deliveryAddress: "Flat 302, Sai Residency, Tellapur, Hyderabad - 502032",
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Paid",
  },
];

export const INITIAL_ADDRESSES: AddressItem[] = [
  {
    id: "addr-1",
    type: "Home",
    label: "Home",
    fullName: "Priya Reddy",
    mobile: "+91 98765 43210",
    houseFlat: "Flat 302, Sai Residency",
    streetAddress: "Tellapur Main Road",
    area: "Tellapur",
    landmark: "Near Tellapur Circle",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "502032",
    isDefault: true,
  },
  {
    id: "addr-2",
    type: "Family",
    label: "Family",
    fullName: "Priya Reddy",
    mobile: "+91 98765 43210",
    houseFlat: "H.No. 12-34, Jubilee Enclave",
    streetAddress: "Botanical Garden Road",
    area: "Kondapur",
    landmark: "Opposite Park",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500084",
    isDefault: false,
  },
  {
    id: "addr-3",
    type: "Friend",
    label: "Friend",
    fullName: "Ananya Rao",
    mobile: "+91 91234 56789",
    houseFlat: "Plot No. 45, Green Valley",
    streetAddress: "Financial District Road",
    area: "Gachibowli",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500032",
    isDefault: false,
  },
  {
    id: "addr-4",
    type: "Other",
    label: "Other",
    fullName: "Priya Reddy",
    mobile: "+91 98765 43210",
    houseFlat: "Office - 5th Floor, Tech Park",
    streetAddress: "HITEC City Main Road",
    area: "Hitech City",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500081",
    isDefault: false,
  },
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: "TKT-2041",
    subject: "Gift wrap request for Etikoppaka Couple Doll",
    category: "Order Related Help",
    orderId: "#TY12455",
    description: "Please pack the couple doll in festive gift wrapping as it is a housewarming gift.",
    status: "In Progress",
    createdAt: "24 Dec 2026",
    customerName: "Priya Reddy",
    adminNote: "Assigned to Etikoppaka dispatch team.",
  },
];

export const INITIAL_CUSTOMERS: CustomerRecord[] = [
  { id: "CUST-101", name: "Priya Reddy", phone: "+91 98765 43210", email: "priya.reddy@gmail.com", city: "Hyderabad", joinedOn: "12 Nov 2026", totalOrders: 4, totalSpent: 3196, active: true },
  { id: "CUST-102", name: "Srinivas Rao", phone: "+91 99887 76655", email: "srinivas.r@gmail.com", city: "Visakhapatnam", joinedOn: "18 Nov 2026", totalOrders: 3, totalSpent: 2450, active: true },
  { id: "CUST-103", name: "Lakshmi Narayana", phone: "+91 94401 22334", email: "lakshmi.n@gmail.com", city: "Bengaluru", joinedOn: "02 Dec 2026", totalOrders: 2, totalSpent: 1898, active: true },
  { id: "CUST-104", name: "Ananya Verma", phone: "+91 98490 11223", email: "ananya.v@gmail.com", city: "Vijayawada", joinedOn: "10 Dec 2026", totalOrders: 1, totalSpent: 799, active: true },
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
