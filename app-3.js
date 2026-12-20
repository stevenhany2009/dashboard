'use strict';
function zlHome(){var row=h('div',{class:'zlrow'});[['phys','معمل الفيزياء','','M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0|M12 3c4 0 8 4 8 9s-4 9-8 9M12 3C8 3 4 7 4 12s4 9 8 9|M3 12c0-2 4-4 9-4s9 2 9 4-4 4-9 4-9-2-9-4'],['chem','معمل الكيمياء','','M9 3h6|M10 3v6L4.6 18.5A2 2 0 0 0 6.3 21.5h11.4a2 2 0 0 0 1.7-3L14 9V3|M7.5 15h9']].forEach(function(o){row.appendChild(h('button',{type:'button',class:'zlhb '+o[0],onclick:function(){zlOpen(o[0])}},h('span',{class:'zlhi'},zIc(o[3],28)),h('strong',{text:o[1]})))});return row}

function znCard(){var N=window.ThanawyaNative;var c=h('div',{class:'zncard'},h('strong',{text:'الإشعارات'}));
if(!N){
if(window.THNotify&&('Notification'in window)){
var nOn=0;try{nOn=Notification.permission==='granted'&&THNotify.state()==='on'}catch(e){}
var nMsg=h('p',{class:'sub fine',text:nOn?'الإشعارات مفعّلة على الجهاز ده.':'فعّل الإشعارات عشان يوصلك تنبيه على الموبايل مع كل إعلان جديد.'});
var nBtn=h('button',{class:'btn',type:'button',text:nOn?'إعادة تفعيل الإشعارات':'فعّل إشعارات الإعلانات',onclick:function(){
nBtn.disabled=1;nBtn.textContent='...';
THNotify.enable().then(function(r){
nBtn.disabled=0;
if(r&&r.ok){nMsg.textContent='الإشعارات مفعّلة على الجهاز ده.';nBtn.textContent='إعادة تفعيل الإشعارات'}
else{nMsg.textContent=(r&&r.msg)?r.msg:((r&&r.reason==='denied')?'الإشعارات مرفوضة من إعدادات المتصفح.':'حصلت مشكلة. افتح البرنامج من Chrome وجرّب تاني.');nBtn.textContent='فعّل إشعارات الإعلانات'}
},function(){nBtn.disabled=0;nMsg.textContent='حصلت مشكلة. افتح البرنامج من Chrome وجرّب تاني.'});
}});
c.appendChild(nMsg);c.appendChild(nBtn)
}else{c.appendChild(h('p',{class:'sub fine',text:'الإشعارات بتشتغل في تطبيق الأندرويد بس. نزّل التطبيق من صفحة التطبيق.'}))}
return c}
var st={};try{st=JSON.parse(N.getState())}catch(e){}
if(1){c.appendChild(h('button',{class:'btn',type:'button',text:st.perm===false?'فعّل الإشعارات':'إعدادات إشعارات الجهاز',onclick:function(){try{N.askPerm()}catch(e){}setTimeout(function(){setTab('profile')},1500)}}))}
if(!AU)c.appendChild(h('p',{class:'sub fine',text:'سجّل دخول بحساب علشان توصلك إشعارات الأصدقاء والشات.'}));
[['ann','الإعلانات الجديدة'],['fc','طلبات الصداقة والتحديات'],['chat','رسايل الشات']].forEach(function(r){var cb=h('input',{type:'checkbox',class:'zncb'});cb.checked=st[r[0]]!==false;cb.onchange=function(){try{N.setPref(r[0],cb.checked)}catch(e){}};c.appendChild(h('label',{class:'znrow'},h('span',{text:r[1]}),cb))});
c.appendChild(h('p',{class:'sub fine',text:'رسايل الشات بتوصل كـ «رسالة جديدة» من غير نص.'}));return c}
function acctSignOut(){if(!confirm('هتخرج من الحساب ده وتقدر تدخل بحساب تاني. بيانات المذاكرة هتتمسح من الجهاز ده وهتفضل على حسابك. تكمل؟'))return;var tok=AU&&AU.at;var go=function(){wipeLocal()};if(tok){fetch(SB.url+'/auth/v1/logout',{method:'POST',headers:{apikey:SB.key,Authorization:'Bearer '+tok}}).then(go,go)}else go()}
function wipeLocal(){try{if(window.ThanawyaNative)window.ThanawyaNative.clearAccount()}catch(e){}try{var ks=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf('dash-')===0&&k!=='dash-theme.v1'&&k!=='dash-acct-on')ks.push(k)}ks.forEach(function(k){localStorage.removeItem(k)});sessionStorage.clear()}catch(e){}location.replace(location.pathname)}
function acctDelete(){if(!confirm('ده هيمسح حسابك وكل بياناتك من السيرفر نهائيًا، ومينفعش يترجع. تكمل؟'))return;Promise.all((AUI.fr||[]).filter(function(f){return f.kind==='friend'}).map(function(f){return chPurge(f.id)})).then(function(){return sbAuthed('/rest/v1/rpc/delete_my_account',{method:'POST',body:{}})}).then(function(x){if(x.ok)wipeLocal();else{AUI.msg='مقدرتش أمسح الحساب. جرب تاني.';render()}})}
var BADW=['fuck','shit','sex','porn','كس','طيز','شرموط','متناك','عرص','خول','زب','نيك'];
function nickOk(n){n=(n||'').trim();if(n.length<2||n.length>20)return 'الاسم من ٢ لـ ٢٠ حرف.';if(n.indexOf('@')>=0||/https?:|www\./i.test(n))return 'من غير @ أو لينكات.';var low=n.toLowerCase().replace(/[\s._\-]/g,'');for(var i=0;i<BADW.length;i++)if(low.indexOf(BADW[i])>=0)return 'اختار اسم تاني.';return ''}
function myStats(){try{var d0=dkey(dayAdd(sday(),-6)),l=S.pts.l,tk=0,days={};Object.keys(l).forEach(function(k){var e=l[k];if(!e||(e.d||'')<d0)return;if(k.indexOf('task:')===0)tk++;days[e.d]=1});for(var i=0;i<7;i++){var dk=dkey(dayAdd(sday(),-i)),r=S.pts.m[dk];if(r&&Object.keys(r).some(function(x){return r[x]>0}))days[dk]=1}return {fm:minsRange(7),tk:tk,da:Object.keys(days).length,p7:ptsSince(d0)}}catch(e){return {fm:0,tk:0,da:0,p7:0}}}
function statsPush(){if(!AU||!LB.on)return;sbAuthed('/rest/v1/rpc/set_my_stats',{method:'POST',body:{p_share:LB.stats===true,p_stats:LB.stats===true?myStats():{}}})}
function lbPush(){if(!AU||!LB.on||!LB.nick)return;if(lbT)clearTimeout(lbT);lbT=setTimeout(function(){sbAuthed('/rest/v1/rpc/sync_board',{method:'POST',body:lbArgs()}).then(function(x){if(!x.ok)AUI.lbMsg='مقدرتش أحدّث الليدر بورد.';statsPush()})},4000)}
function lbLoad(){if(!AU)return;sbAuthed('/rest/v1/rpc/get_my_week',{method:'POST',body:{}}).then(function(x){AUI.lb=[];bigPush();if(x.ok&&typeof x.j==='number')AUI.myw=x.j;if(ui.tab==='profile')render()})}
function lbSet(on,nick){if(on){var e=nickOk(nick);if(e){AUI.lbMsg=e;render();return}LB={on:true,nick:nick.trim()};save('dash-lb.v1',LB);sbAuthed('/rest/v1/rpc/sync_board',{method:'POST',body:lbArgs()}).then(function(x){AUI.lbMsg=x.ok?'':'مقدرتش أضيفك. جرب تاني.';if(!x.ok){LB.on=false;save('dash-lb.v1',LB)}lbLoad();render()})}
 else{LB.on=false;save('dash-lb.v1',LB);sbAuthed('/rest/v1/rpc/remove_leaderboard',{method:'POST',body:{}}).then(function(){AUI.lb=null;AUI.lbMsg='';lbLoad();render()})}}
function acctGroup(wz){var fv=ui.pview==='friends'&&!wz;var g=wz||(fv&&AU)?h('div',{}):pgroup('الحساب','حسابك','user');g.classList.add('acctg');
 if(!AU){var up=AUI.mode==='up';
  if(!wz)g.appendChild(h('p',{class:'sub',text:'اعمل حساب بيوزرنيم وباسورد علشان بياناتك (الجدول، الإحصائيات، الامتحانات، النقاط) تلاقيها على أي جهاز. من غير إيميل. التطبيق شغال من غير حساب كمان.'}));
  var sg=h('div',{class:'seg'});[['in','دخول'],['up','حساب جديد']].forEach(function(o){sg.appendChild(h('button',{type:'button','aria-pressed':String((o[0]==='up')===up),text:o[1],onclick:function(){AUI.mode=o[0];AUI.msg='';render()}}))});g.appendChild(sg);
  var iu=h('input',{type:'text',autocomplete:'username',placeholder:'اليوزرنيم',value:AUI.un||'',maxlength:'20',autocapitalize:'none',spellcheck:'false'}),ip=h('input',{type:'password',autocomplete:up?'new-password':'current-password',placeholder:'الباسورد (٨ حروف على الأقل)'}),ip2=h('input',{type:'password',autocomplete:'new-password',placeholder:'اكتب الباسورد تاني'});
  function inw(ic,inp,eye){var w=h('label',{class:'inw'},h('span',{class:'inic','aria-hidden':'true',text:ic}),inp);if(eye){var b=h('button',{type:'button',class:'eye','aria-label':'اظهر الباسورد',text:'👁',onclick:function(e){e.preventDefault();var v=inp.type==='password';inp.type=v?'text':'password';b.textContent=v?'🙈':'👁';b.setAttribute('aria-label',v?'اخفي الباسورد':'اظهر الباسورد')}});w.appendChild(b)}return w}
  g.appendChild(inw('👤',iu));g.appendChild(inw('🔒',ip,true));if(up)g.appendChild(inw('🔒',ip2,true));
  g.appendChild(h('button',{class:'btn gobtn'+(AUI.busy?' busy':''),type:'button',disabled:AUI.busy,text:AUI.busy?'استنى...':up?'اعمل الحساب':'ادخل',onclick:function(){acctAuth(up?'up':'in',iu.value,ip.value,ip2.value)}}));
  if(AUI.msg)g.appendChild(h('p',{class:'pmsg',role:'status',text:AUI.msg}));
  g.appendChild(h('p',{class:'nrec',text:'⚠️ مفيش استرجاع للباسورد (من غير إيميل). اختار باسورد تفتكره.'}));
  g.appendChild(h('p',{class:'sub fine',text:'بنحفظ اليوزرنيم وبيانات مذاكرتك. اسمك وصورتك (لو ضفتها) ونقاطك بتظهر لكل المستخدمين اللي سجلوا دخول في التطبيق (الإيميل عمره ما بيظهر). جدولك وامتحاناتك محدش بيشوفها.'}));return g}
 var sec=AUI.sec||'me';var tabs=fv?[]:[['me','حسابي']];if(wz){tabs=[['me','حسابي'],['lb','الليدربورد'],['fr','أصدقائي'],['gr','مجموعاتي']];if(AUI.adm)tabs.push(['ad','أدمن'])}else if(!fv)sec='me';else sec='fr';
 var TI={me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7"/>',lb:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4"/>',fr:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.4c1.8.8 3 2.7 3 5.6"/>',gr:'<rect x="3" y="4" width="18" height="12" rx="4"/><path d="M8 20l3-4M7.5 10h.01M12 10h.01M16.5 10h.01"/>',ad:'<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>'};
 var nav=h('div',{class:'stabs'});tabs.forEach(function(o){var bt=h('button',{type:'button','aria-pressed':String(o[0]===sec),onclick:function(){AUI.sec=o[0];render()}});var ic=document.createElement('span');ic.className='sti';ic.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+TI[o[0]]+'</svg>';bt.appendChild(ic);var lb=document.createElement('span');lb.className='stl';lb.textContent=o[1];bt.appendChild(lb);nav.appendChild(bt)});if(tabs.length>1&&!fv)g.appendChild(nav);
 if(AUI.lb===null)lbLoadOnce();if(!AUI.sl){AUI.sl=true;socialLoad()}
 if(fv){zFriendsView(g)}else g.appendChild(sec==='me'?secMe():sec==='lb'?secLb():sec==='fr'?secFr():sec==='gr'?secGr():adminSection());
 if(AUI.msg)g.appendChild(h('p',{class:'pmsg',role:'status',text:AUI.msg}));return g}

function zAv(src,nick){return src&&/^data:image\//.test(src)?h('img',{class:'lba',alt:'',src:src}):h('span',{class:'lba ini',text:(nick||'؟').charAt(0)})}
function zRows(){var cw=AUI.cw||{},al=AUI.cfil!=='study';var rows=(AUI.fr||[]).filter(function(f){return f.kind==='friend'}).map(function(f){var ex=[];if(f.streak!==null&&f.streak>0)ex.push('🔥'+AR(f.streak));if(f.fin_today===true)ex.push('خلّص النهارده ✓');return {nick:f.nick,pts:(+f.weekly||0)+(al?(+(cw.f&&cw.f[f.id])||0):0),me:false,ex:ex.join(' '),av:f.avatar}});var mw=(typeof AUI.myw==='number'?AUI.myw:0)+(al?(+cw.me||0):0);rows.push({nick:LB.nick||'أنت',pts:mw,me:true,ex:'',av:LB.av});rows.sort(function(a,b){return b.pts-a.pts});return {rows:rows,mw:mw,al:al,tot:ptsTotal()+(al?(+cw.tot||0):0)}}
function zLbCard(){var d=zRows(),rows=d.rows,mypos=0;rows.forEach(function(r,i){if(r.me)mypos=i+1});
 var bn2=boardName();if(bn2&&bn2!==LB.nick){LB.nick=bn2;save('dash-lb.v1',LB);lbPush()}
 var c=h('div',{class:'zlb'});var sg=h('div',{class:'zcgseg',role:'group','aria-label':'نوع النقاط'});[['all','الكل'],['study','المذاكرة فقط']].forEach(function(o){var on=(o[0]==='all')===d.al;sg.appendChild(h('button',{type:'button','aria-pressed':String(on),class:on?'on':'',text:o[1],onclick:function(){AUI.cfil=o[0];render()}}))});
 c.appendChild(h('div',{class:'zlbh'},h('b',{text:'ليدربورد الأسبوع'}),h('small',{text:'بتتصفّر كل اثنين'})));c.appendChild(sg);
 if(rows.length<2){c.appendChild(h('p',{class:'sub zfempty',text:'ضيف صحابك بالزر + وهيبدأ الترتيب بينكم.'}))}
 else{var pod=h('div',{class:'zpod'});(rows.length>2?[1,0,2]:[0,1]).forEach(function(i){var r=rows[i];if(!r)return;pod.appendChild(h('div',{class:'zpd p'+(i+1)+(r.me?' me':'')},h('span',{class:'zpk',text:AR(i+1)}),zAv(r.av,r.nick),h('b',{text:r.me?'أنت':r.nick}),h('small',{text:AR(r.pts)+' نقطة'})))});c.appendChild(pod);
  if(rows.length>3){var t=h('div',{class:'lbt'});rows.slice(3).forEach(function(r,i){t.appendChild(lbRow(i+4,r.nick,r.pts,r.me,r.ex,r.av))});c.appendChild(t)}}
 function zc(l,v){return h('div',{class:'zmc'},h('span',{text:l}),h('b',{text:v}))}c.appendChild(h('div',{class:'zme'},zc('ترتيبك',rows.length>1?AR(mypos):'—'),zc('نقاط الأسبوع',AR(d.mw)),zc('نقاطك',AR(d.tot))));
 return c}
function zAddSheet(){var ov=h('div',{class:'zcgov',role:'dialog','aria-modal':'true'}),sh=h('div',{class:'zcgsh'}),msg=h('p',{class:'zcgmsg',role:'status'});function close(){ov.remove()}ov.addEventListener('click',function(e){if(e.target===ov)close()});
 sh.appendChild(h('div',{class:'chgrab'}));sh.appendChild(h('h3',{text:'ضيف صاحب'}));sh.appendChild(h('p',{class:'zcgs',text:'ابعت كودك لصاحبك، أو اكتب كود صاحبك.'}));sh.appendChild(h('div',{class:'codebox',text:AUI.code||'...'}));
 if(AUI.code&&navigator.clipboard)sh.appendChild(h('button',{class:'btn ghost sm',type:'button',text:'انسخ كودي',onclick:function(){navigator.clipboard.writeText(AUI.code).then(function(){msg.textContent='اتنسخ.';msg.className='zcgmsg'},function(){})}}));
 var ci=h('input',{type:'text',maxlength:'8',placeholder:'كود صاحبك',autocapitalize:'characters'});sh.appendChild(ci);
 sh.appendChild(h('button',{class:'btn',type:'button',text:'ابعت طلب صداقة',onclick:function(){var v=(ci.value||'').trim();if(!v){msg.textContent='اكتب الكود الأول.';msg.className='zcgmsg err';return}rpc('friend_request',{p_code:v}).then(function(x){msg.textContent=x.ok?sbMsgOf(x.j):'مقدرتش أبعت الطلب.';msg.className='zcgmsg'+(x.ok?'':' err');friendsLoad()})}}));
 sh.appendChild(msg);sh.appendChild(h('button',{type:'button',class:'zcgbtn gh',text:'قفل',onclick:close}));ov.appendChild(sh);document.body.appendChild(ov)}
function zFrPanel(){var s=h('div',{class:'zfp'});var fr=AUI.fr||[],inc=fr.filter(function(f){return f.kind==='incoming'}),out=fr.filter(function(f){return f.kind==='outgoing'}),ff=fr.filter(function(f){return f.kind==='friend'});
 if(inc.length||out.length){var r=h('div',{class:'zreq'});r.appendChild(h('p',{class:'zsh',text:'الطلبات ('+AR(inc.length+out.length)+')'}));
  inc.forEach(function(f){r.appendChild(h('div',{class:'zfrow'},zAv(f.avatar,f.nick),h('div',{class:'zfi'},h('b',{text:f.nick}),h('small',{text:'عايز يضيفك'})),h('button',{class:'btn sm',type:'button',text:'قبول',onclick:function(){rpc('friend_respond',{p_id:f.id,p_accept:true}).then(friendsLoad)}}),h('button',{class:'btn ghost sm',type:'button',text:'رفض',onclick:function(){rpc('friend_respond',{p_id:f.id,p_accept:false}).then(friendsLoad)}})))});
  out.forEach(function(f){r.appendChild(h('div',{class:'zfrow'},zAv(f.avatar,f.nick),h('div',{class:'zfi'},h('b',{text:f.nick}),h('small',{text:'مستني الرد'})),h('button',{class:'btn ghost sm',type:'button',text:'إلغاء',onclick:function(){rpc('friend_remove',{p_id:f.id}).then(friendsLoad)}})))});s.appendChild(r)}
 if(!ff.length)s.appendChild(h('p',{class:'sub zfempty',text:'لسه معندكش أصحاب. دوس + فوق وضيف صاحب بكوده، وبعدين تتشاتوا وتتحدوا بعض.'}));
 ff.forEach(function(f){var ex=[];if(f.streak!==null&&f.streak>0)ex.push('🔥'+AR(f.streak));if(f.fin_today===true)ex.push('خلّص النهارده ✓');
  s.appendChild(h('div',{class:'zfrow'},zAv(f.avatar,f.nick),h('div',{class:'zfi'},h('b',{text:f.nick}),h('small',{text:ex.length?ex.join(' '):'صاحبك'})),
   h('button',{class:'btn ghost sm chbtn',type:'button','aria-label':'تحدّى '+f.nick,onclick:function(){chgSheet(f)}},ico('trophy',17)),
   h('button',{class:'btn ghost sm chbtn',type:'button','aria-label':'محادثة مع '+f.nick,onclick:function(){chatOpen(f)}},ico('chat',17),' ',(AUI.un&&AUI.un[f.id])?h('b',{class:'chbadge',text:AR(AUI.un[f.id])}):'')))});
 return s}
function zChPanel(){var s=h('div',{class:'zfp'});var l=AUI.chg||[],pend=l.filter(function(g){return g.status==='pending'&&!g.mine}).length,act=l.filter(function(g){return g.status==='active'}).length;
 s.appendChild(h('p',{class:'sub zfempty',text:pend||act?('عندك '+AR(pend)+' تحدّي مستني ردك و'+AR(act)+' شغّال.'):'مفيش تحديات شغّالة دلوقتي. دوس على الكأس جنب اسم صاحبك في «أصحابي» وتحدّاه في مادة.'}));
 s.appendChild(h('button',{type:'button',class:'btn',text:'افتح التحديات'+(AUI.chgN?' ('+AR(AUI.chgN)+')':''),onclick:function(){chgOpen()}}));return s}
function zFriendsView(g){
 if(!LB.on){g.appendChild(zStrip(secLb()));return}
 var fr=AUI.fr||[],ninc=fr.filter(function(f){return f.kind==='incoming'}).length,pan=AUI.fpan||'fr';
 g.appendChild(zLbCard());
 var bar=h('div',{class:'zfbar'});var sg=h('div',{class:'zcgseg',role:'tablist'});[['fr','أصحابي'+(ninc?' ('+AR(ninc)+')':'')],['ch','التحديات'+(AUI.chgN?' ('+AR(AUI.chgN)+')':'')],['gr','المجموعات']].forEach(function(o){var on=pan===o[0];sg.appendChild(h('button',{type:'button',role:'tab','aria-selected':String(on),class:on?'on':'',text:o[1],onclick:function(){AUI.fpan=o[0];render()}}))});
 bar.appendChild(sg);bar.appendChild(h('button',{type:'button',class:'zadd','aria-label':'ضيف صاحب',text:'+',onclick:zAddSheet}));g.appendChild(bar);
 g.appendChild(pan==='ch'?zChPanel():pan==='gr'?zStrip(secGr()):zFrPanel());
 if(AUI.adm)g.appendChild(adminSection())}
function zStrip(x){[].forEach.call(x.querySelectorAll('details.frm'),function(d){d.remove()});return x}
function zSettings(){var o=h('div',{});try{[secLb(),secFr()].forEach(function(x){[].forEach.call(x.querySelectorAll('details.frm'),function(d){o.appendChild(d)})})}catch(e){}return o}
function openFriends(sec){ui.pvk=true;ui.pview='friends';AUI.sec=sec||'fr';setTab('profile')}
function rpc(n,b){return sbAuthed('/rest/v1/rpc/'+n,{method:'POST',body:b||{}})}
function lbArgs(){var l=(S.pts&&S.pts.l)||{},td=dkey(sday()),st=0,d=sday();if(!l['full:'+dkey(d)])d=dayAdd(d,-1);while(l['full:'+dkey(d)]&&st<400){st++;d=dayAdd(d,-1)}
 return {p_nick:boardName()||LB.nick,p_points:ptsTotal(),p_name:((S.profile.name||'').replace(/@/g,'').trim().slice(0,40))||null,p_avatar:LB.av||null,p_streak:st,p_fin:!!l['full:'+td],p_share:LB.share!==false}}
function socialRender(){if(ui.tab==='profile')render()}
function socialLoad(){if(!AU)return;admLoad();if(!PH.me&&LB.on){rpc('get_my_avatar').then(function(x){var r=x.ok&&Array.isArray(x.j)?x.j[0]:null;var d=r&&(r.big||r.small);if(typeof d==='string'&&d.indexOf('data:image/')===0&&!PH.me){PH.me=d;mem['dash-photos.v1']=PH;save('dash-photos.v1',PH);if(r.small)LB.av=r.small;if(typeof r.big==='string')lss('dash-avbig.v1',r.big);save('dash-lb.v1',LB);render()}})}rpc('is_admin').then(function(x){AUI.adm=x.ok&&x.j===true;if(AUI.adm){rpc('admin_board').then(function(y){AUI.ab=y.ok&&Array.isArray(y.j)?y.j:[];socialRender()});rpc('admin_stories').then(function(y){AUI.as=y.ok&&Array.isArray(y.j)?y.j:[];socialRender()})}socialRender()});
 if(!LB.on)return;rpc('my_code').then(function(x){if(x.ok&&typeof x.j==='string')AUI.code=x.j;socialRender()});friendsLoad();
 rpc('get_my_week').then(function(x){if(x.ok&&typeof x.j==='number')AUI.myw=x.j;socialRender()});rpc('ch_week_map').then(function(x){if(x.ok&&x.j&&typeof x.j==='object'){AUI.cw=x.j;socialRender()}});groupsLoad()}
function admLoad(){if(!AU)return;sbAuthed('/rest/v1/admin_messages?select=id,body,created_at&order=created_at.desc&limit=5').then(function(x){if(x.ok&&Array.isArray(x.j)){ADMN=x.j.map(function(m){return {id:m.id,text:m.body,at:m.created_at}});AUI.am=x.j;if(ui.tab==='home'||ui.tab==='profile')render()}})}
function friendsLoad(){rpc('friend_list').then(function(x){AUI.fr=x.ok&&Array.isArray(x.j)?x.j:[];socialRender();chUnread()})}
function groupsLoad(){rpc('group_list').then(function(x){AUI.gr=x.ok&&Array.isArray(x.j)?x.j:[];socialRender()})}
function sbMsgOf(s){return {not_found:'الكود ده مش موجود.',self:'ده كودك انت.',exists:'موجود بالفعل.',limit:'وصلت للحد الأقصى.',full:'المجموعة اتملت.',sent:'الطلب اتبعت.',joined:'دخلت المجموعة.'}[s]||'تمام.'}
function avatarResize(file,cb){var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){var c=document.createElement('canvas'),s=Math.min(im.width,im.height),n=96;c.width=n;c.height=n;c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,n,n);cb(c.toDataURL('image/jpeg',0.7))};im.onerror=function(){cb(null)};im.src=fr.result};fr.onerror=function(){cb(null)};fr.readAsDataURL(file)}
function avSync(cb){if(!PH.me){LB.av=null;save('dash-lb.v1',LB);if(AU&&LB.on)lbPush();if(cb)cb();return}var im=new Image();im.onload=function(){try{var c=document.createElement('canvas'),q=Math.min(im.width,im.height),n=96;c.width=n;c.height=n;c.getContext('2d').drawImage(im,(im.width-q)/2,(im.height-q)/2,q,q,0,0,n,n);LB.av=c.toDataURL('image/jpeg',0.7)}catch(e){}save('dash-lb.v1',LB);if(AU&&LB.on)lbPush();if(cb)cb()};im.onerror=function(){if(cb)cb()};im.src=PH.me}
function boardName(){var n=(S.profile.name||'').trim().slice(0,20);return nickOk(n)===''?n:''}
function autoBoard(){var n=boardName();if(!n||LB.on)return;LB={on:true,nick:n,av:LB.av||null};save('dash-lb.v1',LB);avSync(function(){sbAuthed('/rest/v1/rpc/sync_board',{method:'POST',body:lbArgs()}).then(function(x){if(!x.ok){LB.on=false;save('dash-lb.v1',LB)}lbLoad();render()})})}
var UCOL=['#14233a','#0f766e','#7c3aed','#b45309','#be123c','#1d4ed8'];

