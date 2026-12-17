-- GO GLOBAL team CRM foundation. Existing enquiries and student records are preserved.
ALTER TABLE enquiries ADD COLUMN assigned_to TEXT REFERENCES team_users(id);
ALTER TABLE enquiries ADD COLUMN crm_stage TEXT NOT NULL DEFAULT 'new';
ALTER TABLE enquiries ADD COLUMN priority TEXT NOT NULL DEFAULT 'normal';
ALTER TABLE enquiries ADD COLUMN next_follow_up_at TEXT NOT NULL DEFAULT '';
ALTER TABLE enquiries ADD COLUMN source TEXT NOT NULL DEFAULT 'website';

CREATE TABLE IF NOT EXISTS team_users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT NOT NULL,
  password_salt TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('owner','admin','counsellor')),
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS crm_tasks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  lead_id TEXT REFERENCES enquiries(id) ON DELETE SET NULL,
  assigned_to TEXT REFERENCES team_users(id) ON DELETE SET NULL,
  created_by TEXT REFERENCES team_users(id) ON DELETE SET NULL,
  due_at TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','in_progress','completed','cancelled')),
  priority TEXT NOT NULL DEFAULT 'normal' CHECK(priority IN ('low','normal','high','urgent')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS crm_notes (
  id TEXT PRIMARY KEY,
  lead_id TEXT NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
  author_id TEXT REFERENCES team_users(id) ON DELETE SET NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS crm_activity (
  id TEXT PRIMARY KEY,
  actor_id TEXT REFERENCES team_users(id) ON DELETE SET NULL,
  lead_id TEXT REFERENCES enquiries(id) ON DELETE CASCADE,
  task_id TEXT REFERENCES crm_tasks(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_enquiries_crm_stage ON enquiries(crm_stage, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_assigned ON enquiries(assigned_to, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_crm_tasks_assigned_due ON crm_tasks(assigned_to,status,due_at);
CREATE INDEX IF NOT EXISTS idx_crm_notes_lead ON crm_notes(lead_id,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_crm_activity_created ON crm_activity(created_at DESC);
