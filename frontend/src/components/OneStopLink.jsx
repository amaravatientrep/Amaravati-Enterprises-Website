import Link from "next/link";

// One line that points a product page at the One Stop Shop page, so buyers can see the whole room range from one supplier.
export default function OneStopLink({ className = "" }) {
  return (
    <p className={`text-[15px] text-muted ${className}`}>
      Need the whole room from one supplier?{" "}
      <Link href="/one-stop-shop" className="font-medium text-ink underline decoration-line/30 underline-offset-4 hover:decoration-accent">
        See our One Stop Shop
      </Link>
    </p>
  );
}
