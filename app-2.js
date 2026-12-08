'use strict';
function zProve(t){return h('div',{class:'callout zlpr'},h('strong',{text:'اللي بتثبته التجربة'}),t)}
function zRead(rows){var b=h('div',{class:'zlrd'});rows.forEach(function(r){var l=String(r[0]),v=String(r[1]).replace(/([٠-٩٫]+٪)/g,'\u2066$1\u2069');if(!/[\u0600-\u06FF]/.test(l)&&/[=÷\[]/.test(l))l='\u2066'+l+'\u2069';else if(/^[^\u0600-\u06FF]*=/.test(l)===false&&/=/.test(l)&&/[\u0600-\u06FF]/.test(l)===false)l='\u2066'+l+'\u2069';b.appendChild(h('div',{class:'zlrr'},h('span',{text:l}),h('b',{text:v})))});return b}
function zWave(l){var r=0,g=0,b=0;if(l>=380&&l<440){r=-(l-440)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=-(l-510)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=-(l-645)/65}else if(l<=780){r=1}var f=l<420?0.3+0.7*(l-380)/40:l>700?0.3+0.7*(780-l)/80:1;return[r,g,b].map(function(c){return Math.round(255*Math.pow(c*f,0.8))})}

/* 1. circuits */
function zExpOhm(){var st={V:12,R1:10,R2:20,m:'s'},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),ctl=h('div',{class:'zlct'});
function draw(){var V=st.V,R1=st.R1,R2=st.R2,s=st.m==='s',Req,I,I1,I2,r;
 if(s){Req=R1+R2;I=V/Req;I1=I;I2=I}else{Req=R1*R2/(R1+R2);I1=V/R1;I2=V/R2;I=I1+I2}
 function dur(i){return Math.max(0.25,Math.min(3.5,3/(1+i*1.4)))}
 var g=zS('svg',{viewBox:'0 0 320 200',width:'100%','aria-hidden':'true'});
 function wire(d,c,sp){var p=zS('path',{d:d,fill:'none',stroke:'var(--hair)','stroke-width':'3'});g.appendChild(p);if(c){var q=zS('path',{d:d,fill:'none',stroke:'#d4a93c','stroke-width':'3.5','stroke-linecap':'round','stroke-dasharray':'1 11',class:'zlflow',style:'animation-duration:'+sp+'s'});g.appendChild(q)}}
 function res(x,y,w,vert,lab){var rr=vert?zS('rect',{x:x-9,y:y-w/2,width:18,height:w,rx:3,fill:'var(--card)',stroke:'var(--teal)','stroke-width':'2'}):zS('rect',{x:x-w/2,y:y-9,width:w,height:18,rx:3,fill:'var(--card)',stroke:'var(--teal)','stroke-width':'2'});g.appendChild(rr);g.appendChild(zT(vert?x+24:x,vert?y+4:y-14,'\u2066'+lab+'\u2069'))}
 if(s){wire('M40,170 V30 H280 V170 H40',true,dur(I));res(120,30,50,false,'R1 = '+zN(R1,0)+' Ω');res(210,30,50,false,'R2 = '+zN(R2,0)+' Ω')}
 else{wire('M40,170 V30 H280 V170 H40',false,1);wire('M40,30 H120 V170 H40',true,dur(I1));wire('M40,30 H220 V170 H40',true,dur(I2));res(120,100,50,true,'R1');res(220,100,50,true,'R2')}
 g.appendChild(zS('rect',{x:30,y:95,width:20,height:24,fill:'var(--page)'}));g.appendChild(zS('line',{x1:30,y1:100,x2:50,y2:100,stroke:'currentColor','stroke-width':'3'}));g.appendChild(zS('line',{x1:36,y1:112,x2:44,y2:112,stroke:'currentColor','stroke-width':'3'}));g.appendChild(zT(68,108,'\u2066'+zN(V,0)+' V\u2069',{'font-weight':'bold'}));
 g.appendChild(zS('circle',{cx:40,cy:62,r:15,fill:'var(--card)',stroke:'currentColor','stroke-width':'2'}));g.appendChild(zT(40,66,'A',{'font-weight':'bold'}));g.appendChild(zT(40,42,'\u2066'+zN(I,2)+' A\u2069',{'font-size':'10'}));
 svgw.textContent='';svgw.appendChild(g);
 rd.textContent='';
 if(s)rd.appendChild(zRead([['المقاومة المكافئة  R1 + R2',zN(Req,2)+' Ω'],['التيار الكلي  I = V ÷ R',zN(I,2)+' A'],['فرق الجهد على R1',zN(I*R1,2)+' V'],['فرق الجهد على R2',zN(I*R2,2)+' V'],['مجموع الجهدين',zN(I*R1+I*R2,2)+' V']]));
 else rd.appendChild(zRead([['المقاومة المكافئة  R1R2 ÷ (R1+R2)',zN(Req,2)+' Ω'],['تيار الفرع الأول  V ÷ R1',zN(I1,2)+' A'],['تيار الفرع الثاني  V ÷ R2',zN(I2,2)+' A'],['التيار الكلي  I1 + I2',zN(I,2)+' A'],['فرق الجهد على كل فرع',zN(V,2)+' V']]))}
ctl.appendChild(zSeg([['s','توالي'],['p','توازي']],'s',function(v){st.m=v;draw()}));
ctl.appendChild(zRange('جهد البطارية',1,24,1,12,'V',0,function(v){st.V=v;draw()}).el);ctl.appendChild(zRange('المقاومة R1',1,50,1,10,'Ω',0,function(v){st.R1=v;draw()}).el);ctl.appendChild(zRange('المقاومة R2',1,50,1,20,'Ω',0,function(v){st.R2=v;draw()}).el);
box.appendChild(svgw);box.appendChild(h('p',{class:'sub fine',text:'سرعة النقط الذهبي بتمثل شدة التيار في كل فرع.'}));box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('قانون أوم: شدة التيار = فرق الجهد ÷ المقاومة. في التوالي التيار واحد والجهد بيتقسم. في التوازي الجهد واحد والتيار بيتقسم.'));
box.appendChild(zQuiz([{q:'في التوصيل على التوالي شدة التيار واحدة في كل المقاومات.',a:true,why:'التيار ملوش طريق تاني، فبيعدي بنفس الشدة في كل مقاومة.'},{q:'في التوصيل على التوازي المقاومة المكافئة أكبر من أصغر مقاومة.',a:false,why:'زيادة الفروع بتقلل المقاومة المكافئة، فهي دايمًا أصغر من أصغر مقاومة.'}]));
draw();return {el:box}}

/* 2. induction */
function zExpInd(){var N=200,B=2,pol=1,mx=60,prev=60,pt=performance.now(),emf=0,needle=0,alive=true,drag=false,box=h('div',{class:'zlx'}),W=320,CX=160;
function flux(x){var d=x-CX;return pol*B*Math.exp(-(d*d)/(2*55*55))}
var svg=zS('svg',{viewBox:'0 0 320 190',width:'100%',style:'touch-action:none'});
var coil=zS('g');svg.appendChild(coil);var mg=zS('g',{style:'cursor:grab'});svg.appendChild(mg);var gauge=zS('g');svg.appendChild(gauge);
function drawCoil(){coil.textContent='';var n=Math.max(3,Math.round(N/50)+2);coil.appendChild(zS('line',{x1:CX-34,y1:78,x2:CX+34,y2:78,stroke:'none'}));for(var i=0;i<n;i++){var x=CX-30+i*(60/(n-1));coil.appendChild(zS('ellipse',{cx:x,cy:78,rx:9,ry:30,fill:'none',stroke:'#b8763a','stroke-width':'2.5'}))}coil.appendChild(zT(CX,34,'ملف '+zN(N,0)+' لفة'))}
function drawMag(){mg.textContent='';var l=pol===1?['N','S']:['S','N'],cl=function(p){return p==='N'?'#c2413b':'#3b6ec2'};mg.appendChild(zS('rect',{x:mx-40,y:64,width:40,height:28,fill:cl(l[0]),rx:3}));mg.appendChild(zS('rect',{x:mx,y:64,width:40,height:28,fill:cl(l[1]),rx:3}));var a=zT(mx-20,83,l[0],{fill:'#fff','font-weight':'bold','font-size':'14'}),b=zT(mx+20,83,l[1],{fill:'#fff','font-weight':'bold','font-size':'14'});mg.appendChild(a);mg.appendChild(b);mg.appendChild(zT(mx,52,'اسحبني',{'font-size':'10',opacity:'.7'}))}
function drawGauge(){gauge.textContent='';var cx=160,cy=178;gauge.appendChild(zS('path',{d:'M90,178 A70,70 0 0 1 230,178',fill:'none',stroke:'var(--hair)','stroke-width':'6'}));gauge.appendChild(zT(cx,152,'0',{'font-size':'10'}));var ang=Math.max(-70,Math.min(70,needle))*Math.PI/180;gauge.appendChild(zS('line',{x1:cx,y1:cy,x2:cx+Math.sin(ang)*62,y2:cy-Math.cos(ang)*62,stroke:'#a8324a','stroke-width':'3','stroke-linecap':'round'}));gauge.appendChild(zS('circle',{cx:cx,cy:cy,r:5,fill:'#a8324a'}))}
var bulb=h('div',{class:'zlbulb'}),txt=h('p',{class:'zldir',text:'حرّك المغناطيس عشان تشوف التيار.'}),val=h('p',{class:'zlbig',text:''});
function loop(){if(!alive||!document.getElementById('zlab'))return;var now=performance.now(),dt=Math.max(0.008,(now-pt)/1000);pt=now;var dphi=(flux(mx)-flux(prev))/dt;prev=mx;emf=emf*0.5-N*dphi*0.5;var target=Math.max(-70,Math.min(70,emf*0.045));needle+=(target-needle)*0.35;if(Math.abs(emf)<0.5){emf=0}drawGauge();var a=Math.min(1,Math.abs(emf)/900);bulb.style.opacity=String(0.15+0.85*a);bulb.style.boxShadow='0 0 '+(a*26)+'px '+(a*8)+'px rgba(255,200,60,'+a+')';
 if(Math.abs(emf)>8){var rising=(dphi*pol)>0;txt.textContent=rising?'الفيض بيزيد، فالملف بيعمل مجال عكسه والتيار بيمشي في اتجاه يقاوم الحركة (قانون لنز).':'الفيض بيقل، فالملف بيعمل مجال في نفس اتجاهه والتيار بيمشي في الاتجاه العكسي.';val.textContent='ق.د.ك المستحثة: '+(emf>0?'ناحية اليمين':'ناحية اليسار')+' (مقياس نسبي '+zN(Math.abs(emf)/100,1)+')'}else{txt.textContent='المغناطيس واقف: مفيش تغير في الفيض، فمفيش تيار.';val.textContent=''}
 requestAnimationFrame(loop)}
function setX(ev){var r=svg.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*W;mx=Math.max(40,Math.min(280,x));drawMag()}
svg.addEventListener('pointerdown',function(e){drag=true;try{svg.setPointerCapture(e.pointerId)}catch(x){}setX(e)});svg.addEventListener('pointermove',function(e){if(drag)setX(e)});svg.addEventListener('pointerup',function(){drag=false});svg.addEventListener('pointercancel',function(){drag=false});
drawCoil();drawMag();drawGauge();
box.appendChild(svg);box.appendChild(h('div',{class:'zlbw'},bulb,h('span',{class:'sub',text:'لمبة'})));box.appendChild(txt);box.appendChild(val);
var ctl=h('div',{class:'zlct'});ctl.appendChild(zSeg([[1,'الشمال ناحية اليسار'],[-1,'الجنوب ناحية اليسار']],1,function(v){pol=v;drawMag()}));
ctl.appendChild(zRange('عدد لفات الملف',50,500,50,200,'لفة',0,function(v){N=v;drawCoil()}).el);ctl.appendChild(zRange('قوة المغناطيس',1,3,0.5,2,'×',1,function(v){B=v}).el);box.appendChild(ctl);
box.appendChild(zProve('القوة الدافعة الكهربية المستحثة = عدد اللفات × معدل تغير الفيض (قانون فاراداي). لازم يحصل تغير في الفيض، والاتجاه بيقاوم التغير (قانون لنز). كل ما زادت السرعة أو عدد اللفات زاد التيار.'));
box.appendChild(zQuiz([{q:'لو المغناطيس واقف جوه الملف بيمر تيار مستحث ثابت.',a:false,why:'التيار بيحصل بس لما الفيض يتغير. الفيض الثابت ميولدش ق.د.ك.'},{q:'زيادة عدد لفات الملف بتزود القوة الدافعة المستحثة لنفس سرعة الحركة.',a:true,why:'القوة الدافعة تتناسب طرديًا مع عدد اللفات.'}]));
requestAnimationFrame(loop);return {el:box,stop:function(){alive=false}}}

/* 3. young */
function zExpYoung(){var st={l:600,d:0.5,D:2},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div');
function draw(){var l=st.l,d=st.d,D=st.D,dy=l*D/(d*1000),rgb=zWave(l),col='rgb('+rgb.join(',')+')',g=zS('svg',{viewBox:'0 0 320 230',width:'100%'});
 var sep=20+d*30;var y1=100-sep/2,y2=100+sep/2;
 g.appendChild(zS('line',{x1:60,y1:10,x2:60,y2:y1-3,stroke:'currentColor','stroke-width':'4'}));g.appendChild(zS('line',{x1:60,y1:y1+3,x2:60,y2:y2-3,stroke:'currentColor','stroke-width':'4'}));g.appendChild(zS('line',{x1:60,y1:y2+3,x2:60,y2:190,stroke:'currentColor','stroke-width':'4'}));
 g.appendChild(zS('line',{x1:6,y1:100,x2:58,y2:100,stroke:col,'stroke-width':'3'}));
 g.appendChild(zS('path',{d:'M60,'+y1+' L290,60 M60,'+y1+' L290,140 M60,'+y2+' L290,60 M60,'+y2+' L290,140',stroke:col,'stroke-width':'1','stroke-opacity':'.45'}));
 g.appendChild(zT(60,205,'الشقين',{'font-size':'10'}));g.appendChild(zT(290,205,'الشاشة',{'font-size':'10'}));g.appendChild(zT(175,22,'المسافة للشاشة D = '+zN(D,1)+' م',{'font-size':'10'}));g.appendChild(zS('line',{x1:60,y1:28,x2:290,y2:28,stroke:'currentColor','stroke-width':'1','marker-end':'none','stroke-dasharray':'3 3'}));
 var scr=zS('g');for(var i=0;i<60;i++){var y=-10+i*(20/60),ph=Math.PI*d*y*1000/(l*D),I=Math.pow(Math.cos(ph),2);scr.appendChild(zS('rect',{x:285,y:10+i*3,width:14,height:3,fill:col,'fill-opacity':I.toFixed(3)}))}
 g.appendChild(zS('rect',{x:285,y:10,width:14,height:180,fill:'none',stroke:'currentColor','stroke-width':'1'}));g.appendChild(scr);
 svgw.textContent='';svgw.appendChild(g);
 var gr=zS('svg',{viewBox:'0 0 320 90',width:'100%'});var pts=[];for(var k=0;k<=160;k++){var yy=-10+k*(20/160),I2=Math.pow(Math.cos(Math.PI*d*yy*1000/(l*D)),2);pts.push((10+k*1.9).toFixed(1)+','+(75-I2*60).toFixed(1))}gr.appendChild(zS('polyline',{points:pts.join(' '),fill:'none',stroke:col,'stroke-width':'2'}));gr.appendChild(zS('line',{x1:10,y1:75,x2:314,y2:75,stroke:'var(--hair)'}));gr.appendChild(zT(160,88,'الشدة على الشاشة (من −١٠ إلى ١٠ مم)',{'font-size':'10'}));
 svgw.appendChild(gr);
 rd.textContent='';rd.appendChild(zRead([['عرض الهدبة  Δy = λ·D ÷ d',zN(dy,2)+' مم'],['الطول الموجي',zN(l,0)+' نانومتر'],['المسافة بين الشقين',zN(d,2)+' مم'],['عدد الهدب المضيئة على الشاشة (٢٠ مم)','تقريبًا '+zN(Math.floor(20/dy)+1,0)]]))}
var ctl=h('div',{class:'zlct'});ctl.appendChild(zRange('الطول الموجي λ',400,700,10,600,'نانومتر',0,function(v){st.l=v;draw()}).el);ctl.appendChild(zRange('المسافة بين الشقين d',0.1,1,0.05,0.5,'مم',2,function(v){st.d=v;draw()}).el);ctl.appendChild(zRange('بعد الشاشة D',0.5,3,0.1,2,'م',1,function(v){st.D=v;draw()}).el);
box.appendChild(svgw);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('الضوء موجة: الموجتين الجايين من الشقين بيتداخلوا. عرض الهدبة = الطول الموجي × البعد للشاشة ÷ المسافة بين الشقين. الضوء الأحمر هدبته أعرض من البنفسجي، وتقريب الشقين بيوسّع الهدب.'));
box.appendChild(zQuiz([{q:'زيادة المسافة بين الشقين بتزود عرض الهدبة.',a:false,why:'عرض الهدبة بيتناسب عكسيًا مع d، فزيادة d بتضيّق الهدب.'},{q:'الضوء الأحمر بيدّي هدب أعرض من الضوء البنفسجي لنفس الجهاز.',a:true,why:'الطول الموجي الأحمر أكبر، وعرض الهدبة بيتناسب طرديًا مع λ.'}]));
draw();return {el:box}}

/* 4. titration */
function zPH(acid,vb){var vt=25+vb,na=0.1*vb/vt,ca=0.1*25/vt,Ka=1.8e-5,lo=-2,hi=16;for(var i=0;i<80;i++){var m=(lo+hi)/2,H=Math.pow(10,-m),OH=1e-14/H,A=acid==='s'?ca:ca*Ka/(Ka+H),g=na+H-OH-A;if(g>0)lo=m;else hi=m}return (lo+hi)/2}
function zExpTit(){var st={a:'s',i:'mo',v:0},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),sl;
function indCol(pH){if(st.i==='mo'){if(pH<=3.1)return '#e0392b';if(pH>=4.4)return '#f4c20d';var t=(pH-3.1)/1.3;return 'rgb('+Math.round(224+(244-224)*t)+','+Math.round(57+(194-57)*t)+','+Math.round(43+(13-43)*t)+')'}if(pH<=8.2)return '#eef3f6';if(pH>=10)return '#e83e8c';var u=(pH-8.2)/1.8;return 'rgb('+Math.round(238+(232-238)*u)+','+Math.round(243+(62-243)*u)+','+Math.round(246+(140-246)*u)+')'}
function draw(){var pH=zPH(st.a,st.v),eq=zPH(st.a,25),g=zS('svg',{viewBox:'0 0 320 250',width:'100%'});
 g.appendChild(zS('rect',{x:30,y:6,width:16,height:100,fill:'var(--card)',stroke:'currentColor','stroke-width':'2'}));var lvl=100*(1-st.v/50);g.appendChild(zS('rect',{x:32,y:6+(100-lvl)+0,width:12,height:lvl,fill:'#7fb3d5'}));g.appendChild(zS('rect',{x:22,y:106,width:32,height:5,fill:'currentColor'}));g.appendChild(zT(38,124,'\u2066NaOH\u2069 ٠٫١ مولر',{'font-size':'9'}));
 if(st.v>0&&st.v<50)g.appendChild(zS('circle',{cx:38,cy:118+((Math.floor(Date.now()/200))%3)*4,r:2,fill:'#7fb3d5'}));
 g.appendChild(zS('path',{d:'M100,130 L120,130 L136,178 Q138,190 126,190 L94,190 Q82,190 84,178 Z',transform:'translate(8,0)',fill:indCol(pH),'fill-opacity':'0.9',stroke:'currentColor','stroke-width':'2'}));g.appendChild(zT(110,208,'\u2066'+(st.a==='s'?'HCl':'CH₃COOH')+'\u2069 ٢٥ مل ٠٫١ مولر',{'font-size':'9'}));
 g.appendChild(zT(112,225,st.i==='mo'?'الكاشف: ميثيل برتقالي':'الكاشف: فينولفثالين',{'font-size':'9',opacity:'.8'}));
 var X=function(v){return 190+v/50*120},Y=function(p){return 190-p/14*170},pts=[];for(var v=0;v<=50;v+=0.5)pts.push(X(v).toFixed(1)+','+Y(zPH(st.a,v)).toFixed(1));
 g.appendChild(zS('line',{x1:190,y1:20,x2:190,y2:190,stroke:'var(--hair)'}));g.appendChild(zS('line',{x1:190,y1:190,x2:312,y2:190,stroke:'var(--hair)'}));g.appendChild(zS('polyline',{points:pts.join(' '),fill:'none',stroke:'#9a7b45','stroke-width':'2.2'}));
 g.appendChild(zS('line',{x1:X(25),y1:20,x2:X(25),y2:190,stroke:'#a8324a','stroke-dasharray':'3 3','stroke-opacity':'.7'}));g.appendChild(zT(X(25),16,'التكافؤ',{'font-size':'9',fill:'#a8324a'}));
 g.appendChild(zS('circle',{cx:X(st.v),cy:Y(pH),r:5,fill:'#a8324a'}));g.appendChild(zT(250,206,'حجم القاعدة (مل)',{'font-size':'9'}));g.appendChild(zT(176,Y(10.5),'pH',{'font-size':'9'}));
 [0,7,14].forEach(function(p){g.appendChild(zT(182,Y(p)+3,zN(p,0),{'font-size':'8'}))});
 svgw.textContent='';svgw.appendChild(g);
 var state=st.v<25-0.05?'قبل نقطة التكافؤ (الحمض لسه زيادة)':Math.abs(st.v-25)<=0.05?'عند نقطة التكافؤ':'بعد نقطة التكافؤ (القاعدة زيادة)';
 rd.textContent='';rd.appendChild(zRead([['حجم القاعدة المضاف',zN(st.v,1)+' مل'],['pH المحلول',zN(pH,2)],['الحالة',state],['pH عند التكافؤ لهذا الحمض',zN(eq,2)]]))}
var ctl=h('div',{class:'zlct'});ctl.appendChild(zSeg([['s','حمض قوي HCl'],['w','حمض ضعيف CH₃COOH']],'s',function(v){st.a=v;draw()}));ctl.appendChild(zSeg([['mo','ميثيل برتقالي'],['pp','فينولفثالين']],'mo',function(v){st.i=v;draw()}));
sl=zRange('حجم NaOH',0,50,0.1,0,'مل',1,function(v){st.v=v;draw()});ctl.appendChild(sl.el);
var br=h('div',{class:'zlbr'});[['+٠٫١ مل',0.1],['+١ مل',1],['+٥ مل',5]].forEach(function(o){br.appendChild(h('button',{type:'button',class:'btn',text:o[0],onclick:function(){st.v=Math.min(50,Math.round((st.v+o[1])*10)/10);sl.set(st.v);draw()}}))});br.appendChild(h('button',{type:'button',class:'btn ghost',text:'من الأول',onclick:function(){st.v=0;sl.set(0);draw()}}));ctl.appendChild(br);
box.appendChild(svgw);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('عند التكافؤ: عدد مولات الحمض = عدد مولات القاعدة. معايرة حمض قوي بقاعدة قوية بتتكافأ عند pH = ٧. الحمض الضعيف مع القاعدة القوية بتتكافأ عند pH أكبر من ٧ لأن الملح الناتج بيتحلل مائيًا. لازم الكاشف يغيّر لونه حوالين pH التكافؤ.'));
box.appendChild(zQuiz([{q:'عند تكافؤ حمض ضعيف مع قاعدة قوية يكون pH أكبر من ٧.',a:true,why:'الأنيون الناتج (زي الأسيتات) بيتحلل مائيًا ويدّي أيونات هيدروكسيد.'},{q:'الميثيل البرتقالي كاشف مناسب لمعايرة حمض ضعيف بقاعدة قوية.',a:false,why:'الميثيل البرتقالي بيغيّر لونه عند pH حوالي ٣ إلى ٤ وده قبل التكافؤ بكتير. المناسب فينولفثالين.'}]));
draw();return {el:box}}

