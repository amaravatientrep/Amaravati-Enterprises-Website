import Image from "next/image";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";

// Proof line plus a strip of three product photos, shown in a product page's header right under the quote buttons.
// Visitors from an ad (especially on phones) then see what we sell, and that hotels buy it, on the first screen.
// photos: [{ src, alt, contain }] — contain: true for catalogue cut-outs on white, which must not be cropped.
export default function LandingProof({ photos = [] }) {
  return (
    <div className="mt-6">
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-muted">
        <CheckCircle size={16} weight="fill" className="text-accent" aria-hidden="true" />
        <span>
          <span className="font-medium text-ink">1,000+ hotels supplied</span> · 10+ years · Based in Hyderabad, supplying across India
        </span>
      </p>
      {photos.length > 0 && (
        <ul className="mt-4 grid max-w-xl grid-cols-3 gap-2.5" aria-label="Product photos">
          {photos.slice(0, 3).map((p) => (
            <li key={p.src} className={`relative aspect-square overflow-hidden rounded-2xl ring-1 ring-line/10 ${p.contain ? "bg-white" : "bg-surface"}`}>
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 190px, 31vw" className={p.contain ? "object-contain p-2" : "object-cover"} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
