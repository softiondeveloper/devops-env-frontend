import { report } from "../../../lib/check";

export const dynamic = "force-dynamic";

// JSON twin of the page for scripted checks: { context, vars: [{ name, isPublic, set }], setCount, total }. No values.
export function GET() {
  return Response.json(report(), { headers: { "Cache-Control": "no-store" } });
}