/* 5. galvanic */
var ZM=[['Mg','Mg',-2.37,2],['Al','Al',-1.66,3],['Zn','Zn',-0.76,2],['Fe','Fe',-0.44,2],['Pb','Pb',-0.13,2],['Cu','Cu',0.34,2],['Ag','Ag',0.80,1]];
function zIon(m){return m[0]+(m[3]===1?'⁺':m[3]===2?'²⁺':'³⁺')}
function zGcd(a,b){return b?zGcd(b,a%b):a}
function zExpGal(){var L=2,R=5,box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),pL=h('div'),pR=h('div');
function pick(side){var box2=h('div',{class:'zlsg zlmet'});ZM.forEach(function(m,i){box2.appendChild(h('button',{type:'button',class:'zlsb'+(((side==='l'?L:R)===i)?' on':''),text:m[0],onclick:function(){if(side==='l')L=i;else R=i;build()}}))});return box2}
function build(){pL.textContent='';pR.textContent='';pL.appendChild(h('p',{class:'sub fine',text:'القطب الأيسر'}));pL.appendChild(pick('l'));pR.appendChild(h('p',{class:'sub fine',text:'القطب الأيمن'}));pR.appendChild(pick('r'));draw()}
function draw(){var a=ZM[L],b=ZM[R],same=L===R,an=a[2]<=b[2]?a:b,ca=a[2]<=b[2]?b:a,anLeft=a[2]<=b[2],E=same?0:ca[2]-an[2];
 var g=zS('svg',{viewBox:'0 0 320 210',width:'100%'});
 function beaker(x,m,isAn){g.appendChild(zS('rect',{x:x,y:90,width:80,height:90,rx:6,fill:'#cfe6f3','fill-opacity':'.55',stroke:'currentColor','stroke-width':'2'}));var hgt=isAn&&!same&&E>0?60:isAn?66:66;g.appendChild(zS('rect',{x:x+34,y:70,width:12,height:hgt+20,fill:'#8d8f95',stroke:'currentColor'}));g.appendChild(zT(x+40,196,'محلول \u2066'+zIon(m)+'\u2069',{'font-size':'9'}));g.appendChild(zT(x+60,76,m[0],{'font-weight':'bold','font-size':'12'}))}
 beaker(30,a,anLeft);beaker(210,b,!anLeft);
 g.appendChild(zS('path',{d:'M70,90 V30 H250 V90',fill:'none',stroke:'var(--hair)','stroke-width':'3'}));
 if(E>0){var d=anLeft?'M70,90 V30 H250 V90':'M250,90 V30 H70 V90';g.appendChild(zS('path',{d:d,fill:'none',stroke:'#d4a93c','stroke-width':'3.5','stroke-dasharray':'1 11','stroke-linecap':'round',class:'zlflow',style:'animation-duration:'+(1.6-0.4*Math.min(E,2))+'s'}));g.appendChild(zT(160,24,'e⁻ ←→'.replace('←→',anLeft?'→':'←'),{'font-size':'11','font-weight':'bold'}))}
 g.appendChild(zS('rect',{x:128,y:12,width:64,height:26,rx:4,fill:'var(--card)',stroke:'currentColor','stroke-width':'2'}));g.appendChild(zT(160,29,zN(E,2)+' V',{'font-weight':'bold','font-size':'13'}));
 g.appendChild(zS('path',{d:'M110,130 V108 H210 V130',fill:'none',stroke:'#c9a96a','stroke-width':'8','stroke-linecap':'round'}));g.appendChild(zT(160,121,'قنطرة ملحية',{'font-size':'8',fill:'#fff'}));
 if(E>0){g.appendChild(zT(anLeft?70:250,160,'الأنود (−)',{'font-size':'9',fill:'#a8324a'}));g.appendChild(zT(anLeft?250:70,160,'الكاثود (+)',{'font-size':'9',fill:'#2a7a98'}))}
 svgw.textContent='';svgw.appendChild(g);
 rd.textContent='';
 if(same){rd.appendChild(zRead([['جهد الخلية','٠ فولت'],['الحالة','نفس الفلز في الناحيتين، مفيش فرق جهد ومفيش تيار']]));return}
 var n1=an[3],n2=ca[3],l=n1*n2/zGcd(n1,n2),c1=l/n1,c2=l/n2,cf=function(c){return c===1?'':zN(c,0)+' '};
 rd.appendChild(zRead([['الأنود (أكسدة)',cf(1)+an[0]+' → '+zIon(an)+' + '+(n1===1?'':zN(n1,0)+' ')+'e⁻'],['الكاثود (اختزال)',zIon(ca)+' + '+(n2===1?'':zN(n2,0)+' ')+'e⁻ → '+ca[0]],['التفاعل الكلي',cf(c1)+an[0]+' + '+cf(c2)+zIon(ca)+' → '+cf(c1)+zIon(an)+' + '+cf(c2)+ca[0]],['رمز الخلية',an[0]+' | '+zIon(an)+' || '+zIon(ca)+' | '+ca[0]],['جهد الخلية = جهد الكاثود − جهد الأنود',zN(ca[2],2)+' − ('+zN(an[2],2)+') = '+zN(E,2)+' V'],['كتلة الأنود','بتقل (بيدوب)'],['كتلة الكاثود','بتزيد (بيترسب عليه فلز)']]))}
box.appendChild(svgw);box.appendChild(h('div',{class:'zlct'},pL,pR));box.appendChild(rd);
box.appendChild(zProve('الفلز اللي جهد اختزاله أقل هو الأنود (بيتأكسد وبيدوب) والفلز اللي جهد اختزاله أكبر هو الكاثود. الإلكترونات بتمشي في السلك من الأنود للكاثود. جهد الخلية = جهد اختزال الكاثود − جهد اختزال الأنود. أيونات القنطرة الملحية بتحافظ على تعادل المحلولين.'));
box.appendChild(zQuiz([{q:'جهد الخلية (Zn / Ag) أكبر من جهد الخلية (Zn / Cu).',a:true,why:'جهد اختزال الفضة +٠٫٨٠ أكبر من النحاس +٠٫٣٤، فالفرق مع الزنك أكبر (١٫٥٦ مقابل ١٫١٠ فولت).'},{q:'الإلكترونات بتمشي في السلك من الكاثود للأنود.',a:false,why:'الأكسدة عند الأنود بتطلّع الإلكترونات، وبتمشي في السلك للكاثود حيث بيحصل الاختزال.'}]));
build();return {el:box}}

/* 6. equilibrium */
function zExpEq(){var T=298.15,V=1,nA=0.0095,nB=0.0153,alive=true,box=h('div',{class:'zlx'}),svg=zS('svg',{viewBox:'0 0 320 170',width:'100%'}),rd=h('div'),dir=h('p',{class:'zldir'}),fixed=0;
function K(){return 170*Math.exp(57200/8.314*(1/T-1/298.15))}
function eqA(){var C=(nA+2*nB)/V,k=K(),x=(-1+Math.sqrt(1+8*k*C))/(4*k);return x*V}
function paint(){var a=nA/V,b=nB/V,w=60+V*70,k=K(),Q=a>0?b/(a*a):1e9,alpha=Math.min(1,a/0.04*0.95);svg.textContent='';
 svg.appendChild(zS('rect',{x:30,y:30,width:w,height:100,fill:'#8a3b12','fill-opacity':alpha.toFixed(3),stroke:'currentColor','stroke-width':'2.5'}));
 svg.appendChild(zS('rect',{x:30+w,y:22,width:8,height:116,fill:'#6a707a'}));svg.appendChild(zS('line',{x1:38+w,y1:80,x2:38+w+34,y2:80,stroke:'#6a707a','stroke-width':'5'}));
 svg.appendChild(zT(30+w/2,24,'المخلوط (الحجم '+zN(V,1)+' ×)',{'font-size':'10'}));
 var tc=(T-273.15)/100;svg.appendChild(zS('rect',{x:8,y:30,width:8,height:100,rx:4,fill:'var(--hair)'}));svg.appendChild(zS('rect',{x:8,y:130-tc*100,width:8,height:tc*100,rx:4,fill:'#c2413b'}));
 svg.appendChild(zT(30+w/2,150,'اللون الأغمق = NO₂ أكتر',{'font-size':'9',opacity:'.8'}));
 var st=Math.abs(Math.log(Q/k))<0.02?'اتزن':(Q<k?'الاتزان بيتحرك ناحية N₂O₄ (يمين، اللون بيفتح)':'الاتزان بيتحرك ناحية NO₂ (شمال، اللون بيغمّق)');dir.textContent=st;
 rd.textContent='';rd.appendChild(zRead([['درجة الحرارة',zN(T-273.15,0)+' °م'],['ثابت الاتزان Kc',zN(k,k>10?0:2)],['تركيز NO₂ (بني)',zN(a,4)+' مول/لتر'],['تركيز N₂O₄ (عديم اللون)',zN(b,4)+' مول/لتر'],['Q (حاصل التفاعل)',zN(Q,k>10?0:2)]]))}
var Ntot=nA+2*nB;
function step(){var target=eqA();var d=(target-nA)*0.07;nA+=d;nB=(Ntot-nA)/2}
function loop2(){if(!alive||!document.getElementById('zlab'))return;step();paint();requestAnimationFrame(loop2)}
var ctl=h('div',{class:'zlct'});ctl.appendChild(zRange('درجة الحرارة',0,100,1,25,'°م',0,function(v){T=273.15+v}).el);ctl.appendChild(zRange('الحجم (عكس الضغط)',0.5,2,0.1,1,'×',1,function(v){V=v}).el);
var br=h('div',{class:'zlbr'});br.appendChild(h('button',{type:'button',class:'btn',text:'ضيف NO₂',onclick:function(){nA+=0.01;Ntot+=0.01}}));br.appendChild(h('button',{type:'button',class:'btn',text:'ضيف N₂O₄',onclick:function(){nB+=0.005;Ntot+=0.01}}));ctl.appendChild(br);
box.appendChild(svg);box.appendChild(dir);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(h('p',{class:'sub fine zleq',dir:'rtl',text:'التفاعل:  ٢NO₂ (بني)  ⇌  N₂O₄ (عديم اللون)   طارد للحرارة'}));
box.appendChild(zProve('قاعدة لوشاتلييه: لو اتغير شرط على نظام متزن (تركيز أو ضغط أو حرارة) بيتحرك الاتزان في الاتجاه اللي يقلل التغير. رفع الحرارة بيحرك الاتزان في الاتجاه الماص للحرارة (ناحية NO₂)، وزيادة الضغط بتحركه ناحية عدد المولات الأقل (N₂O₄). الحفّاز ما بيحركش الاتزان.'));
box.appendChild(zQuiz([{q:'رفع درجة الحرارة بيخلي لون الخليط أغمق في التفاعل ٢NO₂ ⇌ N₂O₄ الطارد للحرارة.',a:true,why:'رفع الحرارة بيحرك الاتزان ناحية الاتجاه الماص (NO₂ البني)، وبيقل ثابت الاتزان.'},{q:'زيادة الضغط بتحرك الاتزان ناحية NO₂.',a:false,why:'زيادة الضغط بتحرك الاتزان ناحية الجهة اللي فيها عدد مولات غاز أقل، وده N₂O₄ (مول واحد مقابل اتنين).'}]));
paint();requestAnimationFrame(loop2);return {el:box,stop:function(){alive=false}}}

/* lab shell */
/* ===== chapter 2: ionic equilibrium ===== */
var ZKW=1e-14;
function zE(x){if(!(x>0))return '٠';var e=Math.floor(Math.log10(x)),m=x/Math.pow(10,e);if(+m.toFixed(2)>=10){m/=10;e++}var s=String(e).replace('-','⁻').replace(/\d/g,function(d){return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]});return '\u2066'+m.toFixed(2)+' × 10'+s+'\u2069'}
function zUC(p){return 'hsl('+Math.round(Math.max(0,Math.min(14,p))/14*260)+',72%,52%)'}
function zBis(f){var lo=-16,hi=2;for(var i=0;i<90;i++){var m=(lo+hi)/2;if(f(Math.pow(10,m))>0)hi=m;else lo=m}return Math.pow(10,(lo+hi)/2)}
function zPHacid(Ka,C){var H=zBis(function(H){return H-Ka*C/(Ka+H)-ZKW/H});return -Math.log10(H)}
function zPHbase(Kb,C){var O=zBis(function(O){return O-Kb*C/(Kb+O)-ZKW/O});return 14+Math.log10(O)}
function zPHstrong(c){/* c>0 strong acid, c<0 strong base (mol/L) */var H=zBis(function(H){return H-c-ZKW/H});return -Math.log10(H)}
function zLog(lab,min,max,step,val,on){var out=h('b',{class:'zlv'}),inp=h('input',{type:'range',min:min,max:max,step:step,value:val,class:'zlr'});function u(){out.textContent=zN(Math.pow(10,inp.value),Math.pow(10,inp.value)<0.01?4:Math.pow(10,inp.value)<0.1?3:2)+' مول/لتر'}inp.addEventListener('input',function(){u();on(Math.pow(10,+inp.value))});u();return {el:h('label',{class:'zlc'},h('span',{text:lab}),out,inp),inp:inp}}
function zDots(g,n,x0,y0,w,hh,fill,r,seed,lab){var s=seed*9301+49297;for(var i=0;i<n;i++){s=(s*9301+49297)%233280;var a=s/233280;s=(s*9301+49297)%233280;var b=s/233280;var c=zS('circle',{cx:(x0+a*w).toFixed(1),cy:(y0+b*hh).toFixed(1),r:r,fill:fill,class:'zjg',style:'animation-delay:-'+((i*0.37)%3).toFixed(2)+'s'});g.appendChild(c)}}
function zTube(g,x,y,w,hh,lvl,col){var r=Math.min(w/2,14);g.appendChild(zS('path',{d:'M'+x+','+(y+hh*(1-lvl))+' H'+(x+w)+' V'+(y+hh-r)+' Q'+(x+w)+','+(y+hh)+' '+(x+w-r)+','+(y+hh)+' H'+(x+r)+' Q'+x+','+(y+hh)+' '+x+','+(y+hh-r)+' Z',fill:col,'fill-opacity':'.85'}));g.appendChild(zS('path',{d:'M'+x+','+y+' V'+(y+hh-r)+' Q'+x+','+(y+hh)+' '+(x+r)+','+(y+hh)+' H'+(x+w-r)+' Q'+(x+w)+','+(y+hh)+' '+(x+w)+','+(y+hh-r)+' V'+y,fill:'none',stroke:'currentColor','stroke-width':'2'}))}
function zScale(g,x,y,w,pH){for(var i=0;i<14;i++)g.appendChild(zS('rect',{x:x+i*w/14,y:y,width:w/14+0.5,height:14,fill:zUC(i+0.5)}));var mx=x+Math.max(0,Math.min(14,pH))/14*w;g.appendChild(zS('path',{d:'M'+(mx-6)+','+(y-9)+' L'+(mx+6)+','+(y-9)+' L'+mx+','+(y-1)+' Z',fill:'currentColor'}));[0,7,14].forEach(function(p){g.appendChild(zT(x+p/14*w,y+27,zN(p,0),{'font-size':'10'}))});g.appendChild(zT(x+w/2,y+27,'٧',{'font-size':'10',opacity:'0'}))}
/* A. Ostwald */
function zExpOst(){var AC=[['CH₃COOH',1.8e-5],['HCOOH',1.77e-4],['HF',6.8e-4],['HCN',4.9e-10]],st={a:0,C:0.1},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div');
function draw(){var Ka=AC[st.a][1],C=st.C,pH=zPHacid(Ka,C),H=Math.pow(10,-pH),al=Math.min(1,H/C),g=zS('svg',{viewBox:'0 0 320 230',width:'100%'}),N=48,ion=Math.round(al*N),i;
 zTube(g,40,10,150,150,0.8,'#cfe3f2');var s=7,pos=[];zDots(g,N-ion,48,48,134,104,'#8a8f98',5,s);zDots(g,ion,48,48,134,104,'#d4a93c',4,11);zDots(g,ion,48,48,134,104,'#3b78c4',4,23);
 g.appendChild(zT(115,178,'الحمض '+AC[st.a][0]+' ('+zN(C<0.01?C:C,C<0.01?4:3)+' مول/لتر)',{'font-size':'10'}));
 g.appendChild(zS('circle',{cx:30,cy:206,r:4,fill:'#8a8f98'}));g.appendChild(zT(78,210,'جزيئات HA',{'font-size':'9'}));g.appendChild(zS('circle',{cx:120,cy:206,r:4,fill:'#d4a93c'}));g.appendChild(zT(150,210,'H⁺',{'font-size':'9'}));g.appendChild(zS('circle',{cx:180,cy:206,r:4,fill:'#3b78c4'}));g.appendChild(zT(200,210,'A⁻',{'font-size':'9'}));
 g.appendChild(zT(255,28,'درجة التأين α',{'font-size':'11'}));g.appendChild(zS('rect',{x:225,y:40,width:60,height:130,rx:6,fill:'none',stroke:'var(--hair)'}));g.appendChild(zS('rect',{x:226,y:41+128*(1-al),width:58,height:128*al,rx:5,fill:'#d4a93c'}));g.appendChild(zT(255,188,zN(al*100,al<0.01?2:1)+'٪',{'font-size':'12','font-weight':'bold'}));
 svgw.textContent='';svgw.appendChild(g);rd.textContent='';rd.appendChild(zRead([['ثابت التأين Ka',zE(Ka)],['α = √(Ka ÷ C)',zN(Math.sqrt(Ka/C)*100>100?100:Math.sqrt(Ka/C)*100,2)+'٪ (تقريبي)'],['α بالحساب الدقيق',zN(al*100,2)+'٪'],['[H⁺] = √(Ka × C)',zE(H)+' مول/لتر'],['pH',zN(pH,2)]]))}
var ctl=h('div',{class:'zlct'});ctl.appendChild(zSeg(AC.map(function(a,i){return [i,a[0]]}),0,function(v){st.a=+v;draw()}));var sl=zLog('تركيز الحمض C',-3,0,0.05,-1,function(c){st.C=c;draw()});ctl.appendChild(sl.el);
box.appendChild(svgw);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('قانون استفالد للتخفيف: Ka = α²·C ÷ (١ − α). في الحمض الضعيف α صغيرة فـ Ka ≈ α²·C، يعني α = √(Ka/C). لما بتخفّف الحمض (تقلّل C) درجة التأين α بتزيد، لكن Ka بتفضل ثابتة طالما الحرارة ثابتة.'));
box.appendChild(zQuiz([{q:'تخفيف محلول حمض ضعيف بيزوّد درجة تأينه α.',a:true,why:'α = √(Ka/C)، لما C تقل α تزيد.'},{q:'تخفيف محلول حمض ضعيف بيغيّر قيمة ثابت التأين Ka.',a:false,why:'Ka بتتأثر بدرجة الحرارة بس، مش بالتركيز.'}]));
draw();return {el:box}}
/* B. pH */
function zExpPH(){var M=[['hcl','HCl حمض قوي'],['naoh','NaOH قاعدة قوية'],['ac','CH₃COOH حمض ضعيف'],['nh3','NH₃ قاعدة ضعيفة']],st={m:'hcl',C:0.01},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div');
function calc(){var C=st.C;return st.m==='hcl'?zPHstrong(C):st.m==='naoh'?zPHstrong(-C):st.m==='ac'?zPHacid(1.8e-5,C):zPHbase(1.8e-5,C)}
function draw(){var pH=calc(),H=Math.pow(10,-pH),O=ZKW/H,g=zS('svg',{viewBox:'0 0 320 210',width:'100%'});
 zTube(g,125,10,70,120,0.75,zUC(pH));g.appendChild(zT(160,148,'كاشف عام',{'font-size':'10',opacity:'.8'}));
 g.appendChild(zT(160,172,'pH = '+zN(pH,2),{'font-size':'16','font-weight':'bold'}));zScale(g,20,190,280,pH);
 g.appendChild(zT(60,100,pH<7?'حمضي':pH>7?'قاعدي':'متعادل',{'font-size':'13','font-weight':'bold',fill:pH<6.95?'#c0392b':pH>7.05?'#2c5fa8':'#2e8b57'}));
 svgw.textContent='';svgw.appendChild(g);rd.textContent='';rd.appendChild(zRead([['[H⁺]',zE(H)+' مول/لتر'],['[OH⁻]',zE(O)+' مول/لتر'],['pH = −log[H⁺]',zN(pH,2)],['pOH = −log[OH⁻]',zN(14-pH,2)],['pH + pOH',zN(14,2)]]))}
var ctl=h('div',{class:'zlct'});ctl.appendChild(zSeg(M,'hcl',function(v){st.m=v;draw()}));ctl.appendChild(zLog('التركيز',-5,0,0.05,-2,function(c){st.C=c;draw()}).el);
box.appendChild(svgw);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('حاصل الضرب الأيوني للماء Kw = [H⁺]·[OH⁻] = ١٠⁻¹⁴ عند ٢٥°م، يعني pH + pOH = ١٤. الحمض القوي بيتأين كله فـ pH = −log C. الحمض أو القاعدة الضعيفة pH بتاعها بتعتمد على Ka أو Kb كمان، فبتبقى أقل تغيّرًا مع التركيز.'));
box.appendChild(zQuiz([{q:'محلول تركيز H⁺ فيه ١٠⁻³ مول/لتر يكون pH بتاعه ٣.',a:true,why:'pH = −log(١٠⁻³) = ٣.'},{q:'محلول حمض ضعيف وحمض قوي بنفس التركيز ليهم نفس pH.',a:false,why:'الضعيف بيتأين جزئيًا فتركيز H⁺ أقل و pH أعلى.'}]));
draw();return {el:box}}
/* C. buffer */
function zExpBuf(){var st={a:0.2,s:0.2,x:0,m:'a'},pKa=-Math.log10(1.8e-5),box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div');
function bufPH(){var V0=0.1,a=st.a*V0,s=st.s*V0,n=1e-4*st.x,Vt=V0+st.x/1000;if(n<1e-9)return pKa+Math.log10(s/a);
 if(st.m==='a'){var rem=s-n;if(rem>1e-7)return pKa+Math.log10(rem/(a+n));if(n-s<1e-7)return zPHacid(1.8e-5,(a+s)/Vt);return zPHstrong((n-s)/Vt)}
 var rem2=a-n;if(rem2>1e-7)return pKa+Math.log10((s+n)/rem2);if(n-a<1e-7)return zPHbase(ZKW/1.8e-5,(a+s)/Vt);return zPHstrong(-(n-a)/Vt)}
function watPH(){var Vt=0.1+st.x/1000,n=1e-4*st.x;return zPHstrong((st.m==='a'?n:-n)/Vt)}
function draw(){var pb=bufPH(),pw=watPH(),g=zS('svg',{viewBox:'0 0 320 220',width:'100%'});
 zTube(g,45,20,80,120,0.8,zUC(pw));zTube(g,195,20,80,120,0.8,zUC(pb));g.appendChild(zT(85,160,'ماء نقي',{'font-size':'11'}));g.appendChild(zT(235,160,'محلول منظم',{'font-size':'11'}));
 g.appendChild(zT(85,12,'pH '+zN(pw,2),{'font-size':'13','font-weight':'bold'}));g.appendChild(zT(235,12,'pH '+zN(pb,2),{'font-size':'13','font-weight':'bold'}));
 g.appendChild(zT(160,92,st.x>0?(st.m==='a'?'+ HCl':'+ NaOH'):'',{'font-size':'11',fill:'#a8324a'}));
 g.appendChild(zT(160,196,'CH₃COOH + CH₃COONa',{'font-size':'10',opacity:'.8'}));
 svgw.textContent='';svgw.appendChild(g);rd.textContent='';var p0=pKa+Math.log10(st.s/st.a);rd.appendChild(zRead([['pH المنظم قبل الإضافة',zN(p0,2)],['المضاف (٠٫١ مول/لتر)',zN(st.x,0)+' مل '+(st.m==='a'?'HCl':'NaOH')],['pH المنظم بعد الإضافة',zN(pb,2)],['pH الماء بعد الإضافة',zN(pw,2)],['تغيّر pH المنظم',zN(Math.abs(pb-p0),2)]]))}
var ctl=h('div',{class:'zlct'}),sa=zRange('تركيز الحمض CH₃COOH',0.05,0.5,0.05,0.2,'مول/لتر',2,function(v){st.a=v;draw()}),ss=zRange('تركيز الملح CH₃COONa',0.05,0.5,0.05,0.2,'مول/لتر',2,function(v){st.s=v;draw()}),sx=zRange('المضاف لكل ١٠٠ مل',0,30,1,0,'مل',0,function(v){st.x=v;draw()});
ctl.appendChild(zSeg([['a','أضف حمض HCl'],['b','أضف قاعدة NaOH']],'a',function(v){st.m=v;draw()}));ctl.appendChild(sa.el);ctl.appendChild(ss.el);ctl.appendChild(sx.el);
box.appendChild(svgw);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('المحلول المنظم (حمض ضعيف وملحه) بيقاوم تغيّر pH: الملح بيستهلك H⁺ المضاف، والحمض بيستهلك OH⁻ المضاف. المعادلة: pH = pKa + log([الملح] ÷ [الحمض]). الماء النقي pH بتاعه بيتغير فجأة بمجرد قطرات قليلة. السعة بتخلص لما يخلص الملح أو الحمض.'));
box.appendChild(zQuiz([{q:'لما تضيف قطرات HCl للمحلول المنظم pH بيتغير تغيّر بسيط جدًا.',a:true,why:'أنيون الملح (الأسيتات) بيتفاعل مع H⁺ المضاف.'},{q:'لما نزوّد تركيز الملح في المنظم مع ثبات الحمض pH بيقل.',a:false,why:'pH = pKa + log(الملح ÷ الحمض)، فزيادة الملح بتزوّد pH.'}]));
draw();return {el:box}}
/* D. Ksp */
function zExpKsp(){var KS=1.8e-10,st={pa:5,pc:5},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),sa,sc;
function draw(){var Q=Math.pow(10,-(st.pa+st.pc)),r=Math.log10(Q/KS),g=zS('svg',{viewBox:'0 0 320 220',width:'100%'}),ca=Math.max(0,Math.round(30*(9-st.pa)/8)),cc=Math.max(0,Math.round(30*(9-st.pc)/8));
 zTube(g,60,15,200,150,0.85,'#d9ebf7');var pile=r>0?Math.min(1,r/4)*34:0;
 zDots(g,ca,70,45,180,90,'#8a8f98',4,5);zDots(g,cc,70,45,180,90,'#3bb273',4,9);
 if(pile>0)g.appendChild(zS('path',{d:'M72,'+(165)+' Q160,'+(165-pile*1.6)+' 248,165 Z',fill:'#f4f1ea',stroke:'#bbb'}));
 g.appendChild(zS('circle',{cx:70,cy:190,r:4,fill:'#8a8f98'}));g.appendChild(zT(100,194,'Ag⁺',{'font-size':'10'}));g.appendChild(zS('circle',{cx:140,cy:190,r:4,fill:'#3bb273'}));g.appendChild(zT(170,194,'Cl⁻',{'font-size':'10'}));g.appendChild(zT(240,194,pile>0?'راسب AgCl':'',{'font-size':'10'}));
 g.appendChild(zT(80,10,'Q = '+zE(Q),{'font-size':'10'}));g.appendChild(zT(240,10,'Ksp = '+zE(KS),{'font-size':'10'}));
 svgw.textContent='';svgw.appendChild(g);var state=Math.abs(r)<0.005?'محلول مشبع (Q = Ksp)':r<0?'غير مشبع (Q < Ksp) مفيش راسب':'فوق التشبع (Q > Ksp) بيترسب AgCl';
 var cl=Math.pow(10,-st.pc);rd.textContent='';rd.appendChild(zRead([['[Ag⁺]',zE(Math.pow(10,-st.pa))],['[Cl⁻]',zE(cl)],['Q = [Ag⁺][Cl⁻]',zE(Q)],['الحالة',state],['ذوبانية AgCl في الماء النقي √Ksp',zE(Math.sqrt(KS))+' مول/لتر'],['ذوبانية AgCl في وجود هذا الكلوريد Ksp÷[Cl⁻]',zE(KS/cl)+' مول/لتر']]))}
