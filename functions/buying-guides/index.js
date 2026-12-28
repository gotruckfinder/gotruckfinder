const SITE_ORIGIN = "https://gotruckfinder.cscvehicle.workers.dev";
const PUBLIC_ORIGIN = "https://gotruckfinder.com";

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
      (url.pathname.startsWith("/buying-guides/") || url.pathname.startsWith("/vehicles/")) &&
      !url.search && !url.hash ? url.href : "";
  } catch {
    return "";
  }
}

export async function onRequest(context) {
  if (context.request.method !== "GET" && context.request.method !== "HEAD") {
    return new Response("Method Not Allowed", { status:405, headers:{Allow:"GET, HEAD"} });
  }

  let items;
  try {
    const response = await fetch(SITE_ORIGIN + "/api/public/buying-guides", {
      headers: { "Accept": "application/json" }
    });
    if (!response.ok) throw new Error("Public Buying Guides API returned " + response.status);
    const data = await response.json();
    items = Array.isArray(data.items) ? data.items : [];
  } catch (error) {
    console.error("Buying Guides list lookup failed:", error);
    return new Response("Buying Guides are temporarily unavailable.", {
      status:503,
      headers:{"Content-Type":"text/plain; charset=UTF-8","Cache-Control":"no-store"}
    });
  }

  const cards = items.map(item => {
    const href = item.slug === "second-hand-truck-mounted-crane-buying-guide" ? "/second-hand-truck-mounted-crane-buying-guide" : "/buying-guides/" + encodeURIComponent(item.slug) + "/";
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
    '<link rel="canonical" href="' + PUBLIC_ORIGIN + '/buying-guides/">' +
    '<meta property="og:type" content="website"><meta property="og:title" content="Used Truck Buying Guides | GoTruckFinder">' +
    '<meta property="og:description" content="Practical buying guides for used truck cranes and commercial vehicles from China.">' +
    '<link rel="stylesheet" href="/navigation-mobile.css?v=1">' +
    '<style>.site-header{width:100%;min-height:88px;display:flex;align-items:center;gap:24px;padding:14px clamp(20px,4vw,64px);position:relative;z-index:1000;background:#0646ad;box-sizing:border-box}.site-nav{display:flex;flex:1 1 auto;min-width:0;align-items:center;justify-content:space-between;gap:12px;white-space:nowrap}.site-nav>a,.nav-dropdown{flex:1 1 0;min-width:0}.site-nav>a,.nav-products{display:flex;align-items:center;justify-content:center;padding:14px 4px;color:#fff;text-decoration:none;font:900 18px Arial,sans-serif;letter-spacing:.3px;text-align:center;border:0;border-bottom:3px solid transparent;background:transparent;cursor:pointer}.site-nav>a:hover,.nav-products:hover,.site-nav>a:focus-visible,.nav-products:focus-visible{color:#fff;border-bottom-color:#1685ff;outline-offset:3px}.nav-dropdown{position:relative;display:flex;justify-content:center}.nav-products{width:100%;gap:7px}.nav-subdropdown{position:relative}.nav-subproducts{display:flex;align-items:center;justify-content:space-between;width:100%;padding:12px 18px;border:0;background:#fff;color:#092b78;font:inherit;font-size:15px;font-weight:700;text-align:left;white-space:nowrap;cursor:pointer}.nav-subproducts:hover{background:#f0f6ff;color:#0064d8}.nav-subdropdown-menu{display:none;position:absolute;left:100%;top:0;min-width:180px;padding:8px 0;background:#fff;border:1px solid #dce9ff;border-radius:8px;box-shadow:0 10px 24px rgba(9,43,120,.16);z-index:1200}.nav-subdropdown-menu a{display:block;padding:12px 16px;color:#092b78;font-size:14px;font-weight:700;white-space:normal}.nav-subdropdown:hover .nav-subdropdown-menu,.nav-subdropdown:focus-within .nav-subdropdown-menu,.nav-subdropdown.submenu-open .nav-subdropdown-menu{display:block}.nav-dropdown-menu{display:none;position:absolute;left:0;top:100%;min-width:245px;padding:8px 0;background:#fff;border:1px solid #dce9ff;border-radius:0 0 10px 10px;box-shadow:0 10px 24px rgba(9,43,120,.16);z-index:1100}.nav-dropdown-menu a{display:block;padding:12px 18px;color:#092b78;font-size:15px;font-weight:700;white-space:nowrap;text-decoration:none}.nav-dropdown-menu a:hover{background:#f0f6ff;color:#0064d8}.nav-dropdown:hover .nav-dropdown-menu,.nav-dropdown:focus-within .nav-dropdown-menu,.nav-dropdown.products-open .nav-dropdown-menu{display:block}.nav-toggle{display:none;border:0;border-radius:6px;background:#fff;color:#0646ad;padding:10px 13px;font-size:20px;cursor:pointer}.quote-button{position:relative;flex:0 0 48px;width:48px;height:48px;display:flex;align-items:center;justify-content:center;background:#fff;color:#0646ad;border-radius:8px;text-decoration:none;font-size:22px}.quote-label{position:absolute;right:0;top:calc(100% + 8px);padding:7px 10px;border-radius:5px;background:#092b78;color:#fff;font-size:12px;font-weight:800;white-space:nowrap;opacity:0;visibility:hidden}.quote-button:hover .quote-label{opacity:1;visibility:visible}@media(max-width:900px){.site-header{flex-wrap:wrap;gap:10px;padding:12px 18px}.nav-toggle{display:block;margin-left:auto}.quote-button{display:none}.site-nav{display:none;flex:0 0 100%;width:100%;flex-direction:column;align-items:stretch;gap:0;white-space:normal}.site-nav.open{display:flex}.site-nav>a,.nav-dropdown{width:100%;flex:auto;justify-content:flex-start}.site-nav>a,.nav-products{justify-content:flex-start;width:100%;padding:12px 10px;font-size:15px;text-align:left}.nav-dropdown{display:block}.nav-dropdown-menu{position:static;min-width:0;box-shadow:none;border-radius:8px}.nav-dropdown-menu a{white-space:normal}}*{box-sizing:border-box}body{margin:0;background:#f7f9fc;color:#26364a;font:16px/1.65 Arial,Helvetica,sans-serif}.site-header{background:#0646ad;color:#fff}.header-inner{max-width:1200px;margin:auto;padding:22px 24px}.brand{color:#fff;text-decoration:none;font-size:24px;font-weight:900;letter-spacing:.3px}.hero{background:#eaf1fa;text-align:center;padding:48px 20px 42px}.hero h1{margin:0 0 12px;color:#092b78;font-size:38px;line-height:1.2}.hero p{max-width:760px;margin:0 auto;color:#35639a;font-size:17px}.container{width:min(1200px,calc(100% - 40px));margin:38px auto 64px}.guide-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}.guide-card{min-width:0;background:#fff;border:1px solid #e1e9f4;border-radius:10px;overflow:hidden;box-shadow:0 5px 18px rgba(9,43,120,.06);transition:transform .18s,box-shadow .18s}.guide-card:hover{transform:translateY(-3px);box-shadow:0 10px 25px rgba(9,43,120,.12)}.card-link{display:flex;height:100%;flex-direction:column;color:inherit;text-decoration:none}.card-image,.card-placeholder{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#eaf1fa}.card-placeholder{display:grid;place-items:center;color:#35639a;font-size:17px;font-weight:800;letter-spacing:1px}.card-content{display:flex;flex:1;flex-direction:column;align-items:flex-start;padding:20px}.card-content time{color:#75849a;font-size:13px}.card-content h2{margin:7px 0 10px;color:#092b78;font-size:21px;line-height:1.35}.card-summary{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;margin:0 0 18px;color:#5b6c82;font-size:14px;line-height:1.6}.read-more{margin-top:auto;color:#0646ad;font-size:14px;font-weight:800}.empty{grid-column:1/-1;padding:50px 20px;text-align:center;background:#fff;border:1px solid #e1e9f4;border-radius:10px}.empty h2{margin:0 0 8px;color:#092b78}.empty p{margin:0;color:#64748b}.breadcrumb{margin-bottom:22px;color:#75849a;font-size:14px}.breadcrumb a{color:#0646ad;text-decoration:none}.footer{padding:25px 20px;background:#062f78;color:#dbe8ff;text-align:center;font-size:13px}@media(max-width:900px){.guide-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hero h1{font-size:32px}}@media(max-width:600px){.header-inner{padding:17px 18px}.brand{font-size:21px}.hero{padding:34px 18px}.hero h1{font-size:28px}.hero p{font-size:15px}.container{width:calc(100% - 28px);margin:25px auto 42px}.guide-grid{grid-template-columns:1fr;gap:18px}.card-content{padding:17px}.card-content h2{font-size:19px}}</style></head><body>' +
    '<header class="site-header"><button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span aria-hidden="true">☰</span></button><nav class="site-nav" aria-label="Main navigation"><a href="/">HOME</a><div class="nav-dropdown"><button class="nav-products" type="button" aria-expanded="false">PRODUCTS <span aria-hidden="true">⌄</span></button><div class="nav-dropdown-menu"><div class="nav-subdropdown"><button class="nav-subproducts" type="button" aria-label="Open Truck Cranes category" onclick="window.location.href=\'/truck-cranes\'">TRUCK CRANES <span class="nav-chevron-right" aria-hidden="true">›</span></button><div class="nav-subdropdown-menu"><a href="/truck-cranes/xcmg/">XCMG</a><a href="/truck-cranes/sany/">SANY</a><a href="/truck-cranes/others/">OTHERS</a></div></div><a href="/aerial-work-platforms">AERIAL WORK PLATFORMS</a><a href="/sanitation-trucks">SANITATION TRUCKS</a><a href="/tank-trucks">TANK TRUCKS</a></div></div><a href="/news.html">NEWS</a><a href="/video.html">VIDEO</a><div class="nav-dropdown"><button class="nav-products" type="button" aria-expanded="false">OUR SERVICE <span aria-hidden="true">⌄</span></button><div class="nav-dropdown-menu"><a href="/our-service.html">OUR SERVICE</a><a href="/about-us.html">ABOUT US</a><a href="/buying-guides/">BUYING GUIDES</a></div></div></nav><a class="quote-button" href="/#contact" aria-label="Get a quote" title="Get a quote">✉<span class="quote-label">GET A QUOTE</span></a></header>' +
    '<section class="hero"><h1>Used Truck Buying Guides</h1><p>Practical advice to help you inspect used trucks, compare specifications and make more confident buying decisions.</p></section>' +
    '<main class="container"><div class="breadcrumb"><a href="/">Home</a> &nbsp;›&nbsp; <a href="/our-service.html">Our Service</a> &nbsp;›&nbsp; Buying Guides</div>' +
    '<section class="guide-grid" aria-label="Published buying guides">' + listing + '</section></main>' +
    '<footer class="footer">© GoTruckFinder. All rights reserved.</footer>' + '<script>(function(){document.querySelectorAll(".site-header .nav-subproducts").forEach(function(button){button.addEventListener("click",function(){var item=button.closest(".nav-subdropdown");var open=item.classList.toggle("submenu-open");button.setAttribute("aria-expanded",String(open));});});document.querySelectorAll(".site-header .nav-dropdown > button").forEach(function(button){button.addEventListener("click",function(){var d=button.closest(".nav-dropdown");var open=d.classList.toggle("products-open");button.setAttribute("aria-expanded",String(open));});});var toggle=document.querySelector(".nav-toggle");var nav=document.querySelector(".site-nav");if(toggle&&nav)toggle.addEventListener("click",function(){var open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});})();</script><script src="/footer.js?v=20261227-8" defer></script></body></html>';

  return new Response(context.request.method === "HEAD" ? null : html, {
    status:200,
    headers:{
      "Content-Type":"text/html; charset=UTF-8",
      "Cache-Control":"public, max-age=60, s-maxage=300",
      "X-Content-Type-Options":"nosniff"
    }
  });
}
