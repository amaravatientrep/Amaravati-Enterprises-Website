import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Check, WhatsappLogo, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ButtonLink from "@/components/Button";
import ClientMarquee from "@/components/ClientMarquee";
import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";
import { areaLocal } from "@/lib/areaLocal";
import { areas, areaTitle, areaDescription, categories, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }) {
  const a = areas.find((x) => x.slug === params.slug);
  if (!a) return {};
  return {
    title: areaTitle(a),
    description: areaDescription(a),
    alternates: { canonical: `/areas/${a.slug}` },
  };
}

export default function AreaPage({ params }) {
  const a = areas.find((x) => x.slug === params.slug);
  if (!a) notFound();
  // State pages list their cities; city pages link back to their state and its other cities
  const parent = a.state ? areas.find((x) => x.slug === a.state) : null;
  const nearby = parent ? [parent, ...areas.filter((x) => x.state === a.state && x.slug !== a.slug)] : areas.filter((x) => x.state === a.slug);
  // The six busiest city pages carry their own local section and questions
  const local = areaLocal[a.slug];
  const photo = local?.image || { src: "/images/clarion-amenities.jpg", alt: "Branded in-room amenity tray made for Clarion" };
  return (
    <>
      {local && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: local.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            }),
          }}
        />
      )}
      <PageHeader ld crumbs={[{ label: a.name }]} title={areaTitle(a)} intro={a.intro}>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/contact#enquiry" icon={ArrowRight}>
            Get a quote
          </ButtonLink>
          <ButtonLink href={whatsappLink(`Hi, I'm a hotel in ${a.name} and I'd like a quote for amenities.`)} external icon={WhatsappLogo} variant="ghost">
            WhatsApp us
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="container-x grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <div className="shell">
            <div className="core relative aspect-[4/5] overflow-hidden">
              <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="self-center md:col-span-7">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Why hotels in {a.name} work with us</h2>
          <ul className="mt-8 space-y-4">
            {a.points.map((p) => (
              <li key={p} className="flex gap-3 text-lg leading-snug">
                <Check size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[60ch] text-[15px] leading-relaxed text-muted">
            Amaravati Enterprises is a{" "}
            <Link href="/" className="font-medium text-ink underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
              hotel amenities supplier
            </Link>{" "}
            based in Banjara Hills, Hyderabad, serving hotels across India.
          </p>
        </Reveal>
      </section>

      {local && (
        <section className="container-x mt-24 grid gap-10 md:grid-cols-12" aria-labelledby="local-title">
          <div className="md:col-span-7">
            <h2 id="local-title" className="text-3xl font-semibold tracking-tight">
              {local.h}
            </h2>
            {local.paras.map((p) => (
              <p key={p} className="mt-5 max-w-[65ch] text-lg leading-relaxed text-ink/85">
                {p}
              </p>
            ))}
          </div>
          <div className="md:col-span-12">
            <h2 className="mb-8 text-2xl font-semibold tracking-tight md:text-3xl">Questions hotels in {a.name} ask</h2>
            <FaqList items={local.faqs} />
          </div>
        </section>
      )}

      <section className="container-x mt-24" aria-labelledby="range-title">
        <h2 id="range-title" className="text-3xl font-semibold tracking-tight">
          What we supply in {a.name}
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/products/${c.slug}`} className="group flex h-full items-start justify-between gap-4 rounded-shell p-6 ring-1 ring-line/[0.08] transition-colors duration-300 hover:bg-surface">
                <span>
                  <span className="block text-lg font-semibold tracking-tight">{c.name}</span>
                  <span className="mt-1 block text-[15px] leading-snug text-muted">{c.short}</span>
                </span>
                <ArrowUpRight size={18} className="mt-1 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[15px] text-muted">
          Planning your rooms? See the{" "}
          <Link href="/guides/hotel-amenities-checklist" className="font-medium text-ink underline decoration-line/30 underline-offset-4 hover:decoration-accent">
            hotel amenities list
          </Link>{" "}
          by room category and the{" "}
          <Link href="/guides/housekeeping-items-list" className="font-medium text-ink underline decoration-line/30 underline-offset-4 hover:decoration-accent">
            housekeeping material list
          </Link>
          .
        </p>
      </section>

      {nearby.length > 0 && (
        <section className="container-x mt-24" aria-labelledby="nearby-title">
          <h2 id="nearby-title" className="text-2xl font-semibold tracking-tight md:text-3xl">
            {parent ? `Elsewhere in ${parent.name}` : `Cities we supply in ${a.name}`}
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {nearby.map((n) => (
              <li key={n.slug}>
                <Link href={`/areas/${n.slug}`} className="inline-flex rounded-full bg-ink/[0.05] px-4 py-2.5 text-[15px] ring-1 ring-line/10 transition-colors duration-150 hover:bg-ink/[0.08]">
                  {n === parent ? `All of ${n.name}` : n.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-24" aria-label="Clients">
        <ClientMarquee />
      </section>

      <CtaBand />
    </>
  );
}
