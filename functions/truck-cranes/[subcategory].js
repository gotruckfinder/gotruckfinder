const ALLOWED_SUBCATEGORIES = new Set(["xcmg", "sany", "others"]);

export async function onRequest(context) {
  const subcategory = String(context.params.subcategory || "").toLowerCase();

  if (!ALLOWED_SUBCATEGORIES.has(subcategory)) {
    return new Response("Not Found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  // Internally serve the existing Truck Cranes page while keeping the
  // visitor's original /truck-cranes/<subcategory>/ URL unchanged.
  const assetUrl = new URL(context.request.url);
  assetUrl.pathname = "/truck-cranes";
  // Keep the internally rewritten asset cache key unique per subcategory.
  // The public browser URL remains /truck-cranes/<subcategory>/.
  assetUrl.searchParams.set("__crane_subcategory", subcategory);

  const assetRequest = new Request(assetUrl.toString(), context.request);
  const response = await context.next(assetRequest);

  if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) {
    return response;
  }

  // The page is displayed under a nested URL. Make its relative scripts,
  // images and links resolve from the site root without changing its URL.
  const rewrittenResponse = new HTMLRewriter()
    .on("head", {
      element(element) {
        element.prepend('<base href="/">', { html: true });
      }
    })
    .transform(response);

  // This HTML is dynamically served for three different subcategory paths.
  // Prevent a shared cached generic Truck Cranes response from being reused
  // for another subcategory URL.
  const headers = new Headers(rewrittenResponse.headers);
  headers.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  headers.set("CDN-Cache-Control", "no-store");
  headers.set("Cloudflare-CDN-Cache-Control", "no-store");
  headers.delete("Content-Length");
  headers.delete("ETag");

  return new Response(rewrittenResponse.body, {
    status: rewrittenResponse.status,
    statusText: rewrittenResponse.statusText,
    headers
  });
}
