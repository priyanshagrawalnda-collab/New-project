const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function sendMail(env, to, subject, html, textBody) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) throw new Error("Email service is not configured");
  const res = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: env.EMAIL_FROM, to: [to], subject, html, text: textBody }) });
  if (!res.ok) throw new Error("Email provider rejected the message");
  return res.json();
}
function b64urlBytes(bytes) { let s=""; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_"); }
function fromB64url(s) { const v=s.replace(/-/g,"+").replace(/_/g,"/"); return Uint8Array.from(atob(v+"=".repeat((4-v.length%4)%4)),c=>c.charCodeAt(0)); }
async function hmac(value, secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), {name:"HMAC",hash:"SHA-256"}, false, ["sign","verify"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value)));
}
async function makeSession(email, env) {
  const payload = b64urlBytes(new TextEncoder().encode(JSON.stringify({email,exp:Math.floor(Date.now()/1000)+8*60*60})));
  const sig = b64urlBytes(await hmac(payload, env.SESSION_SECRET));
  return payload+"."+sig;
}
async function verifyAdmin(request, env) {
  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD || !env.SESSION_SECRET) return false;
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/(?:^|;\s*)gg_admin=([^;]+)/);
  if (!match) return false;
  try {
    const [payload, signature] = match[1].split(".");
    if (!payload || !signature) return false;
    const expected = await hmac(payload, env.SESSION_SECRET);
    const supplied = fromB64url(signature);
    if (expected.length !== supplied.length) return false;
    let diff=0; for(let i=0;i<expected.length;i++) diff |= expected[i]^supplied[i];
    if(diff) return false;
    const claims = JSON.parse(new TextDecoder().decode(fromB64url(payload)));
    return claims.email?.toLowerCase()===env.ADMIN_EMAIL.toLowerCase() && claims.exp>Date.now()/1000;
  } catch { return false; }
}

const ADMIN_EMAIL = "priyanshagrawa003@gmail.com";
const GOOGLE_CLIENT_ID = ""; // Set this to the public Web OAuth Client ID.
async function googleAdminEmail(request, env) {
  if (!GOOGLE_CLIENT_ID) return null;
  const auth = request.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) return null;
  const token = auth.slice(7);
  if (!token || token.length > 5000) return null;
  try {
    const response = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(token));
    if (!response.ok) return null;
    const claims = await response.json();
    if (claims.aud !== GOOGLE_CLIENT_ID || String(claims.email_verified) !== "true") return null;
    if (String(claims.email || "").toLowerCase() !== ADMIN_EMAIL || Number(claims.exp) <= Date.now()/1000) return null;
    return ADMIN_EMAIL;
  } catch { return null; }
}

async function passwordMatches(input, expected) {
  const a=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(input)));
  const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(expected)));
  const x=new Uint8Array(a),y=new Uint8Array(b); let diff=0;
  for(let i=0;i<x.length;i++) diff|=x[i]^y[i];
  return diff===0;
}
async function api(request, env) {
  const url = new URL(request.url);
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
      await sendMail(env, email, "We received your enquiry | Go Global with Priyansh", `<p>Hi ${esc(name)},</p><p>Thank you for contacting Go Global with Priyansh. Your enquiry has been received. We will review it and get back to you.</p><p>Regards,<br>Go Global with Priyansh</p>`, "Thank you. Your enquiry has been received. We will review it and get back to you.");
    } catch (e) { return json({ok:true, notice:"Your enquiry was saved. Email notification is temporarily unavailable."},202); }
    return json({ok:true});
  }
  if (url.pathname === "/api/admin/config" && request.method === "GET") {
    return json({clientId: GOOGLE_CLIENT_ID || null});
  }
  if (url.pathname === "/api/admin/logout" && request.method === "POST") {
    return new Response(JSON.stringify({ok:true}),{status:200,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","set-cookie":"gg_admin=; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=0"}});
  }
  if (url.pathname === "/api/admin/session" && request.method === "GET") {
    const email = await googleAdminEmail(request, env);
    return json({authenticated: !!email, configured: !!GOOGLE_CLIENT_ID});
  }
  if (url.pathname.startsWith("/api/admin/")) {
    if (!(await googleAdminEmail(request, env))) return json({error:"Sign in with the authorised Google account."},401);
    if (!env.DB) return json({error:"Database is not configured"},503);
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
      const html = `<p>Hi ${esc(item.name)},</p><div>${esc(body).replace(/\n/g,"<br>")}</div><p>Regards,<br>Priyansh<br>Go Global with Priyansh</p>`;
      try { await sendMail(env,item.email,"Re: Your enquiry | Go Global with Priyansh",html,body); }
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
  return null;
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      try { const response = await api(request,env); if (response) return response; }
      catch { return json({error:"Something went wrong. Please try again."},500); }
    }
    return env.ASSETS.fetch(request);
  }
};