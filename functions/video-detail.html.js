const VIDEO_API = "https://gotruckfinder.cscvehicle.workers.dev/api/public/videos";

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

  let response;
  try {
    response = await fetch(VIDEO_API, {
      method: "GET",
      headers: { "accept": "application/json" },
      cf: { cacheTtl: 0, cacheEverything: false }
    });
  } catch (error) {
    console.error("Public video lookup failed:", error);
    return plainResponse("Service Unavailable", 503);
  }

  if (!response.ok) {
    console.error("Public video API returned", response.status);
    return plainResponse("Service Unavailable", 503);
  }

  let data;
  try {
    data = await response.json();
  } catch (error) {
    console.error("Public video API returned invalid JSON:", error);
    return plainResponse("Service Unavailable", 503);
  }

  const item = (Array.isArray(data.items) ? data.items : []).find(
    entry => String(entry.slug || "") === slug
  );

  if (!item) return plainResponse("Not Found", 404);

  return context.next();
}
