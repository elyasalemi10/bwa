import Image from "next/image";
import { Instagram, Facebook, Linkedin, MapPin, Phone, Mail, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import { brand } from "@/lib/brand";
import { footerLinks } from "@/lib/data";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
        {title}
      </h3>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-sm text-neutral-400 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LocationBlock({
  location,
}: {
  location: typeof brand.locations.sale | typeof brand.locations.hallam;
}) {
  const hasEmails = "emails" in location;

  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
        {location.label}
      </h3>
      <ul className="space-y-3 text-sm text-neutral-400">
        <li className="flex items-start gap-2">
          <MapPin size={15} className="mt-0.5 shrink-0 text-neutral-500" />
          {location.address}
        </li>
        <li className="flex items-start gap-2">
          <Phone size={15} className="mt-0.5 shrink-0 text-neutral-500" />
          <a href={`tel:${location.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-white">
            {location.phone}
          </a>
        </li>
        {hasEmails && (
          <>
            <li className="flex items-start gap-2">
              <Mail size={15} className="mt-0.5 shrink-0 text-neutral-500" />
              <div className="space-y-1">
                <a
                  href={`mailto:${(location as typeof brand.locations.sale).emails.trade}`}
                  className="block break-all transition-colors hover:text-white"
                >
                  Trade: {(location as typeof brand.locations.sale).emails.trade}
                </a>
                <a
                  href={`mailto:${(location as typeof brand.locations.sale).emails.showroom}`}
                  className="block break-all transition-colors hover:text-white"
                >
                  Showroom: {(location as typeof brand.locations.sale).emails.showroom}
                </a>
              </div>
            </li>
          </>
        )}
        <li className="flex items-start gap-2">
          <Clock size={15} className="mt-0.5 shrink-0 text-neutral-500" />
          <div className="space-y-0.5">
            {location.hours.map((h) => (
              <p key={h}>{h}</p>
            ))}
          </div>
        </li>
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-black border-t border-neutral-800">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand + social */}
          <div>
            <a href="/" className="relative mb-4 block h-10 w-32">
              <Image
                src={brand.logo}
                alt={brand.name}
                fill
                className="object-contain object-left"
              />
            </a>
            <p className="mb-6 text-sm leading-relaxed text-neutral-400">
              {brand.footerBlurb}
            </p>
            <div className="flex gap-4">
              <a
                href={brand.social.instagram}
                aria-label="Instagram"
                className="text-neutral-400 transition-colors hover:text-white"
              >
                <Instagram size={20} />
              </a>
              <a
                href={brand.social.facebook}
                aria-label="Facebook"
                className="text-neutral-400 transition-colors hover:text-white"
              >
                <Facebook size={20} />
              </a>
              <a
                href={brand.social.linkedin}
                aria-label="LinkedIn"
                className="text-neutral-400 transition-colors hover:text-white"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Sale Showroom */}
          <LocationBlock location={brand.locations.sale} />

          {/* Hallam Office */}
          <LocationBlock location={brand.locations.hallam} />

          {/* Quick Links */}
          <FooterColumn title="Quick Links" links={footerLinks.range} />
        </div>
      </Container>

      <div className="bg-white">
        <Container className="flex flex-col items-center justify-between gap-4 py-5 sm:flex-row">
          <p className="text-xs text-neutral-500">{brand.copyright}</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-neutral-500 transition-colors hover:text-black">
              Terms &amp; Conditions
            </a>
            <a href="#" className="text-xs text-neutral-500 transition-colors hover:text-black">
              Privacy Policy
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
