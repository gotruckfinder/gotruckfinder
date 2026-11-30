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
            <a class="gtf-footer-cta" href="mailto:gotruckfinder@gmail.com?subject=Vehicle%20Inquiry">GET A QUOTE</a>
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