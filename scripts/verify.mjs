import assert from "node:assert/strict";
import {DatabaseSync} from "node:sqlite";
import fs from "node:fs";
import Ξ,{Τ,Ξ as Σ0,Π,φ,η,Ω,Α,Β} from "../dist/server/index.js";
const α=new DatabaseSync(":memory:");
α.exec(fs.readFileSync(new URL("../drizzle/0000_918_paws.sql",import.meta.url),"utf8"));
const β={prepare(s){return {bind(...a){return {async first(){return α.prepare(s).get(...a)||null},async run(){let r=α.prepare(s).run(...a);return {meta:{changes:Number(r.changes)}}}}}}}};
let τ=1797580000000;const γ=Date.now;Date.now=()=>τ;
const δ="https://paws-visual-qr-918.nine1eight.chatgpt.site",ε=[],ζ=[],θ={};let κ="";
async function Π0(p,a=null,expected=200,ξ=κ,ο=δ){let r=new Request(δ+p,{method:a?"POST":"GET",headers:{...(ξ?{Cookie:ξ}:{}),...(a?{"Content-Type":"application/json",Origin:ο}:{})},body:a?JSON.stringify(a):undefined});let q=await Ξ.fetch(r,{DB:β});let c=q.headers.get("set-cookie");if(c&&!ξ)κ=c.split(";")[0];let x=await q.json();assert.equal(q.status,expected,JSON.stringify(x));return x}
function ξ0(n){ε.push(n);console.log("PASS",n)}
const ι=await Ξ.fetch(new Request(δ+"/"),{DB:β});assert.equal(ι.status,200);assert.match(await ι.text(),/Campaign — donation \+ sponsor round/);ξ0("generator served");
const υ=await Ξ.fetch(new Request(δ+"/918-Paws-Generator-QR.png"),{DB:β});assert.deepEqual(Buffer.from(await υ.arrayBuffer()),fs.readFileSync(new URL("../assets/918-Paws-Generator-QR.png",import.meta.url)));ξ0("launch PNG unchanged");
const p=await Π0("/api/campaign",{name:"Test Pet",url:"https://example.org/rescue/918"},201);assert.match(p.url,/\/c\/[a-f0-9]{32}$/);assert.equal((await Π0("/api/campaign",{name:"Test Pet",url:"https://example.org/rescue/918"})).id,p.id);ξ0("public campaign created and idempotent");
await Π0("/api/campaign",{name:"Bad",url:"javascript:alert(1)"},400);await Π0("/api/campaign",{name:"Bad",url:"https://user:pass@example.org/"},400);ξ0("unsafe and credential-bearing URLs rejected");
await Π0("/api/campaign",{name:"Bad",url:"https://example.org/"},403,κ,"https://evil.example");ξ0("cross-origin POST rejected");
const path="/api/state?c="+p.id,act="/api/action?c="+p.id,led="/api/ledger?c="+p.id;
let s=await Π0(path);assert.equal(s.totals.care,0);assert.equal(s.campaign.url,"https://example.org/rescue/918");assert.equal((await Ξ.fetch(new Request(p.url),{DB:β})).status,200);ξ0("campaign destination opens");
async function go(a){let old=s.nonce;s=await Π0(act,{...a,nonce:s.nonce});ζ.push({action:a.action,at:τ,state:s});assert.notEqual(s.nonce,old);return s}
async function round(times,wrong=false){let m={};await go({action:"start"});for(let j=0;j<5;j++){assert.equal(s.stage,"card");m[s.card.sponsor]=s.card.supply;assert.equal(s.card.index,j+1);τ+=times[j];await go({action:"next"})}assert.equal(s.stage,"question");assert.ok(!("map" in s));let x=s.question.choices.indexOf(m[s.question.sponsor]);let a=s.nonce;await go({action:"answer",choice:wrong?(x+1)%5:x});await Π0(act,{action:"answer",choice:x,nonce:a},409);return s.last.reason}
assert.equal(await round([2000,4000,5000,3000,6000]),"approved");assert.equal(s.totals.care,65);assert.equal(s.totals.ops,35);ξ0("paced correct answer credits 65/35 once; replay rejected");
assert.equal(await round([1000,1000,1000,1000,1000]),"held");assert.equal(s.totals.care,65);ξ0("fast correct round held with zero credit");
assert.equal(await round([2000,4000,5000,3000,6000],true),"wrong");assert.equal(s.totals.care,65);ξ0("wrong answer earns zero");
await Π0(act,{action:"gift",amount:0,nonce:s.nonce},400);await Π0(act,{action:"gift",amount:1.5,nonce:s.nonce},400);ξ0("invalid gifts rejected");
let a=s.nonce;await go({action:"gift",amount:5});assert.equal(s.totals.care,565);await Π0(act,{action:"gift",amount:5,nonce:a},409);ξ0("simulated $5 gift credited once");
let l=await Π0(led);assert.equal(l.records.length,4);assert.equal(l.totals.care,565);assert.equal(l.totals.ops,35);let h="0".repeat(64);for(let r of l.records){assert.equal(r[10],h);assert.equal(await η(r.slice(0,11)),r[11]);h=r[11]}assert.equal(h,l.head);ξ0("ledger chain and totals verified");
let K=κ;let o=await Π0(path,null,200,"");assert.equal(o.totals.care,0);assert.notEqual(κ,K);κ=K;ξ0("independent browser session has zero balance");
let q=Σ0(),now=τ;for(let i=0;i<20;i++){q.round={id:crypto.randomUUID().replaceAll("-",""),step:5,map:[0,1,2,3,4],times:[2000,4000,5000,3000,6000],ask:0,at:now};await Τ(q,{action:"answer",choice:0,nonce:q.nonce},now)}assert.equal(Π(q).spend[0],2000);q.round={id:crypto.randomUUID().replaceAll("-",""),step:5,map:[0,1,2,3,4],times:[2000,4000,5000,3000,6000],ask:0,at:now};await Τ(q,{action:"answer",choice:0,nonce:q.nonce},now);assert.equal(q.last.reason,"cap");assert.equal(Π(q).spend[0],2000);ξ0("per-sponsor cap closes after 20 qualifying rounds");
s=await Π0(path);let n=s.nonce;
const pair=await Promise.all([1,1].map(async amount=>{let r=new Request(δ+act,{method:"POST",headers:{Cookie:κ,Origin:δ,"Content-Type":"application/json"},body:JSON.stringify({action:"gift",amount,nonce:n})});return (await Ξ.fetch(r,{DB:β})).status}));assert.deepEqual(pair.sort(),[200,409]);ξ0("concurrent duplicate credit succeeds only once");
τ+=24*60*60*1000+1;let x=await Π0(path);assert.equal(x.totals.records,0);ξ0("expired session restarts isolated demo");
Date.now=γ;
let r={checks:ε,pass:ε.length,total:ε.length,test_clock:"deterministic server clock; not client input",engine:"Worker fetch with SQLite D1-compatible adapter",campaign_id:p.id,ledger:l,round_trace:ζ,model_weights:Ω,selected_model_logit:φ([2000,4000,5000,3000,6000]),fast_model_logit:φ([1000,1000,1000,1000,1000])};
fs.writeFileSync("/tmp/918-paws-integrated-local.json",JSON.stringify(r,null,2));console.log(ε.length+" checks passed");
