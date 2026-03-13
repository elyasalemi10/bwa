"use client";

import { Crosshair } from "lucide-react";

export default function FindAStore() {
  return (
    <section className="bg-neutral-200 py-14 lg:py-16">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-2xl uppercase tracking-tight text-black sm:text-3xl">
          Find a Store Near You
        </h2>

        {/* Search input */}
        <div className="mx-auto mt-6 flex max-w-lg overflow-hidden rounded-full bg-white shadow-sm">
          <input
            type="text"
            placeholder="Enter Location"
            className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-black placeholder:text-neutral-400 outline-none sm:px-6"
          />
          <button className="shrink-0 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 cursor-pointer sm:px-7">
            Search
          </button>
        </div>

        {/* Use current location */}
        <button className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-black underline underline-offset-2 transition-colors hover:text-neutral-600 cursor-pointer">
          <Crosshair size={16} />
          Use my current location
        </button>
      </div>
    </section>
  );
}
