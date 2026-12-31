const SITE_ORIGIN = "https://gotruckfinder.com";

const STATIC_URLS = [
  "/",
  "/truck-cranes",
  "/aerial-work-platforms",
  "/sanitation-trucks",
  "/tank-trucks",
  "/about-us",
  "/our-service",
  "/news",
  "/video",
  "/buying-guides/",
  "/second-hand-truck-mounted-crane-buying-guide"
];

function xmlEscape(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;"
  })[character]);
}

export async function onRequest(context) {
  if (context.request.method !== "GET" && context.request.method !== "HEAD") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: { "Allow": "GET, HEAD", "Cache-Control": "no-store" }
    });
  }

  let vehicles;
  let videos;
  let news = [];
  let buyingGuides = [];
  try {
    if (!context.env?.DB) {
      throw new Error("Pages D1 binding DB is unavailable");
    }

    const [vehicleResult, videoResult, newsResult] = await Promise.all([
      context.env.DB.prepare(
        `SELECT vehicle_code, updated_at
         FROM vehicles
         WHERE is_published = 1 AND status = 'available'
         ORDER BY updated_at DESC, id DESC
         LIMIT 500`
      ).all(),
      context.env.DB.prepare(
        `SELECT slug, published_at
         FROM site_content
         WHERE content_type = 'video' AND status = 'published'
         ORDER BY published_at DESC, created_at DESC
         LIMIT 500`
      ).all(),
      context.env.DB.prepare(
        `SELECT slug, published_at
         FROM site_content
         WHERE content_type = 'news' AND status = 'published'
         ORDER BY published_at DESC, created_at DESC
         LIMIT 500`
      ).all()
    ]);

    vehicles = vehicleResult.results || [];
    videos = videoResult.results || [];
    news = newsResult.results || [];
    // Buying Guides is independent: its absence must not break the sitemap.
    try {
      const guideResult = await context.env.DB.prepare(
        "SELECT slug, published_at FROM buying_guides WHERE status = 'published' ORDER BY published_at DESC, created_at DESC LIMIT 500"
      ).all();
      buyingGuides = guideResult.results || [];
    } catch (guideError) {
      console.warn("Buying Guides sitemap lookup skipped:", guideError);
    }
  } catch (error) {
    console.error("Sitemap content lookup failed:", error);
    return new Response("Unable to generate sitemap at this time.", {
      status: 503,
      headers: {
        "Content-Type": "text/plain; charset=UTF-8",
        "Cache-Control": "no-store",
        "Retry-After": "300"
      }
    });
  }

  const staticLastmodByPath = {
    "/": "2026-12-27",
    "/truck-cranes": "2026-12-27",
    "/aerial-work-platforms": "2026-12-27",
    "/sanitation-trucks": "2026-12-27",
    "/tank-trucks": "2026-12-27",
    "/about-us": "2026-12-27",
    "/our-service": "2026-12-27",
    "/news": "2026-12-27",
    "/video": "2026-12-27",
    "/buying-guides/": "2026-12-28",
    "/second-hand-truck-mounted-crane-buying-guide": "2026-12-28"
  };
  const urls = STATIC_URLS.map(path => ({
    loc: SITE_ORIGIN + path,
    ...(staticLastmodByPath[path] ? { lastmod: staticLastmodByPath[path] } : {})
  }));
  const seen = new Set(urls.map(item => item.loc));

  for (const vehicle of vehicles) {
    const code = String(vehicle?.vehicle_code || "").trim();
    if (!/^[A-Za-z0-9._-]{1,100}$/.test(code)) continue;
    const url = SITE_ORIGIN + "/vehicle-details?id=" + encodeURIComponent(code);
    if (!seen.has(url)) {
      seen.add(url);
      const lastmod = vehicle.updated_at ? String(vehicle.updated_at).slice(0, 10) : "";
      urls.push({ loc: url, ...( /^\d{4}-\d{2}-\d{2}$/.test(lastmod) ? { lastmod } : {} ) });
    }
  }

  for (const video of videos) {
    const slug = String(video?.slug || "").trim();
    if (!/^[A-Za-z0-9-]{1,180}$/.test(slug)) continue;
    const url = SITE_ORIGIN + "/video-detail?slug=" + encodeURIComponent(slug);
    if (!seen.has(url)) {
      seen.add(url);
      const lastmod = video.published_at ? String(video.published_at).slice(0, 10) : "";
      urls.push({ loc: url, ...( /^\d{4}-\d{2}-\d{2}$/.test(lastmod) ? { lastmod } : {} ) });
    }
  }

  for (const article of news) {
    const slug = String(article?.slug || "").trim();
    if (!/^[A-Za-z0-9-]{1,180}$/.test(slug)) continue;
    const url = SITE_ORIGIN + "/news-detail?slug=" + encodeURIComponent(slug);
    if (!seen.has(url)) {
      seen.add(url);
      const lastmod = article.published_at ? String(article.published_at).slice(0, 10) : "";
      urls.push({ loc: url, ...( /^\\d{4}-\\d{2}-\\d{2}$/.test(lastmod) ? { lastmod } : {} ) });
    }
  }

  for (const guide of buyingGuides) {
    const slug = String(guide?.slug || "").trim();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) continue;
    // This guide remains canonical at its legacy URL; omit the duplicate path.
    if (slug === "second-hand-truck-mounted-crane-buying-guide") continue;
    const url = SITE_ORIGIN + "/buying-guides/" + encodeURIComponent(slug) + "/";
    if (!seen.has(url)) {
      seen.add(url);
      const lastmod = guide.published_at ? String(guide.published_at).slice(0, 10) : "";
      urls.push({ loc: url, ...( /^\d{4}-\d{2}-\d{2}$/.test(lastmod) ? { lastmod } : {} ) });
    }
  }

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(item => "  <url><loc>" + xmlEscape(item.loc) + "</loc>" + (item.lastmod ? "<lastmod>" + xmlEscape(item.lastmod) + "</lastmod>" : "") + "</url>"),
    "</urlset>"
  ].join("\n");

  const headers = {
    "Content-Type": "application/xml; charset=UTF-8",
    "Cache-Control": "public, max-age=300, s-maxage=300",
    "X-Content-Type-Options": "nosniff"
  };
  if (context.request.method === "HEAD") {
    return new Response(null, { status: 200, headers });
  }
  return new Response(body, { status: 200, headers });
}
