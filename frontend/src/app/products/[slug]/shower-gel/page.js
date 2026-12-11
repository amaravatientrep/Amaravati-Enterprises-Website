import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/PageHeader";
import ButtonLink from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";
import { categories, whatsappLink, SITE_URL } from "@/lib/site";

// Hotel shower gel: its own page for "hotel shower gel supplier" searches (SEO plan A1, approved 11 Dec 2026).
// Lives under the toiletries category only; every other category slug is a 404.
const c = categories.find((x) => x.slug === "hotel-toiletries");
const PATH = `/products/${c.slug}/shower-gel`;
const TITLE = "Hotel Shower Gel Supplier: 20–35 ml Bottles & 5 L Cans";
const DESCRIPTION =
  "Hotel shower gel in 20, 25, 30 and 35 ml bottles, tubes and 5 litre refill cans for dispensers. Your hotel's name on the label. Quotes on WhatsApp.";
const H1 = "Hotel Shower Gel Supplier";

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ slug: c.slug }];
}

export function generateMetadata() {
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: PATH },
    openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, images: [{ url: "/images/2026/bottles-30ml-gold-cap.jpg", alt: "Hotel shower gel in 30 ml gold cap bottles" }] },
  };
}

const formats = [
  { format: "Guest bottles", sizes: "20 ml, 25 ml and 30 ml; 20 ml hexagon; 30 ml gold cap", use: "Rooms that set out fresh toiletries for every stay" },
  { format: "Tubes", sizes: "Guest size tubes", use: "Budget and mid-scale rooms, travel kits" },
  { format: "Purely Serene bottles", sizes: "20 ml hexagon, 35 ml with gold cap", use: "Premium rooms and suites" },
  { format: "Wall mounted dispensers", sizes: "Purely Serene 500 ml, Biotique 380 ml", use: "Hotels moving away from small bottles" },
  { format: "Refill cans", sizes: "5 litre cans, Purely Serene and Biotique", use: "Refilling dispensers and housekeeping stock" },
];

const photos = [
  { src: "/images/2026/bottles-20ml.jpg", label: "20 ml bottles" },
  { src: "/images/2026/bottles-25ml.jpg", label: "25 ml bottles" },
  { src: "/images/2026/bottles-30ml.jpg", label: "30 ml bottles" },
  { src: "/images/2026/bottles-30ml-gold-cap.jpg", label: "30 ml gold cap bottles" },
  { src: "/images/2026/tubes-15ml.jpg", label: "Tubes" },
  { src: "/images/purely-serene/bottles-35ml.jpg", label: "Purely Serene 35 ml" },
  { src: "/images/purely-serene/dispensers-500ml-closeup.jpg", label: "Purely Serene 500 ml dispensers" },
  { src: "/images/2026/cans-5-litre.jpg", label: "5 litre refill cans" },
];

const faqs = [
  {
    q: "Can you print our hotel's name on shower gel bottles?",
    a: "Yes. Guest bottles and tubes can carry your hotel's name and logo, and the colour and fragrance of the gel can be chosen to suit your brand.",
  },
  {
    q: "What sizes of hotel shower gel do you supply?",
    a: "20 ml, 25 ml and 30 ml guest bottles, a 20 ml hexagon bottle, a 30 ml gold cap bottle, tubes, Purely Serene 35 ml bottles, and 5 litre cans for refilling dispensers.",
  },
  {
    q: "Do you supply shower gel for wall mounted dispensers?",
    a: "Yes. Purely Serene and Biotique shower gel come in 5 litre cans for refilling, and we also supply the lockable wall mounted dispensers.",
  },
  { q: "Do you supply hotels outside Hyderabad?", a: "Yes. We supply hotels all over India from Hyderabad." },
  {
    q: "Can we get shampoo, conditioner and moisturizer to match?",
    a: "Yes. The same bottle styles are available for shampoo, conditioner and moisturizer, so a room set matches.",
  },
];

const linkClass = "font-medium text-ink underline decoration-line/30 underline-offset-4 hover:decoration-accent";
const pillClass = "inline-flex rounded-full bg-ink/[0.05] px-5 py-2.5 text-[15px] ring-1 ring-line/10 transition-colors hover:bg-ink/[0.09]";

