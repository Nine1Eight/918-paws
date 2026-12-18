const Ω=[5.744931320518298,-4.747906074501212,.3007359713555438,-10.24583626202258];
const Α=["Willow","Clover","Fern","Aster","Cedar"],Β=["blankets","bowls","leashes","beds","toys"],Γ="0".repeat(64),Δ=2000,Ε=100,Ζ=24*60*60*1000;
const χ=()=>crypto.randomUUID().replaceAll("-","");
const η=async(a)=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(a)))),b=>b.toString(16).padStart(2,"0")).join("");
const φ=(a)=>{let t=a.map(x=>x/1000);return Ω[0]+Ω[1]*t.reduce((s,x)=>s+x,0)/25+Ω[2]*Math.min(...t)/5+Ω[3]*(Math.max(...t)-Math.min(...t))/5};
const ρ=(n)=>{const a=new Uint32Array(1),l=2**32-(2**32%n);do{crypto.getRandomValues(a)}while(a[0]>=l);return a[0]%n};
const λ=()=>{const a=[0,1,2,3,4];for(let i=4;i>0;i--){let j=ρ(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const ζ=(n,s=400)=>Object.assign(new Error(n),{status:s});
const δ=(a)=>{try{let u=new URL(String(a).trim());if(u.protocol!=="https:"||u.username||u.password||u.href.length>500)throw 0;return u.href}catch{throw ζ("Enter a valid HTTPS link, at most 500 characters.")}};
const Ψ=(a)=>typeof a==="string"&&/^[a-f0-9]{32}$/.test(a);
const Θ=(a)=>typeof a==="string"&&(/^[a-f0-9]{32}$/.test(a)||a==="maple-demo");
const Κ=(r)=>{let c=r.headers.get("Cookie")||"",m=c.match(/(?:^|;\s*)paws918=([a-f0-9]{32})(?:;|$)/);return m?m[1]:null};
const Λ=(r,κ)=>{let h=new Headers({"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"});if(κ)h.append("Set-Cookie","paws918="+κ+"; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=604800");return h};
const Μ=(r,a,s=200,κ=null)=>new Response(JSON.stringify(a),{status:s,headers:Λ(r,κ)});
const Ν=(m)=>new Response(m,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","Content-Security-Policy":"default-src 'self'; img-src 'self' data: blob:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"}});
const Ξ=()=>({nonce:χ(),round:null,rows:[],head:Γ,last:null});
const Π=(s)=>{let care=0,ops=0,gifts=0,approved=0,held=0,wrong=0,cap=0,spend=[0,0,0,0,0];for(let a of s.rows){care+=a[7];ops+=a[8];if(a[2]==="gift")gifts+=a[5];if(a[2]==="sponsor"){spend[a[3]]+=a[7]+a[8];approved+=+(a[9]==="approved");held+=+(a[9]==="held");wrong+=+(a[9]==="wrong");cap+=+(a[9]==="cap")}}return {care,ops,gifts,approved,held,wrong,cap,spend,records:s.rows.length}};
const Ρ=(s,c)=>{let q=s.round,stage=q?(q.step<5?"card":"question"):"home";let t=Π(s);let o={campaign:{id:c.id,name:c.name,url:c.url,demo:c.id==="maple-demo"},nonce:s.nonce,stage,totals:t,head:s.head,last:s.last,fictional:true,limit:Δ};if(stage==="card"){o.card={index:q.step+1,sponsor:Α[q.step],supply:Β[q.map[q.step]]}}if(stage==="question"){o.question={sponsor:Α[q.ask],choices:Β.slice()}}return o};
const Σ=async(s,kind,j,times,gift,correct,care,ops,reason,id)=>{const a=[s.rows.length,id,kind,j,times,gift,correct,care,ops,reason,s.head];const h=await η(a);s.rows.push([...a,h]);s.head=h;s.last={kind,reason,care,ops,amount:gift,sponsor:j>=0?Α[j]:null};};
const Τ=async(s,a,now)=>{if(!Ψ(a.nonce)||a.nonce!==s.nonce)throw ζ("Expired or repeated action. Refresh and try again.",409);if(s.rows.length>=256&&["start","gift","answer"].includes(a.action))throw ζ("Demo ledger limit reached for this session.",409);let q=s.round;
if(a.action==="start"){if(q)throw ζ("Finish or leave the active round.",409);s.round={id:χ(),step:0,map:λ(),times:[],at:now,ask:-1};s.last=null}
else if(a.action==="next"){if(!q||q.step>=5)throw ζ("No sponsor card to advance.",409);q.times.push(Math.round(Math.min(60000,Math.max(0,now-q.at))));q.step++;q.at=now;if(q.step===5)q.ask=ρ(5)}
else if(a.action==="leave"){if(!q)throw ζ("No round to leave.",409);s.round=null;s.last={kind:"sponsor",reason:"abandoned",care:0,ops:0}}
else if(a.action==="answer"){if(!q||q.step!==5||!Number.isInteger(a.choice)||a.choice<0||a.choice>=5||q.times.length!==5)throw ζ("Choose one answer after viewing five cards.");let j=q.ask,correct=+(a.choice===q.map[j]),k=Π(s),reason=!correct?"wrong":φ(q.times)>=0?"held":k.spend[j]+Ε>Δ?"cap":"approved";await Σ(s,"sponsor",j,q.times,0,correct,reason==="approved"?65:0,reason==="approved"?35:0,reason,q.id);s.round=null}
else if(a.action==="gift"){if(q)throw ζ("Finish or leave the round first.",409);if(!Number.isInteger(a.amount)||a.amount<1||a.amount>100)throw ζ("Enter a whole dollar amount from 1 to 100.");let g=a.amount*100;await Σ(s,"gift",-1,[],g,0,g,0,"simulated",χ())}
else throw ζ("Unknown action.",404);
s.nonce=χ();return s};
const Υ=async(db,id)=>{if(id==="maple-demo")return {id,name:"Maple (demo)",url:"https://example.com/"};if(!Θ(id))throw ζ("Campaign not found.",404);let c=await db.prepare("SELECT id,name,url FROM campaigns WHERE id=?").bind(id).first();if(!c)throw ζ("Campaign not found.",404);return c};
const Φ=async(db,κ,c,now)=>{let r=await db.prepare("SELECT rev,payload,expires FROM sessions WHERE owner=? AND campaign=?").bind(κ,c.id).first();if(r&&r.expires>now)return r;let s=JSON.stringify(Ξ());if(!r)await db.prepare("INSERT OR IGNORE INTO sessions(owner,campaign,rev,payload,expires) VALUES(?,?,0,?,?)").bind(κ,c.id,s,now+Ζ).run();else await db.prepare("UPDATE sessions SET rev=rev+1,payload=?,expires=? WHERE owner=? AND campaign=? AND expires<=?").bind(s,now+Ζ,κ,c.id,now).run();r=await db.prepare("SELECT rev,payload,expires FROM sessions WHERE owner=? AND campaign=?").bind(κ,c.id).first();return r};
const Χ=async(r)=>{if(r.method!=="POST")throw ζ("POST required.",405);let u=new URL(r.url),o=r.headers.get("Origin");if(o&&o!==u.origin)throw ζ("Cross-origin request rejected.",403);if(!(r.headers.get("Content-Type")||"").startsWith("application/json"))throw ζ("JSON body required.",415);let t=await r.text();if(t.length>4096)throw ζ("Request too large.",413);try{let a=JSON.parse(t);if(!a||typeof a!=="object"||Array.isArray(a))throw 0;return a}catch{throw ζ("Malformed JSON.")}};
const Ξ0=async(r,env,u)=>{const db=env.DB;if(!db)throw ζ("Demo database is unavailable.",503);let old=Κ(r),κ=old||χ(),cookie=old?null:κ,now=Date.now();
if(u.pathname==="/api/campaign"&&r.method==="POST"){let a=await Χ(r),n=String(a.name||"").trim(),s=δ(a.url);if(!n||n.length>60||/[\u0000-\u001f\u007f]/.test(n))throw ζ("Provide a pet name of 1–60 characters.");if(n==="Maple (demo)"&&s==="https://example.com/")return Μ(r,{id:"maple-demo",url:u.origin+"/c/maple-demo",name:n},200,cookie);
let p=await db.prepare("SELECT id FROM campaigns WHERE owner=? AND name=? AND url=? LIMIT 1").bind(κ,n,s).first();if(p)return Μ(r,{id:p.id,url:u.origin+"/c/"+p.id,name:n},200,cookie);
let id=χ();let q=await db.prepare("INSERT INTO campaigns(id,owner,name,url,created) SELECT ?,?,?,?,? WHERE (SELECT COUNT(*) FROM campaigns WHERE owner=?)<20").bind(id,κ,n,s,now,κ).run();if(q.meta.changes!==1)throw ζ("Campaign limit reached for this browser.",429);return Μ(r,{id,url:u.origin+"/c/"+id,name:n},201,cookie)}
let c=await Υ(db,u.searchParams.get("c")||"maple-demo"),row=await Φ(db,κ,c,now),s=JSON.parse(row.payload);
if(u.pathname==="/api/state"&&r.method==="GET")return Μ(r,Ρ(s,c),200,cookie);
if(u.pathname==="/api/ledger"&&r.method==="GET"){let t=Π(s);return Μ(r,{schema:"918-paws-v2",campaign:c.id,mode:"SIMULATED",records:s.rows,head:s.head,totals:t,weights:Ω,cap_per_sponsor:Δ,unit:"integer cents; timings integer milliseconds"},200,cookie)}
if(u.pathname==="/api/action"&&r.method==="POST"){let a=await Χ(r);await Τ(s,a,now);let q=await db.prepare("UPDATE sessions SET rev=rev+1,payload=?,expires=? WHERE owner=? AND campaign=? AND rev=?").bind(JSON.stringify(s),now+Ζ,κ,c.id,row.rev).run();if(q.meta.changes!==1)throw ζ("The session changed in another tab. Refresh and try again.",409);return Μ(r,Ρ(s,c),200,cookie)}
throw ζ("Not found.",404)};
const Ο=()=>Uint8Array.from(atob(Ι),x=>x.charCodeAt(0));
export {φ,Τ,Π,Ξ,Ρ,η,Ω,Α,Β};
export default {async fetch(r,env){
try{let u=new URL(r.url);if(u.pathname==="/")return Ν(Η);
if(u.pathname==="/918-Paws-Generator-QR.png")return new Response(Ο(),{headers:{"Content-Type":"image/png","Cache-Control":"public, max-age=86400","X-Content-Type-Options":"nosniff"}});
if(u.pathname.startsWith("/c/")){if(!Θ(u.pathname.slice(3)))return new Response("Campaign not found",{status:404});return Ν(Υ0)}
if(u.pathname.startsWith("/api/"))return await Ξ0(r,env,u);
return new Response("Not found",{status:404})
}catch(e){return Μ(r,{error:e.status?e.message:"The demo could not complete the request. Try again."},e.status||500)}
}};
