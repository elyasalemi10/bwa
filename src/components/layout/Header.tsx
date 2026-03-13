"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  MapPin,
  RotateCcw,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { brand } from "@/lib/brand";
import { useCart } from "@/lib/cart-context";
import {
  utilityLinks,
  categoryNavLinks,
  type CategoryNavLink,
} from "@/lib/data";

function DropdownContent({ link }: { link: CategoryNavLink }) {
  return (
    <div className="flex">
      <div className="flex flex-1 gap-12 px-7 py-6">
        {link.subcategories!.map((group) => (
          <div key={group.heading} className="min-w-[140px]">
            <h3
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              className="mb-3 text-base uppercase tracking-wide text-black"
            >
              {group.heading}
            </h3>
            <ul className="space-y-2">
              {group.links.map((sub) => (
                <li key={sub.label}>
                  <a
                    href={sub.href}
                    className="text-sm text-neutral-500 transition-colors hover:text-black"
                  >
                    {sub.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {link.promoImage && (
        <a
          href={link.href}
          className="group/promo relative hidden w-52 shrink-0 overflow-hidden lg:block"
        >
          <Image
            src={link.promoImage}
            alt={link.promoLabel || ""}
            fill
            className="object-cover transition-transform duration-500 group-hover/promo:scale-105"
            sizes="208px"
          />
          <div className="absolute inset-0 bg-black/40" />
          <span
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            className="absolute bottom-3 left-4 text-sm uppercase tracking-wider text-white"
          >
            {link.promoLabel}
          </span>
        </a>
      )}
    </div>
  );
}

export default function Header() {
  const { totalItems, toggleCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openDropdown = (label: string) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setActiveDropdown(label);
  };

  const scheduleClose = () => {
    closeTimeout.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 80);
  };

  const activeLink = categoryNavLinks.find(
    (l) => l.label === activeDropdown && l.subcategories
  );

  return (
    <header className="relative z-50">
      {/* ===== Tier 1: Utility Bar ===== */}
      <div className="hidden bg-neutral-100 lg:block">
        <Container>
          <div className="flex h-9 items-center justify-between text-xs">
            <nav
              className="flex items-center gap-5"
              aria-label="Utility navigation"
            >
              {utilityLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-neutral-600 transition-colors hover:text-black"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-1.5 text-neutral-600">
              <MapPin size={13} />
              <span>Your store: {brand.locations.sale.label}</span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.highgrovebathrooms.com.au/bathroom-planner"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-black bg-white px-4 py-1 text-xs font-semibold text-black transition-colors hover:bg-black hover:text-white"
              >
                Design your 3D Bathroom
              </a>
              <a
                href="#"
                className="rounded-full bg-black px-4 py-1 text-xs font-semibold text-white transition-colors hover:bg-neutral-800"
              >
                Find A Store
              </a>
            </div>
          </div>
        </Container>
      </div>

      {/* ===== Tier 2: Logo / Search / Icons ===== */}
      <div className="bg-black">
        <Container>
          <div className="flex h-14 items-center gap-4 lg:h-16">
            <button
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="text-white lg:hidden cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <a
              href="/"
              className="relative h-9 w-28 shrink-0 lg:h-11 lg:w-36"
            >
              <Image
                src={brand.logo}
                alt={brand.name}
                fill
                className="object-contain object-left"
                priority
              />
            </a>

            <div className="mx-4 hidden flex-1 lg:block lg:max-w-2xl">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search entire store here..."
                  className="w-full rounded-md border border-neutral-600 bg-neutral-900 py-2.5 pl-4 pr-11 text-sm text-white placeholder:text-neutral-400 outline-none transition-colors focus:border-white"
                />
                <button
                  aria-label="Search"
                  className="absolute right-0 top-0 flex h-full w-11 items-center justify-center text-neutral-400 hover:text-white cursor-pointer"
                >
                  <Search size={18} />
                </button>
              </div>
            </div>

            <div className="ml-auto flex items-center">
              <button
                aria-label="Search"
                className="p-2 text-white lg:hidden cursor-pointer"
              >
                <Search size={20} />
              </button>

              <a
                href="#"
                className="hidden items-center gap-1.5 border-r border-neutral-600 pr-4 text-xs font-medium text-neutral-300 transition-colors hover:text-white lg:flex"
              >
                <RotateCcw size={14} />
                Recently Viewed
              </a>

              <a
                href="#"
                aria-label="Account"
                className="hidden p-3 text-neutral-300 transition-colors hover:text-white lg:block cursor-pointer"
              >
                <User size={20} />
              </a>

              <a
                href="#"
                aria-label="Wishlist"
                className="hidden p-3 text-neutral-300 transition-colors hover:text-white lg:block cursor-pointer"
              >
                <Heart size={20} />
              </a>

              <button
                onClick={toggleCart}
                aria-label="Cart"
                className="relative p-3 text-neutral-300 transition-colors hover:text-white cursor-pointer"
              >
                <ShoppingBag size={20} />
                <span className="absolute top-1 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-bold text-black">
                  {totalItems}
                </span>
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* ===== Tier 3: Category Nav ===== */}
      <div
        ref={navRef}
        className="relative hidden border-b border-neutral-200 bg-white lg:block"
      >
        <Container>
          <nav
            className="flex h-11 items-center justify-between"
            aria-label="Category navigation"
          >
            {categoryNavLinks.map((link) => {
              const hasDropdown = !!link.subcategories;
              const isActive = activeDropdown === link.label;
              return (
                <div
                  key={link.label}
                  className="relative flex h-full items-center"
                  onMouseEnter={() =>
                    hasDropdown
                      ? openDropdown(link.label)
                      : scheduleClose()
                  }
                  onMouseLeave={scheduleClose}
                >
                  <a
                    href={link.href}
                    className={`relative whitespace-nowrap px-2 py-1 text-sm font-medium transition-colors ${
                      link.highlight
                        ? "text-red-600 hover:text-red-500"
                        : "text-black hover:text-neutral-500"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-3 left-0 h-px w-0 transition-all duration-300 ${
                        isActive ? "w-full" : ""
                      } ${
                        link.highlight ? "bg-red-600" : "bg-neutral-300"
                      }`}
                    />
                  </a>
                </div>
              );
            })}
          </nav>
        </Container>

        {activeLink && (
          <div
            className="absolute left-0 right-0 top-full z-50"
            onMouseEnter={() => openDropdown(activeLink.label)}
            onMouseLeave={scheduleClose}
          >
            <div className="border-t border-neutral-200 bg-white shadow-lg">
              <Container>
                <DropdownContent link={activeLink} />
              </Container>
            </div>
          </div>
        )}
      </div>

      {/* ===== Mobile Menu ===== */}
      <div
        className={`fixed inset-0 top-14 z-40 bg-white transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full overflow-y-auto">
          <div className="border-b border-neutral-200 p-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search entire store here..."
                className="w-full rounded-md border border-neutral-300 py-2.5 pl-4 pr-11 text-sm text-black placeholder:text-neutral-400 outline-none focus:border-black"
              />
              <button
                aria-label="Search"
                className="absolute right-0 top-0 flex h-full w-11 items-center justify-center text-neutral-500 cursor-pointer"
              >
                <Search size={18} />
              </button>
            </div>
          </div>

          <nav
            className="border-b border-neutral-200 p-4"
            aria-label="Mobile category navigation"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Categories
            </p>
            <div className="flex flex-col gap-0.5">
              {categoryNavLinks.map((link) => (
                <div key={link.label}>
                  <button
                    onClick={() => {
                      if (link.subcategories) {
                        setExpandedMobile(
                          expandedMobile === link.label
                            ? null
                            : link.label
                        );
                      } else {
                        setMobileOpen(false);
                      }
                    }}
                    className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                      link.highlight
                        ? "text-red-600"
                        : "text-black hover:bg-neutral-100"
                    }`}
                  >
                    {link.label}
                    {link.subcategories && (
                      <span
                        className={`text-xs text-neutral-400 transition-transform duration-200 ${
                          expandedMobile === link.label ? "rotate-90" : ""
                        }`}
                      >
                        ▸
                      </span>
                    )}
                  </button>

                  {link.subcategories &&
                    expandedMobile === link.label && (
                      <div className="ml-3 border-l border-neutral-200 pl-3 pb-2">
                        {link.subcategories.map((group) => (
                          <div key={group.heading} className="mt-2">
                            <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                              {group.heading}
                            </p>
                            {group.links.map((sub) => (
                              <a
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-md px-3 py-2 text-sm text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-black"
                              >
                                {sub.label}
                              </a>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                </div>
              ))}
            </div>
          </nav>

          <nav className="p-4" aria-label="Mobile utility navigation">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Info
            </p>
            <div className="flex flex-col gap-1">
              {utilityLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-black"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="border-t border-neutral-200 p-4">
            <a
              href="https://www.highgrovebathrooms.com.au/bathroom-planner"
              target="_blank"
              rel="noopener noreferrer"
              className="mb-4 block w-full rounded-full border-2 border-black bg-white px-5 py-2.5 text-center text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
            >
              Design your 3D Bathroom
            </a>
            <div className="flex items-center gap-2 text-sm text-neutral-500">
              <MapPin size={14} />
              <span>Your store: {brand.locations.sale.label}</span>
            </div>
            <a
              href="#"
              className="mt-3 inline-block rounded-full bg-black px-5 py-2 text-xs font-semibold text-white"
            >
              Find A Store
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
