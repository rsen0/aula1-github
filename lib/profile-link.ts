export function profileLink(link: string, note: string) {
  const pasted = note.match(/https?:\/\/[^\s<>"']+/i)?.[0].replace(/[.,;)]+$/, "");
  const raw = link.trim() || pasted;
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.href.length > 1024) return false;
    const original = url.href;
    url.hostname = url.hostname.replace(/^www\./, "");
    url.protocol = "https:";
    url.hash = "";
    for (const key of [...url.searchParams.keys()]) {
      if (/^(utm_.*|trk|trackingId|fbclid|gclid)$/i.test(key)) url.searchParams.delete(key);
    }
    url.searchParams.sort();
    url.pathname = url.pathname.replace(/\/+$/, "");
    if (url.hostname === "linkedin.com" && /^\/in\//i.test(url.pathname)) {
      url.pathname = url.pathname.toLowerCase();
      url.search = "";
    }
    return { original, key: url.href };
  } catch {
    return false;
  }
}