var ctl=h('div',{class:'zlct'});sa=zRange('pAg = −log[Ag⁺]',1,9,0.1,5,'',1,function(v){st.pa=v;draw()});sc=zRange('pCl = −log[Cl⁻]',1,9,0.1,5,'',1,function(v){st.pc=v;draw()});ctl.appendChild(sa.el);ctl.appendChild(sc.el);
ctl.appendChild(h('button',{type:'button',class:'btn ghost',text:'اضبط على نقطة التشبع',onclick:function(){var t=-Math.log10(KS)-st.pa;if(t<1){st.pa=Math.round((-Math.log10(KS)-1)*10)/10;t=-Math.log10(KS)-st.pa;sa.set(st.pa)}st.pc=Math.round(t*10)/10;sc.set(st.pc);draw()}}));
box.appendChild(svgw);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('حاصل الإذابة Ksp لملح قليل الذوبان (AgCl) = [Ag⁺]·[Cl⁻] في المحلول المشبع (١٫٨ × ١٠⁻¹⁰ عند ٢٥°م). لو حاصل الضرب الأيوني Q أكبر من Ksp بيترسب الملح لحد ما يرجع Q = Ksp. وجود أيون مشترك (زي Cl⁻) بيقلل الذوبانية.'));
box.appendChild(zQuiz([{q:'لو Q أكبر من Ksp بيتكوّن راسب.',a:true,why:'التركيز زاد عن التشبع فالملح الزيادة بيترسب.'},{q:'إضافة أيون مشترك بتزوّد ذوبانية الملح قليل الذوبان.',a:false,why:'الأيون المشترك بيزحزح الاتزان ناحية الراسب فالذوبانية بتقل.'}]));
draw();return {el:box}}
/* E. hydrolysis */
function zExpHyd(){var SL=[['NaCl','NaCl','ملح حمض قوي وقاعدة قوية','لا يحدث تحلل مائي. Na⁺ و Cl⁻ مبيتفاعلوش مع الماء.'],['CH₃COONa','CH₃COONa','ملح حمض ضعيف وقاعدة قوية','CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻  (محلول قاعدي)'],['NH₄Cl','NH₄Cl','ملح حمض قوي وقاعدة ضعيفة','NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺  (محلول حمضي)'],['Na₂CO₃','Na₂CO₃','ملح حمض ضعيف وقاعدة قوية','CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻  (محلول قاعدي)'],['NH₄CH₃COO','NH₄CH₃COO','ملح حمض ضعيف وقاعدة ضعيفة','NH₄⁺ + CH₃COO⁻ ⇌ NH₃ + CH₃COOH  (يقارب التعادل لأن Ka = Kb)']],st={i:1,C:0.1},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div');
function ph(){var C=st.C;switch(st.i){case 0:return 7;case 1:return zPHbase(ZKW/1.8e-5,C);case 2:return zPHacid(ZKW/1.8e-5,C);case 3:return zPHbase(ZKW/4.7e-11,C);default:return 7+0.5*(-Math.log10(1.8e-5)+Math.log10(1.8e-5))}}
function draw(){var p=ph(),s=SL[st.i],g=zS('svg',{viewBox:'0 0 320 210',width:'100%'});
 zTube(g,120,10,80,120,0.78,zUC(p));zDots(g,10,128,50,64,70,'#d4a93c',3.5,3);zDots(g,10,128,50,64,70,'#3b78c4',3.5,4);
 g.appendChild(zT(160,148,s[1]+' ('+zN(st.C,st.C<0.1?3:2)+' مول/لتر)',{'font-size':'10'}));g.appendChild(zT(160,168,'pH = '+zN(p,2),{'font-size':'15','font-weight':'bold'}));zScale(g,20,190,280,p);
 g.appendChild(zT(60,80,Math.abs(p-7)<0.05?'متعادل':p<7?'حمضي':'قاعدي',{'font-size':'13','font-weight':'bold',fill:Math.abs(p-7)<0.05?'#2e8b57':p<7?'#c0392b':'#2c5fa8'}));
 svgw.textContent='';svgw.appendChild(g);rd.textContent='';rd.appendChild(zRead([['نوع الملح',s[2]],['المعادلة',s[3]],['pH المحلول',zN(p,2)],['Kh = Kw ÷ Ka (أو Kb)',st.i===0||st.i===4?'—':zE(st.i===1?ZKW/1.8e-5/1e0*0+ZKW/1.8e-5:st.i===2?ZKW/1.8e-5:ZKW/4.7e-11)]]))}
var ctl=h('div',{class:'zlct'});ctl.appendChild(zSeg(SL.map(function(x,i){return [i,x[1]]}),1,function(v){st.i=+v;draw()}));ctl.appendChild(zLog('تركيز الملح',-3,0,0.05,-1,function(c){st.C=c;draw()}).el);
box.appendChild(svgw);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('التحلل المائي: أيون الملح الناتج من الضعيف (أنيون حمض ضعيف أو كاتيون قاعدة ضعيفة) بيتفاعل مع الماء. أنيون الحمض الضعيف بيدّي OH⁻ فالمحلول قاعدي. كاتيون القاعدة الضعيفة بيدّي H₃O⁺ فالمحلول حمضي. أيونات الحمض والقاعدة القويين مبتتحللش.'));
box.appendChild(zQuiz([{q:'محلول خلات الصوديوم CH₃COONa قاعدي التأثير.',a:true,why:'أنيون الخلات (من حمض ضعيف) بيتحلل مائيًا ويدّي OH⁻.'},{q:'محلول NaCl في الماء pH بتاعه أقل من ٧.',a:false,why:'Na⁺ و Cl⁻ من قاعدة وحمض قويين، مفيش تحلل مائي والمحلول متعادل.'}]));
draw();return {el:box}}

/* ===== physics batch 2 ===== */
function zDial(g,cx,cy,r,frac,lab,mx){var f=Math.max(0,Math.min(1,frac));g.appendChild(zS('path',{d:'M'+(cx-r*0.77)+','+(cy-r*0.64)+' A'+r+','+r+' 0 0 1 '+(cx+r*0.77)+','+(cy-r*0.64),fill:'none',stroke:'currentColor','stroke-width':'1.5'}));
 for(var i=0;i<=10;i++){var a=(-50+i*10)*Math.PI/180,x1=cx+Math.sin(a)*r,y1=cy-Math.cos(a)*r,x2=cx+Math.sin(a)*(r-(i%5?5:9)),y2=cy-Math.cos(a)*(r-(i%5?5:9));g.appendChild(zS('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:'currentColor','stroke-width':'1.2'}));if(i%5===0)g.appendChild(zT(cx+Math.sin(a)*(r-20),cy-Math.cos(a)*(r-20)+4,zN(mx*i/10,mx<1?2:mx<10?1:0),{'font-size':'11','font-weight':'bold'}))}
 var an=(-50+100*f)*Math.PI/180;g.appendChild(zS('line',{x1:cx,y1:cy,x2:cx+Math.sin(an)*(r-6),y2:cy-Math.cos(an)*(r-6),stroke:'#b3263e','stroke-width':'2','stroke-linecap':'round',style:'transition:all .25s'}));g.appendChild(zS('circle',{cx:cx,cy:cy,r:4,fill:'currentColor'}));g.appendChild(zT(cx,cy+18,lab,{'font-size':'11','font-weight':'bold'}))}
/* magnet field */
function zExpMag(){var flip=1,cx=160,cy=120,px=60,py=-70,box=h('div',{class:'zlx'}),svg=zS('svg',{viewBox:'0 0 320 240',width:'100%',style:'touch-action:none'}),rd=h('div'),fg=zS('g'),cp=zS('g'),drag=false,hint=true;
function fieldAt(x,y){var q=1,sg=flip,nx=cx+sg*30,sx=cx-sg*30,a=x-nx,b=y-cy,c=x-sx,d=y-cy,r1=Math.pow(a*a+b*b,1.5)+1e-6,r2=Math.pow(c*c+d*d,1.5)+1e-6;return [a/r1-c/r2,b/r1-d/r2]}
function lines(){fg.textContent='';var sg=flip,nx=cx+sg*30,sx=cx-sg*30,N=12;for(var k=0;k<N;k++){var a0=-Math.PI/2*0.0+ (k+0.5)/N*2*Math.PI,x=nx+Math.cos(a0)*4,y=cy+Math.sin(a0)*4,pts=[x.toFixed(1)+','+y.toFixed(1)],mid=null;for(var n=0;n<900;n++){var f=fieldAt(x,y),m=Math.hypot(f[0],f[1])||1;x+=f[0]/m*4;y+=f[1]/m*4;pts.push(x.toFixed(1)+','+y.toFixed(1));if(Math.hypot(x-sx,y-cy)<6||Math.abs(x-cx)>420||Math.abs(y-cy)>320)break}
 var Lp=fg;Lp.appendChild(zS('polyline',{points:pts.join(' '),fill:'none',stroke:'#7b6a3d','stroke-width':'1.3',opacity:'.85'}));var mi=Math.min(22,Math.floor(pts.length/2)),pa=pts[mi].split(','),pb=pts[Math.min(pts.length-1,mi+1)].split(','),ang=Math.atan2(pb[1]-pa[1],pb[0]-pa[0])*180/Math.PI;Lp.appendChild(zS('path',{d:'M5,0 L-4,-3.5 L-4,3.5 Z',fill:'#7b6a3d',transform:'translate('+pa[0]+','+pa[1]+') rotate('+ang+')'}))}}
function field(x,y){var f=fieldAt(x,y),X=x-cx,Y=y-cy;return [f[0],-f[1],Math.hypot(X,Y)]}
function draw(){lines();var f=field(cx+px,cy+py),ang=Math.atan2(-f[1],f[0])*180/Math.PI,B=Math.sqrt(f[0]*f[0]+f[1]*f[1])*1000;cp.textContent='';cp.setAttribute('transform','translate('+(cx+px)+','+(cy+py)+')');cp.appendChild(zS('circle',{r:17,fill:'var(--card)',stroke:'currentColor','stroke-width':'1.5'}));var nd=zS('g',{transform:'rotate('+ang+')',style:'transition:transform .12s'});nd.appendChild(zS('path',{d:'M14,0 L0,-4 L0,4 Z',fill:'#c0392b'}));nd.appendChild(zS('path',{d:'M-14,0 L0,-4 L0,4 Z',fill:'#2c5fa8'}));cp.appendChild(nd);cp.appendChild(zS('circle',{r:2,fill:'currentColor'}));if(hint)cp.appendChild(zT(0,-26,'اسحبني',{'font-size':'9',opacity:'.7'}));
 svg.textContent='';svg.appendChild(zS('rect',{x:cx-30*1,y:cy-10,width:30,height:20,fill:flip>0?'#3b78c4':'#c0392b'}));svg.appendChild(zS('rect',{x:cx,y:cy-10,width:30,height:20,fill:flip>0?'#c0392b':'#3b78c4'}));svg.appendChild(zT(cx-15,cy+4,flip>0?'S':'N',{fill:'#fff','font-weight':'bold'}));svg.appendChild(zT(cx+15,cy+4,flip>0?'N':'S',{fill:'#fff','font-weight':'bold'}));svg.insertBefore(fg,svg.firstChild);svg.appendChild(cp);
 rd.textContent='';rd.appendChild(zRead([['بعد البوصلة عن مركز المغناطيس',zN(f[2]/4,1)+' سم'],['شدة المجال نسبيًا',zN(B,2)],['اتجاه المجال',(flip>0?'من N إلى S برّه المغناطيس':'من N إلى S برّه المغناطيس')]]));}
function pos(e){var r=svg.getBoundingClientRect(),sx=320/r.width;return [(e.clientX-r.left)*sx-cx,(e.clientY-r.top)*sx-cy]}
svg.addEventListener('pointerdown',function(e){var p=pos(e);if(Math.hypot(p[0]-px,p[1]-py)<32){drag=true;hint=false;try{svg.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()}});
svg.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);if(Math.hypot(p[0],p[1])<36){var q=Math.hypot(p[0],p[1])||1;p=[p[0]/q*36,p[1]/q*36]}px=Math.max(-140,Math.min(140,p[0]));py=Math.max(-100,Math.min(100,p[1]));cp.setAttribute('transform','translate('+(cx+px)+','+(cy+py)+')');draw()});
svg.addEventListener('pointerup',function(){drag=false});svg.addEventListener('pointercancel',function(){drag=false});
var w=h('div',{class:'zlsvg'});w.appendChild(svg);var ctl=h('div',{class:'zlct'});ctl.appendChild(h('button',{type:'button',class:'btn ghost',text:'اقلب أقطاب المغناطيس',onclick:function(){flip=-flip;draw()}}));
box.appendChild(w);box.appendChild(ctl);box.appendChild(rd);box.appendChild(zProve('خطوط المجال المغناطيسي بتخرج من القطب الشمالي N وبتدخل في القطب الجنوبي S برّه المغناطيس. كل ما الخطوط تزدحم المجال أقوى. إبرة البوصلة بتتجه في اتجاه المماس لخط المجال عند مكانها، وطرفها الأحمر (الشمالي) بيشاور في اتجاه المجال. شدة المجال بتقل بسرعة كل ما نبعد عن المغناطيس. الأقطاب المتشابهة بتتنافر والمختلفة بتتجاذب.'));
box.appendChild(zQuiz([{q:'خطوط المجال خارج المغناطيس بتتجه من القطب الشمالي للجنوبي.',a:true,why:'ده اتجاه المجال بالاتفاق، وبتكمل جوه المغناطيس من الجنوبي للشمالي فتكوّن مسارات مقفولة.'},{q:'خطوط المجال المغناطيسي ممكن تتقاطع.',a:false,why:'لو اتقاطعت يبقى للمجال اتجاهين في نفس النقطة، وده مستحيل.'}]));
draw();return {el:box}}
/* meters wiring */
function zExpMet(){var st={V:6,R:20,a:'s',v:'p'},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),warn=h('p',{class:'zldir'});
function calc(){var rin=0.5,ra=0.1,Rv=10000,aS=st.a==='s',vS=st.v==='s',Rl=aS?st.R+ra:st.R*ra/(st.R+ra),Rt=rin+Rl+(vS?Rv:0),I=st.V/Rt;var Vm=vS?I*Rv:I*Rl;return {I:I,Vm:Vm,Rl:Rl}}
function meter(g,x,y,t){g.appendChild(zS('circle',{cx:x,cy:y,r:14,fill:'var(--card)',stroke:t==='A'?'#c0392b':'#2c5fa8','stroke-width':'2'}));g.appendChild(zT(x,y+4,t,{'font-weight':'bold','font-size':'13',fill:t==='A'?'#c0392b':'#2c5fa8'}))}
function w(g,d,c){g.appendChild(zS('path',{d:d,fill:'none',stroke:c||'currentColor','stroke-width':'2'}))}
function draw(){var c=calc(),g=zS('svg',{viewBox:'0 0 320 330',width:'100%'}),aS=st.a==='s',vS=st.v==='s';
 w(g,'M40,100 V60 H125');w(g,'M205,60 H280 V'+(vS?105:180));if(!vS)w(g,'M280,180');w(g,'M280,'+(vS?135:180)+' V200 H'+(aS?'175':'40')+(aS?'':''));
 if(aS){w(g,'M145,200 H40');}else{w(g,'M280,200 H40')}
 w(g,'M40,200 V140');
 g.appendChild(zS('rect',{x:125,y:48,width:80,height:24,fill:'var(--card)',stroke:'#9a7b45','stroke-width':'2.5'}));g.appendChild(zT(165,64,'\u2066R = '+zN(st.R,0)+' Ω\u2069',{'font-size':'11'}));
 g.appendChild(zS('line',{x1:30,y1:100,x2:50,y2:100,stroke:'currentColor','stroke-width':'3'}));g.appendChild(zS('line',{x1:34,y1:112,x2:46,y2:112,stroke:'currentColor','stroke-width':'3'}));g.appendChild(zT(78,110,'\u2066'+zN(st.V,0)+' V\u2069',{'font-size':'10'}));w(g,'M40,112 V140');
 if(vS){meter(g,280,120,'V');g.appendChild(zT(280,148,'جهاز V على التوالي',{'font-size':'8',opacity:'.7'}))}else{w(g,'M125,60 V25 H150');w(g,'M180,25 H205 V60');meter(g,165,25,'V')}
 if(aS){meter(g,160,200,'A')}else{w(g,'M125,60 V115 H150');w(g,'M180,115 H205 V60');meter(g,165,115,'A');}
 /* dials */
 var Am=5,Vm=15;zDial(g,85,290,48,c.I/Am,'أميتر (A)',Am);zDial(g,235,290,48,c.Vm/Vm,'فولتميتر (V)',Vm);
 svgw.textContent='';svgw.appendChild(g);var bad=(!aS)||vS;warn.textContent=!aS?'الأميتر متوصل على التوازي: مقاومته صغيرة جدًا فبيعمل دائرة قصر والتيار بيكبر جدًا، وممكن يتحرق.':vS?'الفولتميتر متوصل على التوالي: مقاومته كبيرة جدًا فالتيار بيقف تقريبًا وقراءة الأميتر بتبقى صفر.':'التوصيل صحيح: الأميتر على التوالي والفولتميتر على التوازي مع المقاومة.';warn.style.color=bad?'#b3263e':'#2e8b57';
 rd.textContent='';rd.appendChild(zRead([['قراءة الأميتر',zN(c.I,c.I<0.01?4:2)+' A'],['قراءة الفولتميتر',zN(c.Vm,2)+' V'],['V ÷ R المتوقع',zN(st.V/st.R,3)+' A']]))}
var ctl=h('div',{class:'zlct'});ctl.appendChild(h('p',{class:'ctl',text:'توصيل الأميتر'}));ctl.appendChild(zSeg([['s','على التوالي'],['p','على التوازي']],'s',function(v){st.a=v;draw()}));ctl.appendChild(h('p',{class:'ctl',text:'توصيل الفولتميتر'}));ctl.appendChild(zSeg([['p','على التوازي'],['s','على التوالي']],'p',function(v){st.v=v;draw()}));
ctl.appendChild(zRange('جهد البطارية',3,12,1,6,'V',0,function(v){st.V=v;draw()}).el);ctl.appendChild(zRange('المقاومة R',5,50,1,20,'Ω',0,function(v){st.R=v;draw()}).el);
box.appendChild(svgw);box.appendChild(warn);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('الأميتر بيتوصل على التوالي مع الجزء اللي عايزين نقيس تيار فيه، ومقاومته صغيرة جدًا علشان مايغيّرش التيار. الفولتميتر بيتوصل على التوازي بين طرفي الجزء اللي عايزين نقيس فرق الجهد عليه، ومقاومته كبيرة جدًا علشان مايسحبش تيار. لازم تتأكد من القطب الموجب والسالب ومن المدى (ابدأ بأكبر مدى).'));
box.appendChild(zQuiz([{q:'الأميتر بيتوصل على التوازي مع المقاومة.',a:false,why:'الأميتر بيتوصل على التوالي علشان يمر فيه نفس التيار.'},{q:'الفولتميتر ليه مقاومة كبيرة جدًا.',a:true,why:'علشان مايسحبش تيار من الدائرة ويغيّر فرق الجهد المقاس.'}]));
draw();return {el:box}}
/* galvanometer conversion */
function zExpGalv(){var st={m:'a',Ig:1,Rg:50,rng:1,x:0.5},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),srng;
function draw(){var Ig=st.Ig/1000,Rg=st.Rg,g=zS('svg',{viewBox:'0 0 320 230',width:'100%'}),rng=st.rng,frac=st.x,Rx,tot,lab;
 if(st.m==='a'){Rx=Ig*Rg/(rng-Ig);tot=Rg*Rx/(Rg+Rx);lab='أميتر'}else{Rx=rng/Ig-Rg;tot=Rg+Rx;lab='فولتميتر'}
 zDial(g,160,110,85,frac,lab+' '+zN(rng,rng<10?1:0)+(st.m==='a'?' A':' V'),rng);
 var gg=zS('g',{transform:'translate(90,0)'});/* mini circuit */
 gg.appendChild(zS('circle',{cx:70,cy:200,r:13,fill:'var(--card)',stroke:'currentColor','stroke-width':'2'}));gg.appendChild(zT(70,204,'G',{'font-weight':'bold'}));
 if(st.m==='a'){gg.appendChild(zS('path',{d:'M30,200 H57 M83,200 H110 M57,200 V176 H83 V200',fill:'none',stroke:'currentColor','stroke-width':'1.6'}));gg.appendChild(zT(98,172,'مجزّئ Rs (توازي)',{'font-size':'9'}))}
 else{gg.appendChild(zS('path',{d:'M30,200 H57 M83,200 H130',fill:'none',stroke:'currentColor','stroke-width':'1.6'}));gg.appendChild(zS('rect',{x:110,y:192,width:40,height:16,fill:'var(--card)',stroke:'#9a7b45','stroke-width':'2'}));gg.appendChild(zT(160,222,'مضاعف Rm (توالي)',{'font-size':'9'}))}
 g.appendChild(gg);
 svgw.textContent='';svgw.appendChild(g);rd.textContent='';var ur=Rx<1?zN(Rx*1000,2)+' mΩ':zN(Rx,Rx<100?3:1)+' Ω';rd.appendChild(zRead([['أقصى تيار للجلفانومتر Ig',zN(st.Ig,1)+' mA'],['مقاومته Rg',zN(Rg,0)+' Ω'],[st.m==='a'?'المجزّئ Rs = Ig·Rg ÷ (I − Ig)':'المضاعف Rm = V ÷ Ig − Rg',ur],['المقاومة الكلية للجهاز',zN(tot,tot<1?3:1)+' Ω'],['القراءة الحالية',zN(frac*rng,2)+(st.m==='a'?' A':' V')],['تيار الجلفانومتر وقتها',zN(frac*st.Ig,3)+' mA']]))}
var ctl=h('div',{class:'zlct'});ctl.appendChild(zSeg([['a','تحويل لأميتر'],['v','تحويل لفولتميتر']],'a',function(v){st.m=v;st.rng=v==='a'?1:10;srng.set(st.rng);draw()}));
srng=zRange('المدى المطلوب',0.5,30,0.5,1,'',1,function(v){st.rng=v;draw()});ctl.appendChild(srng.el);ctl.appendChild(zRange('مقاومة الجلفانومتر Rg',20,200,5,50,'Ω',0,function(v){st.Rg=v;draw()}).el);ctl.appendChild(zRange('تيار الانحراف الكلي Ig',0.5,5,0.5,1,'mA',1,function(v){st.Ig=v;draw()}).el);ctl.appendChild(zRange('القراءة (جزء من المدى)',0,1,0.01,0.5,'',2,function(v){st.x=v;draw()}).el);
box.appendChild(svgw);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('الجلفانومتر حساس ويتحمل تيار صغير Ig بس. علشان نحوّله لأميتر نوصّل معاه مجزّئ تيار Rs على التوازي: Rs = Ig·Rg ÷ (I − Ig). وعلشان نحوّله لفولتميتر نوصّل معاه مقاومة كبيرة Rm على التوالي: Rm = V ÷ Ig − Rg.'));
box.appendChild(zQuiz([{q:'مجزّئ التيار بيتوصل على التوازي مع ملف الجلفانومتر.',a:true,why:'علشان معظم التيار يعدّي فيه ويبقى تيار الجلفانومتر أقل من Ig.'},{q:'مضاعف الجهد بيتوصل على التوازي مع الجلفانومتر.',a:false,why:'بيتوصل على التوالي علشان ياخد معظم فرق الجهد.'}]));
draw();return {el:box}}

function zBT(B){return B>=1e-3?zN(B*1000,2)+' mT':zN(B*1e6,1)+' µT'}
function zExpCur(){var st={m:'w',I:5,r:4,N:200,L:20,dir:1},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),ctl=h('div',{class:'zlct'}),cw=h('div'),cs=h('div');
function draw(){var g=zS('svg',{viewBox:'0 0 320 240',width:'100%'}),B,mu=4*Math.PI*1e-7;
 if(st.m==='w'){B=2e-7*st.I/(st.r/100);var op=Math.min(1,0.25+st.I/10);for(var k=1;k<=5;k++){var rr=k*22;g.appendChild(zS('circle',{cx:160,cy:115,r:rr,fill:'none',stroke:'#7b6a3d','stroke-width':'1.3',opacity:(op*(1.1-k*0.15)).toFixed(2)}));for(var q=0;q<4;q++){var a=(q*90+45)*Math.PI/180,x=160+rr*Math.cos(a),y=115+rr*Math.sin(a),t=a-st.dir*Math.PI/2;g.appendChild(zS('path',{d:'M5,0 L-4,-3.5 L-4,3.5 Z',fill:'#7b6a3d',opacity:op.toFixed(2),transform:'translate('+x.toFixed(1)+','+y.toFixed(1)+') rotate('+(t*180/Math.PI).toFixed(0)+')'}))}}
  g.appendChild(zS('circle',{cx:160,cy:115,r:11,fill:'#1d2b45'}));if(st.dir>0){g.appendChild(zS('circle',{cx:160,cy:115,r:3,fill:'#fff'}))}else{g.appendChild(zS('path',{d:'M155,110 L165,120 M165,110 L155,120',stroke:'#fff','stroke-width':'2'}))}
  var rp=Math.min(110,st.r*11);g.appendChild(zS('circle',{cx:160+rp,cy:115,r:12,fill:'var(--card)',stroke:'currentColor','stroke-width':'1.5'}));var ang=st.dir>0?-90:90;var nd=zS('g',{transform:'translate('+(160+rp)+',115) rotate('+ang+')'});nd.appendChild(zS('path',{d:'M10,0 L0,-3 L0,3 Z',fill:'#c0392b'}));nd.appendChild(zS('path',{d:'M-10,0 L0,-3 L0,3 Z',fill:'#2c5fa8'}));g.appendChild(nd);
  g.appendChild(zT(160,225,st.dir>0?'التيار طالع ناحيتك (نقطة)':'التيار داخل الصفحة (علامة ×)',{'font-size':'11'}));g.appendChild(zT(160+rp,95,'البعد r',{'font-size':'9'}))}
 else{var n=st.N/st.L*100;B=mu*n*st.I;var turns=Math.min(14,Math.max(4,Math.round(st.N/30)));var x0=70,x1=250;for(var i=0;i<turns;i++){var x=x0+(x1-x0)*(i+0.5)/turns;g.appendChild(zS('ellipse',{cx:x,cy:115,rx:7,ry:44,fill:'none',stroke:'#b8742c','stroke-width':'3'}))}
  var lines=Math.max(1,Math.min(5,Math.round(B/0.002)+1));for(var k=0;k<lines;k++){var y=115-30+k*60/Math.max(1,lines-1);if(lines===1)y=115;g.appendChild(zS('line',{x1:x0+8,y1:y,x2:x1-8,y2:y,stroke:'#7b6a3d','stroke-width':'1.6'}));g.appendChild(zS('path',{d:'M6,0 L-4,-4 L-4,4 Z',fill:'#7b6a3d',transform:'translate('+(st.dir>0?x1-10:x0+10)+','+y+') rotate('+(st.dir>0?0:180)+')'}))}
  g.appendChild(zS('rect',{x:x1+3,y:105,width:22,height:20,fill:st.dir>0?'#c0392b':'#2c5fa8'}));g.appendChild(zT(x1+14,119,st.dir>0?'N':'S',{fill:'#fff','font-weight':'bold'}));g.appendChild(zS('rect',{x:x0-25,y:105,width:22,height:20,fill:st.dir>0?'#2c5fa8':'#c0392b'}));g.appendChild(zT(x0-14,119,st.dir>0?'S':'N',{fill:'#fff','font-weight':'bold'}));
  g.appendChild(zT(160,200,'المجال جوه الملف منتظم تقريبًا',{'font-size':'11'}))}
 svgw.textContent='';svgw.appendChild(g);rd.textContent='';rd.appendChild(st.m==='w'?zRead([['B = µ₀I ÷ 2πr',zBT(B)],['التيار',zN(st.I,1)+' A'],['البعد',zN(st.r,1)+' سم']]):zRead([['B = µ₀·n·I',zBT(B)],['n = N ÷ L',zN(st.N/st.L*100,0)+' لفة/م'],['التيار',zN(st.I,1)+' A']]))}
