const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function sendMail(env, to, subject, html, textBody) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) throw new Error("Email service is not configured");
  const res = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: env.EMAIL_FROM, to: [to], subject, html, text: textBody }) });
  if (!res.ok) throw new Error("Email provider rejected the message");
  return res.json();
}
const ADMIN_EMAIL = "priyanshagrawal003@gmail.com";
const CRM_HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"robots\" content=\"noindex,nofollow\"><title>GO GLOBAL CRM</title>\n<style>\n:root{--ink:#202b28;--muted:#78817a;--line:#e8e8e1;--paper:#f6f7f3;--white:#fff;--gold:#a98752;--green:#315f4b;--red:#a34d42}\n*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:14px/1.5 Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif}\nheader{height:68px;background:#fff;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 28px;position:sticky;top:0;z-index:5}\n.brand{font:600 17px Georgia,serif;letter-spacing:.12em}.brand small{display:block;font:10px system-ui;letter-spacing:.16em;color:var(--gold);margin-top:2px}\n.head-actions{display:flex;align-items:center;gap:12px;color:var(--muted);font-size:12px}\nbutton,input,select,textarea{font:inherit}button{cursor:pointer;border:0}.btn{border:1px solid var(--ink);background:var(--ink);color:#fff;border-radius:8px;padding:9px 14px;font-size:12px;font-weight:600}.btn.secondary{background:#fff;color:var(--ink);border-color:var(--line)}.btn.gold{background:var(--gold);border-color:var(--gold)}.btn:disabled{opacity:.5;cursor:wait}\n.shell{display:grid;grid-template-columns:225px minmax(0,1fr);min-height:calc(100vh - 68px)}aside{background:#fff;border-right:1px solid var(--line);padding:24px 14px}.nav-label{font-size:9px;letter-spacing:.18em;color:#a0a49d;padding:8px 12px 12px}.nav{display:flex;flex-direction:column;gap:5px}.nav button{text-align:left;padding:11px 12px;background:transparent;border-radius:8px;color:#657069;font-size:13px}.nav button.active,.nav button:hover{background:#f1f2ec;color:var(--ink)}.nav .ico{display:inline-block;width:24px;color:var(--gold)}\nmain{padding:30px clamp(18px,4vw,52px) 60px;max-width:1500px;width:100%;margin:auto}.eyebrow{font-size:10px;letter-spacing:.18em;color:var(--gold);font-weight:700}.page-head{display:flex;justify-content:space-between;gap:16px;align-items:end;margin:7px 0 25px}.page-head h1{font:500 clamp(28px,3vw,38px)/1.15 Georgia,serif;margin:0}.sub{color:var(--muted);font-size:12px;margin-top:6px}.cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px;margin-bottom:18px}.metric{background:#fff;border:1px solid var(--line);border-radius:12px;padding:17px}.metric label{font-size:11px;color:var(--muted)}.metric strong{display:block;font:500 29px Georgia,serif;margin-top:7px}.metric small{font-size:10px;color:#a0a49d}\n.panel{background:#fff;border:1px solid var(--line);border-radius:12px;margin-bottom:16px;overflow:hidden}.panel-head{padding:17px 19px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:10px}.panel-head h2{font:500 20px Georgia,serif;margin:0}.panel-body{padding:18px}.table-wrap{overflow:auto}table{width:100%;border-collapse:collapse;min-width:700px}th,td{text-align:left;padding:12px 15px;border-bottom:1px solid #eff0ea;font-size:12px;vertical-align:middle}th{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#8a938c;background:#fbfcf9}tr:last-child td{border-bottom:0}.muted{color:var(--muted)}.pill{display:inline-block;padding:4px 8px;border-radius:20px;background:#f1f2ed;color:#68736a;font-size:10px}.pill.new,.pill.open{background:#f8f0e3;color:#8b692f}.pill.converted,.pill.paid,.pill.done{background:#eaf2ec;color:#38664a}\nselect,input,textarea{border:1px solid var(--line);border-radius:7px;padding:9px 10px;background:#fff;color:var(--ink);font-size:12px;max-width:100%}input:focus,select:focus,textarea:focus{outline:2px solid #d8c6a8;border-color:var(--gold)}.toolbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.field{display:flex;flex-direction:column;gap:5px}.field label{font-size:11px;color:var(--muted)}.field.full{grid-column:1/-1}.field input,.field select,.field textarea{width:100%}.empty{padding:35px;text-align:center;color:var(--muted);font-size:12px}.hidden{display:none!important}.notice{font-size:12px;color:var(--muted);min-height:20px;margin-bottom:10px}.notice.error{color:var(--red)}\n.auth{min-height:calc(100vh - 68px);display:grid;place-items:center;padding:20px}.auth-card{width:min(420px,100%);background:#fff;border:1px solid var(--line);border-radius:14px;padding:30px}.auth-card h1{font:500 30px Georgia,serif;margin:10px 0}.auth-card label{display:block;margin:16px 0 5px;font-size:11px;color:var(--muted)}.auth-card input{width:100%;padding:12px}.auth-card .btn{width:100%;margin-top:16px}.error{color:var(--red);font-size:12px;min-height:18px}\n@media(max-width:900px){.shell{grid-template-columns:1fr}aside{border-right:0;border-bottom:1px solid var(--line);padding:10px 14px;overflow:auto}.nav{flex-direction:row;min-width:max-content}.nav-label{display:none}.nav button{padding:9px 11px}.cards{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:560px){header{padding:0 15px}.shell main{padding:23px 13px 40px}.page-head{align-items:flex-start;flex-direction:column}.form-grid{grid-template-columns:1fr}.field.full{grid-column:auto}.cards{gap:8px}.metric{padding:13px}.metric strong{font-size:25px}}\n</style></head>\n<body>\n<header><div class=\"brand\">GO GLOBAL<small>FOUNDER WORKSPACE</small></div><div class=\"head-actions\"><span id=\"identity\">Private CRM</span><button class=\"btn secondary hidden\" id=\"logout\">Sign out</button></div></header>\n<section class=\"auth\" id=\"auth\">\n<form class=\"auth-card\" id=\"login\">\n<div class=\"eyebrow\">GO GLOBAL · PRIVATE WORKSPACE</div><h1>Secure sign in</h1><p class=\"sub\">Sign in with your founder or team account to access your workspace.</p>\n<label for=\"email\">Work email</label><input id=\"email\" type=\"email\" autocomplete=\"username\" required>\n<label for=\"password\">Password</label><input id=\"password\" type=\"password\" autocomplete=\"current-password\" required>\n<div class=\"error\" id=\"loginError\"></div><button class=\"btn gold\" id=\"loginBtn\">Sign in securely</button>\n</form></section>\n<div class=\"shell hidden\" id=\"app\">\n<aside><div class=\"nav-label\">WORKSPACE</div><nav class=\"nav\" id=\"nav\">\n<button class=\"active\" data-view=\"overview\"><span class=\"ico\">◫</span>Overview</button>\n<button data-view=\"leads\"><span class=\"ico\">◎</span>Student pipeline</button>\n<button data-view=\"enquiries\"><span class=\"ico\">✉</span>Website enquiries</button>\n<button data-view=\"tasks\"><span class=\"ico\">✓</span>Tasks</button>\n<button data-view=\"partners\"><span class=\"ico\">◇</span>Universities</button>\n<button data-view=\"finance\"><span class=\"ico\">£</span>Finance</button>\n<button data-view=\"team\" id=\"teamNav\"><span class=\"ico\">♙</span>Team</button>\n</nav></aside>\n<main><div class=\"eyebrow\">OPERATIONS · INDIA FIRST</div><div class=\"page-head\"><div><h1 id=\"title\">Business overview</h1><div class=\"sub\" id=\"subtitle\">Your business at a glance.</div></div><button class=\"btn secondary\" id=\"refresh\">↻ Refresh</button></div><div class=\"notice\" id=\"notice\" role=\"status\"></div>\n<section id=\"view-overview\">\n<div class=\"cards\">\n<div class=\"metric\"><label>Total leads</label><strong id=\"leadTotal\">—</strong><small>All pipeline records</small></div>\n<div class=\"metric\"><label>Active pipeline</label><strong id=\"leadActive\">—</strong><small>Not converted or lost</small></div>\n<div class=\"metric\"><label>Open tasks</label><strong id=\"taskOpen\">—</strong><small>Needs team attention</small></div>\n<div class=\"metric\"><label>Active university partners</label><strong id=\"partnerTotal\">—</strong><small>Partner relationships</small></div>\n</div>\n<div class=\"panel\"><div class=\"panel-head\"><h2>Pipeline by stage</h2></div><div class=\"panel-body\" id=\"stageSummary\" class=\"muted\">Loading…</div></div>\n<div class=\"panel\"><div class=\"panel-head\"><h2>Finance snapshot</h2><span class=\"muted\">Amounts stored in minor units</span></div><div class=\"table-wrap\"><table><thead><tr><th>Currency</th><th>Paid income</th><th>Paid costs</th><th>Forecast income</th></tr></thead><tbody id=\"financeSummary\"><tr><td colspan=\"4\">Loading…</td></tr></tbody></table></div></div>\n</section>\n<section id=\"view-leads\" class=\"hidden\">\n<div class=\"panel\"><div class=\"panel-head\"><h2>Student pipeline</h2><button class=\"btn gold\" id=\"newLeadToggle\">+ Add lead</button></div>\n<div class=\"panel-body hidden\" id=\"leadFormWrap\"><form id=\"leadForm\" class=\"form-grid\">\n<div class=\"field\"><label>Student name *</label><input name=\"name\" required maxlength=\"120\"></div><div class=\"field\"><label>Email *</label><input name=\"email\" type=\"email\" required></div>\n<div class=\"field\"><label>Phone</label><input name=\"phone\"></div><div class=\"field\"><label>Service</label><input name=\"service\" placeholder=\"UK university admission\"></div>\n<div class=\"field\"><label>Target country</label><input name=\"target_country\" placeholder=\"United Kingdom\"></div><div class=\"field\"><label>Source</label><select name=\"source\"><option value=\"manual\">Manual</option><option value=\"website\">Website</option><option value=\"referral\">Referral</option><option value=\"instagram\">Instagram</option><option value=\"event\">Event</option></select></div>\n<div class=\"field\"><label>Stage</label><select name=\"stage\"><option>new</option><option>contacted</option><option>qualified</option><option>consultation</option><option>application</option><option>offer</option><option>converted</option><option>lost</option></select></div><div class=\"field\"><label>Estimated value (GBP)</label><input name=\"value\" type=\"number\" min=\"0\" step=\".01\" value=\"0\"></div>\n<div class=\"field full\"><label>Notes</label><textarea name=\"notes\" rows=\"2\"></textarea></div><div class=\"field full toolbar\"><button class=\"btn gold\">Save lead</button><button class=\"btn secondary\" type=\"button\" id=\"cancelLead\">Cancel</button></div>\n</form></div><div class=\"table-wrap\"><table><thead><tr><th>Student</th><th>Interest</th><th>Country</th><th>Stage</th><th>Follow-up</th><th>Added</th></tr></thead><tbody id=\"leadsRows\"><tr><td colspan=\"6\">Loading…</td></tr></tbody></table></div></div>\n</section>\n<section id=\"view-enquiries\" class=\"hidden\">\n<div class=\"panel\"><div class=\"panel-head\"><h2>Website enquiries</h2><span class=\"muted\" id=\"enquiryCount\">Loading…</span></div>\n<div class=\"table-wrap\"><table><thead><tr><th>Enquirer</th><th>Interest</th><th>Destination</th><th>Message</th><th>Status</th><th>Received</th></tr></thead><tbody id=\"enquiriesRows\"><tr><td colspan=\"6\">Loading…</td></tr></tbody></table></div></div>\n</section>\n<section id=\"view-tasks\" class=\"hidden\"><div class=\"panel\"><div class=\"panel-head\"><h2>Team tasks</h2><button class=\"btn gold\" id=\"newTaskToggle\">+ Add task</button></div><div class=\"panel-body hidden\" id=\"taskFormWrap\"><form id=\"taskForm\" class=\"form-grid\"><div class=\"field\"><label>Task title *</label><input name=\"title\" required></div><div class=\"field\"><label>Due date</label><input name=\"due_at\" type=\"date\"></div><div class=\"field\"><label>Priority</label><select name=\"priority\"><option>normal</option><option>low</option><option>high</option><option>urgent</option></select></div><div class=\"field\"><label>Description</label><input name=\"description\"></div><div class=\"field full toolbar\"><button class=\"btn gold\">Create task</button><button class=\"btn secondary\" type=\"button\" id=\"cancelTask\">Cancel</button></div></form></div><div class=\"table-wrap\"><table><thead><tr><th>Task</th><th>Due</th><th>Priority</th><th>Status</th><th>Update</th></tr></thead><tbody id=\"tasksRows\"><tr><td colspan=\"5\">Loading…</td></tr></tbody></table></div></div></section>\n<section id=\"view-partners\" class=\"hidden\"><div class=\"panel\"><div class=\"panel-head\"><h2>University partners</h2><button class=\"btn gold\" id=\"newPartnerToggle\">+ Add university</button></div><div class=\"panel-body hidden\" id=\"partnerFormWrap\"><form id=\"partnerForm\" class=\"form-grid\"><div class=\"field\"><label>University name *</label><input name=\"name\" required></div><div class=\"field\"><label>Country</label><input name=\"country\"></div><div class=\"field\"><label>Website</label><input name=\"website\" type=\"url\"></div><div class=\"field\"><label>Contact email</label><input name=\"contact_email\" type=\"email\"></div><div class=\"field\"><label>Commission rate (%)</label><input name=\"rate\" type=\"number\" min=\"0\" max=\"100\" step=\".01\" value=\"0\"></div><div class=\"field\"><label>Status</label><select name=\"status\"><option>prospect</option><option>active</option><option>paused</option><option>inactive</option></select></div><div class=\"field full toolbar\"><button class=\"btn gold\">Save partner</button><button class=\"btn secondary\" type=\"button\" id=\"cancelPartner\">Cancel</button></div></form></div><div class=\"table-wrap\"><table><thead><tr><th>University</th><th>Country</th><th>Commission</th><th>Status</th><th>Contact</th></tr></thead><tbody id=\"partnersRows\"><tr><td colspan=\"5\">Loading…</td></tr></tbody></table></div></div></section>\n<section id=\"view-finance\" class=\"hidden\"><div class=\"panel\"><div class=\"panel-head\"><h2>Revenue and costs</h2><button class=\"btn gold\" id=\"newFinanceToggle\">+ Add entry</button></div><div class=\"panel-body hidden\" id=\"financeFormWrap\"><form id=\"financeForm\" class=\"form-grid\"><div class=\"field\"><label>Type</label><select name=\"entry_type\"><option value=\"student_fee\">Student fee</option><option value=\"university_commission\">University commission</option><option value=\"operating_cost\">Operating cost</option><option value=\"refund\">Refund</option></select></div><div class=\"field\"><label>Description *</label><input name=\"description\" required></div><div class=\"field\"><label>Amount (GBP)</label><input name=\"amount\" type=\"number\" min=\".01\" step=\".01\" required></div><div class=\"field\"><label>Status</label><select name=\"status\"><option>forecast</option><option>due</option><option>paid</option><option>overdue</option><option>void</option></select></div><div class=\"field\"><label>Due date</label><input name=\"due_date\" type=\"date\"></div><div class=\"field full toolbar\"><button class=\"btn gold\">Save finance entry</button><button class=\"btn secondary\" type=\"button\" id=\"cancelFinance\">Cancel</button></div></form></div><div class=\"table-wrap\"><table><thead><tr><th>Description</th><th>Type</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead><tbody id=\"financeRows\"><tr><td colspan=\"5\">Loading…</td></tr></tbody></table></div></div></section>\n<section id=\"view-team\" class=\"hidden\"><div class=\"panel\"><div class=\"panel-head\"><h2>Team members</h2><button class=\"btn gold\" id=\"newTeamToggle\">+ Add team member</button></div>\n<div class=\"panel-body hidden\" id=\"teamFormWrap\"><form id=\"teamForm\" class=\"form-grid\">\n<div class=\"field\"><label>Full name *</label><input name=\"name\" required maxlength=\"120\"></div>\n<div class=\"field\"><label>Work email *</label><input name=\"email\" type=\"email\" required></div>\n<div class=\"field\"><label>Role</label><select name=\"role\"><option value=\"counsellor\">Counsellor</option><option value=\"operations\">Operations</option><option value=\"finance\">Finance</option><option value=\"marketing\">Marketing</option><option value=\"admin\">Administrator (owner only)</option></select></div>\n<div class=\"field\"><label>Temporary password (12+ characters)</label><input name=\"password\" type=\"password\" minlength=\"12\" required autocomplete=\"new-password\"></div>\n<div class=\"field full toolbar\"><button class=\"btn gold\">Create account</button><button class=\"btn secondary\" type=\"button\" id=\"cancelTeam\">Cancel</button></div></form></div>\n<div class=\"table-wrap\"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Access</th></tr></thead><tbody id=\"teamRows\"><tr><td colspan=\"5\">Loading…</td></tr></tbody></table></div></div></section>\n</main></div>\n<script>\nconst $=s=>document.querySelector(s);let current=\"overview\",leads=[],tasks=[],partners=[],entries=[],teamMembers=[],userRole=\"owner\";\nconst titles={enquiries:[\"Website enquiries\",\"Messages submitted through your public website contact form.\"],overview:[\"Business overview\",\"Your business at a glance.\"],leads:[\"Student pipeline\",\"Manage prospects, counselling and application progress.\"],tasks:[\"Tasks\",\"Keep follow-ups and operations moving.\"],partners:[\"University partners\",\"Manage university relationships and commission terms.\"],finance:[\"Finance\",\"Track student fees, university commissions and operating costs.\"],team:[\"Team management\",\"Create staff accounts, set access levels and suspend accounts.\"]};\nconst esc=s=>String(s??\"\").replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]));\nconst money=(minor,c=\"GBP\")=>new Intl.NumberFormat(\"en-GB\",{style:\"currency\",currency:c,maximumFractionDigits:2}).format((Number(minor)||0)/100);\nfunction notice(s,bad=false){$(\"#notice\").textContent=s;$(\"#notice\").className=bad?\"notice error\":\"notice\"}\nasync function api(path,opts={}){const r=await fetch(\"/api/admin/crm\"+path,{...opts,headers:{\"content-type\":\"application/json\",...(opts.headers||{})},cache:\"no-store\"});const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error||\"Request failed\");return d}\nfunction formObj(form){return Object.fromEntries(new FormData(form).entries())}\nfunction showForm(id,on){$(id).classList.toggle(\"hidden\",!on)}\nfunction applyRoleUI(role){userRole=role||\"owner\";const allowed=[\"overview\",\"leads\",\"enquiries\",\"tasks\",\"partners\",\"finance\",\"team\"];document.querySelectorAll(\"#nav button[data-view]\").forEach(b=>b.classList.toggle(\"hidden\",!allowed.includes(b.dataset.view)||b.dataset.view===\"team\"&&![\"owner\",\"admin\"].includes(userRole)));if(!allowed.includes(current)||current===\"team\"&&![\"owner\",\"admin\"].includes(userRole))current=\"overview\";$(\"#teamNav\").classList.toggle(\"hidden\",![\"owner\",\"admin\"].includes(userRole));$(\"#newLeadToggle\").classList.remove(\"hidden\");$(\"#newLeadToggle\").disabled=false;}\nfunction switchView(view){if(view===\"team\"&&![\"owner\",\"admin\"].includes(userRole))return;if(![\"overview\",\"leads\",\"enquiries\",\"tasks\",\"partners\",\"finance\",\"team\"].includes(view))return;current=view;document.querySelectorAll(\"[id^=view-]\").forEach(x=>x.classList.add(\"hidden\"));$(\"#view-\"+view).classList.remove(\"hidden\");document.querySelectorAll(\"#nav button\").forEach(x=>x.classList.toggle(\"active\",x.dataset.view===view));$(\"#title\").textContent=titles[view][0];$(\"#subtitle\").textContent=titles[view][1];loadView(view)}\nasync function overview(){const d=await api(\"/overview\");$(\"#leadTotal\").textContent=d.leads.total||0;$(\"#leadActive\").textContent=d.leads.active||0;$(\"#taskOpen\").textContent=d.tasks.open||0;$(\"#partnerTotal\").textContent=d.partners.total||0;$(\"#stageSummary\").innerHTML=(d.stages||[]).length?d.stages.map(x=>'<span class=\"pill\">'+esc(x.stage)+'</span> <b>'+x.count+'</b> &nbsp; ').join(\"\"):'<span class=\"muted\">No leads yet. Add your first student lead.</span>';$(\"#financeSummary\").innerHTML=(d.finance||[]).length?d.finance.map(x=>'<tr><td>'+esc(x.currency)+'</td><td>'+money(x.paid_income,x.currency)+'</td><td>'+money(x.paid_costs,x.currency)+'</td><td>'+money(x.pipeline_income,x.currency)+'</td></tr>').join(\"\"):'<tr><td colspan=\"4\" class=\"muted\">No finance entries yet.</td></tr>'}\nasync function loadEnquiries(){const d=await api(\"/enquiries\");const rows=d.enquiries||[];$(\"#enquiryCount\").textContent=rows.length+\" received\";$(\"#enquiriesRows\").innerHTML=rows.length?rows.map(x=>'<tr><td><b>'+esc(x.name)+'</b><br><span class=\"muted\">'+esc(x.email)+'</span></td><td>'+esc(x.interest)+'</td><td>'+esc(x.country||\"—\")+'</td><td style=\"max-width:280px;white-space:normal\">'+esc(x.message)+'</td><td>'+(userRole===\"marketing\"?'<span class=\"pill\">'+esc(x.status)+'</span>':'<select data-enquiry=\"'+esc(x.id)+'\">'+[\"new\",\"replied\",\"follow-up\",\"closed\"].map(s=>'<option value=\"'+s+'\" '+(x.status===s?'selected':'')+'>'+s+'</option>').join(\"\")+'</select>')+'</td><td>'+esc(x.created_at)+'</td></tr>').join(\"\"):'<tr><td colspan=\"6\" class=\"empty\">No website enquiries have been received yet.</td></tr>';document.querySelectorAll(\"[data-enquiry]\").forEach(s=>s.onchange=async()=>{try{await api(\"/enquiries/\"+s.dataset.enquiry,{method:\"PATCH\",body:JSON.stringify({status:s.value})});notice(\"Enquiry status updated.\");}catch(e){notice(e.message,true);await loadEnquiries()}})}\nasync function loadLeads(){const d=await api(\"/leads\");leads=d.leads||[];$(\"#leadsRows\").innerHTML=leads.length?leads.map(x=>'<tr><td><b>'+esc(x.name)+'</b><br><span class=\"muted\">'+esc(x.email)+'</span></td><td>'+esc(x.service)+'</td><td>'+esc(x.target_country)+'</td><td>'+(userRole===\"marketing\"?'<span class=\"pill\">'+esc(x.stage)+'</span>':'<select data-stage=\"'+esc(x.id)+'\">'+[\"new\",\"contacted\",\"qualified\",\"consultation\",\"application\",\"offer\",\"converted\",\"lost\"].map(s=>'<option '+(x.stage===s?'selected':'')+'>'+s+'</option>').join(\"\")+'</select>')+'</td><td>'+esc(x.next_follow_up||\"—\")+'</td><td>'+esc(x.created_at)+'</td></tr>').join(\"\"):'<tr><td colspan=\"6\" class=\"empty\">No leads yet. Add your first student lead.</td></tr>';document.querySelectorAll(\"[data-stage]\").forEach(s=>s.onchange=async()=>{try{await api(\"/leads/\"+s.dataset.stage,{method:\"PATCH\",body:JSON.stringify({stage:s.value})});notice(\"Lead stage updated.\");await overview()}catch(e){notice(e.message,true)}})}\nasync function loadTasks(){const d=await api(\"/tasks\");tasks=d.tasks||[];$(\"#tasksRows\").innerHTML=tasks.length?tasks.map(x=>'<tr><td><b>'+esc(x.title)+'</b><br><span class=\"muted\">'+esc(x.description)+'</span></td><td>'+esc(x.due_at||\"—\")+'</td><td>'+esc(x.priority)+'</td><td><span class=\"pill '+esc(x.status)+'\">'+esc(x.status)+'</span></td><td><select data-task=\"'+esc(x.id)+'\"><option value=\"open\">Open</option><option value=\"in_progress\">In progress</option><option value=\"done\">Done</option><option value=\"cancelled\">Cancelled</option></select></td></tr>').join(\"\"):'<tr><td colspan=\"5\" class=\"empty\">No tasks created.</td></tr>';document.querySelectorAll(\"[data-task]\").forEach(s=>{const t=tasks.find(x=>x.id===s.dataset.task);s.value=t.status;s.onchange=async()=>{try{await api(\"/tasks/\"+s.dataset.task,{method:\"PATCH\",body:JSON.stringify({status:s.value})});notice(\"Task updated.\");await overview()}catch(e){notice(e.message,true)}}})}\nasync function loadPartners(){const d=await api(\"/partners\");partners=d.partners||[];$(\"#partnersRows\").innerHTML=partners.length?partners.map(x=>'<tr><td><b>'+esc(x.name)+'</b><br><span class=\"muted\">'+esc(x.website)+'</span></td><td>'+esc(x.country)+'</td><td>'+(Number(x.commission_rate_basis_points)/100).toFixed(2)+'%</td><td><span class=\"pill\">'+esc(x.status)+'</span></td><td>'+esc(x.contact_email||\"—\")+'</td></tr>').join(\"\"):'<tr><td colspan=\"5\" class=\"empty\">No university partners yet.</td></tr>'}\nasync function loadFinance(){const d=await api(\"/finance\");entries=d.entries||[];$(\"#financeRows\").innerHTML=entries.length?entries.map(x=>'<tr><td><b>'+esc(x.description)+'</b></td><td>'+esc(x.entry_type.replaceAll(\"_\",\" \"))+'</td><td>'+money(x.amount_minor,x.currency)+'</td><td><span class=\"pill '+esc(x.status)+'\">'+esc(x.status)+'</span></td><td>'+esc(x.due_date||x.created_at)+'</td></tr>').join(\"\"):'<tr><td colspan=\"5\" class=\"empty\">No finance entries yet.</td></tr>'}\nasync function loadTeam(){const d=await api(\"/team\");teamMembers=d.members||[];$(\"#teamRows\").innerHTML=teamMembers.length?teamMembers.map(x=>'<tr><td><b>'+esc(x.name)+'</b></td><td>'+esc(x.email)+'</td><td>'+esc(x.role)+'</td><td><span class=\"pill\">'+esc(x.status)+'</span></td><td>'+(x.status===\"active\"?'<button class=\"btn secondary\" data-member=\"'+esc(x.id)+'\" data-status=\"suspended\">Suspend</button>':'<button class=\"btn secondary\" data-member=\"'+esc(x.id)+'\" data-status=\"active\">Activate</button>')+'</td></tr>').join(\"\"):'<tr><td colspan=\"5\" class=\"empty\">No team accounts created yet.</td></tr>';document.querySelectorAll(\"[data-member]\").forEach(b=>b.onclick=async()=>{try{await api(\"/team/\"+b.dataset.member,{method:\"PATCH\",body:JSON.stringify({status:b.dataset.status})});notice(\"Team access updated.\");await loadTeam()}catch(e){notice(e.message,true)}})}\n$(\"#newTeamToggle\").onclick=()=>showForm(\"#teamFormWrap\",true);$(\"#cancelTeam\").onclick=()=>showForm(\"#teamFormWrap\",false);\n$(\"#teamForm\").onsubmit=async e=>{e.preventDefault();try{await api(\"/team\",{method:\"POST\",body:JSON.stringify(formObj(e.target))});e.target.reset();showForm(\"#teamFormWrap\",false);notice(\"Team account created. Share the temporary password securely.\");await loadTeam()}catch(x){notice(x.message,true)}};\nasync function loadView(v){try{if(v===\"overview\")await overview();if(v===\"leads\")await loadLeads();if(v===\"enquiries\")await loadEnquiries();if(v===\"tasks\")await loadTasks();if(v===\"partners\")await loadPartners();if(v===\"finance\")await loadFinance();if(v===\"team\")await loadTeam();notice(\"Workspace synced.\")}catch(e){notice(e.message,true)}}\n$(\"#nav\").onclick=e=>{const b=e.target.closest(\"button[data-view]\");if(b)switchView(b.dataset.view)};\n$(\"#refresh\").onclick=()=>loadView(current);\nasync function boot(){try{const r=await fetch(\"/api/admin/session\",{cache:\"no-store\"}),a=await r.json();const t=await fetch(\"/api/admin/team/session\",{cache:\"no-store\"}),team=await t.json();if(a.authenticated||team.authenticated){const role=a.authenticated?\"owner\":team.member.role;applyRoleUI(role);$(\"#auth\").classList.add(\"hidden\");$(\"#app\").classList.remove(\"hidden\");$(\"#logout\").classList.remove(\"hidden\");$(\"#identity\").textContent=a.authenticated?\"Founder access\":team.member.name+\" · \"+role;switchView(current)}else if(!a.configured)$(\"#loginError\").textContent=\"Secure sign-in is not configured in Cloudflare.\"}catch(e){$(\"#loginError\").textContent=\"Could not connect to the secure sign-in service.\"}}\n$(\"#login\").onsubmit=async e=>{e.preventDefault();$(\"#loginBtn\").disabled=true;$(\"#loginError\").textContent=\"\";const payload={email:$(\"#email\").value,password:$(\"#password\").value};try{let r=await fetch(\"/api/admin/login\",{method:\"POST\",headers:{\"content-type\":\"application/json\"},body:JSON.stringify(payload)}),d=await r.json();if(r.ok){applyRoleUI(\"owner\");$(\"#identity\").textContent=\"Founder access\"}else{r=await fetch(\"/api/admin/team/login\",{method:\"POST\",headers:{\"content-type\":\"application/json\"},body:JSON.stringify(payload)});d=await r.json();if(!r.ok)throw Error(d.error||\"Sign in failed\");applyRoleUI(d.role);$(\"#identity\").textContent=d.name+\" · \"+d.role}$(\"#auth\").classList.add(\"hidden\");$(\"#app\").classList.remove(\"hidden\");$(\"#logout\").classList.remove(\"hidden\");$(\"#password\").value=\"\";switchView(current)}catch(x){$(\"#loginError\").textContent=x.message}finally{$(\"#loginBtn\").disabled=false}};\n$(\"#logout\").onclick=async()=>{await fetch(\"/api/admin/logout\",{method:\"POST\"});await fetch(\"/api/admin/team/logout\",{method:\"POST\"});location.reload()};\n$(\"#newLeadToggle\").onclick=()=>showForm(\"#leadFormWrap\",true);$(\"#cancelLead\").onclick=()=>showForm(\"#leadFormWrap\",false);\n$(\"#leadForm\").onsubmit=async e=>{e.preventDefault();const d=formObj(e.target);d.estimated_value_minor=Math.round(Number(d.value||0)*100);delete d.value;try{await api(\"/leads\",{method:\"POST\",body:JSON.stringify(d)});e.target.reset();showForm(\"#leadFormWrap\",false);notice(\"Lead created.\");await loadLeads();await overview()}catch(x){notice(x.message,true)}};\n$(\"#newTaskToggle\").onclick=()=>showForm(\"#taskFormWrap\",true);$(\"#cancelTask\").onclick=()=>showForm(\"#taskFormWrap\",false);\n$(\"#taskForm\").onsubmit=async e=>{e.preventDefault();try{await api(\"/tasks\",{method:\"POST\",body:JSON.stringify(formObj(e.target))});e.target.reset();showForm(\"#taskFormWrap\",false);notice(\"Task created.\");await loadTasks();await overview()}catch(x){notice(x.message,true)}};\n$(\"#newPartnerToggle\").onclick=()=>showForm(\"#partnerFormWrap\",true);$(\"#cancelPartner\").onclick=()=>showForm(\"#partnerFormWrap\",false);\n$(\"#partnerForm\").onsubmit=async e=>{e.preventDefault();const d=formObj(e.target);d.commission_rate_basis_points=Math.round(Number(d.rate||0)*100);delete d.rate;try{await api(\"/partners\",{method:\"POST\",body:JSON.stringify(d)});e.target.reset();showForm(\"#partnerFormWrap\",false);notice(\"University partner saved.\");await loadPartners();await overview()}catch(x){notice(x.message,true)}};\n$(\"#newFinanceToggle\").onclick=()=>showForm(\"#financeFormWrap\",true);$(\"#cancelFinance\").onclick=()=>showForm(\"#financeFormWrap\",false);\n$(\"#financeForm\").onsubmit=async e=>{e.preventDefault();const d=formObj(e.target);d.amount_minor=Math.round(Number(d.amount)*100);delete d.amount;try{await api(\"/finance\",{method:\"POST\",body:JSON.stringify(d)});e.target.reset();showForm(\"#financeFormWrap\",false);notice(\"Finance entry saved.\");await loadFinance();await overview()}catch(x){notice(x.message,true)}};\nboot();\n</script></body></html>";
const HOME_NAV_FIX = "<style id=\"gg-responsive-header-fix\">\n/* Preserve the primary navigation and keep the company drawer trigger visible. */\nheader .navlinks a[href=\"#about\"]{order:1}header .navlinks a[href=\"#study\"]{order:2}header .navlinks a[href=\"#countries\"]{order:3}header .navlinks a[href=\"#academy\"]{order:4}header .navlinks a[href=\"#resources\"]{order:5}header .navlinks a[href=\"#nhs-roadmap\"]{order:6}header .navlinks a[href=\"#founder\"]{order:7}header .navlinks a[href=\"#contact\"]{order:8}header .navlinks a[href=\"#appointments\"]{order:9}header .navlinks a[href=\"/student.html\"]{order:10}\nheader .navlinks a{display:inline-flex!important}\nheader .nav-actions>a.gg-menu-trigger{display:inline-grid!important;visibility:visible!important;opacity:1!important}\nhtml,body{max-width:100%;overflow-x:clip!important}\n@media(min-width:761px){\nheader .container.nav{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;grid-template-rows:auto auto!important;align-items:center!important;gap:8px 16px!important;height:auto!important;min-height:82px!important;padding-top:10px!important;padding-bottom:10px!important}\nheader .nav>.brand{grid-column:1!important;grid-row:1!important;min-width:0!important}\nheader .nav>.nav-actions{grid-column:2!important;grid-row:1!important;justify-self:end!important;min-width:0!important;display:flex!important;flex-wrap:nowrap!important}\nheader .nav>.navlinks{grid-column:1/-1!important;grid-row:2!important;position:static!important;width:100%!important;max-width:100%!important;min-width:0!important;display:flex!important;flex-wrap:wrap!important;justify-content:center!important;white-space:normal!important;overflow:visible!important}\nheader .navlinks a{flex:0 0 auto!important;white-space:nowrap!important}\n}\n@media(max-width:760px){\nheader .container.nav{display:flex!important;flex-wrap:nowrap!important;justify-content:space-between!important;gap:10px!important;height:70px!important;min-height:70px!important;padding-top:0!important;padding-bottom:0!important}\nheader .nav>.brand{min-width:0!important}\nheader .nav>.navlinks{grid-column:auto!important;grid-row:auto!important}\n}\nheader .brand{letter-spacing:.025em!important}header .nav-actions{align-items:center!important}header .nav-actions>a.gg-menu-trigger{margin-left:4px!important;align-self:center!important}\n\n\n/* Replace the illustrated animated globe with a real NASA Earth photograph. */\n.globe-scene{width:min(430px,100%)!important;height:430px!important;position:relative!important;display:grid!important;place-items:center!important;isolation:isolate!important}\n.gg-real-earth{width:320px;height:320px;position:relative;border-radius:50%;overflow:hidden;background:#07182e;box-shadow:0 28px 65px rgba(0,0,0,.32),0 0 0 1px rgba(255,255,255,.22),0 0 0 15px rgba(255,255,255,.035)}\n.gg-real-earth img{display:block;width:100%;height:100%;object-fit:cover;border-radius:50%;filter:saturate(1.08) contrast(1.04)}\n.gg-real-earth:after{content:\"\";position:absolute;inset:0;border-radius:50%;background:linear-gradient(125deg,rgba(255,255,255,.32),transparent 34%,transparent 70%,rgba(0,0,0,.25));pointer-events:none}\n.gg-earth-orbit{position:absolute;width:365px;height:365px;border:1px solid rgba(255,255,255,.28);border-radius:50%;pointer-events:none}\n.globe-caption{position:absolute!important;bottom:3px!important;left:50%!important;transform:translateX(-50%)!important;white-space:nowrap;color:#ffdf9c;font-size:10px;letter-spacing:.2em;text-transform:uppercase;font-weight:800}\n@media(max-width:760px){.globe-scene{height:330px!important}.gg-real-earth{width:245px;height:245px}.gg-earth-orbit{width:280px;height:280px}.globe-caption{font-size:8px;bottom:0!important}}\n\n/* Natural walking-in-place in front of a rotating Earth */\n.gg-real-earth{overflow:hidden!important}\n.gg-real-earth img{animation:gg-earth-rotation 48s linear infinite;transform-origin:50% 50%;will-change:transform}\n@keyframes gg-earth-rotation{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}\n.gg-walker{position:absolute;z-index:4;width:116px;height:174px;left:calc(50% + 66px);bottom:61px;transform:translateX(-50%);filter:drop-shadow(0 8px 8px rgba(0,0,0,.28));pointer-events:none}\n.gg-walker svg{width:100%;height:100%;overflow:visible}\n.gg-walker .gg-body{transform-origin:58px 76px;animation:gg-body-bob .62s ease-in-out infinite alternate}\n.gg-walker .gg-leg-front{transform-box:view-box;transform-origin:58px 105px;animation:gg-step-front .62s ease-in-out infinite alternate}\n.gg-walker .gg-leg-back{transform-box:view-box;transform-origin:58px 105px;animation:gg-step-back .62s ease-in-out infinite alternate}\n.gg-walker .gg-arm-front{transform-box:view-box;transform-origin:51px 48px;animation:gg-arm-front .62s ease-in-out infinite alternate}\n.gg-walker .gg-arm-back{transform-box:view-box;transform-origin:51px 48px;animation:gg-arm-back .62s ease-in-out infinite alternate}\n@keyframes gg-body-bob{from{transform:translateY(0)}to{transform:translateY(-3px)}}\n@keyframes gg-step-front{from{transform:rotate(22deg)}to{transform:rotate(-22deg)}}\n@keyframes gg-step-back{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}\n@keyframes gg-arm-front{from{transform:rotate(-18deg)}to{transform:rotate(18deg)}}\n@keyframes gg-arm-back{from{transform:rotate(18deg)}to{transform:rotate(-18deg)}}\n@media(max-width:760px){.gg-walker{width:91px;height:138px;left:calc(50% + 48px);bottom:48px}.gg-real-earth img{animation-duration:60s}}\n@media(prefers-reduced-motion:reduce){.gg-real-earth img,.gg-walker *{animation:none!important}}\n\n\n/* Treadmill-style globe: walker stays planted at the crown while Earth rolls beneath their feet */\n.globe-scene{overflow:visible!important}\n.gg-real-earth{overflow:hidden!important;position:relative!important;border-radius:50%!important;isolation:isolate!important}\n.gg-real-earth img{animation:gg-ball-roll 22s linear infinite!important;transform-origin:50% 50%!important;will-change:transform}\n@keyframes gg-ball-roll{from{transform:rotate(0deg) scale(1.03)}to{transform:rotate(360deg) scale(1.03)}}\n.gg-real-earth:after{z-index:2!important;pointer-events:none;background:radial-gradient(ellipse at 35% 22%,rgba(255,255,255,.28),transparent 38%),linear-gradient(180deg,rgba(255,255,255,.08),transparent 42%,rgba(0,0,0,.34))!important}\n.gg-walker{position:absolute!important;left:50%!important;top:calc(50% - 160px - 132px)!important;bottom:auto!important;width:86px!important;height:132px!important;z-index:6!important;transform:translateX(-50%)!important;filter:drop-shadow(0 4px 3px rgba(0,0,0,.38))!important;pointer-events:none}\n.gg-walker svg{width:100%!important;height:100%!important;overflow:visible!important}\n.gg-walker .gg-body{animation:gg-body-bob .58s ease-in-out infinite alternate!important}\n.gg-walker .gg-leg-front{animation:gg-step-front .58s ease-in-out infinite alternate!important}\n.gg-walker .gg-leg-back{animation:gg-step-back .58s ease-in-out infinite alternate!important}\n.gg-walker .gg-arm-front{animation:gg-arm-front .58s ease-in-out infinite alternate!important}\n.gg-walker .gg-arm-back{animation:gg-arm-back .58s ease-in-out infinite alternate!important}\n@media(max-width:760px){\n .globe-scene{height:330px!important}\n .gg-real-earth{width:245px!important;height:245px!important}\n .gg-walker{width:68px!important;height:104px!important;top:calc(50% - 122px - 104px)!important}\n .gg-real-earth img{animation-duration:26s!important}\n}\n@media(prefers-reduced-motion:reduce){.gg-real-earth img,.gg-walker *{animation:none!important}}\n\n/* Make the hero's Meet the founder CTA readable on the light background */\n.hero-ctas a.btn-outline[href=\"#founder\"]{\n background:#172338!important;\n color:#fff!important;\n border:1px solid #c9a96b!important;\n box-shadow:0 8px 22px rgba(23,35,56,.16)!important;\n}\n.hero-ctas a.btn-outline[href=\"#founder\"]:hover{\n background:#263b59!important;\n color:#fff!important;\n border-color:#e1c58e!important;\n}\n</style>";
function b64urlBytes(bytes) { let s=""; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_"); }
function fromB64url(s) { const v=s.replace(/-/g,"+").replace(/_/g,"/"); return Uint8Array.from(atob(v+"=".repeat((4-v.length%4)%4)),c=>c.charCodeAt(0)); }
async function hmac(value, secret) {
  const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(value)));
}
async function makeSession(env) {
  const payload=b64urlBytes(new TextEncoder().encode(JSON.stringify({email:ADMIN_EMAIL,exp:Math.floor(Date.now()/1000)+8*60*60})));
  return payload+"."+b64urlBytes(await hmac(payload,env.SESSION_SECRET));
}
async function verifyAdmin(request,env) {
  if(!env.ADMIN_PASSWORD||!env.SESSION_SECRET)return false;
  const match=(request.headers.get("Cookie")||"").match(/(?:^|;\s*)gg_admin=([^;]+)/);
  if(!match)return false;
  try {
    const [payload,sig]=match[1].split(".");
    const expected=await hmac(payload,env.SESSION_SECRET),supplied=fromB64url(sig);
    if(expected.length!==supplied.length)return false;
    let diff=0;for(let i=0;i<expected.length;i++)diff|=expected[i]^supplied[i];
    if(diff)return false;
    const claims=JSON.parse(new TextDecoder().decode(fromB64url(payload)));
    return claims.email===ADMIN_EMAIL&&claims.exp>Date.now()/1000;
  }catch{return false;}
}
async function passwordMatches(input,expected) {
  const a=new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(input))));
  const b=new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(expected))));
  let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];return diff===0;
}

