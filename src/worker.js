const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function sendMail(env, to, subject, html, textBody) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) throw new Error("Email service is not configured");
  const res = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: env.EMAIL_FROM, to: [to], subject, html, text: textBody }) });
  if (!res.ok) throw new Error("Email provider rejected the message");
  return res.json();
}
const ADMIN_EMAIL = "priyanshagrawa003@gmail.com";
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
async function passwordHash(password,salt){const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(password),"PBKDF2",false,["deriveBits"]);const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:fromB64url(salt),iterations:210000,hash:"SHA-256"},key,256);return b64urlBytes(new Uint8Array(bits))}
async function studentSession(env,id){const payload=b64urlBytes(new TextEncoder().encode(JSON.stringify({sid:id,exp:Math.floor(Date.now()/1000)+60*60*24*14})));return payload+"."+b64urlBytes(await hmac(payload,env.SESSION_SECRET))}
async function verifyStudent(request,env){if(!env.SESSION_SECRET)return null;const m=(request.headers.get("Cookie")||"").match(/(?:^|;\\s*)gg_student=([^;]+)/);if(!m)return null;try{const [p,s]=m[1].split("."),a=await hmac(p,env.SESSION_SECRET),b=fromB64url(s);if(a.length!==b.length)return null;let d=0;for(let i=0;i<a.length;i++)d|=a[i]^b[i];if(d)return null;const v=JSON.parse(new TextDecoder().decode(fromB64url(p)));return v.exp>Date.now()/1000?v.sid:null}catch{return null}}
async function studentApi(request,env,url){
 if(!url.pathname.startsWith("/api/student/"))return null;
 if(!env.DB)return json({error:"Student service is not configured."},503);
 const route=url.pathname.slice("/api/student/".length);
 let d={};if(request.method==="POST"){try{d=await request.json()}catch{return json({error:"Invalid request."},400)}}
 if(route==="register"&&request.method==="POST"){
  const name=String(d.name||"").trim().slice(0,100),email=String(d.email||"").trim().toLowerCase(),password=String(d.password||""),country=String(d.country||"").trim().slice(0,100);
  if(name.length<2||!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)||email.length>254||password.length<10||password.length>128)return json({error:"Enter a valid name and email. Password must be 10–128 characters."},400);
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
  if(!sid)return json({error:"Please log in."},401);const university=String(d.university||"").trim().slice(0,180),course=String(d.course||"").trim().slice(0,180),destination=String(d.destination||"").trim().slice(0,100),deadline=String(d.deadline||"").slice(0,10);if(!university)return json({error:"University is required."},400);if(deadline&&!/^\\d{4}-\\d{2}-\\d{2}$/.test(deadline))return json({error:"Invalid deadline."},400);await env.DB.prepare("INSERT INTO student_applications(id,student_id,university,course,destination,deadline) VALUES(?,?,?,?,?,?)").bind(crypto.randomUUID(),sid,university,course,destination,deadline).run();const apps=await env.DB.prepare("SELECT id,university,course,destination,status,deadline,notes,created_at FROM student_applications WHERE student_id=? ORDER BY updated_at DESC").bind(sid).all();return json({ok:true,applications:apps.results||[]},201);
 }
 return json({error:"Not found."},404);
}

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
    return new Response(JSON.stringify({ok:true}),{status:200,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","set-cookie":`gg_admin=${token}; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=28800`}});
  }
  if (url.pathname === "/api/admin/logout" && request.method === "POST") {
    return new Response(JSON.stringify({ok:true}),{status:200,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","set-cookie":"gg_admin=; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=0"}});
  }
  if (url.pathname === "/api/admin/session" && request.method === "GET") {
    return json({authenticated: await verifyAdmin(request,env), configured: !!(env.ADMIN_PASSWORD&&env.SESSION_SECRET)});
  }
  if (url.pathname.startsWith("/api/admin/")) {
    if (!(await verifyAdmin(request, env))) return json({error:"Admin login required."},401);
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