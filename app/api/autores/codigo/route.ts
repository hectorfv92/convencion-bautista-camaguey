import { isAuthorOrAdmin, saveAuthorCode } from "@/lib/data";
import { sendAuthorCode } from "@/lib/email";

export async function POST(request: Request) {
  let body: { email?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Solicitud no válida." }, { status: 400 });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) {
    return Response.json({ error: "Escribe un correo electrónico válido." }, { status: 400 });
  }

  const allowed = await isAuthorOrAdmin(email);
  if (!allowed) {
    return Response.json(
      { error: "Este correo no está registrado como autor. Pide al administrador que te agregue." },
      { status: 403 },
    );
  }

  const random = crypto.getRandomValues(new Uint32Array(1))[0];
  const code = String(100000 + (random % 900000));
  await saveAuthorCode(email, code);

  const sent = await sendAuthorCode(email, code);
  if (sent) {
    return Response.json({ ok: true }, { headers: { "Cache-Control": "private, no-store" } });
  }

  // Fallback for development/preview without an email provider configured.
  return Response.json({ ok: true, demoCode: code }, { headers: { "Cache-Control": "private, no-store" } });
}