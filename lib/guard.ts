import { adminEmails, getAuthor, getEnv, listAuthors } from "@/lib/data";

/* ------------------------------------------------------------------ */
/* Author access                                                       */
/* ------------------------------------------------------------------ */

/**
 * True when the email can sign in to the author area.
 * Bootstrap (first login becomes admin) only applies when no authors exist
 * AND no ADMIN_EMAIL is configured.
 */
export async function isAllowedAuthor(email: string): Promise<boolean> {
  const normalized = (email || "").trim().toLowerCase();
  if (!normalized) return false;
  const admins = await adminEmails();
  if (admins.includes(normalized)) return true;
  const author = await getAuthor(normalized);
  if (author) return true;
  if (admins.length > 0) return false;
  const authors = await listAuthors();
  return authors.length === 0;
}

export async function isAdminEmail(email: string): Promise<boolean> {
  const normalized = (email || "").trim().toLowerCase();
  if (!normalized) return false;
  if ((await adminEmails()).includes(normalized)) return true;
  const author = await getAuthor(normalized);
  return author?.role === "admin";
}

export async function isReviewerEmail(email: string): Promise<boolean> {
  const normalized = (email || "").trim().toLowerCase();
  if (!normalized) return false;
  if ((await adminEmails()).includes(normalized)) return true;
  const author = await getAuthor(normalized);
  return author?.role === "reviewer" || author?.role === "admin";
}

/* ------------------------------------------------------------------ */
/* Access codes (rate limited, attempt limited)                        */
/* ------------------------------------------------------------------ */

const CODE_TTL_MS = 15 * 60 * 1000;
const CODE_RESEND_MS = 45 * 1000;
const CODE_MAX_ATTEMPTS = 5;

async function codesDb() {
  const env = await getEnv();
  const db = env.DB;
  // Make sure the table and the new columns exist on old databases.
  try {
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS author_codes (
          email TEXT PRIMARY KEY,
          code TEXT NOT NULL,
          expires_at INTEGER NOT NULL,
          attempts INTEGER NOT NULL DEFAULT 0,
          sent_at INTEGER NOT NULL DEFAULT 0
        )`,
      )
      .run();
  } catch {
    // Ignore.
  }
  for (const sql of [
    "ALTER TABLE author_codes ADD COLUMN attempts INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE author_codes ADD COLUMN sent_at INTEGER NOT NULL DEFAULT 0",
  ]) {
    try {
      await db.prepare(sql).run();
    } catch {
      // Column already exists.
    }
  }
  return db;
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function issueAccessCode(
  email: string,
  code: string,
): Promise<{ ok: true } | { ok: false; retryAfter: number }> {
  const db = await codesDb();
  const now = Date.now();
  const existing = await db.prepare(`SELECT sent_at FROM author_codes WHERE email = ?`).bind(email).first();
  if (existing && Number(existing.sent_at) > 0) {
    const elapsed = now - Number(existing.sent_at);
    if (elapsed < CODE_RESEND_MS) {
      return { ok: false, retryAfter: Math.ceil((CODE_RESEND_MS - elapsed) / 1000) };
    }
  }
  await db
    .prepare(
      `INSERT INTO author_codes (email, code, expires_at, attempts, sent_at) VALUES (?, ?, ?, 0, ?)
       ON CONFLICT(email) DO UPDATE SET code = excluded.code, expires_at = excluded.expires_at, attempts = 0, sent_at = excluded.sent_at`,
    )
    .bind(email, code, now + CODE_TTL_MS, now)
    .run();
  return { ok: true };
}

export async function checkAccessCode(email: string, code: string): Promise<boolean> {
  const db = await codesDb();
  const row = await db
    .prepare(`SELECT code, expires_at, attempts FROM author_codes WHERE email = ?`)
    .bind(email)
    .first();
  if (!row) return false;
  if (Number(row.expires_at) < Date.now()) {
    await db.prepare(`DELETE FROM author_codes WHERE email = ?`).bind(email).run();
    return false;
  }
  if (!safeEqual(String(row.code), code)) {
    const attempts = Number(row.attempts ?? 0) + 1;
    if (attempts >= CODE_MAX_ATTEMPTS) {
      await db.prepare(`DELETE FROM author_codes WHERE email = ?`).bind(email).run();
    } else {
      await db.prepare(`UPDATE author_codes SET attempts = ? WHERE email = ?`).bind(attempts, email).run();
    }
    return false;
  }
  await db.prepare(`DELETE FROM author_codes WHERE email = ?`).bind(email).run();
  return true;
}
