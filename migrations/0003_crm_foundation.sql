-- GO GLOBAL CRM foundation. Additive only: preserves existing enquiries and student accounts.
CREATE TABLE IF NOT EXISTS crm_team_members (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  role TEXT NOT NULL CHECK(role IN ('owner','admin','counsellor','operations','finance','marketing')),
  password_hash TEXT,
  password_salt TEXT,
  status TEXT NOT NULL DEFAULT 'invited' CHECK(status IN ('invited','active','suspended')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS crm_leads (
  id TEXT PRIMARY KEY,
  enquiry_id TEXT REFERENCES enquiries(id) ON DELETE SET NULL,
  student_id TEXT REFERENCES students(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT 'website',
  service TEXT NOT NULL DEFAULT '',
  target_country TEXT NOT NULL DEFAULT '',
  stage TEXT NOT NULL DEFAULT 'new' CHECK(stage IN ('new','contacted','qualified','consultation','application','offer','converted','lost')),
  assigned_to TEXT REFERENCES crm_team_members(id) ON DELETE SET NULL,
  estimated_value_minor INTEGER NOT NULL DEFAULT 0,
  currency TEXT NOT NULL DEFAULT 'GBP',
  next_follow_up TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS crm_activities (
  id TEXT PRIMARY KEY,
  lead_id TEXT NOT NULL REFERENCES crm_leads(id) ON DELETE CASCADE,
  actor_id TEXT REFERENCES crm_team_members(id) ON DELETE SET NULL,
  type TEXT NOT NULL CHECK(type IN ('note','call','email','meeting','stage_change','system')),
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS crm_tasks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  lead_id TEXT REFERENCES crm_leads(id) ON DELETE SET NULL,
  assigned_to TEXT REFERENCES crm_team_members(id) ON DELETE SET NULL,
  due_at TEXT NOT NULL DEFAULT '',
  priority TEXT NOT NULL DEFAULT 'normal' CHECK(priority IN ('low','normal','high','urgent')),
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','in_progress','done','cancelled')),
  created_by TEXT REFERENCES crm_team_members(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS crm_university_partners (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT '',
  website TEXT NOT NULL DEFAULT '',
  contact_name TEXT NOT NULL DEFAULT '',
  contact_email TEXT NOT NULL DEFAULT '',
  commission_rate_basis_points INTEGER NOT NULL DEFAULT 0,
  commission_currency TEXT NOT NULL DEFAULT 'GBP',
  status TEXT NOT NULL DEFAULT 'prospect' CHECK(status IN ('prospect','active','paused','inactive')),
  notes TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS crm_finance_entries (
  id TEXT PRIMARY KEY,
  lead_id TEXT REFERENCES crm_leads(id) ON DELETE SET NULL,
  partner_id TEXT REFERENCES crm_university_partners(id) ON DELETE SET NULL,
  entry_type TEXT NOT NULL CHECK(entry_type IN ('student_fee','university_commission','refund','operating_cost')),
  description TEXT NOT NULL,
  amount_minor INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'GBP',
  status TEXT NOT NULL DEFAULT 'forecast' CHECK(status IN ('forecast','due','paid','overdue','void')),
  due_date TEXT NOT NULL DEFAULT '',
  paid_at TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS crm_audit_log (
  id TEXT PRIMARY KEY,
  actor_id TEXT REFERENCES crm_team_members(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  details_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_crm_leads_stage ON crm_leads(stage,updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_crm_leads_assignee ON crm_leads(assigned_to,stage);
CREATE INDEX IF NOT EXISTS idx_crm_tasks_assignee_due ON crm_tasks(assigned_to,status,due_at);
CREATE INDEX IF NOT EXISTS idx_crm_activities_lead ON crm_activities(lead_id,created_at);
CREATE INDEX IF NOT EXISTS idx_crm_finance_status_due ON crm_finance_entries(status,due_date);
