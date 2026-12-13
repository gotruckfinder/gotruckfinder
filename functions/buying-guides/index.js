const SITE_ORIGIN = "https://gotruckfinder.com";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
}

function safeCover(value) {
  try {
    const url = new URL(String(value || "").trim());
    return url.protocol === "https:" &&
      url.hostname === "images.gotruckfinder.com" &&
      url.pathname.startsWith("/buying-guides/") &&
      !url.search && !url.hash ? url.href : "";
  } catch {
    return "";
  }
}

export async function onRequest(context) {
  if (context.request.method !== "GET" && context.request.method !== "HEAD") {
    return new Response("Method Not Allowed", { status:405, headers:{Allow:"GET, HEAD"} });
  }

  const db = context.env?.DB;
  if (!db) {
    return new Response("Buying Guides are temporarily unavailable.", {
      status:503,
      headers:{"Content-Type":"text/plain; charset=UTF-8","Cache-Control":"no-store"}
    });
  }

  let items;
  try {
    const result = await db.prepare(
      "SELECT title,slug,summary,cover_url,image_alt,published_at FROM buying_guides WHERE status='published' ORDER BY published_at DESC, created_at DESC, id DESC LIMIT 300"
    ).all();
    items = result.results || [];
  } catch (error) {
    console.error("Buying Guides list lookup failed:", error);
    return new Response("Buying Guides are temporarily unavailable.", {
      status:503,
      headers:{"Content-Type":"text/plain; charset=UTF-8","Cache-Control":"no-store"}
    });
  }

  const cards = items.map(item => {
    const href = "/buying-guides/" + encodeURIComponent(item.slug) + "/";
    const coverUrl = safeCover(item.cover_url);
    const image = coverUrl
      ? '<img class="card-image" src="' + escapeHtml(coverUrl) + '" alt="' + escapeHtml(item.image_alt || item.title) + '" loading="lazy">'
      : '<div class="card-placeholder">BUYING GUIDE</div>';
    const summary = item.summary
      ? '<p class="card-summary">' + escapeHtml(String(item.summary).replace(/<[^>]*>/g, " ").replace(/\\s+/g, " ").trim()) + '</p>'
      : "";
    const date = item.published_at
      ? '<time>' + escapeHtml(String(item.published_at).slice(0,10)) + '</time>'
      : "";
    return '<article class="guide-card"><a class="card-link" href="' + escapeHtml(href) + '">' +
      image + '<div class="card-content">' + date + '<h2>' + escapeHtml(item.title) + '</h2>' +
      summary + '<span class="read-more">Read Guide <span aria-hidden="true">→</span></span></div></a></article>';
  }).join("");

  const listing = cards || '<div class="empty"><h2>No buying guides published yet</h2><p>Please check back soon for practical commercial vehicle buying advice.</p></div>';
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Used Truck Buying Guides & Inspection Tips | GoTruckFinder</title>' +
    '<meta name="description" content="Practical buying guides for used truck cranes and commercial vehicles from China. Learn what to inspect, compare specifications and make informed purchasing decisions.">' +
    '<link rel="canonical" href="' + SITE_ORIGIN + '/buying-guides/">' +
    '<meta property="og:type" content="website"><meta property="og:title" content="Used Truck Buying Guides | GoTruckFinder">' +
    '<meta property="og:description" content="Practical buying guides for used truck cranes and commercial vehicles from China.">' +
    '<style>*{box-sizing:border-box}body{margin:0;background:#f7f9fc;color:#26364a;font:16px/1.65 Arial,Helvetica,sans-serif}.site-header{background:#0646ad;color:#fff}.header-inner{max-width:1200px;margin:auto;padding:22px 24px}.brand{color:#fff;text-decoration:none;font-size:24px;font-weight:900;letter-spacing:.3px}.hero{background:#eaf1fa;text-align:center;padding:48px 20px 42px}.hero h1{margin:0 0 12px;color:#092b78;font-size:38px;line-height:1.2}.hero p{max-width:760px;margin:0 auto;color:#35639a;font-size:17px}.container{width:min(1200px,calc(100% - 40px));margin:38px auto 64px}.guide-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}.guide-card{min-width:0;background:#fff;border:1px solid #e1e9f4;border-radius:10px;overflow:hidden;box-shadow:0 5px 18px rgba(9,43,120,.06);transition:transform .18s,box-shadow .18s}.guide-card:hover{transform:translateY(-3px);box-shadow:0 10px 25px rgba(9,43,120,.12)}.card-link{display:flex;height:100%;flex-direction:column;color:inherit;text-decoration:none}.card-image,.card-placeholder{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#eaf1fa}.card-placeholder{display:grid;place-items:center;color:#35639a;font-size:17px;font-weight:800;letter-spacing:1px}.card-content{display:flex;flex:1;flex-direction:column;align-items:flex-start;padding:20px}.card-content time{color:#75849a;font-size:13px}.card-content h2{margin:7px 0 10px;color:#092b78;font-size:21px;line-height:1.35}.card-summary{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;margin:0 0 18px;color:#5b6c82;font-size:14px;line-height:1.6}.read-more{margin-top:auto;color:#0646ad;font-size:14px;font-weight:800}.empty{grid-column:1/-1;padding:50px 20px;text-align:center;background:#fff;border:1px solid #e1e9f4;border-radius:10px}.empty h2{margin:0 0 8px;color:#092b78}.empty p{margin:0;color:#64748b}.breadcrumb{margin-bottom:22px;color:#75849a;font-size:14px}.breadcrumb a{color:#0646ad;text-decoration:none}.footer{padding:25px 20px;background:#062f78;color:#dbe8ff;text-align:center;font-size:13px}@media(max-width:900px){.guide-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hero h1{font-size:32px}}@media(max-width:600px){.header-inner{padding:17px 18px}.brand{font-size:21px}.hero{padding:34px 18px}.hero h1{font-size:28px}.hero p{font-size:15px}.container{width:calc(100% - 28px);margin:25px auto 42px}.guide-grid{grid-template-columns:1fr;gap:18px}.card-content{padding:17px}.card-content h2{font-size:19px}}</style></head><body>' +
    '<header class="site-header"><div class="header-inner"><a class="brand" href="/">GO TRUCK FINDER</a></div></header>' +
    '<section class="hero"><h1>Used Truck Buying Guides</h1><p>Practical advice to help you inspect used trucks, compare specifications and make more confident buying decisions.</p></section>' +
    '<main class="container"><div class="breadcrumb"><a href="/">Home</a> &nbsp;›&nbsp; <a href="/our-service.html">Our Service</a> &nbsp;›&nbsp; Buying Guides</div>' +
    '<section class="guide-grid" aria-label="Published buying guides">' + listing + '</section></main>' +
    '<footer class="footer">© GoTruckFinder. All rights reserved.</footer></body></html>';

  return new Response(context.request.method === "HEAD" ? null : html, {
    status:200,
    headers:{
      "Content-Type":"text/html; charset=UTF-8",
      "Cache-Control":"public, max-age=60, s-maxage=300",
      "X-Content-Type-Options":"nosniff"
    }
  });
}
