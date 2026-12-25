/**
 * Password hashing for local accounts (no Google, no email inbox).
 * Uses PBKDF2-HMAC-SHA256 with a random salt per password. The database never
 * stores the plain password.
 */

const ALGORITHM = "pbkdf2_sha256";
// Cloudflare Workers accepts at most 100,000 PBKDF2 iterations.
const ITERATIONS = 100_000;
const SALT_BYTES = 16;
const HASH_BYTES = 32;
const encoder = new TextEncoder();

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function fromBase64(value: string): Uint8Array | null {
  try {
    const binary = atob(value);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

async function derive(password: string, salt: Uint8Array, iterations: number, length: number): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: salt as unknown as BufferSource, iterations },
    key,
    length * 8,
  );
  return new Uint8Array(bits);
}

/** Compares two byte arrays in constant time. */
function equalBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i];
  return diff === 0;
}

/** Returns "pbkdf2_sha256$iterations$salt$hash" for storage. */
export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const hash = await derive(password, salt, ITERATIONS, HASH_BYTES);
  return `${ALGORITHM}$${ITERATIONS}$${toBase64(salt)}$${toBase64(hash)}`;
}

/** Checks a plain password against a stored hash. Returns false for bad data. */
export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const parts = (stored || "").split("$");
  if (parts.length !== 4 || parts[0] !== ALGORITHM) return false;
  const iterations = Number(parts[1]);
  const salt = fromBase64(parts[2]);
  const expected = fromBase64(parts[3]);
  if (!Number.isInteger(iterations) || iterations < 10_000 || iterations > 100_000) return false;
  if (!salt || !expected || expected.length < 16) return false;
  const actual = await derive(password, salt, iterations, expected.length);
  return equalBytes(actual, expected);
}

/**
 * Policy for new passwords set by people (local users created by an admin and
 * password changes). The built-in initial password of "admim" is seeded as a
 * hash and is not checked here.
 */
export function passwordPolicyError(password: string, username = ""): string {
  if (password.length < 8) return "La contraseña debe tener al menos 8 caracteres.";
  if (password.length > 128) return "La contraseña no puede tener más de 128 caracteres.";
  if (!/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/.test(password) || !/\d/.test(password)) {
    return "La contraseña debe incluir al menos una letra y un número.";
  }
  if (username && password.toLowerCase() === username.toLowerCase()) {
    return "La contraseña no puede ser igual al usuario.";
  }
  return "";
}