function stAuthHd(ct){var hd={apikey:SB.key};if(AU)hd.Authorization='Bearer '+AU.at;if(ct)hd['Content-Type']=ct;return hd}
function stFileDel(p){if(!p||typeof p!=='string')return Promise.resolve();return ensureFresh().then(function(){return fetch(SB.url+'/storage/v1/object/stories/'+p,{method:'DELETE',headers:stAuthHd()}).catch(function(){})})}
function stDelete(id){return rpc('story_delete',{p_id:id}).then(function(x){if(x.ok&&typeof x.j==='string')return stFileDel(x.j).then(function(){return x});return x})}
function stSign(p){return ensureFresh().then(function(){return fetch(SB.url+'/storage/v1/object/sign/stories/'+p,{method:'POST',headers:stAuthHd('application/json'),body:JSON.stringify({expiresIn:3600})}).then(function(r){return r.ok?r.json():null}).then(function(j){return j&&j.signedURL?SB.url+'/storage/v1'+j.signedURL:null}).catch(function(){return null})})}
function stUpload(f,uid,cb){var ext=/webm/.test(f.type)?'webm':/quicktime/.test(f.type)?'mov':'mp4';var p=uid+'/'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+'.'+ext;
 ensureFresh().then(function(){return fetch(SB.url+'/storage/v1/object/stories/'+p,{method:'POST',headers:stAuthHd(f.type||'video/mp4'),body:f})}).then(function(r){cb(r.ok?p:null)},function(){cb(null)})}
function stVideoOk(f,cb){if(f.size>25*1024*1024){cb('الفيديو أكبر من ٢٥ ميجا. اختار فيديو أقصر أو أخف.');return}
 var v=document.createElement('video');v.preload='metadata';var u=URL.createObjectURL(f);var done=false;function fin(m){if(done)return;done=true;URL.revokeObjectURL(u);cb(m)}
 v.onloadedmetadata=function(){fin(v.duration>61?'الفيديو أطول من دقيقة. اقصّه الأول.':null)};v.onerror=function(){fin('الفيديو ده مش شغال. جرب فيديو تاني.')};setTimeout(function(){fin('الفيديو ده مش شغال. جرب فيديو تاني.')},8000);v.src=u}
function stCleanup(){rpc('story_cleanup').then(function(x){if(x.ok&&Array.isArray(x.j))x.j.forEach(function(p){stFileDel(typeof p==='string'?p:(p&&p.story_cleanup)||p&&p.video_path)})})}
function stLoad(force){if(!AU||!LB.on)return;if(!force&&AUI.stT&&Date.now()-AUI.stT<60000)return;AUI.stT=Date.now();if(!AUI.cl){AUI.cl=1;stCleanup()}rpc('story_list').then(function(x){AUI.st2=x.ok&&Array.isArray(x.j)?x.j:[];if(ui.tab==='home'&&!document.getElementById('sv')&&!document.getElementById('ust'))render()})}
function ustGroups(){var g={},o=[];(AUI.st2||[]).forEach(function(r){var k=(r.mine?'~':'')+r.nick;if(!g[k]){g[k]={nick:r.nick,avatar:r.avatar,mine:r.mine,items:[]};o.push(g[k])}g[k].items.push(r)});o.forEach(function(x){x.unseen=x.items.some(function(i){return !i.seen})});return o}
function ustAv(src,nick){return src&&/^data:image\//.test(src)?h('span',{class:'av'},h('img',{src:src,alt:'',draggable:'false'})):h('span',{class:'av',text:(nick||'؟').charAt(0)})}
function ustRow(row){
 var slot=h('button',{class:'st',type:'button',role:'listitem',onclick:function(){if(!AU){ustMsg('القصص','سجّل دخول (من غير إيميل) علشان تنزل قصة لأصحابك وتشوف قصصهم.','سجّل دخول',function(){ui.tab='profile';AUI.mode='in';render()})}else if(!LB.on){ustMsg('القصص','شغّل الليدربورد الأول من تبويب أصدقائي، وضيف أصحابك بكودهم، علشان القصص تشتغل.','روح لأصدقائي',function(){ui.tab='profile';ui.pview='friends';AUI.sec='lb';render()})}else ustCompose()}},
  h('span',{class:'ring seen ustp'},ustAv(PH.me,(S.profile.name||'').trim()||'؟'),h('span',{class:'ustplus',text:'+'})),h('span',{class:'sn',text:'قصتك'}));
 row.appendChild(slot);
 if(AU&&LB.on){stLoad();var gs=ustGroups();gs.sort(function(a,b){return (b.mine?1:0)-(a.mine?1:0)||(b.unseen?1:0)-(a.unseen?1:0)});
  gs.forEach(function(gr,gix){row.appendChild(h('button',{class:'st',type:'button',role:'listitem',onclick:function(){ustView(gs,gix,0)}},h('span',{class:'ring'+(gr.unseen?'':' seen')},ustAv(gr.avatar,gr.nick)),h('span',{class:'sn',text:gr.mine?'قصتي':gr.nick})))})}}
function ustClose(id){var e=document.getElementById(id);if(e)e.remove()}
function ustMsg(t,p,bt,fn){ustClose('ust');var box=h('div',{class:'amod',id:'ust',role:'dialog','aria-modal':'true'}),c=h('div',{class:'acard'});c.appendChild(h('h2',{text:t}));c.appendChild(h('p',{class:'sub',text:p}));
 c.appendChild(h('button',{class:'btn',type:'button',text:bt,onclick:function(){ustClose('ust');fn()}}));c.appendChild(h('button',{class:'btn ghost',type:'button',text:'لاحقًا',onclick:function(){ustClose('ust')}}));box.appendChild(c);document.body.appendChild(box)}
function ustPhoto(file,cb){var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){var w=im.width,hh=im.height,m=Math.max(w,hh),k=Math.min(1,480/m),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(hh*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);var q=.6,d=c.toDataURL('image/jpeg',q);while(d.length>58000&&q>.2){q-=.1;d=c.toDataURL('image/jpeg',q)}cb(d.length<=60000?d:null)};im.onerror=function(){cb(null)};im.src=fr.result};fr.onerror=function(){cb(null)};fr.readAsDataURL(file)}
function ustCompose(){ustClose('ust');var photo=null,video=null,vprev=null,bg=UCOL[0];var box=h('div',{class:'amod',id:'ust',role:'dialog','aria-modal':'true'}),c=h('div',{class:'acard'});
 c.appendChild(h('h2',{text:'قصة جديدة'}));
 var pv=h('div',{class:'ustpv'});var tx=h('textarea',{maxlength:'200',rows:'3',placeholder:'اكتب حاجة قصيرة (اختياري لو ضفت صورة)'});
 function paint(){pv.style.background=(photo||video)?'#000':bg;pv.textContent='';if(video){var vv=h('video',{muted:true,playsinline:true,loop:true,autoplay:true});vv.muted=true;vv.src=vprev;pv.appendChild(vv)}else if(photo){var im=h('img',{alt:'',src:photo});pv.appendChild(im)}else pv.appendChild(h('span',{text:tx.value||'معاينة'}))}
 tx.addEventListener('input',paint);c.appendChild(pv);c.appendChild(tx);
 var sw=h('div',{class:'ustsw'});UCOL.forEach(function(col){sw.appendChild(h('button',{type:'button','aria-label':'لون',style:'background:'+col,onclick:function(){bg=col;paint()}}))});c.appendChild(sw);
 var fv=h('input',{type:'file',accept:'video/*',hidden:true});fv.addEventListener('change',function(){var f=fv.files&&fv.files[0];fv.value='';if(!f)return;stVideoOk(f,function(m){if(m){msg.textContent=m;return}if(vprev)URL.revokeObjectURL(vprev);video=f;vprev=URL.createObjectURL(f);photo=null;msg.textContent='';paint()})});var fi=h('input',{type:'file',accept:'image/*',hidden:true});var msg=h('p',{class:'pmsg',role:'status'});
 fi.addEventListener('change',function(){var f=fi.files&&fi.files[0];if(!f)return;ustPhoto(f,function(d){if(!d){msg.textContent='الصورة دي مش شغالة. جرب صورة تانية.';return}photo=d;video=null;msg.textContent='';paint()})});
 c.appendChild(h('div',{class:'frow'},h('button',{class:'btn ghost sm',type:'button',text:'ضيف صورة',onclick:function(){fi.click()}}),h('button',{class:'btn ghost sm',type:'button',text:'ضيف فيديو',onclick:function(){fv.click()}}),h('button',{class:'btn ghost sm',type:'button',text:'شيل المرفق',onclick:function(){photo=null;video=null;paint()}})));c.appendChild(fi);c.appendChild(fv);c.appendChild(h('p',{class:'sub',text:'الفيديو لحد دقيقة و٢٥ ميجا'}));
 c.appendChild(h('p',{class:'sub',text:'القصة بتظهر لأصدقائك بس لمدة 24 ساعة'}));c.appendChild(msg);
 var go=h('button',{class:'btn',type:'button',text:'انشر',onclick:function(){var b=(tx.value||'').trim();if(!b&&!photo&&!video){msg.textContent='اكتب حاجة أو ضيف صورة أو فيديو.';return}go.disabled=true;function post(vp){rpc('story_post',{p_body:b||null,p_photo:photo,p_bg:(photo||vp)?null:bg,p_video:vp||null}).then(function(x){go.disabled=false;if(!x.ok&&vp)stFileDel(vp);if(x.ok){ustClose('ust');stLoad(true)}else msg.textContent=(x.j&&JSON.stringify(x.j).indexOf('limit')>=0)?(JSON.stringify(x.j).indexOf('video')>=0?'وصلت للحد الأقصى (٢ فيديو). امسح واحد.':'وصلت للحد الأقصى (٥ قصص). امسح واحدة.'):'مقدرتش أنشر. جرب تاني.'})}
  if(video){msg.textContent='بنرفع الفيديو...';stUpload(video,AU.uid||AU.id||(AU.user&&AU.user.id),function(p){if(!p){go.disabled=false;msg.textContent='الرفع فشل. جرب تاني.';return}post(p)})}else post(null)}});
 c.appendChild(go);c.appendChild(h('button',{class:'btn ghost',type:'button',text:'إلغاء',onclick:function(){ustClose('ust')}}));box.appendChild(c);document.body.appendChild(box);paint()}
function ustView(gs,gi,ii){ustClose('ust');ui.nopen=false;var gr=gs[gi],i=ii||0;var box=h('div',{class:'sv',id:'ust',role:'dialog','aria-modal':'true'});
 function go(dg,di){var g=gi+dg,k=i+di;if(di>0&&i>=gr.items.length-1){if(gi<gs.length-1)ustView(gs,gi+1,0);else{ustClose('ust');render()}return}if(di<0&&i<=0){if(gi>0)ustView(gs,gi-1,gs[gi-1].items.length-1);return}i=k;draw()}
 function draw(){box.textContent='';var it=gr.items[i],c=h('div',{class:'svc ustv'});
  var bars=h('div',{class:'sbars'});gr.items.forEach(function(_,k){bars.appendChild(h('i',{class:k<=i?'on':''}))});c.appendChild(bars);
  c.appendChild(h('div',{class:'shead'},h('span',{class:'ring seen'},ustAv(gr.avatar,gr.nick)),h('div',{},h('strong',{text:gr.mine?'قصتي':gr.nick}),h('span',{class:'sub',text:new Date(it.created_at).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})})),h('button',{class:'x',type:'button','aria-label':'اقفل',text:'✕',onclick:function(e){e.stopPropagation();ustClose('ust');render()}})));
  var body=h('div',{class:'ustpv big'});if(it.video_path){body.style.background='#000';var vd=h('video',{playsinline:true,autoplay:true,muted:true});vd.muted=true;vd.setAttribute('playsinline','');vd.addEventListener('ended',function(){go(0,1)});body.appendChild(vd);stSign(it.video_path).then(function(u){if(!u){body.appendChild(h('span',{style:'width:100%;text-align:center;color:#fff',text:'مقدرتش أحمّل الفيديو'}));return}vd.src=u;var p=vd.play();if(p&&p.catch)p.catch(function(){})});var mt=h('button',{class:'btn ghost sm vmute',type:'button',text:'🔇 اضغط للصوت',onclick:function(e){e.stopPropagation();vd.muted=!vd.muted;mt.textContent=vd.muted?'🔇 اضغط للصوت':'🔊 الصوت شغال'}});body.appendChild(mt);if(it.body)body.appendChild(h('p',{class:'ustcap',text:it.body}))}else if(it.photo){body.style.background='#000';body.appendChild(h('img',{alt:'',src:it.photo}));if(it.body)body.appendChild(h('p',{class:'ustcap',text:it.body}))}else{body.style.background=it.bg||UCOL[0];body.appendChild(h('span',{text:it.body||''}))}c.appendChild(body);
  if(gr.mine)c.appendChild(h('button',{class:'btn ghost dng',type:'button',text:'امسح القصة دي',onclick:function(e){e.stopPropagation();if(!confirm('تمسح القصة؟'))return;stDelete(it.id).then(function(){ustClose('ust');stLoad(true);render()})}}));
  var sx=0,sy=0,dn=false,t0=0;
  c.addEventListener('pointerdown',function(e){dn=true;sx=e.clientX;sy=e.clientY;t0=Date.now()});
  c.addEventListener('pointerup',function(e){if(!dn)return;dn=false;if(e.target.closest&&e.target.closest('button'))return;var dx=e.clientX-sx,dy=e.clientY-sy;
   if(dy>90&&Math.abs(dy)>Math.abs(dx)){ustClose('ust');render();return}
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){if(dx>0)go(0,1);else go(0,-1);return}
   if(Math.abs(dx)<12&&Math.abs(dy)<12&&Date.now()-t0<400){var r=c.getBoundingClientRect();if(e.clientX-r.left<r.width/2)go(0,1);else go(0,-1)}});
  box.appendChild(c);
  if(!gr.mine&&!it.seen){it.seen=true;rpc('story_seen',{p_id:it.id})}}
 draw();document.body.appendChild(box)}


function lsg(k,d){try{var v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function chLoadAcc(){var a=lsg('dash-fracc.v1',[]);return Array.isArray(a)?a:[]}
function nRefresh(){if(document.getElementById('chat')||document.getElementById('chats')||document.getElementById('ust')||document.getElementById('sv'))return;var a=document.activeElement;if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'))return;if(ui.tab==='home'||ui.tab==='profile')render()}
function frPoll(){if(!AU||!LB.on)return;rpc('friend_list').then(function(x){if(!x.ok||!Array.isArray(x.j))return;var old=JSON.stringify(AUI.fr||[]);AUI.fr=x.j;var base=lsg('dash-frout.v1',null),outs=x.j.filter(function(f){return f.kind==='outgoing'}).map(function(f){return f.id});
  if(Array.isArray(base)){var acc=chLoadAcc(),ch=false;x.j.forEach(function(f){if(f.kind==='friend'&&base.indexOf(f.id)>=0&&!acc.some(function(a){return a.id===f.id})){acc.push({id:f.id,nick:f.nick});ch=true}});if(ch)lss('dash-fracc.v1',acc.slice(-5))}
  lss('dash-frout.v1',outs);if(old!==JSON.stringify(x.j))nRefresh()})}
function gUnread(){if(!AU||!LB.on)return;rpc('gchat_unread').then(function(x){if(!x.ok||!Array.isArray(x.j))return;var m={};x.j.forEach(function(r){m[r.group_id]=r});var a=JSON.stringify(AUI.gun||{}),b2=JSON.stringify(m);AUI.gun=m;if(a!==b2)nRefresh()})}
function chUnread(){if(!AU||!LB.on)return;gUnread();chgLoad();rpc('chat_unread').then(function(x){if(!x.ok||!Array.isArray(x.j))return;var m={};x.j.forEach(function(r){m[r.friendship_id]=Number(r.n)});var a=JSON.stringify(AUI.un||{}),b=JSON.stringify(m);AUI.un=m;if(a!==b)nRefresh()})}
function chTotal(){var t=AUI.chgN||0,u=AUI.un||{};for(var k in u)if(!chHas('mute','f'+k))t+=u[k];var g=AUI.gun||{};for(var j in g)if(!chHas('mute','g'+j))t+=Number(g[j].n)||0;return t}


function avBigMake(src,w,hh){try{var sq=Math.min(w,hh),n=Math.min(1024,sq),c=document.createElement('canvas');c.width=n;c.height=n;c.getContext('2d').drawImage(src,(w-sq)/2,(hh-sq)/2,sq,sq,0,0,n,n);var q=.88,d=c.toDataURL('image/jpeg',q);while(d.length>333000&&q>.4){q-=.08;d=c.toDataURL('image/jpeg',q)}if(d.length>333000){lss('dash-avbig.v1',null);return}lss('dash-avbig.v1',d);setTimeout(bigPush,2500)}catch(e){}}
function bigPush(){if(!AU||!LB.on)return;var d=lsg('dash-avbig.v1',null);rpc('set_avatar_big',{p_big:(typeof d==='string'&&PH.me)?d:null})}
function avZoom(t){var old=document.getElementById('avv');if(old)old.remove();var im=t.tagName==='IMG'?t:(t.querySelector&&t.querySelector('img')),fr=h('div',{class:'avfr'}),nick=t.getAttribute&&t.getAttribute('data-nick'),own=!nick||t.matches('.pav,.meav');
 var pic=null;if(im&&im.getAttribute('src')){pic=h('img',{alt:'',src:im.getAttribute('src')});fr.appendChild(pic)}else{fr.classList.add('lt');fr.appendChild(h('span',{text:(t.textContent||'؟').trim().charAt(0)||'؟'}))}
 var o=h('div',{class:'avv',id:'avv',role:'dialog','aria-modal':'true',onclick:function(){o.remove()}},fr,h('button',{class:'x',type:'button','aria-label':'اقفل',text:'✕',onclick:function(e){e.stopPropagation();o.remove()}}));document.body.appendChild(o);
 if(pic){if(own){var b=lsg('dash-avbig.v1',null);if(typeof b==='string'&&PH.me)pic.src=b}else if(AU){rpc('get_avatar_big',{p_nick:nick}).then(function(x){if(x.ok&&typeof x.j==='string'&&x.j.indexOf('data:image/')===0&&pic.parentNode)pic.src=x.j})}}}
document.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('img.lba,span.lba,img.meav,span.pav');if(!t||t.closest('.st,.ring,.shead,.avv,.chtop'))return;e.preventDefault();e.stopPropagation();avZoom(t)},true);
function chFileDel(p){if(!p||typeof p!=='string')return Promise.resolve();return ensureFresh().then(function(){return fetch(SB.url+'/storage/v1/object/chat/'+p,{method:'DELETE',headers:stAuthHd()}).catch(function(){})})}
function chPurge(fid){if(!AU||!AU.uid)return Promise.resolve();return ensureFresh().then(function(){return fetch(SB.url+'/storage/v1/object/list/chat',{method:'POST',headers:stAuthHd('application/json'),body:JSON.stringify({prefix:fid+'/'+AU.uid,limit:200})}).then(function(r){return r.ok?r.json():[]}).then(function(a){return Promise.all((a||[]).map(function(o){return chFileDel(fid+'/'+AU.uid+'/'+o.name)}))}).catch(function(){})})}
function chResize(f,cb){var u=URL.createObjectURL(f),im=new Image();im.onload=function(){URL.revokeObjectURL(u);var w=im.naturalWidth,hh=im.naturalHeight,k=Math.min(1,1280/Math.max(w,hh));var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(hh*k));var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
  var q=.82;function t(){c.toBlob(function(b){if(!b){cb(null);return}if(b.size>900*1024&&q>.4){q-=.12;t();return}cb(b.size>1000*1024?null:b)},'image/jpeg',q)}t()};im.onerror=function(){URL.revokeObjectURL(u);cb(null)};im.src=u}
