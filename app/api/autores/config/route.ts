import { NO_STORE_HEADERS as noStore, requireAdmin } from "@/lib/api-auth";
import { readJsonBody } from "@/lib/http";
import { getSiteSettings, saveSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const settings = await getSiteSettings();
  return Response.json({ settings }, { headers: noStore });
}

export async function PUT(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const body = await readJsonBody(request, 20_000);
  if (!body) return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore });
  try {
    const settings = await saveSiteSettings(body);
    return Response.json({ ok: true, settings }, { headers: noStore });
  } catch {
    return Response.json({ error: "No se pudieron guardar los ajustes." }, { status: 500, headers: noStore });
  }
}
