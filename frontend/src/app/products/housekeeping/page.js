import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, WhatsappLogo, DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/PageHeader";
import ButtonLink from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import RelatedSupplies from "@/components/RelatedSupplies";
import FaqList from "@/components/FaqList";
import HousekeepingCatalogue from "@/components/HousekeepingCatalogue";
import { hkItemCount } from "@/lib/housekeeping";
import { categories, brochures, whatsappLink, SITE_URL } from "@/lib/site";
import { fileSize } from "@/lib/fileSize";
import { checklists } from "@/lib/guides";
import OneStopLink from "@/components/OneStopLink";
import LandingProof from "@/components/LandingProof";

const c = categories.find((x) => x.slug === "housekeeping");
const hkBrochure = brochures.find((b) => b.file.includes("ae-hk"));

export const metadata = {
  title: c.title,
  description: `Hotel housekeeping material supplier: ${hkItemCount} coded products: carts, trolleys, dustbins, cleaning consumables, Diversey chemicals and kitchen disposables.`,
  alternates: { canonical: "/products/housekeeping" },
};

// SEO plan B1 (approved 19 Dec 2026): buyer copy and questions under the catalogue, so the page answers
// "housekeeping material supplier" searches; the "list" searches belong to the guide.
const faqs = [
  { q: "Do you supply housekeeping material outside Hyderabad?", a: "Yes. We supply hotels, resorts, serviced apartments and hospitals all over India from our office in Hyderabad." },
  { q: "What housekeeping material do you supply?", a: "Janitorial, linen and room service carts and trolleys, dustbins, in-room fixtures such as hangers and hair dryers, paper products, cleaning consumables, Diversey TASKI and Crew chemicals, and kitchen disposables." },
  { q: "Can we order housekeeping material and guest amenities together?", a: "Yes. Toiletries, amenity kits, stationery, kettle trays and housekeeping material can all come from us in one order, so one supplier covers the guest room and the housekeeping store." },
  { q: "Do you offer samples?", a: "Yes. Tell us which products you would like to see, on WhatsApp or through the enquiry form, and we will arrange samples." },
  { q: "How do I get a quote for housekeeping supplies?", a: "Tap the products you need in the catalogue above and send them in one enquiry, or send us your list on WhatsApp. We will send a proposal for your property." },
];

export default function HousekeepingPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
      { "@type": "ListItem", position: 3, name: c.name, item: `${SITE_URL}/products/housekeeping` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHeader
        crumbs={[{ label: "Products", href: "/products" }, { label: c.name }]}
        title={c.h1 || c.name}
        intro={`We supply housekeeping material to hotels all over India: ${hkItemCount} coded products, from janitorial carts and dustbins to cleaning chemicals and paper products. Search by name or code, tap what you need and send it in one enquiry.`}
      >
        <div className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <ButtonLink fill href={`/contact?product=${encodeURIComponent(c.name)}#enquiry`} icon={ArrowRight}>
            Get a quote
          </ButtonLink>
          <ButtonLink fill href={whatsappLink("Hi, I'd like a quote for housekeeping supplies.")} external icon={WhatsappLogo} variant="ghost">
            WhatsApp us
          </ButtonLink>
          {hkBrochure && (
            <ButtonLink fill href={hkBrochure.file} external icon={DownloadSimple} variant="ghost" className="col-span-2">
              Download Brochure{fileSize(hkBrochure.file) ? ` (${fileSize(hkBrochure.file)})` : ""}
            </ButtonLink>
          )}
        </div>
        <LandingProof photos={[{ src: "/images/hk/ct-101-multi-function-janitorial-cart-fiber-2-bags.webp", alt: "Janitorial cart for hotel housekeeping", contain: true }, { src: "/images/hk/ct-106-x-shaped-laundry-cart.webp", alt: "Linen and laundry cart", contain: true }, { src: "/images/hk/ct-110-restaurant-trolley.webp", alt: "Restaurant service trolley", contain: true }]} />
        <div className="ad-hide">
        <p className="mt-5 text-[15px] text-muted">
          Making a list for your store?{" "}
          <Link href="/guides/housekeeping-items-list" className="font-medium text-ink underline decoration-line/30 underline-offset-4 hover:decoration-accent">
            Housekeeping items list with pictures and uses
          </Link>
          {" · "}
          <Link href="/guides/hotel-cleaning-products" className="font-medium text-ink underline decoration-line/30 underline-offset-4 hover:decoration-accent">
            What cleaning products do hotels use?
          </Link>
          {" · "}
          <a href={checklists.housekeeping.href} target="_blank" rel="noopener" className="font-medium text-ink underline decoration-line/30 underline-offset-4 hover:decoration-accent">
            Free {checklists.housekeeping.title} (PDF)
          </a>
        </p>
        <OneStopLink className="mt-3" />
        </div>
      </PageHeader>

      <div className="container-x">
        <Suspense>
          <HousekeepingCatalogue />
        </Suspense>
      </div>

      <section className="container-x mt-20 grid gap-10 md:mt-28 md:grid-cols-12" aria-labelledby="supplier-title">
        <div className="md:col-span-5">
          <h2 id="supplier-title" className="text-3xl font-semibold tracking-tight">
            One supplier for the housekeeping store
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-muted md:col-span-7">
          <p>
            Hotels buy their housekeeping material from us alongside their guest amenities, so one order covers the carts and chemicals in the store and the
            toiletries and kits in the room. We supply hotels, resorts, serviced apartments and hospitals all over India.
          </p>
          <p className="text-[15px]">
            Also for your rooms:{" "}
            <Link href="/products/hotel-toiletries" className="font-medium text-ink underline decoration-line/30 underline-offset-4 hover:decoration-accent">hotel toiletries</Link>
            {", "}
            <Link href="/products/amenity-kits" className="font-medium text-ink underline decoration-line/30 underline-offset-4 hover:decoration-accent">guest amenity kits</Link>
            {", "}
            <Link href="/products/anti-theft-dispensers" className="font-medium text-ink underline decoration-line/30 underline-offset-4 hover:decoration-accent">wall mounted dispensers</Link>
            {" and the "}
            <Link href="/guides/hotel-amenities-checklist" className="font-medium text-ink underline decoration-line/30 underline-offset-4 hover:decoration-accent">hotel amenities list</Link>
            {" by room category."}
          </p>
        </div>
      </section>

      <section className="container-x mt-20 md:mt-28" aria-labelledby="hk-faq-title">
        <h2 id="hk-faq-title" className="mb-8 text-3xl font-semibold tracking-tight">
          Questions about housekeeping supplies
        </h2>
        <FaqList items={faqs} />
      </section>

      <CtaBand product={c.name} />

      <RelatedSupplies current="housekeeping" />
    </>
  );
}
