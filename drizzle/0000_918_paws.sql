CREATE TABLE campaigns (
  id TEXT PRIMARY KEY NOT NULL,
  owner TEXT NOT NULL,
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  created INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX campaigns_owner ON campaigns(owner);
--> statement-breakpoint
CREATE TABLE sessions (
  owner TEXT NOT NULL,
  campaign TEXT NOT NULL,
  rev INTEGER NOT NULL,
  payload TEXT NOT NULL,
  expires INTEGER NOT NULL,
  PRIMARY KEY (owner,campaign)
);
--> statement-breakpoint
CREATE INDEX sessions_expiry ON sessions(expires);
