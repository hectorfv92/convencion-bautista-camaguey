import { currentAuthor, forbiddenCrossOrigin, isSameOrigin } from "@/lib/auth";
import { isAdmin } from "@/lib/data";

export const NO_STORE_HEADERS = { "Cache-Control": "private, no-store" } as const;

/**
 * Guard para rutas de API solo de administradores.
 * Devuelve una respuesta 401/403 si la petición no cumple, o null si puede seguir.
 */
export async function requireAdmin(request?: Request): Promise<Response | null> {
  if (request && !isSameOrigin(request)) return forbiddenCrossOrigin();
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión." }, { status: 401, headers: NO_STORE_HEADERS });
  if (!(await isAdmin(email))) return Response.json({ error: "Sin permiso." }, { status: 403, headers: NO_STORE_HEADERS });
  return null;
}
