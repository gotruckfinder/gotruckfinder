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

  const assetRequest = new Request(assetUrl.toString(), context.request);
  const response = await context.next(assetRequest);

  if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) {
    return response;
  }

  // The page is displayed under a nested URL. Make its relative scripts,
  // images and links resolve from the site root without changing its URL.
  return new HTMLRewriter()
    .on("head", {
      element(element) {
        element.prepend('<base href="/">', { html: true });
      }
    })
    .transform(response);
}