function randomToken(){const b=crypto.getRandomValues(new Uint8Array(32));return b64urlBytes(b)}
async function digestHex(value){const b=new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value)));return [...b].map(x=>x.toString(16).padStart(2,"0")).join("")}
async function passwordHash(password,salt){const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(password),"PBKDF2",false,["deriveBits"]);const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:fromB64url(salt),iterations:100000,hash:"SHA-256"},key,256);return b64urlBytes(new Uint8Array(bits))}
async function makeTeamSession(env,member){
  const payload=b64urlBytes(new TextEncoder().encode(JSON.stringify({uid:member.id,role:member.role,exp:Math.floor(Date.now()/1000)+8*60*60})));
  return payload+"."+b64urlBytes(await hmac(payload,env.SESSION_SECRET));
}
async function verifyTeam(request,env){
  if(!env.DB||!env.SESSION_SECRET)return null;
  const m=(request.headers.get("Cookie")||"").match(/(?:^|;\s*)gg_team=([^;]+)/);if(!m)return null;
  try{
    const [p,s]=m[1].split("."),a=await hmac(p,env.SESSION_SECRET),b=fromB64url(s);
    if(a.length!==b.length)return null;let d=0;for(let i=0;i<a.length;i++)d|=a[i]^b[i];if(d)return null;
    const claims=JSON.parse(new TextDecoder().decode(fromB64url(p)));if(claims.exp<=Date.now()/1000)return null;
    const member=await env.DB.prepare("SELECT id,name,email,role,status FROM crm_team_members WHERE id=?").bind(claims.uid).first();
    if(!member||member.status!=="active"||member.role!==claims.role)return null;
    return member;
  }catch{return null}
}
async function studentSession(env,id){const payload=b64urlBytes(new TextEncoder().encode(JSON.stringify({sid:id,exp:Math.floor(Date.now()/1000)+60*60*24*14})));return payload+"."+b64urlBytes(await hmac(payload,env.SESSION_SECRET))}
async function verifyStudent(request,env){if(!env.SESSION_SECRET)return null;const m=(request.headers.get("Cookie")||"").match(/(?:^|;\s*)gg_student=([^;]+)/);if(!m)return null;try{const [p,s]=m[1].split("."),a=await hmac(p,env.SESSION_SECRET),b=fromB64url(s);if(a.length!==b.length)return null;let d=0;for(let i=0;i<a.length;i++)d|=a[i]^b[i];if(d)return null;const v=JSON.parse(new TextDecoder().decode(fromB64url(p)));return v.exp>Date.now()/1000?v.sid:null}catch{return null}}
async function studentApi(request,env,url){
 if(!url.pathname.startsWith("/api/student/"))return null;
 if(!env.DB)return json({error:"Student service is not configured."},503);
 const route=url.pathname.slice("/api/student/".length);
 let d={};if(request.method==="POST"){try{d=await request.json()}catch{return json({error:"Invalid request."},400)}}
 if(route==="register"&&request.method==="POST"){
  const name=String(d.name||"").trim().slice(0,100),email=String(d.email||"").trim().toLowerCase(),password=String(d.password||""),country=String(d.country||"").trim().slice(0,100);
  if(name.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254||password.length<10||password.length>128)return json({error:"Enter a valid name and email. Password must be 10–128 characters."},400);
  const exists=await env.DB.prepare("SELECT id FROM students WHERE email=?").bind(email).first();if(exists)return json({error:"An account with this email already exists. Please log in or reset your password."},409);
  const id=crypto.randomUUID(),salt=randomToken(),hash=await passwordHash(password,salt);
  await env.DB.prepare("INSERT INTO students(id,name,email,password_hash,password_salt,country) VALUES(?,?,?,?,?,?)").bind(id,name,email,hash,salt,country).run();
  const token=randomToken(),tokenHash=await digestHex(token),expires=new Date(Date.now()+24*60*60*1000).toISOString();
  await env.DB.prepare("INSERT INTO student_tokens(id,student_id,token_hash,purpose,expires_at) VALUES(?,?,?,'verify_email',?)").bind(crypto.randomUUID(),id,tokenHash,expires).run();
  const link=new URL("/api/student/verify",request.url);link.searchParams.set("token",token);
  try{await sendMail(env,email,"Verify your GO GLOBAL account",'<p>Hi '+esc(name)+',</p><p>Please verify your email to activate your GO GLOBAL student account.</p><p><a href="'+link.toString()+'">Verify my email</a></p><p>This link expires in 24 hours.</p>',"Verify your account: "+link.toString())}catch{return json({error:"Your account was created but the verification email could not be sent. Please contact support before trying again."},503)}
  return json({ok:true,message:"Account created. Check your inbox (and spam folder) for the verification link."},201);
 }
 if(route==="verify"&&request.method==="GET"){
  const token=String(url.searchParams.get("token")||"");if(!token)return new Response("Invalid verification link.",{status:400});
  const row=await env.DB.prepare("SELECT id,student_id FROM student_tokens WHERE token_hash=? AND purpose='verify_email' AND datetime(expires_at)>datetime('now')").bind(await digestHex(token)).first();
  if(!row)return new Response("This verification link is invalid or expired. Please register again or contact support.",{status:400});
  await env.DB.prepare("UPDATE students SET email_verified=1,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(row.student_id).run();await env.DB.prepare("DELETE FROM student_tokens WHERE id=?").bind(row.id).run();
  return Response.redirect(new URL("/student.html?verified=1",request.url).toString(),302);
 }
 if(route==="login"&&request.method==="POST"){
  const email=String(d.email||"").trim().toLowerCase(),password=String(d.password||"");
  const s=await env.DB.prepare("SELECT id,password_hash,password_salt,email_verified FROM students WHERE email=?").bind(email).first();
  if(!s||(await passwordHash(password,s.password_salt))!==s.password_hash)return json({error:"Email or password is incorrect."},401);
  if(!s.email_verified)return json({error:"Please verify your email first. Check your inbox for the verification link."},403);
  const token=await studentSession(env,s.id);return new Response(JSON.stringify({ok:true}),{headers:{"content-type":"application/json","cache-control":"no-store","set-cookie":"gg_student="+token+"; HttpOnly; Secure; SameSite=Lax; Path=/api/student; Max-Age=1209600"}});
 }
 if(route==="logout"&&request.method==="POST")return new Response(JSON.stringify({ok:true}),{headers:{"content-type":"application/json","set-cookie":"gg_student=; HttpOnly; Secure; SameSite=Lax; Path=/api/student; Max-Age=0"}});
 if(route==="forgot"&&request.method==="POST"){
  const email=String(d.email||"").trim().toLowerCase(),s=await env.DB.prepare("SELECT id,name FROM students WHERE email=?").bind(email).first();
  if(s){await env.DB.prepare("DELETE FROM student_tokens WHERE student_id=? AND purpose='reset_password'").bind(s.id).run();const token=randomToken(),expires=new Date(Date.now()+60*60*1000).toISOString();await env.DB.prepare("INSERT INTO student_tokens(id,student_id,token_hash,purpose,expires_at) VALUES(?,?,?,'reset_password',?)").bind(crypto.randomUUID(),s.id,await digestHex(token),expires).run();const link=new URL("/student.html",request.url);link.searchParams.set("reset",token);try{await sendMail(env,email,"Reset your GO GLOBAL password",'<p>Hi '+esc(s.name)+',</p><p><a href="'+link.toString()+'">Reset your password</a></p><p>This link expires in one hour.</p>',"Reset your password: "+link.toString())}catch{}}
  return json({ok:true,message:"If an account exists for that email, a password reset link will be sent."});
 }
 if(route==="reset"&&request.method==="POST"){
  const token=String(d.token||""),password=String(d.password||"");if(password.length<10||password.length>128)return json({error:"Password must be 10–128 characters."},400);
  const row=await env.DB.prepare("SELECT id,student_id FROM student_tokens WHERE token_hash=? AND purpose='reset_password' AND datetime(expires_at)>datetime('now')").bind(await digestHex(token)).first();if(!row)return json({error:"Reset link is invalid or expired."},400);
  const salt=randomToken(),hash=await passwordHash(password,salt);await env.DB.prepare("UPDATE students SET password_hash=?,password_salt=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(hash,salt,row.student_id).run();await env.DB.prepare("DELETE FROM student_tokens WHERE student_id=? AND purpose='reset_password'").bind(row.student_id).run();return json({ok:true});
 }
 const sid=await verifyStudent(request,env);
 if(route==="me"&&request.method==="GET"){
  if(!sid)return json({error:"Please log in."},401);const student=await env.DB.prepare("SELECT id,name,email,country,created_at FROM students WHERE id=? AND email_verified=1").bind(sid).first();if(!student)return json({error:"Please log in."},401);const apps=await env.DB.prepare("SELECT id,university,course,destination,status,deadline,notes,created_at FROM student_applications WHERE student_id=? ORDER BY updated_at DESC").bind(sid).all();return json({student,applications:apps.results||[]});
 }
 if(route==="applications"&&request.method==="POST"){
  if(!sid)return json({error:"Please log in."},401);const university=String(d.university||"").trim().slice(0,180),course=String(d.course||"").trim().slice(0,180),destination=String(d.destination||"").trim().slice(0,100),deadline=String(d.deadline||"").slice(0,10);if(!university)return json({error:"University is required."},400);if(deadline&&!/^\d{4}-\d{2}-\d{2}$/.test(deadline))return json({error:"Invalid deadline."},400);await env.DB.prepare("INSERT INTO student_applications(id,student_id,university,course,destination,deadline) VALUES(?,?,?,?,?,?)").bind(crypto.randomUUID(),sid,university,course,destination,deadline).run();const apps=await env.DB.prepare("SELECT id,university,course,destination,status,deadline,notes,created_at FROM student_applications WHERE student_id=? ORDER BY updated_at DESC").bind(sid).all();return json({ok:true,applications:apps.results||[]},201);
 }
 return json({error:"Not found."},404);
}


async function makeCrmSession(env,user){const payload=b64urlBytes(new TextEncoder().encode(JSON.stringify({uid:user.id,email:user.email,role:user.role,exp:Math.floor(Date.now()/1000)+8*60*60})));return payload+"."+b64urlBytes(await hmac(payload,env.SESSION_SECRET))}
async function verifyCrmSession(request,env){if(!env.SESSION_SECRET)return null;const m=(request.headers.get("Cookie")||"").match(/(?:^|;\s*)gg_crm=([^;]+)/);if(!m)return null;try{const [p,s]=m[1].split("."),a=await hmac(p,env.SESSION_SECRET),b=fromB64url(s);if(a.length!==b.length)return null;let d=0;for(let i=0;i<a.length;i++)d|=a[i]^b[i];if(d)return null;const v=JSON.parse(new TextDecoder().decode(fromB64url(p)));if(v.exp<=Date.now()/1000)return null;const user=await env.DB.prepare("SELECT id,name,email,role,active FROM team_users WHERE id=?").bind(v.uid).first();return user&&user.active&&user.role===v.role?user:null}catch{return null}}

async function api(request, env) {
  const url = new URL(request.url);
  const studentResponse = await studentApi(request,env,url); if(studentResponse) return studentResponse;
  if (url.pathname === "/api/enquiries" && request.method === "POST") {
    let d; try { d = await request.json(); } catch { return json({error:"Invalid request"},400); }
    if (d.website) return json({ok:true});
    const name = String(d.name||"").trim().slice(0,120), email = String(d.email||"").trim().toLowerCase().slice(0,254), interest = String(d.interest||"").trim().slice(0,100), country = String(d.country||"").trim().slice(0,120), message = String(d.message||"").trim().slice(0,5000);
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !interest || !message) return json({error:"Please complete the required fields."},400);
    if (!env.DB) return json({error:"Enquiry service is not configured yet."},503);
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const ipHash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
    const key = [...new Uint8Array(ipHash)].map(x=>x.toString(16).padStart(2,"0")).join("");
    const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM enquiries WHERE ip_hash=? AND created_at > datetime('now','-1 hour')").bind(key).first();
    if ((recent?.n||0) >= 5) return json({error:"Please try again later."},429);
    const id = crypto.randomUUID();
    await env.DB.prepare("INSERT INTO enquiries (id,name,email,interest,country,message,status,ip_hash) VALUES (?,?,?,?,?,?,'new',?)").bind(id,name,email,interest,country,message,key).run();
    const details = `<h2>New website enquiry</h2><p><b>Name:</b> ${esc(name)}</p><p><b>Email:</b> ${esc(email)}</p><p><b>Interest:</b> ${esc(interest)}</p><p><b>Destination:</b> ${esc(country||"Not provided")}</p><p><b>Message:</b><br>${esc(message).replace(/\n/g,"<br>")}</p>`;
    try {
      await sendMail(env, env.NOTIFICATION_EMAIL, `New Go Global enquiry — ${name}`, details, `New enquiry from ${name} ( ${email} )\nInterest: ${interest}\nDestination: ${country}\n\n${message}`);
      await sendMail(env, email, "We received your enquiry | Go Global", `<p>Hi ${esc(name)},</p><p>Thank you for contacting Go Global. Your enquiry has been received. We will review it and get back to you.</p><p>Regards,<br>Go Global</p>`, "Thank you. Your enquiry has been received. We will review it and get back to you.");
    } catch (e) { return json({ok:true, notice:"Your enquiry was saved. Email notification is temporarily unavailable."},202); }
    return json({ok:true});
  }
  if (url.pathname === "/api/admin/login" && request.method === "POST") {
    if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET) return json({error:"Admin login is not configured."},503);
    let d; try { d=await request.json(); } catch { return json({error:"Invalid request"},400); }
    if (String(d.email||"").trim().toLowerCase()!==ADMIN_EMAIL || !(await passwordMatches(d.password||"",env.ADMIN_PASSWORD))) return json({error:"Email or password is incorrect."},401);
    const token=await makeSession(env);
    const response=new Response(JSON.stringify({ok:true}),{status:200,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","set-cookie":`gg_admin=${token}; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=28800`}});response.headers.append("set-cookie","gg_team=; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=0");return response;
  }
  if (url.pathname === "/api/admin/logout" && request.method === "POST") {
    return new Response(JSON.stringify({ok:true}),{status:200,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","set-cookie":"gg_admin=; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=0"}});
  }
  if (url.pathname === "/api/admin/session" && request.method === "GET") {
    return json({authenticated: await verifyAdmin(request,env), configured: !!(env.ADMIN_PASSWORD&&env.SESSION_SECRET)});
  }
  if(url.pathname==="/api/admin/team/login"&&request.method==="POST"){
    if(!env.DB||!env.SESSION_SECRET)return json({error:"Team sign-in is not configured."},503);
    let d;try{d=await request.json()}catch{return json({error:"Invalid request."},400)}
    const email=String(d.email||"").trim().toLowerCase(),password=String(d.password||"");
    const member=await env.DB.prepare("SELECT id,name,email,role,status,password_hash,password_salt FROM crm_team_members WHERE email=? COLLATE NOCASE").bind(email).first();
    if(!member||member.status!=="active"||!member.password_hash||!member.password_salt||(await passwordHash(password,member.password_salt))!==member.password_hash)return json({error:"Email or password is incorrect."},401);
    const token=await makeTeamSession(env,member);
    const response=new Response(JSON.stringify({ok:true,name:member.name,role:member.role}),{headers:{"content-type":"application/json","cache-control":"no-store","set-cookie":"gg_team="+token+"; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=28800"}});response.headers.append("set-cookie","gg_admin=; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=0");return response;
  }
  if(url.pathname==="/api/admin/team/session"&&request.method==="GET"){
    const member=await verifyTeam(request,env);return json({authenticated:!!member,member:member?{name:member.name,email:member.email,role:member.role}:null,admin:await verifyAdmin(request,env)});
  }
  if(url.pathname==="/api/admin/team/logout"&&request.method==="POST"){
    return new Response(JSON.stringify({ok:true}),{headers:{"content-type":"application/json","set-cookie":"gg_team=; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=0"}});
  }
  if (url.pathname.startsWith("/api/admin/")) {
    const isCrm=url.pathname.startsWith("/api/admin/crm/");
    const adminOk=await verifyAdmin(request,env);
    const teamMember=!adminOk?await verifyTeam(request,env):null;
    if(!adminOk&&!teamMember)return json({error:"Sign in required."},401);
    if(!isCrm&&!adminOk&&!teamMember)return json({error:"Sign in required."},401);
    if (!env.DB) return json({error:"Database is not configured"},503);
    const actorRole=adminOk?"owner":teamMember.role;
    const can=(...roles)=>roles.includes(actorRole)||!!teamMember&&roles.some(role=>role!=="owner"&&role!=="admin");
    // GO GLOBAL CRM APIs with role-aware access
    if(url.pathname==="/api/admin/crm/team"&&request.method==="GET"){
      if(!can("owner","admin"))return json({error:"You do not have permission to manage team members."},403);
      const rows=await env.DB.prepare("SELECT id,name,email,role,status,created_at FROM crm_team_members ORDER BY created_at DESC").all();
      return json({members:rows.results||[]});
    }
    if(url.pathname==="/api/admin/crm/team"&&request.method==="POST"){
      if(!can("owner","admin"))return json({error:"You do not have permission to manage team members."},403);
      let d;try{d=await request.json()}catch{return json({error:"Invalid request."},400)}
      const name=String(d.name||"").trim().slice(0,120),email=String(d.email||"").trim().toLowerCase(),password=String(d.password||""),role=String(d.role||"");
      if(name.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)return json({error:"Enter a valid name and email."},400);
      if(password.length<12||password.length>128)return json({error:"Temporary password must be 12–128 characters."},400);
      if(!["counsellor","operations","finance","marketing","admin"].includes(role)||role==="admin"&&actorRole!=="owner")return json({error:"Invalid or unauthorized team role."},403);
      const exists=await env.DB.prepare("SELECT id FROM crm_team_members WHERE email=? COLLATE NOCASE").bind(email).first();if(exists)return json({error:"A team member with this email already exists."},409);
      const id=crypto.randomUUID(),salt=randomToken(),hash=await passwordHash(password,salt);
      await env.DB.prepare("INSERT INTO crm_team_members(id,name,email,role,password_hash,password_salt,status) VALUES(?,?,?,?,?,?,'active')").bind(id,name,email,role,hash,salt).run();
      try {
        await env.DB.prepare("INSERT INTO crm_audit_log(id,action,entity_type,entity_id,details_json) VALUES(?,'team_member_created','team_member',?,?)").bind(crypto.randomUUID(),id,JSON.stringify({email,role})).run();
      } catch (auditError) {
        console.error("GO GLOBAL CRM team audit write failed", String(auditError?.message || auditError).slice(0,300));
      }
      return json({ok:true,id},201);
    }
    const memberStatusMatch=url.pathname.match(/^\/api\/admin\/crm\/team\/([a-f0-9-]+)$/i);
    if(memberStatusMatch&&request.method==="PATCH"){
      if(!can("owner","admin"))return json({error:"You do not have permission to manage team members."},403);
      let d;try{d=await request.json()}catch{return json({error:"Invalid request."},400)}
      if(!["active","suspended"].includes(d.status))return json({error:"Invalid team status."},400);
      const target=await env.DB.prepare("SELECT id,role FROM crm_team_members WHERE id=?").bind(memberStatusMatch[1]).first();if(!target)return json({error:"Team member not found."},404);
      if(target.role==="owner"||target.role==="admin"&&actorRole!=="owner")return json({error:"Only the owner can change an admin account."},403);
      await env.DB.prepare("UPDATE crm_team_members SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(d.status,target.id).run();
      await env.DB.prepare("INSERT INTO crm_audit_log(id,action,entity_type,entity_id,details_json) VALUES(?,?,?,?,?)").bind(crypto.randomUUID(),"team_member_status_changed","team_member",target.id,JSON.stringify({status:d.status})).run();
      return json({ok:true});
    }
    if (url.pathname === "/api/admin/crm/overview" && request.method === "GET") {
      if(!can("owner","admin","finance","operations"))return json({error:"You do not have permission to view the overview."},403);
      const [leads,tasks,partners,finance,stages] = await Promise.all([
        env.DB.prepare("SELECT COUNT(*) AS total, SUM(CASE WHEN stage NOT IN ('converted','lost') THEN 1 ELSE 0 END) AS active FROM crm_leads").first(),
        env.DB.prepare("SELECT COUNT(*) AS open FROM crm_tasks WHERE status IN ('open','in_progress')").first(),
        env.DB.prepare("SELECT COUNT(*) AS total FROM crm_university_partners WHERE status='active'").first(),
        env.DB.prepare("SELECT currency, SUM(CASE WHEN entry_type IN ('student_fee','university_commission') AND status='paid' THEN amount_minor ELSE 0 END) AS paid_income, SUM(CASE WHEN entry_type='operating_cost' AND status='paid' THEN amount_minor ELSE 0 END) AS paid_costs, SUM(CASE WHEN status IN ('forecast','due','overdue') AND entry_type IN ('student_fee','university_commission') THEN amount_minor ELSE 0 END) AS pipeline_income FROM crm_finance_entries GROUP BY currency").all(),
        env.DB.prepare("SELECT stage, COUNT(*) AS count FROM crm_leads GROUP BY stage").all()
      ]);
      return json({leads:leads||{total:0,active:0},tasks:tasks||{open:0},partners:partners||{total:0},finance:can("owner","admin","finance")?(finance.results||[]):[],stages:stages.results||[]});
    }
    if (url.pathname === "/api/admin/crm/leads" && request.method === "GET") {
      if(!can("owner","admin","counsellor","operations","marketing"))return json({error:"You do not have permission to view leads."},403);
      const rows = await env.DB.prepare("SELECT l.*, t.name AS assignee_name FROM crm_leads l LEFT JOIN crm_team_members t ON t.id=l.assigned_to ORDER BY l.updated_at DESC LIMIT 500").all();
      return json({leads:rows.results||[]});
    }
    if (url.pathname === "/api/admin/crm/enquiries" && request.method === "GET") {
      if(!can("owner","admin","counsellor","operations","marketing"))return json({error:"You do not have permission to view website enquiries."},403);
      const rows=await env.DB.prepare("SELECT id,name,email,interest,country,message,status,created_at,updated_at FROM enquiries ORDER BY created_at DESC LIMIT 500").all();
      return json({enquiries:rows.results||[]});
    }
    const crmEnquiryStatusPrefix="/api/admin/crm/enquiries/";
    const crmEnquiryId=url.pathname.startsWith(crmEnquiryStatusPrefix)?url.pathname.slice(crmEnquiryStatusPrefix.length):"";
    if(request.method==="PATCH"&&/^[a-f0-9-]+$/i.test(crmEnquiryId)){
      if(!can("owner","admin","counsellor","operations"))return json({error:"You do not have permission to update website enquiries."},403);
      let d;try{d=await request.json()}catch{return json({error:"Invalid request."},400)}
      if(!["new","replied","follow-up","closed"].includes(d.status))return json({error:"Invalid enquiry status."},400);
      const result=await env.DB.prepare("UPDATE enquiries SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(d.status,crmEnquiryId).run();
      if(!result.meta?.changes)return json({error:"Enquiry not found."},404);
      return json({ok:true});
    }
    if (url.pathname === "/api/admin/crm/leads" && request.method === "POST") {
      if(!can("owner","admin","counsellor","operations"))return json({error:"You do not have permission to create leads."},403);
      let d; try { d=await request.json(); } catch { return json({error:"Invalid request"},400); }
      const name=String(d.name||"").trim().slice(0,120), email=String(d.email||"").trim().toLowerCase().slice(0,254);
      if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({error:"A valid name and email are required."},400);
      const id=crypto.randomUUID(), stage=["new","contacted","qualified","consultation","application","offer","converted","lost"].includes(d.stage)?d.stage:"new";
      const value=Math.max(0,Math.min(100000000000,Math.round(Number(d.estimated_value_minor)||0)));
      await env.DB.prepare("INSERT INTO crm_leads(id,name,email,phone,source,service,target_country,stage,estimated_value_minor,currency,next_follow_up,notes) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(id,name,email,String(d.phone||"").slice(0,40),String(d.source||"manual").slice(0,60),String(d.service||"").slice(0,120),String(d.target_country||"").slice(0,100),stage,value,String(d.currency||"GBP").slice(0,3).toUpperCase(),String(d.next_follow_up||"").slice(0,30),String(d.notes||"").slice(0,3000)).run();
      await env.DB.prepare("INSERT INTO crm_activities(id,lead_id,type,body) VALUES(?,?,'system','Lead created')").bind(crypto.randomUUID(),id).run();
      return json({ok:true,id},201);
    }
    const crmLeadMatch=url.pathname.match(/^\/api\/admin\/crm\/leads\/([a-f0-9-]+)$/i);
    if(crmLeadMatch&&request.method==="PATCH"){
      if(!can("owner","admin","counsellor","operations"))return json({error:"You do not have permission to update leads."},403);
      let d;try{d=await request.json()}catch{return json({error:"Invalid request"},400)}
      const allowed={stage:["new","contacted","qualified","consultation","application","offer","converted","lost"]};
      if(d.stage!==undefined&&!allowed.stage.includes(d.stage))return json({error:"Invalid lead stage."},400);
      const existing=await env.DB.prepare("SELECT id,stage FROM crm_leads WHERE id=?").bind(crmLeadMatch[1]).first();
      if(!existing)return json({error:"Lead not found."},404);
      const stage=d.stage??existing.stage;
      const sets=[],values=[];
      if(d.stage!==undefined){sets.push("stage=?");values.push(stage)}
      if(d.assigned_to!==undefined){sets.push("assigned_to=?");values.push(String(d.assigned_to||"")||null)}
      if(d.next_follow_up!==undefined){sets.push("next_follow_up=?");values.push(String(d.next_follow_up||"").slice(0,30))}
      if(d.notes!==undefined){sets.push("notes=?");values.push(String(d.notes||"").slice(0,3000))}
      if(!sets.length)return json({error:"No lead changes supplied."},400);
      sets.push("updated_at=CURRENT_TIMESTAMP");
      await env.DB.prepare("UPDATE crm_leads SET "+sets.join(", ")+" WHERE id=?").bind(...values,crmLeadMatch[1]).run();
      if(stage!==existing.stage)await env.DB.prepare("INSERT INTO crm_activities(id,lead_id,type,body) VALUES(?,?,'stage_change',?)").bind(crypto.randomUUID(),crmLeadMatch[1],"Stage changed to "+stage).run();
      return json({ok:true});
    }
    if(url.pathname==="/api/admin/crm/tasks"&&request.method==="GET"){
      if(!can("owner","admin","counsellor","operations"))return json({error:"You do not have permission to view tasks."},403);
      const rows=await env.DB.prepare("SELECT * FROM crm_tasks ORDER BY CASE status WHEN 'open' THEN 0 WHEN 'in_progress' THEN 1 ELSE 2 END, due_at LIMIT 500").all();
      return json({tasks:rows.results||[]});
    }
    if(url.pathname==="/api/admin/crm/tasks"&&request.method==="POST"){
      if(!can("owner","admin","counsellor","operations"))return json({error:"You do not have permission to create tasks."},403);
      let d;try{d=await request.json()}catch{return json({error:"Invalid request"},400)}
      const title=String(d.title||"").trim().slice(0,180);if(!title)return json({error:"Task title is required."},400);
      const priority=["low","normal","high","urgent"].includes(d.priority)?d.priority:"normal",id=crypto.randomUUID();
      await env.DB.prepare("INSERT INTO crm_tasks(id,title,description,lead_id,due_at,priority) VALUES(?,?,?,?,?,?)").bind(id,title,String(d.description||"").slice(0,2000),String(d.lead_id||"")||null,String(d.due_at||"").slice(0,30),priority).run();
      return json({ok:true,id},201);
    }
    const crmTaskMatch=url.pathname.match(/^\/api\/admin\/crm\/tasks\/([a-f0-9-]+)$/i);
    if(crmTaskMatch&&request.method==="PATCH"){
      if(!can("owner","admin","counsellor","operations"))return json({error:"You do not have permission to update tasks."},403);
      let d;try{d=await request.json()}catch{return json({error:"Invalid request"},400)}
      if(!["open","in_progress","done","cancelled"].includes(d.status))return json({error:"Invalid task status."},400);
      await env.DB.prepare("UPDATE crm_tasks SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(d.status,crmTaskMatch[1]).run();
      return json({ok:true});
    }
    if(url.pathname==="/api/admin/crm/partners"&&request.method==="GET"){
      if(!can("owner","admin","operations","finance"))return json({error:"You do not have permission to view partners."},403);
      const rows=await env.DB.prepare("SELECT * FROM crm_university_partners ORDER BY name").all();return json({partners:rows.results||[]});
    }
    if(url.pathname==="/api/admin/crm/partners"&&request.method==="POST"){
      if(!can("owner","admin","operations"))return json({error:"You do not have permission to manage partners."},403);
      let d;try{d=await request.json()}catch{return json({error:"Invalid request"},400)}
      const name=String(d.name||"").trim().slice(0,180);if(!name)return json({error:"University name is required."},400);
      const rate=Math.max(0,Math.min(10000,Math.round(Number(d.commission_rate_basis_points)||0))),id=crypto.randomUUID();
      await env.DB.prepare("INSERT INTO crm_university_partners(id,name,country,website,contact_name,contact_email,commission_rate_basis_points,status,notes) VALUES(?,?,?,?,?,?,?,?,?)")
        .bind(id,name,String(d.country||"").slice(0,100),String(d.website||"").slice(0,250),String(d.contact_name||"").slice(0,120),String(d.contact_email||"").slice(0,254),rate,["prospect","active","paused","inactive"].includes(d.status)?d.status:"prospect",String(d.notes||"").slice(0,2000)).run();
      return json({ok:true,id},201);
    }
    if(url.pathname==="/api/admin/crm/finance"&&request.method==="GET"){
      if(!can("owner","admin","finance"))return json({error:"You do not have permission to view finance."},403);
      const rows=await env.DB.prepare("SELECT f.*,l.name AS lead_name,p.name AS partner_name FROM crm_finance_entries f LEFT JOIN crm_leads l ON l.id=f.lead_id LEFT JOIN crm_university_partners p ON p.id=f.partner_id ORDER BY f.created_at DESC LIMIT 500").all();
      return json({entries:rows.results||[]});
    }
    if(url.pathname==="/api/admin/crm/finance"&&request.method==="POST"){
      if(!can("owner","admin","finance"))return json({error:"You do not have permission to manage finance."},403);
      let d;try{d=await request.json()}catch{return json({error:"Invalid request"},400)}
      if(!["student_fee","university_commission","refund","operating_cost"].includes(d.entry_type))return json({error:"Invalid finance category."},400);
      const amount=Math.round(Number(d.amount_minor));if(!Number.isSafeInteger(amount)||amount<=0)return json({error:"Enter an amount greater than zero."},400);
      const id=crypto.randomUUID();
      await env.DB.prepare("INSERT INTO crm_finance_entries(id,lead_id,partner_id,entry_type,description,amount_minor,currency,status,due_date) VALUES(?,?,?,?,?,?,?,?,?)")
        .bind(id,String(d.lead_id||"")||null,String(d.partner_id||"")||null,d.entry_type,String(d.description||"").trim().slice(0,240),amount,String(d.currency||"GBP").slice(0,3).toUpperCase(),["forecast","due","paid","overdue","void"].includes(d.status)?d.status:"forecast",String(d.due_date||"").slice(0,10)).run();
      return json({ok:true,id},201);
    }
    if (url.pathname === "/api/admin/enquiries" && request.method === "GET") {
      const rows = await env.DB.prepare("SELECT id,name,email,interest,country,message,status,created_at FROM enquiries ORDER BY created_at DESC LIMIT 200").all();
      return json({enquiries:rows.results||[]});
    }
    const replyMatch = url.pathname.match(/^\/api\/admin\/enquiries\/([a-f0-9-]+)\/reply$/i);
    if (replyMatch && request.method === "POST") {
      let d; try { d = await request.json(); } catch { return json({error:"Invalid request"},400); }
      const body = String(d.message||"").trim().slice(0,10000);
      if (!body) return json({error:"Write a reply first."},400);
      const item = await env.DB.prepare("SELECT id,name,email FROM enquiries WHERE id=?").bind(replyMatch[1]).first();
      if (!item) return json({error:"Enquiry not found"},404);
      const html = `<p>Hi ${esc(item.name)},</p><div>${esc(body).replace(/\n/g,"<br>")}</div><p>Regards,<br>Priyansh<br>Go Global</p>`;
      try { await sendMail(env,item.email,"Re: Your enquiry | Go Global",html,body); }
      catch { return json({error:"Email could not be sent. Check the email provider configuration."},502); }
      await env.DB.prepare("INSERT INTO enquiry_messages (id,enquiry_id,direction,body) VALUES (?,?, 'outbound', ?)").bind(crypto.randomUUID(),item.id,body).run();
      await env.DB.prepare("UPDATE enquiries SET status='replied',updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(item.id).run();
      return json({ok:true});
    }
    const statusMatch = url.pathname.match(/^\/api\/admin\/enquiries\/([a-f0-9-]+)\/status$/i);
    if (statusMatch && request.method === "PATCH") {
      let d; try { d = await request.json(); } catch { return json({error:"Invalid request"},400); }
      if (!["new","replied","follow-up","closed"].includes(d.status)) return json({error:"Invalid status"},400);
      await env.DB.prepare("UPDATE enquiries SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(d.status,statusMatch[1]).run();
      return json({ok:true});
    }
    const detailMatch = url.pathname.match(/^\/api\/admin\/enquiries\/([a-f0-9-]+)$/i);
    if (detailMatch && request.method === "GET") {
      const enquiry = await env.DB.prepare("SELECT * FROM enquiries WHERE id=?").bind(detailMatch[1]).first();
      if (!enquiry) return json({error:"Not found"},404);
      const messages = await env.DB.prepare("SELECT direction,body,created_at FROM enquiry_messages WHERE enquiry_id=? ORDER BY created_at ASC").bind(detailMatch[1]).all();
      return json({enquiry,messages:messages.results||[]});
    }
    return json({error:"Not found"},404);
  }

  if (url.pathname === "/api/crm/login" && request.method === "POST") {
    if(!env.DB||!env.SESSION_SECRET)return json({error:"CRM service is not configured."},503);
    let d;try{d=await request.json()}catch{return json({error:"Invalid request."},400)}
    const email=String(d.email||"").trim().toLowerCase(),password=String(d.password||"");
    const u=await env.DB.prepare("SELECT id,name,email,password_hash,password_salt,role,active FROM team_users WHERE email=?").bind(email).first();
    if(!u||!u.active||(await passwordHash(password,u.password_salt))!==u.password_hash)return json({error:"Email or password is incorrect."},401);
    const token=await makeCrmSession(env,u);
    return new Response(JSON.stringify({ok:true,user:{id:u.id,name:u.name,email:u.email,role:u.role}}),{headers:{"content-type":"application/json","cache-control":"no-store","set-cookie":"gg_crm="+token+"; HttpOnly; Secure; SameSite=Strict; Path=/api/crm; Max-Age=28800"}});
  }
  if(url.pathname==="/api/crm/logout"&&request.method==="POST")return new Response(JSON.stringify({ok:true}),{headers:{"content-type":"application/json","set-cookie":"gg_crm=; HttpOnly; Secure; SameSite=Strict; Path=/api/crm; Max-Age=0"}});
  if(url.pathname==="/api/crm/session"&&request.method==="GET"){
    if(await verifyAdmin(request,env))return json({authenticated:true,user:{name:"Owner",email:ADMIN_EMAIL,role:"owner"}});
    const u=env.DB?await verifyCrmSession(request,env):null;
    return json({authenticated:!!u,user:u?{id:u.id,name:u.name,email:u.email,role:u.role}:null});
  }
  if(url.pathname.startsWith("/api/crm/")){
    if(!env.DB)return json({error:"CRM database is not configured."},503);
    const owner=await verifyAdmin(request,env),user=owner?{id:null,name:"Owner",email:ADMIN_EMAIL,role:"owner"}:await verifyCrmSession(request,env);
    if(!user)return json({error:"Please log in to the team workspace."},401);
    const canManage=["owner","admin"].includes(user.role);
    if(url.pathname==="/api/crm/team"&&request.method==="GET"){
      if(!canManage)return json({error:"You do not have permission."},403);
      const rows=await env.DB.prepare("SELECT id,name,email,role,active,created_at FROM team_users ORDER BY created_at DESC").all();return json({team:rows.results||[]});
    }
    if(url.pathname==="/api/crm/team"&&request.method==="POST"){
      if(!canManage)return json({error:"You do not have permission."},403);
      let d;try{d=await request.json()}catch{return json({error:"Invalid request."},400)}
      const name=String(d.name||"").trim().slice(0,100),email=String(d.email||"").trim().toLowerCase(),password=String(d.password||""),role=String(d.role||"counsellor");
      if(name.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||password.length<12||password.length>128||!["admin","counsellor"].includes(role))return json({error:"Enter a valid name, email, role and password (12–128 characters)."},400);
      const exists=await env.DB.prepare("SELECT id FROM team_users WHERE email=?").bind(email).first();if(exists)return json({error:"A team account with this email already exists."},409);
      const id=crypto.randomUUID(),salt=randomToken(),hash=await passwordHash(password,salt);
      await env.DB.prepare("INSERT INTO team_users(id,name,email,password_hash,password_salt,role) VALUES(?,?,?,?,?,?)").bind(id,name,email,hash,salt,role).run();
      return json({ok:true,user:{id,name,email,role}},201);
    }
    if(url.pathname==="/api/crm/dashboard"&&request.method==="GET"){
      const [leads,tasks,followups,stages]=await Promise.all([
        env.DB.prepare("SELECT COUNT(*) n FROM enquiries").first(),
        env.DB.prepare("SELECT COUNT(*) n FROM crm_tasks WHERE status IN ('open','in_progress')").first(),
        env.DB.prepare("SELECT COUNT(*) n FROM enquiries WHERE next_follow_up_at<>'' AND datetime(next_follow_up_at)<=datetime('now','+1 day') AND crm_stage NOT IN ('won','lost')").first(),
        env.DB.prepare("SELECT crm_stage stage,COUNT(*) count FROM enquiries GROUP BY crm_stage ORDER BY count DESC").all()
      ]);
      return json({metrics:{leads:leads?.n||0,openTasks:tasks?.n||0,followUpsDue:followups?.n||0},stages:stages.results||[]});
    }
    if(url.pathname==="/api/crm/leads"&&request.method==="GET"){
      const rows=await env.DB.prepare("SELECT e.id,e.name,e.email,e.interest,e.country,e.message,e.status,e.crm_stage,e.priority,e.next_follow_up_at,e.source,e.assigned_to,e.created_at,e.updated_at,t.name assigned_name FROM enquiries e LEFT JOIN team_users t ON t.id=e.assigned_to ORDER BY e.updated_at DESC LIMIT 500").all();
      const visible=canManage?rows.results||[]:(rows.results||[]).filter(x=>x.assigned_to===user.id);
      return json({leads:visible});
    }
    const leadAssign=url.pathname.match(/^\/api\/crm\/leads\/([a-f0-9-]+)\/assign$/i);
    if(leadAssign&&request.method==="PATCH"){
      if(!canManage)return json({error:"Only an admin can assign leads."},403);
      let d;try{d=await request.json()}catch{return json({error:"Invalid request."},400)}
      const assigned=d.assigned_to?String(d.assigned_to):null;
      if(assigned&&!await env.DB.prepare("SELECT id FROM team_users WHERE id=? AND active=1").bind(assigned).first())return json({error:"Team member not found."},404);
      await env.DB.prepare("UPDATE enquiries SET assigned_to=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(assigned,leadAssign[1]).run();
      await env.DB.prepare("INSERT INTO crm_activity(id,actor_id,lead_id,action,details) VALUES(?,?,?,'lead_assigned',?)").bind(crypto.randomUUID(),user.id,leadAssign[1],assigned||"Unassigned").run();return json({ok:true});
    }
    const leadStage=url.pathname.match(/^\/api\/crm\/leads\/([a-f0-9-]+)\/stage$/i);
    if(leadStage&&request.method==="PATCH"){
      let d;try{d=await request.json()}catch{return json({error:"Invalid request."},400)}
      const stage=String(d.stage||"");if(!["new","contacted","counselling","shortlisting","application","offer","visa","won","lost"].includes(stage))return json({error:"Invalid pipeline stage."},400);
      const lead=await env.DB.prepare("SELECT assigned_to FROM enquiries WHERE id=?").bind(leadStage[1]).first();if(!lead)return json({error:"Lead not found."},404);
      if(!canManage&&lead.assigned_to!==user.id)return json({error:"You do not have access to this lead."},403);
      await env.DB.prepare("UPDATE enquiries SET crm_stage=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(stage,leadStage[1]).run();
      await env.DB.prepare("INSERT INTO crm_activity(id,actor_id,lead_id,action,details) VALUES(?,?,?,'stage_changed',?)").bind(crypto.randomUUID(),user.id,leadStage[1],stage).run();return json({ok:true});
    }
    const leadNotes=url.pathname.match(/^\/api\/crm\/leads\/([a-f0-9-]+)\/notes$/i);
    if(leadNotes&&request.method==="GET"){
      const lead=await env.DB.prepare("SELECT assigned_to FROM enquiries WHERE id=?").bind(leadNotes[1]).first();if(!lead||(!canManage&&lead.assigned_to!==user.id))return json({error:"Lead not found."},404);
      const rows=await env.DB.prepare("SELECT n.id,n.body,n.created_at,t.name author FROM crm_notes n LEFT JOIN team_users t ON t.id=n.author_id WHERE n.lead_id=? ORDER BY n.created_at DESC").bind(leadNotes[1]).all();return json({notes:rows.results||[]});
    }
    if(leadNotes&&request.method==="POST"){
      let d;try{d=await request.json()}catch{return json({error:"Invalid request."},400)}
      const body=String(d.body||"").trim().slice(0,5000);if(!body)return json({error:"Write a note first."},400);
      const lead=await env.DB.prepare("SELECT assigned_to FROM enquiries WHERE id=?").bind(leadNotes[1]).first();if(!lead||(!canManage&&lead.assigned_to!==user.id))return json({error:"Lead not found."},404);
      await env.DB.prepare("INSERT INTO crm_notes(id,lead_id,author_id,body) VALUES(?,?,?,?)").bind(crypto.randomUUID(),leadNotes[1],user.id,body).run();
      await env.DB.prepare("INSERT INTO crm_activity(id,actor_id,lead_id,action,details) VALUES(?,?,?,'note_added','Note added')").bind(crypto.randomUUID(),user.id,leadNotes[1]).run();return json({ok:true},201);
    }
    if(url.pathname==="/api/crm/tasks"&&request.method==="GET"){
      const q=canManage?"SELECT a.*,u.name assigned_name FROM crm_tasks a LEFT JOIN team_users u ON u.id=a.assigned_to ORDER BY CASE a.status WHEN 'completed' THEN 1 ELSE 0 END,a.due_at ASC LIMIT 300":"SELECT a.*,u.name assigned_name FROM crm_tasks a LEFT JOIN team_users u ON u.id=a.assigned_to WHERE a.assigned_to=? ORDER BY CASE a.status WHEN 'completed' THEN 1 ELSE 0 END,a.due_at ASC LIMIT 300";
      const rows=canManage?await env.DB.prepare(q).all():await env.DB.prepare(q).bind(user.id).all();return json({tasks:rows.results||[]});
    }
    if(url.pathname==="/api/crm/tasks"&&request.method==="POST"){
      let d;try{d=await request.json()}catch{return json({error:"Invalid request."},400)}
      const title=String(d.title||"").trim().slice(0,180),description=String(d.description||"").trim().slice(0,3000),due=String(d.due_at||"").slice(0,30),assignee=canManage&&d.assigned_to?String(d.assigned_to):user.id,priority=["low","normal","high","urgent"].includes(d.priority)?d.priority:"normal";
      if(!title)return json({error:"Task title is required."},400);
      if(assignee&&!await env.DB.prepare("SELECT id FROM team_users WHERE id=? AND active=1").bind(assignee).first())return json({error:"Assignee not found."},404);
      const id=crypto.randomUUID();await env.DB.prepare("INSERT INTO crm_tasks(id,title,description,lead_id,assigned_to,created_by,due_at,priority) VALUES(?,?,?,?,?,?,?,?)").bind(id,title,description,d.lead_id||null,assignee,user.id,due,priority).run();return json({ok:true,id},201);
    }
    const taskUpdate=url.pathname.match(/^\/api\/crm\/tasks\/([a-f0-9-]+)$/i);
    if(taskUpdate&&request.method==="PATCH"){
      let d;try{d=await request.json()}catch{return json({error:"Invalid request."},400)}
      const task=await env.DB.prepare("SELECT assigned_to FROM crm_tasks WHERE id=?").bind(taskUpdate[1]).first();if(!task||(!canManage&&task.assigned_to!==user.id))return json({error:"Task not found."},404);
      const status=String(d.status||"");if(!["open","in_progress","completed","cancelled"].includes(status))return json({error:"Invalid task status."},400);
      await env.DB.prepare("UPDATE crm_tasks SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(status,taskUpdate[1]).run();return json({ok:true});
    }
    return json({error:"Not found."},404);
  }

  return null;
}
const SIDE_MENU_STYLE = `<style id="gg-side-menu-style">
.gg-menu-trigger{display:inline-grid!important;place-items:center;width:44px;height:44px;flex:0 0 44px;border:1px solid #dce3ee!important;border-radius:13px;background:linear-gradient(180deg,#fff 0%,#f7f9fc 100%)!important;color:#172b4d!important;box-shadow:0 5px 16px rgba(20,43,77,.09);text-decoration:none!important;transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease;line-height:1}.gg-menu-trigger:hover{transform:translateY(-1px);border-color:#c5a66a!important;box-shadow:0 8px 20px rgba(20,43,77,.14)}.gg-menu-dots{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;width:8px;height:20px}.gg-menu-dots i{display:block;width:4px;height:4px;border-radius:50%;background:#19345d}
header .nav-actions>a.gg-menu-trigger{display:inline-grid!important;visibility:visible!important;opacity:1!important}
.gg-menu-overlay{position:fixed;inset:0;background:rgba(9,18,33,.48);z-index:90;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .25s}
.gg-side-drawer{position:fixed;z-index:91;right:0;top:0;height:100vh;height:100dvh;width:min(390px,88vw);background:#fbfaf6;box-shadow:-24px 0 70px rgba(9,18,33,.2);transform:translateX(105%);transition:transform .28s ease;padding:26px;display:flex;flex-direction:column;overflow:auto;visibility:hidden}
.gg-side-drawer:target{transform:translateX(0);visibility:visible}
.gg-side-drawer:target+.gg-menu-overlay{opacity:1;visibility:visible;pointer-events:auto}
.gg-drawer-top{display:flex;justify-content:space-between;align-items:center;padding-bottom:22px;border-bottom:1px solid #e9e5db}
.gg-drawer-brand{font:800 15px Manrope,sans-serif;letter-spacing:.035em;color:#101d35}
.gg-drawer-brand small{display:block;font:700 9px "DM Sans",sans-serif;letter-spacing:.2em;color:#9b7945;margin-top:5px}
.gg-drawer-close{border:1px solid #e9e5db;background:white;border-radius:10px;width:38px;height:38px;font-size:21px;cursor:pointer;color:#172338;display:grid;place-items:center}
.gg-drawer-label{font-size:9px;font-weight:800;letter-spacing:.2em;color:#9b7945;margin:26px 0 10px}
.gg-drawer-links{display:grid;gap:7px}
.gg-drawer-links a{display:flex;align-items:center;justify-content:space-between;padding:14px 13px;border:1px solid transparent;border-radius:12px;color:#26364c;font-size:13px;font-weight:700;transition:.18s}
.gg-drawer-links a:hover{background:#f1ede3;border-color:#e6dcc8;color:#8b6c3e}
.gg-drawer-links a span{color:#a28a62;font-size:16px}
.gg-drawer-note{margin-top:auto;padding:18px;background:#101d35;border-radius:15px;color:#fff}
.gg-drawer-note strong{font:700 15px Manrope;display:block;margin-bottom:6px}
.gg-drawer-note p{font-size:11px;color:#c2ccda;line-height:1.7}
@media(min-width:761px){header .nav-actions{display:flex!important;align-items:center!important}}
</style>`;
const SIDE_MENU_HTML = `<aside class="gg-side-drawer" id="ggSideDrawer" aria-label="Company menu">
<div class="gg-drawer-top"><div class="gg-drawer-brand">Go Global<small>COMPANY & TEAM</small></div><a class="gg-drawer-close" href="#" aria-label="Close menu">×</a></div>
<div class="gg-drawer-label">EXPLORE</div><nav class="gg-drawer-links">
<a href="#home">Overview <span>↗</span></a>
<a href="#team">Our Team <span>↗</span></a>
<a href="#testimonials">Testimonials <span>↗</span></a>
<a href="#careers">Careers <span>↗</span></a>
</nav>
<div class="gg-drawer-label">WORKSPACE ACCESS</div><nav class="gg-drawer-links">
<a href="/student.html">Student Login <span>↗</span></a>
<a href="/crm/">Team & Admin Login <span>↗</span></a>
</nav>
<div class="gg-drawer-note"><strong>Build your next chapter.</strong><p>Explore the company, meet the people behind the work, or sign in to your private workspace.</p></div>
</aside><a class="gg-menu-overlay" href="#" aria-label="Close company menu"></a>`;
const PUBLIC_MENU_SECTIONS = `<section class="section" id="team"><div class="container"><div class="section-head"><span class="eyebrow">The people behind GO GLOBAL</span><h2>Our Team</h2><p>Meet the people who help turn ambitious plans into clear next steps. Team profiles will be published here as the team grows.</p></div><div class="cards"><article class="card"><span class="card-tag">Founder</span><h3>Leadership & direction</h3><p>Learn more about the founder and the vision behind GO GLOBAL.</p><a class="text-link" href="#founder">Meet the founder →</a></article><article class="card"><span class="card-tag">Growing team</span><h3>People who make it happen</h3><p>Team introductions and areas of responsibility will appear here.</p></article><article class="card"><span class="card-tag">Work with us</span><h3>Build something meaningful</h3><p>Explore opportunities to contribute to a growing global education business.</p><a class="text-link" href="#careers">View careers →</a></article></div></div></section>
<section class="section resources" id="testimonials"><div class="container"><div class="section-head"><span class="eyebrow">Stories & experiences</span><h2>Testimonials</h2><p>Real experiences matter. Verified student feedback and success stories will be shared here with permission.</p></div><div class="card"><span class="card-tag">Student stories</span><h3>Every journey deserves to be heard.</h3><p>Student testimonials will be added as clients complete their journeys with GO GLOBAL.</p></div></div></section>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "goglobalwithpriyansh.com") return Response.redirect("https://www.goglobalwithpriyansh.com" + url.pathname + url.search, 301);
    if ((url.pathname === "/admin" || url.pathname === "/admin/" || url.pathname === "/admin/index.html") && request.method === "GET") return Response.redirect(new URL("/crm/",request.url),302);
    if ((url.pathname === "/crm" || url.pathname === "/crm/" || url.pathname === "/crm/index.html") && request.method === "GET") return new Response(CRM_HTML,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-cache"}});
    if ((url.pathname === "/" || url.pathname === "/index.html") && request.method === "GET") { const response=await env.ASSETS.fetch(request); if ((response.headers.get("content-type")||"").includes("text/html")) return new HTMLRewriter().on("head",{element(element){element.append(HOME_NAV_FIX+SIDE_MENU_STYLE,{html:true});}}).on("footer",{element(element){element.before(PUBLIC_MENU_SECTIONS,{html:true});}}).on("footer .footer-brand",{element(element){element.setInnerContent('<span class="brand-mark">G</span><span>Go Global</span>',{html:true});element.setAttribute("aria-label","Go Global home");}}).on("body",{element(element){element.append(SIDE_MENU_HTML,{html:true});}}).on("header .nav > .brand",{element(element){element.setInnerContent('<span class="brand-mark">G</span><span>Go Global</span>',{html:true});element.setAttribute("aria-label","Go Global home");}}).on("nav#navlinks",{element(element){element.setInnerContent('<a href=\"#about\">About</a><a href=\"#study\">Study Abroad</a><a href=\"#countries\">Countries</a><a href=\"#academy\">Academy</a><a href=\"#resources\">Resources</a><a href=\"#nhs-roadmap\">NHS Roadmap</a><a href=\"#founder\">Meet the Founder</a><a href=\"#contact\">Contact</a><a href=\"#appointments\">Booking</a><a href=\"/student.html\">Student Login</a>',{html:true});}}).on(".globe-scene",{element(element){element.setInnerContent('<div class="gg-earth-orbit" aria-hidden="true"></div><div class="gg-real-earth"><img src="https://images-assets.nasa.gov/image/PIA18033/PIA18033~medium.jpg" alt="Photograph of Earth from space, showing blue oceans, continents and clouds" loading="eager" fetchpriority="high"></div><div class="gg-walker" aria-hidden="true"><svg viewBox="0 0 120 180"><g class="gg-body"><circle cx="58" cy="24" r="11" fill="#c98f69"/><path d="M47 22q2-17 17-12 8 3 7 14l-6-7-16 5z" fill="#25344b"/><path d="M47 42l23-2 9 51-34 0z" fill="#f3eee5" stroke="#d7dce2" stroke-width="2"/><path d="M55 41l9 0 8 48-17 0z" fill="#243b5b"/><path d="M58 47l6 0-1 23-5 0z" fill="#c99a56"/></g><path class="gg-arm-front" d="M68 48l15 21-5 7-18-18" fill="none" stroke="#c98f69" stroke-width="8" stroke-linecap="round"/><path class="gg-arm-back" d="M49 49L37 70l5 7 17-18" fill="none" stroke="#c98f69" stroke-width="8" stroke-linecap="round"/><g class="gg-leg-back"><path d="M53 88l-4 34 5 27" fill="none" stroke="#243b5b" stroke-width="11" stroke-linecap="round"/><path d="M54 148l-2 9 18 3" fill="none" stroke="#e9edf2" stroke-width="8" stroke-linecap="round"/></g><g class="gg-leg-front"><path d="M66 88l5 34-7 26" fill="none" stroke="#243b5b" stroke-width="11" stroke-linecap="round"/><path d="M64 147l-5 9 18 2" fill="none" stroke="#e9edf2" stroke-width="8" stroke-linecap="round"/></g></svg></div><div class="globe-caption">A world of possibilities</div>',{html:true});element.setAttribute("role","img");element.setAttribute("aria-label","A real photograph of planet Earth from NASA");}}).on(".nav-actions",{element(element){element.setInnerContent('<button id="menuBtn" type="button" aria-hidden="true" tabindex="-1" style="display:none!important"></button><a class="menu-btn gg-menu-trigger" href="#ggSideDrawer" aria-label="Open company menu"><span class="gg-menu-dots" aria-hidden="true"><i></i><i></i><i></i></span></a>',{html:true});}}).transform(response); return response; }
    if (url.pathname.startsWith("/api/")) {
      try { const response = await api(request,env); if (response) return response; }
      catch (error) {
        const detail = String(error?.message || error || "Unknown API error").slice(0,300);
        console.error("GO GLOBAL API request failed", {path:url.pathname, method:request.method, detail});
        let founderRequest = false;
        try { founderRequest = await verifyAdmin(request,env); } catch {}
        return json({error:founderRequest ? "CRM backend error: " + detail : "Something went wrong. Please try again."},500);
      }
    }
    return env.ASSETS.fetch(request);
  }
};