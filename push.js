(function(){if(window.THNotify)return;
var V='BN7Zd8mKRpVSoxvIQ8jeBgrGxHxS4gdBnNAHbdSZDgFxPxDX03kGPz0pvR1muZ5Bd2YVZbzQ2IB2c9NTqEGjlKY',Q='0rQJnuAJI2D20doqraErpj6HkIPRpw1KeLd8YeT4yEY',I='https://ntfy.sh/thn-fb1ae1a8deeb1bc2431c0d2ddb6a198662dda91a',SU='https://ozkasopdobbibxxnayoc.supabase.co/rest/v1/push_intake',SK='sb_publishable_Ut9qB9GAdmLyegJgoyfWGQ_UDozE6ZF',F='thn-push.v2',H='thn-push-hide.v2',S='serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window,B=null;
function kb(b){b=(b+'='.repeat((4-b.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/');var r=atob(b),o=new Uint8Array(r.length),i=0;for(;i<r.length;i++)o[i]=r.charCodeAt(i);return o}
function b64(a){var s='';for(var i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function seal(o){var c=crypto.subtle,ep=await c.generateKey({name:'X25519'},true,['deriveBits']),epk=new Uint8Array(await c.exportKey('raw',ep.publicKey)),pk=await c.importKey('raw',kb(Q),{name:'X25519'},false,[]),shared=await c.deriveBits({name:'X25519',public:pk},ep.privateKey,256),salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),key=await c.deriveKey({name:'HKDF',hash:'SHA-256',salt:salt,info:new TextEncoder().encode('thn-push-intake-v1')},await c.importKey('raw',shared,'HKDF',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt']),data=await c.encrypt({name:'AES-GCM',iv:iv},key,new TextEncoder().encode(JSON.stringify({...o,ts:Date.now()})));return JSON.stringify({v:1,epk:b64(epk),salt:b64(salt),iv:b64(iv),data:b64(new Uint8Array(data))})}
async function send(x){var errs=[];
try{var r=await fetch(SU,{method:'POST',body:JSON.stringify([{env:x}]),headers:{'Content-Type':'application/json','apikey':SK,'Authorization':'Bearer '+SK,'Prefer':'return=minimal'}});if(r&&r.ok)return'supabase';errs.push('supabase '+(r&&r.status))}catch(e){errs.push('supabase net')}
try{var r2=await fetch(I,{method:'POST',body:x,headers:{'Content-Type':'text/plain'}});if(r2&&r2.ok)return'ntfy';errs.push('ntfy '+(r2&&r2.status))}catch(e){errs.push('ntfy net')}
throw new Error(errs.join('; '))}
function post(o){return seal(o).then(send)}
async function sw(){try{await navigator.serviceWorker.register('sw.js',{scope:'./'});return await navigator.serviceWorker.ready}catch(e){return null}}
function rd(){try{return localStorage.getItem(F)==='1'}catch(e){return 0}}
function wr(v){try{if(v)localStorage.setItem(F,'1');else localStorage.removeItem(F)}catch(e){}}
function rep(s){var j=s.toJSON();return post({k:'sub',endpoint:j.endpoint,keys:j.keys})}
async function enable(){if(!S)return{ok:0,reason:'unsupported',msg:'المتصفح ده مش بيدعم الإشعارات. افتح البرنامج من Chrome.'};
var p=Notification.permission;if(p!=='granted'){try{p=await Notification.requestPermission()}catch(e){p='denied'}}
if(p!=='granted')return{ok:0,reason:'denied',msg:'الإشعارات مرفوضة من إعدادات المتصفح.'};
var r=await sw();if(!r)return{ok:0,reason:'sw',msg:'خدمة الإشعارات مش شغالة. اقفل الصفحة وافتحها تاني.'};
var s;try{s=await r.pushManager.getSubscription();if(s){try{await s.unsubscribe()}catch(e){}}s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:kb(V)})}catch(e){return{ok:0,reason:'sub',msg:'المتصفح رفض تسجيل الجهاز. جرّب من Chrome.'}}
try{await rep(s)}catch(e){wr(0);return{ok:0,reason:'upload',msg:'الجهاز اتسجل بس مش عارف يبعت البيانات للسيرفر. جرّب تاني بعد شوية.'}}
wr(1);hide();return{ok:1}}
async function resync(){if(!rd()||Notification.permission!=='granted')return;try{var r=await sw();if(!r)return;var s=await r.pushManager.getSubscription();if(s)await rep(s).catch(function(){})}catch(e){}}
function hide(){if(B&&B.parentNode)B.parentNode.removeChild(B);B=null}
function show(){if(!S||B)return;try{var hp=localStorage.getItem(H);if(hp&&hp!=='1'&&Date.now()-Number(hp)<6048e5)return}catch(e){}if(rd()&&Notification.permission==='granted')return;
var st=document.createElement('style');
st.textContent='.thnb{position:fixed;left:10px;right:10px;top:calc(8px + env(safe-area-inset-top));z-index:9998;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:linear-gradient(150deg,#22395e,#0d182b);color:#f4efe4;font:13.5px/1.5 system-ui,sans-serif;box-shadow:0 10px 24px rgba(13,24,43,.35);border:1px solid rgba(224,198,138,.35)}.thnb span{flex:1}.thnb button{border:0;border-radius:12px;padding:8px 14px;font:inherit;font-weight:700;background:linear-gradient(160deg,#f0e0b4,#d2b072);color:#14233a}.thnb .n{background:none;color:#c9d3e4;font-size:12px;padding:6px;font-weight:400}';
document.head.appendChild(st);
var d=document.createElement('div');d.className='thnb';d.dir='rtl';
d.innerHTML='<span>عايز إشعار على الموبايل مع كل إعلان جديد؟</span><button type=button data-thn=on>فعّل</button><button type=button class=n data-thn=no>مش دلوقتي</button>';
d.addEventListener('click',async function(e){var b=e.target.closest('[data-thn]');if(!b)return;
if(b.dataset.thn==='no'){try{localStorage.setItem(H,String(Date.now()))}catch(er){}return hide()}
b.disabled=1;b.textContent='...';var r=await enable();if(!r.ok){b.disabled=0;b.textContent=r.reason==='denied'?'الإشعارات مرفوضة':'حصلت مشكلة';setTimeout(hide,2200)}});
B=d;document.body.appendChild(d)}
window.THNotify={enable:enable,state:function(){try{return(rd()&&Notification.permission==='granted')?'on':'off'}catch(e){return'off'}},banner:show};
if('serviceWorker'in navigator)window.addEventListener('load',function(){resync();setTimeout(show,3500)})})();
