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
          (url.pathname.startsWith("/buying-guides/") || url.pathname.startsWith("/vehicles/")) && !url.search && !url.hash ? url.href : "";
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
  const canonical = item.slug === "second-hand-truck-mounted-crane-buying-guide" ? PUBLIC_ORIGIN + "/second-hand-truck-mounted-crane-buying-guide" : PUBLIC_ORIGIN + "/buying-guides/" + encodeURIComponent(item.slug) + "/";
  let safeCoverUrl = "";
  if (item.cover_url) {
    try {
      const coverUrl = new URL(String(item.cover_url).trim());
      if (coverUrl.protocol === "https:" && coverUrl.hostname === "images.gotruckfinder.com" &&
          (coverUrl.pathname.startsWith("/buying-guides/") || coverUrl.pathname.startsWith("/vehicles/")) && !coverUrl.search && !coverUrl.hash) safeCoverUrl = coverUrl.href;
    } catch {}
  }
  const cover = safeCoverUrl
    ? '<img class="cover" src="' + escapeHtml(safeCoverUrl) + '" alt="' + escapeHtml(item.image_alt || item.title) + '">'
    : "";
  const body = await safeArticleHtml(item.body);
  const footerCss = "#gtf-site-footer{display:block;width:100%;margin:0;padding:0;background:#073778;color:#d8e7fa;font:inherit}\n#gtf-site-footer *{box-sizing:border-box}\n#gtf-site-footer .gtf-footer-wrap{max-width:1080px;margin:0 auto;padding:14px 24px 8px}\n#gtf-site-footer .gtf-footer-grid{display:grid;grid-template-columns:1.15fr .8fr .95fr 1.3fr;gap:10px}\n#gtf-site-footer .gtf-footer-brand p,#gtf-site-footer .gtf-footer-contact p{margin:3px 0 0;color:#d8e7fa;font-size:13px;line-height:1.3}\n#gtf-site-footer .gtf-footer-logo{display:inline-block;color:#fff;font-size:22px;font-weight:800;letter-spacing:.5px;text-decoration:none}\n#gtf-site-footer .gtf-footer-col{display:flex;flex-direction:column;align-items:flex-start;gap:5px}\n#gtf-site-footer nav.gtf-footer-col{display:flex;flex-direction:column;gap:0;row-gap:0}\n#gtf-site-footer .gtf-footer-col h2{margin:0 0 1px;color:#fff;font-size:14px;font-weight:700;letter-spacing:.7px}\n#gtf-site-footer .gtf-footer-col a{display:block;margin:0;padding:0;min-height:0;height:auto;color:#d8e7fa;font-size:13px;line-height:1.15;text-decoration:none;overflow-wrap:anywhere}\n#gtf-site-footer .gtf-footer-col a:hover,#gtf-site-footer .gtf-footer-bottom a:hover{color:#fff;text-decoration:underline}\n#gtf-site-footer .gtf-footer-contact .gtf-footer-cta{display:inline-block;margin-top:3px;padding:7px 14px;border-radius:4px;background:#fff;color:#073778;font-weight:700;letter-spacing:.4px;text-decoration:none}\n#gtf-site-footer .gtf-footer-bottom{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:10px;padding-top:7px;border-top:1px solid rgba(216,231,250,.25);font-size:12px;line-height:1.3}\n#gtf-site-footer .gtf-footer-bottom a{color:#d8e7fa;text-decoration:none}\n@media(max-width:800px){#gtf-site-footer .gtf-footer-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 14px}}\n@media(max-width:520px){#gtf-site-footer .gtf-footer-wrap{padding:14px 20px 8px}#gtf-site-footer .gtf-footer-grid{grid-template-columns:1fr 1fr;gap:20px 14px}#gtf-site-footer .gtf-footer-brand,#gtf-site-footer .gtf-footer-contact{grid-column:1/-1}#gtf-site-footer .gtf-footer-bottom{align-items:flex-start;flex-direction:column;gap:8px;margin-top:10px}}";
  const footerHtml = "<footer id=\"gtf-site-footer\">\n<div class=\"gtf-footer-wrap\">\n<div class=\"gtf-footer-grid\">\n<section class=\"gtf-footer-brand\">\n<a class=\"gtf-footer-logo\" href=\"/\">GO TRUCK FINDER</a>\n<p>Your trusted partner for quality used commercial vehicles from China.</p>\n<p>Professional sourcing, vehicle inspection and reliable worldwide export services.</p>\n</section>\n<nav class=\"gtf-footer-col\" aria-label=\"Quick links\">\n<h2>QUICK LINKS</h2>\n<a href=\"/\">Home</a><a href=\"/about-us.html\">About Us</a>\n<a href=\"/our-service.html\">Our Service</a><a href=\"/news.html\">News &amp; Insights</a>\n<a href=\"/video.html\">Video Gallery</a>\n</nav>\n<nav class=\"gtf-footer-col\" aria-label=\"Our products\">\n<h2>OUR PRODUCTS</h2>\n<a href=\"/truck-cranes.html\">Truck Cranes</a>\n<a href=\"/aerial-work-platforms.html\">Aerial Work Platforms</a>\n<a href=\"/sanitation-trucks.html\">Sanitation Trucks</a>\n<a href=\"/tank-trucks.html\">Tank Trucks</a>\n</nav>\n<section class=\"gtf-footer-col gtf-footer-contact\">\n<h2>CONTACT US</h2>\n<a href=\"mailto:gotruckfinder@gmail.com\">gotruckfinder@gmail.com</a>\n<a href=\"https://wa.me/8617362687151\" target=\"_blank\" rel=\"noopener noreferrer\">WhatsApp: +86 173 6268 7151</a>\n<p>No. 369, Naojiao Zone,<br>Suizhou City, Hubei Province,<br>China</p>\n<a class=\"gtf-footer-cta\" href=\"https://gotruckfinder.com/#contact\">GET A QUOTE</a>\n</section>\n</div>\n<div class=\"gtf-footer-bottom\">\n<span>© <span class=\"gtf-footer-year\"></span> Go Truck Finder. All Rights Reserved.</span>\n<a href=\"/sitemap.xml\">XML Sitemap</a>\n</div>\n</div>\n</footer>";
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml(title) + '</title><meta name="description" content="' + escapeHtml(description) + '">' +
    '<link rel="canonical" href="' + escapeHtml(canonical) + '">' +
    '<meta property="og:type" content="article"><meta property="og:title" content="' + escapeHtml(title) + '">' +
    '<meta property="og:description" content="' + escapeHtml(description) + '">' +
    (safeCoverUrl ? '<meta property="og:image" content="' + escapeHtml(safeCoverUrl) + '">' : "") +
    '<style>.site-header{width:100%;min-height:88px;display:flex;align-items:center;gap:24px;padding:14px clamp(20px,4vw,64px);position:relative;z-index:1000;background:#0646ad;box-sizing:border-box}.site-nav{display:flex;flex:1 1 auto;min-width:0;align-items:center;justify-content:space-between;gap:12px;white-space:nowrap}.site-nav>a,.nav-dropdown{flex:1 1 0;min-width:0}.site-nav>a,.nav-products{display:flex;align-items:center;justify-content:center;padding:14px 4px;color:#fff;text-decoration:none;font:900 18px Arial,sans-serif;letter-spacing:.3px;text-align:center;border:0;border-bottom:3px solid transparent;background:transparent;cursor:pointer}.site-nav>a:hover,.nav-products:hover,.site-nav>a:focus-visible,.nav-products:focus-visible{color:#fff;border-bottom-color:#1685ff;outline-offset:3px}.nav-dropdown{position:relative;display:flex;justify-content:center}.nav-products{width:100%;gap:7px}.nav-dropdown-menu{display:none;position:absolute;left:0;top:100%;min-width:245px;padding:8px 0;background:#fff;border:1px solid #dce9ff;border-radius:0 0 10px 10px;box-shadow:0 10px 24px rgba(9,43,120,.16);z-index:1100}.nav-dropdown-menu a{display:block;padding:12px 18px;color:#092b78;font-size:15px;font-weight:700;white-space:nowrap;text-decoration:none}.nav-dropdown-menu a:hover{background:#f0f6ff;color:#0064d8}.nav-dropdown:hover .nav-dropdown-menu,.nav-dropdown:focus-within .nav-dropdown-menu,.nav-dropdown.products-open .nav-dropdown-menu{display:block}.nav-toggle{display:none;border:0;border-radius:6px;background:#fff;color:#0646ad;padding:10px 13px;font-size:20px;cursor:pointer}.quote-button{position:relative;flex:0 0 48px;width:48px;height:48px;display:flex;align-items:center;justify-content:center;background:#fff;color:#0646ad;border-radius:8px;text-decoration:none;font-size:22px}.quote-label{position:absolute;right:0;top:calc(100% + 8px);padding:7px 10px;border-radius:5px;background:#092b78;color:#fff;font-size:12px;font-weight:800;white-space:nowrap;opacity:0;visibility:hidden}.quote-button:hover .quote-label{opacity:1;visibility:visible}@media(max-width:900px){.site-header{flex-wrap:wrap;gap:10px;padding:12px 18px}.nav-toggle{display:block;margin-left:auto}.quote-button{display:none}.site-nav{display:none;flex:0 0 100%;width:100%;flex-direction:column;align-items:stretch;gap:0;white-space:normal}.site-nav.open{display:flex}.site-nav>a,.nav-dropdown{width:100%;flex:auto;justify-content:flex-start}.site-nav>a,.nav-products{justify-content:flex-start;width:100%;padding:12px 10px;font-size:15px;text-align:left}.nav-dropdown{display:block}.nav-dropdown-menu{position:static;min-width:0;box-shadow:none;border-radius:8px}.nav-dropdown-menu a{white-space:normal}}*{box-sizing:border-box}body{margin:0;color:#26364a;font:16px/1.75 Arial,sans-serif;background:#fff}.site-header{background:#0646ad;color:#fff;padding:18px max(20px,calc((100% - 1180px)/2));font-weight:bold}.site-header a{color:#fff;text-decoration:none}.wrap{max-width:1000px;margin:42px auto;padding:0 22px}.crumb{color:#64748b;font-size:14px;margin-bottom:18px}.crumb a{color:#0646ad}.article h1{font-size:36px;line-height:1.2;color:#17365f;margin:0 0 18px}.intro{font-size:18px;color:#52657d;margin-bottom:26px}.cover{display:block;width:100%;height:auto;max-height:520px;object-fit:contain;margin:24px auto;border-radius:8px}.article-content{overflow-wrap:anywhere}.article-content img{max-width:100%;height:auto}.article-content table{border-collapse:collapse;max-width:100%;display:block;overflow-x:auto}.article-content th,.article-content td{border:1px solid #d8e0ea;padding:9px 12px;text-align:left}.article-content a{color:#0646ad;font-weight:600}' +
    footerCss +
    '@media(max-width:650px){.wrap{margin:26px auto;padding:0 16px}.article h1{font-size:28px}}</style></head><body>' +
    '<header class="site-header"><button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span aria-hidden="true">☰</span></button><nav class="site-nav" aria-label="Main navigation"><a href="/">HOME</a><div class="nav-dropdown"><button class="nav-products" type="button" aria-expanded="false">PRODUCTS <span aria-hidden="true">⌄</span></button><div class="nav-dropdown-menu"><a href="/truck-cranes">TRUCK CRANES</a><a href="/aerial-work-platforms">AERIAL WORK PLATFORMS</a><a href="/sanitation-trucks">SANITATION TRUCKS</a><a href="/tank-trucks">TANK TRUCKS</a></div></div><a href="/news.html">NEWS</a><a href="/video.html">VIDEO</a><div class="nav-dropdown"><button class="nav-products" type="button" aria-expanded="false">OUR SERVICE <span aria-hidden="true">⌄</span></button><div class="nav-dropdown-menu"><a href="/our-service.html">OUR SERVICE</a><a href="/about-us.html">ABOUT US</a><a href="/buying-guides/">BUYING GUIDES</a></div></div></nav><a class="quote-button" href="/#contact" aria-label="Get a quote" title="Get a quote">✉<span class="quote-label">GET A QUOTE</span></a></header><main class="wrap"><div class="crumb"><a href="/">Home</a> / <a href="/our-service.html">Our Service</a> / Buying Guides</div>' +
    '<article class="article"><h1>' + escapeHtml(item.title) + '</h1>' +
    (item.summary ? '<div class="intro">' + await safeArticleHtml(item.summary) + '</div>' : "") + cover +
    '<div class="article-content">' + body + '</div></article></main>' +
    footerHtml +
    '<script>document.querySelector("#gtf-site-footer .gtf-footer-year").textContent=new Date().getFullYear();</script>' + '<script>(function(){document.querySelectorAll(".site-header .nav-dropdown > button").forEach(function(button){button.addEventListener("click",function(){var d=button.closest(".nav-dropdown");var open=d.classList.toggle("products-open");button.setAttribute("aria-expanded",String(open));});});var toggle=document.querySelector(".nav-toggle");var nav=document.querySelector(".site-nav");if(toggle&&nav)toggle.addEventListener("click",function(){var open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});})();</script></body></html>';
  return new Response(context.request.method === "HEAD" ? null : html, {
    status:200,
    headers:{
      "Content-Type":"text/html; charset=UTF-8",
      "Cache-Control":"public, max-age=60, s-maxage=300",
      "X-Content-Type-Options":"nosniff"
    }
  });
}
