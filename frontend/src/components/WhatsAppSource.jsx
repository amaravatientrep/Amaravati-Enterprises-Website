"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/track";
import { toast } from "./Toaster";
import { isAdVisit } from "@/lib/adVisit";

// Conversion tracking for every contact link on the site, by page:
// - WhatsApp: the pre-filled message gets a last line naming the page it was sent from, and the tap is counted;
// - phone calls, emails, brochure downloads and "Get a quote" taps are counted too.
// Counts are sent as Vercel Analytics custom events (shown in the Vercel dashboard on paid plans only).
const kinds = [
  ["whatsapp_click", (h) => h.includes("wa.me/")],
  ["phone_click", (h) => h.startsWith("tel:")],
  ["email_click", (h) => h.startsWith("mailto:")],
  ["brochure_download", (h) => /\.pdf($|\?)/i.test(h)],
  ["quote_click", (h) => /\/contact(\?|#|$)/.test(h)],
];

export default function WhatsAppSource() {
  useEffect(() => {
    // JavaScript is running, so scroll-in sections can animate (see the fallback in layout.js)
    window.__aeReady = true;
    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href");
      const kind = kinds.find(([, test]) => test(href))?.[0];
      if (!kind) return;
      const page = document.title.split(" | ")[0] || location.pathname;
      if (kind === "whatsapp_click") {
        try {
          const url = new URL(a.href);
          const text = url.searchParams.get("text") || "";
          if (!text.includes("(From the website:") && !text.includes("(From Google Ads:")) {
            // Visitors from a Google Ads click are labelled, so the owner can tell which chats the ads brought
            const source = isAdVisit() ? "From Google Ads" : "From the website";
            url.searchParams.set("text", `${text}\n\n(${source}: ${page})`.trim());
            a.href = url.toString();
          }
        } catch {}
      }
      if (kind === "brochure_download") toast("Opening the brochure…");
      trackEvent(kind, { page: location.pathname, page_title: page, ...(isAdVisit() && { ad_visit: "google_ads" }), ...(kind === "brochure_download" && { link: href }) });
    };
    // Capture phase, so the WhatsApp link is updated before the browser follows it
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
