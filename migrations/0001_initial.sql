-- ENZIWA Priority List (17 Dec 2026). One list for everyone (TJ), one row per person, marked by how they joined.
-- Somebody who has not done the quiz has no scent and gets no automatic emails. Used by priority-list-worker.js
CREATE TABLE IF NOT EXISTS people (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,        -- always +256773344075 style
  country TEXT,
  source TEXT NOT NULL DEFAULT 'quiz',  -- how they joined: quiz, friend (quiz through a friend's link), launch page, whatsapp, in person, other
  quiz_at TEXT,                      -- when they did the quiz, empty if they have not
  email TEXT,
  email_key TEXT UNIQUE,    -- the same inbox always gives the same key (Gmail dots and plus signs removed)
  scent TEXT,
  ranked TEXT,
  dislikes TEXT,
  code TEXT NOT NULL UNIQUE,         -- their own share code
  invited_by TEXT,                   -- the code of the friend who sent them
  token TEXT NOT NULL UNIQUE,        -- the secret in the stop link in their emails
  agreed TEXT,              -- the exact words they agreed to
  agreed_at TEXT,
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
  device TEXT,                       -- a random mark the quiz leaves in the browser: the same phone gives the same mark
  net TEXT,                          -- a scrambled mark of the internet connection, never the address itself
  not_counted INTEGER NOT NULL DEFAULT 0   -- 1: TJ decided this friend does not count for the person who sent them
);
CREATE INDEX IF NOT EXISTS people_invited_by ON people (invited_by);
CREATE TABLE IF NOT EXISTS uses (          -- money off already given, one row per bottle sold
  id INTEGER PRIMARY KEY, person_id INTEGER NOT NULL, amount INTEGER NOT NULL, used_at TEXT NOT NULL, by_email TEXT );
CREATE INDEX IF NOT EXISTS uses_person ON uses (person_id);
CREATE TABLE IF NOT EXISTS desk_people ( email TEXT PRIMARY KEY, mailed_at TEXT );   -- who may open /desk
CREATE TABLE IF NOT EXISTS desk_keys ( hash TEXT PRIMARY KEY, kind TEXT NOT NULL, email TEXT NOT NULL, expires_at TEXT NOT NULL );
CREATE TABLE IF NOT EXISTS settings ( k TEXT PRIMARY KEY, v TEXT NOT NULL );

-- Every friend who came through a link, who sent them, and anything worth a look
CREATE VIEW IF NOT EXISTS friends AS
SELECT f.id, f.name, f.phone, f.created_at, f.not_counted, p.id AS sharer_id, p.name AS sharer,
  CASE WHEN f.device = p.device THEN 'Same phone as the person who shared'
       WHEN EXISTS (SELECT 1 FROM people o WHERE o.invited_by = f.invited_by AND o.id <> f.id AND o.device = f.device) THEN 'Same phone as another friend'
       WHEN f.net = p.net THEN 'Same internet connection, can be innocent' ELSE '' END AS mark
FROM people f JOIN people p ON p.code = f.invited_by;

-- What each person has earned: 5,000 Ush per friend, less what they have used, and how much may come off one bottle
CREATE VIEW IF NOT EXISTS money_off AS
SELECT *, earned - used AS left_over, MAX(0, MIN(20000, earned - used)) AS off_next_bottle FROM (
  SELECT p.id, p.name, p.phone, p.email, p.code, p.scent, p.source, p.created_at,
    (SELECT COUNT(*) FROM people f WHERE f.invited_by = p.code AND f.not_counted = 0) AS friends,
    (SELECT COUNT(*) FROM people f WHERE f.invited_by = p.code AND f.not_counted = 0) * 5000 AS earned,
    (SELECT COALESCE(SUM(amount), 0) FROM uses u WHERE u.person_id = p.id) AS used
  FROM people p);
