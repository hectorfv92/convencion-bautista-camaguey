-- Convención Bautista Camagüey (CBCOr) - endurecimiento de la tabla de códigos.
-- Aplícalo con: npx wrangler d1 migrations apply DB --remote

ALTER TABLE author_codes ADD COLUMN attempts INTEGER NOT NULL DEFAULT 0;
ALTER TABLE author_codes ADD COLUMN sent_at INTEGER NOT NULL DEFAULT 0;

CREATE INDEX IF NOT EXISTS idx_author_codes_sent_at ON author_codes (sent_at);