export default function ShowerGelPage({ params }) {
  if (params.slug !== c.slug) notFound();
  const range = encodeURIComponent("Shower Gel");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
        { "@type": "ListItem", position: 3, name: c.name, item: `${SITE_URL}/products/${c.slug}` },
        { "@type": "ListItem", position: 4, name: "Shower Gel", item: `${SITE_URL}${PATH}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        crumbs={[{ label: "Products", href: "/products" }, { label: c.name, href: `/products/${c.slug}` }, { label: "Shower Gel" }]}
        title={H1}
        intro="Shower gel for hotel bathrooms, in single use guest bottles and tubes, and in 5 litre cans that refill wall mounted dispensers. You choose the bottle, the colour and the fragrance, and we print your hotel's name on the label. We supply hotels, resorts and serviced apartments all over India."
      >
        <div className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <ButtonLink fill href={`/contact?product=${encodeURIComponent(c.name)}&range=${range}#enquiry`} icon={ArrowRight}>
            Get a quote
          </ButtonLink>
          <ButtonLink fill href={whatsappLink("Hi, I'd like a quote for hotel shower gel.")} external icon={WhatsappLogo} variant="ghost">
            WhatsApp us
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="container-x mt-20 md:mt-28" aria-labelledby="sizes-title">
        <h2 id="sizes-title" className="text-3xl font-semibold tracking-tight">
          Pack sizes
        </h2>
        <div className="shell mt-8">
          <div className="core overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-line/10">
                  <th scope="col" className="px-5 py-4 font-semibold">Format</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Sizes</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Best for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/[0.08] text-muted">
                {formats.map((f) => (
                  <tr key={f.format}>
                    <th scope="row" className="px-5 py-4 font-medium text-ink">{f.format}</th>
                    <td className="px-5 py-4">{f.sizes}</td>
                    <td className="px-5 py-4">{f.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {photos.map((it) => (
            <li key={it.src} className="shell">
              <figure className="core flex h-full flex-col p-2.5 sm:p-3">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
                  <Image src={it.src} alt={`Hotel shower gel: ${it.label}`} fill sizes="(min-width: 640px) 25vw, 50vw" loading="lazy" className="object-cover" />
                </div>
                <figcaption className="px-1.5 pb-1 pt-2.5 text-[15px] font-medium leading-snug">{it.label}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-20 grid gap-10 md:mt-28 md:grid-cols-12" aria-labelledby="brand-title">
        <div className="md:col-span-5">
          <h2 id="brand-title" className="text-3xl font-semibold tracking-tight">
            Your hotel&rsquo;s name on every bottle
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-muted md:col-span-7">
          <p>
            Shower gel bottles and tubes can carry your hotel&rsquo;s name and logo. You can also choose the colour and fragrance of the gel, so it matches your
            shampoo, conditioner and moisturizer.
          </p>
          <p>
            <Link href="/custom-branding" className={linkClass}>
              Try your logo on our bottles
            </Link>
          </p>
        </div>
      </section>

      <section className="container-x mt-20 grid gap-10 md:mt-28 md:grid-cols-12" aria-labelledby="ranges-title">
        <div className="md:col-span-5">
          <h2 id="ranges-title" className="text-3xl font-semibold tracking-tight">
            Ranges
          </h2>
        </div>
        <ul className="space-y-4 md:col-span-7">
          {[
            ["Our standard hotel range", "Guest bottles, tubes and cans, branded for your hotel.", `/products/${c.slug}`, "See hotel toiletries"],
            ["Purely Serene", "Our own premium brand, in 20 ml hexagon and 35 ml gold cap bottles, 500 ml dispensers and 5 litre cans.", "/products/purely-serene", "See Purely Serene"],
            ["Biotique", "Shower gel in 15 ml and 30 ml tubes, 380 ml dispensers and 5 litre cans.", "/products/biotique", "See Biotique"],
          ].map(([name, text, href, label]) => (
            <li key={name} className="flex gap-3 text-[15px] leading-snug">
              <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <span className="font-semibold">{name}:</span> <span className="text-muted">{text}</span>{" "}
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-20 grid gap-10 md:mt-28 md:grid-cols-12" aria-labelledby="dispenser-title">
        <div className="md:col-span-5">
          <h2 id="dispenser-title" className="text-3xl font-semibold tracking-tight">
            Bottles or dispensers?
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-muted md:col-span-7">
          <p>
            Small bottles are what guests expect in most rooms, and they carry your branding. Wall mounted dispensers stay in the bathroom and are refilled from 5
            litre cans, which cuts plastic waste, and the lockable fittings stop them going missing. Many hotels use dispensers in standard rooms and bottles in
            suites.
          </p>
          <p>
            <Link href="/products/anti-theft-dispensers" className={linkClass}>
              See anti-theft wall mounted dispensers
            </Link>
          </p>
        </div>
      </section>

      <section className="container-x mt-20 md:mt-28" aria-labelledby="faq-title">
        <h2 id="faq-title" className="mb-8 text-3xl font-semibold tracking-tight">
          Questions about hotel shower gel
        </h2>
        <FaqList items={faqs} />
      </section>

      <CtaBand product={c.name} />

      <section className="container-x mt-24" aria-labelledby="more-title">
        <h2 id="more-title" className="text-2xl font-semibold tracking-tight">
          Goes with
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {[
            [`/products/${c.slug}`, "All hotel toiletries"],
            ["/products/anti-theft-dispensers", "Anti-theft dispensers"],
            ["/products/amenity-kits", "Guest amenity kits"],
            ["/custom-branding", "Custom Branding"],
            ["/guides/hotel-amenities-checklist", "Hotel amenities list by star rating"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className={pillClass}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
