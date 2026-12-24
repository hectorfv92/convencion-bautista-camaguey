type Env = { RESEND_API_KEY?: string; EMAIL_FROM?: string };

async function getEnv(): Promise<Env> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    return (env ?? {}) as Env;
  } catch {
    return {};
  }
}

async function sendViaResend(to: string, subject: string, html: string): Promise<boolean> {
  const env = await getEnv();
  const apiKey = String(env.RESEND_API_KEY || process.env.RESEND_API_KEY || "").trim();
  if (!apiKey) return false;

  const from = String(env.EMAIL_FROM || process.env.EMAIL_FROM || "CBCOr <onboarding@resend.dev>").trim();
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to: [to], subject, html }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function sendAuthorCode(email: string, code: string): Promise<boolean> {
  const subject = "Tu código de acceso - Convención Bautista Camagüey (CBCOr)";
  const html = `
    <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#1e293b">
      <h2 style="margin:0 0 12px">Código de verificación</h2>
      <p>Hola, usa este código para ingresar al área de autores del portal de la Convención Bautista Camagüey:</p>
      <p style="font-size:32px;font-weight:700;letter-spacing:6px;text-align:center;margin:24px 0;color:#ea580c">${code}</p>
      <p>El código vence en 15 minutos. Si no solicitaste este acceso, ignora este correo.</p>
    </div>`;

  return sendViaResend(email, subject, html);
}

/** Generic transactional email. Returns false when Resend is not configured or fails. */
export async function sendEmail(to: string, subject: string, html: string): Promise<boolean> {
  return sendViaResend(to, subject, html);
}