var sI=zRange('شدة التيار I',0.5,10,0.5,5,'A',1,function(v){st.I=v;draw()}),sR=zRange('البعد عن السلك r',1,10,0.5,4,'سم',1,function(v){st.r=v;draw()}),sN=zRange('عدد اللفات N',50,500,10,200,'لفة',0,function(v){st.N=v;draw()}),sL=zRange('طول الملف L',10,40,1,20,'سم',0,function(v){st.L=v;draw()});
ctl.appendChild(zSeg([['w','سلك مستقيم'],['s','ملف لولبي']],'w',function(v){st.m=v;cw.style.display=v==='w'?'':'none';cs.style.display=v==='s'?'':'none';draw()}));ctl.appendChild(h('button',{type:'button',class:'btn ghost',text:'اعكس اتجاه التيار',onclick:function(){st.dir=-st.dir;draw()}}));ctl.appendChild(sI.el);cw.appendChild(sR.el);cs.appendChild(sN.el);cs.appendChild(sL.el);cs.style.display='none';ctl.appendChild(cw);ctl.appendChild(cs);
box.appendChild(svgw);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('السلك المستقيم بيعمل حواليه دوائر مغناطيسية، واتجاهها بقاعدة اليد اليمنى: الإبهام في اتجاه التيار والأصابع في اتجاه المجال. شدة المجال بتزيد مع التيار وبتقل مع البعد: B = µ₀I ÷ 2πr. الملف اللولبي مجاله جواه منتظم: B = µ₀·n·I، وطرفه بيتصرف زي قطب مغناطيس شمالي وجنوبي.'));
box.appendChild(zQuiz([{q:'زيادة البعد عن السلك المستقيم بتقلل شدة المجال.',a:true,why:'B تتناسب عكسيًا مع r.'},{q:'شدة المجال جوه الملف اللولبي بتتغير من نقطة لنقطة جواه بشكل كبير.',a:false,why:'المجال جوه الملف الطويل منتظم تقريبًا.'}]));
draw();return {el:box}}

var ZH={com:'زوّد تركيز الملح وشوف نسبة التأين.',kb:'غيّر تركيز النشادر وراقب pH.',kw:'اختار حمض أو قاعدة وغيّر التركيز وشوف pH.',far:'غيّر التيار والزمن والفلز وشوف كتلة الراسب.',rate:'سخّن أو زوّد التركيز أو ضيف عامل حفاز.',lenz:'قرّب وابعد المغناطيس وشوف القطب في الملف واتجاه المؤشر.',vi:'حرّك الجهد وبدّل بين المقاومة واللمبة وقارن شكل الخط.',trans:'غيّر عدد لفات الثانوي وشوف الجهد والتيار.',bohr:'غيّر المدارين وشوف لون الفوتون وطوله الموجي.',bulb:'اضغط + لإضافة لمبة وقارن التوالي بالتوازي. اضغط على لمبة تفصلها.',pe:'اختار فلز وغيّر الطول الموجي: القصير يحرر إلكترونات.',ohm:'اختار توالي أو توازي، وبعدين حرّك الجهد والمقاومات وشوف التيار.',ind:'اسحب المغناطيس جوه الملف وبرّه. اقف وشوف إيه اللي بيحصل.',young:'غيّر الطول الموجي والمسافة وشوف الهدب بتتباعد ولا بتتقارب.',tit:'ضيف قاعدة بالأزرار واتفرج على لون الكاشف ومنحنى pH.',gal:'اختار فلزين مختلفين وشوف جهد الخلية والمعادلات.',eq:'غيّر الحرارة أو الحجم وشوف الاتزان بيتحرك إزاي.',ost:'اختار حمض وغيّر التركيز وشوف الأيونات بتزيد.',ph:'اختار نوع المحلول وغيّر التركيز وشوف لون الكاشف و pH.',buf:'ضيف حمض أو قاعدة وقارن المنظم بالماء النقي.',ksp:'حرّك pAg و pCl لحد ما يظهر الراسب.',hyd:'اختار ملح وشوف pH والمعادلة بتتغير.',cur:'جرّب سلك ثم ملف، واعكس اتجاه التيار.',mag:'اسحب البوصلة حوالين المغناطيس، واقلب الأقطاب.',met:'غيّر طريقة التوصيل واعرف إيه الصح وإيه الغلط.',gv:'حوّل الجلفانومتر لأميتر أو فولتميتر وشوف المقاومة المطلوبة.'};
var ZST={com:[['1','اختار تركيز الحمض.'],['2','ضيف أسيتات الصوديوم.'],['3','قارن pH ونسبة التأين قبل وبعد.']],kb:[['1','غيّر تركيز NH₃.'],['2','راقب [OH⁻] وpH.'],['3','لاحظ Ka × Kb = Kw.']],kw:[['1','اختار حمض أو قاعدة.'],['2','غيّر التركيز وراقب [H⁺] و[OH⁻].'],['3','لاحظ إن pH + pOH = ١٤ دايما.']],far:[['1','اختار الفلز.'],['2','زوّد التيار والزمن.'],['3','قارن كتلة الراسب بين الفلزات.']],rate:[['1','ارفع الحرارة وراقب المنحنى.'],['2','ضيف عامل حفاز.'],['3','غيّر التركيز وقارن السرعة الابتدائية.']],lenz:[['1','قرّب القطب الشمالي وراقب المؤشر.'],['2','ابعده وشوف الاتجاه اتعكس.'],['3','بدّل القطب وزوّد السرعة.']],bulb:[['1','اختار توالي وزوّد لمبات بزر + وشوف السطوع.'],['2','بدّل لتوازي وقارن السطوع والتيار الكلي.'],['3','اضغط على لمبة تفصلها وشوف الباقي.']],vi:[['1','حرّك الجهد وراقب النقطة على المنحنى.'],['2','قارن المقاومة الثابتة بالفتيل.'],['3','غيّر قيمة المقاومة وشوف الميل.']],trans:[['1','غيّر لفات الثانوي أكتر من الابتدائي: رافع.'],['2','خلّيها أقل: خافض.'],['3','قارن القدرة الداخلة والخارجة.']],bohr:[['1','اختار ni وnf.'],['2','راقب لون الفوتون وطوله الموجي.'],['3','جرب nf=2 للمرئي وnf=1 للفوق بنفسجية.']],pe:[['1','اختار الفلز وحرّك الطول الموجي.'],['2','قارن طاقة الفوتون بدالة الشغل.'],['3','غيّر شدة الضوء: تغيّر عدد الإلكترونات مش طاقتها.']],ohm:[['1','اختار توالي: التيار واحد في كل المقاومات والجهد بيتقسم.'],['2','اختار توازي: الجهد واحد والتيار بيتقسم.'],['3','حرّك R1 وشوف التيار الكلي I = V ÷ R.']],ind:[['1','اسحب المغناطيس ناحية الملف: الإبرة بتتحرك واللمبة بتنور.'],['2','وقّف المغناطيس: مفيش تغير في الفيض فمفيش تيار.'],['3','زوّد عدد اللفات أو قوة المغناطيس وقارن القوة الدافعة.']],young:[['1','زوّد الطول الموجي λ: الهدب بتتباعد.'],['2','قرّب الشقين d: الهدب بتتباعد.'],['3','بعّد الشاشة D: الهدب بتتباعد برضه.']],tit:[['1','اختار الحمض (قوي أو ضعيف) والكاشف.'],['2','ضيف قاعدة بالأزرار لحد ما يتغير اللون.'],['3','لاحظ pH عند نقطة التكافؤ: ٧ للقوي وأكبر من ٧ للضعيف.']],gal:[['1','اختار فلز الأنود (اليسار) والكاثود (اليمين).'],['2','الأنود هو الأقل جهد اختزال، والإلكترونات بتمشي منه للكاثود.'],['3','جهد الخلية = جهد الكاثود − جهد الأنود.']],eq:[['1','سخّن: الاتزان بيتحرك ناحية الامتصاص للحرارة (تفكك N₂O₄).'],['2','زوّد الضغط (قلل الحجم): الاتزان بيتحرك ناحية الجانب الأقل مولات.'],['3','ضيف NO₂ أو N₂O₄ وشوف Q بتقارن بـ Kc إزاي.']],ost:[['1','ابدأ بـ CH₃COOH تركيز ٠٫١.'],['2','قلّل التركيز: α بتزيد.'],['3','جرّب حمض أقوى (HF) وقارن Ka.']],ph:[['1','اختار HCl وغيّر التركيز: كل ١٠ أضعاف = وحدة pH.'],['2','قارنه بالحمض الضعيف بنفس التركيز.'],['3','اختار قاعدة وشوف pH فوق ٧.']],buf:[['1','سيب pH المنظم عند pKa وبعدين ضيف HCl.'],['2','قارن مع الماء النقي: pH بيتغير جامد.'],['3','زوّد تركيز الملح والحمض: السعة بتزيد.']],ksp:[['1','ابدأ بـ Q أقل من Ksp: مفيش راسب.'],['2','قلّل pCl: لما Q تعدّي Ksp الراسب بيظهر.'],['3','استخدم زرار التشبع.']],hyd:[['1','اختار NaCl: متعادل.'],['2','اختار CH₃COONa: قاعدي.'],['3','اختار NH₄Cl: حمضي.']],cur:[['1','سلك مستقيم: زوّد التيار والبعد وشوف B.'],['2','اعكس التيار: اتجاه الدوران بيتعكس.'],['3','اختار ملف لولبي: شوف القطبين N و S.']],mag:[['1','اسحب البوصلة حوالين المغناطيس.'],['2','لاحظ إن الإبرة موازية لخط المجال.'],['3','اقلب الأقطاب وشوف الاتجاه.']],met:[['1','وصّل الأميتر توالي والفولتميتر توازي: القراءة صح.'],['2','وصّل الأميتر توازي: دائرة قصر.'],['3','وصّل الفولتميتر توالي: التيار يقف.']],gv:[['1','اختار أميتر وغيّر المدى: المجزّئ بيصغر كل ما المدى يكبر.'],['2','اختار فولتميتر: المضاعف بيكبر كل ما المدى يكبر.'],['3','حرّك القراءة وشوف تيار الجلفانومتر.']]};
function zExpPhoto(){var MT=[['Cs',2.1],['K',2.3],['Na',2.75],['Zn',4.3],['Cu',4.7]],st={m:2,l:400,I:60},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'});
function draw(){var phi=MT[st.m][1],E=1240/st.l,KE=E-phi,g=zS('svg',{viewBox:'0 0 320 200',width:'100%'}),emit=KE>0;
 g.appendChild(zS('rect',{x:30,y:40,width:14,height:110,fill:'#8a8f98'}));g.appendChild(zT(37,168,MT[st.m][0],{'font-weight':'bold'}));g.appendChild(zS('rect',{x:270,y:40,width:8,height:110,fill:'#b8742c'}));g.appendChild(zT(274,168,'مجمّع',{'font-size':'9'}));
 var col=zWave(Math.max(380,Math.min(780,st.l)));for(var i=0;i<5;i++){g.appendChild(zS('path',{d:'M'+(120+i*0)+','+(20+i*0)+' L'+(60)+','+(50+i*22),stroke:st.l<380?'#7a4cc2':(Array.isArray(col)?'rgb('+col.join(',')+')':col),'stroke-width':String(1+st.I/40),opacity:(0.3+st.I/150).toFixed(2),fill:'none'}))}
 if(emit){var n=Math.round(st.I/100*14);for(var k=0;k<n;k++){var y=48+((k*37)%100),x=60+((k*53)%190)*Math.min(1,0.4+KE/3);g.appendChild(zS('circle',{cx:Math.min(266,x),cy:y,r:3,fill:'#3b78c4',class:'zjg'}))}}
 svgw.textContent='';svgw.appendChild(g);msg.textContent=emit?'الفوتون طاقته أكبر من دالة الشغل: إلكترونات بتتحرر.':'طاقة الفوتون أقل من دالة الشغل: مفيش إلكترونات حتى لو زودت الشدة.';msg.style.color=emit?'#2e8b57':'#b3263e';
 rd.textContent='';rd.appendChild(zRead([['طاقة الفوتون E = hc ÷ λ',zN(E,2)+' eV'],['دالة الشغل φ',zN(phi,2)+' eV'],['أقصى طاقة حركة KE = E − φ',emit?zN(KE,2)+' eV':'٠'],['جهد الإيقاف Vs',emit?zN(KE,2)+' V':'٠'],['أكبر طول موجي يحرر إلكترونات',zN(1240/phi,0)+' نانومتر'],['التيار',emit?zN(st.I,0)+'٪ من الأقصى':'٠']]))}
var ctl=h('div',{class:'zlct'});ctl.appendChild(zSeg(MT.map(function(m,i){return [i,m[0]]}),2,function(v){st.m=+v;draw()}));ctl.appendChild(zRange('الطول الموجي λ',200,700,5,400,'نانومتر',0,function(v){st.l=v;draw()}).el);ctl.appendChild(zRange('شدة الضوء',0,100,5,60,'٪',0,function(v){st.I=v;draw()}).el);
box.appendChild(svgw);box.appendChild(msg);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('التأثير الكهروضوئي: الإلكترونات بتتحرر من سطح الفلز لما طاقة الفوتون E = hf أكبر من دالة الشغل φ. أقصى طاقة حركة KE = hf − φ. زيادة شدة الضوء بتزوّد عدد الإلكترونات (التيار) مش طاقتها. التردد هو اللي بيحدد الطاقة.'));
box.appendChild(zQuiz([{q:'زيادة شدة الضوء بتزوّد أقصى طاقة حركة للإلكترونات المتحررة.',a:false,why:'الشدة بتزوّد العدد بس. الطاقة بتتحدد بالتردد.'},{q:'لو التردد أقل من تردد العتبة مفيش إلكترونات بتتحرر مهما زادت الشدة.',a:true,why:'طاقة الفوتون الواحد أقل من دالة الشغل.'}]));
draw();return {el:box}}

function zExpBulb(){var st={m:'s',n:2,V:6,off:{}},R=10,box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'});
function bulb(g,x,y,br,i,off){var a=off?0:Math.min(1,br);g.appendChild(zS('circle',{cx:x,cy:y,r:24,fill:'#ffd54a',opacity:(a*0.45).toFixed(2)}));var c=zS('circle',{cx:x,cy:y,r:14,fill:off?'var(--card)':'rgba(255,208,60,'+(0.15+0.85*a).toFixed(2)+')',stroke:off?'#b3263e':'currentColor','stroke-width':'2',style:'cursor:pointer'});c.addEventListener('click',function(){st.off[i]=!st.off[i];draw()});g.appendChild(c);g.appendChild(zS('path',{d:'M'+(x-6)+','+(y+5)+' Q'+x+','+(y-9)+' '+(x+6)+','+(y+5),fill:'none',stroke:off?'#b3263e':'#8a6d1d','stroke-width':'1.5',style:'pointer-events:none'}));if(off)g.appendChild(zT(x,y+36,'مفصولة',{'font-size':'9',fill:'#b3263e'}))}
function wr(g,d){g.appendChild(zS('path',{d:d,fill:'none',stroke:'currentColor','stroke-width':'2'}))}
function draw(){var n=st.n,V=st.V,g=zS('svg',{viewBox:'0 0 320 230',width:'100%'}),on=[],i,I=0,Pn=0,Vb=0,rated=36*0+V*0;var P0=Math.pow(6,2)/R;
 for(i=0;i<n;i++)on.push(!st.off[i]);var alive=on.filter(Boolean).length;
 if(st.m==='s'){var all=alive===n;I=all?V/(n*R):0;Vb=all?V/n:0;Pn=I*I*R;wr(g,'M40,100 V50 H280 V190 H40 V122');var xs=[];for(i=0;i<n;i++){var x=80+(i+0.5)*(200/n);g.appendChild(zS('rect',{x:x-20,y:42,width:40,height:16,fill:'var(--card)',stroke:'none'}));bulb(g,x,50,Pn/P0,i,!on[i]);}}
 else{I=alive*V/R;Vb=V;Pn=V*V/R;wr(g,'M40,100 V50 H280');wr(g,'M40,122 V190 H280');for(i=0;i<n;i++){var x=95+(i+0.5)*(185/n)-0;wr(g,'M'+x+',50 V'+(120-14));wr(g,'M'+x+',134 V190');bulb(g,x,120,Pn/P0,i,!on[i])}wr(g,'M280,50 H280')}
 g.appendChild(zS('line',{x1:30,y1:100,x2:50,y2:100,stroke:'currentColor','stroke-width':'3'}));g.appendChild(zS('line',{x1:34,y1:112,x2:46,y2:112,stroke:'currentColor','stroke-width':'3'}));g.appendChild(zT(160,218,'اضغط على أي لمبة تفصلها وتوصلها',{'font-size':'10',opacity:'.75'}));
 svgw.textContent='';svgw.appendChild(g);var br=Pn/P0*100;msg.textContent=st.m==='s'?(alive<n?'لمبة مفصولة في التوالي: الدائرة اتقطعت وكل اللمبات طفت.':'كل ما تزود اللمبات في التوالي كل لمبة بتنور أضعف لأن التيار بيقل.'):(alive<n?'اللمبة المفصولة طفت والباقي منور زي ما هو.':'في التوازي كل لمبة ليها نفس الجهد فنورها ثابت، بس التيار الكلي بيزيد.');msg.style.color='#5a4a22';
 rd.textContent='';rd.appendChild(zRead([['التيار الكلي من البطارية',zN(I,2)+' A'],['الجهد على كل لمبة',zN(Vb,2)+' V'],['القدرة في كل لمبة P = V² ÷ R',zN(Pn,2)+' W'],['سطوع اللمبة (نسبة لـ ٦ فولت)',zN(Math.min(999,br),0)+'٪']]))}
var ctl=h('div',{class:'zlct'});ctl.appendChild(zSeg([['s','لمبات على التوالي'],['p','لمبات على التوازي']],'s',function(v){st.m=v;st.off={};draw()}));
var row=h('div',{class:'zlbr'});row.appendChild(h('button',{type:'button',class:'btn',text:'+ أضف لمبة',onclick:function(){if(st.n<5){st.n++;draw()}}}));row.appendChild(h('button',{type:'button',class:'btn',text:'− شيل لمبة',onclick:function(){if(st.n>1){st.n--;delete st.off[st.n];draw()}}}));ctl.appendChild(row);ctl.appendChild(zRange('جهد البطارية',3,12,1,6,'V',0,function(v){st.V=v;draw()}).el);
box.appendChild(svgw);box.appendChild(msg);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('اللمبات على التوالي: نفس التيار، والجهد بيتقسم عليها، فكل ما تزود لمبات تنوّر أضعف، ولو واحدة اتفصلت الباقي كله يطفي. على التوازي: كل لمبة ليها جهد البطارية كامل فنورها ثابت، والتيار الكلي بيزيد بعدد اللمبات، ولو واحدة اتفصلت الباقي يفضل منور. السطوع بيتناسب مع القدرة P = V²/R.'));
box.appendChild(zQuiz([{q:'لما تزود لمبات على التوالي بنفس البطارية كل لمبة بتنور أضعف.',a:true,why:'التيار بيقل والجهد على كل لمبة بيقل.'},{q:'لو فصلت لمبة واحدة من لمبات على التوازي باقي اللمبات بتطفي.',a:false,why:'كل فرع مستقل وليه جهد البطارية، فالباقي بيفضل منور.'}]));
draw();return {el:box}}

