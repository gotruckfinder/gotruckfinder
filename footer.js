(() => {
  const installSocialDock = () => {
    if (document.getElementById("gtf-social-dock")) return;
    const dock = document.createElement("nav");
    dock.id = "gtf-social-dock";
    dock.setAttribute("aria-label", "Share and follow Go Truck Finder");
    dock.innerHTML = `
      <button class="gtf-social-link gtf-share" type="button" aria-label="Share this page" title="Share this page">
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
      <a class="gtf-social-link gtf-whatsapp" href="https://wa.me/8617362687151" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.6A11.8 11.8 0 0 0 20.5 3.5zM12 21a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.5.9.9-3.4-.2-.4A9.8 9.8 0 1 1 12 21zm5.4-7.3c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2s-.8.9-.9 1.1-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6s-.7-1.6-1-2.2c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4 1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.3-.6-.4z"/></svg>
      </a>`;
    document.body.appendChild(dock);

    const style = document.createElement("style");
    style.id = "gtf-social-dock-styles";
    style.textContent = `
      #gtf-social-dock{position:fixed!important;top:50%!important;right:18px!important;left:auto!important;bottom:auto!important;transform:translateY(-50%)!important;z-index:850;display:flex;flex-direction:column;gap:8px;padding:9px;background:#fff;border:1px solid #e3eaf3;border-radius:18px;box-shadow:0 5px 22px rgba(9,35,75,.14)}
      #gtf-social-dock *{box-sizing:border-box}
      #gtf-social-dock .gtf-social-link{appearance:none;-webkit-appearance:none;width:48px;height:48px;min-height:48px;display:flex;align-items:center;justify-content:center;padding:10px;border:1px solid #e3e8ef;border-radius:13px;background:#fff;color:#092b4c;text-decoration:none;cursor:pointer;transition:background .18s ease,transform .18s ease,box-shadow .18s ease}
      #gtf-social-dock .gtf-social-link:hover{background:#f0f5fb;transform:scale(1.06);box-shadow:0 3px 10px rgba(9,35,75,.12)}
      #gtf-social-dock svg{display:block;width:27px;height:27px;flex:0 0 27px;fill:currentColor}
      #gtf-social-dock .gtf-share{background:#092b4c;color:#fff;border-color:#092b4c}
      #gtf-social-dock .gtf-share:hover{background:#0646ad}
      #gtf-social-dock .gtf-facebook svg{color:#1877f2}
      #gtf-social-dock .gtf-youtube svg{color:#ff0033}
      #gtf-social-dock .gtf-tiktok svg{color:#111}
      #gtf-social-dock .gtf-whatsapp{background:#20c96b;color:#fff;border-color:#20c96b}
      #gtf-social-dock .gtf-whatsapp svg{color:#fff}
      @media(max-width:640px){#gtf-social-dock{top:50%!important;right:8px!important;bottom:auto!important;transform:translateY(-50%)!important;gap:6px;padding:7px;border-radius:16px}#gtf-social-dock .gtf-social-link{width:42px;height:42px;min-height:42px;padding:8px;border-radius:11px}#gtf-social-dock svg{width:24px;height:24px;flex-basis:24px}}
    `;
    document.head.appendChild(style);

    const shareButton = dock.querySelector(".gtf-share");
    shareButton.addEventListener("click", async () => {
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
            <a href="/">Home</a><a href="/about-us.html">About Us</a>
            <a href="/our-service.html">Our Service</a><a href="/news.html">News &amp; Insights</a>
            <a href="/video.html">Video Gallery</a>
          </nav>
          <nav class="gtf-footer-col" aria-label="Our products">
            <h2>OUR PRODUCTS</h2>
            <a href="/truck-cranes.html">Truck Cranes</a>
            <a href="/aerial-work-platforms.html">Aerial Work Platforms</a>
            <a href="/sanitation-trucks.html">Sanitation Trucks</a>
            <a href="/tank-trucks.html">Tank Trucks</a>
          </nav>
          <section class="gtf-footer-col gtf-footer-contact">
            <h2>CONTACT US</h2>
            <a href="mailto:gotruckfinder@gmail.com">gotruckfinder@gmail.com</a>
            <a href="https://wa.me/8617362687151" target="_blank" rel="noopener">WhatsApp: +86 173 6268 7151</a>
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