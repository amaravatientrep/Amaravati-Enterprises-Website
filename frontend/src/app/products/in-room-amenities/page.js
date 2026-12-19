import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/PageHeader";
import ButtonLink from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import RelatedSupplies from "@/components/RelatedSupplies";
import HousekeepingCatalogue from "@/components/HousekeepingCatalogue";
import { hkSections } from "@/lib/housekeeping";
import { categories, whatsappLink, SITE_URL } from "@/lib/site";
import OneStopLink from "@/components/OneStopLink";
import LandingProof from "@/components/LandingProof";

// Same items as the In-Room section of the housekeeping catalogue, offered as their own category.
const c = categories.find((x) => x.slug === "in-room-amenities");
const inRoom = hkSections.filter((s) => s.id === "in-room");
const count = inRoom[0].items.length;

export const metadata = {
  title: c.title,
  description: `${count} coded in-room amenities: hangers, kettle trays and kettles, leather room accessories, water bottles, mugs, irons and hair dryers for hotels.`,
  alternates: { canonical: "/products/in-room-amenities" },
  openGraph: { images: [{ url: c.cover }] },
};

export default function InRoomAmenitiesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
      { "@type": "ListItem", position: 3, name: c.name, item: `${SITE_URL}/products/in-room-amenities` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        crumbs={[{ label: "Products", href: "/products" }, { label: c.name }]}
        title={c.h1 || c.name}
        intro="Search by product name or code, tap the products you need, and send them to us in one enquiry."
      >
        <div className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <ButtonLink fill href={`/contact?product=${encodeURIComponent(c.name)}#enquiry`} icon={ArrowRight}>
            Get a quote
          </ButtonLink>
          <ButtonLink fill href={whatsappLink("Hi, I'd like a quote for in-room amenities.")} external icon={WhatsappLogo} variant="ghost">
            WhatsApp us
          </ButtonLink>
        </div>
        <LandingProof photos={[{ src: "/images/hk/f-118-abs-wall-mount-hair-dryer-white.webp", alt: "Wall mounted hair dryer for hotel rooms", contain: true }, { src: "/images/hk/r-112-dry-iron.webp", alt: "Dry iron for hotel rooms", contain: true }, { src: "/images/hk/r-101-wooden-hanger.webp", alt: "Wooden hanger for hotel wardrobes", contain: true }]} />
        <div className="ad-hide">
        <p className="mt-5 text-[15px] text-muted">
          Planning a room?{" "}
          <Link href="/guides/hotel-amenities-checklist" className="font-medium text-ink underline decoration-line/30 underline-offset-4 hover:decoration-accent">
            Hotel amenities list and room checklist
          </Link>
        </p>
        <OneStopLink className="mt-3" />
        </div>
      </PageHeader>

      <div className="container-x">
        <Suspense>
          <HousekeepingCatalogue sections={inRoom} product={c.name} />
        </Suspense>
      </div>

      <CtaBand product={c.name} />

      <RelatedSupplies current="in-room-amenities" />
    </>
  );
}