function zExpVI(){var st={t:'r',R:20,V:6},box=h('div',{class:'zlx'}),sw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'});
function cur(V){return st.t==='r'?V/st.R:0.5*Math.pow(V/6,0.6)}
function draw(){var g=zS('svg',{viewBox:'0 0 320 230',width:'100%'}),x0=66,y0=190,W=230,H=140,Im=st.t==='r'?Math.max(12/st.R,0.3):0.9,i;
g.appendChild(zS('line',{x1:x0,y1:y0,x2:x0+W+10,y2:y0,stroke:'currentColor','stroke-width':'2'}));g.appendChild(zS('line',{x1:x0,y1:y0,x2:x0,y2:y0-H-10,stroke:'currentColor','stroke-width':'2'}));
for(i=0;i<=4;i++){var gx=x0+W*i/4;g.appendChild(zS('line',{x1:gx,y1:y0,x2:gx,y2:y0+4,stroke:'currentColor'}));g.appendChild(zT(gx,y0+16,zN(3*i,0),{'font-size':'10'}));var gy=y0-H*i/4;g.appendChild(zS('line',{x1:x0-4,y1:gy,x2:x0,y2:gy,stroke:'currentColor'}));g.appendChild(zT(x0-9,gy+3,String(Math.round(Im*1000*i/4)),{'font-size':'10','text-anchor':'end',style:'direction:ltr'}))}
g.appendChild(zT(x0+W/2,y0+32,'الجهد V (فولت)',{'font-size':'11'}));g.appendChild(zT(x0+6,y0-H-12,'التيار I (mA)',{'font-size':'11','text-anchor':'start'}));
var d='';for(i=0;i<=48;i++){var v=12*i/48;d+=(i?'L':'M')+(x0+W*v/12).toFixed(1)+','+(y0-H*cur(v)/Im).toFixed(1)}
g.appendChild(zS('path',{d:d,fill:'none',stroke:'#c9a227','stroke-width':'3'}));
var px=x0+W*st.V/12,py=y0-H*cur(st.V)/Im;g.appendChild(zS('line',{x1:px,y1:y0,x2:px,y2:py,stroke:'#7a4cc2','stroke-dasharray':'3 3'}));g.appendChild(zS('line',{x1:x0,y1:py,x2:px,y2:py,stroke:'#7a4cc2','stroke-dasharray':'3 3'}));g.appendChild(zS('circle',{cx:px,cy:py,r:6,fill:'#7a4cc2'}));
sw.textContent='';sw.appendChild(g);var I=cur(st.V),R=st.V/I;
msg.textContent=st.t==='r'?'الخط مستقيم: المقاومة ثابتة وميل الخط = 1/R (قانون أوم).':'الخط منحني: سخونة الفتيل بتزود مقاومته فالتيار مبيزيدش بنفس النسبة (مش أومي).';
rd.textContent='';rd.appendChild(zRead([['الجهد V',zN(st.V,1)+' V'],['التيار I',zN(I,3)+' A'],['المقاومة R = V ÷ I',zN(R,1)+' Ω']]))}
var c=h('div',{class:'zlct'});c.appendChild(zSeg([['r','مقاومة معدنية ثابتة'],['l','لمبة (فتيل)']],'r',function(v){st.t=v;draw()}));
c.appendChild(zRange('الجهد',0.5,12,0.5,6,'V',1,function(v){st.V=v;draw()}).el);c.appendChild(zRange('قيمة المقاومة (للمقاومة الثابتة)',5,50,5,20,'Ω',0,function(v){st.R=v;draw()}).el);
box.appendChild(sw);box.appendChild(msg);box.appendChild(c);box.appendChild(rd);
box.appendChild(zProve('الموصل الأومي: العلاقة بين V و I خط مستقيم يمر بنقطة الأصل وميله = 1/R، فالمقاومة ثابتة بثبوت درجة الحرارة. فتيل اللمبة: ترتفع درجة حرارته مع زيادة التيار فتزيد مقاومته، فيكون المنحنى غير خطي.'));
box.appendChild(zQuiz([{q:'في الموصل الأومي المقاومة تزيد كلما زاد الجهد.',a:false,why:'المقاومة ثابتة بثبوت درجة الحرارة.'},{q:'منحنى V-I للمبة الفتيل مش خط مستقيم.',a:true,why:'المقاومة بتزيد مع ارتفاع درجة الحرارة.'}]));draw();return {el:box}}
function zExpTrans(){var st={Vp:120,Np:200,Ns:400,R:50},box=h('div',{class:'zlx'}),sw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'});
function coil(g,x,n,col){var k=Math.max(2,Math.round(n/50));for(var i=0;i<k;i++){g.appendChild(zS('ellipse',{cx:x,cy:50+i*(110/k),rx:21,ry:5,fill:'none',stroke:col,'stroke-width':'2'}))}}
function draw(){var g=zS('svg',{viewBox:'0 0 320 210',width:'100%'});
g.appendChild(zS('rect',{x:110,y:30,width:100,height:150,fill:'none',stroke:'#5b6b82','stroke-width':'14'}));
coil(g,110,st.Np,'#b3263e');coil(g,210,st.Ns,'#1f6fb3');
g.appendChild(zT(48,100,'ابتدائي',{'font-size':'11'}));g.appendChild(zT(48,115,zN(st.Np,0)+' لفة',{'font-size':'11'}));g.appendChild(zT(272,100,'ثانوي',{'font-size':'11'}));g.appendChild(zT(272,115,zN(st.Ns,0)+' لفة',{'font-size':'11'}));
g.appendChild(zT(160,203,'قلب حديد مطاوع',{'font-size':'10',opacity:'.7'}));
sw.textContent='';sw.appendChild(g);var Vs=st.Vp*st.Ns/st.Np,Is=Vs/st.R,Ip=Is*st.Ns/st.Np;
msg.textContent=st.Ns>st.Np?'محول رافع للجهد: الجهد زاد والتيار قل.':(st.Ns<st.Np?'محول خافض للجهد: الجهد قل والتيار زاد.':'عدد اللفات متساوي: الجهد والتيار زي ما هم.');
rd.textContent='';rd.appendChild(zRead([['الجهد الثانوي Vs = Vp × Ns ÷ Np',zN(Vs,1)+' V'],['تيار الثانوي Is',zN(Is,2)+' A'],['تيار الابتدائي Ip (محول مثالي)',zN(Ip,2)+' A'],['القدرة الداخلة = الخارجة',zN(Vs*Is,0)+' W']]))}
var c=h('div',{class:'zlct'});c.appendChild(zRange('جهد الابتدائي',10,240,10,120,'V',0,function(v){st.Vp=v;draw()}).el);c.appendChild(zRange('لفات الابتدائي',100,1000,100,200,'',0,function(v){st.Np=v;draw()}).el);c.appendChild(zRange('لفات الثانوي',100,1000,100,400,'',0,function(v){st.Ns=v;draw()}).el);c.appendChild(zRange('مقاومة الحمل',10,200,10,50,'Ω',0,function(v){st.R=v;draw()}).el);
box.appendChild(sw);box.appendChild(msg);box.appendChild(c);box.appendChild(rd);
box.appendChild(zProve('المحول يعمل بالحث المتبادل بين ملفين على قلب حديد مطاوع، ويحتاج تيارا متغيرا (متردد). في المحول المثالي Vs/Vp = Ns/Np = Ip/Is، والقدرة الداخلة تساوي الخارجة.'));
box.appendChild(zQuiz([{q:'المحول الرافع عدد لفات ثانويه أكبر من ابتدائيه.',a:true,why:'Vs/Vp = Ns/Np.'},{q:'المحول بيزود القدرة الكهربية.',a:false,why:'في المثالي القدرة الداخلة = الخارجة، لما الجهد يزيد التيار يقل.'}]));draw();return {el:box}}
function zExpBohr(){var st={ni:3,nf:2},box=h('div',{class:'zlx'}),sw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'});
function rgb(l){var r=0,g=0,b=0;if(l>=380&&l<440){r=(440-l)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=(510-l)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=(645-l)/65}else if(l<=750){r=1}
return 'rgb('+[r,g,b].map(function(c){return Math.round(255*c)}).join(',')+')'}
function draw(){var g=zS('svg',{viewBox:'0 0 320 220',width:'100%'}),i,ni=st.ni,nf=st.nf;if(nf>=ni){nf=ni-1;st.nf=nf}
for(i=1;i<=6;i++)g.appendChild(zS('circle',{cx:160,cy:110,r:8+i*i*2.4+i*1.5,fill:'none',stroke:(i===ni||i===nf)?'#c9a227':'#b9b2a0','stroke-width':(i===ni||i===nf)?2.5:1}));
g.appendChild(zS('circle',{cx:160,cy:110,r:6,fill:'#b3263e'}));
var ri=function(n){return 8+n*n*2.4+n*1.5},a=ri(ni),b=ri(nf);g.appendChild(zS('circle',{cx:160+a*0.7071,cy:110-a*0.7071,r:6,fill:'none',stroke:'#1f6fb3','stroke-dasharray':'2 2'}));g.appendChild(zS('circle',{cx:160+b*0.7071,cy:110-b*0.7071,r:6,fill:'#1f6fb3'}));
g.appendChild(zS('path',{d:'M'+(160+a*0.7071-6)+','+(110-a*0.7071+6)+' L'+(160+b*0.7071+4)+','+(110-b*0.7071-4)+'',fill:'none',stroke:'#7a4cc2','stroke-width':'2','stroke-dasharray':'4 3'}));
var E=13.6*(1/(nf*nf)-1/(ni*ni)),lam=1e9/(1.097e7*(1/(nf*nf)-1/(ni*ni))),vis=lam>=380&&lam<=750,ser=nf===1?'ليمان (فوق بنفسجية)':(nf===2?(vis?'بالمر (مرئية)':'بالمر'):(nf===3?'باشن (تحت حمراء)':(nf===4?'براكت (تحت حمراء)':'فوند (تحت حمراء)')));

g.appendChild(zS('line',{x1:160+b*0.7071+4,y1:110-b*0.7071+4,x2:160+b*0.7071+70,y2:110-b*0.7071+70,stroke:vis?rgb(lam):(lam<380?'#6a2fa0':'#8a1c1c'),'stroke-width':'5','stroke-linecap':'round',opacity:vis?1:0.55,'stroke-dasharray':vis?'':'2 7'}));g.appendChild(zT(160+b*0.7071+88,110-b*0.7071+78,'فوتون',{'font-size':'11'}));
sw.textContent='';sw.appendChild(g);
msg.textContent='الإلكترون نزل من المدار '+zN(ni,0)+' للمدار '+zN(nf,0)+' وطلّع فوتون. المجموعة: '+ser+'.';
rd.textContent='';rd.appendChild(zRead([['فرق الطاقة ΔE',zN(E,2)+' eV'],['الطول الموجي λ = 1 ÷ [R(1/nf² − 1/ni²)]',zN(lam,0)+' nm'],['المنطقة',vis?'ضوء مرئي':(lam<380?'فوق بنفسجية':'تحت حمراء')]]))}
var c=h('div',{class:'zlct'});c.appendChild(zRange('المدار الابتدائي ni',2,6,1,3,'',0,function(v){st.ni=v;draw()}).el);c.appendChild(zRange('المدار النهائي nf',1,5,1,2,'',0,function(v){st.nf=v;draw()}).el);
box.appendChild(sw);box.appendChild(msg);box.appendChild(c);box.appendChild(rd);
box.appendChild(zProve('عند انتقال الإلكترون من مستوى أعلى لأقل يشع فوتونا طاقته تساوي فرق الطاقة بين المستويين. الطول الموجي: 1/λ = R(1/nf² − 1/ni²) حيث R = 1.097×10⁷ م⁻¹. الانتقال إلى n=1 ليمان، وإلى n=2 بالمر (يقع في المرئي)، وإلى n=3 باشن.'));
box.appendChild(zQuiz([{q:'خطوط مجموعة بالمر تنتج عند الانتقال إلى المستوى n = 2.',a:true,why:'وهي الخطوط المرئية.'},{q:'الانتقال من n=1 إلى n=3 يُشع فوتون.',a:false,why:'ده امتصاص فوتون، لأن الإلكترون بيصعد لمستوى أعلى.'}]));draw();return {el:box}}

function zExpLenz(){var st={p:'N',m:'t',v:5},box=h('div',{class:'zlx'}),sw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'});
function draw(){var g=zS('svg',{viewBox:'0 0 320 250',width:'100%'}),i,toward=st.m==='t',sg=(st.p==='N'?1:-1)*(toward?1:-1),ind=toward?st.p:(st.p==='N'?'S':'N'),mx=toward?60:30;
for(i=0;i<6;i++)g.appendChild(zS('ellipse',{cx:190+i*9,cy:70,rx:10,ry:34,fill:'none',stroke:'#c9a227','stroke-width':'3'}));
g.appendChild(zS('rect',{x:mx,y:56,width:48,height:28,fill:st.p==='N'?'#b3263e':'#1f6fb3'}));g.appendChild(zS('rect',{x:mx+48,y:56,width:48,height:28,fill:st.p==='N'?'#1f6fb3':'#b3263e'}));
g.appendChild(zT(mx+72,75,st.p==='N'?'N':'S',{'font-size':'14',fill:'#fff'}));g.appendChild(zT(mx+24,75,st.p==='N'?'S':'N',{'font-size':'14',fill:'#fff'}));
g.appendChild(zS('path',{d:toward?'M120,110 H170 M162,104 L170,110 L162,116':'M170,110 H120 M128,104 L120,110 L128,116',fill:'none',stroke:'#7a4cc2','stroke-width':'3'}));g.appendChild(zT(145,128,toward?'يقرّب':'يبعّد',{'font-size':'11'}));
g.appendChild(zS('rect',{x:190+54-6,y:40,width:0,height:0}));g.appendChild(zT(190,30,'طرف الملف المواجه للمغناطيس: قطب '+(ind==='N'?'شمالي N':'جنوبي S'),{'font-size':'11','text-anchor':'middle',fill:ind==='N'?'#b3263e':'#1f6fb3'}));
var cx=160,cy=215,a=sg*Math.min(1,st.v/10)*1.2;g.appendChild(zS('path',{d:'M90,215 A70,70 0 0 1 230,215',fill:'none',stroke:'currentColor','stroke-width':'2'}));g.appendChild(zS('line',{x1:cx,y1:cy,x2:cx+Math.sin(a)*62,y2:cy-Math.cos(a)*62,stroke:'#b3263e','stroke-width':'3','stroke-linecap':'round'}));g.appendChild(zS('circle',{cx:cx,cy:cy,r:4,fill:'currentColor'}));
g.appendChild(zT(cx,243,'جلفانومتر',{'font-size':'10',opacity:'.7'}));g.appendChild(zT(cx,160,'٠',{'font-size':'10'}));
sw.textContent='';sw.appendChild(g);
msg.textContent=toward?'القطب المقرَّب بيتنافر مع نفس القطب المتكوّن في الملف: الملف بيقاوم الاقتراب.':'عند الإبعاد الملف بيكوّن قطبا مخالفا فيجذب المغناطيس: بيقاوم الابتعاد.';
rd.textContent='';rd.appendChild(zRead([['القطب المقرب',st.p==='N'?'شمالي N':'جنوبي S'],['القطب المستحث في الملف',ind==='N'?'شمالي N':'جنوبي S'],['اتجاه انحراف المؤشر',sg>0?'لليمين':'لليسار'],['القوة الدافعة (تتناسب مع السرعة)',zN(st.v,0)+' وحدة']]))}
var c=h('div',{class:'zlct'});c.appendChild(zSeg([['N','القطب الشمالي'],['S','القطب الجنوبي']],'N',function(v){st.p=v;draw()}));c.appendChild(zSeg([['t','تقريب المغناطيس'],['a','إبعاد المغناطيس']],'t',function(v){st.m=v;draw()}));c.appendChild(zRange('سرعة الحركة',1,10,1,5,'',0,function(v){st.v=v;draw()}).el);
box.appendChild(sw);box.appendChild(msg);box.appendChild(c);box.appendChild(rd);
box.appendChild(zProve('قانون لنز: يكون اتجاه التيار المستحث بحيث يقاوم المجال المغناطيسي الناتج عنه التغير في الفيض المسبب له. عند تقريب قطب يتكوّن عند طرف الملف قطب مماثل (تنافر)، وعند إبعاده يتكوّن قطب مخالف (تجاذب). تزداد شدة التيار بزيادة سرعة الحركة.'));
box.appendChild(zQuiz([{q:'عند تقريب القطب الشمالي من ملف يتكوّن عند طرفه قطب شمالي.',a:true,why:'الملف يقاوم الاقتراب بالتنافر.'},{q:'عند إبعاد المغناطيس يتكوّن عند طرف الملف قطب مماثل لقطب المغناطيس.',a:false,why:'يتكوّن قطب مخالف فيحصل تجاذب يقاوم الابتعاد.'}]));draw();return {el:box}}
function zExpKw(){var st={m:'a',p:2},box=h('div',{class:'zlx'}),sw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'}),Kw=1e-14;
function calc(){var c=st.m==='w'?0:Math.pow(10,-st.p),H,O;if(st.m==='a'){H=(c+Math.sqrt(c*c+4*Kw))/2;O=Kw/H}else if(st.m==='b'){O=(c+Math.sqrt(c*c+4*Kw))/2;H=Kw/O}else{H=1e-7;O=1e-7}return [H,O]}
function draw(){var r=calc(),H=r[0],O=r[1],pH=-Math.log10(H),pOH=-Math.log10(O),g=zS('svg',{viewBox:'0 0 320 150',width:'100%'}),w=function(x){return Math.max(2,(Math.log10(x)+14)/14*240)};
g.appendChild(zS('rect',{x:50,y:30,width:w(H),height:26,fill:'#b3263e'}));g.appendChild(zS('rect',{x:50,y:85,width:w(O),height:26,fill:'#1f6fb3'}));
g.appendChild(zT(160,22,'\u2066[H⁺]\u2069',{'font-size':'11'}));g.appendChild(zT(160,77,'\u2066[OH⁻]\u2069',{'font-size':'11'}));g.appendChild(zT(160,138,'طول الشريط = قوة اللوغاريتم (من ١٠⁻¹⁴ إلى ١)',{'font-size':'9',opacity:'.65'}));
sw.textContent='';sw.appendChild(g);
msg.textContent=st.m==='w'?'الماء النقي: [H⁺] = [OH⁻] = ١٠⁻⁷ مول/لتر، متعادل.':(st.m==='a'?'زيادة الحمض بتزوّد [H⁺] وبتقلّل [OH⁻] والحاصل ثابت.':'زيادة القاعدة بتزوّد [OH⁻] وبتقلّل [H⁺] والحاصل ثابت.');
rd.textContent='';rd.appendChild(zRead([['[H⁺]',zE(H)+' M'],['[OH⁻]',zE(O)+' M'],['pH',zN(pH,2)],['pOH',zN(pOH,2)],['pH + pOH',zN(pH+pOH,2)],['Kw = [H⁺][OH⁻]',zE(H*O)]]))}
var c=h('div',{class:'zlct'});c.appendChild(zSeg([['a','حمض قوي HCl'],['w','ماء نقي'],['b','قاعدة قوية NaOH']],'a',function(v){st.m=v;draw()}));c.appendChild(zRange('التركيز = ١٠ أس سالب',0,6,1,2,'',0,function(v){st.p=v;draw()}).el);
box.appendChild(sw);box.appendChild(msg);box.appendChild(c);box.appendChild(rd);
box.appendChild(zProve('الماء يتأين ذاتيا: H₂O ⇌ H⁺ + OH⁻. ثابت تأين الماء Kw = [H⁺][OH⁻] = ١٠⁻¹⁴ عند ٢٥°س، فيكون pH + pOH = ١٤. في الماء النقي [H⁺] = [OH⁻] = ١٠⁻⁷ و pH = ٧.'));
box.appendChild(zQuiz([{q:'في الماء النقي عند ٢٥°س قيمة pH تساوي ٧.',a:true,why:'[H⁺] = 10⁻⁷ فتكون pH = 7.'},{q:'إضافة حمض للماء تغيّر قيمة Kw عند ثبوت درجة الحرارة.',a:false,why:'Kw ثابت بثبوت درجة الحرارة.'}]));draw();return {el:box}}
function zExpFar(){var M=[['cu','نحاس Cu',63.5,2],['ag','فضة Ag',108,1],['ni','نيكل Ni',58.7,2],['zn','خارصين Zn',65.4,2]],st={m:'cu',I:2,t:20},box=h('div',{class:'zlx'}),sw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'});
function draw(){var e=M.filter(function(x){return x[0]===st.m})[0],Q=st.I*st.t*60,mol=Q/96500,m=mol*e[2]/e[3],g=zS('svg',{viewBox:'0 0 320 190',width:'100%'}),th=Math.min(30,m*8);
g.appendChild(zS('rect',{x:60,y:30,width:200,height:130,fill:'rgba(80,150,200,.18)',stroke:'currentColor'}));
g.appendChild(zS('rect',{x:100,y:10,width:18,height:140,fill:'#8a8f99'}));g.appendChild(zS('rect',{x:202-th/2,y:10,width:18+th,height:140,fill:'#c97b3c'}));g.appendChild(zS('rect',{x:202,y:10,width:18,height:140,fill:'#8a8f99',opacity:0.5}));
g.appendChild(zT(109,176,'أنود (+)',{'font-size':'11'}));g.appendChild(zT(211,176,'كاثود (−)',{'font-size':'11'}));g.appendChild(zT(160,24,'\u2066e⁻ →\u2069',{'font-size':'11'}));
sw.textContent='';sw.appendChild(g);
msg.textContent='كمية الكهرباء Q = I × t، وكتلة الراسب بتزيد بزيادة التيار أو الزمن.';
rd.textContent='';rd.appendChild(zRead([['كمية الكهرباء Q = I × t',zN(Q,0)+' C'],['عدد مولات الإلكترونات = Q ÷ 96500',zN(mol,4)+' mol'],['كتلة الراسب m = (Q ÷ 96500) × (M ÷ n)',zN(m,3)+' g'],['الكتلة المكافئة M ÷ n',zN(e[2]/e[3],1)+' g']]))}
var c=h('div',{class:'zlct'});c.appendChild(zSeg(M.map(function(x){return [x[0],x[1]]}),'cu',function(v){st.m=v;draw()}));c.appendChild(zRange('شدة التيار I',0.5,5,0.5,2,'A',1,function(v){st.I=v;draw()}).el);c.appendChild(zRange('الزمن t',1,60,1,20,'دقيقة',0,function(v){st.t=v;draw()}).el);
box.appendChild(sw);box.appendChild(msg);box.appendChild(c);box.appendChild(rd);
box.appendChild(zProve('قانون فاراداي الأول: كتلة المادة المترسبة تتناسب طرديا مع كمية الكهرباء المارة. الفاراداي ٩٦٥٠٠ كولوم يرسّب مكافئا جراميا واحدا (الكتلة الذرية ÷ التكافؤ). m = (I × t ÷ 96500) × (M ÷ n).'));
box.appendChild(zQuiz([{q:'مضاعفة الزمن مع ثبوت التيار تضاعف كتلة الراسب.',a:true,why:'الكتلة تتناسب طرديا مع Q = I×t.'},{q:'نفس كمية الكهرباء ترسّب نفس الكتلة من كل العناصر.',a:false,why:'الكتلة تتناسب مع الكتلة المكافئة M/n وهي مختلفة.'}]));draw();return {el:box}}
function zExpRate(){var st={c:1,T:25,k:false},box=h('div',{class:'zlx'}),sw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'});
function draw(){var kk=0.1*Math.pow(2,(st.T-25)/10)*(st.k?3:1),g=zS('svg',{viewBox:'0 0 320 230',width:'100%'}),x0=56,y0=185,W=240,H=140,d='',i,tm=40;
g.appendChild(zS('line',{x1:x0,y1:y0,x2:x0+W+8,y2:y0,stroke:'currentColor','stroke-width':'2'}));g.appendChild(zS('line',{x1:x0,y1:y0,x2:x0,y2:y0-H-8,stroke:'currentColor','stroke-width':'2'}));
for(i=0;i<=40;i++){var t=tm*i/40,cv=st.c*Math.exp(-kk*t);d+=(i?'L':'M')+(x0+W*t/tm).toFixed(1)+','+(y0-H*cv/2).toFixed(1)}
g.appendChild(zS('path',{d:d,fill:'none',stroke:'#c9a227','stroke-width':'3'}));
g.appendChild(zT(x0+W/2,y0+32,'الزمن (ثانية)',{'font-size':'11'}));g.appendChild(zT(x0+6,y0-H-12,'تركيز المتفاعل (M)',{'font-size':'11','text-anchor':'start'}));
for(i=0;i<=2;i++)g.appendChild(zT(x0-8,y0-H*i/2+3,String(i===0?0:i),{'font-size':'10','text-anchor':'end',style:'direction:ltr'}));
for(i=0;i<=4;i++)g.appendChild(zT(x0+W*i/4,y0+16,zN(10*i,0),{'font-size':'10'}));
sw.textContent='';sw.appendChild(g);var r0=kk*st.c;
msg.textContent=st.k?'العامل الحفاز بيزوّد سرعة التفاعل من غير ما يستهلك.':'سخّن أو زوّد التركيز أو أضف عامل حفاز وشوف المنحنى يهبط أسرع.';
rd.textContent='';rd.appendChild(zRead([['السرعة الابتدائية = k × [A]',zN(r0,3)+' M/s'],['ثابت السرعة k',zN(kk,3)+' s⁻¹'],['زمن نصف التفاعل ٠٫٦٩٣ ÷ k',zN(0.693/kk,1)+' s']]))}
var c=h('div',{class:'zlct'});c.appendChild(zRange('التركيز الابتدائي',0.5,2,0.5,1,'M',1,function(v){st.c=v;draw()}).el);c.appendChild(zRange('درجة الحرارة',15,55,5,25,'°س',0,function(v){st.T=v;draw()}).el);c.appendChild(zSeg([['n','بدون عامل حفاز'],['y','مع عامل حفاز']],'n',function(v){st.k=v==='y';draw()}));
box.appendChild(sw);box.appendChild(msg);box.appendChild(c);box.appendChild(rd);
box.appendChild(zProve('تزداد سرعة التفاعل بزيادة التركيز (قانون فعل الكتلة)، وبرفع درجة الحرارة (تقريبا تتضاعف لكل ١٠°س)، وبوجود عامل حفاز يقلل طاقة التنشيط دون أن يُستهلك. النموذج هنا تفاعل من الرتبة الأولى للتوضيح.'));
box.appendChild(zQuiz([{q:'العامل الحفاز يُستهلك في التفاعل.',a:false,why:'يغيّر السرعة ويفضل كما هو بنهاية التفاعل.'},{q:'رفع درجة الحرارة يزوّد سرعة التفاعل.',a:true,why:'تزيد عدد التصادمات الفعالة.'}]));draw();return {el:box}}

function zExpCom(){var st={c:0.1,s:0},Ka=1.8e-5,box=h('div',{class:'zlx'}),sw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'});
function sol(c,s){return (-(s+Ka)+Math.sqrt((s+Ka)*(s+Ka)+4*Ka*c))/2}
function draw(){var x=sol(st.c,st.s),x0=sol(st.c,0),pH=-Math.log10(x),pH0=-Math.log10(x0),al=x/st.c*100,al0=x0/st.c*100,g=zS('svg',{viewBox:'0 0 320 140',width:'100%'});
g.appendChild(zS('rect',{x:40,y:30,width:Math.max(2,al/Math.max(al0,al)*220),height:24,fill:'#1f6fb3'}));g.appendChild(zS('rect',{x:40,y:80,width:Math.max(2,al0/Math.max(al0,al)*220),height:24,fill:'#b9b2a0'}));
g.appendChild(zT(160,22,'نسبة التأين مع ملح الأيون المشترك',{'font-size':'10'}));g.appendChild(zT(160,72,'نسبة التأين بدون ملح',{'font-size':'10'}));
sw.textContent='';sw.appendChild(g);
msg.textContent=st.s>0?'إضافة أسيتات الصوديوم زوّدت [CH₃COO⁻] فاتزح الاتزان لليسار وقلّت درجة التأين وزاد الـ pH.':'ضيف ملح أسيتات الصوديوم وشوف تأين الحمض الضعيف يقل.';
rd.textContent='';rd.appendChild(zRead([['[H⁺]',zE(x)+' M'],['pH بدون ملح',zN(pH0,2)],['pH مع الملح',zN(pH,2)],['نسبة التأين α',zN(al,3)+'٪'],['Ka (ثابت)',zE(Ka)]]))}
var c=h('div',{class:'zlct'});c.appendChild(zRange('تركيز CH₃COOH',0.01,1,0.01,0.1,'M',2,function(v){st.c=v;draw()}).el);c.appendChild(zRange('تركيز CH₃COONa المضاف',0,1,0.05,0,'M',2,function(v){st.s=v;draw()}).el);
box.appendChild(sw);box.appendChild(msg);box.appendChild(c);box.appendChild(rd);
box.appendChild(zProve('تأثير الأيون المشترك: إضافة ملح يحتوي أيونا مشتركا مع حمض ضعيف (CH₃COO⁻) تقلل تأين الحمض لأن الاتزان CH₃COOH ⇌ H⁺ + CH₃COO⁻ يتحرك في الاتجاه العكسي. Ka تبقى ثابتة بثبوت الحرارة وتقل [H⁺] فيزداد pH.'));
box.appendChild(zQuiz([{q:'إضافة CH₃COONa إلى CH₃COOH تزيد درجة تأين الحمض.',a:false,why:'تقل درجة التأين بتأثير الأيون المشترك.'},{q:'قيمة Ka تتغير بإضافة الملح عند ثبوت الحرارة.',a:false,why:'Ka تتغير بالحرارة فقط.'}]));draw();return {el:box}}
function zExpKb(){var st={c:0.1},Kb=1.8e-5,Kw=1e-14,box=h('div',{class:'zlx'}),sw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'});
function draw(){var O=(-Kb+Math.sqrt(Kb*Kb+4*Kb*st.c))/2,H=Kw/O,pOH=-Math.log10(O),pH=14-pOH,al=O/st.c*100,Ka=Kw/Kb,g=zS('svg',{viewBox:'0 0 320 90',width:'100%'}),i;
for(i=0;i<14;i++)g.appendChild(zS('rect',{x:20+i*20,y:30,width:20,height:24,fill:'hsl('+(i*17)+',70%,55%)'}));
g.appendChild(zS('line',{x1:20+pH*20,y1:20,x2:20+pH*20,y2:64,stroke:'#0f2236','stroke-width':'3'}));g.appendChild(zT(20+pH*20,78,'\u2066pH '+pH.toFixed(2)+'\u2069',{'font-size':'11'}));g.appendChild(zT(20,16,'0',{'font-size':'10'}));g.appendChild(zT(300,16,'14',{'font-size':'10'}));
sw.textContent='';sw.appendChild(g);msg.textContent='NH₃ قاعدة ضعيفة: بتتأين جزئيا، وكل ما التركيز يزيد نسبة التأين بتقل.';
rd.textContent='';rd.appendChild(zRead([['[OH⁻]',zE(O)+' M'],['pOH',zN(pOH,2)],['pH = 14 − pOH',zN(pH,2)],['نسبة التأين α',zN(al,2)+'٪'],['ثابت تأين الأمونيوم Ka',zE(Ka)]]))}
var c=h('div',{class:'zlct'});c.appendChild(zRange('تركيز NH₃',0.01,1,0.01,0.1,'M',2,function(v){st.c=v;draw()}).el);
box.appendChild(sw);box.appendChild(msg);box.appendChild(c);box.appendChild(rd);
box.appendChild(zProve('للقاعدة الضعيفة: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ و Kb = [NH₄⁺][OH⁻]/[NH₃]. [OH⁻] = √(Kb×C) عندما α صغيرة. وللزوج المترافق: Ka × Kb = Kw. Kb لـ NH₃ = 1.8×10⁻⁵ عند ٢٥°س.'));
box.appendChild(zQuiz([{q:'محلول NH₃ يكون pH أكبر من ٧.',a:true,why:'تنتج أيونات OH⁻.'},{q:'بزيادة تركيز NH₃ تزيد نسبة التأين.',a:false,why:'تقل نسبة التأين كلما زاد التركيز (قانون استفالد).'}]));draw();return {el:box}}

