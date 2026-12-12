const SITE_ORIGIN = "https://gotruckfinder.com";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
}

function safeArticleHtml(value) {
  const allowedTags = new Set([
    "p","h2","h3","h4","ul","ol","li","strong","b","em","i",
    "blockquote","pre","code","table","thead","tbody","tr","th","td",
    "a","img","figure","figcaption","hr","br"
  ]);
  const voidTags = new Set(["img","hr","br"]);
  const safeUrl = (raw, kind) => {
    const value = String(raw || "").trim();
    if (!value || /[\u0000-\u0020]/.test(value)) return "";
    if (kind === "src") {
      try {
        const url = new URL(value);
        return url.protocol === "https:" && url.hostname === "images.gotruckfinder.com" &&
          url.pathname.startsWith("/buying-guides/") && !url.search && !url.hash ? url.href : "";
      } catch { return ""; }
    }
    if (value.startsWith("/") && !value.startsWith("//")) return value;
    if (value.startsWith("#")) return value;
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url.href : "";
    } catch { return ""; }
  };
  let html = String(value || "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\s*(script|style|iframe|object|embed|form|svg|math|template)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|iframe|object|embed|form|svg|math|template)\b[^>]*\/?>/gi, "");
  return html.replace(/<\/?([a-z0-9]+)\b([^>]*)>/gi, (whole, rawTag, rawAttrs) => {
    const tag = String(rawTag).toLowerCase();
    if (!allowedTags.has(tag)) return "";
    const closing = /^<\s*\//.test(whole);
    if (closing) return voidTags.has(tag) ? "" : "</" + tag + ">";
    const attrs = [];
    const attrPattern = /([a-zA-Z][a-zA-Z0-9_-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>]+))/g;
    let match;
    while ((match = attrPattern.exec(rawAttrs))) {
      const name = match[1].toLowerCase();
      const raw = match[2] ?? match[3] ?? match[4] ?? "";
      if (name === "href" && tag === "a") {
        const url = safeUrl(raw, "href");
        if (url) attrs.push('href="' + escapeHtml(url) + '"');
      } else if (name === "src" && tag === "img") {
        const url = safeUrl(raw, "src");
        if (url) attrs.push('src="' + escapeHtml(url) + '"');
      } else if ((name === "alt" || name === "title") && (tag === "img" || tag === "a" || tag === "th" || tag === "td")) {
        attrs.push(name + '="' + escapeHtml(raw) + '"');
      } else if (["width","height","colspan","rowspan"].includes(name) && /^\d{1,4}$/.test(raw)) {
        attrs.push(name + '="' + raw + '"');
      } else if (name === "target" && tag === "a" && raw === "_blank") {
        attrs.push('target="_blank"');
      }
    }
    if (tag === "a" && attrs.some(x => x.startsWith('target="_blank"'))) attrs.push('rel="noopener noreferrer"');
    if (tag === "img" && !attrs.some(x => x.startsWith("src="))) return "";
    return "<" + tag + (attrs.length ? " " + attrs.join(" ") : "") + ">";
  });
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
  let safeCoverUrl = "";
  if (item.cover_url) {
    try {
      const coverUrl = new URL(String(item.cover_url).trim());
      if (coverUrl.protocol === "https:" && coverUrl.hostname === "images.gotruckfinder.com" &&
          coverUrl.pathname.startsWith("/buying-guides/") && !coverUrl.search && !coverUrl.hash) safeCoverUrl = coverUrl.href;
    } catch {}
  }
  const cover = safeCoverUrl
    ? '<img class="cover" src="' + escapeHtml(safeCoverUrl) + '" alt="' + escapeHtml(item.image_alt || item.title) + '">'
    : "";
  const body = safeArticleHtml(item.body);
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml(title) + '</title><meta name="description" content="' + escapeHtml(description) + '">' +
    '<link rel="canonical" href="' + escapeHtml(canonical) + '">' +
    '<meta property="og:type" content="article"><meta property="og:title" content="' + escapeHtml(title) + '">' +
    '<meta property="og:description" content="' + escapeHtml(description) + '">' +
    (safeCoverUrl ? '<meta property="og:image" content="' + escapeHtml(safeCoverUrl) + '">' : "") +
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
