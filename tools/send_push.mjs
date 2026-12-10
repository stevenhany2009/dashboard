/* push the id of each new feed.json item to every subscriber; text is built by sw.js */
import fs from'node:fs';
import{createRequire}from'node:module';
const req=createRequire(import.meta.url),webpush=req('web-push');
const INBOX=process.env.INBOX||'thanawya-plus-push-1ojwtukrbe';
const SUBS='push-subs.json',STATE='push-state.json',MAX=3;
for(const k of['VAPID_PUBLIC_KEY','VAPID_PRIVATE_KEY']){
if(!process.env[k]){console.error(k+' is missing: add it as a repository secret');process.exit(1)}
}
const PK=process.env.VAPID_PUBLIC_KEY;
webpush.setVapidDetails(process.env.VAPID_SUBJECT||'mailto:stevenhany2030@gmail.com',PK,process.env.VAPID_PRIVATE_KEY);
let km=null;try{km=/var V(?:APID)?\s*=\s*'([^']+)'/.exec(fs.readFileSync('push.js','utf8'))}catch(e){}
if(km&&km[1]!==PK){console.error('VAPID_PUBLIC_KEY does not match the key in push.js: those phones would never get a push');process.exit(1)}
function rd(p,d){try{return JSON.parse(fs.readFileSync(p,'utf8'))}catch(e){return d}}
const subs=new Map(),gone=new Set();
try{
const res=await fetch('https://ntfy.sh/'+INBOX+'/json?poll=1&since=all',{headers:{'User-Agent':'thanawya-plus-notifier'}});
const lines=(await res.text()).split('\n');
for(const line of lines){
if(!line.trim()){continue}
let ev;try{ev=JSON.parse(line)}catch(e){continue}
if(ev.event!=='message'||!ev.message){continue}
let m;try{m=JSON.parse(ev.message)}catch(e){continue}
if(!m||!m.endpoint){continue}
if(m.k==='unsub'){gone.add(m.endpoint)}
else if(m.k==='sub'&&m.keys&&m.keys.p256dh&&m.keys.auth){
subs.set(m.endpoint,{endpoint:m.endpoint,keys:m.keys,ua:m.ua||''});
}
}
console.log('inbox: '+subs.size+' sub(s), '+gone.size+' unsub(s)');
}catch(e){console.log('inbox read failed:',e.message)}
const oldSubs=rd(SUBS,{subs:[]}).subs||[];
for(const s of oldSubs){
if(!gone.has(s.endpoint)&&!subs.has(s.endpoint)){subs.set(s.endpoint,s)}
}
for(const u of gone){subs.delete(u)}
const feed=rd('feed.json',{items:[]}).items||[];
const state=rd(STATE,null);
const sent=new Set(((state&&state.sent)||[]).map(String));
const first=!state;
if(first){for(const it of feed){sent.add(String(it.id))}}
const fresh=feed.filter(it=>it&&it.id!=null&&!sent.has(String(it.id)))
.sort((a,b)=>Number(a.id)-Number(b.id)).slice(-MAX);
console.log(first?('first run: baselined '+sent.size+' item(s), nothing sent')
:('new items: '+(fresh.map(i=>i.id).join(',')||'none')));
const dry=process.env.DRY_RUN==='1';
let ok=0,drop=0;
for(const it of fresh){
const body=JSON.stringify({id:it.id});
for(const [ep,s] of [...subs]){
if(dry){console.log('[dry] '+it.id+' -> '+ep.slice(0,40));ok++;continue}
try{
await webpush.sendNotification({endpoint:s.endpoint,keys:s.keys},body,{TTL:86400,urgency:'high'});
ok++;
}catch(e){
const code=e&&e.statusCode,txt=e&&e.body?String(e.body):'';
console.log('send failed '+(code||'')+' '+(txt.slice(0,120)||e.message));
if(code===404||code===410||(code===403&&/VAPID credentials/i.test(txt))){subs.delete(ep);drop++}
}
}
}
const now=new Date().toISOString(),nowSubs=[...subs.values()];
if(fresh.length||JSON.stringify(nowSubs)!==JSON.stringify(oldSubs)){
fs.writeFileSync(SUBS,JSON.stringify({updated:now,subs:nowSubs},null,2)+'\n');
for(const it of fresh){sent.add(String(it.id))}
fs.writeFileSync(STATE,JSON.stringify({updated:now,sent:[...sent].slice(-400)},null,2)+'\n');
}
console.log('done: '+ok+' push(es) to '+subs.size+' device(s), '+drop+' stale removed');