function zSup(n){return String(n).replace(/\d/g,function(d){return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]})}
function zLtr(t){return '\u2066'+t+'\u2069'}
function zArrow(g,x,y,up,col){g.appendChild(zS('polygon',{points:up?(x+','+(y-9)+' '+(x-6)+','+(y+4)+' '+(x+6)+','+(y+4)):(x+','+(y+9)+' '+(x-6)+','+(y-4)+' '+(x+6)+','+(y-4)),fill:col||'#d4a93c'}))}
function zExpTM(){var E=[['Sc',3,2,1,{0:['فلز لامع فضي','#c5ccd3'],3:['عديم اللون','',0]}],['Ti',4,2,2,{0:['فلز لامع فضي','#c5ccd3'],3:['بنفسجي','#8e5bb5'],4:['عديم اللون','']}],['V',5,2,3,{0:['فلز لامع فضي','#c5ccd3'],2:['بنفسجي (لافندر)','#8a7bc4'],3:['أخضر','#4f9a55'],4:['أزرق','#3d7fd0'],5:['أصفر','#e6c53a',1]}],['Cr',6,1,5,{0:['فلز لامع فضي','#c5ccd3'],2:['أزرق','#3f6fcf'],3:['أخضر','#3f9a5a'],6:['برتقالي (ثاني كرومات)','#e8801f',1]}],['Mn',7,2,5,{0:['فلز لامع فضي','#c5ccd3'],2:['وردي باهت','#f1c3d3'],4:['بني (MnO₂)','#7a5230'],6:['أخضر (منجنات)','#2f8f4e'],7:['بنفسجي (برمنجنات)','#8a2a9a',1]}],['Fe',8,2,6,{0:['فلز لامع فضي','#c5ccd3'],2:['أخضر باهت','#a8d5a0'],3:['أصفر / بني مصفر','#e0b341']}],['Co',9,2,7,{0:['فلز لامع فضي','#c5ccd3'],2:['وردي','#e68aa8']}],['Ni',10,2,8,{0:['فلز لامع فضي','#c5ccd3'],2:['أخضر','#5db37e']}],['Cu',11,1,10,{0:['فلز نحاسي (أحمر مائل للبني)','#b8663a'],1:['عديم اللون',''],2:['أزرق','#3d88d6']}],['Zn',12,2,10,{0:['فلز لامع فضي','#c5ccd3'],2:['عديم اللون','']}]],
 NM={Sc:'سكانديوم',Ti:'تيتانيوم',V:'فاناديوم',Cr:'كروم',Mn:'منجنيز',Fe:'حديد',Co:'كوبالت',Ni:'نيكل',Cu:'نحاس',Zn:'خارصين'},
 st={e:5,o:0},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'}),ctl=h('div',{class:'zlct'}),stw=h('div'),stp=h('div',{class:'zlct'});
function sts(e){return Object.keys(e[4]).map(Number).sort(function(a,b){return a-b})}
function chg(o){return o+'+'}
function sup(o){return zSup(o)+'⁺'}
function draw(){var e=E[st.e],o=st.o,x=e[4][o],d0=e[3],n=o===0?d0:e[1]-o,s4=e[2],un=(n<=5?n:10-n)+(o===0&&s4===1?1:0),g=zS('svg',{viewBox:'0 0 320 150',width:'100%','aria-hidden':'true'}),sy=e[0]+(o===0?'':o===1?'⁺':sup(o)),cl=x[1];
 g.appendChild(zS('path',{d:'M30,12 H86 V100 Q86,130 58,130 Q30,130 30,100 Z',fill:'var(--card)',stroke:'currentColor','stroke-width':'2'}));
 g.appendChild(zS('path',{d:'M32,50 H84 V100 Q84,128 58,128 Q32,128 32,100 Z',fill:cl||'#dfe8ee','fill-opacity':cl?'0.9':'0.45'}));
 g.appendChild(zT(58,146,zLtr(sy),{'font-size':'13','font-weight':'bold'}));
 g.appendChild(zT(130,44,zLtr('4s'),{'font-size':'12','font-weight':'bold'}));
 g.appendChild(zS('rect',{x:115,y:56,width:30,height:30,fill:'none',stroke:'currentColor','stroke-width':'1.6','stroke-opacity':'.55'}));
 if(o===0&&s4>=1)g.appendChild(zT(125,78,'↑',{'font-size':'20','font-weight':'bold',fill:'#1f6fb3'}));
 if(o===0&&s4===2)g.appendChild(zT(136,78,'↓',{'font-size':'20','font-weight':'bold',fill:'#b3263e'}));
 g.appendChild(zT(240,44,zLtr('3d'),{'font-size':'12','font-weight':'bold'}));
 for(var k=0;k<5;k++){var bx=158+k*32;g.appendChild(zS('rect',{x:bx,y:56,width:30,height:30,fill:'none',stroke:'currentColor','stroke-width':'1.6'}));
  if(k<n)g.appendChild(zT(bx+10,78,'↑',{'font-size':'20','font-weight':'bold',fill:'#1f6fb3'}));
  if(n>5&&k<n-5)g.appendChild(zT(bx+21,78,'↓',{'font-size':'20','font-weight':'bold',fill:'#b3263e'}))}
 g.appendChild(zT(205,112,'كل مربع = أوربيتال',{'font-size':'10',opacity:'.7'}));
 svgw.textContent='';svgw.appendChild(g);
 var cd=x[2]?'(استثناء: اللون من انتقال الشحنة مش من 3d)':'';
 msg.textContent=o===0?'دي الذرة المتعادلة على طبيعتها: إلكترونات 4s و 3d كلها موجودة. زوّد عدد التأكسد وشوف إلكترونات 4s بتروح الأول وبعدين 3d.':'الذرة المتعادلة بتفقد إلكترونات 4s الأول وبعدين 3d. لما عدد التأكسد بقى +'+AR(o)+' '+(n===0?'مفضلش إلكترونات في 3d (فاضي)':'فضل '+AR(n)+' إلكترون في 3d'+(n===10?' (ممتلئ)':''))+'، والأيون '+(x[1]?'ملون ':'عديم اللون ')+cd;
 rd.textContent='';rd.appendChild(zRead([['العنصر',NM[e[0]]+' '+zLtr(e[0])],['عدد التأكسد',o===0?'٠ (ذرة متعادلة)':zLtr('+'+o)],['التوزيع المختصر',zLtr(o===0?'[Ar] 4s'+zSup(s4)+' 3d'+zSup(d0):'[Ar] 3d'+zSup(n))],['التوزيع الكامل',zLtr('1s² 2s² 2p⁶ 3s² 3p⁶ '+(o===0?'4s'+zSup(s4)+' 3d'+zSup(d0):'3d'+zSup(n)))],['عدد الإلكترونات المفردة',AR(un)],['العزم المغناطيسي (للإلكترونات المفردة)',zLtr(zN(Math.sqrt(un*(un+2)),2)+' BM')],['الخواص المغناطيسية',un>0?'بارامغناطيسي':'دايامغناطيسي'],[o===0?'لون الفلز':'اللون',x[0]]]))}
function buildSt(){var e=E[st.e],a=sts(e);if(a.indexOf(st.o)<0)st.o=a[0];stw.textContent='';
 stw.appendChild(h('p',{class:'zldir',text:'ابدأ بالذرة على طبيعتها، وبعدين غيّر عدد التأكسد (الحالات المعروفة للعنصر):'}));
 stw.appendChild(zSeg(a.map(function(v){return [String(v),v===0?'ذرة':zLtr('+'+v)]}),String(st.o),function(v){st.o=+v;draw()}));
 var bar=h('div',{class:'zlqb'});
 bar.appendChild(h('button',{type:'button',class:'btn',text:'قلّل عدد التأكسد',onclick:function(){var i=a.indexOf(st.o);if(i>0){st.o=a[i-1];buildSt();draw()}}}));
 bar.appendChild(h('button',{type:'button',class:'btn',text:'زوّد عدد التأكسد',onclick:function(){var i=a.indexOf(st.o);if(i<a.length-1){st.o=a[i+1];buildSt();draw()}}}));
 stw.appendChild(bar)}
ctl.appendChild(zSeg(E.map(function(e,i){return [String(i),zLtr(e[0])]}),'5',function(v){st.e=+v;buildSt();draw()}));
buildSt();
box.appendChild(svgw);box.appendChild(msg);box.appendChild(ctl);box.appendChild(stw);box.appendChild(rd);
box.appendChild(zProve('كل ما بتزود عدد التأكسد بتفقد إلكترونات أكتر (4s الأول وبعدين 3d)، فبيتغير عدد الإلكترونات في 3d وعدد المفردة والعزم المغناطيسي واللون. الأيونات d¹ لـ d⁹ ملونة عادةً و d⁰ و d¹⁰ عديمة اللون، وفيه استثناءات زي أيونات CrO₄²⁻ و MnO₄⁻ بتتلون بانتقال الشحنة. الأيونات المعروضة حالاتها المعروفة، والألوان مبسّطة.'));
box.appendChild(zQuiz([{q:'أيون '+zLtr('Zn²⁺')+' عديم اللون لأن المستوى 3d فيه ممتلئ.',a:true,why:''+zLtr('Zn²⁺')+' توزيعه 3d¹⁰ والمستوى ممتلئ، فمفيش انتقال إلكتروني يمتص ضوء مرئي.'},{q:'أيون '+zLtr('Cu⁺')+' بارامغناطيسي.',a:false,why:''+zLtr('Cu⁺')+' توزيعه 3d¹⁰ كل إلكتروناته مزدوجة، فهو دايامغناطيسي.'},{q:'أيون '+zLtr('Fe³⁺')+' فيه خمسة إلكترونات مفردة.',a:true,why:''+zLtr('Fe³⁺')+' توزيعه 3d⁵ والخمس أوربيتالات فيها إلكترون مفرد.'},{q:'لما عدد تأكسد الكروم يزيد من +٢ لـ +٣ بيقل عدد الإلكترونات المفردة.',a:true,why:zLtr('Cr²⁺')+' توزيعه 3d⁴ (٤ مفردة) و '+zLtr('Cr³⁺')+' توزيعه 3d³ (٣ مفردة).'}]));draw();return {el:box}}

function zExpAcid(){var AN=[['co','CO₃²⁻'],['so3','SO₃²⁻'],['s','S²⁻'],['cl','Cl⁻'],['br','Br⁻'],['i','I⁻'],['so4','SO₄²⁻'],['no3','NO₃⁻']],NM={co:'كربونات',so3:'كبريتيت',s:'كبريتيد',cl:'كلوريد',br:'بروميد',i:'يوديد',so4:'كبريتات',no3:'نترات'},
 RG=[['hcl','HCl مخفف'],['ag','AgNO₃'],['ba','BaCl₂'],['fe','FeSO₄']],RN={hcl:'حمض الهيدروكلوريك المخفف',ag:'نترات الفضة بعد التحميض بحمض النتريك',ba:'كلوريد الباريوم مع حمض هيدروكلوريك مخفف',fe:'كبريتات حديد II ثم حمض كبريتيك مركز على جدار الأنبوبة'},
 NONE={hcl:'مفيش غاز ولا تغيير ملحوظ.',ag:'مفيش راسب ثابت.',ba:'مفيش راسب ثابت في الحمض.',fe:'مفيش حلقة بنية.'},
 R={co:{hcl:['فوران وغاز عديم اللون والرائحة بيعكّر ماء الجير.','Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑',null,1]},
 so3:{hcl:['غاز له رائحة نفّاذة (زي كبريت بيتحرق) بيخضّر ورقة ثنائي كرومات البوتاسيوم المحمضة.','Na₂SO₃ + 2HCl → 2NaCl + H₂O + SO₂↑',null,1]},
 s:{hcl:['غاز رائحته زي البيض الفاسد بيسوّد ورقة مبللة بخلات الرصاص.','Na₂S + 2HCl → 2NaCl + H₂S↑',null,1],ag:['راسب أسود من كبريتيد الفضة.','Na₂S + 2AgNO₃ → Ag₂S↓ + 2NaNO₃','#2b2b2b',0]},
 cl:{ag:['راسب أبيض مجبن بيدوب في النشادر المخففة.','NaCl + AgNO₃ → AgCl↓ + NaNO₃','#f4f4f0',0]},
 br:{ag:['راسب أصفر باهت بيدوب جزئيًا في النشادر المركزة.','NaBr + AgNO₃ → AgBr↓ + NaNO₃','#efe39a',0]},
 i:{ag:['راسب أصفر مش بيدوب في النشادر.','NaI + AgNO₃ → AgI↓ + NaNO₃','#f0d020',0]},
 so4:{ba:['راسب أبيض من كبريتات الباريوم مش بيدوب في HCl المخفف.','Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl','#f7f7f7',0]},
 no3:{fe:['حلقة بنية عند التقاء المحلولين.','تتكوّن حلقة بنية من المركب [Fe(H₂O)₅NO]²⁺','RING',0]}},
 st={a:'co',r:'hcl'},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'}),ctl=h('div',{class:'zlct'});
function draw(){var res=(R[st.a]||{})[st.r]||[NONE[st.r],'',null,0],g=zS('svg',{viewBox:'0 0 320 170',width:'100%','aria-hidden':'true'});
 g.appendChild(zS('path',{d:'M110,10 H170 V120 Q170,150 140,150 Q110,150 110,120 Z',fill:'var(--card)',stroke:'currentColor','stroke-width':'2'}));
 g.appendChild(zS('path',{d:'M112,50 H168 V120 Q168,148 140,148 Q112,148 112,120 Z',fill:'#dfeaf2','fill-opacity':'0.6'}));
 if(res[2]==='RING')g.appendChild(zS('rect',{x:112,y:78,width:56,height:9,fill:'#7a4a22','fill-opacity':'0.9'}));
 else if(res[2])g.appendChild(zS('path',{d:'M113,128 H167 V120 Q167,147 140,147 Q113,147 113,120 Z',fill:res[2],stroke:'#888','stroke-width':'0.6'}));
 if(res[3]){for(var k=0;k<7;k++)g.appendChild(zS('circle',{cx:122+k*7,cy:100-(k%3)*18,r:3+(k%2),fill:'none',stroke:'#4f7aa0','stroke-width':'1.4'}));g.appendChild(zT(140,36,'غاز ↑',{'font-size':'12','font-weight':'bold',fill:'#4f7aa0'}))}
 g.appendChild(zT(240,60,zLtr(AN.filter(function(x){return x[0]===st.a})[0][1]),{'font-size':'15','font-weight':'bold'}));g.appendChild(zT(240,80,NM[st.a],{'font-size':'11'}));
 g.appendChild(zT(60,60,RG.filter(function(x){return x[0]===st.r})[0][1],{'font-size':'12','font-weight':'bold'}));g.appendChild(zT(60,78,'الكاشف',{'font-size':'10',opacity:'.7'}));
 svgw.textContent='';svgw.appendChild(g);
 msg.textContent=res[0];
 rd.textContent='';var rows=[['الشق',NM[st.a]+' '+zLtr(AN.filter(function(x){return x[0]===st.a})[0][1])],['الكاشف',RN[st.r]]];if(res[1])rows.push(['المعادلة',zLtr(res[1])]);rd.appendChild(zRead(rows))}
var cs=h('div'),cr=h('div');
ctl.appendChild(h('p',{class:'ctl',text:'اختار الملح المجهول (الشق الحمضي)'}));ctl.appendChild(zSeg(AN.map(function(x){return [x[0],zLtr(x[1])]}),'co',function(v){st.a=v;draw()}));
ctl.appendChild(h('p',{class:'ctl',text:'اختار الكاشف'}));ctl.appendChild(zSeg(RG,'hcl',function(v){st.r=v;draw()}));
box.appendChild(svgw);box.appendChild(msg);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('كل شق حمضي له كاشف بيدي علامة مميزة: غاز بيتكوّن مع HCl المخفف (كربونات وكبريتيت وكبريتيد)، أو راسب ملوّن مع نترات الفضة (هاليدات)، أو راسب أبيض مع كلوريد الباريوم (كبريتات)، أو حلقة بنية (نترات).'));
box.appendChild(zQuiz([{q:'راسب كبريتات الباريوم الأبيض لا يذوب في حمض الهيدروكلوريك المخفف.',a:true,why:'وده اللي بيفرّق الكبريتات عن الكربونات والكبريتيت، لأن رواسبهم بتدوب في الحمض.'},{q:'الغاز الناتج من إضافة HCl المخفف للكربونات بيخضّر ورقة ثنائي كرومات البوتاسيوم.',a:false,why:'غاز CO₂ بيعكّر ماء الجير. اللي بيخضّر الورقة هو SO₂.'},{q:'راسب يوديد الفضة أصفر ومش بيدوب في النشادر.',a:true,why:'AgI أصفر ومش بيدوب في النشادر، عكس AgCl اللي بيدوب في المخففة.'}]));draw();return {el:box}}

function zExpCat(){var NA=[['cu','Cu²⁺','#b9d6f2','#3d7fd0','راسب أزرق من Cu(OH)₂.',0,'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄',''],['fe2','Fe²⁺','#dcefd6','#8fb88a','راسب أخضر باهت من Fe(OH)₂ وبيتحول للبني في الهواء.',0,'FeSO₄ + 2NaOH → Fe(OH)₂↓ + Na₂SO₄',''],['fe3','Fe³⁺','#f0d68a','#9c4a22','راسب بني محمر من Fe(OH)₃.',0,'FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl',''],['zn','Zn²⁺','','#f7f7f7','راسب أبيض من Zn(OH)₂.',1,'ZnSO₄ + 2NaOH → Zn(OH)₂↓ + Na₂SO₄','Zn(OH)₂ + 2NaOH → Na₂ZnO₂ + 2H₂O'],['al','Al³⁺','','#f7f7f7','راسب أبيض جيلاتيني من Al(OH)₃.',1,'AlCl₃ + 3NaOH → Al(OH)₃↓ + 3NaCl','Al(OH)₃ + NaOH → NaAlO₂ + 2H₂O'],['mg','Mg²⁺','','#f7f7f7','راسب أبيض من Mg(OH)₂.',0,'MgSO₄ + 2NaOH → Mg(OH)₂↓ + Na₂SO₄',''],['nh4','NH₄⁺','','','مفيش راسب. بالتسخين بيتصاعد غاز النشادر برائحة نفّاذة وبيزرّق ورقة عباد الشمس الحمراء المبللة.',0,'NH₄Cl + NaOH → NaCl + H₂O + NH₃↑','']],
 FL=[['na','Na⁺','أصفر ذهبي','#f2b705'],['k','K⁺','بنفسجي فاتح','#b07fd6'],['ca','Ca²⁺','أحمر طوبي','#d9532b'],['sr','Sr²⁺','قرمزي','#c3123c'],['ba','Ba²⁺','أخضر تفاحي','#9ed36a'],['cu','Cu²⁺','أخضر مزرق','#2fb59c']],
 st={m:'oh',a:'cu',amt:'none',f:'na'},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'}),ctl=h('div',{class:'zlct'});
function get(a){return NA.filter(function(x){return x[0]===a})[0]}
function draw(){var g=zS('svg',{viewBox:'0 0 320 170',width:'100%','aria-hidden':'true'}),rows=[];rd.textContent='';
 if(st.m==='oh'){var x=get(st.a),amt=st.amt,ppt=amt!=='none'&&x[3],gone=amt==='excess'&&x[5];
  g.appendChild(zS('path',{d:'M130,10 H190 V120 Q190,150 160,150 Q130,150 130,120 Z',fill:'var(--card)',stroke:'currentColor','stroke-width':'2'}));
  g.appendChild(zS('path',{d:'M132,45 H188 V120 Q188,148 160,148 Q132,148 132,120 Z',fill:x[2]||'#dfeaf2','fill-opacity':x[2]?'0.8':'0.5'}));
  if(ppt&&!gone)g.appendChild(zS('path',{d:'M133,'+(amt==='few'?118:100)+' H187 V120 Q187,147 160,147 Q133,147 133,120 Z',fill:x[3],stroke:'#888','stroke-width':'0.6'}));
  if(x[0]==='nh4'&&amt!=='none'){for(var k=0;k<6;k++)g.appendChild(zS('circle',{cx:142+k*7,cy:100-(k%3)*18,r:3,fill:'none',stroke:'#4f7aa0','stroke-width':'1.4'}));g.appendChild(zT(160,36,'NH₃ ↑',{'font-size':'12','font-weight':'bold',fill:'#4f7aa0'}))}
  g.appendChild(zT(60,70,zLtr(x[1]),{'font-size':'16','font-weight':'bold'}));g.appendChild(zT(260,70,'NaOH',{'font-size':'14','font-weight':'bold'}));g.appendChild(zT(260,88,amt==='none'?'مفيش':(amt==='few'?'قطرات':'زيادة'),{'font-size':'11'}));
  if(amt==='none'){msg.textContent='لسه ماضفناش NaOH. اضغط على قطرات أو زيادة.'}
  else if(x[0]==='nh4'){msg.textContent=x[4];rows=[['المعادلة',zLtr(x[6])]]}
  else if(amt==='few'){msg.textContent=x[4];rows=[['المعادلة',zLtr(x[6])]]}
  else{msg.textContent=x[5]?'الراسب بيدوب في زيادة NaOH ويبقى المحلول رائق.':'الراسب ثابت ومش بيدوب في زيادة NaOH.';rows=[['المعادلة',zLtr(x[6])]];if(x[5])rows.push(['الذوبان في الزيادة',zLtr(x[7])])}
  rows.unshift(['الشق القاعدي',zLtr(x[1])])}
 else{var f=FL.filter(function(q){return q[0]===st.f})[0];
  g.appendChild(zS('rect',{x:156,y:110,width:8,height:50,fill:'#777'}));
  g.appendChild(zS('path',{d:'M160,108 C130,80 150,60 160,20 C170,60 190,80 160,108 Z',fill:f[3],'fill-opacity':'0.85',stroke:f[3]}));
  g.appendChild(zS('path',{d:'M160,108 C148,92 156,80 160,62 C164,80 172,92 160,108 Z',fill:'#fff','fill-opacity':'0.45'}));
  g.appendChild(zT(60,70,zLtr(f[1]),{'font-size':'16','font-weight':'bold'}));g.appendChild(zT(260,70,'لون اللهب',{'font-size':'12'}));g.appendChild(zT(260,88,f[2],{'font-size':'12','font-weight':'bold',fill:f[3]}));
  msg.textContent='لون اللهب: '+f[2]+(f[0]==='k'?'. وبيتشاف بوضوح من خلال زجاج الكوبالت الأزرق علشان يحجب لون الصوديوم.':'.');rows=[['الأيون',zLtr(f[1])],['لون اللهب',f[2]]]}
 svgw.textContent='';svgw.appendChild(g);rd.appendChild(zRead(rows))}
function build(){ctl.textContent='';ctl.appendChild(zSeg([['oh','إضافة NaOH'],['fl','اختبار اللهب']],st.m,function(v){st.m=v;build();draw()}));
 if(st.m==='oh'){ctl.appendChild(h('p',{class:'ctl',text:'اختار الأيون'}));ctl.appendChild(zSeg(NA.map(function(x){return [x[0],zLtr(x[1])]}),st.a,function(v){st.a=v;draw()}));ctl.appendChild(h('p',{class:'ctl',text:'كمية NaOH'}));ctl.appendChild(zSeg([['none','من غير'],['few','قطرات'],['excess','زيادة']],st.amt,function(v){st.amt=v;draw()}))}
 else{ctl.appendChild(h('p',{class:'ctl',text:'اختار الأيون'}));ctl.appendChild(zSeg(FL.map(function(x){return [x[0],zLtr(x[1])]}),st.f,function(v){st.f=v;draw()}))}}
box.appendChild(svgw);box.appendChild(msg);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('هيدروكسيدات الفلزات بتفرق بين الكاتيونات: '+zLtr('Cu²⁺')+' أزرق و'+zLtr('Fe³⁺')+' بني محمر و'+zLtr('Fe²⁺')+' أخضر باهت. الأبيض بيفرق فيه الذوبان في الزيادة: Zn(OH)₂ وAl(OH)₃ بيدوبوا، وMg(OH)₂ لأ. والنشادر بتتعرف بغازها، وأيونات الفلزات بتتعرف بلون اللهب.'));
box.appendChild(zQuiz([{q:'راسب Al(OH)₃ الأبيض بيدوب في زيادة NaOH.',a:true,why:'هيدروكسيد الألومنيوم مترددي (أمفوتيري)، فبيتفاعل مع القاعدة ويدوب.'},{q:'راسب Mg(OH)₂ الأبيض بيدوب في زيادة NaOH.',a:false,why:'هيدروكسيد الماغنسيوم قاعدي ومش بيدوب في الزيادة.'},{q:'أيون الصوديوم بيدي لهب لونه أصفر ذهبي.',a:true,why:'ده اللون المميز لأيونات الصوديوم في اختبار اللهب.'}]));build();draw();return {el:box}}

