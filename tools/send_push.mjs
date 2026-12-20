/* Push new feed ids; push-subs.json is AES-256-GCM, key sha256(VAPID_PRIVATE_KEY) */
import fs from'node:fs';
import crypto from'node:crypto';
import{createRequire}from'node:module';
const req=createRequire(import.meta.url),webpush=req('web-push'),E=process.env;
const INBOX=E.INBOX||'thn-fb1ae1a8deeb1bc2431c0d2ddb6a198662dda91a',SUBS='push-subs.json',STATE='push-state.json';
const PK='BN7Zd8mKRpVSoxvIQ8jeBgrGxHxS4gdBnNAHbdSZDgFxPxDX03kGPz0pvR1muZ5Bd2YVZbzQ2IB2c9NTqEGjlKY'; // Must match the public key in push.js.
if(!E.VAPID_PRIVATE_KEY){console.error('VAPID private key secret is not set');process.exit(1)}
webpush.setVapidDetails(E.VAPID_SUBJECT,PK,E.VAPID_PRIVATE_KEY);
const K=crypto.createHash('sha256').update(E.VAPID_PRIVATE_KEY).digest(),ALG='aes-256-gcm';
const intakePriv=crypto.hkdfSync('sha256',Buffer.from(E.VAPID_PRIVATE_KEY.replace(/-/g,'+').replace(/_/g,'/'),'base64'),Buffer.alloc(0),Buffer.from('thn-push-intake-v1'),32);
const prefix=Buffer.from('302e020100300506032b656e04220420','hex');
const intakeKey=crypto.createPrivateKey({key:Buffer.concat([prefix,Buffer.from(intakePriv)]),format:'der',type:'pkcs8'});

