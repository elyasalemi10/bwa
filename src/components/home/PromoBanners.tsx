import Image from "next/image";
import { promoBanners } from "@/lib/data";

export default function PromoBanners() {
  return (
    <section className="w-full">
      <div className="h-2 bg-white" />

      <div className="flex flex-col sm:flex-row">
        <div className="hidden sm:block sm:w-2 sm:shrink-0 sm:bg-white" />

        {promoBanners.map((banner, i) => (
          <div key={banner.title} className="flex flex-1 flex-col sm:flex-row">
            <a
              href={banner.href}
              className="relative block flex-1 overflow-hidden"
              style={{ aspectRatio: "16 / 9" }}
            >
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </a>

            {i < promoBanners.length - 1 && (
              <>
                <div className="h-2 bg-white sm:hidden" />
                <div className="hidden sm:block sm:w-2 sm:shrink-0 sm:bg-white" />
              </>
            )}
          </div>
        ))}

        <div className="hidden sm:block sm:w-2 sm:shrink-0 sm:bg-white" />
      </div>
    </section>
  );
}