function chSign(p){AUI.cu=AUI.cu||{};var c=AUI.cu[p];if(c&&c.e>Date.now())return Promise.resolve(c.u);return ensureFresh().then(function(){return fetch(SB.url+'/storage/v1/object/sign/chat/'+p,{method:'POST',headers:stAuthHd('application/json'),body:JSON.stringify({expiresIn:3600})}).then(function(r){return r.ok?r.json():null}).then(function(j){if(!j||!j.signedURL)return null;var u=SB.url+'/storage/v1'+j.signedURL;AUI.cu[p]={u:u,e:Date.now()+3000*1000};return u}).catch(function(){return null})})}
function chImgView(u){var o=h('div',{class:'chimgv',id:'chimgv',role:'dialog','aria-modal':'true',onclick:function(){o.remove()}},h('img',{alt:'',src:u}),h('button',{class:'x',type:'button','aria-label':'اقفل',text:'✕',onclick:function(e){e.stopPropagation();o.remove()}}));document.body.appendChild(o)}
var ICO={trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',chk2:'<path d="M5 12.5l4.5 4.5L19 7"/>',chv:'<path d="M15 6l-6 6 6 6"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',pin:'<path d="M12 17v5"/><path d="M9 3h6l-1 6 3 3v2H7v-2l3-3z"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',bellOff:'<path d="M8.7 3A6 6 0 0 1 18 8c0 2.6.4 4.4.9 5.6"/><path d="M17 17H3s3-1 3-9c0-.7.1-1.3.3-1.9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/><path d="M2 2l20 20"/>',reply:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v3"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',trash:'<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',send:'<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.4c2.2.7 3.5 2.6 3.5 5.6"/>',plus:'<path d="M12 5v14M5 12h14"/>',video:'<rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10l5-3v10l-5-3z"/>',play:'<path d="M8 5l11 7-11 7z"/>',chat:'<path d="M20 12a8 8 0 0 1-11.7 7.1L4 20l1-4.1A8 8 0 1 1 20 12z"/>',down:'<path d="M6 9l6 6 6-6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7"/>',image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-9 9"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',block:'<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4"/>'};
function ico(n,z){var e=document.createElement('span');e.className='ico';z=z||20;e.style.cssText='display:inline-flex;width:'+z+'px;height:'+z+'px;vertical-align:middle';e.innerHTML='<svg viewBox="0 0 24 24" width="'+z+'" height="'+z+'" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICO[n]||'')+'</svg>';return e}
function icoSet(b,n,z){b.textContent='';b.appendChild(ico(n,z))}
function chPrefs(){var p=lsg('dash-chprefs.v1',{pin:[],mute:[]});if(!p||!Array.isArray(p.pin))p={pin:[],mute:[]};if(!Array.isArray(p.mute))p.mute=[];return p}
function chHas(l,k){return chPrefs()[l].indexOf(k)>=0}
function chTog(l,k){var p=chPrefs(),i=p[l].indexOf(k);if(i>=0)p[l].splice(i,1);else p[l].push(k);lss('dash-chprefs.v1',p);return i<0}
var chT=null;
function chatClose(fast){if(window.__recStop)window.__recStop();if(window.__va){try{window.__va.pause()}catch(e){}window.__va=null}var iv=document.getElementById('chimgv');if(iv)iv.remove();var e=document.getElementById('chat');if(e){if(fast===true)e.remove();else{e.removeAttribute('id');e.classList.add('out');setTimeout(function(){e.remove()},200)}}if(chT){clearInterval(chT);chT=null}chUnread();if(fast!==true&&document.getElementById('chats')&&window.__chl)window.__chl()}
function chatOpen(f){var G=!!f.group,PK=(G?'g':'f')+f.id;function rq(n,a){if(G&&/^chat_(send|list|mark|delete)$/.test(n)){n='g'+n;if(a&&a.p_fid!==undefined){a=Object.assign({},a);a.p_gid=a.p_fid;delete a.p_fid}}return rpc(n,a)}chatClose(true);ui.nopen=false;var ids='',box=h('div',{class:'chat',id:'chat',role:'dialog','aria-modal':'true'});
 var top=h('div',{class:'chtop'},h('button',{class:'x',type:'button','aria-label':'رجوع',text:'→',onclick:function(){chatClose()}}),f.avatar&&/^data:image\//.test(f.avatar)?h('img',{class:'lba',alt:'',src:f.avatar,'data-nick':f.nick}):h('span',{class:'lba ini',text:(f.nick||'؟').charAt(0)}),h('div',{class:'chwho'},h('strong',{text:f.nick}),h('small',{text:G?('جروب - '+AR(f.members||0)+' أعضاء'):'صاحبك · محادثة خاصة'})),h('button',{class:'chhb',type:'button','aria-label':'بحث',onclick:function(){togSearch()}},ico('search',19)),h('button',{class:'chhb'+(chHas('pin',PK)?' on':''),type:'button',id:'chpin','aria-label':'تثبيت',onclick:function(){var on=chTog('pin',PK);this.classList.toggle('on',on);err.textContent=on?'المحادثة اتثبتت فوق':'اتشال التثبيت'}},ico('pin',19)),h('button',{class:'chhb',id:'chmute','aria-label':'كتم',type:'button',onclick:function(){var on=chTog('mute',PK);icoSet(this,on?'bellOff':'bell',19);this.classList.toggle('on',on);err.textContent=on?'اتكتمت: مفيش عداد ولا إشعار ليها':'اتفعلت الإشعارات'}},ico(chHas('mute',PK)?'bellOff':'bell',19)));
var LR=[];
 var avt=top.querySelector('.lba'),wh=top.querySelector('.chwho');[avt,wh].forEach(function(x){if(x){x.style.cursor='pointer';x.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();profOpen()})}});
 var list=h('div',{class:'chlist'}),note=h('p',{class:'chnote',text:G?'الرسايل بتتخزن في السيرفر ومحدش يقراها غير أعضاء الجروب':'الرسايل بتتخزن في السيرفر ومحدش يقراها غير إنتو الاتنين'});
 var ta=h('textarea',{rows:'1',maxlength:'500',placeholder:'اكتب رسالة...','aria-label':'رسالة'}),err=h('p',{class:'pmsg',role:'status'});
 var send=h('button',{class:'btn chsend',type:'button','aria-label':'ابعت'},ico('send',20));var rep=null,qbar=h('div',{class:'chrep'});function setRep(m){rep=m?{id:m.id,mine:m.mine,nick:m.nick,body:m.body||'',img:!!m.image_path}:null;qbar.textContent='';if(!rep)return;qbar.appendChild(h('div',{class:'chq2'},h('b',{text:rep.mine?'أنت':(rep.nick||f.nick)}),h('span',{text:rep.body||'صورة'})));qbar.appendChild(h('button',{type:'button',class:'x','aria-label':'الغي الرد',text:'✕',onclick:function(){setRep(null)}}));ta.focus()}function swp(b,m){var sx=0,sy=0,dx=0,dn=false,hz=false,lp=0;b.style.touchAction='pan-y';b.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('button,.chv,img'))return;dn=true;hz=false;sx=e.clientX;sy=e.clientY;dx=0;clearTimeout(lp);lp=setTimeout(function(){if(dn&&!hz&&Math.abs(dx)<8){dn=false;b.style.transform='';menuOpen(m,b)}},480)});b.addEventListener('contextmenu',function(e){e.preventDefault();clearTimeout(lp);menuOpen(m,b)});b.addEventListener('pointermove',function(e){if(!dn)return;var x=e.clientX-sx,y=e.clientY-sy;if(Math.abs(y)>10)clearTimeout(lp);if(!hz&&Math.abs(x)>12&&Math.abs(x)>Math.abs(y)*1.5)hz=true;if(hz){dx=Math.max(-70,Math.min(70,x));b.style.transform='translateX('+dx+'px)'}});function end(){clearTimeout(lp);if(!dn)return;dn=false;b.style.transform='';if(hz&&Math.abs(dx)>=55)setRep(m);hz=false}b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);b.addEventListener('pointerleave',end)}var pimg=null,pu=null,chip=h('div',{class:'chchip'});var fi=h('input',{type:'file',accept:'image/*',hidden:true});var cam=h('button',{class:'btn ghost chcam',type:'button','aria-label':'إرفاق',onclick:function(){attachOpen()}},ico('plus',24));var pvid=null,fcam=h('input',{type:'file',accept:'image/*',capture:'environment',hidden:true}),fv=h('input',{type:'file',accept:'video/mp4,video/quicktime,video/*',hidden:true}),fvc=h('input',{type:'file',accept:'video/*',capture:'environment',hidden:true});
 function fmtMB(n){return AR((n/1048576).toFixed(1).replace('.','٫'))+' ميجا'}
 function pchip(){chip.textContent='';if(pvid){var vv=h('video',{muted:true,playsinline:true,preload:'metadata',src:pvid.url+'#t=0.1'});chip.appendChild(vv);chip.appendChild(h('span',{class:'chvl'},h('b',{text:'فيديو'}),h('small',{text:fmtD(pvid.dur)+' - '+fmtMB(pvid.file.size)})));chip.appendChild(h('button',{class:'btn ghost sm',type:'button',text:'شيل الفيديو',onclick:function(){try{URL.revokeObjectURL(pvid.url)}catch(e){}pvid=null;pchip();vsync()}}));return}
  if(!pimg)return;var im=h('img',{alt:'',src:pu});chip.appendChild(im);chip.appendChild(h('button',{class:'btn ghost sm',type:'button',text:'شيل الصورة',onclick:function(){if(pu)URL.revokeObjectURL(pu);pimg=null;pu=null;pchip()}}))}
 function pickImg(inp){var f=inp.files&&inp.files[0];inp.value='';if(!f)return;err.textContent='';if(pvid){try{URL.revokeObjectURL(pvid.url)}catch(e){}pvid=null}chResize(f,function(b){if(!b){err.textContent='الصورة دي مش شغالة أو كبيرة. جرب صورة تانية.';return}if(pu)URL.revokeObjectURL(pu);pimg=b;pu=URL.createObjectURL(b);pchip()})}
 fi.addEventListener('change',function(){pickImg(fi)});fcam.addEventListener('change',function(){pickImg(fcam)});
 var VMAX=12*1048576,DMAX=60;
 function pickVid(inp){var f=inp.files&&inp.files[0];inp.value='';if(!f)return;err.textContent='';
  if(!/^video\/(mp4|quicktime)$/.test(f.type)&&!/\.(mp4|mov|m4v)$/i.test(f.name||'')){err.textContent='نوع الفيديو ده مش مدعوم. استخدم فيديو MP4.';return}
  if(f.size>VMAX){err.textContent='الفيديو كبير ('+fmtMB(f.size)+'). الحد الأقصى ١٢ ميجا ودقيقة واحدة. قصّره أو صوّر بجودة أقل.';return}
  var u=URL.createObjectURL(f),v=document.createElement('video');v.preload='metadata';v.muted=true;
  v.onloadedmetadata=function(){var d=Math.round(v.duration||0);if(!d||!isFinite(d)){URL.revokeObjectURL(u);err.textContent='مش قادر أقرا الفيديو ده. جرب فيديو MP4 تاني.';return}if(d>DMAX){URL.revokeObjectURL(u);err.textContent='الفيديو طويل ('+fmtD(d)+'). الحد الأقصى دقيقة واحدة.';return}
   if(pu){URL.revokeObjectURL(pu);pu=null}pimg=null;if(pvid){try{URL.revokeObjectURL(pvid.url)}catch(e){}}pvid={file:f,dur:d,url:u};pchip();vsync()};
  v.onerror=function(){URL.revokeObjectURL(u);err.textContent='الفيديو ده مش شغال على المتصفح. جرب فيديو MP4 تاني.'};v.src=u}
 fv.addEventListener('change',function(){pickVid(fv)});fvc.addEventListener('change',function(){pickVid(fvc)});
 function vidSend(b){var d=pvid.dur,file=pvid.file,path=(G?'g':'')+f.id+'/'+AU.uid+'/'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+'_'+Math.min(d,60)+'.mp4';
  err.textContent='بنرفع الفيديو... ٠٪';ensureFresh().then(function(){var x=new XMLHttpRequest();x.open('POST',SB.url+'/storage/v1/object/chat/'+path);var hd=stAuthHd('video/mp4');for(var k in hd)x.setRequestHeader(k,hd[k]);
   x.upload.onprogress=function(e){if(e.lengthComputable)err.textContent='بنرفع الفيديو... '+AR(Math.round(e.loaded*100/e.total))+'٪'};
   x.onerror=function(){send.disabled=false;err.textContent='رفع الفيديو فشل. جرب تاني.'};x.ontimeout=x.onerror;x.timeout=180000;
   x.onload=function(){if(x.status<200||x.status>=300){send.disabled=false;err.textContent='رفع الفيديو فشل. جرب تاني.';return}rq('chat_send',{p_fid:f.id,p_body:b,p_image:path,p_reply:rep?rep.id:null}).then(function(r){fin(r,path)})};x.send(file)})}
 function attachOpen(){menuClose();var sh=h('div',{class:'chmenu chatt'});function it(ic,tx,fn){sh.appendChild(h('button',{type:'button',class:'cmi',onclick:function(){menuClose();fn()}},h('span',{},ico(ic,22)),h('b',{text:tx})))}
  sh.appendChild(h('div',{class:'chgrab'}));it('camera','صوّر صورة',function(){fcam.click()});it('image','صورة من المعرض',function(){fi.click()});it('video','فيديو من المعرض',function(){fv.click()});it('video','صوّر فيديو',function(){fvc.click()});it('mic','رسالة صوتية',function(){recStart()});
  sh.appendChild(h('p',{class:'chlim',text:'الفيديو: MP4، لحد دقيقة و١٢ ميجا. بيتخزن على السيرفر وأعضاء المحادثة بس يقدروا يشوفوه.'}));
  menuEl=h('div',{class:'chmov',onclick:function(e){if(e.target===menuEl)menuClose()}},sh);box.appendChild(menuEl)}
 var mic=h('button',{class:'chmic',type:'button','aria-label':'سجّل رسالة صوتية'}),rec=h('div',{class:'chrec'}),MR=null,chunks=[],rtm=null,rst=0,rcancel=false,rmime='',raf=0,rctx=null,rbars=[];rec.style.display='none';
 var rcan=h('button',{class:'rcan',type:'button','aria-label':'الغي التسجيل'}),rdot=h('i',{class:'rdot'}),rtime=h('b',{class:'rtime',text:'٠:٠٠'}),rvz=h('div',{class:'rvz'}),rsend=h('button',{class:'chsend rsend',type:'button','aria-label':'ابعت التسجيل'});
 for(var q=0;q<28;q++){var bb=h('i',{});rbars.push(bb);rvz.appendChild(bb)}
 rec.appendChild(rcan);rec.appendChild(rdot);rec.appendChild(rtime);rec.appendChild(rvz);rec.appendChild(rsend);
 function vsync(){var has=!!((ta.value||'').trim()||pimg||pvid);send.style.display=has?'':'none';mic.style.display=has?'none':''}
 ta.addEventListener('input',vsync);['keyup','change','compositionend','paste','cut'].forEach(function(ev2){ta.addEventListener(ev2,function(){setTimeout(vsync,0)})});[send,mic].forEach(function(bt){bt.addEventListener('mousedown',function(e){e.preventDefault()})});try{new MutationObserver(vsync).observe(chip,{childList:true})}catch(e){}
 function recUI(on){rec.style.display=on?'flex':'none';[cam,ta,send,mic].forEach(function(x){x.style.display=on?'none':''});if(!on)vsync()}
 function recStop(cancel){rcancel=!!cancel;clearInterval(rtm);if(MR&&MR.state!=='inactive'){try{MR.stop()}catch(e){}}else recUI(false)}
 window.__recStop=function(){rcancel=true;if(MR&&MR.state!=='inactive'){try{MR.stop()}catch(e){}}clearInterval(rtm);window.__recStop=null};
 function vizStop(){cancelAnimationFrame(raf);try{if(rctx)rctx.close()}catch(e){}rctx=null}
 function viz(st){try{var AC2=window.AudioContext||window.webkitAudioContext;rctx=new AC2();var an=rctx.createAnalyser();an.fftSize=256;rctx.createMediaStreamSource(st).connect(an);var d=new Uint8Array(an.frequencyBinCount),hist=[];(function lp(){an.getByteTimeDomainData(d);var mx=0;for(var i=0;i<d.length;i++){var v=Math.abs(d[i]-128);if(v>mx)mx=v}hist.push(Math.min(1,mx/70));if(hist.length>rbars.length)hist.shift();rbars.forEach(function(b,i){var v=hist[i-(rbars.length-hist.length)];b.style.height=(4+(v||0)*22)+'px'});raf=requestAnimationFrame(lp)})()}catch(e){}}
 function tick(){var sec=Math.floor((Date.now()-rst)/1000);rtime.textContent=AR(Math.floor(sec/60))+':'+AR(('0'+(sec%60)).slice(-2));if(sec>=120)recStop(false)}
 var perm=h('div',{class:'chperm'});perm.style.display='none';
 function permShow(t,sub,btn,fn){perm.textContent='';perm.appendChild(h('div',{class:'cpm'},h('b',{text:t}),h('small',{text:sub})));var row=h('div',{class:'cpb'});if(btn)row.appendChild(h('button',{type:'button',class:'cpgo',text:btn,onclick:function(){perm.style.display='none';fn()}}));row.appendChild(h('button',{type:'button',class:'cpx',text:'إغلاق',onclick:function(){perm.style.display='none'}}));perm.appendChild(row);perm.style.display='flex'}
 function recStart(){err.textContent='';perm.style.display='none';if(!navigator.mediaDevices||!window.MediaRecorder||!navigator.mediaDevices.getUserMedia){permShow('التسجيل الصوتي مش مدعوم','جرب تفتح اللينك من كروم أو سفاري محدّث.');return}
  var go=function(st0){if(st0==='denied'){permShow('المايك مقفول','فعّله من إعدادات الموقع: اضغط على القفل 🔒 جنب اللينك > الأذونات > الميكروفون > سماح. وبعدين جرب تاني.','جرب تاني',recStart);return}
   var seen=false;try{seen=localStorage.getItem('dash-micexp')==='1'}catch(e){}
   if(st0==='prompt'&&!seen){permShow('الشات محتاج المايك','علشان تبعت رسالة صوتية لصاحبك لازم تسمح بالمايك. المتصفح هيسألك مرة واحدة، دوس "سماح". التسجيل مش بيبدأ غير لما تدوس.','اسمح بالمايك',function(){try{localStorage.setItem('dash-micexp','1')}catch(e){}doRec()});return}
   doRec()};
  try{navigator.permissions.query({name:'microphone'}).then(function(r){go(r.state)},function(){go('unknown')})}catch(e){go('unknown')}}
 function doRec(){
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){var mt='';['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'].some(function(t){if(MediaRecorder.isTypeSupported(t)){mt=t;return true}});
   try{MR=new MediaRecorder(st,mt?{mimeType:mt,audioBitsPerSecond:24000}:{audioBitsPerSecond:24000})}catch(e){st.getTracks().forEach(function(t){t.stop()});permShow('التسجيل الصوتي مش مدعوم','جرب تفتح اللينك من كروم أو سفاري محدّث.');return}
   rmime=(MR.mimeType||mt||'audio/webm').split(';')[0];chunks=[];MR.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
   MR.onstop=function(){st.getTracks().forEach(function(t){t.stop()});vizStop();clearInterval(rtm);var dur=Math.max(1,Math.round((Date.now()-rst)/1000));recUI(false);if(rcancel||!chunks.length||!document.getElementById('chat'))return;vSend(new Blob(chunks,{type:rmime}),dur)};
   rcancel=false;rst=Date.now();rtime.textContent='٠:٠٠';MR.start();recUI(true);viz(st);rtm=setInterval(tick,250);window.__recStop=function(){rcancel=true;if(MR&&MR.state!=='inactive'){try{MR.stop()}catch(e){}}clearInterval(rtm);window.__recStop=null}
  }).catch(function(e){var n=e&&e.name;if(n==='NotFoundError'||n==='OverconstrainedError')permShow('مفيش مايك','مش لاقي ميكروفون على الجهاز.');else if(n==='NotReadableError')permShow('المايك مشغول','اقفل أي تطبيق تاني بيستخدم المايك وجرب تاني.','جرب تاني',recStart);else permShow('مفيش إذن للمايك','لازم تدوس "سماح" علشان تسجّل. لو مش بيظهر السؤال، فعّل المايك من إعدادات الموقع أو التطبيق.','جرب تاني',recStart)})}
 function vSend(blob,dur){if(blob.size>900000){err.textContent='التسجيل كبير. سجّل رسالة أقصر.';return}var ext=/mp4/.test(rmime)?'m4a':/ogg/.test(rmime)?'ogg':'webm';var path=(G?'g':'')+f.id+'/'+AU.uid+'/'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+'_'+Math.min(dur,120)+'.'+ext;err.textContent='بنبعت التسجيل...';
  ensureFresh().then(function(){return fetch(SB.url+'/storage/v1/object/chat/'+path,{method:'POST',headers:stAuthHd(rmime),body:blob})}).then(function(r){if(!r.ok){err.textContent='رفع التسجيل فشل. جرب تاني.';return}rq('chat_send',{p_fid:f.id,p_body:'',p_image:path,p_reply:rep?rep.id:null}).then(function(x){fin(x,path)})},function(){err.textContent='رفع التسجيل فشل. جرب تاني.'})}
 mic.addEventListener('click',recStart);rcan.addEventListener('click',function(){recStop(true)});rsend.addEventListener('click',function(){recStop(false)});
 function fmtD(n){n=Math.max(0,Math.round(n||0));return AR(Math.floor(n/60))+':'+AR(('0'+(n%60)).slice(-2))}
 function mkVoice(path){var dur=Number((path.match(/_(\d+)\./)||[0,0])[1])||0,w=h('div',{class:'chv'}),pb=h('button',{class:'vplay',type:'button','aria-label':'شغّل'}),wv=h('div',{class:'vwave'}),dl=h('span',{class:'vdur',text:fmtD(dur)}),bars=[],sd=0;for(var i=0;i<path.length;i++)sd=(sd*31+path.charCodeAt(i))>>>0;
  for(var k=0;k<32;k++){sd=(sd*1103515245+12345)>>>0;var hh=5+((sd>>>8)%100)/100*19;var bi=h('i',{});bi.style.height=hh+'px';bars.push(bi);wv.appendChild(bi)}
  var au=null;function prog(r){var n=Math.round(r*bars.length);bars.forEach(function(b,i){b.classList.toggle('on',i<n)})}
  function setP(on){pb.classList.toggle('pl',on);pb.setAttribute('aria-label',on?'وقّف':'شغّل')}
  function ensure(){if(au)return Promise.resolve(au);return chSign(path).then(function(u){if(!u){dl.textContent='مش متاح';return null}au=new Audio(u);au.preload='auto';au.addEventListener('timeupdate',function(){var d=au.duration&&isFinite(au.duration)?au.duration:dur;if(d)prog(au.currentTime/d);dl.textContent=fmtD(au.paused&&au.currentTime===0?(d||dur):au.currentTime)});au.addEventListener('ended',function(){setP(false);prog(0);dl.textContent=fmtD(dur);window.__va=null});au.addEventListener('pause',function(){setP(false)});au.addEventListener('play',function(){setP(true)});au.addEventListener('error',function(){dl.textContent='مش بيشتغل';setP(false)});return au})}
  pb.addEventListener('click',function(){ensure().then(function(a){if(!a)return;if(a.paused){if(window.__va&&window.__va!==a){try{window.__va.pause()}catch(e){}}window.__va=a;var pr=a.play();if(pr&&pr.catch)pr.catch(function(){dl.textContent='مش بيشتغل'})}else a.pause()})});
  wv.addEventListener('click',function(e){ensure().then(function(a){if(!a)return;var r=wv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;if(document.documentElement.dir==='rtl'||getComputedStyle(wv).direction==='rtl')x=1-x;var d=a.duration&&isFinite(a.duration)?a.duration:dur;if(d){a.currentTime=Math.max(0,Math.min(d,x*d));prog(a.currentTime/d)}})});
  w.appendChild(pb);w.appendChild(wv);w.appendChild(dl);return w}



 function profClose(){var o=box.querySelector('.chprof');if(o)o.remove()}
 function syncHdr(){var pb=box.querySelector('#chpin'),mb=box.querySelector('#chmute');if(pb)pb.classList.toggle('on',chHas('pin',PK));if(mb){var mu=chHas('mute',PK);icoSet(mb,mu?'bellOff':'bell',19);mb.classList.toggle('on',mu)}}
 function profOpen(){profClose();menuClose();var ov=h('div',{class:'chprof',role:'dialog','aria-modal':'true'}),sc=h('div',{class:'cpsc'});
  var top2=h('div',{class:'cptop'},h('button',{class:'chhb',type:'button','aria-label':'رجوع',onclick:profClose},ico('close',19)),h('strong',{text:G?'معلومات الجروب':'معلومات الصاحب'}));
  var av=(!G&&f.avatar&&/^data:image\//.test(f.avatar))?h('img',{class:'lba cpbig',alt:'','data-nick':f.nick,src:f.avatar}):h('span',{class:'lba ini cpbig'+(G?' cpg':'')},G?ico('users',54):(f.nick||'؟').charAt(0));
  sc.appendChild(h('div',{class:'cphero'},av,h('h2',{text:f.nick}),h('p',{class:'sub',text:G?('جروب - '+AR(f.members||0)+' أعضاء'):'صاحبك'})));
  if(!G){var st=h('div',{class:'cpstats'});function sc2(v,l){return h('div',{class:'cps'},h('b',{text:v}),h('small',{text:l}))}
   st.appendChild(sc2(AR(f.pts||0),'النقاط'));st.appendChild(sc2(AR(f.weekly||0),'الأسبوع ده'));if(f.streak!==null&&f.streak!==undefined)st.appendChild(sc2(AR(f.streak||0),'أيام متتالية'));sc.appendChild(st);var cg=h('div',{class:'cpcard zcgpc'}),cgs=h('p',{class:'zcgs',text:'...'});cg.appendChild(h('button',{type:'button',class:'zcgbtn',onclick:function(){chgSheet(f)}},ico('trophy',20),h('span',{text:'تحدّى '+f.nick})));cg.appendChild(cgs);sc.appendChild(cg);rpc('ch_summary',{p_fid:f.id}).then(function(x){var j=x.ok&&x.j&&typeof x.j==='object'?x.j:null;cgs.textContent=j?('بينكم: كسبت '+AR(j.w)+' - كسب '+f.nick+' '+AR(j.l)+' - تعادل '+AR(j.d)+'. نقاط التحدي عنده: '+AR(j.pts)+'.'):'';});var sx=h('div',{class:'cpcard cpst'});sc.appendChild(sx);rpc('friend_stats',{p_fid:f.id}).then(function(x){var j=x.ok?x.j:null;if(!j||typeof j!=='object'){sx.appendChild(h('h4',{text:'إحصائيات المذاكرة'}));sx.appendChild(h('p',{class:'sub',text:'صاحبك مش مفعّل مشاركة إحصائيات المذاكرة.'}));return}sx.appendChild(h('h4',{text:'إحصائيات المذاكرة - آخر ٧ أيام'}));var g=h('div',{class:'cpstats'});[[AR(Math.round((+j.fm||0)/60*10)/10),'ساعات تركيز'],[AR(+j.tk||0),'مهام مخلّصة'],[AR(+j.da||0)+'/'+AR(7),'أيام ذاكر فيها'],[AR(+j.p7||0),'نقاط ٧ أيام']].forEach(function(a){g.appendChild(sc2(a[0],a[1]))});sx.appendChild(g)})}
  function tg(name,ic,lab,key,kind){var on=chHas(kind,PK),sw=h('span',{class:'cpsw'+(on?' on':'')},h('i',{}));var r=h('button',{type:'button',class:'cprow',onclick:function(){var n=chTog(kind,PK);sw.classList.toggle('on',n);syncHdr()}},h('span',{class:'cpi'},ico(ic,20)),h('b',{text:lab}),sw);return r}
  var tgs=h('div',{class:'cpcard'});tgs.appendChild(tg('m','bellOff','كتم الإشعارات','m','mute'));tgs.appendChild(tg('p','pin','تثبيت المحادثة فوق','p','pin'));
  tgs.appendChild(h('button',{type:'button',class:'cprow',onclick:function(){profClose();togSearch()}},h('span',{class:'cpi'},ico('search',20)),h('b',{text:'دوّر في الرسايل'})));sc.appendChild(tgs);
  var sec=h('div',{class:'cpcard cplist'});sc.appendChild(sec);
  if(G){sec.appendChild(h('h4',{text:'الأعضاء'}));rpc('group_board',{p_id:f.id}).then(function(x){var rows=x.ok&&Array.isArray(x.j)?x.j:[];rows.forEach(function(r){var a2=r.avatar&&/^data:image\//.test(r.avatar)?h('img',{class:'lba',alt:'',src:r.avatar,'data-nick':r.nick}):h('span',{class:'lba ini',text:(r.nick||'؟').charAt(0)});sec.appendChild(h('div',{class:'cpm2'},a2,h('b',{text:r.nick+(r.me?' (أنت)':'')}),h('small',{text:AR(r.weekly)+' نقطة الأسبوع ده'})))})})}
  else{sec.appendChild(h('h4',{text:'مجموعات مشتركة'}));rpc('friend_shared_groups',{p_fid:f.id}).then(function(x){var rows=x.ok&&Array.isArray(x.j)?x.j:[];if(!rows.length)sec.appendChild(h('p',{class:'sub',text:'مفيش مجموعات مشتركة.'}));rows.forEach(function(g){sec.appendChild(h('div',{class:'cpm2'},h('span',{class:'lba ini'},ico('users',16)),h('b',{text:g.name}),h('small',{text:AR(g.members)+' أعضاء'})))})})}
  var md=h('div',{class:'cpcard'});md.appendChild(h('h4',{text:'الصور في المحادثة'}));var gr=h('div',{class:'cpgrid'}),ims=LR.filter(function(m){return m.image_path&&!/\.(webm|m4a|ogg|mp4)$/.test(m.image_path)}).slice(-12).reverse();
  if(!ims.length)md.appendChild(h('p',{class:'sub',text:'لسه مفيش صور.'}));else{ims.forEach(function(m){var im=h('img',{alt:'',loading:'lazy'});chSign(m.image_path).then(function(u){if(u){im.src=u;im.onclick=function(){chImgView(u)}}});gr.appendChild(im)});md.appendChild(gr)}sc.appendChild(md);
  var dz=h('div',{class:'cpcard'});
  if(G)dz.appendChild(h('button',{type:'button',class:'cprow dng',onclick:function(){if(confirm('تخرج من '+f.nick+'؟'))(f.members<=1?chPurge('g'+f.id):Promise.resolve()).then(function(){return rpc('group_leave',{p_id:f.id})}).then(function(){chatClose(true);groupsLoad();chUnread()})}},h('span',{class:'cpi'},ico('close',20)),h('b',{text:'اخرج من المجموعة'})));
  else dz.appendChild(h('button',{type:'button',class:'cprow dng',onclick:function(){if(confirm('تشيل '+f.nick+' من أصحابك؟ المحادثة كلها هتتمسح عند الاتنين.'))chPurge(f.id).then(function(){return rpc('friend_remove',{p_id:f.id})}).then(function(){chatClose(true);friendsLoad()})}},h('span',{class:'cpi'},ico('block',20)),h('b',{text:'شيل من الأصحاب'})));
  sc.appendChild(dz);ov.appendChild(top2);ov.appendChild(sc);box.appendChild(ov)}
 var RX={};
 function rxApply(){list.querySelectorAll('.chb').forEach(function(el){var id=el.getAttribute('data-mid'),c=el.querySelector('.chrx');if(!c)return;var m=RX[id]||{},sig=JSON.stringify(m);if(c.getAttribute('data-s')===sig)return;c.setAttribute('data-s',sig);c.textContent='';Object.keys(m).sort().forEach(function(e){c.appendChild(h('button',{type:'button',class:'rxc'+(m[e].mine?' me':''),onclick:function(ev){ev.stopPropagation();react(id,m[e].mine?null:e)}},h('span',{text:e}),m[e].n>1?h('i',{text:AR(m[e].n)}):''))})})}
 function react(id,e){var o=RX[id]||(RX[id]={});Object.keys(o).forEach(function(k){if(o[k].mine){o[k].n--;o[k].mine=false;if(o[k].n<=0)delete o[k]}});if(e){o[e]=o[e]||{n:0,mine:false};o[e].n++;o[e].mine=true}rxApply();rpc('react_set',{p_kind:G?'g':'f',p_msg:Number(id),p_emoji:e}).then(function(x){if(!x.ok)err.textContent='التفاعل مبعتش. جرب تاني.';rxLoad()})}
 function rxLoad(){rpc('react_list',{p_kind:G?'g':'f',p_cid:f.id}).then(function(x){if(!x.ok||!Array.isArray(x.j))return;var m={};x.j.forEach(function(r){(m[r.msg_id]=m[r.msg_id]||{})[r.emoji]={n:Number(r.n),mine:!!r.mine}});RX=m;rxApply()})}
 var menuEl=null;
 function menuClose(){if(menuEl){menuEl.remove();menuEl=null}}
 function doCopy(t){try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t)}catch(e){}return new Promise(function(ok,no){try{var x=document.createElement('textarea');x.value=t;x.style.position='fixed';x.style.opacity='0';document.body.appendChild(x);x.select();var r=document.execCommand('copy');x.remove();r?ok():no()}catch(e){no()}})}
 function menuOpen(m,b){menuClose();var isV=m.image_path&&/\.(webm|m4a|ogg)$/.test(m.image_path);var sh=h('div',{class:'chmenu'});var er=h('div',{class:'cmr'});['👍','❤️','😂','😮','😢','🙏'].forEach(function(e){er.appendChild(h('button',{type:'button','aria-label':'تفاعل '+e,text:e,onclick:function(){menuClose();react(String(m.id),(RX[m.id]&&RX[m.id][e]&&RX[m.id][e].mine)?null:e)}}))});sh.appendChild(er);
  function it(ic,tx,fn,dng){sh.appendChild(h('button',{type:'button',class:'cmi'+(dng?' dng':''),onclick:function(){menuClose();fn()}},h('span',{},ico(ic,20)),h('b',{text:tx})))}
  it('reply','رد',function(){setRep(m)});
  if(m.body)it('copy','نسخ',function(){doCopy(m.body).then(function(){err.textContent='اتنسخت'},function(){err.textContent='مقدرتش أنسخ'})});
  if(m.mine)it('trash','مسح الرسالة',function(){if(confirm('تمسح الرسالة؟'))rq('chat_delete',{p_id:m.id}).then(function(x){if(x.ok&&typeof x.j==='string')chFileDel(x.j);load()})},true);
  it('close','إلغاء',function(){});
  menuEl=h('div',{class:'chmov',onclick:function(e){if(e.target===menuEl)menuClose()}},sh);b.classList.add('flash');setTimeout(function(){b.classList.remove('flash')},700);box.appendChild(menuEl)}
 var sbar=h('div',{class:'chsrch'}),sin=h('input',{type:'search',placeholder:'دوّر في الرسايل...','aria-label':'بحث'}),scnt=h('small',{text:''});sbar.appendChild(sin);sbar.appendChild(scnt);sbar.style.display='none';
 function sApply(){var q=(sin.value||'').trim().toLowerCase(),n=0,all=list.querySelectorAll('.chb');all.forEach(function(el){var t=(el.querySelector('.chbt')?el.querySelector('.chbt').textContent:'').toLowerCase();var hit=!q||t.indexOf(q)>=0;el.style.display=hit?'':'none';if(q&&hit)n++});list.querySelectorAll('.chday').forEach(function(d){d.style.display=q?'none':''});scnt.textContent=q?(n?AR(n)+' نتيجة':'مفيش نتيجة'):''}
 function togSearch(){var on=sbar.style.display==='none';sbar.style.display=on?'flex':'none';if(on){sin.focus()}else{sin.value='';sApply()}}
 sin.addEventListener('input',sApply);
 var jb=h('button',{class:'chjump',type:'button','aria-label':'انزل لآخر الرسايل',onclick:function(){list.scrollTo({top:list.scrollHeight,behavior:'smooth'});newc=0;jb.classList.remove('show');jb.removeAttribute('data-n')}},ico('down',22)),newc=0;
 list.addEventListener('scroll',function(){var far=list.scrollHeight-list.scrollTop-list.clientHeight>160;jb.classList.toggle('show',far);if(!far){newc=0;jb.removeAttribute('data-n')}});
 var shown=[],lastDay='',emptyEl=null;
 function dayLbl(d){var t=new Date(),y=new Date(Date.now()-864e5),k=function(x){return x.getFullYear()+'-'+x.getMonth()+'-'+x.getDate()};if(k(d)===k(t))return 'النهارده';if(k(d)===k(y))return 'امبارح';return d.toLocaleDateString('ar-EG',{day:'numeric',month:'long'})}
 var PR=0;function tk(m){var rd=Number(m.id)<=PR,e=h('span',{class:'zrk'+(rd?' rd':''),'data-id':String(m.id)},ico('check',12));if(rd)e.appendChild(ico('check',12));return e}
 function prLoad(){rpc(G?'gchat_peer_read':'chat_peer_read',G?{p_gid:f.id}:{p_fid:f.id}).then(function(x){if(!x.ok)return;var v=Number(x.j)||0;if(v===PR)return;PR=v;list.querySelectorAll('.zrk').forEach(function(el){if(Number(el.getAttribute('data-id'))<=PR&&!el.classList.contains('rd')){el.classList.add('rd');el.appendChild(ico('check',12))}})})}
 function mkRow(m){var t=new Date(m.created_at).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});var b=h('div',{class:'chb '+(m.mine?'me':'ot'),'data-mid':String(m.id)});swp(b,m);if(G&&!m.mine){var sn=h('b',{class:'chsn',text:m.nick}),hs=0;for(var q2=0;q2<(m.nick||'').length;q2++)hs=(hs*31+m.nick.charCodeAt(q2))>>>0;sn.style.color=['#a8842f','#2a7a98','#8a5fb0','#3a8a64','#c0623d','#5a6fc0'][hs%6];b.appendChild(sn)}if(m.reply_to){var qt=h('div',{class:'chq'},h('b',{text:m.reply_mine?'أنت':(G?(m.reply_nick||'؟'):f.nick)}),h('span',{text:m.reply_body||(m.reply_img?'صورة':'')||'صورة'}));qt.addEventListener('click',function(e){e.stopPropagation();var o=list.querySelector('[data-mid="'+m.reply_to+'"]');if(o){o.scrollIntoView({block:'center',behavior:'smooth'});o.classList.add('flash');setTimeout(function(){o.classList.remove('flash')},1200)}});b.appendChild(qt)}if(m.image_path&&/\.(webm|m4a|ogg)$/.test(m.image_path)){b.classList.add('vo');b.appendChild(mkVoice(m.image_path))}else if(m.image_path&&/\.mp4$/.test(m.image_path)){b.classList.add('vid');var vw=h('div',{class:'chvid'}),vd=h('video',{controls:true,playsinline:true,preload:'metadata'});vw.appendChild(vd);b.appendChild(vw);chSign(m.image_path).then(function(u){if(u)vd.src=u+'#t=0.1';else vw.textContent='الفيديو مش متاح'})}else if(m.image_path){var im=h('img',{class:'chimg',alt:'صورة',loading:'lazy'});im.style.minHeight='80px';b.appendChild(im);chSign(m.image_path).then(function(u){if(u){im.src=u;im.onclick=function(){chImgView(u)}}else im.alt='الصورة مش متاحة'})}if(m.body)b.appendChild(h('span',{class:'chbt',text:m.body}));b.appendChild(h('small',{},t,m.mine?tk(m):''));b.appendChild(h('div',{class:'chrx'}));
   b.appendChild(h('button',{class:'chrp',type:'button','aria-label':'رد',text:'↩',onclick:function(){setRep(m)}}));if(m.mine)b.appendChild(h('button',{class:'chdel',type:'button','aria-label':'امسح الرسالة',text:'🗑',onclick:function(){if(confirm('تمسح الرسالة؟'))rq('chat_delete',{p_id:m.id}).then(function(x){if(x.ok&&typeof x.j==='string')chFileDel(x.j);load()})}}));return b}
 function addRows(rows,anim){rows.forEach(function(m){var d=new Date(m.created_at),dk=d.toDateString();if(dk!==lastDay){lastDay=dk;list.appendChild(h('div',{class:'chday'},h('span',{text:dayLbl(d)})))}var b=mkRow(m);if(anim)b.classList.add('in');list.appendChild(b)})}
 function paint(rows,stick){var same=rows.length>=shown.length&&shown.every(function(id,i){return rows[i].id===id});if(same&&rows.length===shown.length)return;var near=list.scrollHeight-list.scrollTop-list.clientHeight<90,st=list.scrollTop;
  if(same&&shown.length){var nw=rows.slice(shown.length);addRows(nw,true);var inc=nw.filter(function(r){return !r.mine}).length;if(!near&&inc){newc+=inc;jb.setAttribute('data-n',AR(newc));jb.classList.add('show')}}else{list.textContent='';list.appendChild(note);lastDay='';if(!rows.length){emptyEl=h('p',{class:'sub chempty',text:G?'ابدأ الكلام مع الجروب.':'ابدأ الكلام مع '+f.nick+'.'});list.appendChild(emptyEl)}addRows(rows,false)}
  if(rows.length&&emptyEl&&emptyEl.parentNode){emptyEl.remove()}
  shown=rows.map(function(r){return r.id});LR=rows;rxApply();
  if(stick||near)list.scrollTop=list.scrollHeight;else if(!same)list.scrollTop=st}
 function load(stick){rq('chat_list',{p_fid:f.id}).then(function(x){if(x.ok&&Array.isArray(x.j)){paint(x.j,stick);rxLoad();prLoad();rq('chat_mark',{p_fid:f.id})}else if(!x.ok&&x.status!==0){chatClose();if(G)groupsLoad();else{AUI.un={};friendsLoad()}}})}
 function fin(x,path){send.disabled=false;if(x.ok){err.textContent='';ta.value='';err.textContent='';if(pu)URL.revokeObjectURL(pu);pimg=null;pu=null;if(pvid){try{URL.revokeObjectURL(pvid.url)}catch(e){}pvid=null}pchip();setRep(null);load(true);vsync()}else{if(path)chFileDel(path);err.textContent=(x.j&&JSON.stringify(x.j).indexOf('rate')>=0)?'بتبعت بسرعة. استنى شوية.':'الرسالة مبعتتش. جرب تاني.'}}
 function doSend(){var b=(ta.value||'').trim();if(!b&&!pimg&&!pvid)return;send.disabled=true;if(pvid){vidSend(b);return}if(pimg){err.textContent='بنرفع الصورة...';var path=(G?'g':'')+f.id+'/'+AU.uid+'/'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+'.jpg';ensureFresh().then(function(){return fetch(SB.url+'/storage/v1/object/chat/'+path,{method:'POST',headers:stAuthHd('image/jpeg'),body:pimg})}).then(function(r){if(!r.ok){send.disabled=false;err.textContent='رفع الصورة فشل. جرب تاني.';return}rq('chat_send',{p_fid:f.id,p_body:b,p_image:path,p_reply:rep?rep.id:null}).then(function(x){fin(x,path)})},function(){send.disabled=false;err.textContent='رفع الصورة فشل. جرب تاني.'})}else rq('chat_send',{p_fid:f.id,p_body:b,p_reply:rep?rep.id:null}).then(function(x){fin(x,null)},function(){send.disabled=false;err.textContent='الرسالة مبعتتش. جرب تاني.'})}
 function grow(){ta.style.height='auto';ta.style.height=Math.min(110,ta.scrollHeight)+'px'}ta.addEventListener('input',grow);send.addEventListener('click',function(){doSend();setTimeout(grow,0)});ta.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();doSend()}});
 box.appendChild(top);box.appendChild(sbar);box.appendChild(list);box.appendChild(jb);box.appendChild(err);box.appendChild(qbar);box.appendChild(chip);box.appendChild(perm);box.appendChild(h('div',{class:'chin'},cam,ta,send,mic,rec,fi,fcam,fv,fvc));document.body.appendChild(box);vsync();
 load(true);chT=setInterval(function(){if(!document.hidden)load()},4000)}

