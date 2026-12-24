import { Link } from "react-router-dom";
import { ArrowRight, LayoutGrid, Shirt, ShoppingCart } from "lucide-react";
import { CATEGORIES } from "../data/turiyaData";
import { RevealOnScroll } from "../components/RevealOnScroll";

function CategoryIcon({ id }: { id: string }) {
  if (id === "groceries") {
    return <ShoppingCart className="h-7 w-7 text-[#4d2c0b] stroke-[2.2]" />;
  }
  if (id === "clothing") {
    return <Shirt className="h-7 w-7 text-[#4d2c0b] stroke-[2.2]" />;
  }
  // Wooden rocking horse / craft icon
  return (
    <svg
      className="h-7 w-7 text-[#4d2c0b]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 17c3 2.5 11 2.5 14 0" />
      <path d="M8 17l1-5h6l2 5" />
      <path d="M15 12l2-4 2 1-1 3" />
      <path d="M9 12L7 9" />
    </svg>
  );
}

export function CategoriesPage() {
  return (
    <div className="min-h-screen bg-[#0c0703] px-3.5 py-5 text-[#faf6ed] sm:px-6 sm:py-8">
      <div className="mx-auto max-w-5xl">
        {/* Title Banner matching image copy.png */}
        <div className="mb-6 flex items-center justify-center gap-2.5">
          <LayoutGrid className="h-6 w-6 text-[#f3c861]" />
          <h1 className="font-serif-luxury text-2xl font-bold text-[#f9e28c] sm:text-3xl">
            Categories
          </h1>
        </div>

        <div className="space-y-5">
          {CATEGORIES.map((cat, idx) => (
            <RevealOnScroll key={cat.id} delayMs={idx * 110} variant="up">
              <Link
                to={`/shop?cat=${cat.id}`}
                className="group relative flex min-h-[190px] items-center overflow-hidden rounded-2xl border-2 border-[#e6b34c]/70 bg-white shadow-xl transition hover:-translate-y-0.5 hover:shadow-2xl sm:min-h-[250px]"
              >
                {/* Full Background Image */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 h-full w-full object-cover object-right transition duration-500 group-hover:scale-105"
                />

                {/* Warm Cream Gradient Scrim for Left Text Clarity */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#fffdf7] via-[#f9eed7]/95 via-45% to-transparent sm:via-42%" />

                {/* Left Text Content */}
                <div className="relative z-10 flex w-[60%] flex-col justify-between p-4 sm:w-[48%] sm:p-8">
                  <div>
                    <CategoryIcon id={cat.id} />
                    <h2 className="mt-2 font-serif-luxury text-xl font-bold leading-tight text-[#1c1104] sm:text-3xl">
                      {cat.name}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4f381b] sm:text-sm">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1005] px-4 py-2 text-xs font-bold text-[#f9e28c] shadow transition group-hover:bg-[#321e0a] sm:px-5 sm:py-2.5 sm:text-sm">
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
}
