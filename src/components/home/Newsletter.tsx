"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  return (
    <section className="bg-neutral-100 py-16 lg:py-24">
      <Container className="text-center">
        <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-black sm:text-4xl lg:text-5xl">
          Stay in the Loop
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base text-neutral-500">
          Subscribe for exclusive deals, new product launches, and trade offers.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 border border-neutral-300 bg-white px-4 py-3 text-sm text-black placeholder:text-neutral-400 outline-none transition-colors focus:border-black"
          />
          <Button variant="secondary" type="submit">
            Subscribe
          </Button>
        </form>
      </Container>
    </section>
  );
}
