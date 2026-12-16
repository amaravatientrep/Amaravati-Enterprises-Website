// Visitors who arrive from a Google Ads click. The inline script in layout.js marks <html data-ad-visit> before the
// page paints (gclid / gbraid / wbraid, or utm_source=google with a paid utm_medium) and remembers it for the rest of
// the visit in sessionStorage, so later pages in the same visit count too.
export const AD_VISIT_SCRIPT = `(function(){try{var q=location.search,ad=/[?&](gclid|gbraid|wbraid)=/.test(q)||(/[?&]utm_source=google(&|$)/.test(q)&&/[?&]utm_medium=(cpc|ppc|paid)(&|$)/.test(q));if(ad)sessionStorage.setItem("ae-ad","1");if(ad||sessionStorage.getItem("ae-ad")==="1")document.documentElement.setAttribute("data-ad-visit","")}catch(e){}})()`;

export function isAdVisit() {
  try {
    return document.documentElement.hasAttribute("data-ad-visit");
  } catch {
    return false;
  }
}
