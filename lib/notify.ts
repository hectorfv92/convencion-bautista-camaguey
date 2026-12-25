import { listAuthors, type Article } from "@/lib/data";
import { sendEmail } from "@/lib/email";
import { envValue } from "@/lib/env";
import { excerpt } from "@/lib/format";
import { EMAIL_PATTERN } from "@/lib/http";
import { isLocalAccountEmail } from "@/lib/local-admin";
import { absoluteUrl, SITE_NAME, requestSiteUrl } from "@/lib/seo";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Recipients for new-publication notices:
 * ADMIN_EMAIL / ADMIN_EMAILS / NOTIFY_EMAIL, plus all reviewer/admin accounts
 * and the author of the article. Duplicates are removed.
 */
export async function notificationRecipients(article: Article): Promise<string[]> {
  const found = new Set<string>();
  for (const name of ["ADMIN_EMAIL", "ADMIN_EMAILS", "NOTIFY_EMAIL"]) {
    const raw = await envValue(name);
    for (const part of raw.split(/[,;\s]+/)) {
      const email = part.trim().toLowerCase();
      if (email && EMAIL_PATTERN.test(email)) found.add(email);
    }
  }
  try {
    const authors = await listAuthors();
    for (const author of authors) {
      if (author.role === "admin" || author.role === "reviewer") {
        const email = String(author.email || "").trim().toLowerCase();
        if (email && EMAIL_PATTERN.test(email) && !isLocalAccountEmail(email)) found.add(email);
      }
    }
  } catch {
    // Ignore: env recipients are still notified.
  }
  const writer = String(article.author_email || "").trim().toLowerCase();
  if (writer && EMAIL_PATTERN.test(writer) && !isLocalAccountEmail(writer)) found.add(writer);
  return [...found];
}

/**
 * Send a notice for a newly published article. Never throws: a mail failure
 * must not block the publication itself.
 */
export async function notifyPublished(article: Article): Promise<void> {
  try {
    const recipients = await notificationRecipients(article);
    if (recipients.length === 0) return;
    const base = await requestSiteUrl();
    const link = absoluteUrl(`/articulos/${article.id}`, base);
    const feed = absoluteUrl("/feed.xml", base);
    const summary = excerpt(article.summary || article.content, 220);
    const subject = `Nuevo artículo publicado: ${article.title}`;
    const html = `
      <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#1e293b">
        <p style="margin:0 0 8px;color:#64748b;font-size:13px">${escapeHtml(SITE_NAME)} (CBCOr) · Nuevo artículo</p>
        <h2 style="margin:0 0 12px;color:#0b1120">${escapeHtml(article.title)}</h2>
        <p style="margin:0 0 8px">${escapeHtml(summary)}</p>
        <p style="margin:0 0 16px;color:#64748b;font-size:14px">
          ${escapeHtml(article.category || "Artículo")} · ${escapeHtml(article.author || SITE_NAME)}
        </p>
        <p style="margin:0 0 24px">
          <a href="${escapeHtml(link)}" style="display:inline-block;background:#ea580c;color:#ffffff;text-decoration:none;padding:10px 18px;border-radius:8px;font-weight:600">Leer el artículo</a>
        </p>
        <p style="margin:0;color:#64748b;font-size:13px">
          También puedes seguir las publicaciones por RSS: <a href="${escapeHtml(feed)}" style="color:#ea580c">${escapeHtml(feed)}</a>
        </p>
      </div>`;

    await Promise.allSettled(recipients.map((to) => sendEmail(to, subject, html)));
  } catch {
    // Notification errors are ignored on purpose.
  }
}