function chatsClose(){var e=document.getElementById('chats');if(e){e.removeAttribute('id');e.classList.add('out');setTimeout(function(){e.remove()},200)}window.__chl=null;if(window.__cht){clearInterval(window.__cht);window.__cht=null}chUnread()}
var CHG_SUBJ=[['math','رياضيات','تفاضل وتكامل وجبر'],['physics','فيزياء','كهرباء ومغناطيسية وفيزياء حديثة'],['chem','كيمياء','اتزان وعضوية وكهروكيمياء'],['arabic','عربي','نحو ولغة'],['english','إنجليزي','قواعد'],['mixed','مواد مختلطة','من كل المواد']];
function chgSecsOf(gid){var l=AUI.chg||[];for(var i=0;i<l.length;i++)if(l[i].id===gid)return l[i].secs||20;return 20}
function chgCfg(g){return AR(g.n)+' أسئلة - '+AR(g.secs||20)+' ث'}
var CHG_NOTE='أسئلة مراجعة سريعة على أساسيات منهج الثانوية العامة، من تأليف التطبيق وعددها محدود. مش بديل للكتاب المدرسي.';
function chgSubj(k){for(var i=0;i<CHG_SUBJ.length;i++)if(CHG_SUBJ[i][0]===k)return CHG_SUBJ[i][1];return k}
function chgSec(ms){return AR((Math.round(ms/100)/10).toFixed(1).replace('.','٫'))}
function chgLoad(cb){if(!AU||!LB.on)return;rpc('ch_list').then(function(x){if(x.ok&&Array.isArray(x.j)){var o=JSON.stringify(AUI.chg||[]),s=JSON.stringify(x.j);AUI.chg=x.j;var n=0;x.j.forEach(function(g){if(g.status==='pending'&&!g.mine)n++;else if(g.status==='active'&&g.me_done<g.n)n++});var ch=n!==AUI.chgN;AUI.chgN=n;if(cb)cb(true,s!==o);else if(ch)nRefresh()}else if(cb)cb(false,false)})}
function chgErrText(x){var t=JSON.stringify((x&&x.j)||'');if(t.indexOf('open game')>=0)return 'فيه تحدي شغّال بينكم لسه. خلّصوه الأول.';if(t.indexOf('too many')>=0)return 'وصلت الحد اليومي: ١٠ تحديات في اليوم.';if(t.indexOf('expired')>=0)return 'التحدي ده انتهى.';return 'حصلت مشكلة. جرّب تاني.'}
function chgSheet(f){var ov=h('div',{class:'zcgov',role:'dialog','aria-modal':'true'}),sh=h('div',{class:'zcgsh'}),msg=h('p',{class:'zcgmsg',role:'status'});
 function close(){ov.remove()}ov.addEventListener('click',function(e){if(e.target===ov)close()});
 sh.appendChild(h('div',{class:'chgrab'}));sh.appendChild(h('h3',{text:'تحدّى '+f.nick}));sh.appendChild(h('p',{class:'zcgs',text:'اختار عدد الأسئلة والوقت والمادة. الأكتر إجابات صح يكسب، ولو اتساويتوا الأسرع هو اللي يكسب.'}));
 var N=10,SEC=20,pn=h('p',{class:'zcgs sm zcgsm'});
 function seg(lbl,vals,get,set,fmt){sh.appendChild(h('p',{class:'zcgs sm zcgsm',text:lbl}));var sg=h('div',{class:'zcgseg',role:'group','aria-label':lbl});vals.forEach(function(v){var b=h('button',{type:'button','aria-pressed':String(get()===v),class:get()===v?'on':'',text:fmt(v)});b.addEventListener('click',function(){set(v);[].forEach.call(sg.children,function(c,i){var on=vals[i]===v;c.className=on?'on':'';c.setAttribute('aria-pressed',String(on))});note()});sg.appendChild(b)});sh.appendChild(sg)}
 function note(){pn.textContent=N<10?'التحدي ده تدريب: الـ٥ أسئلة مفيهمش نقاط.':'التحدي ده بيدّي نقاط (الفوز +٣، التعادل +١).'+(N>10?' ١٥ و٢٠ سؤال للمواد المختلطة بس.':'')}
 seg('عدد الأسئلة',[5,10,15,20],function(){return N},function(v){N=v},function(v){return AR(v)});
 seg('الوقت لكل سؤال (ثانية)',[10,20,30,45],function(){return SEC},function(v){SEC=v},function(v){return AR(v)});
 sh.appendChild(pn);note();sh.appendChild(h('p',{class:'zcgs sm zcgsm',text:'المادة'}));
 var busy=false;CHG_SUBJ.forEach(function(s){var b=h('button',{type:'button',class:'zcgsub'},h('span',{class:'zcgi'},ico('trophy',20)),h('span',{class:'zcgt'},h('b',{text:s[1]}),h('small',{text:s[2]})),ico('chv',16));
  b.addEventListener('click',function(){if(busy)return;if(N>10&&s[0]!=='mixed'){msg.textContent='١٥ و٢٠ سؤال متاحين للمواد المختلطة بس. اختار «مواد مختلطة» أو قلّل العدد.';msg.className='zcgmsg err';return}busy=true;msg.textContent='بنبعت التحدي...';msg.className='zcgmsg';rpc('ch_create',{p_fid:f.id,p_subject:s[0],p_n:N,p_sec:SEC}).then(function(x){busy=false;if(x.ok){close();chgLoad(function(){nRefresh()});chgToast('اتبعت التحدي لـ '+f.nick+'. هيظهر عنده في «التحديات».')}else{msg.textContent=chgErrText(x);msg.className='zcgmsg err'}})});sh.appendChild(b)});
 sh.appendChild(msg);sh.appendChild(h('p',{class:'zcgs sm',text:CHG_NOTE}));sh.appendChild(h('button',{type:'button',class:'zcgbtn gh',text:'إلغاء',onclick:close}));ov.appendChild(sh);document.body.appendChild(ov)}
function chgToast(t){var o=document.querySelector('.zcgtoast');if(o)o.remove();var e=h('div',{class:'zcgtoast',role:'status',text:t});document.body.appendChild(e);setTimeout(function(){e.remove()},3800)}
function chgOpen(){var old=document.getElementById('zcg');if(old)old.remove();var box=h('div',{class:'chat zcg',id:'zcg',role:'dialog','aria-modal':'true'}),body=h('div',{class:'zcgb'}),timer=null,dead=false,first=true;
 function close(){dead=true;clearInterval(timer);box.remove();nRefresh()}
 box.appendChild(h('div',{class:'chtop'},h('button',{class:'x',type:'button','aria-label':'رجوع',text:'→',onclick:close}),h('strong',{text:'التحديات'})));box.appendChild(body);document.body.appendChild(box);
 function card(g,kids){return h('div',{class:'zcgc'},h('div',{class:'zcgct'},h('span',{class:'lba ini',text:(g.nick||'؟').charAt(0)}),h('span',{class:'zcgt'},h('b',{text:g.nick||'صاحبك'}),h('small',{text:chgSubj(g.subject)+' - '+chgCfg(g)}))),kids)}
 function btn(t,cls,fn){return h('button',{type:'button',class:'zcgbtn'+(cls?' '+cls:''),text:t,onclick:fn})}
 function act(g,acc){rpc('ch_respond',{p_gid:g.id,p_accept:acc}).then(function(x){if(!x.ok)chgToast(chgErrText(x));refreshF();if(x.ok&&acc)chgPlay(g.id,refreshF)})}
 function sec(t,arr){if(!arr.length)return;var s=h('div',{class:'zcgsec'},h('h4',{text:t}));arr.forEach(function(c){s.appendChild(c)});body.appendChild(s)}
 function draw(){var L=AUI.chg||[],inc=[],act2=[],out=[],dn=[],oth=[];body.textContent='';
  L.forEach(function(g){var my=g.status==='done'?(g.iam==='a'?g.res.ca:g.res.cb):0;
   if(g.status==='pending'&&!g.mine)inc.push(card(g,h('div',{class:'zcgrow2'},h('p',{class:'zcgs',text:'بيتحداك. مفيش وقت بيعدّ لحد ما تبدأ.'}),h('div',{class:'zcgbtns'},btn('قبول وابدأ','',function(){act(g,true)}),btn('رفض','gh',function(){act(g,false)})))))
   else if(g.status==='pending')out.push(card(g,h('div',{class:'zcgrow2'},h('p',{class:'zcgs',text:'مستني '+(g.nick||'صاحبك')+' يقبل. بينتهي بعد ٢٤ ساعة.'}),h('div',{class:'zcgbtns'},btn('إلغاء التحدي','gh',function(){act(g,false)})))))
   else if(g.status==='active'){var fin=g.me_done>=g.n;act2.push(card(g,h('div',{class:'zcgrow2'},h('p',{class:'zcgs',text:fin?('خلّصت. مستني '+(g.nick||'صاحبك')+' ('+AR(g.opp_done)+' من '+AR(g.n)+').'):(g.me_done?('كملت '+AR(g.me_done)+' من '+AR(g.n)+'. الوقت بيعدّ '+AR(g.secs||20)+' ثانية لكل سؤال.'):'جاهز؟ الوقت بيبدأ لما تدوس ابدأ.')}),fin?'':h('div',{class:'zcgbtns'},btn(g.me_done?'كمّل':'ابدأ','',function(){chgPlay(g.id,refreshF)})))))}
   else if(g.status==='done'){var iam=g.iam,w=g.res.w,tag=w===null?'تعادل':(w===iam?'كسبت':'خسرت'),cls=w===null?'dr':(w===iam?'wn':'ls');var c=card(g,h('div',{class:'zcgrow2'},h('div',{class:'zcgres '+cls},h('b',{text:tag}),h('span',{text:AR(my)+' - '+AR(g.iam==='a'?g.res.cb:g.res.ca)})),h('div',{class:'zcgbtns'},btn('شوف النتيجة','gh',function(){chgPlay(g.id,refreshF,true)}))));dn.push(c)}
   else oth.push(card(g,h('p',{class:'zcgs',text:g.status==='declined'?'اترفض.':'انتهى من غير ما يتقبل.'})))});
  if(!L.length)body.appendChild(h('div',{class:'zcgempty'},h('span',{class:'zcgbig'},ico('trophy',40)),h('b',{text:'لسه مفيش تحديات'}),h('p',{class:'zcgs',text:'افتح ملف أي صاحب من الشات ودوس «تحدّى» عشان تبدأ. ممكن تتحدى أي صاحب مقبول عندك.'})));
  sec('محتاجة ردك',inc);sec('جاري',act2);sec('مستني رد',out);sec('النتايج',dn.slice(0,15));sec('قديمة',oth.slice(0,5));
  if(L.length)body.appendChild(h('p',{class:'zcgs sm',text:CHG_NOTE}))}
 var force=false;function refreshF(){force=true;refresh()}
 function refresh(){chgLoad(function(ok,ch){if(dead)return;if(!ok&&first){body.textContent='';body.appendChild(h('div',{class:'zcgempty'},h('b',{text:'مقدرتش أحمّل التحديات'}),h('p',{class:'zcgs',text:'اتأكد من النت وجرّب تاني.'}),btn('جرّب تاني','',refresh)));return}if(ok&&(ch||first||force)&&!document.getElementById('zcgp')){force=false;draw()}first=false})}
 body.appendChild(h('p',{class:'zcgs',text:'بنحمّل...'}));refresh();timer=setInterval(function(){if(!document.hidden&&!document.getElementById('zcgp'))refresh()},5000)}
