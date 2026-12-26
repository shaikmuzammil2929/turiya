import { Link } from "react-router-dom";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { useStore } from "../context/StoreContext";

export function Footer() {
  const { openChat, siteSettings } = useStore();
  return (
    <footer className="border-t border-[#e6b34c]/25 bg-[#090502] pb-28 pt-12 text-[#d9ccb4] lg:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block">
              <img
                src={siteSettings.logo || "/turiya-logo.png"}
                alt="Turiya"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-1 font-serif-luxury text-xs italic text-[#e6b34c]">
              {siteSettings.tagline || "Crafted for Generations"}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#bfb199]">
              Delivering authentic Etikoppaka wooden crafts, farm-fresh organic
              groceries, and timeless handloom clothing directly from artisans
              and rural growers to your home.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={openChat}
                aria-label="Live Support Chat"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e6b34c]/30 bg-[#170f07] text-[#f3c861] transition hover:border-[#e6b34c] hover:scale-105"
              >
                <MessageSquare className="h-5 w-5" />
              </button>
              <a
                href={siteSettings.instagramUrl || "https://instagram.com"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e6b34c]/30 bg-[#170f07] text-[#f3c861] transition hover:border-[#e6b34c] hover:scale-105"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={siteSettings.facebookUrl || "https://facebook.com"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e6b34c]/30 bg-[#170f07] text-[#f3c861] transition hover:border-[#e6b34c] hover:scale-105"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#f3c861]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition hover:text-[#f3c861]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/categories"
                  className="transition hover:text-[#f3c861]"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition hover:text-[#f3c861]">
                  Shop Now
                </Link>
              </li>
              <li>
                <Link to="/orders" className="transition hover:text-[#f3c861]">
                  My Orders
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition hover:text-[#f3c861]">
                  Your Cart
                </Link>
              </li>
              <li>
                <Link to="/account" className="transition hover:text-[#f3c861]">
                  Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#f3c861]">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/shop?cat=groceries"
                  className="transition hover:text-[#f3c861]"
                >
                  Daily Organic Groceries
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?cat=wooden"
                  className="transition hover:text-[#f3c861]"
                >
                  Etikoppaka Wooden Toys
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?cat=clothing"
                  className="transition hover:text-[#f3c861]"
                >
                  Handloom Cotton Sarees
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?cat=clothing"
                  className="transition hover:text-[#f3c861]"
                >
                  Women&apos;s Ethnic Kurtas
                </Link>
              </li>
              <li>
                <Link
                  to="/product/wooden-storage-jar-set"
                  className="transition hover:text-[#f3c861]"
                >
                  Wooden Storage Jars
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#f3c861]">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e6b34c]" />
                <span>{siteSettings.footerAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#e6b34c]" />
                <span>{siteSettings.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#e6b34c]" />
                <a
                  href={`mailto:${siteSettings.supportEmail}`}
                  className="transition hover:text-[#f3c861]"
                >
                  {siteSettings.supportEmail}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="h-4 w-4 shrink-0 text-[#e6b34c]" />
                <button
                  type="button"
                  onClick={openChat}
                  className="font-semibold text-[#f3c861] transition hover:underline"
                >
                  Chat Now
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Developed by CODTECH IT SOLUTIONS */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#e6b34c]/20 pt-6 text-center text-xs text-[#9c8e77] sm:flex-row sm:text-left">
          <p>{siteSettings.copyrightText}</p>

          <p>
            Developed by{" "}
            <a
              href="https://www.codtechitsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold tracking-wide text-[#f3c861] underline decoration-[#e6b34c]/50 underline-offset-4 transition hover:text-[#ffe494]"
            >
              CODTECH IT SOLUTIONS
            </a>
          </p>

          <div className="flex items-center gap-4">
            <Link to="/policy/terms" className="transition hover:text-[#f3c861]">
              Terms &amp; Conditions &amp; Refund Policy
            </Link>
            <Link to="/policy/privacy" className="transition hover:text-[#f3c861]">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
