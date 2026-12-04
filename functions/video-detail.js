function plainResponse(message, status) {
  return new Response(message, {
    status,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function plainText(value) {
  return String(value ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function jsonForHtml(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}

function buildVideoMarkup(item) {
  const title = escapeHtml(item.title);
  const videoUrl = escapeHtml(item.video_url);
  const coverUrl = escapeHtml(item.cover_url);
  const description = plainText(item.summary || item.body || "");
  const dateValue = item.published_at || item.created_at || "";
  const date = dateValue ? new Date(String(dateValue).replace(" ", "T") + (/[zZ]|[+-]\d\d:\d\d$/.test(String(dateValue)) ? "" : "Z")) : null;
  const uploadDate = date && !Number.isNaN(date.getTime()) ? date.toISOString() : "";
  const dateMarkup = uploadDate
    ? '<time class="detail-date" datetime="' + escapeHtml(uploadDate) + '">' + escapeHtml(String(dateValue).slice(0, 10)) + '</time>'
    : "";
  const poster = coverUrl ? ' poster="' + coverUrl + '"' : "";
  const player = item.video_url && /\.(mp4|webm|mov)(\?.*)?$/i.test(item.video_url)
    ? '<video class="detail-video" controls playsinline preload="metadata"' + poster + ' src="' + videoUrl + '">Your browser does not support HTML video.</video>'
    : item.video_url
      ? '<p><a class="detail-external" href="' + videoUrl + '" target="_blank" rel="noopener noreferrer">Watch Video</a></p>'
      : '<p class="detail-state">Video is currently unavailable.</p>';
  const summaryMarkup = description ? '<p class="detail-summary">' + escapeHtml(description) + '</p>' : "";
  const coverMarkup = item.cover_url
    ? '<img class="detail-cover" src="' + coverUrl + '" alt="' + title + '" loading="eager">'
    : "";
  return '<article class="video-watch-content"><h1>' + title + '</h1>' + dateMarkup + player + summaryMarkup + coverMarkup + '</article>';
}

export async function onRequest(context) {
  if (context.request.method !== "GET" && context.request.method !== "HEAD") {
    return plainResponse("Method Not Allowed", 405);
  }

  const url = new URL(context.request.url);
  const slug = (url.searchParams.get("slug") || "").trim();

  if (!slug || slug.length > 180 || !/^[a-z0-9-]+$/i.test(slug)) {
    return plainResponse("Not Found", 404);
  }

  const db = context.env.DB;
  if (!db) {
    console.error("Public video lookup failed: D1 binding DB is unavailable");
    return plainResponse("Service Unavailable", 503);
  }

  let item;
  try {
    item = await db.prepare(
      `SELECT title, slug, summary, body, cover_url, video_url, seo_title,
              meta_description, published_at, created_at
       FROM site_content
       WHERE content_type = 'video' AND status = 'published' AND slug = ?
       LIMIT 1`
    ).bind(slug).first();
  } catch (error) {
    console.error("Public video database lookup failed:", error);
    return plainResponse("Service Unavailable", 503);
  }

  if (!item) return plainResponse("Not Found", 404);

  let response;
  try {
    response = await context.next();
  } catch (error) {
    console.error("Static video detail document failed:", error);
    return plainResponse("Service Unavailable", 503);
  }
  if (!response.ok) return response;

  const pageTitle = String(item.seo_title || item.title || "Video Details").trim();
  const description = plainText(item.meta_description || item.summary || item.body || "Watch this commercial vehicle video from GoTruckFinder.");
  const canonical = "https://gotruckfinder.com/video-detail?slug=" + encodeURIComponent(slug);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": String(item.title || ""),
    "description": description,
    ...(item.cover_url ? { "thumbnailUrl": [String(item.cover_url)] } : {}),
    ...(item.video_url ? { "contentUrl": String(item.video_url) } : {}),
    ...(item.published_at || item.created_at ? {
      "uploadDate": (() => {
        const raw = String(item.published_at || item.created_at);
        const parsed = new Date(raw.replace(" ", "T") + (/[zZ]|[+-]\d\d:\d\d$/.test(raw) ? "" : "Z"));
        return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
      })()
    } : {})
  };
  if (!structuredData.uploadDate) delete structuredData.uploadDate;

  let html = await response.text();
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + escapeHtml(pageTitle) + " | GoTruckFinder</title>");
  html = html.replace(/<meta name="description" content="[^"]*">/i, '<meta name="description" content="' + escapeHtml(description) + '">');
  html = html.replace(/<link rel="canonical" href="[^"]*">/i, '<link rel="canonical" href="' + escapeHtml(canonical) + '">');
  html = html.replace(/<section class="page-intro">[\s\S]*?<\/section>/i,
    '<section class="page-intro"><h1>' + escapeHtml(item.title || "VIDEO DETAILS") + '</h1><p>Watch the full video and explore vehicle details from GoTruckFinder.</p></section>');
  html = html.replace('<div class="detail-state">Loading...</div>', buildVideoMarkup(item));
  html = html.replace("</head>", '<script type="application/ld+json">' + jsonForHtml(structuredData) + '</script>\n</head>');

  const headers = new Headers(response.headers);
  headers.set("content-type", "text/html; charset=utf-8");
  headers.set("cache-control", "no-store");
  headers.set("x-content-type-options", "nosniff");
  return new Response(context.request.method === "HEAD" ? null : html, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}