function chgPlay(gid,onExit,resOnly){var ov=h('div',{class:'chat zcg zcgp',id:'zcgp',role:'dialog','aria-modal':'true'}),body=h('div',{class:'zcgb'}),tm=null,pt=null,dead=false,ttl=h('strong',{text:'التحدي'});
 function close(){dead=true;clearInterval(tm);clearTimeout(pt);ov.remove();if(onExit)onExit()}
 ov.appendChild(h('div',{class:'chtop'},h('button',{class:'x',type:'button','aria-label':'رجوع',text:'→',onclick:function(){if(playing&&!confirm('لو خرجت، الوقت بتاع السؤال الحالي هيفضل يعدّ. تخرج؟'))return;close()}}),ttl));ov.appendChild(body);document.body.appendChild(ov);var playing=false;
 function msgScr(t,s,b){playing=false;body.textContent='';body.appendChild(h('div',{class:'zcgempty'},h('b',{text:t}),s?h('p',{class:'zcgs',text:s}):'',b||''))}
 function errScr(retry){msgScr('حصلت مشكلة','اتأكد من النت وجرّب تاني.',h('button',{type:'button',class:'zcgbtn',text:'جرّب تاني',onclick:retry}))}
 function intro(){playing=false;body.textContent='';body.appendChild(h('div',{class:'zcgempty'},h('span',{class:'zcgbig'},ico('trophy',44)),h('b',{text:'جاهز؟'}),h('p',{class:'zcgs',text:AR(chgSecsOf(gid))+' ثانية لكل سؤال، والوقت بيتحسب عند السيرفر. الأسئلة هي نفسها عند صاحبك. الإجابات الصح والنتيجة بتظهر لما انتو الاتنين تخلصوا. لو السؤال خلص وقته بيتحسب غلط.'}),h('button',{type:'button',class:'zcgbtn',text:'ابدأ',onclick:next})))}
 function next(){if(dead)return;rpc('ch_next',{p_gid:gid}).then(function(x){if(dead)return;if(!x.ok||!x.j)return errScr(next);var j=x.j;if(j.state==='q')return showQ(j);if(j.state==='done')return result();if(j.state==='wait')return waitScr();msgScr('التحدي مش شغّال','التحدي ده اتلغى أو انتهى.')})}
 function waitScr(){playing=false;body.textContent='';body.appendChild(h('div',{class:'zcgempty'},h('span',{class:'zcgspin'}),h('b',{text:'خلّصت أسئلتك'}),h('p',{class:'zcgs',text:'مستني صاحبك يخلّص عشان تظهر النتيجة. تقدر تخرج وترجع بعدين. لو معملش في نص ساعة من القبول، الأسئلة اللي ماجاوبش عليها بتتحسب غلط.'})));clearTimeout(pt);pt=setTimeout(function(){if(!dead)next()},3000)}
 function showQ(j){playing=true;body.textContent='';var L=['أ','ب','ج','د'],locked=false,deadline=Date.now()+j.left*1000;
  body.appendChild(h('div',{class:'zcgprog'},h('span',{text:'سؤال '+AR(j.idx+1)+' من '+AR(j.total)}),h('span',{class:'zcgsc'})));
  var bar=h('div',{class:'zcgbar'},h('i',{style:'width:'+Math.min(100,(j.idx)/j.total*100)+'%'}));body.appendChild(bar);
  var tb=h('div',{class:'zcgtb'}),fill=h('i',{});tb.appendChild(fill);var sec=h('b',{class:'zcgsecs',text:AR(j.left)});body.appendChild(h('div',{class:'zcgtrow'},tb,sec));
  var q=h('div',{class:'zcgq',dir:'rtl',text:j.q});body.appendChild(q);var ol=h('div',{class:'zcgols'});
  function send(ch,btn2){if(locked)return;locked=true;clearInterval(tm);if(btn2)btn2.classList.add('sel');[].forEach.call(ol.children,function(b){b.disabled=true});rpc('ch_answer',{p_gid:gid,p_idx:j.idx,p_choice:ch}).then(function(){if(dead)return;setTimeout(next,350)})}
  j.opts.forEach(function(o,i){var b=h('button',{type:'button',class:'zcgo'},h('span',{class:'zcgl',text:L[i]}),h('span',{class:'zcgot',dir:'rtl',text:o}));b.addEventListener('click',function(){send(i,b)});ol.appendChild(b)});body.appendChild(ol);
  fill.style.width=(j.left/(j.secs||20)*100)+'%';fill.style.transition='width '+j.left+'s linear';setTimeout(function(){fill.style.width='0%'},30);
  tm=setInterval(function(){var left=Math.max(0,Math.ceil((deadline-Date.now())/1000));sec.textContent=AR(left);if(left<=5)tb.classList.add('warn');if(Date.now()>=deadline)send(-1,null)},250)}
 function result(){playing=false;body.textContent='';body.appendChild(h('p',{class:'zcgs',text:'بنجيب النتيجة...'}));rpc('ch_result',{p_gid:gid}).then(function(x){if(dead)return;if(!x.ok||!x.j)return errScr(result);var j=x.j,r=j.res,iam=j.iam,mc=iam==='a'?r.ca:r.cb,oc=iam==='a'?r.cb:r.ca,mt=iam==='a'?r.ta:r.tb,ot=iam==='a'?r.tb:r.ta,mp=iam==='a'?r.pa:r.pb,w=r.w,cls=w===null?'dr':(w===iam?'wn':'ls'),tag=w===null?'تعادل':(w===iam?'كسبت التحدي':'خسرت المرة دي'),nk=j.nick||'صاحبك';
   body.textContent='';ttl.textContent='نتيجة التحدي';
   var bn=h('div',{class:'zcgban '+cls},h('span',{class:'zcgbig'},ico(w===null?'chat':'trophy',40)),h('b',{text:tag}),h('div',{class:'zcgscore'},h('span',{},h('small',{text:'أنت'}),h('i',{text:AR(mc)})),h('em',{text:'-'}),h('span',{},h('small',{text:nk}),h('i',{text:AR(oc)}))),h('p',{class:'zcgs',text:chgSubj(j.subject)+(mc===oc&&w!==null?' - اتساويتوا في الإجابات والأسرع كسب':'')+(w===null?' - اتساويتوا في الإجابات والوقت':'')}));body.appendChild(bn);
   body.appendChild(h('div',{class:'zcgstat'},h('div',{},h('small',{text:'وقتك'}),h('b',{text:chgSec(mt)+' ث'})),h('div',{},h('small',{text:'وقت '+nk}),h('b',{text:chgSec(ot)+' ث'})),h('div',{},h('small',{text:'نقاط التحدي'}),h('b',{text:'+'+AR(mp)}))));
   if(mp===0&&w!==null&&!(w!==iam&&w!==null))body.appendChild(h('p',{class:'zcgs sm',text:'مفيش نقاط المرة دي: يا وصلت الحد اليومي (١٥ نقطة) يا لعبتوا ٣ تحديات النهارده مع بعض، يا التعادل كان ٠ إجابات صح.'}));
   body.appendChild(h('p',{class:'zcgs sm',text:'نقاط التحدي بتتحسب في الليدربورد (الكل). الوقت المحسوب من السيرفر، والسؤال اللي ما اتجاوبش بيتحسب '+AR(chgSecsOf(gid))+' ثانية.'}));
   var ls=h('div',{class:'zcgsec'},h('h4',{text:'الأسئلة'}));(j.rows||[]).forEach(function(q,i){var wrong=!q.mok;ls.appendChild(h('div',{class:'zcgrv'},h('div',{class:'zcgrq',dir:'rtl',text:AR(i+1)+'. '+q.q}),h('div',{class:'zcgra',dir:'rtl'},ico('chk2',16),h('span',{text:q.right})),h('div',{class:'zcgrm'},h('span',{class:q.mok?'ok':'bad',text:'إنت: '+(q.mok?'صح':(q.mine?('غلط ('+q.mine+')'):'ما جاوبتش'))}),h('span',{class:q.tok?'ok':'bad',text:nk+': '+(q.tok?'صح':(q.theirs?'غلط':'ما جاوبش'))}))))});body.appendChild(ls);
   body.appendChild(h('button',{type:'button',class:'zcgbtn',text:'رجوع للتحديات',onclick:close}));rpc('ch_week_map').then(function(y){if(y.ok&&y.j&&typeof y.j==='object')AUI.cw=y.j})})}
 if(resOnly)result();else intro()}