function zExpGrav(){var SL=[['na','Na₂SO₄',142],['k','K₂SO₄',174],['mg','MgSO₄',120],['cu','CuSO₄',159.5]],st={s:'na',m:0.5,p:100},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'}),ctl=h('div',{class:'zlct'}),BA=233,SO=96;
function draw(){var e=SL.filter(function(x){return x[0]===st.s})[0],M=e[2],m=st.m,pu=st.p/100,so4=m*pu*SO/M,ppt=so4*BA/SO,pc=so4/m*100,pur=pc/(SO/M*100)*100,g=zS('svg',{viewBox:'0 0 320 170',width:'100%','aria-hidden':'true'}),ph=Math.min(60,ppt*70);
 g.appendChild(zS('path',{d:'M100,14 H220 V120 Q220,150 190,150 H130 Q100,150 100,120 Z',fill:'var(--card)',stroke:'currentColor','stroke-width':'2'}));
 g.appendChild(zS('path',{d:'M102,48 H218 V120 Q218,148 190,148 H130 Q102,148 102,120 Z',fill:'#dfeaf2','fill-opacity':'0.55'}));
 g.appendChild(zS('rect',{x:103,y:147-ph,width:114,height:ph,rx:3,fill:'#f7f7f7',stroke:'#999','stroke-width':'0.8'}));
 g.appendChild(zT(160,34,zLtr('BaCl₂ زيادة'),{'font-size':'11'}));g.appendChild(zT(160,100,zLtr('BaSO₄↓'),{'font-size':'12','font-weight':'bold'}));
 g.appendChild(zT(50,70,zLtr(e[1]),{'font-size':'13','font-weight':'bold'}));g.appendChild(zT(50,88,zLtr(zN(m,2)+' g'),{'font-size':'11'}));
 svgw.textContent='';svgw.appendChild(g);
 msg.textContent='نذوّب العينة، نضيف زيادة من BaCl₂ مع HCl، نرشّح الراسب ونغسله ونجففه ونوزنه.';
 rd.textContent='';rd.appendChild(zRead([['كتلة العينة',zLtr(zN(m,2)+' g')],['كتلة BaSO₄ الناتجة',zLtr(zN(ppt,3)+' g')],['كتلة S'+zLtr('O₄²⁻')+' = كتلة الراسب × ٩٦ ÷ ٢٣٣',zLtr(zN(so4,3)+' g')],['نسبة S'+zLtr('O₄²⁻')+' في العينة',zLtr(zN(pc,1)+' %')],['نسبة S'+zLtr('O₄²⁻')+' في الملح النقي',zLtr(zN(SO/M*100,1)+' %')],['درجة نقاء العينة',zLtr(zN(pur,1)+' %')]]))}
ctl.appendChild(h('p',{class:'ctl',text:'نوع كبريتات العينة'}));ctl.appendChild(zSeg(SL.map(function(x){return [x[0],x[1]]}),'na',function(v){st.s=v;draw()}));
ctl.appendChild(zRange('كتلة العينة',0.1,1,0.05,0.5,'g',2,function(v){st.m=v;draw()}).el);ctl.appendChild(zRange('نقاء العينة',50,100,5,100,'%',0,function(v){st.p=v;draw()}).el);
box.appendChild(svgw);box.appendChild(msg);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('في التحليل الوزني بنفصل الأيون المراد تقديره على هيئة راسب نقي معروف التركيب، ونوزنه. كتلة الأيون = كتلة الراسب × (كتلة الأيون ÷ كتلة مول الراسب). الكتل الذرية: '+zLtr('Ba = 137 , S = 32 , O = 16 , Na = 23 , K = 39 , Mg = 24 , Cu = 63.5')+'.'));
box.appendChild(zQuiz([{q:'كتلة راسب BaSO₄ بتزيد لو زادت نقاوة العينة مع ثبات كتلتها.',a:true,why:'نقاء أعلى معناه كبريتات أكتر في نفس الكتلة، فالراسب أكبر.'},{q:'بنوزن الراسب وهو لسه مبلول من غير تجفيف.',a:false,why:'لازم نغسله ونجففه لحد ثبات الوزن، وإلا الكتلة تطلع أكبر من الحقيقية.'}]));draw();return {el:box}}

function zExpEmf(){var st={e:9,r:1,R:8,open:false},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'}),ctl=h('div',{class:'zlct'});
function draw(){var I=st.open?0:st.e/(st.R+st.r),V=st.e-I*st.r,lost=I*st.r,g=zS('svg',{viewBox:'0 0 320 150',width:'100%','aria-hidden':'true'}),W=260,wl=lost/st.e*W;
 g.appendChild(zT(160,18,zLtr('القوة الدافعة ε = '+zN(st.e,1)+' V'),{'font-size':'12','font-weight':'bold'}));
 g.appendChild(zS('rect',{x:30,y:30,width:W,height:26,fill:'#2a7f9a','fill-opacity':'0.25',stroke:'currentColor','stroke-width':'1.2'}));
 g.appendChild(zS('rect',{x:30,y:30,width:Math.max(0,W-wl),height:26,fill:'#2a9a6f'}));
 g.appendChild(zS('rect',{x:30+W-wl,y:30,width:wl,height:26,fill:'#b3263e'}));
 g.appendChild(zT(30+(W-wl)/2,48,zLtr('V = '+zN(V,2)),{'font-size':'11',fill:'#fff','font-weight':'bold'}));
 if(wl>40)g.appendChild(zT(30+W-wl/2,48,zLtr('Ir = '+zN(lost,2)),{'font-size':'11',fill:'#fff','font-weight':'bold'}));
 g.appendChild(zT(160,78,'الأخضر: فرق الجهد بين قطبي البطارية. الأحمر: الجهد الضايع على المقاومة الداخلية.',{'font-size':'9',opacity:'.75'}));
 g.appendChild(zS('rect',{x:40,y:100,width:60,height:30,rx:4,fill:'var(--card)',stroke:'#2a9a6f','stroke-width':'2'}));g.appendChild(zT(70,119,zLtr('ε , r'),{'font-size':'12'}));
 g.appendChild(zS('path',{d:'M100,115 H140',stroke:'currentColor',fill:'none','stroke-width':'2'}));
 g.appendChild(zS('path',{d:st.open?'M140,115 L170,98':'M140,115 H170',stroke:'currentColor',fill:'none','stroke-width':'2'}));
 g.appendChild(zS('path',{d:'M170,115 H200',stroke:'currentColor',fill:'none','stroke-width':'2'}));
 g.appendChild(zS('rect',{x:200,y:100,width:60,height:30,rx:4,fill:'var(--card)',stroke:'#9a7b45','stroke-width':'2'}));g.appendChild(zT(230,119,zLtr('R = '+zN(st.R,0)+' Ω'),{'font-size':'11'}));
 svgw.textContent='';svgw.appendChild(g);
 msg.textContent=st.open?'الدائرة مفتوحة: مفيش تيار، فمفيش جهد ضايع وقراءة الفولتميتر = ε.':'الدائرة مقفولة: التيار بيعدّي في المقاومة الداخلية فبيضيع جزء من القوة الدافعة.';
 rd.textContent='';rd.appendChild(zRead([['شدة التيار  I = ε ÷ (R + r)',zLtr(zN(I,2)+' A')],['فرق الجهد بين القطبين  V = ε − Ir',zLtr(zN(V,2)+' V')],['الجهد الضايع  Ir',zLtr(zN(lost,2)+' V')],['فرق الجهد على R  V = IR',zLtr(zN(I*st.R,2)+' V')],['كفاءة التوصيل  R ÷ (R + r)',zLtr(zN(st.open?100:st.R/(st.R+st.r)*100,1)+' %')]]))}
ctl.appendChild(zSeg([['c','دائرة مقفولة'],['o','دائرة مفتوحة']],'c',function(v){st.open=v==='o';draw()}));
ctl.appendChild(zRange('القوة الدافعة ε',1.5,12,0.5,9,'V',1,function(v){st.e=v;draw()}).el);ctl.appendChild(zRange('المقاومة الداخلية r',0.1,3,0.1,1,'Ω',1,function(v){st.r=v;draw()}).el);ctl.appendChild(zRange('المقاومة الخارجية R',1,30,1,8,'Ω',0,function(v){st.R=v;draw()}).el);
box.appendChild(svgw);box.appendChild(msg);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('القوة الدافعة الكهربية ε = V + Ir. جزء من ε بيضيع في المقاومة الداخلية للمصدر، فلما بيمر تيار بيبقى فرق الجهد بين القطبين أقل من ε. ولما الدائرة تتفتح V = ε.'));
box.appendChild(zQuiz([{q:'فرق الجهد بين قطبي البطارية يساوي القوة الدافعة لما الدائرة تكون مفتوحة.',a:true,why:'التيار صفر فالجهد الضايع Ir = صفر، فيكون V = ε.'},{q:'زيادة التيار في الدائرة بتزوّد فرق الجهد بين قطبي البطارية.',a:false,why:'V = ε − Ir، فزيادة I بتقلّل V.'}]));draw();return {el:box}}

function zExpKir(){var st={e1:12,e2:6,r1:4,r2:2,r3:6},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'}),ctl=h('div',{class:'zlct'});
function draw(){var e1=st.e1,e2=st.e2,R1=st.r1,R2=st.r2,R3=st.r3,det=(R1+R3)*(R2+R3)-R3*R3,I1=(e1*(R2+R3)-R3*e2)/det,I2=((R1+R3)*e2-R3*e1)/det,I3=I1+I2,g=zS('svg',{viewBox:'0 0 320 200',width:'100%','aria-hidden':'true'});
 function wire(d){g.appendChild(zS('path',{d:d,fill:'none',stroke:'var(--hair)','stroke-width':'3'}))}
 function bat(x,y,l){g.appendChild(zS('line',{x1:x-12,y1:y,x2:x+12,y2:y,stroke:'currentColor','stroke-width':'3'}));g.appendChild(zS('line',{x1:x-6,y1:y+8,x2:x+6,y2:y+8,stroke:'currentColor','stroke-width':'3'}));g.appendChild(zT(x+30,y+6,zLtr(l),{'font-size':'10'}));g.appendChild(zT(x-18,y+2,'+',{'font-size':'10'}))}
 function res(x,y,l){g.appendChild(zS('rect',{x:x-9,y:y-17,width:18,height:34,rx:3,fill:'var(--card)',stroke:'var(--teal)','stroke-width':'2'}));g.appendChild(zT(x+30,y+4,zLtr(l),{'font-size':'10'}))}
 wire('M70,35 H250');wire('M70,170 H250');wire('M70,35 V170');wire('M160,35 V170');wire('M250,35 V170');
 g.appendChild(zS('rect',{x:55,y:56,width:30,height:30,fill:'var(--card)'}));bat(70,62,'ε1 = '+zN(e1,0));res(70,125,'R1 = '+zN(R1,0));
 res(160,105,'R3 = '+zN(R3,0));
 g.appendChild(zS('rect',{x:235,y:56,width:30,height:30,fill:'var(--card)'}));bat(250,62,'ε2 = '+zN(e2,0));res(250,125,'R2 = '+zN(R2,0));
 zArrow(g,70,100,I1>0,'#d4a93c');zArrow(g,160,60,I3<0,'#d4a93c');zArrow(g,250,100,I2>0,'#d4a93c');
 g.appendChild(zT(160,24,'العقدة العلوية',{'font-size':'10',opacity:'.7'}));
 svgw.textContent='';svgw.appendChild(g);
 function dr(i){return Math.abs(i)<1e-9?'مفيش تيار':(i>0?'لأعلى (نحو العقدة)':'لأسفل (عكس المتوقع)')}
 msg.textContent='السهم الذهبي بيبين الاتجاه الفعلي للتيار في كل فرع. التيار السالب معناه إن اتجاهه عكس الاتجاه المفروض.';
 var k1=e1-I1*R1-I3*R3,k2=e2-I2*R2-I3*R3;
 rd.textContent='';rd.appendChild(zRead([['I₁',zLtr(zN(I1,3)+' A')+' '+dr(I1)],['I₂',zLtr(zN(I2,3)+' A')+' '+dr(I2)],['I₃ = I₁ + I₂',zLtr(zN(I3,3)+' A')+' '+(Math.abs(I3)<1e-9?'مفيش تيار':(I3>0?'لأسفل':'لأعلى'))],['قانون التيارات  ΣI عند العقدة',zLtr(zN(I1+I2-I3,3)+' A')],['قانون الجهود (العروة اليسرى)  Σ(ε − IR)',zLtr(zN(Math.abs(k1)<5e-9?0:k1,3)+' V')],['قانون الجهود (العروة اليمنى)  Σ(ε − IR)',zLtr(zN(Math.abs(k2)<5e-9?0:k2,3)+' V')]]))}
ctl.appendChild(zRange('ε1',1,20,1,12,'V',0,function(v){st.e1=v;draw()}).el);ctl.appendChild(zRange('ε2',1,20,1,6,'V',0,function(v){st.e2=v;draw()}).el);
ctl.appendChild(zRange('R1',1,20,1,4,'Ω',0,function(v){st.r1=v;draw()}).el);ctl.appendChild(zRange('R2',1,20,1,2,'Ω',0,function(v){st.r2=v;draw()}).el);ctl.appendChild(zRange('R3',1,20,1,6,'Ω',0,function(v){st.r3=v;draw()}).el);
box.appendChild(svgw);box.appendChild(msg);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('قانون كيرشوف الأول: مجموع التيارات الداخلة إلى نقطة = مجموع التيارات الخارجة منها. القانون الثاني: المجموع الجبري للقوى الدافعة = المجموع الجبري لفروق الجهد (IR) في أي مسار مغلق. الرسم هنا بيحل المعادلتين ويثبت إن المجموعين صفر.'));
box.appendChild(zQuiz([{q:'مجموع التيارات الداخلة إلى عقدة يساوي مجموع التيارات الخارجة منها.',a:true,why:'ده قانون كيرشوف الأول، وهو تطبيق لحفظ الشحنة.'},{q:'لو طلع تيار بإشارة سالبة يبقى الحل غلط.',a:false,why:'الإشارة السالبة معناها إن اتجاه التيار الفعلي عكس الاتجاه اللي افترضناه.'}]));draw();return {el:box}}

function zExpForce(){var st={B:0.5,I:4,L:0.5,t:90,rev:false},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'}),ctl=h('div',{class:'zlct'});
function draw(){var th=st.t*Math.PI/180,F=st.B*st.I*st.L*Math.sin(th),g=zS('svg',{viewBox:'0 0 320 190',width:'100%','aria-hidden':'true'}),dx=Math.cos(th)*55,dy=Math.sin(th)*55,x1=140-dx,y1=100+dy,x2=140+dx,y2=100-dy;
 [30,65,135,170].forEach(function(y){g.appendChild(zS('line',{x1:20,y1:y,x2:250,y2:y,stroke:'#2a7f9a','stroke-width':'1.2','stroke-dasharray':'5 4'}));g.appendChild(zS('polygon',{points:'250,'+y+' 243,'+(y-4)+' 243,'+(y+4),fill:'#2a7f9a'}))});
 g.appendChild(zT(268,100,zLtr('B →'),{'font-size':'13','font-weight':'bold',fill:'#2a7f9a'}));
 g.appendChild(zS('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:'#b3263e','stroke-width':'5','stroke-linecap':'round'}));
 var tx=st.rev?x1:x2,ty=st.rev?y1:y2,sx=st.rev?x2:x1,sy=st.rev?y2:y1,ux=tx-sx,uy=ty-sy,ul=Math.sqrt(ux*ux+uy*uy)||1;ux/=ul;uy/=ul;
 g.appendChild(zS('polygon',{points:tx+','+ty+' '+(tx-ux*15-uy*7)+','+(ty-uy*15+ux*7)+' '+(tx-ux*15+uy*7)+','+(ty-uy*15-ux*7),fill:'#b3263e'}));
 g.appendChild(zT(tx+(st.rev?-10:10),ty-8,'I',{'font-size':'13','font-weight':'bold',fill:'#b3263e'}));
 if(F>1e-6){var out=st.rev,cx=270,cy=150;g.appendChild(zS('circle',{cx:cx,cy:cy,r:14,fill:'var(--card)',stroke:'#2a9a6f','stroke-width':'2.5'}));if(out)g.appendChild(zS('circle',{cx:cx,cy:cy,r:4,fill:'#2a9a6f'}));else{g.appendChild(zS('line',{x1:cx-7,y1:cy-7,x2:cx+7,y2:cy+7,stroke:'#2a9a6f','stroke-width':'2.5'}));g.appendChild(zS('line',{x1:cx+7,y1:cy-7,x2:cx-7,y2:cy+7,stroke:'#2a9a6f','stroke-width':'2.5'}))}g.appendChild(zT(270,182,'القوة F',{'font-size':'10',fill:'#2a9a6f','font-weight':'bold'}))}
 svgw.textContent='';svgw.appendChild(g);
 msg.textContent=F<=1e-6?'السلك موازي للمجال (θ = صفر أو ١٨٠°) فمفيش قوة على السلك.':'الاتجاه '+(st.rev?'خارج من الصفحة نحوك (نقطة)':'داخل في الصفحة (علامة ×)')+' بقاعدة اليد اليسرى: الإبهام للقوة والسبابة للمجال والوسطى للتيار.';
 rd.textContent='';rd.appendChild(zRead([['القوة  F = B I L sin θ',zLtr(zN(F,3)+' N')],['sin θ',zN(Math.sin(th),3)],['الزاوية θ',zLtr(zN(st.t,0)+'°')],['القوة لو كان السلك عمودي على المجال',zLtr(zN(st.B*st.I*st.L,3)+' N')]]))}
ctl.appendChild(zSeg([['f','اتجاه التيار الأصلي'],['r','اتجاه معكوس']],'f',function(v){st.rev=v==='r';draw()}));
ctl.appendChild(zRange('كثافة الفيض B',0.1,1,0.1,0.5,'T',1,function(v){st.B=v;draw()}).el);ctl.appendChild(zRange('شدة التيار I',1,10,1,4,'A',0,function(v){st.I=v;draw()}).el);ctl.appendChild(zRange('طول السلك L',0.1,1,0.1,0.5,'m',1,function(v){st.L=v;draw()}).el);ctl.appendChild(zRange('الزاوية θ بين السلك والمجال',0,180,5,90,'°',0,function(v){st.t=v;draw()}).el);
box.appendChild(svgw);box.appendChild(msg);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('القوة المغناطيسية على سلك يمر فيه تيار داخل مجال: F = B I L sin θ. بتبقى أكبر ما يمكن لما السلك عمودي على المجال (θ = ٩٠°)، وبتتلاشى لما يوازيه. واتجاهها يتحدد بقاعدة اليد اليسرى لفلمنج.'));
box.appendChild(zQuiz([{q:'القوة على السلك تكون أكبر ما يمكن لما يكون السلك عمودي على المجال.',a:true,why:'لأن sin 90° = 1 وهي أكبر قيمة.'},{q:'لما يكون السلك موازي لخطوط المجال بتبقى القوة أكبر ما يمكن.',a:false,why:'sin 0° = صفر، فالقوة صفر.'},{q:'عكس اتجاه التيار بيعكس اتجاه القوة.',a:true,why:'اتجاه القوة بيتحدد بحاصل الضرب الاتجاهي لـ L و B، وعكس L بيعكس F.'}]));draw();return {el:box}}

function zExpRLC(){var st={R:30,L:100,C:10,f:100,V:100},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'}),ctl=h('div',{class:'zlct'});
function Iat(f){var XL=2*Math.PI*f*st.L/1000,XC=1/(2*Math.PI*f*st.C*1e-6),Z=Math.sqrt(st.R*st.R+Math.pow(XL-XC,2));return st.V/Z}
function draw(){var f=st.f,XL=2*Math.PI*f*st.L/1000,XC=1/(2*Math.PI*f*st.C*1e-6),X=XL-XC,Z=Math.sqrt(st.R*st.R+X*X),I=st.V/Z,phi=Math.atan2(X,st.R)*180/Math.PI,pf=st.R/Z,P=st.V*I*pf,f0=1/(2*Math.PI*Math.sqrt(st.L/1000*st.C*1e-6)),g=zS('svg',{viewBox:'0 0 320 190',width:'100%','aria-hidden':'true'}),x0=36,x1=304,y0=160,y1=22,Im=st.V/st.R,fx=function(q){return x0+(q-20)/580*(x1-x0)},fy=function(i){return y0-i/Im*(y0-y1)};
 g.appendChild(zS('line',{x1:x0,y1:y0,x2:x1,y2:y0,stroke:'currentColor','stroke-width':'1.2'}));g.appendChild(zS('line',{x1:x0,y1:y0,x2:x0,y2:y1-6,stroke:'currentColor','stroke-width':'1.2'}));
 var d='';for(var q=20;q<=600;q+=5)d+=(q===20?'M':'L')+fx(q).toFixed(1)+','+fy(Iat(q)).toFixed(1);
 g.appendChild(zS('path',{d:d,fill:'none',stroke:'#2a7f9a','stroke-width':'2.2'}));
 if(f0>=20&&f0<=600){g.appendChild(zS('line',{x1:fx(f0),y1:y0,x2:fx(f0),y2:y1,stroke:'#b3263e','stroke-width':'1.2','stroke-dasharray':'4 3'}));g.appendChild(zT(fx(f0),y0+14,zLtr('f₀ = '+zN(f0,0)),{'font-size':'10',fill:'#b3263e'}))}
 g.appendChild(zS('circle',{cx:fx(f),cy:fy(I),r:6,fill:'#d4a93c',stroke:'#333','stroke-width':'1.2'}));
 g.appendChild(zT(170,184,'التردد (Hz) من ٢٠ إلى ٦٠٠',{'font-size':'10',opacity:'.75'}));g.appendChild(zT(22,16,'I',{'font-size':'12','font-weight':'bold'}));
 svgw.textContent='';svgw.appendChild(g);
 var res=Math.abs(f-f0)/f0<0.02;
 msg.textContent=res?'رنين: '+zLtr('XL = XC')+' فالمعاوقة '+zLtr('Z = R')+' والتيار أكبر ما يمكن، والجهد والتيار في نفس الطور.':(X>0?zLtr('XL')+' أكبر من '+zLtr('XC')+': الدائرة حثية، والجهد بيسبق التيار.':zLtr('XC')+' أكبر من '+zLtr('XL')+': الدائرة سعوية، والتيار بيسبق الجهد.');
 rd.textContent='';rd.appendChild(zRead([['المفاعلة الحثية  XL = 2πfL',zLtr(zN(XL,1)+' Ω')],['المفاعلة السعوية  XC = 1 ÷ 2πfC',zLtr(zN(XC,1)+' Ω')],['المعاوقة  Z',zLtr(zN(Z,1)+' Ω')],['شدة التيار  I = V ÷ Z',zLtr(zN(I,3)+' A')],['زاوية فرق الطور  φ',zLtr(zN(phi,1)+'°')],['معامل القدرة  cos φ = R ÷ Z',zN(pf,3)],['القدرة المستنفدة  P = V I cos φ',zLtr(zN(P,1)+' W')],['تردد الرنين  f₀',zLtr(zN(f0,1)+' Hz')]]))}
ctl.appendChild(zRange('التردد f',20,600,1,100,'Hz',0,function(v){st.f=v;draw()}).el);ctl.appendChild(zRange('المقاومة R',5,100,5,30,'Ω',0,function(v){st.R=v;draw()}).el);ctl.appendChild(zRange('المحاثة L',10,200,5,100,'mH',0,function(v){st.L=v;draw()}).el);ctl.appendChild(zRange('السعة C',1,50,1,10,'µF',0,function(v){st.C=v;draw()}).el);ctl.appendChild(zRange('جهد المصدر V',10,230,10,100,'V',0,function(v){st.V=v;draw()}).el);
box.appendChild(svgw);box.appendChild(msg);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('في دائرة RLC على التوالي Z = √(R² + (XL − XC)²). عند الرنين XL = XC فتبقى Z = R (أقل قيمة) والتيار أكبر ما يمكن، وتردد الرنين f₀ = 1 ÷ (2π√(LC)).'));
box.appendChild(zQuiz([{q:'عند الرنين تكون المعاوقة أقل ما يمكن وتساوي المقاومة R.',a:true,why:'لأن XL = XC فبيلغوا بعض وتفضل R.'},{q:'لما التردد يعلى فوق تردد الرنين بتبقى الدائرة سعوية.',a:false,why:'فوق الرنين XL بتبقى أكبر من XC، فالدائرة حثية.'},{q:'زيادة المقاومة R بتقلل التيار عند الرنين.',a:true,why:'عند الرنين I = V ÷ R، فزيادة R بتقلل I.'}]));draw();return {el:box}}

