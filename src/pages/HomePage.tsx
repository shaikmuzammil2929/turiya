import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Mic,
  Search,
  Send,
  ShoppingCart,
  Star,
} from "lucide-react";
import { FAQS } from "../data/turiyaData";
import { useStore } from "../context/StoreContext";
import { RevealOnScroll } from "../components/RevealOnScroll";

export function HomePage() {
  const {
    categories,
    products,
    reviews,
    siteSettings,
    addToCart,
    setSearchQuery,
    showToast,
    openChat,
    submitInquiry,
  } = useStore();
  const heroSlides = siteSettings.heroBanners;
  const activeCategories = [...categories]
    .filter((c) => c.active)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  const featuredProducts = products.filter((p) => p.active && p.featured);
  const navigate = useNavigate();

  const [activeSlide, setActiveSlide] = useState(0);
  const [localSearch, setLocalSearch] = useState("");
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0].id);
  const [inquiry, setInquiry] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch.trim());
    navigate(`/shop${localSearch.trim() ? `?q=${encodeURIComponent(localSearch.trim())}` : ""}`);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiry.name.trim() || !inquiry.phone.trim()) {
      showToast("Please enter your name and phone number.");
      return;
    }
    submitInquiry(
      inquiry.name.trim(),
      inquiry.phone.trim(),
      inquiry.message.trim() || "General inquiry"
    );
    setInquiry({ name: "", phone: "", message: "" });
  };

  const slide = heroSlides[activeSlide % Math.max(1, heroSlides.length)] || heroSlides[0];

  return (
    <div className="min-h-screen bg-[#0c0703] text-[#faf6ed]">
      {/* 1. Dynamic Hero Slider */}
      {slide && (
      <section className="relative mx-auto max-w-7xl overflow-hidden sm:px-6 sm:pt-4">
        <div className="relative h-[220px] w-full overflow-hidden bg-[#120b05] sm:h-[340px] sm:rounded-2xl md:h-[400px] lg:h-[440px]">
          {heroSlides.map((s, idx) => (
            <div
              key={s.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                idx === activeSlide
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <img
                src={s.image}
                alt={s.title.replace("\n", " ")}
                className="h-full w-full object-cover object-right sm:object-center"
              />
              {/* Clarity scrim on left for mobile & desktop readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0502]/92 via-[#0a0502]/55 to-transparent sm:via-[#0a0502]/40" />
            </div>
          ))}

          {/* Hero Text Overlay */}
          <div className="relative z-10 flex h-full max-w-[62%] flex-col justify-center px-4 sm:max-w-lg sm:px-10">
            <span className="text-xs font-medium tracking-wider text-[#f5d57a] sm:text-sm">
              {slide.eyebrow}
            </span>
            <h1 className="mt-0.5 whitespace-pre-line font-serif-luxury text-xl font-bold leading-tight text-white drop-shadow sm:text-4xl lg:text-5xl">
              {slide.title}
            </h1>
            <p className="mt-1.5 whitespace-pre-line text-[11px] leading-snug text-[#e9dcc4] sm:mt-3 sm:text-sm lg:text-base">
              {slide.subtitle}
            </p>
            <div className="mt-3 sm:mt-5">
              <Link
                to={`/shop?cat=${slide.category}`}
                className="gold-pill-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#1a1005] shadow-lg transition active:scale-95 sm:px-6 sm:py-2.5 sm:text-sm"
              >
                {slide.cta} <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
            </div>
          </div>

          {/* Prev / Next Arrows (Desktop) */}
          <button
            type="button"
            onClick={() =>
              setActiveSlide(
                (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
              )
            }
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-3 top-1/2 z-20 -translate-y-1/2 h-9 w-9 items-center justify-center rounded-full bg-black/50 text-[#f3c861] border border-[#e6b34c]/40 transition hover:bg-black/80"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) => (prev + 1) % heroSlides.length)
            }
            aria-label="Next slide"
            className="hidden sm:flex absolute right-3 top-1/2 z-20 -translate-y-1/2 h-9 w-9 items-center justify-center rounded-full bg-black/50 text-[#f3c861] border border-[#e6b34c]/40 transition hover:bg-black/80"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Pagination Dots */}
          <div className="absolute inset-x-0 bottom-3 z-20 flex items-center justify-center gap-2">
            {heroSlides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === activeSlide
                    ? "w-6 bg-[#f3c861]"
                    : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
      )}

      {/* 2. Search Bar */}
      <section className="mx-auto max-w-7xl px-3.5 pt-4 sm:px-6">
        <form
          onSubmit={handleSearchSubmit}
          className="flex items-center gap-2 rounded-full border border-[#e6b34c]/50 bg-[#faf6ed] px-4 py-2.5 text-[#1c1308] shadow-md focus-within:ring-2 focus-within:ring-[#e6b34c]"
        >
          <Search className="h-5 w-5 shrink-0 text-[#5c4318]" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search for groceries, wooden toys, clothing..."
            className="w-full bg-transparent text-sm font-medium text-[#1c1308] placeholder-[#6e5c42] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => showToast("Voice search listening...")}
            aria-label="Voice search"
            className="shrink-0 text-[#1c1308] transition hover:text-[#b88224]"
          >
            <Mic className="h-5 w-5" />
          </button>
        </form>
      </section>

      {/* 3. Three Quick Category Cards (matching image.png) */}
      <section className="mx-auto max-w-7xl px-3.5 pt-4 sm:px-6">
        <div className="grid grid-cols-3 gap-2.5 sm:gap-5">
          {activeCategories.map((cat, idx) => (
            <RevealOnScroll key={cat.id} delayMs={idx * 90} variant="scale">
              <Link
                to={`/shop?cat=${cat.id}`}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#e6b34c]/50 bg-gradient-to-b from-[#1d1309] to-[#0f0904] p-1.5 shadow-md transition hover:-translate-y-0.5 hover:border-[#f8d778] sm:rounded-2xl sm:p-3"
              >
                <div className="aspect-[16/11] w-full overflow-hidden rounded-lg bg-white">
                  <img
                    src={cat.homeImage}
                    alt={cat.name}
                    className="h-full w-full object-contain p-1 transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-center gap-1.5 py-2 text-center">
                  <span className="text-[11px] font-bold leading-tight text-[#f9e28c] sm:text-sm">
                    {cat.shortName}
                  </span>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* 4. Featured Products Section */}
      <section className="mx-auto max-w-7xl px-3.5 pt-6 pb-8 sm:px-6">
        {/* Featured Products Banner */}
        <RevealOnScroll variant="up">
          <div className="mb-5 flex items-center justify-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#e6b34c]/60" />
            <div className="gold-pill-gradient rounded-full px-6 py-1.5 shadow-md">
              <h2 className="font-serif-luxury text-base font-bold tracking-wide text-[#1a1005] sm:text-xl">
                Featured Products
              </h2>
            </div>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#e6b34c]/60" />
          </div>
        </RevealOnScroll>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-3">
          {featuredProducts.map((product, idx) => (
            <RevealOnScroll
              key={product.id}
              delayMs={(idx % 3) * 110}
              variant="scale"
            >
              <div className="turiya-card-cream flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#e6b34c]/40 p-2.5 text-[#1a1005] shadow-lg transition hover:-translate-y-1 hover:shadow-2xl sm:p-4">
                <div>
                  <Link
                    to={`/product/${product.id}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-white"
                  >
                    {product.discountBadge && (
                      <span className="absolute top-2 right-2 z-10 rounded-full bg-[#1a1005] px-2 py-0.5 text-[10px] font-bold text-[#f9e28c]">
                        {product.discountBadge}
                      </span>
                    )}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain p-1.5 transition duration-300 hover:scale-105"
                    />
                  </Link>

                  <Link to={`/product/${product.id}`}>
                    <h3 className="mt-2.5 line-clamp-2 text-xs font-bold leading-snug text-[#1a1005] hover:text-[#9e6d1c] sm:text-base">
                      {product.shortName}
                    </h3>
                  </Link>

                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="text-base font-extrabold text-[#b84a14] sm:text-xl">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-[#7d7061] line-through sm:text-sm">
                      ₹{product.mrp.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product, 1)}
                  className="gold-pill-gradient mt-3 flex w-full items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold text-[#1a1005] shadow transition active:scale-95 sm:py-2.5 sm:text-sm"
                >
                  <ShoppingCart className="h-3.5 w-3.5 stroke-[2.4]" />
                  Add to Cart
                </button>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-[#e6b34c] px-6 py-2.5 text-sm font-bold text-[#f3c861] transition hover:bg-[#e6b34c] hover:text-[#1a1005]"
          >
            View All Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 5. The Journey of TURIYA (reference: image copy 12.png) */}
      <section className="border-t border-[#e6b34c]/15 bg-[#120b05] py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12">
          <RevealOnScroll variant="left">
            <div className="overflow-hidden rounded-2xl border border-[#e6b34c]/30 bg-[#180f07] shadow-2xl">
              <img
                src="/images/story-purity.png"
                alt="The Journey of Turiya"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="border-t border-[#e6b34c]/25 bg-[#120b05] px-4 py-3.5 sm:px-5 sm:py-4">
                <p className="font-serif-luxury text-base font-bold text-[#f3c861]">
                  Purity &amp; Heritage First
                </p>
                <p className="mt-0.5 text-xs text-[#dfd2bc] sm:text-sm">
                  Reviving traditional crafts and pure rural produce for a
                  healthier tomorrow.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll variant="right">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#e6b34c]">
                Our Heritage
              </p>
            <h2 className="mt-2 font-serif-luxury text-3xl font-bold leading-tight text-white sm:text-4xl">
              The Journey of{" "}
              <span className="gold-gradient-text">TURIYA</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#d9ccb4] sm:text-base">
              Turiya is born out of a passion for authenticity, purity, and
              timeless Indian craftsmanship. We bridge the gap between rural
              artisans, organic farms, and modern homes—delivering 100% natural
              groceries, handcrafted Etikoppaka wooden toys, and heritage
              handloom clothing straight to your doorstep.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#e6b34c]/30 bg-[#1a1007] p-4 shadow">
                <p className="font-serif-luxury text-2xl font-bold text-[#f3c861]">
                  100%
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#d9ccb4]">
                  Natural &amp; Authentic
                </p>
              </div>
              <div className="rounded-xl border border-[#e6b34c]/30 bg-[#1a1007] p-4 shadow">
                <p className="font-serif-luxury text-2xl font-bold text-[#f3c861]">
                  Artisan
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#d9ccb4]">
                  &amp; Farm Direct
                </p>
              </div>
            </div>

            <Link
              to="/story"
              className="gold-pill-gradient mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#1a1005] shadow-lg transition active:scale-95"
            >
              Read Full Story <ArrowRight className="h-4 w-4" />
            </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. Subscription Plans Banner (reference: image copy 13.png) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <RevealOnScroll variant="scale">
          <div className="flex flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl border border-[#e6b34c]/40 bg-gradient-to-br from-[#1d1208] via-[#140c05] to-[#0c0703] p-6 shadow-2xl sm:flex-row sm:p-10">
          <div className="max-w-lg">
            <h2 className="font-serif-luxury text-2xl font-bold text-[#f9e28c] sm:text-3xl">
              Join Our Subscription Plans
            </h2>
            <p className="mt-2 text-sm text-[#e9dcc4] sm:text-base">
              Monthly Farm-Fresh Groceries &amp; Curated Heritage Craft Boxes
            </p>
            <p className="mt-1 inline-block border-b border-dashed border-[#e6b34c] pb-0.5 text-sm font-semibold text-[#f3c861]">
              Choose Your Plan
            </p>
            <div className="mt-5">
              <Link
                to="/shop?cat=groceries"
                className="gold-pill-gradient inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#1a1005] shadow-lg transition active:scale-95"
              >
                Subscribe Now
              </Link>
            </div>
          </div>

          <div className="h-48 w-48 shrink-0 overflow-hidden rounded-2xl border border-[#e6b34c]/40 shadow-xl sm:h-56 sm:w-56">
            <img
              src="/images/sub-box.png"
              alt="Turiya Monthly Subscription"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        </RevealOnScroll>
      </section>

      {/* 7. Customer Reviews - Grand Side-Scrolling Carousel (reference: image copy 15.png) */}
      <section className="border-t border-[#e6b34c]/15 bg-[#120b05] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-7 w-1.5 rounded-full bg-[#f3c861]" />
              <h2 className="font-serif-luxury text-2xl font-bold text-white sm:text-3xl">
                Customer Reviews
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs font-bold uppercase tracking-wider text-[#f3c861] hover:underline"
            >
              View More →
            </Link>
          </div>

          {/* Automatic Side-Scrolling Reviews Marquee */}
          <div className="no-scrollbar mt-6 overflow-x-auto pb-4">
            <div className="animate-reviews-marquee flex gap-4 sm:gap-5">
              {[...reviews, ...reviews].map((rev, idx) => (
                <article
                  key={`${rev.id}-${idx}`}
                  className="turiya-card-cream flex w-[82vw] max-w-[360px] shrink-0 flex-col justify-between rounded-2xl border border-[#e6b34c]/45 p-5 text-[#1a1005] shadow-xl sm:w-[360px] sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[#d99416]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <span className="font-serif-luxury text-3xl font-bold leading-none text-[#e6b34c]/50">
                        &rdquo;
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-medium italic leading-relaxed text-[#2c1e0f]">
                      &ldquo;{rev.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-[#e6b34c]/25 pt-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1a1005] text-sm font-bold text-[#f3c861]">
                      {rev.initial}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#1a1005]">
                        — {rev.name}
                      </p>
                      <p className="text-[11px] text-[#6e5c42]">
                        {rev.city} • {rev.product}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQs - Grand Look */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#e6b34c]">
              Got Questions?
            </p>
            <h2 className="mt-1 font-serif-luxury text-2xl font-bold text-white sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-7 space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-[#e6b34c]/30 bg-[#160e06] transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#f9e28c] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#e6b34c] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#e6b34c]/15 px-5 py-4 text-sm leading-relaxed text-[#d9ccb4]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Send an Inquiry Section (reference: image copy 14.png) */}
      <section className="border-t border-[#e6b34c]/15 bg-gradient-to-b from-[#160e06] to-[#0c0703] py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="font-serif-luxury text-3xl font-bold leading-tight text-white sm:text-4xl">
              Crafted for Generations.
              <br />
              <span className="gold-gradient-text">
                Purely Authentic Living.
              </span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#d9ccb4] sm:text-base">
              At Turiya, we celebrate India&apos;s finest rural traditions—from
              natural Etikoppaka crafts to pure groceries and handloom weaves.
              Have questions about bulk gifting, orders, or delivery?
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openChat}
                className="gold-pill-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#1a1005] shadow-lg transition active:scale-95"
              >
                Chat Now <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <form
            onSubmit={handleInquirySubmit}
            className="turiya-card-cream rounded-3xl border border-[#e6b34c]/50 p-6 text-[#1a1005] shadow-2xl sm:p-8"
          >
            <h3 className="font-serif-luxury text-2xl font-bold text-[#1a1005]">
              Send an Inquiry
            </h3>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5c4318]">
                  Full Name
                </label>
                <input
                  type="text"
                  value={inquiry.name}
                  onChange={(e) =>
                    setInquiry({ ...inquiry, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-xl border border-[#e6b34c]/35 bg-white px-4 py-3 text-sm text-[#1a1005] placeholder-[#9c8e77] focus:border-[#b88224] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5c4318]">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={inquiry.phone}
                  onChange={(e) =>
                    setInquiry({ ...inquiry, phone: e.target.value })
                  }
                  placeholder="Enter phone number"
                  className="mt-1.5 w-full rounded-xl border border-[#e6b34c]/35 bg-white px-4 py-3 text-sm text-[#1a1005] placeholder-[#9c8e77] focus:border-[#b88224] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5c4318]">
                  How Can We Help?
                </label>
                <textarea
                  rows={3}
                  value={inquiry.message}
                  onChange={(e) =>
                    setInquiry({ ...inquiry, message: e.target.value })
                  }
                  placeholder="Your message"
                  className="mt-1.5 w-full rounded-xl border border-[#e6b34c]/35 bg-white px-4 py-3 text-sm text-[#1a1005] placeholder-[#9c8e77] focus:border-[#b88224] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="gold-pill-gradient flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold uppercase tracking-wider text-[#1a1005] shadow-lg transition active:scale-95"
              >
                <Send className="h-4 w-4" /> Submit Form
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
