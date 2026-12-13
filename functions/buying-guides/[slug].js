const SITE_ORIGIN = "https://gotruckfinder.cscvehicle.workers.dev";
const PUBLIC_ORIGIN = "https://gotruckfinder.com";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
}

async function safeArticleHtml(value) {
  const allowedTags = new Set([
    "p","h2","h3","h4","ul","ol","li","strong","b","em","i",
    "blockquote","pre","code","table","thead","tbody","tr","th","td",
    "a","img","figure","figcaption","hr","br"
  ]);
  const safeUrl = (raw, kind) => {
    const candidate = String(raw || "").trim();
    if (!candidate || /[\u0000-\u0020]/.test(candidate)) return "";
    if (kind === "src") {
      try {
        const url = new URL(candidate);
        return url.protocol === "https:" && url.hostname === "images.gotruckfinder.com" &&
          url.pathname !== "/" && !url.search && !url.hash ? url.href : "";
      } catch { return ""; }
    }
    if (candidate.startsWith("/") && !candidate.startsWith("//")) return candidate;
    if (candidate.startsWith("#")) return candidate;
    try {
      const url = new URL(candidate);
      return url.protocol === "https:" ? url.href : "";
    } catch { return ""; }
  };
  const response = new Response(String(value || ""), {
    headers: { "Content-Type": "text/html; charset=UTF-8" }
  });
  return await new HTMLRewriter().on("*", {
    element(element) {
      const tag = element.tagName.toLowerCase();
      if (!allowedTags.has(tag)) {
        if (["script","style","iframe","object","embed","form","svg","math","template"].includes(tag)) {
          element.remove();
        } else {
          element.removeAndKeepContent();
        }
        return;
      }
      const attributesToRemove = [];
      const attributesToSet = [];
      for (const [name, raw] of element.attributes) {
        const attr = name.toLowerCase();
        const value = String(raw || "").trim();
        let keep = false;
        if (tag === "a" && attr === "href") {
          const url = safeUrl(value, "href");
          if (url) { attributesToSet.push(["href", url]); keep = true; }
        } else if (tag === "img" && attr === "src") {
          const url = safeUrl(value, "src");
          if (url) { attributesToSet.push(["src", url]); keep = true; }
        } else if ((tag === "img" || tag === "a" || tag === "th" || tag === "td") &&
                   (attr === "alt" || attr === "title")) {
          keep = true;
        } else if (["width","height","colspan","rowspan"].includes(attr) && /^\\d{1,4}$/.test(value)) {
          keep = true;
        }
        if (!keep) attributesToRemove.push(name);
      }
      for (const name of attributesToRemove) element.removeAttribute(name);
      for (const [name, value] of attributesToSet) element.setAttribute(name, value);
      if (tag === "img" && !element.getAttribute("src")) element.remove();
    }
  }).transform(response).text();
}

export async function onRequest(context) {
  if (context.request.method !== "GET" && context.request.method !== "HEAD") {
    return new Response("Method Not Allowed", { status:405, headers:{Allow:"GET, HEAD"} });
  }
  const slug = String(context.params?.slug || "").trim();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return new Response("Not Found",{status:404});
  let item;
  try {
    const response = await fetch(SITE_ORIGIN + "/api/public/buying-guides/" + encodeURIComponent(slug), {
      headers: { "Accept": "application/json" }
    });
    if (response.status === 404) return new Response("Not Found", {status:404});
    if (!response.ok) throw new Error("Public Buying Guides API returned " + response.status);
    const data = await response.json();
    item = data.item || null;
  } catch (error) {
    console.error("Buying Guide lookup failed:", error);
    return new Response("Buying Guides are temporarily unavailable.",{status:503,headers:{"Cache-Control":"no-store"}});
  }
  if (!item) return new Response("Not Found",{status:404});
  const title = item.seo_title || item.title;
  const description = item.meta_description || item.summary || "";
  const canonical = PUBLIC_ORIGIN + "/buying-guides/" + encodeURIComponent(item.slug) + "/";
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
  const body = await safeArticleHtml(item.body);
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml(title) + '</title><meta name="description" content="' + escapeHtml(description) + '">' +
    '<link rel="canonical" href="' + escapeHtml(canonical) + '">' +
    '<meta property="og:type" content="article"><meta property="og:title" content="' + escapeHtml(title) + '">' +
    '<meta property="og:description" content="' + escapeHtml(description) + '">' +
    (safeCoverUrl ? '<meta property="og:image" content="' + escapeHtml(safeCoverUrl) + '">' : "") +
    '<style>*{box-sizing:border-box}body{margin:0;color:#26364a;font:16px/1.75 Arial,sans-serif;background:#fff}.site-header{background:#0646ad;color:#fff;padding:18px max(20px,calc((100% - 1180px)/2));font-weight:bold}.site-header a{color:#fff;text-decoration:none}.wrap{max-width:1000px;margin:42px auto;padding:0 22px}.crumb{color:#64748b;font-size:14px;margin-bottom:18px}.crumb a{color:#0646ad}.article h1{font-size:36px;line-height:1.2;color:#17365f;margin:0 0 18px}.intro{font-size:18px;color:#52657d;margin-bottom:26px}.cover{display:block;width:100%;height:auto;max-height:520px;object-fit:contain;margin:24px auto;border-radius:8px}.article-content{overflow-wrap:anywhere}.article-content img{max-width:100%;height:auto}.article-content table{border-collapse:collapse;max-width:100%;display:block;overflow-x:auto}.article-content th,.article-content td{border:1px solid #d8e0ea;padding:9px 12px;text-align:left}.article-content a{color:#0646ad;font-weight:600}@media(max-width:650px){.wrap{margin:26px auto;padding:0 16px}.article h1{font-size:28px}}</style></head><body>' +
    '<header class="site-header"><a href="/">GO TRUCK FINDER</a></header><main class="wrap"><div class="crumb"><a href="/">Home</a> / <a href="/our-service.html">Our Service</a> / Buying Guides</div>' +
    '<article class="article"><h1>' + escapeHtml(item.title) + '</h1>' +
    (item.summary ? '<div class="intro">' + await safeArticleHtml(item.summary) + '</div>' : "") + cover +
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
