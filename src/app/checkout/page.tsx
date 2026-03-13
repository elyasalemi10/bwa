"use client";

import { Suspense, useState, useMemo, useCallback, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import {
  Minus,
  Plus,
  Trash2,
  ArrowLeft,
  Lock,
  Download,
  Merge,
  Check,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { useCart, type CartItem } from "@/lib/cart-context";

/* ─── Selection param decoder ─── */

function decodeSelection(param: string | null): CartItem[] | null {
  if (!param) return null;
  try {
    const decoded = JSON.parse(atob(param));
    return (
      decoded as {
        i: number;
        b: string;
        n: string;
        p: number;
        q: number;
        m: string;
      }[]
    ).map((d) => ({
      id: d.i,
      brand: d.b,
      name: d.n,
      price: d.p,
      quantity: d.q,
      image: d.m,
    }));
  } catch {
    return null;
  }
}

/* ─── Page (wrapped in Suspense for useSearchParams) ─── */

export default function CheckoutPage() {
  return (
    <Suspense>
      <CheckoutInner />
    </Suspense>
  );
}

function CheckoutInner() {
  const searchParams = useSearchParams();
  const initialSelection = useMemo(
    () => decodeSelection(searchParams.get("selection")),
    [searchParams]
  );

  const isSelectionMode = initialSelection !== null;

  // Mutable selection items (so user can adjust qty / remove)
  const [selectionItems, setSelectionItems] = useState<CartItem[]>(
    initialSelection ?? []
  );

  // Merge button animation state
  const [merged, setMerged] = useState(false);
  const mergeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (mergeTimer.current) clearTimeout(mergeTimer.current);
    };
  }, []);

  const {
    items: cartItems,
    totalItems: cartTotalItems,
    totalPrice: cartTotalPrice,
    updateQuantity,
    removeItem,
    addItem,
  } = useCart();

  // Choose which items to display
  const items = isSelectionMode ? selectionItems : cartItems;
  const totalItems = isSelectionMode
    ? selectionItems.reduce((sum, i) => sum + i.quantity, 0)
    : cartTotalItems;
  const totalPrice = isSelectionMode
    ? selectionItems.reduce((sum, i) => sum + i.price * i.quantity, 0)
    : cartTotalPrice;

  const [generating, setGenerating] = useState(false);

  const handleDownloadPDF = async () => {
    setGenerating(true);
    try {
      const { downloadSelectionSheet } = await import(
        "@/lib/pdf/download-selection-sheet"
      );
      await downloadSelectionSheet(items);
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      setGenerating(false);
    }
  };

  /* ─── Selection mode helpers ─── */

  const updateSelectionQty = useCallback((id: number, qty: number) => {
    if (qty <= 0) {
      setSelectionItems((prev) => prev.filter((i) => i.id !== id));
    } else {
      setSelectionItems((prev) =>
        prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i))
      );
    }
  }, []);

  const removeSelectionItem = useCallback((id: number) => {
    setSelectionItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const mergeAllWithCart = useCallback(() => {
    for (const item of selectionItems) {
      addItem(
        {
          id: item.id,
          brand: item.brand,
          name: item.name,
          price: item.price,
          image: item.image,
        },
        item.quantity
      );
    }
    setMerged(true);
    if (mergeTimer.current) clearTimeout(mergeTimer.current);
    mergeTimer.current = setTimeout(() => setMerged(false), 2500);
  }, [selectionItems, addItem]);

  const shipping: number = 0;
  const tax = totalPrice * 0.1; // 10% GST
  const orderTotal = totalPrice + shipping + tax;

  if (items.length === 0) {
    return (
      <section className="py-20">
        <Container>
          <div className="mx-auto max-w-lg text-center">
            <h1
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              className="text-4xl uppercase tracking-tight text-black"
            >
              {isSelectionMode
                ? "Selection is Empty"
                : "Your Cart is Empty"}
            </h1>
            <p className="mt-3 text-neutral-500">
              {isSelectionMode
                ? "All items have been removed from this selection."
                : "Looks like you haven\u0027t added anything yet."}
            </p>
            <a
              href="/"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              <ArrowLeft size={16} />
              Continue Shopping
            </a>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-10 lg:py-16">
      <Container>
        <h1
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          className="text-3xl uppercase tracking-tight text-black sm:text-4xl"
        >
          {isSelectionMode ? "Product Selection" : "Checkout"} ({totalItems}{" "}
          {totalItems === 1 ? "item" : "items"})
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
          {/* ─── Left: Items ─── */}
          <div className="lg:col-span-2">
            {/* Table header */}
            <div className="hidden grid-cols-[1fr_120px_120px_40px] gap-4 border-b border-neutral-200 pb-3 text-xs font-semibold uppercase tracking-wider text-neutral-400 sm:grid">
              <span>Product</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Total</span>
              <span />
            </div>

            <div className="divide-y divide-neutral-200">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[80px_1fr] gap-4 py-5 sm:grid-cols-[80px_1fr_120px_120px_40px] sm:items-center"
                >
                  {/* Image */}
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-neutral-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  {/* Name / Brand */}
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-black">
                      {item.brand}
                    </p>
                    <p className="mt-0.5 text-sm leading-snug text-neutral-500 line-clamp-2">
                      {item.name}
                    </p>
                    <p className="mt-1 text-sm font-medium text-black sm:hidden">
                      $
                      {item.price.toLocaleString("en-AU", {
                        minimumFractionDigits: 2,
                      })}
                    </p>
                  </div>

                  {/* Quantity */}
                  <div className="col-span-2 flex items-center gap-3 sm:col-span-1 sm:justify-center">
                    <button
                      onClick={() =>
                        isSelectionMode
                          ? updateSelectionQty(item.id, item.quantity - 1)
                          : updateQuantity(item.id, item.quantity - 1)
                      }
                      aria-label="Decrease quantity"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 text-neutral-500 transition-colors hover:border-black hover:text-black cursor-pointer"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        isSelectionMode
                          ? updateSelectionQty(item.id, item.quantity + 1)
                          : updateQuantity(item.id, item.quantity + 1)
                      }
                      aria-label="Increase quantity"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 text-neutral-500 transition-colors hover:border-black hover:text-black cursor-pointer"
                    >
                      <Plus size={14} />
                    </button>
                    {/* Mobile remove */}
                    <button
                      onClick={() =>
                        isSelectionMode
                          ? removeSelectionItem(item.id)
                          : removeItem(item.id)
                      }
                      aria-label="Remove item"
                      className="ml-auto text-neutral-400 transition-colors hover:text-red-500 cursor-pointer sm:hidden"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* Line total */}
                  <p className="hidden text-right text-sm font-bold text-black sm:block">
                    $
                    {(item.price * item.quantity).toLocaleString("en-AU", {
                      minimumFractionDigits: 2,
                    })}
                  </p>

                  {/* Remove */}
                  <button
                    onClick={() =>
                      isSelectionMode
                        ? removeSelectionItem(item.id)
                        : removeItem(item.id)
                    }
                    aria-label="Remove item"
                    className="hidden text-neutral-400 transition-colors hover:text-red-500 cursor-pointer sm:block"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <a
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-black"
              >
                <ArrowLeft size={16} />
                Continue Shopping
              </a>
            </div>
          </div>

          {/* ─── Right: Order Summary ─── */}
          <div>
            <div className="rounded-lg border border-neutral-200 bg-white p-6">
              <h2
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                className="text-xl uppercase tracking-tight text-black"
              >
                Order Summary
              </h2>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">
                    Subtotal ({totalItems}{" "}
                    {totalItems === 1 ? "item" : "items"})
                  </span>
                  <span className="font-medium text-black">
                    $
                    {totalPrice.toLocaleString("en-AU", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Shipping</span>
                  <span className="font-medium text-black">
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">GST (10%)</span>
                  <span className="font-medium text-black">
                    $
                    {tax.toLocaleString("en-AU", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>

              <div className="mt-5 border-t border-neutral-200 pt-4">
                <div className="flex justify-between">
                  <span className="text-base font-bold text-black">
                    Total
                  </span>
                  <span className="text-lg font-bold text-black">
                    $
                    {orderTotal.toLocaleString("en-AU", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>

              {/* Selection mode: Merge with Cart */}
              {isSelectionMode && (
                <button
                  onClick={mergeAllWithCart}
                  className={`mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full border-2 text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                    merged
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "border-black bg-white text-black hover:bg-neutral-100"
                  }`}
                >
                  {merged ? (
                    <>
                      <Check size={16} strokeWidth={3} />
                      Merged!
                    </>
                  ) : (
                    <>
                      <Merge size={14} />
                      Add All to Cart
                    </>
                  )}
                </button>
              )}

              {/* Cart mode: Download Selection Sheet */}
              {!isSelectionMode && (
                <button
                  onClick={handleDownloadPDF}
                  disabled={generating}
                  className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-black bg-white text-sm font-semibold tracking-wide text-black transition-colors hover:bg-neutral-100 disabled:cursor-wait disabled:opacity-60 cursor-pointer"
                >
                  <Download size={14} />
                  {generating
                    ? "Generating..."
                    : "Download Selection Sheet"}
                </button>
              )}

              <button
                disabled
                className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-black text-sm font-semibold tracking-wide text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Lock size={14} />
                Pay with Stripe
              </button>
              <p className="mt-3 text-center text-xs text-neutral-400">
                Stripe checkout coming soon.
              </p>
            </div>

            {/* Promo code */}
            <div className="mt-4 rounded-lg border border-neutral-200 bg-white p-6">
              <h3 className="text-sm font-semibold text-black">
                Promo Code
              </h3>
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  placeholder="Enter code"
                  className="flex-1 rounded-md border border-neutral-300 px-4 py-2.5 text-sm text-black placeholder:text-neutral-400 outline-none focus:border-black"
                />
                <button className="rounded-md bg-neutral-100 px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200 cursor-pointer">
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
