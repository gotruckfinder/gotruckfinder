/**
 * Shared server-side SEO and structured data for all public vehicle detail URLs.
 * Canonical URL: /vehicle-details?id=VEHICLE_CODE
 */
function cleanText(value, maxLength = 1000) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, maxLength);
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}
function sanitizeDescriptionHtml(value) {
  let html = String(value ?? "").replace(/<!--[\s\S]*?-->/g, "");
  html = html.replace(/<(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select|video|audio)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
  html = html.replace(/<(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select|video|audio)\b[^>]*\/?\s*>/gi, "");
  const allowed = new Set(["p","br","strong","b","em","i","u","ul","ol","li","h2","h3","blockquote","div","span","img","a","table","thead","tbody","tfoot","tr","th","td"]);
  return html.replace(/<(\/?)([a-z][a-z0-9]*)\b([^>]*)>/gi, (whole, closing, rawName, rawAttrs) => {
    const name = rawName.toLowerCase();
    if (!allowed.has(name)) return "";
    if (closing) return ["br","img"].includes(name) ? "" : `</${name}>`;
    if (name === "br") return "<br>";
    const attrs = {};
    for (const match of rawAttrs.matchAll(/([a-zA-Z_:][a-zA-Z0-9_:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) attrs[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? "";
    if (name === "img") {
      const src = attrs.src || "";
      if (!isHttpUrl(src) || !/^https:/i.test(src)) return "";
      const alt = attrs.alt ? ` alt="${escapeHtml(attrs.alt)}"` : "";
      const title = attrs.title ? ` title="${escapeHtml(attrs.title)}"` : "";
      return `<img src="${escapeHtml(src)}"${alt}${title} loading="lazy">`;
    }
    if (name === "a") {
      const href = attrs.href || "";
      if (!isHttpUrl(href)) return "<span>";
      const title = attrs.title ? ` title="${escapeHtml(attrs.title)}"` : "";
      return `<a href="${escapeHtml(href)}"${title} target="_blank" rel="noopener noreferrer">`;
    }
    return `<${name}>`;
  });
}
function renderServerDescription(html, vehicle) {
  const title = escapeHtml(cleanText(vehicle.title, 180));
  const content = sanitizeDescriptionHtml(vehicle.description);
  const section = `<section class="description server-rendered-description"><h1>${title}</h1><h3>Vehicle Description</h3><div>${content || "Please contact us for more vehicle information."}</div></section>`;
  return html.replace(/<div\s+id=["']vehicleContent["']\s*>\s*<\/div>/i, `<div id="vehicleContent">${section}</div>`);
}
function isHttpUrl(value) {
  try {
    const parsed = new URL(String(value || ""));
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch { return false; }
}
function parseMileage(value) {
  const match = String(value ?? "").trim().match(/^([\d,]+(?:\.\d+)?)\s*(km|kilometers?|mi|miles?)$/i);
  if (!match) return null;
  const amount = Number(match[1].replace(/,/g, ""));
  if (!Number.isFinite(amount) || amount < 0) return null;
  const isMiles = /^(mi|miles?)/i.test(match[2]);
  return { "@type": "QuantitativeValue", value: amount, unitCode: isMiles ? "SMI" : "KMT" };
}
/**
 * Only an exact, explicitly USD-denominated price is a Google Product Offer.
 * A negotiation range for one used vehicle is NOT an AggregateOffer.
 */
function schemaCondition(vehicle) {
  return String(vehicle?.vehicle_condition || "").trim().toLowerCase() === "new"
    ? "https://schema.org/NewCondition"
    : "https://schema.org/UsedCondition";
}
function parseExactUsdOffer(value, canonicalUrl, itemCondition) {
  const raw = String(value ?? "").trim();
  // The admin form's Price field stores USD amounts as plain numbers
  // (for example, 26700), so an explicit "$" or "USD" marker is optional.
  // This field is the site's USD price field; do not infer currency from
  // unrelated vehicle attributes.
  if (!raw) return null;
  const match = raw.match(/^(?:USD\s*)?\$?\s*([\d,]+(?:\.\d+)?)\s*(?:USD)?$/i);
  if (!match) return null;
  const price = Number(match[1].replace(/,/g, ""));
  if (!Number.isFinite(price) || price <= 0) return null;
  return {
    "@type": "Offer",
    url: canonicalUrl,
    price,
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    itemCondition
  };
}
function buildVehicleSchema(vehicle, canonicalUrl, mainImage) {
  const name = cleanText(vehicle.title, 180);
  if (!name) return null;
  // Vehicle is a Schema.org subtype of Product. Google therefore evaluates
  // this node against Product snippet requirements, including offers/review/
  // aggregateRating. Do not emit Vehicle markup when there is no genuine
  // exact USD offer; never invent a price or review to satisfy the report.
  const itemCondition = schemaCondition(vehicle);
  const offer = parseExactUsdOffer(vehicle.price, canonicalUrl, itemCondition);
  if (!offer) return null;

  const description = cleanText(vehicle.meta_description || vehicle.description, 1000);
  const vehicleNode = {
    "@type": "Vehicle",
    "@id": canonicalUrl + "#vehicle",
    name,
    url: canonicalUrl,
    itemCondition,
    offers: offer
  };
  if (description) vehicleNode.description = description;
  if (mainImage) vehicleNode.image = [mainImage];
  if (vehicle.brand) vehicleNode.brand = { "@type": "Brand", name: cleanText(vehicle.brand, 120) };
  if (vehicle.model) vehicleNode.model = cleanText(vehicle.model, 120);
  if (vehicle.category) vehicleNode.vehicleConfiguration = cleanText(vehicle.category, 120);
  if (vehicle.year && /^\\d{4}$/.test(String(vehicle.year))) vehicleNode.vehicleModelDate = String(vehicle.year);
  const mileage = parseMileage(vehicle.mileage);
  if (mileage) vehicleNode.mileageFromOdometer = mileage;
  if (vehicle.vehicle_code) vehicleNode.sku = cleanText(vehicle.vehicle_code, 100);

  // One Vehicle node with a real Offer; avoid a second overlapping Product
  // node and avoid invalid Product-derived markup for vehicles without price.
  return { "@context": "https://schema.org", "@graph": [vehicleNode] };
}
function renderSeoTags(html, seo) {
  const escapedTitle = escapeHtml(seo.title);
  const escapedDescription = escapeHtml(seo.description);
  const escapedCanonical = escapeHtml(seo.canonical);
  const escapedImage = seo.image ? escapeHtml(seo.image) : "";
  const escapedImageAlt = escapeHtml(seo.imageAlt);
  const schemaJson = seo.schema ? JSON.stringify(seo.schema).replace(/</g, "\\u003c") : "";
  let head = html.match(/<head\b[^>]*>[\s\S]*?<\/head>/i)?.[0];
  if (!head) return html;
  if (/<title\b[^>]*>[\s\S]*?<\/title>/i.test(head)) {
    head = head.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`);
  } else {
    head = head.replace(/<\/head>/i, `<title>${escapedTitle}</title>\n</head>`);
  }
  const descriptionTag = `<meta name="description" content="${escapedDescription}">`;
  if (/<meta\s+[^>]*name=["']description["'][^>]*>/i.test(head)) {
    head = head.replace(/<meta\s+[^>]*name=["']description["'][^>]*>/i, descriptionTag);
  } else {
    head = head.replace(/<\/head>/i, descriptionTag + "\n</head>");
  }
  head = head
    .replace(/<link\s+[^>]*rel=["']canonical["'][^>]*>/gi, "")
    .replace(/<script\s+[^>]*id=["']tf-product-schema["'][^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<script\s+[^>]*id=["']tf-vehicle-schema["'][^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<meta\s+[^>]*property=["']og:[^"']+["'][^>]*>/gi, "")
    .replace(/<meta\s+[^>]*name=["']twitter:[^"']+["'][^>]*>/gi, "")
    .replace(/<meta\s+[^>]*name=["']tf:seo-[^"']+["'][^>]*>/gi, "");
  const tags = [
    `<link rel="canonical" href="${escapedCanonical}">`,
    '<meta property="og:type" content="product">',
    '<meta property="og:site_name" content="Truck Finder">',
    `<meta property="og:title" content="${escapedTitle}">`,
    `<meta property="og:description" content="${escapedDescription}">`,
    `<meta property="og:url" content="${escapedCanonical}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escapedTitle}">`,
    `<meta name="twitter:description" content="${escapedDescription}">`,
    `<meta name="tf:seo-title" content="${escapedTitle}">`,
    `<meta name="tf:seo-description" content="${escapedDescription}">`,
    `<meta name="tf:seo-image-alt" content="${escapedImageAlt}">`
  ];
  if (escapedImage) {
    tags.push(`<meta property="og:image" content="${escapedImage}">`);
    tags.push(`<meta name="twitter:image" content="${escapedImage}">`);
  }
  if (escapedImageAlt) {
    tags.push(`<meta property="og:image:alt" content="${escapedImageAlt}">`);
    tags.push(`<meta name="twitter:image:alt" content="${escapedImageAlt}">`);
  }
  if (schemaJson) tags.push('<script type="application/ld+json" id="tf-vehicle-schema">' + schemaJson + '</script>');
  head = head.replace(/<\/head>/i, tags.join("\n") + "\n</head>");
  return html.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i, head);
}
async function ensureVehicleSeoColumns(db) {
  // The admin Worker adds this optional column lazily. Pages Functions must
  // perform the same narrow compatibility check before selecting it.
  const info = await db.prepare("PRAGMA table_info(vehicles)").all();
  const existing = new Set((info.results || []).map(column => column.name));
  const additions = [
    ["description_html_enabled", "TEXT NOT NULL DEFAULT ''"],
    ["vehicle_condition", "TEXT NOT NULL DEFAULT 'Used'"]
  ];
  for (const [column, definition] of additions) {
    if (existing.has(column)) continue;
    try {
      await db.prepare(`ALTER TABLE vehicles ADD COLUMN ${column} ${definition}`).run();
    } catch (error) {
      const refreshed = await db.prepare("PRAGMA table_info(vehicles)").all();
      const wasAdded = (refreshed.results || []).some(item => item.name === column);
      if (!wasAdded) throw error;
    }
  }
}

export async function handleVehicleDetailsRequest(context) {
  const requestUrl = new URL(context.request.url);
  const supportedPaths = new Set(["/vehicle-details", "/vehicle-details.html"]);
  if (!supportedPaths.has(requestUrl.pathname) || context.request.method !== "GET") return context.next();
  const vehicleCode = cleanText(requestUrl.searchParams.get("id"), 100);
  if (!vehicleCode || !/^[A-Za-z0-9._-]+$/.test(vehicleCode)) {
    return new Response("Not Found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
  }
  let vehicle;
  let mainImage = "";
  try {
    await ensureVehicleSeoColumns(context.env.DB);
    vehicle = await context.env.DB.prepare(
      `SELECT vehicle_code, title, description, description_html_enabled, seo_title, meta_description,
              image_alt, brand, model, category, mileage, price, year, vehicle_condition
       FROM vehicles
       WHERE vehicle_code = ? AND is_published = 1 AND status IN ('available', 'sold')
       LIMIT 1`
    ).bind(vehicleCode).first();
    if (vehicle) {
      const image = await context.env.DB.prepare(
        `SELECT image_url
         FROM vehicle_images
         WHERE vehicle_id = (
           SELECT id FROM vehicles WHERE vehicle_code = ? LIMIT 1
         )
         ORDER BY is_main DESC, sort_order ASC, id ASC
         LIMIT 1`
      ).bind(vehicleCode).first();
      if (image && isHttpUrl(image.image_url)) mainImage = image.image_url;
    }
  } catch (error) {
    console.error("Vehicle SEO lookup failed:", error);
    return new Response("Service Unavailable", { status: 503, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
  }
  if (!vehicle) {
    return new Response("Not Found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
  }
  if (requestUrl.pathname === "/vehicle-details.html") {
    const legacyUrl = new URL("/vehicle-details", requestUrl.origin);
    legacyUrl.searchParams.set("id", vehicleCode);
    return Response.redirect(legacyUrl.toString(), 301);
  }
  const isNewAerialPlatform =
    String(vehicle.category || "").trim().toLowerCase() === "aerial work platforms" &&
    String(vehicle.vehicle_condition || "").trim().toLowerCase() === "new";
  let titleText = cleanText(vehicle.seo_title, 70) || (cleanText(vehicle.title, 180) + " | GoTruckFinder");
  if (isNewAerialPlatform) {
    titleText = titleText.replace(/\\bused\\b/gi, "New");
    if (!/^(?:new|brand new)\\b/i.test(titleText)) titleText = "New " + titleText;
  }
  const title = cleanText(titleText, 70);
  const descriptionText = cleanText(vehicle.meta_description, 320) ||
    cleanText(vehicle.description, 320) ||
    (isNewAerialPlatform
      ? "New aerial work platform truck from China. Contact GoTruckFinder for specifications and export details."
      : "Explore this used commercial vehicle from China. Contact Truck Finder for details and an export quotation.");
  const description = cleanText(isNewAerialPlatform
    ? (/\\bused\\b/i.test(descriptionText)
      ? descriptionText.replace(/\\bused\\b/gi, "new")
      : "New aerial work platform truck from China. " + descriptionText)
    : descriptionText, 160);
  const imageAlt = cleanText(vehicle.image_alt, 180) || cleanText(vehicle.title, 180);
  // Use one canonical URL for both legacy and extensionless detail routes.
  const canonicalUrl = new URL("/vehicle-details", "https://gotruckfinder.com");
  canonicalUrl.searchParams.set("id", vehicleCode);
  const assetResponse = await context.next();
  if (!assetResponse.ok) return assetResponse;
  const contentType = assetResponse.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("text/html")) return assetResponse;
  const html = await assetResponse.text();
  const schema = buildVehicleSchema(vehicle, canonicalUrl.href, mainImage);
  let rendered = renderSeoTags(html, {
    title, description, image: mainImage, imageAlt, canonical: canonicalUrl.href, schema
  });
  if (Number(vehicle.description_html_enabled) === 1) {
    rendered = renderServerDescription(rendered, vehicle);
  }
  const headers = new Headers(assetResponse.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  headers.delete("etag");
  headers.set("content-type", "text/html; charset=utf-8");
  headers.set("cache-control", "public, max-age=60, s-maxage=300");
  return new Response(rendered, {
    status: assetResponse.status,
    statusText: assetResponse.statusText,
    headers
  });
}
