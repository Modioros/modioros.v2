-- No names, emails or sign-in details are stored. "sub" is the ID Auth0 gives a sign-in.
CREATE TABLE IF NOT EXISTS accounts (id TEXT PRIMARY KEY, data TEXT NOT NULL DEFAULT '{}', rev INTEGER NOT NULL DEFAULT 0, updated INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS identities (sub TEXT PRIMARY KEY, account TEXT NOT NULL REFERENCES accounts(id));
CREATE INDEX IF NOT EXISTS identities_account ON identities(account);
CREATE TABLE IF NOT EXISTS links (code TEXT PRIMARY KEY, account TEXT NOT NULL, expires INTEGER NOT NULL);
