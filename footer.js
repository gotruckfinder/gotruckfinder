(() => {
  // Desktop social dock: fixed at the lower-right corner; mobile positioning remains unchanged.
  const installSocialDock = () => {
    if (document.getElementById("gtf-social-dock")) return;
    const dock = document.createElement("nav");
    dock.id = "gtf-social-dock";
    dock.setAttribute("aria-label", "Share and follow Go Truck Finder");
    dock.innerHTML = `
      <button class="gtf-social-link gtf-share" type="button" aria-label="Open social links" title="Open social links" aria-expanded="false">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8 15.8 6.2M8.2 13.2l7.6 4.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
      <a class="gtf-social-link gtf-facebook" href="https://www.facebook.com/gotruckfinder/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4z"/></svg>
      </a>
      <a class="gtf-social-link gtf-youtube" href="https://www.youtube.com/@gotruckfinder" target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
      </a>
      <a class="gtf-social-link gtf-tiktok" href="https://www.tiktok.com/@findtruck" target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 7.1a6.8 6.8 0 0 1-4.2-1.4v8.1a6.1 6.1 0 1 1-5.3-6.1v3.2a2.9 2.9 0 1 0 2.1 2.8V2.5h3.2c.2 2 1.8 3.6 4.2 3.8v.8z"/></svg>
      </a>
      <a class="gtf-social-link gtf-whatsapp" href="https://wa.me/8613581390191" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.6A11.8 11.8 0 0 0 20.5 3.5zM12 21a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.5.9.9-3.4-.2-.4A9.8 9.8 0 1 1 12 21zm5.4-7.3c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2s-.8.9-.9 1.1-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6s-.7-1.6-1-2.2c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4 1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.3-.6-.4z"/></svg>
      </a>`;
    document.body.appendChild(dock);
    if (document.querySelector("main#home")) dock.classList.add("gtf-home-compact");

    const applySocialDockPosition = () => { dock.removeAttribute("style"); };
    applySocialDockPosition();

    const style = document.createElement("style");
    style.id = "gtf-social-dock-styles";
    style.textContent = `
      #gtf-social-dock{position:fixed!important;top:auto!important;right:12px!important;left:auto!important;bottom:24px!important;transform:none!important;z-index:9999!important;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;margin:0!important;padding:7px;width:max-content!important;min-width:0!important;max-width:calc(100vw - 24px)!important;height:auto!important;min-height:0!important;box-sizing:border-box!important;background:#fff;border:1px solid #e3eaf3;border-radius:16px;box-shadow:0 5px 22px rgba(9,35,75,.14)}
      #gtf-social-dock *{box-sizing:border-box}
      #gtf-social-dock .gtf-social-link{appearance:none;-webkit-appearance:none;width:40px;height:40px;min-height:40px;display:flex;align-items:center;justify-content:center;padding:10px;border:1px solid #e3e8ef;border-radius:13px;background:#fff;color:#092b4c;text-decoration:none;cursor:pointer;transition:background .18s ease,transform .18s ease,box-shadow .18s ease}
      #gtf-social-dock .gtf-social-link:hover{background:#f0f5fb;transform:scale(1.06);box-shadow:0 3px 10px rgba(9,35,75,.12)}
      #gtf-social-dock svg{display:block;width:27px;height:27px;flex:0 0 27px;fill:currentColor}
      #gtf-social-dock .gtf-share{background:#092b4c;color:#fff;border-color:#092b4c}
      #gtf-social-dock .gtf-share:hover{background:#0646ad}
      #gtf-social-dock.gtf-home-compact .gtf-social-link:not(.gtf-share){display:none}
      #gtf-social-dock.gtf-home-compact .gtf-share{width:46px;height:46px;min-height:46px;border-radius:50%;padding:10px;box-shadow:0 3px 12px rgba(9,35,75,.22)}
      #gtf-social-dock.gtf-home-compact[data-expanded="true"]{padding:7px;background:#fff;border:1px solid #e3eaf3;border-radius:16px;box-shadow:0 5px 22px rgba(9,35,75,.16)}
      #gtf-social-dock.gtf-home-compact[data-expanded="true"] .gtf-social-link:not(.gtf-share){display:flex}
      #gtf-social-dock .gtf-facebook svg{color:#1877f2}
      #gtf-social-dock .gtf-youtube svg{color:#ff0033}
      #gtf-social-dock .gtf-tiktok svg{color:#111}
      #gtf-social-dock .gtf-whatsapp{background:#20c96b;color:#fff;border-color:#20c96b}
      #gtf-social-dock .gtf-whatsapp svg{color:#fff}
      @media(max-width:700px){
        #gtf-social-dock{position:fixed!important;top:auto!important;right:12px!important;left:auto!important;bottom:calc(env(safe-area-inset-bottom,0px) + 16px)!important;transform:none!important;z-index:9999!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:6px!important;margin:0!important;padding:0!important;width:max-content!important;min-width:0!important;max-width:calc(100vw - 24px)!important;height:auto!important;min-height:0!important;box-sizing:border-box!important;background:transparent;border:0;border-radius:0;box-shadow:none}
        #gtf-social-dock .gtf-social-link{width:42px;height:42px;min-height:42px;padding:8px;border-radius:11px}
        #gtf-social-dock .gtf-social-link:not(.gtf-share){display:none}
        #gtf-social-dock .gtf-share{width:46px;height:46px;min-height:46px;border-radius:50%;box-shadow:0 3px 12px rgba(9,35,75,.22)}
        #gtf-social-dock[data-expanded="true"]{padding:7px;background:#fff;border:1px solid #e3eaf3;border-radius:16px;box-shadow:0 5px 22px rgba(9,35,75,.16)}
        #gtf-social-dock[data-expanded="true"] .gtf-social-link:not(.gtf-share){display:flex}
        #gtf-social-dock svg{width:24px;height:24px;flex-basis:24px}
      }
    `;
    document.head.appendChild(style);

    const shareButton = dock.querySelector(".gtf-share");
    shareButton.addEventListener("click", async () => {
      if (window.matchMedia("(max-width: 700px)").matches || dock.classList.contains("gtf-home-compact")) {
        const expanded = dock.dataset.expanded === "true";
        dock.dataset.expanded = expanded ? "false" : "true";
        shareButton.setAttribute("aria-expanded", expanded ? "false" : "true");
        shareButton.setAttribute("aria-label", expanded ? "Open social links" : "Close social links");
        shareButton.setAttribute("title", expanded ? "Open social links" : "Close social links");
        return;
      }
      const shareData = { title: document.title, text: "Go Truck Finder", url: window.location.href };
      if (navigator.share) {
        try { await navigator.share(shareData); }
        catch (error) { if (error && error.name !== "AbortError") console.error("Share failed:", error); }
        return;
      }
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(window.location.href);
        } else {
          const field = document.createElement("textarea");
          field.value = window.location.href;
          field.setAttribute("readonly", "");
          field.style.position = "fixed";
          field.style.opacity = "0";
          document.body.appendChild(field);
          field.select();
          const copied = document.execCommand("copy");
          field.remove();
          if (!copied) throw new Error("Clipboard copy unavailable");
        }
        shareButton.setAttribute("title", "Link copied");
        shareButton.setAttribute("aria-label", "Link copied");
        window.setTimeout(() => {
          shareButton.setAttribute("title", "Share this page");
          shareButton.setAttribute("aria-label", "Share this page");
        }, 1800);
      } catch (error) {
        window.prompt("Copy this page link:", window.location.href);
      }
    });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", installSocialDock);
  else installSocialDock();
})();
(() => {
  const install = () => {
    const footer = document.querySelector("footer");
    if (!footer || footer.dataset.gtfFooter === "true") return;
    footer.dataset.gtfFooter = "true";
    footer.id = "gtf-site-footer";
    footer.innerHTML = `
      <div class="gtf-footer-wrap">
        <div class="gtf-footer-grid">
          <section class="gtf-footer-brand">
            <a class="gtf-footer-logo" href="/">GO TRUCK FINDER</a>
            <p>Your trusted partner for quality used commercial vehicles from China.</p>
            <p>Professional sourcing, vehicle inspection and reliable worldwide export services.</p>
          </section>
          <nav class="gtf-footer-col" aria-label="Quick links">
            <h2>QUICK LINKS</h2>
            <a href="/">Home</a><a href="/about-us">About Us</a>
            <a href="/our-service">Our Service</a><a href="/news">News &amp; Insights</a>
            <a href="/video">Video Gallery</a>
          </nav>
          <nav class="gtf-footer-col" aria-label="Our products">
            <h2>OUR PRODUCTS</h2>
            <a href="/truck-cranes">Truck Cranes</a>
            <a href="/aerial-work-platforms">Aerial Work Platforms</a>
            <a href="/sanitation-trucks">Sanitation Trucks</a>
            <a href="/tank-trucks">Tank Trucks</a>
          </nav>
          <section class="gtf-footer-col gtf-footer-contact">
            <h2>CONTACT US</h2>
            <a href="mailto:gotruckfinder@gmail.com">gotruckfinder@gmail.com</a>
            <a href="https://wa.me/8613581390191" target="_blank" rel="noopener">WhatsApp: +86 135 8139 0191</a>
            <p>No. 369, Naojiao Zone,<br>Suizhou City, Hubei Province,<br>China</p>
            <a class="gtf-footer-cta" href="https://gotruckfinder.com/#contact">GET A QUOTE</a>
          </section>
        </div>
        <div class="gtf-footer-bottom">
          <span>© <span class="gtf-footer-year"></span> Go Truck Finder. All Rights Reserved.</span>
          <a href="/sitemap.xml">XML Sitemap</a>
        </div>
      </div>`;
    const style = document.createElement("style");
    style.id = "gtf-footer-styles";
    style.textContent = `
      #gtf-site-footer{display:block!important;width:100%;margin:0!important;padding:0!important;border:0!important;min-height:0!important;background:#073778!important;color:#d8e7fa!important;font:inherit}
      #gtf-site-footer *{box-sizing:border-box}
      #gtf-site-footer .gtf-footer-wrap{max-width:1080px;margin:0 auto;padding:14px 24px 8px}
      #gtf-site-footer .gtf-footer-grid{display:grid;grid-template-columns:1.15fr .8fr .95fr 1.3fr;gap:10px}
      #gtf-site-footer .gtf-footer-brand p,#gtf-site-footer .gtf-footer-contact p{margin:3px 0 0;color:#d8e7fa;font-size:13px;line-height:1.3}
      #gtf-site-footer .gtf-footer-logo{display:inline-block;color:#fff!important;font-size:22px;font-weight:800;letter-spacing:.5px;text-decoration:none}
      #gtf-site-footer .gtf-footer-col{display:flex;flex-direction:column;align-items:flex-start;gap:5px}
      #gtf-site-footer nav.gtf-footer-col{display:flex!important;flex-direction:column!important;gap:0!important;row-gap:0!important}
      #gtf-site-footer .gtf-footer-col h2{margin:0 0 1px;color:#fff;font-size:14px;font-weight:700;letter-spacing:.7px}
      #gtf-site-footer .gtf-footer-col a{display:block!important;margin:0!important;padding:0!important;min-height:0!important;height:auto!important;color:#d8e7fa!important;font-size:13px!important;line-height:1.15!important;text-decoration:none;overflow-wrap:anywhere}
      #gtf-site-footer .gtf-footer-col a:hover,#gtf-site-footer .gtf-footer-bottom a:hover{color:#fff!important;text-decoration:underline}
      #gtf-site-footer .gtf-footer-contact .gtf-footer-cta{display:inline-block;margin-top:3px;padding:7px 14px;border-radius:4px;background:#fff;color:#073778!important;font-weight:700;letter-spacing:.4px;text-decoration:none}
      #gtf-site-footer .gtf-footer-bottom{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:10px;padding-top:7px;border-top:1px solid rgba(216,231,250,.25);font-size:12px;line-height:1.3}
      #gtf-site-footer .gtf-footer-bottom a{color:#d8e7fa;text-decoration:none}
      @media(max-width:800px){#gtf-site-footer .gtf-footer-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 14px}}
      @media(max-width:520px){#gtf-site-footer .gtf-footer-wrap{padding:14px 20px 8px}#gtf-site-footer .gtf-footer-grid{grid-template-columns:1fr 1fr;gap:20px 14px}#gtf-site-footer .gtf-footer-brand,#gtf-site-footer .gtf-footer-contact{grid-column:1/-1}#gtf-site-footer .gtf-footer-bottom{align-items:flex-start;flex-direction:column;gap:8px;margin-top:10px}}
    `;
    document.head.appendChild(style);
    footer.querySelector(".gtf-footer-year").textContent = new Date().getFullYear();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install);
  else install();
})();

