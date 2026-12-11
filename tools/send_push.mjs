/* Push new feed ids; push-subs.json is AES-256-GCM, key sha256(VAPID_PRIVATE_KEY) */
import fs from'node:fs';
import crypto from'node:crypto';
import{createRequire}from'node:module';
const req=createRequire(import.meta.url),webpush=req('web-push'),E=process.env;
const INBOX=E.INBOX||'thanawya-plus-push-1ojwtukrbe',SUBS='push-subs.json',STATE='push-state.json';
const PK='BN7Zd8mKRpVSoxvIQ8jeBgrGxHxS4gdBnNAHbdSZDgFxPxDX03kGPz0pvR1muZ5Bd2YVZbzQ2IB2c9NTqEGjlKY'; // Must match the public key in push.js.
if(!E.VAPID_PRIVATE_KEY){console.error('VAPID private key secret is not set');process.exit(1)}
webpush.setVapidDetails(E.VAPID_SUBJECT,PK,E.VAPID_PRIVATE_KEY);
const K=crypto.createHash('sha256').update(E.VAPID_PRIVATE_KEY).digest(),ALG='aes-256-gcm';
const enc=a=>{const i=crypto.randomBytes(12),c=crypto.createCipheriv(ALG,K,i),d=Buffer.concat([c.update(JSON.stringify(a)),c.final()]);return JSON.stringify({v:1,iv:i.toString('base64'),tag:c.getAuthTag().toString('base64'),data:d.toString('base64')})};
const dec=t=>{const e=JSON.parse(t),d=crypto.createDecipheriv(ALG,K,Buffer.from(e.iv,'base64'));d.setAuthTag(Buffer.from(e.tag,'base64'));return JSON.parse(Buffer.concat([d.update(Buffer.from(e.data,'base64')),d.final()]))};
try{if(!fs.readFileSync('push.js','utf8').includes(PK)){console.error('VAPID_PUBLIC_KEY does not match push.js');process.exit(1)}}catch(e){}
const rd=(p,d)=>{try{return JSON.parse(fs.readFileSync(p,'utf8'))}catch(e){return d}};
const subs=new Map(),gone=new Set();
try{
const res=await fetch('https://ntfy.sh/'+INBOX+'/json?poll=1&since=all',{headers:{'User-Agent':'thanawya-plus-notifier'}});
for(const line of(await res.text()).split('\n')){
if(!line.trim())continue
let ev;try{ev=JSON.parse(line)}catch{continue}
if(ev.event!=='message'||!ev.message)continue
let m;try{m=JSON.parse(ev.message)}catch{continue}
if(!m||!m.endpoint)continue
if(m.k==='unsub')gone.add(m.endpoint)
else if(m.k==='sub'&&m.keys&&m.keys.p256dh&&m.keys.auth)subs.set(m.endpoint,{endpoint:m.endpoint,keys:m.keys})
}
console.log('inbox: '+subs.size+' sub(s)');
}catch(e){console.log('inbox failed:',e.message)}
let old=[];
try{old=dec(fs.readFileSync(SUBS,'utf8'))}catch(e){console.log('push-subs.json unreadable, using inbox only')}
for(const s of old)if(!gone.has(s.endpoint)&&!subs.has(s.endpoint))subs.set(s.endpoint,s)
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
const ns=[...subs.values()];
if(fresh.length||JSON.stringify(ns)!==JSON.stringify(old)){
fs.writeFileSync(SUBS,enc(ns));
fs.writeFileSync(STATE,JSON.stringify({updated:new Date().toISOString(),sent:[...sent].slice(-400)},null,2));
}
console.log('attempted: '+attempted);
console.log('done: '+ok+' push(es) to '+subs.size+', '+drop+' dropped');
