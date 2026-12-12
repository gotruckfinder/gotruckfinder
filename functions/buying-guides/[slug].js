const SITE_ORIGIN = "https://gotruckfinder.com";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
}

function safeArticleHtml(value) {
  // The editor stores trusted administrator-authored markup. Remove active
  // document-level elements and inline event handlers before rendering.
  return String(value || "")
    .replace(/<\s*(script|style|iframe|object|embed|form|input|button)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|iframe|object|embed|form|input|button)\b[^>]*\/?>/gi, "")
    .replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s+javascript\s*:/gi, " ")
    .replace(/\b(href|src)\s*=\s*(["'])\s*(?:javascript|data)\s*:[\s\S]*?\2/gi, '$1="#"');
}

export async function onRequest(context) {
  if (context.request.method !== "GET" && context.request.method !== "HEAD") {
    return new Response("Method Not Allowed", { status:405, headers:{Allow:"GET, HEAD"} });
  }
  const db = context.env?.DB;
  if (!db) return new Response("Database unavailable", {status:503});
  const slug = String(context.params?.slug || "").trim();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return new Response("Not Found",{status:404});
  let item;
  try {
    item = await db.prepare(
      "SELECT title,slug,summary,body,cover_url,seo_title,meta_description,image_alt,published_at FROM buying_guides WHERE slug=? AND status='published' LIMIT 1"
    ).bind(slug).first();
  } catch (error) {
    console.error("Buying Guide lookup failed:", error);
    return new Response("Buying Guides are temporarily unavailable.",{status:503,headers:{"Cache-Control":"no-store"}});
  }
  if (!item) return new Response("Not Found",{status:404});
  const title = item.seo_title || item.title;
  const description = item.meta_description || item.summary || "";
  const canonical = SITE_ORIGIN + "/buying-guides/" + encodeURIComponent(item.slug) + "/";
  const cover = item.cover_url
    ? '<img class="cover" src="' + escapeHtml(item.cover_url) + '" alt="' + escapeHtml(item.image_alt || item.title) + '">'
    : "";
  const body = safeArticleHtml(item.body);
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml(title) + '</title><meta name="description" content="' + escapeHtml(description) + '">' +
    '<link rel="canonical" href="' + escapeHtml(canonical) + '">' +
    '<meta property="og:type" content="article"><meta property="og:title" content="' + escapeHtml(title) + '">' +
    '<meta property="og:description" content="' + escapeHtml(description) + '">' +
    (item.cover_url ? '<meta property="og:image" content="' + escapeHtml(item.cover_url) + '">' : "") +
    '<style>*{box-sizing:border-box}body{margin:0;color:#26364a;font:16px/1.75 Arial,sans-serif;background:#fff}.site-header{background:#0646ad;color:#fff;padding:18px max(20px,calc((100% - 1180px)/2));font-weight:bold}.site-header a{color:#fff;text-decoration:none}.wrap{max-width:1000px;margin:42px auto;padding:0 22px}.crumb{color:#64748b;font-size:14px;margin-bottom:18px}.crumb a{color:#0646ad}.article h1{font-size:36px;line-height:1.2;color:#17365f;margin:0 0 18px}.intro{font-size:18px;color:#52657d;margin-bottom:26px}.cover{display:block;width:100%;height:auto;max-height:520px;object-fit:contain;margin:24px auto;border-radius:8px}.article-content{overflow-wrap:anywhere}.article-content img{max-width:100%;height:auto}.article-content table{border-collapse:collapse;max-width:100%;display:block;overflow-x:auto}.article-content th,.article-content td{border:1px solid #d8e0ea;padding:9px 12px;text-align:left}.article-content a{color:#0646ad;font-weight:600}@media(max-width:650px){.wrap{margin:26px auto;padding:0 16px}.article h1{font-size:28px}}</style></head><body>' +
    '<header class="site-header"><a href="/">GO TRUCK FINDER</a></header><main class="wrap"><div class="crumb"><a href="/">Home</a> / <a href="/our-service.html">Our Service</a> / Buying Guides</div>' +
    '<article class="article"><h1>' + escapeHtml(item.title) + '</h1>' +
    (item.summary ? '<div class="intro">' + safeArticleHtml(item.summary) + '</div>' : "") + cover +
    '<div class="article-content">' + body + '</div></article></main></body></html>';
  return new Response(context.request.method === "HEAD" ? null : html, {
    status:200,
    headers:{
      "Content-Type":"text/html; charset=UTF-8",
      "Cache-Control":"public, max-age=60, s-maxage=300",
      "X-Content-Type-Options":"nosniff"
    }
  });
}
