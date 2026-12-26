import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Heart,
  LayoutGrid,
  List,
  Mic,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import { RevealOnScroll } from "../components/RevealOnScroll";

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("cat") || "all";
  const initialSub = searchParams.get("sub") || "all";
  const initialQ = searchParams.get("q") || "";

  const [selectedCat, setSelectedCat] = useState<string>(initialCat);
  const [selectedSub, setSelectedSub] = useState<string>(initialSub);
  const [query, setQuery] = useState(initialQ);
  const [sortBy, setSortBy] = useState<
    "featured" | "price-asc" | "price-desc" | "rating"
  >("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const {
    categories,
    subcategories,
    products,
    addToCart,
    toggleWishlist,
    wishlist,
    showToast,
  } = useStore();

  const activeCategories = useMemo(
    () =>
      [...categories]
        .filter((c) => c.active)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [categories]
  );

  const visibleSubcategories = useMemo(() => {
    if (selectedCat === "all") return [];
    return subcategories
      .filter((s) => s.categoryId === selectedCat && s.active)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [subcategories, selectedCat]);

  const handleSelectCat = (cat: string) => {
    setSelectedCat(cat);
    setSelectedSub("all");
    const next = new URLSearchParams(searchParams);
    if (cat === "all") next.delete("cat");
    else next.set("cat", cat);
    next.delete("sub");
    setSearchParams(next, { replace: true });
  };

  const handleSelectSub = (sub: string) => {
    setSelectedSub(sub);
    const next = new URLSearchParams(searchParams);
    if (sub === "all") next.delete("sub");
    else next.set("sub", sub);
    setSearchParams(next, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      if (!p.active) return false;
      const matchCat = selectedCat === "all" || p.category === selectedCat;
      const matchSub = selectedSub === "all" || p.subcategory === selectedSub;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q);
      return matchCat && matchSub && matchQuery;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [products, selectedCat, selectedSub, query, sortBy]);

  const activeSubName = visibleSubcategories.find(
    (s) => s.id === selectedSub
  )?.name;

  return (
    <div className="min-h-screen bg-[#0c0703] px-3.5 py-4 text-[#faf6ed] sm:px-6 sm:py-6">
      <div className="mx-auto max-w-7xl">
        {/* Search Bar */}
        <div className="flex items-center gap-2 rounded-full border border-[#e6b34c]/50 bg-[#faf6ed] px-4 py-2.5 text-[#1c1308] shadow-md">
          <Search className="h-5 w-5 shrink-0 text-[#5c4318]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for groceries, wooden toys, kids, women, men..."
            className="w-full bg-transparent text-sm font-medium text-[#1c1308] placeholder-[#6e5c42] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => showToast("Voice search ready")}
            aria-label="Voice search"
            className="shrink-0 text-[#1c1308]"
          >
            <Mic className="h-5 w-5" />
          </button>
        </div>

        {/* Title */}
        <div className="mt-4 flex items-center justify-center gap-2.5">
          <ShoppingCart className="h-6 w-6 text-[#f3c861]" />
          <h1 className="font-serif-luxury text-2xl font-bold text-[#f9e28c] sm:text-3xl">
            {activeSubName ? `${activeSubName} Collection` : "Shop Now"}
          </h1>
        </div>

        {/* Main Category Cards with Related Pics */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <button
            type="button"
            onClick={() => handleSelectCat("all")}
            className={`flex items-center gap-2.5 rounded-2xl border-2 p-2 text-left text-xs font-bold transition sm:text-sm ${
              selectedCat === "all"
                ? "gold-pill-gradient border-[#fff2b2] text-[#1a1005] shadow"
                : "border-[#e6b34c]/40 bg-[#180f07] text-[#f3c861] hover:border-[#e6b34c]"
            }`}
          >
            <img
              src="/images/story-purity.png"
              alt="All Products"
              className="h-10 w-10 shrink-0 rounded-xl bg-white object-cover"
            />
            <span>All</span>
          </button>
          {activeCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelectCat(cat.id)}
              className={`flex items-center gap-2.5 rounded-2xl border-2 p-2 text-left text-xs font-bold transition sm:text-sm ${
                selectedCat === cat.id
                  ? "gold-pill-gradient border-[#fff2b2] text-[#1a1005] shadow"
                  : "border-[#e6b34c]/40 bg-[#180f07] text-[#f3c861] hover:border-[#e6b34c]"
              }`}
            >
              <img
                src={cat.homeImage}
                alt={cat.name}
                className="h-10 w-10 shrink-0 rounded-xl bg-white object-contain p-0.5"
              />
              <span className="line-clamp-2 leading-tight">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Subcategory 3-Column Grid with Related Pics (123 / 456 / 789) */}
        {visibleSubcategories.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
            <button
              type="button"
              onClick={() => handleSelectSub("all")}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 p-2 text-center text-xs font-bold transition ${
                selectedSub === "all"
                  ? "border-[#f9de7a] bg-[#faf6ed] text-[#1a1005] shadow-md"
                  : "border-[#e6b34c]/30 bg-[#140c05] text-[#e9dcc4] hover:border-[#e6b34c]"
              }`}
            >
              <img
                src={
                  activeCategories.find((c) => c.id === selectedCat)
                    ?.homeImage || "/images/prod-groceries.png"
                }
                alt="All"
                className="h-12 w-12 rounded-xl bg-white object-contain p-0.5"
              />
              <span className="mt-1.5 line-clamp-1 text-[11px] leading-tight">
                All {activeCategories.find((c) => c.id === selectedCat)?.name}
              </span>
            </button>
            {visibleSubcategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => handleSelectSub(sub.id)}
                className={`flex flex-col items-center justify-center rounded-2xl border-2 p-2 text-center text-xs font-bold transition ${
                  selectedSub === sub.id
                    ? "border-[#f9de7a] bg-[#faf6ed] text-[#1a1005] shadow-md"
                    : "border-[#e6b34c]/30 bg-[#140c05] text-[#e9dcc4] hover:border-[#e6b34c]"
                }`}
              >
                <img
                  src={sub.image}
                  alt={sub.name}
                  className="h-12 w-12 rounded-xl bg-white object-contain p-0.5"
                />
                <span className="mt-1.5 line-clamp-1 text-[11px] leading-tight">
                  {sub.name}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Sort By / Filter / Grid-List Toggle */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort products"
              className="rounded-full border border-[#e6b34c]/50 bg-[#faf6ed] px-4 py-1.5 text-xs font-bold text-[#1a1005] focus:outline-none sm:text-sm"
            >
              <option value="featured">Sort By: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setQuery("");
                handleSelectCat("all");
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e6b34c]/50 bg-[#faf6ed] px-4 py-1.5 text-xs font-bold text-[#1a1005] sm:text-sm"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Reset ({filteredProducts.length})
            </button>
          </div>

          <div className="flex items-center overflow-hidden rounded-full border border-[#e6b34c]/50 bg-[#180f07]">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={`p-2 transition ${
                viewMode === "grid"
                  ? "gold-pill-gradient text-[#1a1005]"
                  : "text-[#f3c861]"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={`p-2 transition ${
                viewMode === "list"
                  ? "gold-pill-gradient text-[#1a1005]"
                  : "text-[#f3c861]"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Product Grid or List */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#e6b34c]/30 bg-[#160e06] p-10 text-center">
            <p className="font-serif-luxury text-xl text-[#f3c861]">
              No products matched your selection
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                handleSelectCat("all");
              }}
              className="gold-pill-gradient mt-4 rounded-full px-6 py-2 text-xs font-bold text-[#1a1005]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5"
                : "mt-5 space-y-4"
            }
          >
            {filteredProducts.map((product, idx) => {
              const liked = wishlist.includes(product.id);
              return (
                <RevealOnScroll
                  key={product.id}
                  delayMs={(idx % 3) * 80}
                  variant="scale"
                >
                  <div
                    className={`turiya-card-cream overflow-hidden rounded-2xl border border-[#e6b34c]/45 p-2.5 text-[#1a1005] shadow-lg transition hover:shadow-2xl sm:p-4 ${
                      viewMode === "list"
                        ? "flex items-center gap-4"
                        : "flex h-full flex-col justify-between"
                    }`}
                  >
                    <Link
                      to={`/product/${product.id}`}
                      className={`relative block overflow-hidden rounded-xl bg-white ${
                        viewMode === "list"
                          ? "h-28 w-28 shrink-0 sm:h-36 sm:w-36"
                          : "aspect-[4/3] w-full"
                      }`}
                    >
                      {product.discountBadge && (
                        <span className="absolute top-2 left-2 z-10 rounded-full bg-emerald-700 px-2 py-0.5 text-[10px] font-bold text-white">
                          {product.discountBadge}
                        </span>
                      )}
                      {!product.inStock && (
                        <span className="absolute bottom-2 left-2 z-10 rounded-full bg-rose-700 px-2 py-0.5 text-[10px] font-bold text-white">
                          Out of Stock
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          toggleWishlist(product.id);
                        }}
                        aria-label="Toggle wishlist"
                        className="absolute top-2 right-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#1a1005] shadow"
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            liked ? "fill-red-600 text-red-600" : ""
                          }`}
                        />
                      </button>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain p-1.5"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <Link to={`/product/${product.id}`}>
                          <h3 className="mt-2 line-clamp-2 text-xs font-bold leading-snug text-[#1a1005] hover:text-[#9e6d1c] sm:text-base">
                            {product.name}
                          </h3>
                        </Link>
                        <div className="mt-1 flex items-center gap-1 text-xs font-semibold text-[#3f2c12]">
                          <Star className="h-3.5 w-3.5 fill-[#e6b34c] text-[#e6b34c]" />
                          <span>{product.rating}</span>
                          <span className="text-[#7d7061]">
                            ({product.reviewsCount})
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-base font-extrabold text-[#b84a14] sm:text-lg">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>
                          <span className="text-xs text-[#7d7061] line-through">
                            ₹{product.mrp.toLocaleString("en-IN")}
                          </span>
                        </div>

                        <button
                          type="button"
                          disabled={!product.inStock}
                          onClick={() => addToCart(product, 1)}
                          className="gold-pill-gradient inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold text-[#1a1005] shadow transition active:scale-95 disabled:opacity-50 sm:px-4 sm:py-2 sm:text-xs"
                        >
                          <ShoppingCart className="h-3.5 w-3.5 stroke-[2.3]" />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
