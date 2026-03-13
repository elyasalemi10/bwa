import Hero from "@/components/home/Hero";
import PromoBanners from "@/components/home/PromoBanners";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import FindAStore from "@/components/home/FindAStore";

export default function Home() {
  return (
    <>
      <Hero />
      <PromoBanners />
      <FeaturedProducts />
      <FindAStore />
    </>
  );
}
