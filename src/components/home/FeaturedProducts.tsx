"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { Heart, Minus, Plus, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import { useCart } from "@/lib/cart-context";
import { products } from "@/lib/data";

function ProductCard({ product }: { product: (typeof products)[number] }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { addItem } = useCart();

  useEffect(() => {
    return () => {
      if (addedTimer.current) clearTimeout(addedTimer.current);
    };
  }, []);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(
      {
        id: product.id,
        brand: product.brand,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      qty
    );
    setQty(1);
    setAdded(true);
    if (addedTimer.current) clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => setAdded(false), 2000);
  };

  return (
    <article className="flex h-full w-full flex-col border border-neutral-200 bg-white">
      <div className="group/img relative aspect-square overflow-hidden bg-white">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover pointer-events-none select-none transition-transform duration-500 group-hover/img:scale-105"
          sizes="(max-width: 768px) 50vw, 25vw"
          draggable={false}
        />
        {product.badge && (
          <span className="absolute top-3 right-3 rounded-full bg-[#6ab070] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-md">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-3 pt-3 pb-3 sm:px-5 sm:pt-5 sm:pb-5">
        <h3 className="text-sm font-bold uppercase tracking-wide text-black">
          {product.brand}
        </h3>
        <p className="mt-1 flex-1 text-sm leading-snug text-neutral-500">
          {product.name}
        </p>

        <p className="mt-2 text-sm font-bold text-black sm:mt-4 sm:text-base">
          ${product.price.toLocaleString("en-AU", { minimumFractionDigits: 2 })}
        </p>

        <div className="mt-3 flex gap-1.5">
          {product.swatches.map((color, i) => (
            <button
              key={i}
              aria-label={`Color option ${i + 1}`}
              className="h-5 w-5 rounded-full border border-neutral-300 cursor-pointer transition-transform hover:scale-110"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        <div className="mt-3 flex items-center gap-2 sm:mt-5 sm:gap-3">
          <div className="flex h-9 items-center gap-1 rounded-full border border-neutral-300 px-1.5 sm:h-11 sm:px-2">
            <button
              onClick={(e) => { e.stopPropagation(); setQty((q) => Math.max(1, q - 1)); }}
              aria-label="Decrease quantity"
              className="flex h-7 w-7 items-center justify-center text-neutral-500 hover:text-black cursor-pointer"
            >
              <Minus size={14} />
            </button>
            <span className="w-5 text-center text-sm font-medium text-black">
              {qty}
            </span>
            <button
              onClick={(e) => { e.stopPropagation(); setQty((q) => q + 1); }}
              aria-label="Increase quantity"
              className="flex h-7 w-7 items-center justify-center text-neutral-500 hover:text-black cursor-pointer"
            >
              <Plus size={14} />
            </button>
          </div>
          <button
            onClick={handleAdd}
            className={`flex h-9 flex-1 items-center justify-center gap-1 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer sm:h-11 sm:gap-1.5 sm:text-sm ${
              added
                ? "bg-emerald-500 text-white"
                : "bg-black text-white hover:bg-neutral-800"
            }`}
          >
            {added ? (
              <>
                <Check size={16} strokeWidth={3} />
                Added!
              </>
            ) : (
              "Add to Cart"
            )}
          </button>
        </div>

        <button
          aria-label="Add to wishlist"
          className="mt-3 hidden h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-400 transition-colors hover:bg-neutral-200 hover:text-black cursor-pointer sm:flex"
        >
          <Heart size={18} />
        </button>
      </div>
    </article>
  );
}

const pageA = products.slice(0, 4);
const pageB = products.slice(4, 8);
const realPages = [pageA, pageB];

/*
 * Infinite loop: [cloneLast, ...realPages, cloneFirst]
 *   Index 0: pageB (clone of last)
 *   Index 1: pageA (real)
 *   Index 2: pageB (real)
 *   Index 3: pageA (clone of first)
 *
 * Start at index 1.
 * Going right past index 2 → land on 3 → silently jump to 1.
 * Going left past index 1 → land on 0 → silently jump to 2.
 */
const allSlides = [pageB, ...realPages, pageA];
const REAL_COUNT = realPages.length;

export default function FeaturedProducts() {
  const idxRef = useRef(1);
  const [activeDot, setActiveDot] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const isTransitioning = useRef(false);
  const dragging = useRef(false);
  const startX = useRef(0);
  const dragDelta = useRef(0);
  const hovered = useRef(false);
  const autoTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const applyTransform = useCallback((i: number, animate: boolean) => {
    if (!trackRef.current) return;
    trackRef.current.style.transition = animate
      ? "transform 500ms cubic-bezier(0.25, 1, 0.5, 1)"
      : "none";
    trackRef.current.style.transform = `translateX(-${i * 100}%)`;
  }, []);

  const getRealPage = useCallback((i: number) => {
    // Map slide index to real page index (0 or 1)
    return ((i - 1) % REAL_COUNT + REAL_COUNT) % REAL_COUNT;
  }, []);

  const goTo = useCallback(
    (newIdx: number) => {
      if (isTransitioning.current) return;
      isTransitioning.current = true;
      idxRef.current = newIdx;
      setActiveDot(getRealPage(newIdx));
      applyTransform(newIdx, true);
    },
    [applyTransform, getRealPage]
  );

  const onTransitionEnd = useCallback(() => {
    const i = idxRef.current;
    const needsJump = i === 0 || i === allSlides.length - 1;

    if (needsJump) {
      const jumpTo = i === 0 ? REAL_COUNT : 1;
      idxRef.current = jumpTo;

      // Batch into a single paint frame to prevent flash:
      // 1. Kill the transition
      // 2. Force reflow so the browser commits "no transition"
      // 3. Set the new position — browser sees it as instant
      requestAnimationFrame(() => {
        if (!trackRef.current) return;
        trackRef.current.style.transition = "none";
        // Force reflow — the browser must process transition:none before we move
        void trackRef.current.offsetHeight;
        trackRef.current.style.transform = `translateX(-${jumpTo * 100}%)`;
        // Allow next interaction on the following frame
        requestAnimationFrame(() => {
          isTransitioning.current = false;
        });
      });
    } else {
      isTransitioning.current = false;
    }
  }, []);

  const goNext = useCallback(() => {
    goTo(idxRef.current + 1);
  }, [goTo]);

  // Auto-scroll every 3 seconds when not hovered and not mid-transition
  const startAutoScroll = useCallback(() => {
    if (autoTimer.current) clearInterval(autoTimer.current);
    autoTimer.current = setInterval(() => {
      if (!hovered.current && !dragging.current && !isTransitioning.current) {
        goNext();
      }
    }, 3000);
  }, [goNext]);

  useEffect(() => {
    applyTransform(1, false);
    startAutoScroll();
    return () => {
      if (autoTimer.current) clearInterval(autoTimer.current);
    };
  }, [applyTransform, startAutoScroll]);

  const onMouseEnter = useCallback(() => {
    hovered.current = true;
  }, []);

  const onMouseLeave = useCallback(() => {
    hovered.current = false;
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (isTransitioning.current) return;
      dragging.current = true;
      startX.current = e.clientX;
      dragDelta.current = 0;
      applyTransform(idxRef.current, false);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [applyTransform]
  );

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragging.current || !trackRef.current) return;
    dragDelta.current = e.clientX - startX.current;
    const containerW = trackRef.current.parentElement?.offsetWidth || 1;
    const pct = (dragDelta.current / containerW) * 100;
    trackRef.current.style.transition = "none";
    trackRef.current.style.transform = `translateX(calc(-${idxRef.current * 100}% + ${pct}%))`;
  }, []);

  const onPointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging.current) return;
      dragging.current = false;
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);

      const containerW = trackRef.current?.parentElement?.offsetWidth || 1;
      const pct = (dragDelta.current / containerW) * 100;

      if (pct < -12) {
        goTo(idxRef.current + 1);
      } else if (pct > 12) {
        goTo(idxRef.current - 1);
      } else {
        goTo(idxRef.current);
      }

      // Reset auto-scroll timer after interaction
      startAutoScroll();
    },
    [goTo, startAutoScroll]
  );

  return (
    <section id="shop" className="bg-neutral-50 py-10 lg:py-14">
      <Container>
        <div className="text-center">
          <h2
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            className="text-3xl uppercase tracking-tight text-black sm:text-4xl lg:text-5xl"
          >
            What&apos;s New
          </h2>
          <p className="mt-2 text-base text-neutral-500">
            The Best In Bathroom Renovations
          </p>
        </div>

        <div
          className="mt-8 overflow-hidden select-none touch-pan-y"
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
          <div
            ref={trackRef}
            className="flex"
            onTransitionEnd={onTransitionEnd}
          >
            {allSlides.map((pageProducts, pageIdx) => (
              <div
                key={pageIdx}
                className="grid w-full shrink-0 grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-4 lg:gap-5"
              >
                {pageProducts.map((product, pIdx) => (
                  <div key={`${pageIdx}-${pIdx}`} className="min-w-0">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Page dots */}
        <div className="mt-8 flex items-center justify-center gap-3">
          {realPages.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                goTo(i + 1);
                startAutoScroll();
              }}
              aria-label={`Go to page ${i + 1}`}
              className={`h-3 w-3 rounded-full transition-colors cursor-pointer ${
                i === activeDot ? "bg-black" : "bg-neutral-300"
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
