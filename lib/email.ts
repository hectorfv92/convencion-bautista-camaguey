import { envValue } from "@/lib/env";

/**
 * Real email delivery with several providers. The first one whose API key is
 * configured is used, so the site works with Resend or with any of the
 * alternatives below (whichever key the administrator provides).
 */
type MailSender = { name: string; email: string };

type EmailInput = {
  from: string;
  sender: MailSender;
  to: string;
  subject: string;
  html: string;
};

type MailProvider = {
  id: string;
  label: string;
  envName: string;
  send: (key: string, input: EmailInput) => Promise<boolean>;
};

async function postJson(url: string, headers: Record<string, string>, body: unknown): Promise<boolean> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", ...headers },
      body: JSON.stringify(body),
    });
    return response.ok;
  } catch {
    return false;
  }
}

const PROVIDERS: MailProvider[] = [
  {
    id: "resend",
    label: "Resend",
    envName: "RESEND_API_KEY",
    send: (key, { from, to, subject, html }) =>
      postJson("https://api.resend.com/emails", { Authorization: `Bearer ${key}` }, { from, to: [to], subject, html }),
  },
  {
    id: "brevo",
    label: "Brevo",
    envName: "BREVO_API_KEY",
    send: (key, { sender, to, subject, html }) =>
      postJson("https://api.brevo.com/v3/smtp/email", { "api-key": key }, {
        sender,
        to: [{ email: to }],
        subject,
        htmlContent: html,
      }),
  },
  {
    id: "mailersend",
    label: "MailerSend",
    envName: "MAILERSEND_API_KEY",
    send: (key, { sender, to, subject, html }) =>
      postJson("https://api.mailersend.com/v1/email", { Authorization: `Bearer ${key}` }, {
        from: sender,
        to: [{ email: to }],
        subject,
        html,
      }),
  },
  {
    id: "sendgrid",
    label: "SendGrid",
    envName: "SENDGRID_API_KEY",
    send: (key, { sender, to, subject, html }) =>
      postJson("https://api.sendgrid.com/v3/mail/send", { Authorization: `Bearer ${key}` }, {
        personalizations: [{ to: [{ email: to }] }],
        from: sender,
        subject,
        content: [{ type: "text/html", value: html }],
      }),
  },
  {
    id: "smtp2go",
    label: "SMTP2GO",
    envName: "SMTP2GO_API_KEY",
    send: (key, { from, to, subject, html }) =>
      postJson("https://api.smtp2go.com/v3/email/send", {}, {
        api_key: key,
        sender: from,
        to: [to],
        subject,
        html_body: html,
      }),
  },
  {
    id: "postmark",
    label: "Postmark",
    envName: "POSTMARK_SERVER_TOKEN",
    send: (key, { from, to, subject, html }) =>
      postJson("https://api.postmarkapp.com/email", { "X-Postmark-Server-Token": key }, {
        From: from,
        To: to,
        Subject: subject,
        HtmlBody: html,
      }),
  },
];

function parseAddress(raw: string): MailSender {
  const value = raw.trim();
  const match = value.match(/^\s*(.*?)\s*<([^<>\s]+@[^<>\s]+)>\s*$/);
  if (match) return { name: match[1] || "CBCOr", email: match[2] };
  if (/^[^@\s]+@[^@\s]+$/.test(value)) return { name: "CBCOr", email: value };
  return { name: "CBCOr", email: "onboarding@resend.dev" };
}

async function activeProvider(): Promise<{ provider: MailProvider; key: string } | null> {
  for (const provider of PROVIDERS) {
    const key = (await envValue(provider.envName)).trim();
    if (key) return { provider, key };
  }
  return null;
}

/** Name of the email provider in use, or null when none is configured. */
export async function activeEmailProvider(): Promise<{ id: string; label: string } | null> {
  const active = await activeProvider();
  return active ? { id: active.provider.id, label: active.provider.label } : null;
}

async function sendViaActiveProvider(to: string, subject: string, html: string): Promise<boolean> {
  const active = await activeProvider();
  if (!active) return false;

  const rawFrom = (await envValue("EMAIL_FROM")).trim();
  const from = rawFrom || "CBCOr <onboarding@resend.dev>";
  const sender = parseAddress(from);

  return active.provider.send(active.key, { from, sender, to, subject, html });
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

  return sendViaActiveProvider(email, subject, html);
}

/** Generic transactional email. Returns false when no provider is configured or the send fails. */
export async function sendEmail(to: string, subject: string, html: string): Promise<boolean> {
  return sendViaActiveProvider(to, subject, html);
}
