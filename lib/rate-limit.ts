/**
 * Límite simple de intentos fallidos por clave (IP o usuario), en memoria del Worker.
 * Se usa para frenar adivinanzas de contraseña.
 */
export function createAttemptLimiter(options: { maxFailures: number; windowMs: number }) {
  const failures = new Map<string, { count: number; resetAt: number }>();

  return {
    /** Segundos que faltan para poder intentar de nuevo, o 0 si no está bloqueado. */
    retryAfterSeconds(key: string, now = Date.now()): number {
      const record = failures.get(key);
      if (!record || record.resetAt <= now || record.count < options.maxFailures) return 0;
      return Math.ceil((record.resetAt - now) / 1000);
    },

    /** Registra un intento fallido. Reinicia la ventana si ya expiró. */
    recordFailure(key: string, now = Date.now()): void {
      const record = failures.get(key);
      const current = record && record.resetAt > now ? record : { count: 0, resetAt: now + options.windowMs };
      current.count += 1;
      failures.set(key, current);
    },

    clear(key: string): void {
      failures.delete(key);
    },
  };
}
