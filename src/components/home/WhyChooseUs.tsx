import { Truck, ShieldCheck, Tag, Headset } from "lucide-react";
import Container from "@/components/ui/Container";
import { brand } from "@/lib/brand";

const propositions = [
  {
    icon: Truck,
    title: "Australia Wide Shipping",
    description: "Fast, reliable delivery to every state and territory.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Guaranteed",
    description: "All products backed by manufacturer warranties.",
  },
  {
    icon: Tag,
    title: "Trade Pricing Available",
    description: "Exclusive rates for licensed trade professionals.",
  },
  {
    icon: Headset,
    title: "Expert Support",
    description: "Knowledgeable team ready to help with your project.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="bg-black py-16 lg:py-24">
      <Container>
        <h2 className="font-heading text-center text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
          Why {brand.shortName}
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {propositions.map((prop) => (
            <div key={prop.title} className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-neutral-700">
                <prop.icon size={24} className="text-white" />
              </div>
              <h3 className="mt-5 text-sm font-semibold uppercase tracking-wider text-white">
                {prop.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
