import { currentAuthor, forbiddenCrossOrigin, isSameOrigin } from "@/lib/auth";
import { isAdmin } from "@/lib/data";
import { activeEmailProvider, sendEmail } from "@/lib/email";
import { EMAIL_PATTERN, normalizeEmail, readJsonBody } from "@/lib/http";
import { SITE_NAME } from "@/lib/seo";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };

/** Admin-only test: sends a test email with the configured provider. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return forbiddenCrossOrigin();
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión." }, { status: 401, headers: noStore });
  if (!(await isAdmin(email))) return Response.json({ error: "Sin permiso." }, { status: 403, headers: noStore });

  const provider = await activeEmailProvider();
  if (!provider) {
    return Response.json(
      {
        error:
          "No hay proveedor de correo configurado. Agrega una clave (RESEND_API_KEY, BREVO_API_KEY, MAILERSEND_API_KEY, SENDGRID_API_KEY, SMTP2GO_API_KEY o POSTMARK_SERVER_TOKEN) en los secretos del sitio.",
      },
      { status: 503, headers: noStore },
    );
  }

  const body = await readJsonBody(request, 2_000);
  const to = normalizeEmail(body?.to) || email;
  if (!EMAIL_PATTERN.test(to)) {
    return Response.json({ error: "Escribe un correo de destino válido." }, { status: 400, headers: noStore });
  }

  const html = `
    <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#1e293b">
      <h2 style="margin:0 0 12px">Correo de prueba</h2>
      <p>Este es un correo de prueba enviado desde el panel de ${SITE_NAME} (CBCOr).</p>
      <p>Si lo recibiste, el envío de correo está funcionando correctamente.</p>
    </div>`;

  const sent = await sendEmail(to, `Correo de prueba - ${SITE_NAME} (CBCOr)`, html);
  if (!sent) {
    return Response.json(
      {
        error: `El proveedor ${provider.label} rechazó el envío. Revisa la clave y que el remitente (EMAIL_FROM) esté verificado.`,
      },
      { status: 502, headers: noStore },
    );
  }
  return Response.json({ ok: true, to, provider: provider.label }, { headers: noStore });
}
