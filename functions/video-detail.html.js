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
      "SELECT slug FROM site_content WHERE content_type = 'video' AND status = 'published' AND slug = ? LIMIT 1"
    ).bind(slug).first();
  } catch (error) {
    console.error("Public video database lookup failed:", error);
    return plainResponse("Service Unavailable", 503);
  }

  if (!item) return plainResponse("Not Found", 404);

  return context.next();
}