(() => {
  "use strict";

  const installRelativeProducts = () => {
    if (document.getElementById("gtf-relative-products")) return;
    // Vehicle detail pages already render a category-relevant carousel; it is upgraded separately.
    if (document.getElementById("vehicleContent")) return;

    const section = document.createElement("section");
    section.id = "gtf-relative-products";
    section.className = "gtf-relative-products";
    section.hidden = true;
    section.setAttribute("aria-label", "Related Products");
    section.innerHTML = `
      <div class="gtf-relative-products-header">
        <h2>RELATED PRODUCTS</h2>
        <div class="gtf-relative-products-controls">
          <button type="button" class="gtf-relative-products-control" data-direction="-1" aria-label="Previous products">‹</button>
          <button type="button" class="gtf-relative-products-control" data-direction="1" aria-label="Next products">›</button>
        </div>
      </div>
      <div class="gtf-relative-products-track" aria-label="Available vehicle recommendations"></div>
    `;

    const style = document.createElement("style");
    style.id = "gtf-relative-products-styles";
    style.textContent = `
      .gtf-relative-products{box-sizing:border-box;width:min(1160px,calc(100% - 48px));margin:38px auto 18px;padding:24px 0 8px;border-top:1px solid #e0e8f5;background:transparent}
      .gtf-relative-products *{box-sizing:border-box}
      .gtf-relative-products-header{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:18px}
      .gtf-relative-products-header h2{margin:0;color:#063b91;font-size:24px;font-weight:800;letter-spacing:.1px}
      .gtf-relative-products-controls{display:flex;gap:8px;flex-shrink:0}
      .gtf-relative-products-control{display:grid;place-items:center;width:38px;height:38px;border:1px solid #cbd9ee;border-radius:50%;background:#fff;color:#0646ad;font-size:23px;line-height:1;cursor:pointer}
      .gtf-relative-products-control:hover{background:#eaf1fa;border-color:#8baedb}
      .gtf-relative-products-control:focus-visible{outline:2px solid #0646ad;outline-offset:2px}
      .gtf-relative-products-track{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;padding:2px 2px 12px;scrollbar-width:thin;scrollbar-color:#b7c9e3 #edf3fb}
      .gtf-relative-product-card{display:flex;flex:0 0 calc((100% - 54px)/4);flex-direction:column;gap:10px;min-width:0;padding:12px;border:1px solid #e0e8f5;border-radius:10px;background:#fff;color:#092b78;text-decoration:none;scroll-snap-align:start}
      .gtf-relative-product-card img{display:block;width:100%;height:145px;object-fit:cover;border-radius:7px;background:#edf3fb}
      .gtf-relative-product-card h3{margin:0;color:#0646ad;font-size:15px;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.9em}
      .gtf-relative-product-status{margin-top:auto;color:#16803c;font-size:12px;font-weight:700}
      .gtf-relative-product-link{color:#0646ad;font-size:13px;font-weight:700}
      .gtf-relative-product-card:hover{border-color:#8baedb}
      @media(max-width:900px){.gtf-relative-product-card{flex-basis:calc((100% - 18px)/2)}}
      @media(max-width:600px){.gtf-relative-products{width:calc(100% - 36px)}.gtf-relative-products-header h2{font-size:21px}.gtf-relative-product-card{flex-basis:82%}.gtf-relative-product-card img{height:175px}}
      @media(prefers-reduced-motion:reduce){.gtf-relative-products-track{scroll-behavior:auto}}
    `;
    document.head.appendChild(style);

    const faqHeading = Array.from(document.querySelectorAll("h1,h2,h3"))
      .find(node => /frequently asked questions|questions from international buyers/i.test(node.textContent || ""));
    const faqSection = faqHeading ? (faqHeading.closest("section") || faqHeading.parentElement) : null;
    const footer = document.querySelector("footer");
    const aboutCta = document.querySelector(".ar-cta");
    const insertionPoint = faqSection || aboutCta || footer;
    if (insertionPoint && insertionPoint.parentNode) {
      insertionPoint.parentNode.insertBefore(section, insertionPoint);
    } else {
      const main = document.querySelector("main");
      if (main) main.appendChild(section);
      else document.body.appendChild(section);
    }

    const track = section.querySelector(".gtf-relative-products-track");
    const controls = section.querySelectorAll(".gtf-relative-products-control");
    const scrollStep = () => {
      const card = track.querySelector(".gtf-relative-product-card");
      return card ? card.getBoundingClientRect().width + 18 : track.clientWidth;
    };
    controls.forEach(button => button.addEventListener("click", () => {
      const direction = Number(button.dataset.direction) || 1;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollBy({ left: direction * scrollStep(), behavior: reduced ? "auto" : "smooth" });
    }));

    const render = inventory => {
      const available = [];
      const seen = new Set();
      (Array.isArray(inventory) ? inventory : []).forEach(item => {
        const id = String(item && item.id || "").trim();
        const status = String(item && item.status || "").trim().toLowerCase();
        if (!id || status !== "available" || seen.has(id)) return;
        seen.add(id);
        available.push(item);
      });

      const path = (window.location.pathname || "/").toLowerCase();
      const isGuide = path.includes("buying-guide");
      const pageCategory = path.includes("truck-cranes") ? "truck"
        : path.includes("aerial-work-platforms") ? "aerial"
        : path.includes("sanitation-trucks") ? "sanitation"
        : path.includes("tank-trucks") ? "tank" : "";
      const categories = ["truck", "aerial", "sanitation", "tank"];
      const classify = item => {
        const value = String(item.category || "").toLowerCase();
        const text = [item.title, item.description, item.model, item.crane, item.brand]
          .filter(Boolean).join(" ").toLowerCase();
        if (/truck.?crane|crane truck|mounted crane/.test(value + " " + text)) return "truck";
        if (/aerial|platform|bucket truck|boom lift/.test(value + " " + text)) return "aerial";
        if (/sanitation|garbage|refuse|sewage|suction|sweeper|sprinkler/.test(value + " " + text)) return "sanitation";
        if (/tank truck|tanker|fuel tank|water tank|vacuum tank/.test(value + " " + text)) return "tank";
        if (value.includes("truck crane")) return "truck";
        if (value.includes("aerial")) return "aerial";
        if (value.includes("sanitation")) return "sanitation";
        if (value.includes("tank")) return "tank";
        return "other";
      };

      // A page- and date-specific stable order rotates exposure without changing inventory data.
      const day = new Date().toISOString().slice(0, 10);
      const seed = path + "|" + day;
      const hash = value => {
        let result = 2166136261;
        for (let i = 0; i < value.length; i++) {
          result ^= value.charCodeAt(i);
          result = Math.imul(result, 16777619);
        }
        return result >>> 0;
      };
      const shuffled = list => list.slice().sort((a, b) =>
        hash(seed + "|" + String(a.id)) - hash(seed + "|" + String(b.id))
      );
      const pools = {};
      categories.concat("other").forEach(category => {
        pools[category] = shuffled(available.filter(item => classify(item) === category));
      });

      let items = [];
      if (isGuide) {
        const preferred = pools.truck.filter(item =>
          /12\s*(?:t|ton)|14\s*(?:t|ton)|16\s*(?:t|ton)/i.test(
            [item.ton, item.crane_capacity, item.title, item.description].filter(Boolean).join(" ")
          )
        );
        const truckRest = pools.truck.filter(item => !preferred.includes(item));
        items = preferred.concat(truckRest).slice(0, 14);
      } else if (pageCategory) {
        items = pools[pageCategory].slice(0, 12);
      }

      const remaining = available.filter(item => !items.includes(item));
      const remainingPools = {};
      categories.concat("other").forEach(category => {
        remainingPools[category] = shuffled(remaining.filter(item => classify(item) === category));
      });

      // Fill remaining slots round-robin across categories so more stock gets a chance to appear.
      let turn = categories.indexOf(pageCategory);
      if (turn < 0) turn = hash(seed) % categories.length;
      while (items.length < 20) {
        let added = false;
        for (let offset = 0; offset < categories.length; offset++) {
          const category = categories[(turn + offset) % categories.length];
          if (remainingPools[category].length) {
            items.push(remainingPools[category].shift());
            turn = (turn + offset + 1) % categories.length;
            added = true;
            break;
          }
        }
        if (!added) {
          if (remainingPools.other.length) items.push(remainingPools.other.shift());
          else break;
        }
      }

      track.replaceChildren();
      items.slice(0, 20).forEach(item => {
        const card = document.createElement("a");
        card.className = "gtf-relative-product-card";
        card.href = "/vehicle-details?id=" + encodeURIComponent(item.id);

        const imageUrl = item.image || (Array.isArray(item.images) ? item.images[0] : "");
        if (imageUrl) {
          const image = document.createElement("img");
          image.src = imageUrl;
          image.alt = item.imageAlt || item.title || "Available commercial vehicle";
          image.loading = "lazy";
          image.onerror = function () { this.style.display = "none"; };
          card.appendChild(image);
        }

        const title = document.createElement("h3");
        title.textContent = item.title || "View Vehicle";
        card.appendChild(title);

        const status = document.createElement("span");
        status.className = "gtf-relative-product-status";
        status.textContent = "Available";
        card.appendChild(status);

        const link = document.createElement("span");
        link.className = "gtf-relative-product-link";
        link.textContent = "View Details →";
        card.appendChild(link);

        track.appendChild(card);
      });
      section.hidden = items.length === 0;
    };

    const loadScript = src => new Promise(resolve => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = resolve;
      document.head.appendChild(script);
    });

    const loadInventory = async () => {
      if (!Array.isArray(window.TRUCK_FINDER_VEHICLES)) {
        await loadScript("/vehicles.js");
      }
      if (!window.TRUCK_FINDER_VEHICLES_READY) {
        await loadScript("/public-vehicles.js");
      }
      if (window.TRUCK_FINDER_VEHICLES_READY && typeof window.TRUCK_FINDER_VEHICLES_READY.then === "function") {
        try { return await window.TRUCK_FINDER_VEHICLES_READY; }
        catch (_) { return window.TRUCK_FINDER_VEHICLES || []; }
      }
      return window.TRUCK_FINDER_VEHICLES || [];
    };

    loadInventory().then(render).catch(() => render(window.TRUCK_FINDER_VEHICLES || []));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installRelativeProducts, { once: true });
  } else {
    installRelativeProducts();
  }
})();
