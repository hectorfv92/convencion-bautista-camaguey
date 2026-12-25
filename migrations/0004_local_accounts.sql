-- Contraseñas cifradas para las cuentas locales (sin Google).
-- Formato: pbkdf2_sha256$iteraciones$sal$hash (Base64). Nunca texto plano.
ALTER TABLE authors ADD COLUMN password_hash TEXT NOT NULL DEFAULT '';