function chatsOpen(){var old=document.getElementById('chats');if(old)old.remove();ui.nopen=false;var box=h('div',{class:'chat',id:'chats',role:'dialog','aria-modal':'true'}),list=h('div',{class:'chlist chs'});
 box.appendChild(h('div',{class:'chtop'},h('button',{class:'x',type:'button','aria-label':'رجوع',text:'→',onclick:chatsClose}),h('strong',{text:'الشات'})));var cgr=h('button',{class:'chrow zcgrow',type:'button',onclick:function(){chgOpen()}},h('span',{class:'lba ini'},ico('trophy',26)),h('span',{class:'chmid'},h('b',{text:'التحديات'}),h('small',{class:'zcgrs',text:'تحدّى أصحابك في أسئلة المنهج'})),h('span',{class:'chmeta'}));box.appendChild(cgr);box.appendChild(list);document.body.appendChild(box);var key='';function chgRowUpd(){var n=AUI.chgN||0,m=cgr.querySelector('.chmeta');m.textContent='';if(n)m.appendChild(h('i',{class:'chbadge',text:AR(n)}));cgr.classList.toggle('un',!!n);cgr.querySelector('.zcgrs').textContent=n?(AR(n)+' محتاج منك حاجة'):'تحدّى أصحابك في أسئلة المنهج'}chgRowUpd();
 function when(t){var d=new Date(t),n=new Date();if(d.toDateString()===n.toDateString())return d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});if(d.toDateString()===new Date(Date.now()-864e5).toDateString())return 'امبارح';return d.toLocaleDateString('ar-EG',{day:'numeric',month:'numeric'})}
 function draw(fr,cc){var grs=Object.keys(AUI.gun||{}).map(function(i){return AUI.gun[i]});var cm={};cc.forEach(function(c){cm[c.friendship_id]=c});var rows=fr.filter(function(f){return f.kind==='friend'}).map(function(f){return {f:f,c:cm[f.id]||null,n:(AUI.un&&AUI.un[f.id])||0}});rows.sort(function(a,b){var pa=chHas('pin','f'+a.f.id),pb=chHas('pin','f'+b.f.id);if(pa!==pb)return pa?-1:1;var x=a.c?a.c.last_at:'',y=b.c?b.c.last_at:'';return x<y?1:x>y?-1:a.f.nick<b.f.nick?-1:1});
  var k=JSON.stringify(chPrefs())+JSON.stringify(grs)+JSON.stringify(rows.map(function(r){return [r.f.id,r.f.nick,r.c&&r.c.last_at,r.c&&r.c.last_body,r.n]}));if(k===key)return;key=k;list.textContent='';
  if(!rows.length&&!grs.length){list.appendChild(h('p',{class:'sub chempty',text:'لسه معندكش أصحاب. ضيف صحابك من تبويب أصدقائي وابدأ الشات.'}));return}
  grs.sort(function(x,y){var px=chHas('pin','g'+x.group_id),py=chHas('pin','g'+y.group_id);if(px!==py)return px?-1:1;return (x.last_at||'')<(y.last_at||'')?1:-1}).forEach(function(g){var n=Number(g.n)||0,mu=chHas('mute','g'+g.group_id),pn=chHas('pin','g'+g.group_id),pv=g.last_at?((g.last_mine?'✓ أنت: ':(g.last_nick||'؟')+': ')+(g.last_path&&/\.mp4$/.test(g.last_path)?'فيديو':g.last_path&&/\.(webm|m4a|ogg)$/.test(g.last_path)?'رسالة صوتية':g.last_img&&!g.last_body?'صورة':(g.last_img?'صورة: ':'')+(g.last_body||''))):'ابدأ المحادثة';
   list.appendChild(h('button',{class:'chrow'+(n?' un':''),type:'button',onclick:function(){chatOpen({id:Number(g.group_id),group:true,nick:g.gname,members:g.gmembers})}},h('span',{class:'lba ini'},ico('users',26)),h('span',{class:'chmid'},h('b',{},pn?ico('pin',14):'',g.gname+' - جروب',mu?ico('bellOff',14):''),h('small',{text:pv})),h('span',{class:'chmeta'},h('small',{text:g.last_at?when(g.last_at):''}),n?h('i',{class:'chbadge'+(mu?' mu':''),text:AR(n)}):'')))});
  rows.forEach(function(r){var f=r.f,c=r.c;var pv=c?((c.last_mine?'✓ أنت: ':'')+(c.last_path&&/\.mp4$/.test(c.last_path)?'فيديو':c.last_path&&/\.(webm|m4a|ogg)$/.test(c.last_path)?'رسالة صوتية':c.last_img&&!c.last_body?'صورة':(c.last_img?'صورة: ':'')+c.last_body)):'ابدأ المحادثة';
   var el=h('button',{class:'chrow'+(r.n?' un':''),type:'button',onclick:function(){chatOpen(f)}},f.avatar&&/^data:image\//.test(f.avatar)?h('img',{class:'lba',alt:'',src:f.avatar,'data-nick':f.nick}):h('span',{class:'lba ini',text:(f.nick||'؟').charAt(0)}),h('span',{class:'chmid'},h('b',{},chHas('pin','f'+f.id)?ico('pin',14):'',f.nick,chHas('mute','f'+f.id)?ico('bellOff',14):''),h('small',{text:pv})),h('span',{class:'chmeta'},h('small',{text:c?when(c.last_at):''}),r.n?h('i',{class:'chbadge'+(chHas('mute','f'+f.id)?' mu':''),text:AR(r.n)}):''));list.appendChild(el)})}
 function load(){chgLoad(function(){chgRowUpd()});Promise.all([rpc('friend_list'),rpc('chat_chats'),rpc('chat_unread'),rpc('gchat_unread')]).then(function(a){if(!document.getElementById('chats'))return;if(a[0].ok&&Array.isArray(a[0].j))AUI.fr=a[0].j;if(a[2].ok&&Array.isArray(a[2].j)){var m={};a[2].j.forEach(function(r){m[r.friendship_id]=Number(r.n)});AUI.un=m}if(a[3]&&a[3].ok&&Array.isArray(a[3].j)){var gm={};a[3].j.forEach(function(r){gm[r.group_id]=r});AUI.gun=gm}draw(AUI.fr||[],a[1].ok&&Array.isArray(a[1].j)?a[1].j:[])})}
 window.__chl=load;load();window.__cht=setInterval(function(){if(!document.hidden&&!document.getElementById('chat'))load()},6000)}
function lbRow(pos,nick,pts,me,extra,av){var r=h('div',{class:'lbr'+(me?' me':'')},h('b',{text:AR(pos)}));if(av&&/^data:image\//.test(av)){var im=h('img',{class:'lba',alt:'','data-nick':nick});im.src=av;r.appendChild(im)}else r.appendChild(h('span',{class:'lba ini',text:(nick||'؟').charAt(0)}));
 var sp=h('span',{text:nick+(me?' (أنت)':'')});if(extra)sp.appendChild(h('small',{class:'lbx',text:' '+extra}));r.appendChild(sp);r.appendChild(h('em',{text:AR(pts)}));return r}
function sxHead(t,l){var d=h('div',{class:'sx'});d.appendChild(h('h3',{class:'ssub',text:t}));if(l)d.appendChild(h('p',{class:'sub',text:l}));return d}
function sxMsg(t){AUI.smsg=t;socialRender()}
function myRow(l){return (l||[]).filter(function(r){return r.me})[0]}
function secMe(){var s=sxHead('حسابي','');
 var on=SY.mode==='on'&&SY.uid===AU.uid;
 s.appendChild(h('p',{class:'sub',text:on?('بياناتك بتتزامن تلقائي. '+(AUI.st||'')):'المزامنة مقفولة على الجهاز ده.'}));
 if(!on)s.appendChild(h('button',{class:'btn',type:'button',text:'شغّل المزامنة',onclick:function(){firstSync()}}));
 var dt=h('details',{class:'frm'},h('summary',{text:'خيارات متقدمة'}),h('p',{class:'sub',text:'مفيش استرجاع للباسورد بالإيميل. افتكر باسوردك.'}));s.appendChild(dt);return s}
function lockNote(){var s=sxHead('الليدربورد مقفول','شغّله الأول علشان تستخدم القسم ده.');s.appendChild(h('button',{class:'btn',type:'button',text:'روح للليدربورد',onclick:function(){AUI.sec='lb';render()}}));return s}
function secLb(){var s=h('div',{});
 if(!LB.on){var a=sxHead('الليدربورد','ترتيب بالنقاط للتسلية. اسمك وصورتك (لو ضفتها) ونقاطك بتظهر لباقي المستخدمين.');var bn=boardName();
  a.appendChild(h('div',{class:'lbr me'},PH.me?h('img',{class:'lba',alt:'',src:PH.me}):h('span',{class:'lba ini',text:(S.profile.name||'؟').charAt(0)}),h('span',{text:bn||(S.profile.name||'')})));
  if(!bn)a.appendChild(h('p',{class:'pmsg',role:'status',text:'اسمك مش مناسب للليدربورد (٢ لـ ٢٠ حرف من غير @ أو لينكات). غيّره من «بياناتك».'}));
  else a.appendChild(h('button',{class:'btn',type:'button',text:'ضيفني في الليدربورد',onclick:function(){avSync(function(){lbSet(true,bn)})}}));
  if(AUI.lbMsg)a.appendChild(h('p',{class:'pmsg',role:'status',text:AUI.lbMsg}));s.appendChild(a);return s}
 var cw=AUI.cw||{},al=AUI.cfil!=='study',rows=(AUI.fr||[]).filter(function(f){return f.kind==='friend'}).map(function(f){var ex=[];if(f.streak!==null&&f.streak>0)ex.push('🔥'+AR(f.streak));if(f.fin_today===true)ex.push('خلّص النهارده ✓');return {nick:f.nick,pts:(+f.weekly||0)+(al?(+(cw.f&&cw.f[f.id])||0):0),me:false,ex:ex.join(' '),av:f.avatar}});
 var mw=(typeof AUI.myw==='number'?AUI.myw:0)+(al?(+cw.me||0):0);rows.push({nick:LB.nick||'أنت',pts:mw,me:true,ex:'',av:LB.av});rows.sort(function(a,b){return b.pts-a.pts});var mypos=0;rows.forEach(function(r,i){if(r.me)mypos=i+1});
 s.appendChild(h('div',{class:'rk'},h('div',{},h('small',{text:'ترتيبك بين أصحابك'}),h('b',{text:rows.length>1?AR(mypos):'—'})),h('div',{},h('small',{text:'نقاط الأسبوع'}),h('b',{text:AR(mw)})),h('div',{},h('small',{text:'نقاطك'}),h('b',{text:AR(ptsTotal()+(al?(+cw.tot||0):0))}))));var sg=h('div',{class:'zcgseg',role:'tablist'});[['all','الكل'],['study','المذاكرة فقط']].forEach(function(o){sg.appendChild(h('button',{type:'button',role:'tab','aria-selected':String((o[0]==='all')===al),class:(o[0]==='all')===al?'on':'',text:o[1],onclick:function(){AUI.cfil=o[0];socialRender()}}))});s.appendChild(sg);s.appendChild(h('p',{class:'sub zcgsm',text:al?'الكل: نقاط المذاكرة + نقاط التحدي.':'المذاكرة فقط: من المهام المخلّصة بس.'}));
 s.appendChild(h('h3',{class:'ssub',text:'ليدربورد الأصدقاء'}));s.appendChild(h('p',{class:'sub',text:'ترتيبك انت وأصحابك بنقاط الأسبوع. بتتصفّر كل اثنين.'}));
 var t=h('div',{class:'lbt'});if(rows.length>1){rows.forEach(function(r,i){t.appendChild(lbRow(i+1,r.nick,r.pts,r.me,r.ex,r.av))});s.appendChild(t)}
 else s.appendChild(h('p',{class:'sub',text:'لسه معندكش أصحاب. ضيف صحابك من «٣ أصدقائي» وهتظهروا هنا.'}));
 var bn2=boardName();if(bn2&&bn2!==LB.nick){LB.nick=bn2;save('dash-lb.v1',LB);lbPush()}
 var st=h('div',{});st.appendChild(h('p',{class:'sub',text:'اسمك وصورتك (لو ضفتها) ونقاطك بتظهر لباقي المستخدمين. الاسم والصورة من «ملفي».'}));
 var dt=h('details',{class:'frm'},h('summary',{text:'إعدادات الليدربورد'}));
 var row=h('div',{class:'avrow'});row.appendChild(photoPicker('me',PH.me?'غيّر الصورة':'ضيف صورة'));if(PH.me)row.appendChild(h('button',{class:'btn ghost sm',type:'button',text:'شيل الصورة',onclick:function(){dropPhoto('me')}}));dt.appendChild(row);
 dt.appendChild(h('button',{class:'btn ghost dng',type:'button',text:'اخفيني من الليدربورد',onclick:function(){lbSet(false)}}));st.appendChild(dt);
 if(AUI.lbMsg)st.appendChild(h('p',{class:'pmsg',role:'status',text:AUI.lbMsg}));s.appendChild(st);return s}
function secFr(){if(!LB.on)return lockNote();var s=h('div',{});
 var fr=AUI.fr||[],inc=fr.filter(function(f){return f.kind==='incoming'}),out=fr.filter(function(f){return f.kind==='outgoing'}),ff=fr.filter(function(f){return f.kind==='friend'});
 var a=sxHead('ضيف صاحب','كودك ابعته لصاحبك، أو اكتب كود صاحبك.');a.appendChild(h('div',{class:'codebox',text:AUI.code||'...'}));
 if(AUI.code&&navigator.clipboard)a.appendChild(h('button',{class:'btn ghost sm',type:'button',text:'انسخ كودي',onclick:function(){navigator.clipboard.writeText(AUI.code).then(function(){sxMsg('اتنسخ.')},function(){})}}));
 var ci=h('input',{type:'text',maxlength:'8',placeholder:'كود صاحبك',id:'frc',autocapitalize:'characters'});a.appendChild(ci);
 a.appendChild(h('button',{class:'btn',type:'button',text:'ابعت طلب صداقة',onclick:function(){var v=(ci.value||'').trim();if(!v){sxMsg('اكتب الكود الأول.');return}rpc('friend_request',{p_code:v}).then(function(x){sxMsg(x.ok?sbMsgOf(x.j):'مقدرتش أبعت الطلب.');friendsLoad()})}}));
 if(AUI.smsg)a.appendChild(h('p',{class:'pmsg',role:'status',text:AUI.smsg}));
 var chb=h('button',{type:'button',class:'row zfrch',onclick:function(){chgOpen()}},h('span',{class:'zcgi'},ico('trophy',20)),h('span',{},'التحديات',h('span',{class:'sub',text:' · تحدّى صاحبك في مادة'})),AUI.chgN?h('b',{class:'chbadge',text:AR(AUI.chgN)}):'',ico('chv',16));s.appendChild(chb);
 if(inc.length||out.length){var r=sxHead('الطلبات ('+AR(inc.length+out.length)+')','');
  inc.forEach(function(f){r.appendChild(h('div',{class:'lbr'},h('span',{text:f.nick+' عايز يضيفك'}),h('button',{class:'btn sm',type:'button',text:'قبول',onclick:function(){rpc('friend_respond',{p_id:f.id,p_accept:true}).then(friendsLoad)}}),h('button',{class:'btn ghost sm',type:'button',text:'رفض',onclick:function(){rpc('friend_respond',{p_id:f.id,p_accept:false}).then(friendsLoad)}})))});
  out.forEach(function(f){r.appendChild(h('div',{class:'lbr'},h('span',{text:'طلبك لـ '+f.nick+' مستني الرد'}),h('button',{class:'btn ghost sm',type:'button',text:'إلغاء',onclick:function(){rpc('friend_remove',{p_id:f.id}).then(friendsLoad)}})))});s.appendChild(r)}
 var w=sxHead('أصحابي ('+AR(ff.length)+')'+(chTotal()?' · '+AR(chTotal())+' جديد':''),'');
 if(!ff.length)w.appendChild(h('p',{class:'sub zfempty',text:'لسه معندكش أصحاب. ابعت كودك لصاحبك أو اكتب كوده تحت في «ضيف صاحب»، وبعدين تقدروا تتشاتوا وتتحدوا بعض.'}));
 ff.forEach(function(f){var ex=[];if(f.streak!==null&&f.streak>0)ex.push('🔥'+AR(f.streak));if(f.fin_today===true)ex.push('خلّص النهارده ✓');w.appendChild(h('div',{class:'lbr'},f.avatar&&/^data:image\//.test(f.avatar)?h('img',{class:'lba',alt:'',src:f.avatar,'data-nick':f.nick}):h('span',{class:'lba ini',text:(f.nick||'؟').charAt(0)}),h('span',{text:f.nick},ex.length?h('small',{class:'lbx',text:' '+ex.join(' ')}):''),h('button',{class:'btn ghost sm chbtn',type:'button','aria-label':'محادثة مع '+f.nick,onclick:function(){chatOpen(f)}},ico('chat',17),' ',(AUI.un&&AUI.un[f.id])?h('b',{class:'chbadge',text:AR(AUI.un[f.id])}):'')))});
 var sh=LB.share!==false,dt=h('details',{class:'frm'},h('summary',{text:'إدارة الأصحاب والخصوصية'}));
 ff.forEach(function(f){dt.appendChild(h('div',{class:'lbr'},h('span',{text:f.nick}),h('button',{class:'btn ghost sm',type:'button',text:'شيل',onclick:function(){if(confirm('تشيل '+f.nick+' من أصحابك؟'))chPurge(f.id).then(function(){return rpc('friend_remove',{p_id:f.id})}).then(friendsLoad)}})))});
 dt.appendChild(h('p',{class:'sub',text:'صحابك بيشوفوا اسمك وصورتك (لو ضفتها) ونقاطك. السلسلة وخلصت النهارده بس لو المشاركة شغالة. محدش بيشوف موادك.'}));
 dt.appendChild(h('button',{class:'btn ghost',type:'button',text:sh?'مشاركة السلسلة: شغّالة (دوس تقفل)':'مشاركة السلسلة: مقفولة (دوس تشغّل)',onclick:function(){LB.share=!sh;save('dash-lb.v1',LB);lbPush();socialRender()}}));
 var ss=LB.stats===true;dt.appendChild(h('p',{class:'sub',text:'إحصائيات المذاكرة (اختيارية): لو شغّلتها، صحابك بس هيشوفوا في بروفايلك دقايق التركيز، المهام المخلّصة، الأيام اللي ذاكرت فيها ونقاط آخر ٧ أيام. مفيش مواد ولا درجات ولا تفاصيل تانية. مقفولة من الأساس وتقدر تقفلها في أي وقت.'}));
 dt.appendChild(h('button',{class:'btn ghost',type:'button',text:ss?'مشاركة إحصائيات المذاكرة: شغّالة (دوس تقفل)':'مشاركة إحصائيات المذاكرة: مقفولة (دوس تشغّل)',onclick:function(){LB.stats=!ss;save('dash-lb.v1',LB);statsPush();socialRender()}}));
 w.appendChild(dt);s.appendChild(w);s.appendChild(a);return s}
function secGr(){if(!LB.on)return lockNote();var s=h('div',{});
 var gr=AUI.gr||[],a=sxHead('مجموعاتي ('+AR(gr.length)+')',gr.length?'دوس على المجموعة علشان تشوف ترتيبها.':'مش في أي مجموعة. اعمل واحدة أو ادخل بكود من تحت.');
 gr.forEach(function(g){var open=AUI.gb&&AUI.gb.id===g.id;a.appendChild(h('button',{type:'button',class:'lbr grow',onclick:function(){if(open){AUI.gb=null;socialRender();return}rpc('group_board',{p_id:g.id}).then(function(x){AUI.gb={id:g.id,rows:x.ok&&Array.isArray(x.j)?x.j:[]};socialRender()})}},h('span',{text:g.name+' ('+AR(g.members)+') · كود '+g.code}),h('em',{text:AR(g.weekly)})));
  var gu0=(AUI.gun||{})[g.id],gn0=gu0?Number(gu0.n)||0:0;a.appendChild(h('button',{class:'btn sm zgchat',type:'button',onclick:function(){chatOpen({id:g.id,group:true,nick:g.name,members:g.members})}},ico('chat',17),' شات المجموعة'+(gn0?' ('+AR(gn0)+' جديد)':'')));
  if(open){var t=h('div',{class:'lbt'});AUI.gb.rows.forEach(function(r){t.appendChild(lbRow(r.pos,r.nick,r.weekly,r.me,'',r.avatar))});a.appendChild(t);a.appendChild(h('button',{class:'btn ghost sm dng',type:'button',text:'اخرج من المجموعة',onclick:function(){if(confirm('تخرج من '+g.name+'؟'))(g.members<=1?chPurge('g'+g.id):Promise.resolve()).then(function(){return rpc('group_leave',{p_id:g.id})}).then(function(){AUI.gb=null;groupsLoad()})}}))}});s.appendChild(a);
 var b=h('details',{class:'frm sx'},h('summary',{text:'اعمل مجموعة أو ادخل بكود'}));
 var gn=h('input',{type:'text',maxlength:'30',placeholder:'اسم مجموعة جديدة'});b.appendChild(gn);
 b.appendChild(h('button',{class:'btn',type:'button',text:'اعمل مجموعة',onclick:function(){var v=(gn.value||'').trim();if(v.length<2){sxMsg('اسم المجموعة قصير.');return}rpc('group_create',{p_name:v}).then(function(x){sxMsg(x.ok?(x.j==='limit'?'وصلت للحد الأقصى (٣ مجموعات).':'المجموعة اتعملت. كودها: '+x.j):'مقدرتش أعمل المجموعة.');groupsLoad()})}}));
 var jc=h('input',{type:'text',maxlength:'8',placeholder:'كود مجموعة موجودة',autocapitalize:'characters'});b.appendChild(jc);
 b.appendChild(h('button',{class:'btn ghost',type:'button',text:'ادخل المجموعة',onclick:function(){var v=(jc.value||'').trim();if(!v){sxMsg('اكتب الكود.');return}rpc('group_join',{p_code:v}).then(function(x){sxMsg(x.ok?sbMsgOf(x.j):'مقدرتش أدخل.');groupsLoad()})}}));
 if(AUI.smsg)b.appendChild(h('p',{class:'pmsg',role:'status',text:AUI.smsg}));s.appendChild(b);return s}
function adminSection(){var s=h('div',{class:'sx adm'});s.appendChild(h('h3',{class:'ssub',text:'لوحة الأدمن'}));
 var ta=h('textarea',{maxlength:'500',rows:'3',placeholder:'اكتب رسالة لكل المستخدمين (بتظهر في الإشعارات)'});s.appendChild(ta);
 s.appendChild(h('button',{class:'btn',type:'button',text:'ابعت للكل',onclick:function(){var v=(ta.value||'').trim();if(!v)return;sbAuthed('/rest/v1/admin_messages',{method:'POST',prefer:'return=minimal',body:{body:v}}).then(function(x){AUI.smsg=x.ok?'الرسالة اتبعتت.':'مقدرتش أبعت الرسالة.';if(x.ok)ta.value='';admLoad();socialRender()})}}));
 (AUI.am||[]).forEach(function(m){s.appendChild(h('div',{class:'lbr'},h('span',{text:m.body}),h('button',{class:'btn ghost sm',type:'button',text:'امسح',onclick:function(){sbAuthed('/rest/v1/admin_messages?id=eq.'+m.id,{method:'DELETE'}).then(admLoad)}})))});
 s.appendChild(h('h3',{class:'ssub',text:'القصص الحالية'}));var as=AUI.as||[];if(!as.length)s.appendChild(h('p',{class:'sub',text:'مفيش قصص دلوقتي.'}));as.forEach(function(m){s.appendChild(h('div',{class:'lbr'},h('span',{text:m.nick+': '+(m.body||'')+(m.has_photo?' [صورة]':'')+(m.video_path?' [فيديو]':'')}),h('button',{class:'btn ghost sm',type:'button',text:'امسح',onclick:function(){stDelete(m.id).then(function(){rpc('admin_stories').then(function(y){AUI.as=y.ok&&Array.isArray(y.j)?y.j:[];socialRender()})})}})))});
 s.appendChild(h('h3',{class:'ssub',text:'كل المستخدمين'}));
 var ab=AUI.ab||[];s.appendChild(h('p',{class:'sub',text:'العدد الكلي: '+AR(ab.length?ab[0].total:0)}));
 var t=h('div',{class:'lbt'});ab.forEach(function(r){t.appendChild(lbRow(r.pos,r.nick,r.pts,false,r.full_name?('· '+r.full_name):'',r.avatar))});s.appendChild(t);return s}
var lbAsk=false;function lbLoadOnce(){if(lbAsk)return;lbAsk=true;lbLoad()}
function gateShow(){if(!AC||AU||OB||sessionStorage.getItem('dash-gate'))return;if(ui.tab==='teachers'&&S.mine===null)return;var box=h('div',{class:'amod',id:'gate',role:'dialog','aria-modal':'true'}),card=h('div',{class:'acard'});
 var ic=document.querySelector('link[rel=icon]');card.classList.add('gatec');if(ic)card.appendChild(h('img',{class:'wzlogo',alt:'',src:ic.href}));card.appendChild(h('h2',{text:'أهلًا في Thanawya Plus'}));card.appendChild(h('p',{class:'sub',text:'اعمل حساب بيوزرنيم وباسورد (من غير إيميل) علشان جدولك ونقاطك وامتحاناتك تتحفظ وتلاقيها على أي جهاز، وتدخل الليدر بورد. تقدر تكمل من غير حساب.'}));
 card.appendChild(h('button',{class:'btn',type:'button',text:'سجّل الدخول',onclick:function(){sessionStorage.setItem('dash-gate','1');box.remove();ui.tab='profile';render()}}));
 card.appendChild(h('button',{class:'lnkbtn',type:'button',text:'كمّل من غير حساب',onclick:function(){sessionStorage.setItem('dash-gate','1');box.remove()}}));box.appendChild(card);document.body.appendChild(box)}
function acctBoot(){if(!AC)return;if(AU)ensureFresh().then(function(){admLoad();if(AU&&SY.mode==='on'&&SY.uid===AU.uid)pullRemote().then(function(r){if(r.row&&r.row.data){var d=r.row.data,ch=false;SYNCK.forEach(function(k){if(k in d&&((d._t&&d._t[k])||0)>(SYT[k]||0))ch=true});if(ch)applyRemote(d,'merge')}})});else setTimeout(gateShow,600)}

function ptsCard(){var tot=ptsTotal(),lv=Math.floor(tot/200),nm=LVN[Math.min(lv,LVN.length-1)],wk=dkey(dayAdd(sday(),-6)),td=dkey(sday());
 var c=h('div',{class:'ptsc'},h('span',{class:'sub',text:'نقاطك'}),h('div',{class:'big',text:AR(tot)}),
  h('div',{class:'row2'},h('span',{text:'النهارده: '+AR(ptsSince(td))}),h('span',{text:'آخر ٧ أيام: '+AR(ptsSince(wk))}),h('span',{text:'مذاكرة: '+fmtMin(minsRange(7))+' (٧ أيام)'})),
  h('div',{class:'lv',text:'المستوى '+AR(lv+1)+': '+nm+'. باقي '+AR(200-tot%200)+' نقطة للمستوى الجاي'}),h('div',{class:'bar'},h('i',{style:'width:'+(tot%200)/2+'%'})));
 c.appendChild(h('p',{class:'sub',text:'+١٠ لكل مادة ✓، +٥ لو خلصت يومك كله، +٢ لكل مهمة قبل الشامل، ونقاط الاستمرار. النقاط بتيجي بس لما تخلّص المادة فعلًا، والمؤقت مش بيدّي نقاط. أول ما تدوس ✓ أو ✗ بتتقفل لباقي اليوم ومتتغيرش.'}));return c}
var tbarEl=null,tbarT=null;
function timerSave(){save('dash-timer.v1',S.timer)}
function timerStart(e,min){min=Math.max(1,Math.min(180,Math.round(+min||25)));S.timer={id:e.id,subject:e.subject,dur:min,end:Date.now()+min*60000,done:false};timerSave();ui.tp=null;timerTick();render();try{focPush()}catch(x){}}
function timerStop(){S.timer=null;timerSave();timerTick();render();try{focStop()}catch(x){}}
function timerTick(){try{if(!tbarEl){tbarEl=document.getElementById('tbar');if(!tbarEl){tbarEl=h('div',{id:'tbar',hidden:true,role:'status'});var nv=document.getElementById('nav');nv.parentNode.insertBefore(tbarEl,nv)}}
 var t=S.timer;if(!t){tbarEl.hidden=true;tbarEl.textContent='';tbarEl.dataset.m='';if(tbarT){clearInterval(tbarT);tbarT=null}return}
 if(!tbarT)tbarT=setInterval(timerTick,1000);
 var left=t.end-Date.now();
 if(left<=0){if(!t.done){t.done=true;minsAdd(t.subject,t.dur);ptsSave();timerSave();try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}if(ui.tab==='profile'||ui.tab==='home'||ui.tab==='plan')render()}
  if(tbarEl.dataset.m!=='done'){tbarEl.dataset.m='done';tbarEl.textContent='';tbarEl.hidden=false;
   tbarEl.appendChild(h('div',{class:'tt'},h('strong',{text:'خلص الوقت: '+t.subject}),h('span',{text:'خلصت المادة؟'})));
   tbarEl.appendChild(h('button',{type:'button',text:'✓ خلصتها',onclick:function(){var x=S.timer;if(String(x.id).indexOf('free:')===0){timerStop();return}var m=(S.marks[dkey(sday())]||{})[x.id];if(m===undefined){ui.cf={id:x.id,v:true};ui.tab='home'}render();timerTick()}}));
   tbarEl.appendChild(h('button',{type:'button',class:'g',text:'لأ',onclick:function(){timerStop()}}))}
  return}
 var sec=Math.ceil(left/1000);
 if(tbarEl.dataset.m!=='run'){tbarEl.dataset.m='run';tbarEl.textContent='';tbarEl.hidden=false;
  tbarEl.appendChild(h('div',{class:'tt'},h('strong',{text:'بتذاكر: '+t.subject}),h('span',{class:'tm',id:'tbm',text:''})));
  tbarEl.appendChild(h('button',{type:'button',class:'g',text:'إلغاء',onclick:function(){timerStop()}}))}
 var el=document.getElementById('tbm');if(el)el.textContent=pad(Math.floor(sec/60))+':'+pad(sec%60)}catch(err){}}
function timerPicker(e){var inp=h('input',{type:'number',inputmode:'numeric',min:'1',max:'180',placeholder:'دقايق','aria-label':'مدة المؤقت بالدقايق'});
 var w=h('div',{class:'tpk'});[15,25,45,60].forEach(function(m){w.appendChild(h('button',{type:'button',text:AR(m)+' د',onclick:function(){timerStart(e,m)}}))});
 w.appendChild(inp);w.appendChild(h('button',{type:'button',class:'go',text:'ابدأ',onclick:function(){timerStart(e,inp.value||25)}}));return w}
function setMark(id,v){var k=dkey(sday()),cur=(S.marks[k]||{})[id];if(cur!==undefined){ui.cf=null;render();return}S.marks[k]=Object.assign({},S.marks[k]||{});S.marks[k][id]=v;fx(v);ui.cf=null;if(S.timer&&S.timer.id===id){S.timer=null;timerSave();try{focStop()}catch(x){}}var keep=Object.keys(S.marks).sort().slice(-14),o={};keep.forEach(function(x){o[x]=S.marks[x]});S.marks=o;save('dash-marks.v1',S.marks);ptsSync();render()}
function markRow(e,day,hhmm){var m=day[e.id],late=m===undefined&&e.time&&hhmm>=e.time;
  var st=m===true?'خلصتها':m===false?'ما خلصتهاش':late?'فات ميعادها ('+fmtT(e.time)+')':e.time?'ميعادها '+fmtT(e.time):'من غير ميعاد';
  var pl=h('div',{class:'plan'},h('div',{class:'pmain'+(m===true?' sdone':'')},h('strong',{text:e.subject}),h('span',{class:late?'late':'time',text:st})),
   h('div',{class:'pbtns'},h('button',{type:'button',class:'mark','data-on':String(m===true),'aria-pressed':String(m===true),'aria-label':'خلصت '+e.subject,onclick:function(){if(m===undefined){ui.cf={id:e.id,v:true};render()}}},zIc('M5 12l5 5 9-10',20)),
    h('button',{type:'button',class:'mark no','data-on':String(m===false),'aria-pressed':String(m===false),'aria-label':'ما خلصتش '+e.subject,onclick:function(){if(m===undefined){ui.cf={id:e.id,v:false};render()}}},zIc('M6 6l12 12|M18 6L6 18',20))));
  if(m!==undefined){pl.querySelectorAll('.mark').forEach(function(b){b.disabled=true})}
  if(ui.cf&&ui.cf.id===e.id&&m===undefined){var cv=ui.cf.v;var cb=h('div',{class:'cfm',role:'alertdialog'},h('strong',{text:'متأكد؟ مش هتقدر تغيرها'}),h('span',{class:'sub',text:cv?'هتتسجل «خلصتها».':'هتتسجل «ما خلصتهاش».'}),h('div',{class:'pbtns'},h('button',{type:'button',class:'btn primary',text:'أكيد',onclick:function(){setMark(e.id,cv)}}),h('button',{type:'button',class:'btn',text:'لأ',onclick:function(){ui.cf=null;render()}})));pl.appendChild(cb)}
  if(m!==undefined||!S.pts)return pl;var tb=h('button',{type:'button',class:'tbtn','aria-label':'مؤقت '+e.subject,text:(S.timer&&S.timer.id===e.id)?'مؤقت شغال':'مؤقت',onclick:function(){ui.tp=ui.tp===e.id?null:e.id;render()}});
  var wr=h('div',{class:'pwrap'},pl,h('div',{class:'tpk'},tb));if(ui.tp===e.id)wr.appendChild(timerPicker(e));return wr}
function todayView(){
 var f=document.createDocumentFragment(),now=new Date(),list=entries(now.getDay()),day=S.marks[dkey(now)]||{},hhmm=pad(now.getHours())+':'+pad(now.getMinutes());
 if(!list.length){f.appendChild(h('p',{text:'مفيش جدول لليوم ده لسه. ضيفه من «عدّل جدولي».'}));f.appendChild(h('button',{class:'btn',type:'button',text:'ضيف جدولك',onclick:function(){ui.pmode='edit';render()}}));return f}
 var done=list.filter(function(e){return day[e.id]===true}).length,open=list.filter(function(e){return day[e.id]===undefined}).length;
 f.appendChild(h('p',{class:'sub',text:done+' من '+list.length+' خلصتهم النهارده'}));
 if(now.getHours()>=21&&open>0)f.appendChild(h('div',{class:'callout warn'},h('strong',{text:'قفّل يومك'}),'فاضل '+mawad(open)+' من غير علامة. علّم على كل مادة: خلصتها ولا لأ.'));
 list.forEach(function(e){f.appendChild(markRow(e,day,hhmm))});
 return f}
function editView(){
 var f=document.createDocumentFragment(),sc=S.schedule;
 function reset(){ui.editId=null;ui.delId=null;ui.sub='';ui.time='';ui.err=''}
 var s=h('div',{class:'seg',role:'group','aria-label':'نوع الجدول'});
 [['daily','يومي'],['weekly','أسبوعي']].forEach(function(o){s.appendChild(h('button',{type:'button','aria-pressed':sc.mode===o[0],text:o[1],onclick:function(){reset();sc.mode=o[0];save('dash-schedule.v1',sc);render()}}))});f.appendChild(s);
 if(sc.mode==='weekly'){var d=h('div',{class:'seg',role:'group','aria-label':'اليوم'});DAYS.forEach(function(x){d.appendChild(h('button',{type:'button','aria-pressed':ui.eday===x[0],text:x[1],onclick:function(){reset();ui.eday=x[0];render()}}))});f.appendChild(d)}
 f.appendChild(h('p',{class:'sub',text:sc.mode==='daily'?'المواد دي بتتكرر كل يوم وبتظهر كل يوم في الرئيسية.':'مواد يوم '+DAYS.filter(function(x){return x[0]===ui.eday})[0][1]+' بس. بتظهر في الرئيسية مع المواد اليومية.'}));
 var list=sc.mode==='daily'?sc.daily:(sc.week[String(ui.eday)]||[]);
 function write(l){if(sc.mode==='daily')sc.daily=l;else sc.week[String(ui.eday)]=l;save('dash-schedule.v1',sc);render()}
 if(!list.length)f.appendChild(h('p',{text:'لسه مضفتش مواد. اكتب المادة تحت وضيفها.'}));
 list.slice().sort(function(a,b){return (a.time||'99:99').localeCompare(b.time||'99:99')}).forEach(function(e){
  var confirmDel=ui.delId===e.id;
  f.appendChild(h('div',{class:'plan'+(ui.editId===e.id?' editing':'')},h('div',{class:'pmain'},h('strong',{text:e.subject}),h('span',{class:'time',text:e.time?fmtT(e.time):'من غير ميعاد'})),
   h('div',{class:'pbtns'},h('button',{type:'button',class:'mark',text:'عدّل','aria-label':'عدّل '+e.subject,onclick:function(){ui.editId=e.id;ui.delId=null;ui.err='';ui.sub=e.subject;ui.time=e.time||'';ui.focus=true;render()}}),
   h('button',{type:'button',class:'mark no'+(confirmDel?' sure':''),text:confirmDel?'متأكد؟ امسح':'امسح','aria-label':'امسح '+e.subject,onclick:function(){if(!confirmDel){ui.delId=e.id;render();return}ui.delId=null;if(ui.editId===e.id){ui.editId=null;ui.sub='';ui.time=''}write(list.filter(function(z){return z.id!==e.id}))}}))))});
 function submit(){var v=ui.sub.trim().slice(0,60);if(!v)return;
  var dup=list.some(function(z){return z.subject.trim()===v&&z.id!==ui.editId});
  if(dup){ui.err='المادة دي مضافة قبل كده.';ui.focus=true;render();return}
  if(!ui.editId&&list.length>=20){ui.err='وصلت للحد الأقصى: ٢٠ مادة في اليوم.';render();return}
  var t=ui.time,id=ui.editId;ui.sub='';ui.time='';ui.err='';ui.editId=null;ui.delId=null;ui.focus=true;
  write(id?list.map(function(z){return z.id===id?{id:z.id,subject:v,time:t}:z}):list.concat([{id:nid(),subject:v,time:t}]))}
 var add;
 var si=h('input',{type:'text',id:'subin',maxlength:'60',value:ui.sub,enterkeyhint:'done',oninput:function(ev){ui.sub=ev.target.value;add.disabled=ui.sub.trim()===''},onkeydown:function(ev){if(ev.key==='Enter'){ev.preventDefault();submit()}}});
 var ti=h('input',{type:'time',dir:'ltr',value:ui.time,oninput:function(ev){ui.time=ev.target.value}});
 add=h('button',{class:'btn primary',type:'button',text:ui.editId?'احفظ التعديل':'ضيف المادة',onclick:submit});add.disabled=ui.sub.trim()==='';
 f.appendChild(h('div',{class:'field'},h('span',{text:ui.editId?'تعديل المادة':'المادة'}),si));f.appendChild(h('div',{class:'field'},h('span',{text:'الميعاد (اختياري)'}),ti));
 if(ui.err)f.appendChild(h('p',{class:'late',role:'alert',text:ui.err}));
 f.appendChild(h('div',{class:'cta'},add,ui.editId?h('button',{class:'btn',type:'button',text:'إلغاء',onclick:function(){reset();render()}}):null));
 return f}
function examView(){
 var f=document.createDocumentFragment(),X=S.exam;
 function sv(){save('dash-exam.v1',X)}
 function setSubject(){var v=(document.getElementById('xsub').value||'').trim().slice(0,40);if(v===X.subject)return;X.subject=v;sv()}
 f.appendChild(h('div',{class:'field'},h('span',{text:'مادة الشامل'}),h('input',{type:'text',id:'xsub',maxlength:'40',value:X.subject,placeholder:'مثال: فيزياء',enterkeyhint:'done',onchange:setSubject,onkeydown:function(ev){if(ev.key==='Enter'){ev.preventDefault();setSubject();ev.target.blur();render()}}})));
 var n=X.tasks.filter(function(t){return t.done}).length;
 f.appendChild(h('div',{class:'bar'},h('span',{style:'width:'+(X.tasks.length?n/X.tasks.length*100:0)+'%'})));
 f.appendChild(h('p',{class:'sub',text:X.tasks.length?(X.subject?'مهام شامل '+X.subject+': ':'')+n+' من '+X.tasks.length+' خلصوا':'مهام الشامل'+(X.subject?' ('+X.subject+')':'')}));
 if(!X.tasks.length)f.appendChild(h('p',{text:'لسه مكتبتش مهام. اكتب أول مهمة تحت، زي «حل أسئلة الفصل الأول».'}));
 X.tasks.forEach(function(t){var on=!!t.done,cd=ui.xdel===t.id;
  f.appendChild(h('div',{class:'xrow'+(ui.xedit===t.id?' editing':'')},
   h('button',{type:'button',class:'row','aria-pressed':String(on),onclick:function(){t.done=!on;ptsTask(t.id,!on);sv();render()}},h('span',{class:'box','aria-hidden':'true'},on?zIc('M5 12l5 5 9-10',16):''),h('span',{class:on?'done':'',text:t.text})),
   h('button',{type:'button',class:'mark',text:'عدّل','aria-label':'عدّل '+t.text,onclick:function(){ui.xedit=t.id;ui.xdel=null;ui.xtext=t.text;ui.focus='xin';render()}}),
   h('button',{type:'button',class:'mark no'+(cd?' sure':''),text:cd?'متأكد؟ امسح':'امسح','aria-label':'امسح '+t.text,onclick:function(){if(!cd){ui.xdel=t.id;render();return}ui.xdel=null;if(ui.xedit===t.id){ui.xedit=null;ui.xtext=''}X.tasks=X.tasks.filter(function(z){return z.id!==t.id});sv();render()}})))});
 var add;
 function submit(){var v=(ui.xtext||'').trim().slice(0,100);if(!v)return;
  if(ui.xedit){X.tasks=X.tasks.map(function(z){return z.id===ui.xedit?{id:z.id,text:v,done:z.done}:z})}
  else{if(X.tasks.length>=30){ui.xerr='وصلت للحد الأقصى: ٣٠ مهمة.';render();return}X.tasks.push({id:nid(),text:v,done:false})}
  ui.xtext='';ui.xedit=null;ui.xdel=null;ui.xerr='';ui.focus='xin';sv();render()}
 var inp=h('input',{type:'text',id:'xin',maxlength:'100',value:ui.xtext||'',enterkeyhint:'done',oninput:function(ev){ui.xtext=ev.target.value;add.disabled=ui.xtext.trim()===''},onkeydown:function(ev){if(ev.key==='Enter'){ev.preventDefault();submit()}}});
 add=h('button',{class:'btn primary',type:'button',text:ui.xedit?'احفظ التعديل':'ضيف المهمة',onclick:submit});add.disabled=(ui.xtext||'').trim()==='';
 f.appendChild(h('div',{class:'field'},h('span',{text:ui.xedit?'تعديل المهمة':'مهمة جديدة'}),inp));
 if(ui.xerr)f.appendChild(h('p',{class:'late',role:'alert',text:ui.xerr}));
 f.appendChild(h('div',{class:'cta'},add,ui.xedit?h('button',{class:'btn',type:'button',text:'إلغاء',onclick:function(){ui.xedit=null;ui.xtext='';render()}}):null));
 if(X.tasks.length&&n===X.tasks.length)f.appendChild(h('p',{class:'sub',text:'كل المهام خلصت. بالتوفيق في الشامل!'}));
 return f}
var LT=[[6,'englishawy','محاضرة جديدة',0],[2,'englishawy','محاضرة جديدة',0],[6,'john','محاضرة جديدة',0],[2,'mai','محاضرة جديدة',0],[6,'abdelgwad','محاضرة جديدة',0],[6,'abdelmaaboud','محاضرة جديدة',0],[2,'abdelmaaboud','محاضرة جديدة',0],[0,'essam','محاضرة جديدة',0],[3,'essam','محاضرة جديدة',0]];
function ltimes(){var g=group('نزول المحاضرات','مواعيد المحاضرات الجديدة'),L=mine(),ids=L.map(function(t){return t.id}),nm={};L.forEach(function(t){nm[t.id]=t.name});
 if(!L.length)g.appendChild(h('p',{class:'sub',text:'اختار مدرسينك الأول من تبويب المدرسين.'}));
 var tdn=sday().getDay(),used={};
 DAYS.forEach(function(d){var rows=LT.filter(function(r){return r[0]===d[0]&&ids.indexOf(r[1])>=0});
  var c=h('div',{class:'lt'+(d[0]===tdn?' today':'')},h('strong',{text:d[1]+(d[0]===tdn?' (النهارده)':'')}));
  if(!rows.length)c.appendChild(h('div',{class:'sub',text:'مفيش'}));
  rows.forEach(function(r){used[r[1]]=1;c.appendChild(h('div',{class:'ltl'},h('span',{class:'tx'},h('b',{text:nm[r[1]]+': '}),r[2])))});g.appendChild(c)});
 var none=L.filter(function(t){return !used[t.id]}).map(function(t){return t.name});
 if(none.length){var c3=h('div',{class:'lt'},h('strong',{text:'مفيش جدول معلن'}));c3.appendChild(h('div',{class:'ltl'},h('span',{class:'tx'},none.join('، ')+': محتاج تدخل المنصة')));g.appendChild(c3)}
 g.appendChild(h('p',{class:'ltn',text:'مواعيد نزول المحاضرات الجديدة'}));
 return g}
function examsCard(){
 var gx=pgroup('الامتحانات','امتحاناتي','cal');
 gx.appendChild(h('p',{class:'sub',text:'ضيف امتحاناتك بالتاريخ والساعة بتوقيت القاهرة، والعداد في الرئيسية بيعد لأقربهم.'}));
 var xc=h('div',{class:'set xcard'}),xl=S.exams.slice().sort(function(a,b){return a.at-b.at}),xn=Date.now();
 if(!xl.length)xc.appendChild(h('p',{class:'xempty',text:'لسه ما ضفتش امتحانات. ضيف أول امتحان من تحت.'}));
 xl.forEach(function(e){var dd=Math.ceil((e.at-xn)/86400000),past=e.at+86400000<=xn,chip=past?'عدّى':(e.at<=xn?'النهارده':dd<=1?'بكرة':'بعد '+AR(dd)+' يوم');
  xc.appendChild(h('div',{class:'xe'+(past?' past':'')},h('div',{class:'xei'},h('strong',{text:e.subject}),h('span',{class:'sub',text:cairoLabel(e.at,e.timed)})),h('span',{class:'xchip',text:chip}),h('button',{class:'xdel',type:'button','aria-label':'احذف '+e.subject,text:'✕',onclick:function(){S.exams=S.exams.filter(function(x){return x.id!==e.id});save('dash-exams.v1',S.exams);render()}})))});
 var xs=h('input',{type:'text',maxlength:'40',placeholder:'مثلاً: فيزياء'}),xd=h('input',{type:'date'}),xt=h('input',{type:'time'}),xm=h('p',{class:'xmsg',text:''});
 var fm=h('div',{class:'xform'},h('p',{class:'xft',text:'ضيف امتحان'}),h('label',{class:'field'},h('span',{text:'المادة'}),xs),h('div',{class:'xgrid'},h('label',{class:'field'},h('span',{text:'التاريخ'}),xd),h('label',{class:'field'},h('span',{text:'الساعة (اختياري)'}),xt)),h('p',{class:'sub',text:'من غير ساعة العداد بيعد لحد بداية اليوم.'}),
  h('button',{class:'btn primary xadd',type:'button',text:'ضيف الامتحان',onclick:function(){var s=xs.value.trim();if(!s||!xd.value){xm.textContent='اكتب المادة واختار التاريخ.';return}var at=cairoMs(xd.value,xt.value||'00:00');if(isNaN(at)){xm.textContent='التاريخ مش مظبوط.';return}S.exams.push({id:'x'+Date.now(),subject:s.slice(0,40),at:at,timed:!!xt.value});save('dash-exams.v1',S.exams);render()}}),xm);
 xc.appendChild(fm);gx.appendChild(xc);return gx}

var REV=load('dash-rev.v1',{});if(!REV||typeof REV!=='object'||Array.isArray(REV))REV={};
function revPhase(d){return d>=5?['📚','تغطية وفهم','ذاكر الدروس اللي لسه ما خلصتهاش وحل تمارين عليها.']:d>=3?['🧠','مراجعة مركّزة','لخّص وراجع نقط ضعفك.']:d===2?['📝','حل نماذج','حل امتحانات سابقة بالوقت الحقيقي.']:d===1?['🌙','مراجعة خفيفة','قراءة سريعة للملخصات ونوم بدري. من غير مذاكرة جديدة.']:['🎯','يوم الامتحان','راجع القوانين بس، وروح بدري.']}
function revPlan(e){var now=Date.now(),days=Math.ceil((e.at-now)/86400000),out=[];if(days<0)return out;var t0=sday();for(var i=0;i<=Math.min(days,14);i++){var d=days-i;out.push({k:dkey(dayAdd(t0,i)),d:d,ph:revPhase(d),i:i})}return out}
function revCard(){
 var g=pgroup('المراجعة','مخطط المراجعة الذكي','cal'),now=Date.now(),L=S.exams.filter(function(e){return e.at>now-3600000&&e.at-now<60*86400000}).sort(function(a,b){return a.at-b.at}).slice(0,3),today=dkey(sday());
 if(!L.length){g.appendChild(h('p',{class:'sub',text:'ضيف امتحان من تحت وهطلعلك خطة مراجعة يوم بيوم، وأنهي مادة تبدأ بيها النهارده حسب الأقرب.'}));return g}
 g.appendChild(h('p',{class:'sub',text:'الخطة بتتقسم على الأيام اللي فاضلة لكل امتحان: تغطية، مراجعة مركّزة، نماذج، وآخر يوم خفيف. علّم ✓ لما تخلّص مراجعة اليوم. مفيش نقاط هنا، النقاط بتيجي من مهامك بس.'}));
 var tc=h('div',{class:'set xcard zrt'});tc.appendChild(h('p',{class:'xft',text:'النهارده'}));
 var wsum=0;L.forEach(function(e){wsum+=1/Math.max(1,Math.ceil((e.at-now)/86400000))});
 L.forEach(function(e){var days=Math.max(0,Math.ceil((e.at-now)/86400000)),ph=revPhase(days),share=Math.max(10,Math.round(100*(1/Math.max(1,days))/wsum)),on=!!(REV[e.id]&&REV[e.id][today]);
  var b=h('button',{type:'button',class:'zrck'+(on?' on':''),'aria-pressed':on,'aria-label':'علّم مراجعة '+e.subject,onclick:function(){REV[e.id]=REV[e.id]||{};if(on)delete REV[e.id][today];else REV[e.id][today]=1;save('dash-rev.v1',REV);render()}});if(on)b.appendChild(zIc('M5 12l5 5 9-10',18));
  tc.appendChild(h('div',{class:'zrr'},b,h('div',{class:'zri'},h('strong',{text:e.subject+' · '+(days<=0?'النهارده':days===1?'بكرة':'بعد '+AR(days)+' يوم')}),h('span',{class:'zrs',text:ph[0]+' '+ph[1]+' · '+ph[2]})),L.length>1?h('span',{class:'zrsh',text:AR(share)+'٪'}):''))});
 g.appendChild(tc);
 L.forEach(function(e){var pl=revPlan(e),dn=0,miss=0;pl.forEach(function(x){var ok=REV[e.id]&&REV[e.id][x.k];if(ok)dn++;else if(x.k<today)miss++});
  var c=h('div',{class:'set xcard'});c.appendChild(h('div',{class:'zrh'},h('strong',{text:e.subject}),h('span',{class:'sub',text:cairoLabel(e.at,e.timed)})));
  var bar=h('div',{class:'zrbar'},h('span',{class:'zrf',style:'width:'+Math.round(100*dn/Math.max(1,pl.length))+'%'}));c.appendChild(bar);
  c.appendChild(h('p',{class:'sub',text:'خلصت '+AR(dn)+' من '+AR(pl.length)+' يوم مراجعة'+(miss&&pl.length?'. فاتك '+AR(miss)+' يوم، كمّل النهارده ومتحاولش تعوّضهم كلهم مرة واحدة.':'.')}));
  var row=h('div',{class:'zrdays'});pl.forEach(function(x){var ok=REV[e.id]&&REV[e.id][x.k];row.appendChild(h('span',{class:'zrd'+(ok?' ok':'')+(x.k===today?' now':'')+(x.k<today&&!ok?' miss':''),title:x.ph[1],text:x.ph[0]}))});c.appendChild(row);g.appendChild(c)});
 return g}
function examsAll(){var f=document.createDocumentFragment();f.appendChild(revCard());f.appendChild(examsCard());return f}

var MIST=load('dash-mist.v1',[]);if(!Array.isArray(MIST))MIST=[];MIST=MIST.filter(function(m){return m&&typeof m==='object'&&typeof m.q==='string'});
var ZMI=[1,3,7,14,30],zmUi={show:null,subj:'',q:'',a:'',msg:''};
function zmSave(){save('dash-mist.v1',MIST)}
function zmDue(){var t=dkey(sday());return MIST.filter(function(m){return m.n<ZMI.length&&(m.due||'')<=t})}
function zmCard(){
 var g=pgroup('دفتر الأخطاء','دفتر أخطائي','cal'),t=dkey(sday()),due=zmDue();
 g.appendChild(h('p',{class:'sub',text:'اكتب أي سؤال غلطت فيه مع الإجابة الصح. الدفتر بيرجعهولك بعد ١ و٣ و٧ و١٤ و٣٠ يوم لحد ما تتأكد إنك حافظه. مفيش نقاط هنا.'}));
 var rc=h('div',{class:'set xcard'});rc.appendChild(h('p',{class:'xft',text:due.length?'النهارده عليك '+AR(due.length)+' للمراجعة':'مفيش مراجعة النهارده'}));
 if(!due.length)rc.appendChild(h('p',{class:'sub',text:MIST.length?'كل اللي عليك خلص. هيرجعلك التاني في ميعاده.':'ضيف أول سؤال غلطت فيه من تحت.'}));
 var m=due[0];
 if(m){var open=zmUi.show===m.id;
  rc.appendChild(h('div',{class:'zmq'},h('span',{class:'zmsub',text:m.s||'عام'}),h('p',{class:'zmt',text:m.q})));
  if(!open)rc.appendChild(h('button',{class:'btn',type:'button',text:'اعرض الإجابة',onclick:function(){zmUi.show=m.id;render()}}));
  else{rc.appendChild(h('div',{class:'zma'},h('strong',{text:'الصح:'}),h('p',{class:'zmt',text:m.a||'(مفيش ملاحظة)'})));
   rc.appendChild(h('div',{class:'zmbt'},
    h('button',{class:'btn',type:'button',text:'افتكرتها ✓',onclick:function(){m.n=m.n+1;m.due=m.n<ZMI.length?dkey(dayAdd(sday(),ZMI[m.n-1]||30)):'';m.last=t;zmUi.show=null;zmSave();render()}}),
    h('button',{class:'btn',type:'button',text:'نسيتها ✗',onclick:function(){m.n=0;m.due=dkey(dayAdd(sday(),1));m.last=t;zmUi.show=null;zmSave();render()}}))) }}
 g.appendChild(rc);
 var fc=h('div',{class:'set xcard'});fc.appendChild(h('p',{class:'xft',text:'ضيف غلطة'}));
 var subs=entriesAllSubjects?entriesAllSubjects():[];
 var si=h('input',{type:'text',maxlength:'30',placeholder:'المادة، مثلاً: فيزياء',value:zmUi.subj,list:'zmsl'});var dl=h('datalist',{id:'zmsl'});subs.forEach(function(x){dl.appendChild(h('option',{value:x}))});
 var qi=h('textarea',{maxlength:'300',rows:'3',placeholder:'السؤال أو الفكرة اللي غلطت فيها'});qi.value=zmUi.q;
 var ai=h('textarea',{maxlength:'300',rows:'3',placeholder:'الإجابة الصح أو القاعدة'});ai.value=zmUi.a;
 var mg=h('p',{class:'xmsg',text:zmUi.msg||''});
 [si,qi,ai].forEach(function(e){e.addEventListener('input',function(){zmUi.subj=si.value;zmUi.q=qi.value;zmUi.a=ai.value})});
 fc.appendChild(h('label',{class:'field'},h('span',{text:'المادة'}),si,dl));fc.appendChild(h('label',{class:'field'},h('span',{text:'الغلطة'}),qi));fc.appendChild(h('label',{class:'field'},h('span',{text:'الصح'}),ai));
 fc.appendChild(h('button',{class:'btn primary',type:'button',text:'احفظ في الدفتر',onclick:function(){var q=qi.value.trim();if(!q){zmUi.msg='اكتب الغلطة الأول.';render();return}MIST.unshift({id:'m'+Date.now(),s:si.value.trim().slice(0,30),q:q.slice(0,300),a:ai.value.trim().slice(0,300),n:0,d:t,due:dkey(dayAdd(sday(),1))});if(MIST.length>300)MIST.length=300;zmSave();zmUi={show:null,subj:si.value.trim(),q:'',a:'',msg:'اتحفظت. هترجعلك بكرة ✓'};render()}}),mg);
 g.appendChild(fc);
 if(MIST.length){var lc=h('div',{class:'set xcard'});lc.appendChild(h('p',{class:'xft',text:'كل غلطاتي ('+AR(MIST.length)+')'}));
  MIST.slice(0,30).forEach(function(m){var done=m.n>=ZMI.length;lc.appendChild(h('div',{class:'zmrow'},h('div',{class:'zmri'},h('strong',{text:(m.s||'عام')}),h('span',{class:'zms2',text:m.q})),h('span',{class:'zmch',text:done?'اتقنتها ✓':m.due<=t?'النهارده':'بعد '+AR(Math.max(1,Math.round((new Date(m.due+'T12:00:00')-new Date(t+'T12:00:00'))/86400000)))+' يوم'}),h('button',{class:'xdel',type:'button','aria-label':'احذف',text:'✕',onclick:function(){MIST=MIST.filter(function(x){return x.id!==m.id});zmSave();render()}})))});g.appendChild(lc)}
 return g}
function screenPlan(){
 var f=document.createDocumentFragment();var pb=ui.pfrom==='profile';f.appendChild(h('button',{class:'btn back',type:'button',text:pb?'رجوع لملفي':'رجوع للرئيسية',onclick:function(){setTab(pb?'profile':'home')}}));f.appendChild(header('جدول المذاكرة','علّم على كل مادة خلصتها ولا لأ. التذكير بيظهر هنا لما تفتح الصفحة.'));
 var s=h('div',{class:'seg',role:'group','aria-label':'العرض'});[['today','النهارده'],['edit','عدّل جدولي'],['times','نزول المحاضرات'],['exam','قبل الشامل'],['myex','امتحاناتي'],['mist','دفتر أخطائي']].forEach(function(o){s.appendChild(h('button',{type:'button','aria-pressed':ui.pmode===o[0],text:o[1],onclick:function(){ui.pmode=o[0];render()}}))});f.appendChild(s);
 f.appendChild(ui.pmode==='today'?todayView():ui.pmode==='edit'?editView():ui.pmode==='times'?ltimes():ui.pmode==='myex'?examsAll():ui.pmode==='mist'?zmCard():examView());
 f.appendChild(h('div',{class:'callout'},h('strong',{text:'عن التذكيرات'}),'الصفحة مش بتبعت إشعارات على موبايلك. بتظهر هنا ميعاد المادة، وإنها فات ميعادها، وتنبيه «قفّل يومك» بعد ٩ بالليل.'));return f}
var PMSG='';
function photoFile(key,fl){
 function fail(m){PMSG=m;render()}
 if(!fl)return;
 if(fl.type&&fl.type.indexOf('image')!==0){fail('الملف ده مش صورة. اختار صورة JPG أو PNG.');return}
 function done(src,w,hh){try{var n=192,c=document.createElement('canvas');c.width=n;c.height=n;var x=c.getContext('2d'),s=Math.min(w,hh),sx=(w-s)/2,sy=(hh-s)/2;x.drawImage(src,sx,sy,s,s,0,0,n,n);var d=c.toDataURL('image/jpeg',.82);var np=Object.assign({},PH);np[key]=d;try{localStorage.setItem('dash-photos.v1',JSON.stringify(np))}catch(e){fail('مفيش مساحة كفاية في الجهاز لحفظ الصورة. جرب صورة تانية.');return}PH[key]=d;mem['dash-photos.v1']=PH;if(key==='me'){avBigMake(src,w,hh);avSync()}PMSG='اتحفظت الصورة ✓';render()}catch(e){fail('معرفتش أعالج الصورة دي. جرب صورة تانية.')}}
 function viaReader(){var rd=new FileReader();rd.onerror=function(){fail('معرفتش أقرا الصورة. جرب صورة تانية.')};rd.onload=function(){var im=new Image();im.onload=function(){done(im,im.naturalWidth||im.width,im.naturalHeight||im.height)};im.onerror=function(){fail('الصورة دي مش مدعومة. جرب JPG أو PNG.')};im.src=rd.result};rd.readAsDataURL(fl)}
 try{var u=URL.createObjectURL(fl),im=new Image();im.onload=function(){var w=im.naturalWidth,hh=im.naturalHeight;URL.revokeObjectURL(u);if(!w){viaReader();return}done(im,w,hh)};im.onerror=function(){URL.revokeObjectURL(u);viaReader()};im.src=u}catch(e){viaReader()}
}
function photoPicker(key,label){var l=h('label',{class:'btn sm filebtn'},h('span',{text:label}));var inp=h('input',{type:'file',accept:'image/*',class:'fileinp','aria-label':label});inp.addEventListener('change',function(){var f=inp.files&&inp.files[0];inp.value='';if(f)photoFile(key,f)});l.appendChild(inp);return l}
function pickPhoto(key){}
function dropPhoto(key){delete PH[key];save('dash-photos.v1',PH);if(key==='me'){if(AU)rpc('clear_avatar');lss('dash-avbig.v1',null);avSync();setTimeout(bigPush,2500)}render()}
function contactLinks(){var w=h('div',{class:'contact'});
 w.appendChild(h('a',{class:'wa',href:'https://wa.me/201221523919',target:'_blank',rel:'noopener noreferrer',text:'تواصل معايا على واتساب'}));
 w.appendChild(h('a',{href:'https://www.instagram.com/steven_moris21?hvrq=NTVscXlvdjhnb25z',target:'_blank',rel:'noopener noreferrer',text:'انستجرام'}));
 w.appendChild(h('a',{href:'https://www.facebook.com/profile.php?id=61555365038971&mibextid=ZbWKwL',target:'_blank',rel:'noopener noreferrer',text:'فيسبوك'}));return w}
function avBox(src,txt,cls){return src?h('span',{class:'pav '+(cls||'')},h('img',{src:src,alt:'',draggable:'false'})):h('span',{class:'pav '+(cls||''),text:txt})}
function pfold(g,key,def){var kids=[].slice.call(g.childNodes),hd=kids[0],open=ui.fold[key]===undefined?!!def:!!ui.fold[key],body=h('div',{class:'pfb'});kids.slice(1).forEach(function(k){body.appendChild(k)});body.hidden=!open;g.appendChild(body);hd.classList.add('pfh');hd.setAttribute('role','button');hd.setAttribute('tabindex','0');hd.setAttribute('aria-expanded',String(open));hd.appendChild(chev(open));function tg(){ui.fold[key]=!open;render()}hd.addEventListener('click',tg);hd.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}})}
function pgroup(a,b,ic){var g=h('section',{class:'pcard'});g.appendChild(h('div',{class:'phd'},h('span',{class:'pic'},icon(ic||'user')),h('div',{},h('p',{class:'plb',text:a}),h('h2',{text:b}))));return g}
function screenProfile(){
 if(ui.pview==='friends'){var ff=document.createDocumentFragment();ff.appendChild(h('h1',{text:'أصدقائي'}));ff.appendChild(h('p',{class:'sub',text:AU?'أصحابك والليدربورد والمجموعات والتحديات.':'سجّل دخول علشان تضيف أصحابك وتتحداهم.'}));try{ff.appendChild(acctGroup())}catch(e){}return ff}
 var f=document.createDocumentFragment();f.appendChild(h('h1',{text:'ملفي'}));f.appendChild(h('p',{class:'sub',text:'إعداداتك وحسابك.'}));
 var nm=(S.profile.name||'').trim();
 var hero=h('div',{class:'phero'});
 var htp=h('div',{class:'phtop'},avBox(PH.me,(nm||'؟').charAt(0),'big'),h('div',{class:'phn'},h('strong',{text:nm||'من غير اسم'}),h('span',{class:'sub',text:'طالب تالتة ثانوي'})));
 hero.appendChild(htp);
 var acts=h('div',{class:'sacts'},photoPicker('me',PH.me?'غيّر الصورة':'ضيف صورة'));
 if(PH.me&&typeof lsg('dash-avbig.v1',null)!=='string')acts.appendChild(h('p',{class:'sub',text:'صورتك محفوظة بجودة أقل. ارفعها تاني علشان تظهر أوضح لما حد يفتحها.'}));if(PH.me)acts.appendChild(h('button',{class:'btn sm',type:'button',text:'شيل الصورة',onclick:function(){dropPhoto('me')}}));
 hero.appendChild(acts);if(typeof AU!=='undefined'&&AU&&AU.un)hero.appendChild(h('div',{class:'phun'},h('span',{text:'اليوزرنيم'}),h('em',{text:AU.un})));hero.appendChild(h('label',{class:'field'},h('span',{text:'اسمك'}),h('input',{type:'text',maxlength:'40',value:S.profile.name,oninput:function(e){S.profile.name=e.target.value.slice(0,40);save('dash-profile.v1',S.profile);if(AU&&LB.on)lbPush()}})));if(PMSG){hero.appendChild(h('p',{class:'pmsg',role:'status',text:PMSG}));PMSG=''}
f.appendChild(hero);try{f.appendChild(ptsCard())}catch(e){}try{if(AC)f.appendChild(acctGroup())}catch(e){}
 var gp=pgroup('الجدول','جدول المذاكرة','cal');gp.appendChild(h('button',{type:'button',class:'row',onclick:function(){ui.pmode='today';setTab('plan')}},h('span',{},'افتح الجدول',h('span',{class:'sub',text:' · النهارده، تعديل الجدول، نزول المحاضرات، امتحاناتك، دفتر الأخطاء'})),h('span',{class:'chev','aria-hidden':'true',text:'‹'})));f.appendChild(gp);
 var g2=pgroup('المدرسين','مدرسينك','users');
 g2.appendChild(h('button',{type:'button',class:'row',onclick:function(){ui.pick=null;setTab('teachers')}},h('span',{},'عدّل مدرسينك',h('span',{class:'sub',text:' · '+mine().length+' مختارين من '+TEACHERS.length})),h('span',{class:'chev','aria-hidden':'true',text:'‹'})));
 f.appendChild(g2);
 if(typeof AU!=='undefined'&&AU&&LB.on){try{var gs=pgroup('الخصوصية','إعدادات الليدربورد والأصحاب','users');gs.appendChild(zSettings());f.appendChild(gs)}catch(e){}}
 var g3=pgroup('المظهر','الوضع','sun');var cur=window.dashTheme?window.dashTheme.get():'light';
 var sg=h('div',{class:'seg'});[['light','☀ فاتح'],['dark','☾ داكن']].forEach(function(o,oi){var key=oi?'dark':'light';sg.appendChild(h('button',{type:'button','aria-pressed':String(cur===key),text:o[1],onclick:function(){if(window.dashTheme)window.dashTheme.set(key);render()}}))});g3.appendChild(sg);f.appendChild(g3);
 var g4=pgroup('التواصل','تواصل معانا','chat');g4.appendChild(contactLinks());f.appendChild(g4);
 try{var pc=[].slice.call(f.childNodes).filter(function(n){return n.classList&&n.classList.contains('pcard')});pc.forEach(function(n,i){pfold(n,'pf'+i,i===0)})}catch(e){}
 try{f.appendChild(znCard())}catch(e){}f.appendChild(h('div',{class:'callout'},h('strong',{text:'عن التطبيق'}),'التطبيق بيحفظ اختياراتك وجدولك وعلاماتك وصورك على جهازك. لو عملت حساب، بياناتك بتتحفظ على حسابك. الإشعارات بتشتغل في تطبيق الأندرويد.'));if(typeof AU!=='undefined'&&AU&&AU.un)f.appendChild(h('div',{class:'logoutwrap'},h('button',{class:'logoutbtn',type:'button',text:'تسجيل الخروج',onclick:acctSignOut}),h('p',{class:'sub fine',text:'داخل بحساب '+AU.un+'. بعد الخروج تقدر تدخل بحساب تاني.'})));if(typeof AU!=='undefined'&&AU&&AU.un)f.appendChild(h('div',{class:'delwrap'},h('button',{class:'btn ghost dng',type:'button',text:'امسح حسابي وبياناتي',onclick:acctDelete}),h('p',{class:'sub fine',text:'بيمسح حسابك وكل بياناتك من السيرفر نهائيًا، وهيطلب منك تأكيد قبل ما يمسح.'})));return f}
function screenTeachers(){
 var first=S.mine===null||!!(OB&&OB.step==='teachers');if(ui.pick===null)ui.pick=(S.mine||[]).slice();
 var f=document.createDocumentFragment();if(OB&&OB.step==='teachers')f.appendChild(wizCard(3,'مدرسينك','اختار المدرسين اللي بتتابعهم. الرئيسية هتعرض إعلاناتهم بس.'));else{if(!first)f.appendChild(h('button',{class:'btn back',type:'button',text:'رجوع لملفي',onclick:function(){ui.pick=null;setTab('profile')}}));if(1)f.appendChild(header(first?'اختار مدرسينك':'عدّل مدرسينك','اختار المدرسين اللي بتتابعهم، وبعدها الرئيسية هتعرض إعلاناتهم بس. الاختيار بيتحفظ على جهازك.'))}
 var g=group('المدرسين','مين بتتابع؟');
 TEACHERS.forEach(function(t){var on=ui.pick.indexOf(t.id)>=0;g.appendChild(h('button',{type:'button',class:'row','aria-pressed':String(on),onclick:function(){var i=ui.pick.indexOf(t.id);if(i>=0)ui.pick.splice(i,1);else ui.pick.push(t.id);render()}},h('span',{class:'box','aria-hidden':'true'},on?zIc('M5 12l5 5 9-10',16):''),h('span',{},t.name,h('span',{class:'sub',text:' · '+t.subject}))))});
 var go=h('button',{class:'btn primary',type:'button',text:OB?'التالي':first?'ادخل اللوحة':'احفظ',onclick:function(){S.mine=ui.pick.slice();save('dash-teachers.v1',S.mine);var was=first;ui.pick=null;if(OB){obNext()}else setTab(was?'home':'profile')}});go.disabled=ui.pick.length===0;
 g.appendChild(h('div',{class:'cta'},go));g.appendChild(h('p',{class:'sub',text:ui.pick.length===0?'اختار مدرس واحد على الأقل.':'اخترت '+ui.pick.length+' من '+TEACHERS.length+'.'}));f.appendChild(g);if(OB&&OB.step==='teachers')f.appendChild(wzBack());return f}

function footer(){
 var f=h('footer',{class:'foot'});var fn=h('p',{class:'fine'});fn.appendChild(h('b',{text:'Created by Steven Hany'}));fn.appendChild(document.createTextNode(' \u00b7 '));fn.appendChild(h('bdi',{text:'جميع الحقوق محفوظة © ٢٠٢٦'}));f.appendChild(fn);return f}

var OB=null;(function(){try{var done=localStorage.getItem('dash-onboard.v1')==='1';if(!done&&S.mine===null&&!(S.profile.name||'').trim())OB={step:'welcome'}}catch(e){}})();
function obFinish(){OB=null;try{localStorage.setItem('dash-onboard.v1','1')}catch(e){}ui.tab='home';render()}
function obNext(){if(!OB)return;if(OB.step==='welcome'){OB.step=AC?'acct':'name';AUI.mode='up'}else if(OB.step==='acct'){OB.step='name'}else if(OB.step==='name'){OB.step='teachers'}else if(OB.step==='teachers'){OB.step='done'}render()}
function obBack(){if(!OB)return;if(OB.step==='done'){OB.step='teachers';ui.pick=(S.mine||[]).slice()}else if(OB.step==='teachers'){ui.pick=null;OB.step='name'}else if(OB.step==='name'){OB.step=AC?'acct':'welcome'}else if(OB.step==='acct'){OB.step='welcome'}render()}
function wzBack(){return h('button',{class:'btn ghost back',type:'button',text:'رجوع',onclick:obBack})}
function wizCard(n,title,sub){var an=(window.__wzs!==n);window.__wzs=n;var f=h('div',{class:'wzcard'+(an?' anim':'')});var ic=document.querySelector('link[rel=icon]');
 f.appendChild(h('div',{class:'wzhead'},ic?h('img',{class:'wzlogo',alt:'',src:ic.href}):'',h('p',{class:'label',text:'Thanawya Plus'})));
 var wd=h('div',{class:'wzdots','aria-label':'الخطوة '+AR(n)+' من ٤'});[1,2,3,4].forEach(function(i){wd.appendChild(h('i',{class:i===n?'on':''}))});f.appendChild(wd);f.appendChild(h('p',{class:'wzstep',text:'الخطوة '+AR(n)+' من ٤'}));f.appendChild(h('h1',{text:title}));if(sub)f.appendChild(h('p',{class:'sub',text:sub}));return f}
function screenWizard(){var st=OB.step,f;
 if(st==='welcome'){var an=(window.__wzs!==0);window.__wzs=0;f=h('div',{class:'wzcard wlc'+(an?' anim':'')});var ic0=document.querySelector('link[rel=icon]');
  f.appendChild(h('div',{class:'wzhead'},ic0?h('img',{class:'wzlogo big',alt:'',src:ic0.href}):'',h('p',{class:'label',text:'Thanawya Plus'})));
  f.appendChild(h('h1',{text:'أهلًا بيك في Thanawya Plus'}));f.appendChild(h('p',{class:'sub',text:'رفيقك في تالتة ثانوي: كل مذاكرتك وامتحاناتك ومدرسينك في مكان واحد.'}));
  var ft=h('div',{class:'wlf'});[['📅','جدولك وامتحاناتك','نظّم مذاكرة كل يوم وعدّاد للامتحان الجاي.'],['📢','إعلانات ومراجعات مدرسينك','بنعرض الحاجات الموثّقة بس، ومعاها لينك المصدر.'],['⭐','نقاط بتتحسب بالإنجاز','النقاط بتيجي من إنك تخلّص مهامك بس.'],['👥','أصحاب وشات وليدربورد','ضيف صحابك، اتكلموا وشوفوا مين ماشي كويس.'],['🎬','قصص وريلز','لحظات سريعة من صحابك ومحتوى يفتح نفسك.']].forEach(function(r){ft.appendChild(h('div',{class:'wlr'},h('span',{class:'wli','aria-hidden':'true',text:r[0]}),h('div',{},h('b',{text:r[1]}),h('small',{text:r[2]}))))});f.appendChild(ft);
  f.appendChild(h('div',{class:'cta'},h('button',{class:'btn primary',type:'button',text:'يلا نبدأ',onclick:obNext})));f.appendChild(h('p',{class:'sub fine',text:'الخطوة الجاية: دخول أو حساب جديد، وبعدها بنظبط باقي حاجتك.'}));return f}
 if(st==='name'){f=wizCard(2,'عرّفنا بنفسك','اكتب اسمك، وضيف صورة لو حابب (اختياري). الاسم والصورة بيظهروا في ملفك، ولو عملت حساب هيظهروا في الليدربورد.');
  var inp=h('input',{type:'text',maxlength:'40',placeholder:'اسمك',id:'wzn','aria-label':'اسمك',value:S.profile.name||'',autocomplete:'given-name'});var go=h('button',{class:'btn primary',type:'button',text:'التالي',onclick:function(){var v=inp.value.trim();if(v.length<2){m.textContent='اكتب اسمك (حرفين على الأقل).';return}S.profile.name=v.slice(0,40);save('dash-profile.v1',S.profile);obNext()}});var m=h('p',{class:'late',role:'alert'});
  inp.addEventListener('input',function(){S.profile.name=inp.value.slice(0,40)});
  inp.addEventListener('keydown',function(e){if(e.key==='Enter')go.click()});
  var ar=h('div',{class:'wzav'},avBox(PH.me,((S.profile.name||'').trim()||'؟').charAt(0),'big'));var ac=h('div',{class:'sacts'},photoPicker('me',PH.me?'غيّر الصورة':'ضيف صورة (اختياري)'));if(PH.me)ac.appendChild(h('button',{class:'btn sm',type:'button',text:'شيل الصورة',onclick:function(){dropPhoto('me')}}));ar.appendChild(ac);if(PMSG){ar.appendChild(h('p',{class:'late',text:PMSG}));PMSG=''}
  f.appendChild(ar);f.appendChild(h('label',{class:'field'},h('span',{text:'اسمك'}),h('span',{class:'inw'},h('span',{class:'inic','aria-hidden':'true',text:'✏️'}),inp)));f.appendChild(m);f.appendChild(h('div',{class:'cta'},go));ui.focus='wzn';return f}
 if(st==='acct'){f=wizCard(1,'حسابك','سجّل بيوزرنيم وباسورد (من غير إيميل) علشان بياناتك تتحفظ على أي جهاز. أو كمّل من غير حساب وكل حاجة تفضل على جهازك.');
  if(AU){f.appendChild(h('p',{class:'sub',text:'داخل بـ '+(AU.un||'')}));f.appendChild(h('div',{class:'cta'},h('button',{class:'btn primary',type:'button',text:'التالي',onclick:obNext})))}
  else{f.appendChild(acctGroup(true));f.appendChild(h('button',{class:'lnkbtn',type:'button',text:'كمّل من غير حساب',onclick:function(){SY={uid:null,mode:'off'};save('dash-sync.v1',SY);obNext()}}));f.appendChild(h('p',{class:'sub fine',text:'من غير حساب مفيش ليدر بورد ولا مزامنة. تقدر تسجّل بعدين من ملفي.'}))}
  f.appendChild(wzBack());return f}
 if(st==='done'){f=wizCard(4,'تمام','ده اللي اتظبط. تقدر تغيّر أي حاجة بعدين من ملفي.');var rows=h('div',{class:'wzsum'});function sr(k,v){rows.appendChild(h('div',{class:'lbr'},h('span',{text:k}),h('em',{text:v})))}
  sr('الاسم',(S.profile.name||'').trim()||'—');sr('الصورة',PH.me?'متضافة':'من غير صورة (حرف أول)');sr('الحساب',AU?('@'+(AU.un||'')):'من غير حساب (على جهازك بس)');sr('الليدربورد',AU?(LB.on?'شغّال':'مقفول'):'مش متاح من غير حساب');sr('المدرسين',AR((S.mine||[]).length)+' مدرس');f.appendChild(rows);
  f.appendChild(h('div',{class:'cta'},h('button',{class:'btn primary',type:'button',text:'ابدأ',onclick:obFinish})));f.appendChild(wzBack());return f}
 f=wizCard(4,'امتحانك الجاي','ضيف أقرب امتحان علشان العداد يظهر في الرئيسية. تقدر تتخطى وتضيفه بعدين.');
 var xs=h('input',{type:'text',maxlength:'40',placeholder:'المادة (مثلًا: فيزياء)','aria-label':'المادة'}),xd=h('input',{type:'date','aria-label':'التاريخ'}),xm=h('p',{class:'late',role:'alert'});
 f.appendChild(h('label',{class:'field'},h('span',{text:'المادة'}),xs));f.appendChild(h('label',{class:'field'},h('span',{text:'التاريخ'}),xd));f.appendChild(xm);
 f.appendChild(h('div',{class:'cta'},h('button',{class:'btn primary',type:'button',text:'ضيف وابدأ',onclick:function(){var v=xs.value.trim();if(!v||!xd.value){xm.textContent='اكتب المادة واختار التاريخ، أو اضغط تخطّى.';return}var at=cairoMs(xd.value,'00:00');if(isNaN(at)){xm.textContent='التاريخ مش مظبوط.';return}S.exams.push({id:'x'+Date.now(),subject:v.slice(0,40),at:at,timed:false});save('dash-exams.v1',S.exams);obFinish()}}),h('button',{class:'btn ghost',type:'button',text:'تخطّى',onclick:obFinish})));
 return f}
var __rw=0,__rtm=0,__rin=false,__rf=0;
function __rr(){__rtm=0;__rf=0;__rin=true;try{render0()}finally{__rin=false}__rw=Date.now()+60}
function render(){var n=Date.now();if(__rin||(n>=__rw&&!__rtm)){if(__rtm){clearTimeout(__rtm);__rtm=0;__rf=0}__rin=true;try{render0()}finally{__rin=false}return}if(!__rf)__rf=n;if(__rtm)clearTimeout(__rtm);var w=Math.max(__rw-n,0)+140;if(n+w-__rf>1000)w=Math.max(0,__rf+1000-n);__rtm=setTimeout(__rr,w)}
function render0(){
 clockEl=null;var sc=document.getElementById('screen'),top=sc.scrollTop;sc.textContent='';var __chg=window.__zt!==ui.tab;if(__chg){window.__zt=ui.tab;sc.classList.remove('zin')}
 var tab=S.mine===null?'teachers':ui.tab;
 var v;try{v=(OB&&(OB.step==='welcome'||OB.step==='name'||OB.step==='acct'||OB.step==='done'||OB.step==='exam'))?screenWizard():tab==='home'?screenHome():tab==='news'?screenNews():tab==='plan'?screenPlan():tab==='reels'?screenReels():tab==='profile'?screenProfile():screenTeachers();}catch(err){v=document.createDocumentFragment();v.appendChild(h('p',{class:'ferr',text:'حصلت مشكلة في عرض الصفحة. (خطأ: '+String(err&&err.message||err).slice(0,80)+')'}));v.appendChild(h('button',{class:'btn',type:'button',text:'حدّث الصفحة',onclick:function(){location.replace(location.pathname+'?v='+Date.now())}}))}
 sc.classList.toggle('rvscr',tab==='reels');sc.classList.toggle('hhome',tab==='home'&&!OB);sc.appendChild(v);if(tab!=='reels')sc.appendChild(footer());if(top)sc.scrollTop=top;if(__chg)requestAnimationFrame(function(){sc.classList.add('zin')});renderNav();zaiSync();if(OB)document.getElementById('nav').hidden=true;rvShow(tab==='reels'&&!!document.getElementById('rvh'));if(ui.focus){var fid=ui.focus===true?'subin':ui.focus;ui.focus=false;var fi=document.getElementById(fid);if(fi){fi.focus({preventScroll:true});fi.scrollIntoView({block:'nearest'})}}}
if(clockTimer)clearInterval(clockTimer);clockTimer=setInterval(clockTick,1000);
setInterval(function(){var a=document.activeElement;rollover();if((ui.tab==='home'||ui.tab==='plan')&&!(a&&a.tagName==='INPUT'))render()},60000);
rollover();document.addEventListener('visibilitychange',function(){if(!document.hidden&&rollover()&&(ui.tab==='home'||ui.tab==='plan'))render()});
var zaiMsgs=[],zaiBusy=false,zaiLeft=null,zaiP=null,zaiImg=null;
var ZAIP={spark:'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',x:'M6 6l12 12M18 6L6 18',img:'M4 5h16v14H4zM4 16l4.5-4.5 3.5 3.5 3-3L20 17M9 9.5a1 1 0 100-2 1 1 0 000 2',send:'M12 19V5M5.5 11.5L12 5l6.5 6.5'};
function zaiSvg(k){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.9');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');var p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',ZAIP[k]);s.appendChild(p);return s}
function zaiAv(){var a=h('div',{class:'zaav'});a.appendChild(zaiSvg('spark'));return a}
function zaiSync(){var f=document.getElementById('zaifab');var on=ui.tab==='home'&&!OB&&S.mine!==null;if(!on){if(f)f.remove();return}if(f)return;f=h('button',{id:'zaifab',class:'zaifab',type:'button','aria-label':'المساعد الذكي',onclick:zaiOpen});f.appendChild(zaiSvg('spark'));document.body.appendChild(f)}
function zaiScroll(){var m=document.getElementById('zaim');if(m)m.scrollTop=m.scrollHeight}
function zaiRow(who,txt,img){var m=document.getElementById('zaim');if(!m)return null;var w=document.getElementById('zawel');if(w)w.remove();var r=h('div',{class:'zar '+who});if(who==='bot')r.appendChild(zaiAv());var b=h('div',{class:'zaib'});if(img){var im=h('img',{alt:'الصورة المرفقة'});im.src=img;b.appendChild(im)}if(txt)b.appendChild(document.createTextNode(txt));r.appendChild(b);m.appendChild(r);zaiScroll();return b}
function zaiErr(txt){var m=document.getElementById('zaim');if(!m)return;m.appendChild(h('div',{class:'zaerr',text:txt}));zaiScroll()}
function zaiLeftTxt(){var e=document.getElementById('zail');if(e)e.textContent=zaiLeft===null?'':(zaiLeft>0?'باقي لك '+zaiLeft+' سؤال النهارده':'خلصت أسئلة النهارده، ارجع بكره')}
function zaiWelcome(){var w=h('div',{class:'zawel',id:'zawel'});w.appendChild(zaiAv());w.appendChild(h('h3',{text:'أهلا، أنا مدرسك الذكي'}));w.appendChild(h('p',{text:'اسألني في أي حاجة من منهج تالتة ثانوي، أو صوّر مسألة وابعتهالي وأنا أحلهالك خطوة خطوة.'}));
 var c=h('div',{class:'zach'});['اشرحلي قانون أوم ببساطة','قاعدة لوشاتيليه إزاي بتشتغل؟','ازاي أحل معادلة من الدرجة التانية؟'].forEach(function(t){c.appendChild(h('button',{type:'button',text:t,onclick:function(){var ta=document.getElementById('zaiin');if(ta){ta.value=t;zaiSend()}}}))});w.appendChild(c);return w}
function zaiOpen(){if(zaiP){zaiP.hidden=false;return}
 var p=h('div',{class:'zaip',role:'dialog','aria-label':'المساعد الذكي'});zaiP=p;
 var hd=h('div',{class:'zaih'});hd.appendChild(zaiAv());var ht=h('div',{class:'zaht'});ht.appendChild(h('b',{text:'المساعد الذكي'}));ht.appendChild(h('span',{text:'بيشرحلك منهج تالتة ثانوي'}));hd.appendChild(ht);
 var cx=h('button',{type:'button',class:'zax','aria-label':'إغلاق',onclick:function(){p.hidden=true}});cx.appendChild(zaiSvg('x'));hd.appendChild(cx);p.appendChild(hd);
 p.appendChild(h('div',{class:'zaL',id:'zail'}));
 var m=h('div',{class:'zaim',id:'zaim'});p.appendChild(m);
 p.appendChild(h('div',{class:'zanote',text:'ممكن يغلط، راجع المعلومة المهمة مع المدرس أو الكتاب. الصورة بتتبعت للذكاء الاصطناعي عشان يقراها وماتتخزنش.'}));
 var pv=h('div',{class:'zaprev',id:'zaprev',hidden:true});var pi=h('img',{id:'zaprevi',alt:'معاينة'});pv.appendChild(pi);pv.appendChild(h('span',{text:'الصورة جاهزة للإرسال'}));var rb=h('button',{type:'button','aria-label':'شيل الصورة',onclick:zaiClear});rb.appendChild(zaiSvg('x'));pv.appendChild(rb);p.appendChild(pv);
 var fm=h('form',{class:'zaf'});
 var fi=h('input',{type:'file',accept:'image/*',id:'zaifile',hidden:true});fi.addEventListener('change',function(){var f=fi.files&&fi.files[0];fi.value='';if(f)zaiPick(f)});
 var at=h('button',{type:'button',class:'zab zaat','aria-label':'ارفق صورة',onclick:function(){fi.click()}});at.appendChild(zaiSvg('img'));
 var ta=h('textarea',{id:'zaiin',rows:'1',maxlength:'700',placeholder:'اكتب سؤالك في المنهج',enterkeyhint:'send','aria-label':'سؤالك'});
 var bt=h('button',{type:'submit',class:'zab zasd',id:'zaibt','aria-label':'ابعت'});bt.appendChild(zaiSvg('send'));
 ta.addEventListener('input',function(){ta.style.height='44px';ta.style.height=Math.min(110,Math.max(44,ta.scrollHeight+2))+'px'});
 fm.appendChild(at);fm.appendChild(ta);fm.appendChild(bt);fm.appendChild(fi);
 fm.addEventListener('submit',function(e){e.preventDefault();zaiSend()});p.appendChild(fm);document.body.appendChild(p);
 m.appendChild(zaiWelcome());
 if(!AU)zaiErr('لازم تسجل دخول الأول عشان تستخدم المساعد. روح ملفي وسجل بحساب.');
 for(var i=0;i<zaiMsgs.length;i++)zaiRow(zaiMsgs[i].role==='user'?'me':'bot',zaiMsgs[i].content);zaiLeftTxt()}
function zaiClear(){zaiImg=null;var pv=document.getElementById('zaprev');if(pv)pv.hidden=true}
function zaiPick(f){if(!/^image\//.test(f.type||'')){zaiErr('اختار صورة بس.');return}
 var fr=new FileReader();fr.onerror=function(){zaiErr('معرفتش أقرا الصورة، جرب صورة تانية.')};
 fr.onload=function(){var im=new Image();im.onerror=function(){zaiErr('معرفتش أفتح الصورة دي، جرب صورة تانية.')};
  im.onload=function(){try{var mx=1024,w=im.naturalWidth,hh=im.naturalHeight;if(!w||!hh)throw 0;var k=Math.min(1,mx/Math.max(w,hh));var c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(hh*k);var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);var q=.8,u=c.toDataURL('image/jpeg',q);while(u.length>600000&&q>.4){q-=.1;u=c.toDataURL('image/jpeg',q)}
   if(u.length>600000){zaiErr('الصورة كبيرة قوي، صوّرها من أقرب أو اقطع الجزء المهم.');return}
   zaiImg=u;var pv=document.getElementById('zaprev');document.getElementById('zaprevi').src=u;pv.hidden=false}catch(e){zaiErr('معرفتش أجهز الصورة، جرب صورة تانية.')}};
  im.src=fr.result};fr.readAsDataURL(f)}
function zaiSend(){if(zaiBusy)return;var ta=document.getElementById('zaiin'),q=(ta.value||'').trim(),img=zaiImg;if(!q&&!img)return;
 if(!AU){zaiErr('لازم تسجل دخول الأول عشان تستخدم المساعد.');return}
 if(!navigator.onLine){zaiErr('مفيش إنترنت دلوقتي، جرب تاني.');return}
 zaiBusy=true;document.getElementById('zaibt').disabled=true;ta.value='';ta.style.height='44px';zaiClear();zaiRow('me',q,img);zaiMsgs.push({role:'user',content:(q||'[صورة]').slice(0,700)});
 var wait=zaiRow('bot','');for(var i=0;i<3;i++)wait.appendChild(h('span',{class:'zaid'}));
 function fin(txt,ok){var r=wait&&wait.parentNode;if(r)r.remove();if(ok)zaiRow('bot',txt);else{zaiMsgs.pop();zaiErr(txt)}zaiBusy=false;var b=document.getElementById('zaibt');if(b)b.disabled=false;zaiLeftTxt()}
 var ctl=typeof AbortController!=='undefined'?new AbortController():null,to=setTimeout(function(){if(ctl)ctl.abort()},60000);
 var hist=zaiMsgs.slice(-6);var body={messages:hist};if(img)body.image=img;
 ensureFresh().then(function(){if(!AU)throw new Error('noauth');return fetch(SB.url+'/functions/v1/tutor',{method:'POST',signal:ctl?ctl.signal:undefined,headers:{'Content-Type':'application/json',apikey:SB.key,Authorization:'Bearer '+AU.at},body:JSON.stringify(body)})})
 .then(function(r){return r.json().catch(function(){return{}}).then(function(j){return{s:r.status,j:j}})})
 .then(function(x){clearTimeout(to);var j=x.j||{};if(typeof j.left==='number')zaiLeft=j.left;
  if(j.ok&&j.text){zaiMsgs.push({role:'assistant',content:String(j.text)});fin(String(j.text),true)}
  else if(j.reason==='user')fin('خلصت أسئلة النهارده. ارجع بكره وكمل.')
  else if(j.reason==='hour')fin('كتير في وقت قصير. استنى شوية وجرب تاني.')
  else if(j.reason==='global')fin('المساعد وصل للحد النهارده لكل الطلبة. جرب بكره.')
  else if(j.reason==='busy')fin('المساعد مشغول دلوقتي. جرب بعد دقيقة.')
  else if(x.s===401)fin('لازم تسجل دخول تاني عشان تستخدم المساعد.')
  else if(x.s===400&&j.error==='image')fin('الصورة دي مش مقبولة، جرب صورة تانية.')
  else fin('المساعد مش متاح دلوقتي. جرب بعد شوية.')})
 .catch(function(){clearTimeout(to);fin('حصلت مشكلة في الاتصال. جرب تاني.')})}
ptsSync();render();timerTick();acctBoot();
rvPoolFetch();setTimeout(function(){['https://www.youtube-nocookie.com','https://i.ytimg.com','https://www.youtube.com'].forEach(function(u){var l=document.createElement('link');l.rel='preconnect';l.href=u;if(u.indexOf('i.ytimg')<0)l.crossOrigin='';document.head.appendChild(l)})},2500);setTimeout(function(){var go=function(){try{if(S.mine&&ui.tab!=='reels'&&!document.getElementById('rvh'))rvBuild()}catch(e){}};if(window.requestIdleCallback)requestIdleCallback(go,{timeout:2000});else go()},2500);
