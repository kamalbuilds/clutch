export const dynamic = "force-dynamic";
import { jsonOk, withRouteErrors } from "@/lib/api";
import { clutchHistory } from "@/lib/histories";

export const GET = withRouteErrors(async () => {
  const items = await clutchHistory();
  return jsonOk({ ok: true, product: "clutch", count: items.length, items });
});
