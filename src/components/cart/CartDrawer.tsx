"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag, Download } from "lucide-react";
import { useCart } from "@/lib/cart-context";

function CartItemRow({
  item,
}: {
  item: { id: number; brand: string; name: string; price: number; image: string; quantity: number };
}) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-3 py-4 sm:gap-4">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-neutral-100 sm:h-24 sm:w-24">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="96px"
        />
      </div>

      <div className="flex flex-1 flex-col">
        <p className="text-xs font-bold uppercase tracking-wide text-black">
          {item.brand}
        </p>
        <p className="mt-0.5 text-sm leading-snug text-neutral-500 line-clamp-2">
          {item.name}
        </p>
        <p className="mt-1 text-sm font-bold text-black">
          ${item.price.toLocaleString("en-AU", { minimumFractionDigits: 2 })}
        </p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              aria-label="Decrease quantity"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 text-neutral-500 transition-colors hover:border-black hover:text-black cursor-pointer"
            >
              <Minus size={14} />
            </button>
            <span className="w-5 text-center text-sm font-medium">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label="Increase quantity"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 text-neutral-500 transition-colors hover:border-black hover:text-black cursor-pointer"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            onClick={() => removeItem(item.id)}
            aria-label="Remove item"
            className="text-neutral-400 transition-colors hover:text-red-500 cursor-pointer"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CartDrawer() {
  const { items, isOpen, closeCart, totalItems, totalPrice, clearCart } =
    useCart();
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

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <h2
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            className="text-2xl uppercase tracking-tight text-black"
          >
            Your Cart ({totalItems})
          </h2>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="text-neutral-400 transition-colors hover:text-black cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        {/* Items */}
        <div className="no-scrollbar flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <ShoppingBag size={48} className="text-neutral-300" />
              <p className="mt-4 text-lg font-medium text-neutral-400">
                Your cart is empty
              </p>
              <p className="mt-1 text-sm text-neutral-400">
                Add items to get started.
              </p>
              <button
                onClick={closeCart}
                className="mt-6 rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="divide-y divide-neutral-200">
              {items.map((item) => (
                <CartItemRow key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-neutral-200 px-6 py-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-500">Subtotal</span>
              <span className="text-lg font-bold text-black">
                ${totalPrice.toLocaleString("en-AU", { minimumFractionDigits: 2 })}
              </span>
            </div>
            <p className="mt-1 text-xs text-neutral-400">
              Shipping & taxes calculated at checkout.
            </p>

            <button
              onClick={handleDownloadPDF}
              disabled={generating}
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-black bg-white text-sm font-semibold tracking-wide text-black transition-colors hover:bg-neutral-100 disabled:cursor-wait disabled:opacity-60 cursor-pointer"
            >
              <Download size={14} />
              {generating ? "Generating..." : "Download Selection Sheet"}
            </button>

            <a
              href="/checkout"
              onClick={closeCart}
              className="mt-3 flex h-12 w-full items-center justify-center rounded-full bg-black text-sm font-semibold tracking-wide text-white transition-colors hover:bg-neutral-800 cursor-pointer"
            >
              Checkout
            </a>

            <div className="mt-3 flex items-center justify-between">
              <button
                onClick={closeCart}
                className="text-sm font-medium text-neutral-500 underline underline-offset-2 transition-colors hover:text-black cursor-pointer"
              >
                Continue Shopping
              </button>
              <button
                onClick={clearCart}
                className="text-sm font-medium text-red-500 underline underline-offset-2 transition-colors hover:text-red-600 cursor-pointer"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
