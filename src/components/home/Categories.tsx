import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { categories } from "@/lib/data";

export default function Categories() {
  return (
    <section id="categories" className="bg-white py-16 lg:py-24">
      <Container>
        <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-black sm:text-4xl lg:text-5xl">
          Shop by Category
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <a
              key={cat.slug}
              href="#"
              className="group relative flex aspect-[4/3] items-end overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/40 transition-colors duration-300 group-hover:bg-black/50" />

              <div className="relative z-10 flex w-full items-end justify-between">
                <span className="text-xl font-bold uppercase tracking-wider text-white sm:text-2xl">
                  {cat.name}
                </span>
                <ArrowRight
                  size={20}
                  className="text-white transition-transform duration-300 group-hover:translate-x-1"
                />
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
