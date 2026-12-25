/** Reads a JSON object body with a size limit. Returns null when invalid. */
export async function readJsonBody(request: Request, maxBytes = 16_000): Promise<Record<string, unknown> | null> {
  const declared = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  let text: string;
  try {
    text = await request.text();
  } catch {
    return null;
  }
  if (text.length > maxBytes) return null;
  try {
    const value = JSON.parse(text);
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;
    return value as Record<string, unknown>;
  } catch {
    return null;
  }
}

const LOCAL_PART_PATTERN = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
const DOMAIN_LABEL_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
const TLD_PATTERN = /^[a-z]{2,}$/;

/**
 * Strict check for real email addresses:
 * one "@", local part up to 64 characters, valid domain labels, and an
 * alphabetic top-level domain of 2 or more letters. Total length up to 120.
 */
export function isValidEmail(value: string): boolean {
  const email = String(value ?? "").trim().toLowerCase();
  if (!email || email.length > 120) return false;
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || local.length > 64 || !LOCAL_PART_PATTERN.test(local)) return false;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  if (!domain || domain.length > 253 || !domain.includes(".")) return false;
  const labels = domain.split(".");
  if (labels.some((label) => !DOMAIN_LABEL_PATTERN.test(label))) return false;
  if (!TLD_PATTERN.test(labels[labels.length - 1])) return false;
  return true;
}

/** Kept for compatibility with existing imports; use isValidEmail for new code. */
export const EMAIL_PATTERN = {
  test: (value: string) => isValidEmail(value),
};

export function normalizeEmail(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .slice(0, 120);
}
