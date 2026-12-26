/**
 * Local accounts: username + password. Every portal account uses this method.
 * Stored in the authors table with synthetic addresses "<username>@local.cbcor".
 * Passwords are stored only as PBKDF2 hashes (see lib/passwords.ts).
 */
export const LOCAL_ACCOUNT_DOMAIN = "local.cbcor";
export const LOCAL_ADMIN_USERNAME = "admim";
export const LOCAL_ADMIN_NAME = "admim";
export const LOCAL_ADMIN_EMAIL = `${LOCAL_ADMIN_USERNAME}@${LOCAL_ACCOUNT_DOMAIN}`;

/**
 * PBKDF2-SHA256 hash of the initial admin password ("111000").
 * Stored as a hash so the plain password is not kept in the database.
 */
export const LOCAL_ADMIN_INITIAL_HASH =
  "pbkdf2_sha256$100000$h7DVYmN87VfX1o8Ry3AyYQ==$yEMNWxQo9+QKnmksCs3DpaT8sFFfyU1b1BDoEVccd9M=";

const LOCAL_USERNAME_PATTERN = /^[a-z0-9][a-z0-9._-]{2,31}$/;

/** Normalizes a username typed by a person. */
export function normalizeUsername(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase();
}

/** True when the username is valid for a local account. */
export function isValidUsername(username: string): boolean {
  if (!LOCAL_USERNAME_PATTERN.test(username)) return false;
  if (username.includes("..")) return false;
  if (username.endsWith(".") || username.endsWith("-") || username.endsWith("_")) return false;
  // Reserved system names.
  if (["admin", "root", "system", "cbcor", "local"].includes(username)) return false;
  return true;
}

/** Synthetic address stored in the authors table for a local username. */
export function localAccountEmail(username: string): string {
  return `${normalizeUsername(username)}@${LOCAL_ACCOUNT_DOMAIN}`;
}

/** Extracts the username of a local account address, or "" for normal emails. */
export function localUsernameFromEmail(email: string): string {
  const normalized = email.trim().toLowerCase();
  const suffix = `@${LOCAL_ACCOUNT_DOMAIN}`;
  if (!normalized.endsWith(suffix)) return "";
  return normalized.slice(0, -suffix.length);
}

/** True for the synthetic address of any local account. */
export function isLocalAccountEmail(email: string): boolean {
  return localUsernameFromEmail(email) !== "";
}

/** Constant-time string comparison for credentials. */
export function safeEqual(a: string, b: string): boolean {
  const length = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < length; i += 1) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}
