import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function StoryPage() {
  return (
    <div className="min-h-screen bg-[#0c0703] px-4 py-10 text-[#faf6ed] sm:px-6">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#e6b34c]">
          Our Heritage
        </p>
        <h1 className="mt-2 font-serif-luxury text-3xl font-bold text-white sm:text-4xl">
          The Journey of <span className="gold-gradient-text">TURIYA</span>
        </h1>
        <p className="mt-2 font-serif-luxury text-base italic text-[#e6b34c]">
          Crafted for Generations
        </p>

        <div className="mt-6 overflow-hidden rounded-3xl border border-[#e6b34c]/35">
          <img
            src="/images/story-purity.png"
            alt="Turiya Heritage"
            className="max-h-96 w-full object-cover"
          />
        </div>

        <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#dfd2bc] sm:text-base">
          <p>
            Turiya was founded with a simple yet profound purpose: to preserve
            and celebrate India&apos;s living heritage—bringing together the
            sacred craftsmanship of Etikoppaka wooden toys, the purity of
            farm-direct organic groceries, and the grace of traditional handloom
            clothing.
          </p>
          <p>
            Every wooden Ganesha idol and couple doll in our collection is
            hand-turned by fourth-generation artisans in Andhra Pradesh using
            non-toxic vegetable dyes and beeswax. Every grain and oil in our
            grocery combos is sourced directly from trusted rural farmers.
          </p>
        </div>

        <Link
          to="/shop"
          className="gold-pill-gradient mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-[#1a1005]"
        >
          Explore Our Collection <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
