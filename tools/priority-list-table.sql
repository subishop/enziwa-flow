-- ENZIWA Priority List (17 Dec 2026). One row per person. Used by priority-list-worker.js
CREATE TABLE IF NOT EXISTS people (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,        -- always +256773344075 style
  country TEXT,
  email TEXT NOT NULL,
  email_key TEXT NOT NULL UNIQUE,    -- the same inbox always gives the same key (Gmail dots and plus signs removed)
  scent TEXT NOT NULL,
  ranked TEXT,
  dislikes TEXT,
  code TEXT NOT NULL UNIQUE,         -- their own share code
  invited_by TEXT,                   -- the code of the friend who sent them
  token TEXT NOT NULL UNIQUE,        -- the secret in the stop link in their emails
  agreed TEXT NOT NULL,              -- the exact words they agreed to
  agreed_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  stopped_at TEXT,
  -- WhatsApp (the main channel)
  wa_welcome_at TEXT,                -- YCloud took the welcome
  wa_welcome_tries INTEGER NOT NULL DEFAULT 0,
  wa_delivered_at TEXT,              -- YCloud says the welcome reached the phone: this is what makes a friend count
  wa_failed_at TEXT,                 -- YCloud says the welcome could not be delivered
  wa_error TEXT,
  wa_offer_at TEXT,
  wa_offer_tries INTEGER NOT NULL DEFAULT 0,
  -- email (the backup copy)
  welcome_at TEXT,
  welcome_tries INTEGER NOT NULL DEFAULT 0,
  offer_at TEXT,
  offer_tries INTEGER NOT NULL DEFAULT 0,
  credit_used INTEGER NOT NULL DEFAULT 0   -- Ush already taken off bottles they bought
);
CREATE INDEX IF NOT EXISTS people_invited_by ON people (invited_by);

-- What each person has earned: 5,000 Ush per friend whose WhatsApp welcome was delivered, less what they have used, and how much may come off one bottle
CREATE VIEW IF NOT EXISTS money_off AS
SELECT p.name, p.phone, p.email, p.code, COUNT(f.id) AS friends, COUNT(f.id)*5000 AS earned, p.credit_used AS used,
       COUNT(f.id)*5000 - p.credit_used AS left_over, MIN(20000, COUNT(f.id)*5000 - p.credit_used) AS off_next_bottle
FROM people p LEFT JOIN people f ON f.invited_by = p.code AND f.wa_delivered_at IS NOT NULL
GROUP BY p.id;