function zExpDbr(){var h6=6.625e-34,me=9.1e-31,qe=1.6e-19,st={m:'e',V:150,v:10},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'}),ctl=h('div',{class:'zlct'}),sl1,sl2;
function draw(){var lam,v,mass,e=st.m==='e';if(e){mass=me;v=Math.sqrt(2*qe*st.V/me);lam=h6/(mass*v)}else{mass=0.1;v=st.v;lam=h6/(mass*v)}
 var le=Math.log10(lam),g=zS('svg',{viewBox:'0 0 320 130',width:'100%','aria-hidden':'true'}),X=function(q){return 20+(q+34)/28*280};
 g.appendChild(zS('line',{x1:20,y1:70,x2:300,y2:70,stroke:'currentColor','stroke-width':'1.5'}));
 [[-15,'نواة'],[-10,'ذرة'],[-6.3,'ضوء مرئي']].forEach(function(m){g.appendChild(zS('line',{x1:X(m[0]),y1:62,x2:X(m[0]),y2:78,stroke:'#9a7b45','stroke-width':'2'}));g.appendChild(zT(X(m[0]),96,m[1],{'font-size':'10',fill:'#9a7b45'}))});
 g.appendChild(zS('polygon',{points:X(le)+',66 '+(X(le)-7)+',44 '+(X(le)+7)+',44',fill:'#b3263e'}));g.appendChild(zT(Math.max(60,Math.min(280,X(le))),36,zLtr('λ = '+zN(lam/Math.pow(10,Math.floor(le)),2)+' × 10'+zSup(Math.floor(le)).replace('-','⁻')+' m'),{'font-size':'11','font-weight':'bold',fill:'#b3263e'}));
 g.appendChild(zT(160,122,'المحور لوغاريتمي: كل خطوة = قوة ١٠ مختلفة (من ١٠⁻³⁴ لـ ١٠⁻⁶ متر)',{'font-size':'9',opacity:'.7'}));
 svgw.textContent='';svgw.appendChild(g);
 msg.textContent=e?(lam>1e-11&&lam<1e-9?'الطول الموجي قريب من حجم الذرة والمسافات بين الذرات، فالإلكترونات ممكن تحيد على بلورة وتتصرف كموجة.':(lam<=1e-11?'الطول الموجي أصغر من المسافات بين الذرات.':'الطول الموجي أكبر من المسافات بين الذرات.')):'الطول الموجي أصغر من النواة بمراحل، علشان كده مش بنلاحظ أي سلوك موجي للأجسام الكبيرة.';
 rd.textContent='';rd.appendChild(zRead([['كتلة الجسم',zLtr(e?'9.1 × 10⁻³¹ kg':'0.1 kg')],['السرعة  v',zLtr(zE(v)+' m/s')],['كمية الحركة  p = m v',zLtr(zE(mass*v)+' kg.m/s')],['الطول الموجي  λ = h ÷ (m v)',zLtr(zE(lam)+' m')]]))}
function build(){ctl.textContent='';ctl.appendChild(zSeg([['e','إلكترون متعجّل'],['b','كرة كتلتها ١٠٠ جم']],st.m,function(v){st.m=v;build();draw()}));
 if(st.m==='e')ctl.appendChild(zRange('جهد التعجيل V',50,5000,50,st.V,'V',0,function(v){st.V=v;draw()}).el);else ctl.appendChild(zRange('سرعة الكرة',1,50,1,st.v,'m/s',0,function(v){st.v=v;draw()}).el)}
box.appendChild(svgw);box.appendChild(msg);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('دي برولي: لكل جسم متحرك طول موجي λ = h ÷ (m v)، حيث h = 6.625 × 10⁻³⁴ جول.ث. الإلكترون المتعجّل بجهد من مئات الفولتات طوله الموجي في حدود حجم الذرة فبيحيد، أما الأجسام الكبيرة فطولها الموجي ضئيل جدا فمش بنلاحظه. (الحساب هنا بدون تصحيح النسبية.)'));
box.appendChild(zQuiz([{q:'زيادة جهد التعجيل للإلكترون بتقلل طوله الموجي.',a:true,why:'زيادة الجهد بتزوّد السرعة وكمية الحركة، و λ = h ÷ p فيقل.'},{q:'الكرة الكبيرة ليها طول موجي كبير بنقدر نلاحظه.',a:false,why:'كتلتها كبيرة فطولها الموجي أصغر من النواة بمراحل.'}]));build();draw();return {el:box}}

function zExpDiode(){var st={m:'si',V:1.5},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'}),ctl=h('div',{class:'zlct'}),Rs=100;
function cur(V,Vk){return V>Vk?(V-Vk)/Rs*1000:0}
function draw(){var Vk=st.m==='si'?0.7:0.3,V=st.V,I=cur(V,Vk),fw=V>0,w=V>Vk?8:(V>0?20:(V<0?44:28)),g=zS('svg',{viewBox:'0 0 320 200',width:'100%','aria-hidden':'true'}),x0=170,y0=150,Im=cur(5,0.3),px=function(v){return x0+(v+5)/10*130-65},py=function(i){return y0-i/Im*70};
 g.appendChild(zS('rect',{x:20,y:20,width:60,height:40,fill:'#e4b7b7',stroke:'currentColor','stroke-width':'1.5'}));g.appendChild(zS('rect',{x:80,y:20,width:60,height:40,fill:'#b7c9e4',stroke:'currentColor','stroke-width':'1.5'}));
 g.appendChild(zS('rect',{x:80-w/2+0,y:20,width:w,height:40,fill:'#f4f0c8','fill-opacity':'0.95'}));
 g.appendChild(zT(50,44,zLtr('P'),{'font-size':'16','font-weight':'bold'}));g.appendChild(zT(110,44,zLtr('N'),{'font-size':'16','font-weight':'bold'}));g.appendChild(zT(80,76,'منطقة الاستنزاف',{'font-size':'9',opacity:'.8'}));
 g.appendChild(zS('line',{x1:100,y1:y0,x2:245,y2:y0,stroke:'currentColor','stroke-width':'1.2'}));g.appendChild(zS('line',{x1:px(0),y1:y0+10,x2:px(0),y2:y0-85,stroke:'currentColor','stroke-width':'1.2'}));
 var d='M'+px(-5)+','+y0+' L'+px(Vk)+','+y0+' L'+px(5)+','+py(cur(5,Vk));g.appendChild(zS('path',{d:d,fill:'none',stroke:'#2a7f9a','stroke-width':'2.4'}));
 g.appendChild(zS('circle',{cx:px(V),cy:py(I),r:6,fill:'#d4a93c',stroke:'#333','stroke-width':'1.2'}));
 g.appendChild(zT(172,y0+24,'جهد المصدر Vs',{'font-size':'10',opacity:'.75'}));g.appendChild(zT(px(0)+18,y0-80,'I (mA)',{'font-size':'10',opacity:'.75'}));
 g.appendChild(zT(80,110,zLtr(fw?'انحياز أمامي':'انحياز عكسي'),{'font-size':'13','font-weight':'bold',fill:fw?'#2a9a6f':'#b3263e'}));
 svgw.textContent='';svgw.appendChild(g);
 msg.textContent=V>Vk?'الجهد الأمامي عدّى جهد العتبة ('+zN(Vk,1)+' V): منطقة الاستنزاف ضاقت والديود بيوصّل.':(V>0?'انحياز أمامي لكن الجهد أقل من جهد العتبة، فالتيار تقريبًا صفر.':(V<0?'انحياز عكسي: منطقة الاستنزاف اتسعت والتيار تقريبًا صفر (تيار تسرب ضعيف جدا).':'مفيش جهد مطبّق.'));
 rd.textContent='';rd.appendChild(zRead([['نوع الشبه موصل',st.m==='si'?'سيليكون':'جرمانيوم'],['جهد العتبة',zLtr(zN(Vk,1)+' V')],['جهد المصدر',zLtr(zN(V,1)+' V')],['التيار  I = (Vs − Vk) ÷ R',zLtr(zN(I,1)+' mA')],['المقاومة الموصلة على التوالي',zLtr(zN(Rs,0)+' Ω')]]))}
ctl.appendChild(zSeg([['si','سيليكون (٠٫٧ فولت)'],['ge','جرمانيوم (٠٫٣ فولت)']],'si',function(v){st.m=v;draw()}));ctl.appendChild(zRange('جهد المصدر (سالب = انحياز عكسي)',-5,5,0.1,1.5,'V',1,function(v){st.V=v;draw()}).el);
box.appendChild(svgw);box.appendChild(msg);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('الوصلة الثنائية PN بتوصّل التيار في اتجاه واحد تقريبًا. في الانحياز الأمامي (P للقطب الموجب) وبعد جهد العتبة منطقة الاستنزاف بتضيق والتيار بيمر. في الانحياز العكسي المنطقة بتتسع والتيار يكاد يكون صفر. (الرسم بنموذج مبسّط: جهد عتبة ثابت ومقاومة على التوالي.)'));
box.appendChild(zQuiz([{q:'في الانحياز الأمامي بتضيق منطقة الاستنزاف.',a:true,why:'الجهد الأمامي بيقلل حاجز الجهد فبتضيق المنطقة ويمر التيار.'},{q:'في الانحياز العكسي بيمر تيار كبير في الديود.',a:false,why:'العكسي بيوسّع منطقة الاستنزاف والتيار يكاد يكون صفر.'}]));draw();return {el:box}}

function zExpTr(){var st={ib:20,b:100},box=h('div',{class:'zlx'}),svgw=h('div',{class:'zlsvg'}),rd=h('div'),msg=h('p',{class:'zldir'}),ctl=h('div',{class:'zlct'}),Vcc=9,Rc=1,ICs=(Vcc-0.2)/Rc;
function draw(){var ic0=st.b*st.ib/1000,sat=ic0>=ICs,ic=Math.min(ic0,ICs),ie=st.ib/1000+ic,vce=st.ib===0?Vcc:(sat?0.2:Vcc-ic*Rc),g=zS('svg',{viewBox:'0 0 320 190',width:'100%','aria-hidden':'true'}),x0=40,x1=300,y0=160,y1=24,IBm=100,fx=function(q){return x0+q/IBm*(x1-x0)},fy=function(i){return y0-i/ICs*(y0-y1-10)};
 g.appendChild(zS('line',{x1:x0,y1:y0,x2:x1,y2:y0,stroke:'currentColor','stroke-width':'1.2'}));g.appendChild(zS('line',{x1:x0,y1:y0,x2:x0,y2:y1,stroke:'currentColor','stroke-width':'1.2'}));
 var kn=Math.min(IBm,ICs/st.b*1000);g.appendChild(zS('path',{d:'M'+fx(0)+','+fy(0)+' L'+fx(kn)+','+fy(Math.min(ICs,st.b*kn/1000))+' L'+fx(IBm)+','+fy(Math.min(ICs,st.b*IBm/1000)),fill:'none',stroke:'#2a7f9a','stroke-width':'2.4'}));
 g.appendChild(zS('circle',{cx:fx(st.ib),cy:fy(ic),r:6,fill:'#d4a93c',stroke:'#333','stroke-width':'1.2'}));
 g.appendChild(zT(170,182,'تيار القاعدة IB (µA) من ٠ لـ ١٠٠',{'font-size':'10',opacity:'.75'}));g.appendChild(zT(22,16,'IC (mA)',{'font-size':'10','font-weight':'bold'}));
 svgw.textContent='';svgw.appendChild(g);
 msg.textContent=st.ib===0?'القطع: مفيش تيار قاعدة فمفيش تيار مجمّع، والترانزستور زي مفتاح مفتوح.':(sat?'التشبع: التيار المجمّع وصل لأقصى قيمة تسمح بها البطارية والمقاومة، والترانزستور زي مفتاح مقفول. زيادة IB مش بتزوّد IC.':'منطقة التكبير: '+zLtr('IC = β × IB')+'، فتيار صغير في القاعدة بيتحكم في تيار كبير في المجمّع.');
 rd.textContent='';rd.appendChild(zRead([['حالة الترانزستور',st.ib===0?'قطع':(sat?'تشبع':'تكبير')],['تيار القاعدة  IB',zLtr(zN(st.ib,0)+' µA')],['تيار المجمّع  IC = β IB',zLtr(zN(ic,2)+' mA')],['تيار الباعث  IE = IB + IC',zLtr(zN(ie,2)+' mA')],['جهد المجمّع-الباعث  VCE = Vcc − IC Rc',zLtr(zN(vce,2)+' V')]]));rd.appendChild(h('p',{class:'sub fine',text:'الدائرة: ترانزستور NPN، بطارية Vcc = ٩ فولت ومقاومة حمل Rc = ١ كيلو أوم ثابتين.'}))}
ctl.appendChild(zRange('تيار القاعدة IB',0,100,2,20,'µA',0,function(v){st.ib=v;draw()}).el);ctl.appendChild(zRange('معامل التكبير β',50,200,10,100,'',0,function(v){st.b=v;draw()}).el);
box.appendChild(svgw);box.appendChild(msg);box.appendChild(ctl);box.appendChild(rd);
box.appendChild(zProve('في الترانزستور IE = IB + IC، وفي منطقة التكبير IC = β IB. لو IB = صفر الترانزستور في القطع، ولو IC وصل لأقصى قيمة تسمح بها الدائرة فهو في التشبع. (الرسم بنموذج مبسّط ومقاومة حمل ثابتة.)'));
box.appendChild(zQuiz([{q:'تيار الباعث في الترانزستور يساوي مجموع تيار القاعدة وتيار المجمّع.',a:true,why:'IE = IB + IC.'},{q:'في التشبع بنزوّد IB فيزيد IC بنفس النسبة β.',a:false,why:'في التشبع IC بيوصل لحد أقصى تحدده الدائرة ومبيزيدش بزيادة IB.'}]));draw();return {el:box}}

Object.assign(ZH,{tm:'اختار عنصر وغيّر عدد التأكسد وشوف التوزيع والمفردة واللون.',acid:'اختار شق حمضي وبعدين كاشف وشوف العلامة المميزة.',cat:'جرّب NaOH بالقطرة وبالزيادة على كل أيون، وبعدين اختبار اللهب.',grav:'غيّر الملح وكتلة العينة ونقاءها وشوف كتلة الراسب.',emf:'غيّر r و R وافتح الدائرة وشوف الجهد الضايع.',kir:'غيّر القوى الدافعة والمقاومات وراقب التيارات.',force:'غيّر الزاوية والتيار واتجاهه وشوف القوة.',rlc:'حرّك التردد لحد ما النقطة توصل لقمة منحنى الرنين.',dbr:'غيّر جهد التعجيل وشوف الطول الموجي، وبعدين جرّب الكرة.',diode:'حرّك الجهد من السالب للموجب وراقب منطقة الاستنزاف والتيار.',tr:'زوّد تيار القاعدة وراقب القطع والتكبير والتشبع.'});
Object.assign(ZST,{tm:[['1','اختار العنصر.'],['2','غيّر عدد التأكسد.'],['3','لاحظ 3d والمفردة واللون والمغناطيسية.']],acid:[['1','اختار الشق الحمضي.'],['2','اختار الكاشف.'],['3','لاحظ الغاز أو الراسب واللون.']],cat:[['1','اختار الأيون.'],['2','ضيف قطرات NaOH ثم زيادة.'],['3','جرّب اختبار اللهب.']],grav:[['1','اختار الملح.'],['2','غيّر الكتلة والنقاء.'],['3','احسب نسبة الكبريتات من كتلة الراسب.']],emf:[['1','سيب الدائرة مقفولة وغيّر r.'],['2','افتح الدائرة وشوف V.'],['3','قارن V بـ ε.']],kir:[['1','غيّر ε1 و ε2.'],['2','غيّر المقاومات.'],['3','اتأكد إن المجاميع صفر.']],force:[['1','خلي الزاوية ٩٠°.'],['2','صغّر الزاوية لحد الصفر.'],['3','اعكس اتجاه التيار.']],rlc:[['1','حرّك التردد ناحية f₀.'],['2','زوّد R وراقب القمة.'],['3','غيّر L و C وشوف f₀ بتتحرك.']],dbr:[['1','زوّد جهد التعجيل.'],['2','راقب λ.'],['3','جرّب الكرة.']],diode:[['1','ابدأ بجهد سالب.'],['2','زوّده لحد صفر.'],['3','عدّي جهد العتبة.']],tr:[['1','ابدأ من IB = صفر.'],['2','زوّد IB.'],['3','لاحظ التشبع.']]});

var ZLX={phys:{t:'معمل الفيزياء',e:[['lenz','قانون لنز','اتجاه التيار المستحث',zExpLenz,'M4 12h4l3-7 3 14 3-7h3'],['vi','منحنى الجهد والتيار','V-I للمقاومة واللمبة',zExpVI,'M3 20h18M5 20V8M5 8c4-6 10 6 14-2'],['trans','المحول الكهربي','رافع وخافض للجهد',zExpTrans,'M4 6h4v12H4zM16 6h4v12h-4zM8 12h8'],['bohr','طيف ذرة الهيدروجين','انتقالات بور',zExpBohr,'M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0'],['bulb','لمبات التوالي والتوازي','أضف لمبات وشوف السطوع',zExpBulb,'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10z'],['pe','التأثير الكهروضوئي','الفوتون ودالة الشغل',zExpPhoto,'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l3 3M15 15l3 3'],['cur','مجال السلك والملف','قاعدة اليد اليمنى وشدة المجال',zExpCur,'M12 3v18M7 7c-3 3-3 7 0 10M17 7c3 3 3 7 0 10'],['mag','المجال المغناطيسي','خطوط المجال والبوصلة',zExpMag,'M5 4v8a7 7 0 0 0 14 0V4h-4v8a3 3 0 0 1-6 0V4z'],['met','أجهزة القياس','الأميتر والفولتميتر والتوصيل',zExpMet,'M4 18a8 8 0 0 1 16 0M12 18l4-6'],['gv','الجلفانومتر وتحويله','مجزّئ التيار ومضاعف الجهد',zExpGalv,'M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0M12 12l3-4'],['ohm','دوائر التيار الكهربي','توالي وتوازي وقانون أوم',zExpOhm,'M3 12h4l2-5 3 10 2-5h7'],['ind','الحث الكهرومغناطيسي','حرّك مغناطيس جوه ملف',zExpInd,'M4 8h4v8H4zM10 12h10M16 8l4 4-4 4'],['young','تداخل الضوء (يونج)','الشقين وعرض الهدبة',zExpYoung,'M3 6h18M3 18h18M8 6c0 8 8 4 8 12']]},chem:{t:'معمل الكيمياء',e:[['com','الأيون المشترك','يقلل تأين الحمض الضعيف',zExpCom,'M5 12h14M12 5v14'],['kb','القاعدة الضعيفة وثابت Kb','pH محلول النشادر',zExpKb,'M4 18h16M7 18V9M12 18V5M17 18v-6'],['kw','تأين الماء وثابت Kw','pH وpOH وحاصل الأيونات',zExpKw,'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z'],['far','التحليل الكهربي وفاراداي','كتلة الراسب على الكاثود',zExpFar,'M7 4v16M17 4v16M4 20h16'],['rate','سرعة التفاعل','التركيز والحرارة والعامل الحفاز',zExpRate,'M3 20h18M4 6c4 10 8 12 16 12'],['ost','قانون استفالد وتأين الحمض','الحمض الضعيف ودرجة التأين',zExpOst,'M12 3v18M5 8l7-5 7 5M5 16l7 5 7-5'],['ph','الرقم الهيدروجيني pH','حمض وقاعدة قوي وضعيف',zExpPH,'M12 2c3 5 6 8 6 12a6 6 0 0 1-12 0c0-4 3-7 6-12z'],['buf','المحلول المنظم','قاوم تغيّر pH',zExpBuf,'M5 4h14M7 4v14a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3V4M7 12h10'],['ksp','حاصل الإذابة Ksp','ترسيب AgCl والأيون المشترك',zExpKsp,'M4 20h16M7 20l2-6 3 3 2-8 3 11'],['hyd','التحلل المائي للأملاح','أملاح حمضية وقاعدية',zExpHyd,'M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-12zM9 14h6'],['tit','المعايرة (حمض وقاعدة)','منحنى pH ونقطة التكافؤ',zExpTit,'M12 2v8M9 22h6M10 10h4l-1 12h-2z'],['gal','الخلية الجلفانية','الأنود والكاثود وجهد الخلية',zExpGal,'M4 8h6v12H4zM14 8h6v12h-6zM10 4h4v4'],['eq','الاتزان الكيميائي','قاعدة لوشاتلييه',zExpEq,'M4 9h16M4 15h16M8 6l-4 3 4 3M16 12l4 3-4 3']]}};
ZLX.chem.e.push(['tm','أيونات العناصر الانتقالية','التوزيع 3d واللون والمغناطيسية',zExpTM,'M12 3l8 5v8l-8 5-8-5V8z|M12 3v18'],['acid','الكشف عن الشقوق الحمضية','غاز أو راسب مع كل كاشف',zExpAcid,'M7 4h10M9 4v8l-4 8h14l-4-8V4'],['cat','الكشف عن الشقوق القاعدية','NaOH بالقطرة واختبار اللهب',zExpCat,'M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z'],['grav','التحليل الوزني للكبريتات','كتلة راسب BaSO₄ ونسبة الكبريتات',zExpGrav,'M4 20h16M6 20l2-8h8l2 8M10 12V8h4v4']);
ZLX.phys.e.push(['emf','القوة الدافعة والمقاومة الداخلية','الجهد الضايع Ir',zExpEmf,'M3 12h4M17 12h4M7 8v8M12 5v14M16 9v6'],['kir','قانونا كيرشوف','التيارات والجهود في دائرة بعروتين',zExpKir,'M4 6h16v12H4zM12 6v12'],['force','القوة على سلك في مجال','F = B I L sin θ',zExpForce,'M4 12h16M14 6l6 6-6 6'],['rlc','دائرة RLC والرنين','المعاوقة وتردد الرنين',zExpRLC,'M3 12h3l2-5 3 10 3-10 2 5h5'],['dbr','الطول الموجي لدي برولي','الإلكترون والكرة',zExpDbr,'M3 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0'],['diode','الوصلة الثنائية PN','الانحياز الأمامي والعكسي',zExpDiode,'M3 12h6M15 12h6M9 6v12l6-6zM15 6v12'],['tr','الترانزستور','القطع والتكبير والتشبع',zExpTr,'M12 3v18M5 12h7M12 8l6-4M12 16l6 4']);
ZLX.chem.g=[['الباب الأول: العناصر الانتقالية',['tm']],['الباب الثاني: التحليل الكيميائي',['acid','cat','grav','tit']],['الباب الثالث: الاتزان الكيميائي',['rate','eq','ost','kw','ph','com','kb','buf','hyd','ksp']],['الباب الرابع: الكيمياء الكهربية',['far','gal']]];
ZLX.phys.g=[['الباب الأول: التيار الكهربي وقانون أوم وكيرشوف',['ohm','vi','bulb','emf','kir']],['الباب الثاني: التأثير المغناطيسي للتيار وأجهزة القياس',['mag','cur','force','met','gv']],['الباب الثالث: الحث الكهرومغناطيسي',['ind','lenz','trans']],['الباب الرابع: دوائر التيار المتردد',['rlc']],['الباب الخامس: ازدواجية الموجة والجسيم',['pe','dbr']],['الباب السادس: الأطياف الذرية',['bohr']],['الباب الثامن: الإلكترونيات الحديثة',['diode','tr']],['تجربة إضافية (خارج الأبواب الثمانية)',['young']]];
function zIc(d,s){return zS('svg',{viewBox:'0 0 24 24',width:s||26,height:s||26,fill:'none',stroke:'currentColor','stroke-width':'1.7','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'},d.split('|').map(function(p){return zS('path',{d:p})}))}
function zlClose(fromPop){if(ZL.stop){try{ZL.stop()}catch(e){}ZL.stop=null}var o=document.getElementById('zlab');if(o){o.removeAttribute('id');o.classList.add('out');setTimeout(function(){o.remove()},200)}if(!fromPop&&history.state&&history.state.zl){try{history.back()}catch(e){}}}
window.addEventListener('popstate',function(){if(document.getElementById('zlab'))zlClose(true)});
function zlOpen(sub){var old=document.getElementById('zlab');if(old)old.remove();var info=ZLX[sub],body=h('div',{class:'zlbody'}),title=h('h2',{text:info.t}),back=h('button',{type:'button',class:'zlback','aria-label':'رجوع'},ico('chv',22)),mode='list';
 var box=h('div',{class:'chat zlab',id:'zlab',role:'dialog','aria-modal':'true'},h('div',{class:'zltop'},back,title),body);
 function list(){if(ZL.stop){try{ZL.stop()}catch(e){}ZL.stop=null}mode='list';title.textContent=info.t;body.textContent='';body.scrollTop=0;body.appendChild(h('p',{class:'sub',text:'جرّب بنفسك. غيّر القيم وشوف النتيجة فورًا، وبعدها جاوب على أسئلة سريعة.'}));function card(x,i){body.appendChild(h('button',{type:'button',class:'zlcard',onclick:function(){exp(i)}},h('span',{class:'zlci'},zIc(x[4],26)),h('span',{class:'zlct2'},h('strong',{text:x[1]}),h('em',{text:x[2]})),h('span',{class:'zlch'},ico('chv',18))))}
  if(info.g){var used={};info.g.forEach(function(gr){var ids=gr[1].filter(function(id){return info.e.some(function(x){return x[0]===id})});if(!ids.length)return;body.appendChild(h('h3',{class:'zlgh',text:gr[0]}));ids.forEach(function(id){used[id]=1;info.e.forEach(function(x,i){if(x[0]===id)card(x,i)})})});var rest=info.e.filter(function(x){return !used[x[0]]});if(rest.length){body.appendChild(h('h3',{class:'zlgh',text:'تجارب إضافية'}));info.e.forEach(function(x,i){if(!used[x[0]])card(x,i)})}}else info.e.forEach(function(x,i){card(x,i)})}
 function exp(i){var x=info.e[i];mode='exp';title.textContent=x[1];body.textContent='';body.scrollTop=0;var r=x[3]();ZL.stop=r.stop||null;var ht=h('p',{class:'zlhint',text:'جرّب كده: '+(ZH[x[0]]||'')}),moved=false;function mv(){if(moved)return;moved=true;ht.textContent='حلو! لاحظ الأرقام والرسم بيتغيروا معاك. كمّل وجرّب قيم تانية، وبعدها حل الأسئلة اللي تحت.'}r.el.addEventListener('input',mv);r.el.addEventListener('click',mv);r.el.addEventListener('pointerdown',mv);body.appendChild(ht);var stp=ZST[x[0]];if(stp){var dt=h('details',{class:'zlsteps'},h('summary',{text:'خطوات التجربة'}));stp.forEach(function(q){dt.appendChild(h('p',{text:AR(q[0])+'. '+q[1]}))});body.appendChild(dt)}body.appendChild(r.el)}
 back.addEventListener('click',function(){if(mode==='exp')list();else zlClose()});
 document.body.appendChild(box);try{history.pushState({zl:1},'')}catch(e){}list()}
