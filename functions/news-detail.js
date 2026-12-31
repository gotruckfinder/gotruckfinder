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
    console.error("Public news lookup failed: D1 binding DB is unavailable");
    return plainResponse("Service Unavailable", 503);
  }

  let item;
  try {
    item = await db.prepare(
      `SELECT title, slug, summary, body, seo_title, meta_description, published_at
       FROM site_content
       WHERE content_type = 'news' AND status = 'published' AND slug = ?
       LIMIT 1`
    ).bind(slug).first();
  } catch (error) {
    console.error("Public news database lookup failed:", error);
    return plainResponse("Service Unavailable", 503);
  }

  if (!item) return plainResponse("Not Found", 404);

  let response;
  try {
    response = await context.next();
  } catch (error) {
    console.error("Static news detail document failed:", error);
    return plainResponse("Service Unavailable", 503);
  }
  if (!response.ok) return response;

  const title = String(item.seo_title || item.title || "News Article").trim();
  const description = plainText(item.meta_description || item.summary || item.body || "Read the latest commercial vehicle news and industry insights from GoTruckFinder.");
  const canonical = "https://gotruckfinder.com/news-detail?slug=" + encodeURIComponent(slug);

  let html = await response.text();
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + escapeHtml(title) + " | GoTruckFinder</title>");
  html = html.replace(/<meta name="description" content="[^"]*">/i, '<meta name="description" content="' + escapeHtml(description) + '">');
  html = html.replace(/<link rel="canonical" href="[^"]*">/i, '<link rel="canonical" href="' + escapeHtml(canonical) + '">');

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