function pubRaw(k){return crypto.createPublicKey(k).export({format:'der',type:'spki'}).subarray(-32)}
function b64u(s){return Buffer.from(s,'base64url')}
function openEnvelope(t){const e=JSON.parse(t);if(Object.keys(e).length!==5||e.v!==1||typeof e.epk!=='string'||typeof e.salt!=='string'||typeof e.iv!=='string'||typeof e.data!=='string'||!/^[A-Za-z0-9_-]{43}$/.test(e.epk)||!/^[A-Za-z0-9_-]{22}$/.test(e.salt)||!/^[A-Za-z0-9_-]{16}$/.test(e.iv)||!/^[A-Za-z0-9_-]+$/.test(e.data)||e.data.length>11000)throw Error('bad envelope');const epk=crypto.createPublicKey({key:Buffer.concat([Buffer.from('302a300506032b656e032100','hex'),b64u(e.epk)]),format:'der',type:'spki'}),shared=crypto.diffieHellman({privateKey:intakeKey,publicKey:epk}),key=crypto.hkdfSync('sha256',shared,b64u(e.salt),Buffer.from('thn-push-intake-v1'),32),d=crypto.createDecipheriv('aes-256-gcm',key,b64u(e.iv));return JSON.parse(Buffer.concat([d.update(b64u(e.data)),d.final()]).toString('utf8'))}
function valid(m){if(!m||!['sub','unsub'].includes(m.k)||typeof m.endpoint!=='string'||m.endpoint.length>4096)return false;let u;try{u=new URL(m.endpoint)}catch{return false}const h=u.hostname.toLowerCase(),ok=h==='fcm.googleapis.com'||h.endsWith('.push.apple.com')||h.endsWith('.notify.windows.com')||h.endsWith('.push.services.mozilla.com');if(u.protocol!=='https:'||!ok||u.username||u.password)return false;if(m.k==='unsub')return Object.keys(m).length===3&&['k','endpoint','ts'].every(k=>Object.hasOwn(m,k))&&Object.keys(m).every(k=>['k','endpoint','ts'].includes(k));const x=m.keys;if(!x||typeof x.p256dh!=='string'||typeof x.auth!=='string')return false;try{const p=b64u(x.p256dh),a=b64u(x.auth);if(p.length!==65||p[0]!==4||a.length!==16||Object.keys(x).length!==2||Object.keys(m).length!==4||!['k','endpoint','keys','ts'].every(k=>Object.hasOwn(m,k))||!Object.keys(m).every(k=>['k','endpoint','keys','ts'].includes(k)))return false;crypto.ECDH.convertKey(p,'prime256v1',undefined,undefined,'uncompressed');return true}catch{return false}}
const enc=a=>{const i=crypto.randomBytes(12),c=crypto.createCipheriv(ALG,K,i),d=Buffer.concat([c.update(JSON.stringify(a)),c.final()]);return JSON.stringify({v:1,iv:i.toString('base64'),tag:c.getAuthTag().toString('base64'),data:d.toString('base64')})};
const dec=t=>{const e=JSON.parse(t),d=crypto.createDecipheriv(ALG,K,Buffer.from(e.iv,'base64'));d.setAuthTag(Buffer.from(e.tag,'base64'));return JSON.parse(Buffer.concat([d.update(Buffer.from(e.data,'base64')),d.final()]))};
try{const p=fs.readFileSync('push.js','utf8'),w=fs.readFileSync('.github/workflows/push-notify.yml','utf8');if(!p.includes(PK)||!p.includes(crypto.createPublicKey(intakeKey).export({format:'der',type:'spki'}).subarray(-32).toString('base64url'))||!fs.readFileSync('sw.js','utf8').includes(crypto.createPublicKey(intakeKey).export({format:'der',type:'spki'}).subarray(-32).toString('base64url'))||!p.includes(INBOX)||!w.includes('INBOX: '+INBOX)){console.error('push key/topic consistency check failed');process.exit(1)}}catch(e){console.error('consistency check failed:',e.message);process.exit(1)}
const rd=(p,d)=>{try{return JSON.parse(fs.readFileSync(p,'utf8'))}catch(e){return d}};
const subs=new Map(),gone=new Set();
function addSub(m){subs.set(m.endpoint,{endpoint:m.endpoint,keys:m.keys,seen:m.ts});if(subs.size>50){const keep=[...subs.values()].sort((a,b)=>(b.seen||0)-(a.seen||0)).slice(0,50);subs.clear();for(const s of keep)subs.set(s.endpoint,s)}}
try{
const res=await fetch('https://ntfy.sh/'+INBOX+'/json?poll=1&since=all',{headers:{'User-Agent':'thanawya-plus-notifier'}});
for(const line of(await res.text()).split('\n')){
if(!line.trim())continue
let ev;try{ev=JSON.parse(line)}catch{continue}
if(ev.event!=='message'||!ev.message||typeof ev.message!=='string'||ev.message.length>12000)continue
let m;try{m=openEnvelope(ev.message)}catch{continue}
if(!valid(m)||!Number.isSafeInteger(m.ts)||Math.abs(Date.now()-m.ts)>5*60*1000)continue
if(m.k==='unsub')gone.add(m.endpoint)
else if(m.k==='sub')addSub(m)
}
console.log('inbox: '+subs.size+' sub(s)');
}catch(e){console.log('inbox failed:',e.message)}
const SU=E.SUPABASE_URL||'https://ozkasopdobbibxxnayoc.supabase.co',SK=E.SUPABASE_KEY||'sb_publishable_Ut9qB9GAdmLyegJgoyfWGQ_UDozE6ZF';
try{
const r=await fetch(SU+'/rest/v1/push_intake?select=env&order=id.desc&limit=200',{headers:{apikey:SK,Authorization:'Bearer '+SK}});
if(!r.ok)throw Error('http '+r.status);
const rows=await r.json();let n=0;
for(const row of rows){
let m;try{m=openEnvelope(String(row.env||''))}catch{continue}
if(!valid(m))continue;
if(m.k==='unsub')gone.add(m.endpoint);else if(m.k==='sub'){addSub(m);n++}
}
console.log('supabase: '+n+' sub row(s), '+subs.size+' total');
}catch(e){console.log('supabase failed:',e.message)}
let old=[];
try{old=dec(fs.readFileSync(SUBS,'utf8'))}catch(e){console.log('push-subs.json unreadable, using inbox only')}
for(const s of old)if(valid({k:'sub',endpoint:s.endpoint,keys:s.keys})&&!gone.has(s.endpoint)&&!subs.has(s.endpoint))subs.set(s.endpoint,s)
for(const[ep,s]of subs)if(s.seen&&Date.now()-s.seen>30*24*60*60*1000)subs.delete(ep)
if(subs.size>50){const keep=[...subs.values()].sort((a,b)=>(b.seen||0)-(a.seen||0)).slice(0,50);subs.clear();for(const s of keep)subs.set(s.endpoint,s)}
for(const u of gone)subs.delete(u)
const feed=rd('feed.json',{items:[]}).items||[],state=rd(STATE,null);
const sent=new Set(((state&&state.sent)||[]).map(String)),first=!state;
if(first)for(const it of feed)sent.add(String(it.id))
const fresh=feed.filter(it=>it&&it.id!=null&&!sent.has(String(it.id))).sort((a,b)=>Number(a.id)-Number(b.id)).slice(-3);
console.log(first?'first run: baselined '+sent.size:'new: '+(fresh.map(i=>i.id).join(',')||'none'));
let ok=0,drop=0,attempted=0;
for(const it of fresh){
const body=JSON.stringify({id:it.id});
let itemOk=0;
for(const[ep,s]of[...subs]){
attempted++;
try{await webpush.sendNotification({endpoint:s.endpoint,keys:s.keys},body,{TTL:86400,urgency:'high'});ok++;itemOk++}
catch(e){const c=e&&e.statusCode,t=e&&e.body?String(e.body):'';
console.log('send fail '+(c||'')+' '+(t.slice(0,120)||e.message));
if(c===404||c===410||(c===403&&/VAPID credentials/i.test(t))){subs.delete(ep);drop++}}
}
if(itemOk>0)sent.add(String(it.id));
}
const ns=[...new Map([...subs.values()].map(s=>[s.endpoint,s])).values()].sort((a,b)=>(b.seen||0)-(a.seen||0)).slice(0,50);
if(fresh.length||JSON.stringify(ns)!==JSON.stringify(old)){
fs.writeFileSync(SUBS,enc(ns));
fs.writeFileSync(STATE,JSON.stringify({updated:new Date().toISOString(),sent:[...sent].slice(-400)},null,2));
}
console.log('attempted: '+attempted);
console.log('done: '+ok+' push(es) to '+subs.size+', '+drop+' dropped');
