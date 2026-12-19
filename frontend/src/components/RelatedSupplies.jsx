import Link from "next/link";
import { categories } from "@/lib/site";

// "More from our range" for the product pages that have their own layout (SEO plan B3): every other category,
// plus the shower gel page and Biotique, so each product page links to the rest of the range.
export default function RelatedSupplies({ current }) {
  const items = [
    ...categories.filter((c) => c.slug !== current).map((c) => ({ href: `/products/${c.slug}`, label: c.name })),
    ...(current !== "biotique" ? [{ href: "/products/biotique", label: "Biotique Range" }] : []),
    { href: "/products/hotel-toiletries/shower-gel", label: "Hotel Shower Gel" },
  ];
  return (
    <section className="container-x mt-24" aria-labelledby="related-supplies-title">
      <h2 id="related-supplies-title" className="text-2xl font-semibold tracking-tight">
        More from our range
      </h2>
      <ul className="mt-6 flex flex-wrap gap-2">
        {items.map((o) => (
          <li key={o.href}>
            <Link href={o.href} className="inline-flex rounded-full bg-ink/[0.05] px-5 py-2.5 text-[15px] ring-1 ring-line/10 transition-colors hover:bg-ink/[0.09]">
              {o.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
