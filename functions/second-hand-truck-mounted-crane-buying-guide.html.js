import { onRequest as renderBuyingGuide } from "./buying-guides/[slug].js";

export async function onRequest(context) {
  return renderBuyingGuide({ ...context, params: { ...(context.params || {}), slug: "second-hand-truck-mounted-crane-buying-guide" } });
}
