/* 하루의 3차원 실험실 — 단계마다 하루가 시범을 보이고 시아·모아가 따라 하는 3차원 좌표 실습
   U(common.js)·CM(curvemath.js)이 먼저 있어야 함. 좌표는 지구 반지름을 1로 둔 값(km는 × 6,371) */
var HL=(function(){
'use strict';
var C=CM,S=C.SPOT,$=U.$,cssv=U.cssv;
var V=function(k){return C.v(S[k].lat,S[k].lon);};
function f3(x){return (x<0?'−':'')+Math.abs(x).toFixed(3);}
function f3p(x){return x<0?'('+f3(x)+')':f3(x);}
function fv(p){return '('+p.map(f3).join(', ')+')';}
function km(x){return Math.round(x).toLocaleString('ko-KR')+' km';}
var WHO={asst:['조수 하루','시범'],sia:['인턴 시아','따라 하기'],moa:['인턴 모아','따라 하기'],doc:['박사','정리']};

/* ── 3차원 무대: z가 위, 끌어서 돌린다 ── */
function Scene(cv,o){var S0=this;S0.cv=cv;S0.yaw=o.yaw==null?-0.9:o.yaw;S0.pitch=o.pitch==null?0.38:o.pitch;S0.scale=o.scale||0.34;S0.cz=o.cz||0;S0.items=[];S0.dirty=true;
  var drag=null;cv.style.cursor='grab';
  cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,a:S0.yaw,b:S0.pitch};cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing';});
  cv.addEventListener('pointermove',function(e){if(!drag)return;S0.yaw=drag.a+(e.clientX-drag.x)*0.01;S0.pitch=U.clamp(drag.b+(e.clientY-drag.y)*0.01,-1.4,1.4);S0.dirty=true;});
  function up(){drag=null;cv.style.cursor='grab';}cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  U.reg(cv,function(dt){if(S0.dirty||dt===0){S0.draw();S0.dirty=false;}});}
Scene.prototype.set=function(items){this.items=items;this.dirty=true;};
Scene.prototype.draw=function(){var T=this,R=U.setup(T.cv),g=R.g,w=R.w,h=R.h,cx=w/2,cy=h/2,s=Math.min(w,h)*T.scale,cyw=Math.cos(T.yaw),syw=Math.sin(T.yaw),cp=Math.cos(T.pitch),sp=Math.sin(T.pitch);
  function P(p){var x1=p[0]*cyw-p[1]*syw,y1=p[0]*syw+p[1]*cyw,z=p[2]-T.cz,y2=y1*cp-z*sp,z2=y1*sp+z*cp;return {x:cx+s*x1,y:cy-s*z2,d:-y2};}
  T.P=P;g.fillStyle='#fbfcfe';g.fillRect(0,0,w,h);
  T.items.forEach(function(it){DRAW[it.t](g,P,it,s,cx,cy);});};
function seg(g,P,a,b,c,w,dash,alpha){var p=P(a),q=P(b);g.save();g.strokeStyle=c;g.lineWidth=w||1.5;g.setLineDash(dash||[]);g.globalAlpha=alpha==null?1:alpha;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke();g.restore();}
function polyl(g,P,pts,c,w,dash,fade){g.save();g.strokeStyle=c;g.lineWidth=w||2;g.setLineDash(dash||[]);for(var i=1;i<pts.length;i++){var p=P(pts[i-1]),q=P(pts[i]);g.globalAlpha=fade&&(p.d<0&&q.d<0)?0.25:1;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke();}g.restore();}
var DRAW={
 axes:function(g,P,it){var L=it.len||1.35;[[[L,0,0],'#c93030','x'],[[0,L,0],'#1f8a4c','y'],[[0,0,L],'#2b5fd0','z']].forEach(function(a){seg(g,P,[0,0,0],a[0],a[1],1.6);var q=P(a[0]);U.label(g,q.x+4,q.y-4,a[2],a[1]);});
   var o=P([0,0,0]);g.fillStyle='#16212b';g.beginPath();g.arc(o.x,o.y,2.5,0,7);g.fill();U.label(g,o.x+5,o.y+11,it.olab||'원점(지구 중심)','#5b6b7a');},
 sphere:function(g,P,it){var k,i,pts;for(k=-60;k<=60;k+=30){pts=[];for(i=0;i<=72;i++)pts.push(C.v(k,-180+i*5));polyl(g,P,pts,k===0?'rgba(19,100,154,.45)':'rgba(19,100,154,.18)',k===0?1.2:.8,null,true);}
   for(k=-180;k<180;k+=30){pts=[];for(i=0;i<=36;i++)pts.push(C.v(-90+i*5,k));polyl(g,P,pts,k===0?'rgba(19,100,154,.4)':'rgba(19,100,154,.16)',.8,null,true);}},
 hyper:function(g,P,it){var dm=it.dmax||2.2,k,i,pts;for(k=0.5;k<=dm+1e-9;k+=0.5){pts=[];for(i=0;i<=72;i++){var a=i*5*C.D2R;pts.push([Math.sinh(k)*Math.cos(a),Math.sinh(k)*Math.sin(a),Math.cosh(k)]);}polyl(g,P,pts,'rgba(196,42,110,.25)',.9);}
   for(k=0;k<360;k+=30){pts=[];for(i=0;i<=20;i++){var d=dm*i/20,b=k*C.D2R;pts.push([Math.sinh(d)*Math.cos(b),Math.sinh(d)*Math.sin(b),Math.cosh(d)]);}polyl(g,P,pts,'rgba(196,42,110,.18)',.8);}},
 disk0:function(g,P,it){var pts=[];for(var i=0;i<=72;i++){var a=i*5*C.D2R;pts.push([Math.cos(a),Math.sin(a),0]);}polyl(g,P,pts,'rgba(90,90,110,.6)',1.4,[4,3]);var q=P([0.75,-0.75,0]);U.label(g,q.x,q.y+12,'z = 0 원판','#5a5a6e');},
 plane:function(g,P,it){var n=C.unit(it.n),a=C.unit(Math.abs(n[2])<0.9?C.cross(n,[0,0,1]):C.cross(n,[1,0,0])),b=C.cross(n,a),r=it.r||1.25,pts=[];for(var i=0;i<=48;i++){var t=i/48*2*Math.PI;pts.push(C.add(C.mul(a,r*Math.cos(t)),C.mul(b,r*Math.sin(t))));}
   g.save();g.beginPath();pts.forEach(function(p,i){var q=P(p);i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y);});g.closePath();g.fillStyle=it.c||'rgba(19,100,154,.10)';g.fill();g.strokeStyle='rgba(19,100,154,.35)';g.stroke();g.restore();},
 tplane:function(g,P,it){var p=it.p,e=C.unit(C.cross([0,0,1],p)),n=C.cross(p,e),r=it.r||0.7,cs=[[1,1],[1,-1],[-1,-1],[-1,1]].map(function(k){return C.add(p,C.add(C.mul(e,r*k[0]),C.mul(n,r*k[1])));});
   g.save();g.beginPath();cs.forEach(function(c,i){var q=P(c);i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y);});g.closePath();g.fillStyle='rgba(122,63,214,.10)';g.fill();g.strokeStyle='rgba(122,63,214,.45)';g.stroke();var q=P(cs[0]);U.label(g,q.x+4,q.y,'접평면',cssv('--c-doc'));g.restore();},
 poly:function(g,P,it){polyl(g,P,it.pts,it.c,it.w,it.dash,it.fade);},
 seg:function(g,P,it){seg(g,P,it.a,it.b,it.c,it.w,it.dash,it.alpha);},
 pt:function(g,P,it){var q=P(it.p);g.save();g.fillStyle=it.c;g.strokeStyle='#fff';g.lineWidth=1.5;g.globalAlpha=it.back===false||q.d>=-0.05?1:0.45;g.beginPath();g.arc(q.x,q.y,it.r||5,0,7);g.fill();g.stroke();if(it.lab)U.label(g,q.x+(it.dx||8),q.y+(it.dy||-6),it.lab,it.c,it.al);g.restore();},
 arrow:function(g,P,it){var a=P(it.from||[0,0,0]),b=P(C.add(it.from||[0,0,0],it.v));U.arrow2(g,a.x,a.y,b.x,b.y,it.c,it.w||2.4);if(it.lab)U.label(g,b.x+6,b.y-6,it.lab,it.c);},
 note:function(g,P,it,s,cx,cy){U.label(g,10,18,it.text,it.c||'#5b6b7a');}
};

/* ── 실험 한 개 ── */
function Lab(el,cfg){var L=this;L.el=el;L.cfg=cfg;L.i=0;L.st=JSON.parse(JSON.stringify(cfg.st||{}));L.solved={};
  el.classList.add('hl');
  el.innerHTML='<div class="hl-head"><span class="hl-kick">하루의 3차원 실험실 · 실험 '+cfg.no+'</span><b>'+cfg.title+'</b><span class="hl-desk">'+(cfg.desk||'실험대 좌표 (x, y, z) · 지구 반지름 = 1')+'</span></div>'+
   (cfg.img?'<img class="hl-img" src="img/'+cfg.img+'.webp" width="1200" height="800" loading="lazy" decoding="async" alt="'+cfg.imgAlt+'">':'')+'<p class="hl-intro">'+cfg.intro+'</p>'+
   '<div class="hl-body"><div><canvas class="hl-cv" aria-label="'+cfg.aria+'"></canvas><p class="hl-cap">끌어서 돌려 보세요. <b style="color:#c93030">x</b> · <b style="color:#1f8a4c">y</b> · <b style="color:#2b5fd0">z</b>축</p></div>'+
   '<div class="hl-side"><div class="hl-ctl"></div><table class="hl-tb" aria-label="지금 단계의 좌표와 계산"></table></div></div>'+
   '<div class="hl-talk"><img class="hl-face" alt="" aria-hidden="true"><div class="hl-bub"><span class="hl-name"></span><div class="hl-say" aria-live="polite"></div><div class="hl-task"></div></div></div>'+
   '<div class="hl-ctrl"><button class="bt" type="button" data-k="prev">◀ 이전</button><div class="hl-dots" role="tablist" aria-label="실험 단계"></div><button class="bt primary" type="button" data-k="next">다음 ▶</button><span class="hl-prog"></span></div>';
  L.sc=new Scene(el.querySelector('.hl-cv'),cfg.view||{});
  el.querySelector('[data-k=prev]').onclick=function(){L.go(L.i-1);};el.querySelector('[data-k=next]').onclick=function(){L.go(L.i+1);};
  el.querySelector('.hl-cv').addEventListener('dblclick',function(){L.go(L.i+1);});
  L.go(0);}
Lab.prototype.go=function(i){var L=this,N=L.cfg.steps.length;L.i=Math.max(0,Math.min(N-1,i));var sp=L.cfg.steps[L.i],el=L.el,w=WHO[sp.who];
  el.querySelector('.hl-face').src=U.spr(sp.m);el.querySelector('.hl-name').innerHTML=w[0]+' <small>· '+(sp.tag||w[1])+'</small>';
  el.querySelector('.hl-talk').style.setProperty('--cc',sp.who==='asst'?'var(--c-asst)':sp.who==='doc'?'var(--c-doc)':'var(--c-'+sp.who+')');
  el.querySelector('.hl-say').innerHTML=sp.say;
  var dots='';for(var k=0;k<N;k++){var t=L.cfg.steps[k];dots+='<button type="button" role="tab" aria-selected="'+(k===L.i)+'" aria-label="'+(k+1)+'단계" class="'+(k===L.i?'on ':'')+(t.task&&L.solved[k]?'ok ':'')+(t.task?'tk':'')+'" data-d="'+k+'"></button>';}
  var dd=el.querySelector('.hl-dots');dd.innerHTML=dots;[].forEach.call(dd.querySelectorAll('button'),function(b){b.onclick=function(){L.go(+b.dataset.d);};});
  var nt=L.cfg.steps.filter(function(t){return t.task;}).length,ns=Object.keys(L.solved).length;
  el.querySelector('.hl-prog').innerHTML=(L.i+1)+' / '+N+' 단계 · 따라 하기 '+ns+' / '+nt+(ns===nt&&nt?' · <b style="color:var(--gfp)">실험 완료 ✓</b>':'');
  el.querySelector('[data-k=prev]').disabled=L.i===0;el.querySelector('[data-k=next]').disabled=L.i===N-1;
  /* 조작 상자 */
  var ctl=el.querySelector('.hl-ctl');ctl.innerHTML='';
  if(sp.ctl){var c=sp.ctl;ctl.innerHTML='<label class="glabel">'+c.label+' <input type="range" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'" value="'+L.st[c.key]+'"> <span class="val"></span></label>';
    var r=ctl.querySelector('input'),vv=ctl.querySelector('.val');var show=function(){vv.textContent=c.fmt?c.fmt(+r.value):r.value;};show();r.oninput=function(){L.st[c.key]=+r.value;show();L.render();};}
  /* 따라 하기 문제 */
  var tk=el.querySelector('.hl-task');tk.innerHTML='';
  if(sp.task){var q=sp.task;tk.innerHTML='<div class="hl-q"><b>따라 해 보기</b> '+q.q+'</div><div class="hl-in"><input type="number" step="any" inputmode="decimal" aria-label="답 입력"'+(L.solved[L.i]?' value="'+q.ans+'"':'')+'><span>'+(q.unit||'')+'</span><button class="bt primary" type="button" data-k="chk">확인</button><button class="bt" type="button" data-k="show">정답 보기</button></div><div class="hl-fb" aria-live="polite">'+(L.solved[L.i]?'<span class="good">✓ '+q.ok+'</span>':'')+'</div>';
    var inp=tk.querySelector('input'),fb=tk.querySelector('.hl-fb');
    var chk=function(){var v=parseFloat(String(inp.value).replace(',','.'));if(isNaN(v)){fb.innerHTML='숫자를 넣어 주세요.';return;}
      if(Math.abs(v-q.ans)<=q.tol){L.solved[L.i]=1;fb.innerHTML='<span class="good">✓ '+q.ok+'</span>';L.go(L.i);}else fb.innerHTML='<span class="bad">아직이에요.</span> '+q.hint;};
    tk.querySelector('[data-k=chk]').onclick=chk;inp.onkeydown=function(e){if(e.key==='Enter')chk();};
    tk.querySelector('[data-k=show]').onclick=function(){inp.value=q.ans;fb.innerHTML='정답은 <b>'+q.ans+(q.unit||'')+'</b>. '+q.ok+' <small>(직접 맞혀야 따라 하기 완료로 셉니다)</small>';};}
  L.render();};
Lab.prototype.render=function(){var sp=this.cfg.steps[this.i],st=this.st;this.sc.set(sp.items(st));var rows=sp.rows?sp.rows(st):[];
  this.el.querySelector('.hl-tb').innerHTML='<tbody>'+rows.map(function(r){return '<tr><th>'+r[0]+'</th><td>'+r[1]+'</td></tr>';}).join('')+'</tbody>';};

/* ── 일곱 실험 ── */
var A=V('hq'),SI=V('sia'),HA=V('haru'),MO=V('moa'),ISL=[HA,SI,MO];
var col=function(k){return cssv(k);};
function base(extra){return [{t:'sphere'},{t:'axes'}].concat(extra);}
function gcPts(a,b,n){return C.gc(a,b,n||80);}
var NSI=C.cross(A,SI);
function prod(a,b){return [a[0]*b[0],a[1]*b[1],a[2]*b[2]];}
function sumtxt(p){return p.map(f3).join(' + ').replace(/\+ −/g,'− ');}
var KG=(function(){var L=ISL.map(function(p){return C.log(A,p);}),g=C.mul(C.add(C.add(L[0],L[1]),L[2]),1/3),x1=C.exp(A,g),tr=[A.slice()],x=A.slice();for(var k=0;k<18;k++){var gg=[0,0,0];ISL.forEach(function(p){gg=C.add(gg,C.log(x,p));});x=C.unit(C.exp(x,C.mul(gg,1/3)));tr.push(x.slice());}
  return {L:L,g:g,x1:x1,tr:tr,m:C.mul(C.add(C.add(HA,SI),MO),1/3)};})();
var LABS={
 s1:{img:'hl1_coords',imgAlt:'하루가 홀로그램 지구본에 핀과 화살표를 꽂아 보이고, 시아·모아가 작은 지구본에서 따라 한다',view:{yaw:1.2,pitch:0.45},no:'①',title:'위도·경도를 (x, y, z)로 — 그리고 대원은 "원점을 지나는 평면"',aria:'원점에 중심을 둔 지구본, 서울과 클리퍼턴섬의 좌표 화살표, 대원 평면',
  intro:'하루가 무전으로 먼저 해 보이고, 시아와 모아가 자기 섬에서 따라 합니다. 숫자를 넣고 "확인"을 누르세요. 계산기를 써도 좋아요.',
  st:{t:0.5},steps:[
  {who:'asst',m:'asst_e13',say:'지구 중심을 원점 (0, 0, 0)에 두고, 반지름을 1로 정해요. x축은 적도와 경도 0°가 만나는 쪽, y축은 동경 90°, z축은 북극이에요.',items:function(){return base([{t:'pt',p:[0,0,1],c:col('--amber'),lab:'북극 (0, 0, 1)'},{t:'pt',p:[1,0,0],c:'#c93030',lab:'경도 0°·적도 (1, 0, 0)'}]);},rows:function(){return [['북극','(0, 0, 1)'],['경도 0°, 적도','(1, 0, 0)'],['동경 90°, 적도','(0, 1, 0)']];}},
  {who:'asst',m:'asst_e16',say:'위도 φ(파이), 경도 λ(람다)인 곳은 <b>(cos φ·cos λ, cos φ·sin λ, sin φ)</b>예요. 서울(북위 37.57°, 동경 126.98°)은 '+fv(A)+'. z가 sin 37.57° = 0.610이라 북반구 위쪽이에요.',items:function(){return base([{t:'arrow',v:A,c:col('--c-doc'),lab:'서울'}]);},rows:function(){return [['서울 x = cos 37.57°·cos 126.98°',f3(A[0])],['y = cos 37.57°·sin 126.98°',f3(A[1])],['z = sin 37.57°',f3(A[2])]];}},
  {who:'sia',m:'sia_e09',say:'제 섬 클리퍼턴은 북위 10.30°, 서경 109.22°(= 경도 −109.22°)예요. 제가 z부터 구해 볼게요.',task:{q:'클리퍼턴섬의 z = sin 10.30°는?',ans:0.179,tol:0.004,hint:'z는 위도의 사인(sin)만 보면 돼요. 계산기에서 sin(10.30°).',ok:'z = 0.179. 적도에 가까워서 z가 작아요. x·y까지 하면 '+fv(SI)+'.'},
   items:function(){return base([{t:'arrow',v:A,c:col('--c-doc'),lab:'서울'},{t:'arrow',v:SI,c:col('--i2'),lab:'클리퍼턴'}]);},rows:function(){return [['클리퍼턴 x = cos 10.30°·cos(−109.22°)',f3(SI[0])],['y = cos 10.30°·sin(−109.22°)',f3(SI[1])],['z = sin 10.30°','?']];}},
  {who:'moa',m:'moa_e09',tag:'따라 하기',say:'대원은 <b>원점을 지나는 평면</b>이 지구를 자른 원이래요. 서울과 클리퍼턴을 둘 다 지나는 그 평면에 수직인 화살표 n은 외적 서울 × 클리퍼턴 = '+fv(NSI)+'. 슬라이더로 대원을 따라 걸으며 n·P(내적)를 봐요.',
   ctl:{key:'t',label:'대원 위 위치 t',min:0,max:1,step:0.05,fmt:function(v){return v.toFixed(2);}},
   task:{q:'t를 아무 곳에 두어도 표의 n·P는 얼마인가요?',ans:0,tol:0.002,hint:'표의 n·P 값을 보세요. t를 바꿔도 변하지 않는 값이에요.',ok:'n·P = 0. 대원 위의 점은 모두 그 평면 위에 있어요.'},
   items:function(st){var P=C.exp(A,C.mul(C.log(A,SI),st.t));return base([{t:'plane',n:NSI},{t:'poly',pts:gcPts(A,SI),c:col('--gc'),w:2.6,fade:true},{t:'arrow',v:C.mul(C.unit(NSI),0.8),c:col('--amber'),lab:'n'},{t:'pt',p:A,c:col('--c-doc'),lab:'서울'},{t:'pt',p:SI,c:col('--i2'),lab:'클리퍼턴'},{t:'pt',p:P,c:col('--gc'),r:6,lab:'P'}]);},
   rows:function(st){var P=C.exp(A,C.mul(C.log(A,SI),st.t)),l=C.ll(P);return [['P (x, y, z)',fv(P)],['P의 위도·경도',l[0].toFixed(2)+'°, '+l[1].toFixed(2)+'°'],['n·P',f3(Math.abs(C.dot(NSI,P))<5e-4?0:C.dot(NSI,P))]];}},
  {who:'asst',m:'asst_e19',tag:'정리',say:'해도 직선(항정선)의 가운데 점은 북위 24.67°, 경도 −171.12°예요. 그 점의 n·P는 <b>−0.324</b>로 0이 아니에요. 평면 밖으로 벗어난 길이라 더 길어요. 대원 = "원점을 지나는 평면 위의 길"만 기억하면 돼요!',
   items:function(){var r=C.rhumbPts(S.hq.lat,S.hq.lon,S.sia.lat,S.sia.lon,60).map(function(x){return C.v(x[0],x[1]);}),rm=C.v(24.67,-171.12);return base([{t:'plane',n:NSI},{t:'poly',pts:gcPts(A,SI),c:col('--gc'),w:2.6,fade:true},{t:'poly',pts:r,c:col('--rl'),w:2.2,dash:[5,4],fade:true},{t:'pt',p:rm,c:col('--rl'),lab:'해도 직선 가운데'}]);},
   rows:function(){return [['대원 가운데 n·P','0.000'],['해도 직선 가운데 n·P',f3(C.dot(NSI,C.v(24.67,-171.12)))]];}}]},

 s2:{img:'hl2_dot',imgAlt:'지구 중심에서 뻗은 두 화살표 사이 각을 하루가 호로 보여 주고, 시아는 칠판에 계산, 모아는 점선 터널을 망원경처럼 들여다본다',view:{yaw:2.2,pitch:0.05},no:'②',title:'화살표 두 개의 내적 = 중심각의 코사인',aria:'서울·부베섬·클리퍼턴섬 화살표와 지구를 뚫는 직선 터널',intro:'구면 코사인 법칙을 3차원 좌표로 다시 해 봅니다. 하루가 서울–클리퍼턴으로 시범, 시아는 서울–부베, 모아는 지구를 뚫는 터널 길이를 재요.',st:{},steps:[
  {who:'asst',m:'asst_e16',say:'두 화살표 A·B의 <b>내적</b>은 x끼리, y끼리, z끼리 곱해서 더한 값이에요. 반지름이 1이면 내적 = cos(중심각)! 서울·클리퍼턴: '+sumtxt(prod(A,SI))+' = <b>'+f3(C.dot(A,SI))+'</b>.',items:function(){return base([{t:'arrow',v:A,c:col('--c-doc'),lab:'서울 A'},{t:'arrow',v:SI,c:col('--i2'),lab:'클리퍼턴 B'},{t:'poly',pts:gcPts(A,SI),c:col('--gc'),w:2.4,fade:true}]);},
   rows:function(){var p=prod(A,SI);return [['x끼리',f3(A[0])+' × '+f3p(SI[0])+' = '+f3(p[0])],['y끼리',f3(A[1])+' × '+f3p(SI[1])+' = '+f3(p[1])],['z끼리',f3(A[2])+' × '+f3p(SI[2])+' = '+f3(p[2])],['합 = cos(중심각)','<b>'+f3(C.dot(A,SI))+'</b> → 108.95° → 12,115 km']];}},
  {who:'sia',m:'sia_e09',say:'단계 ②에서 표로 길게 계산한 −0.3248이랑 같아요! 이번엔 하루 언니네 부베섬이랑 서울을 해 볼게요.',task:{q:'표의 세 곱을 더하면 서울·부베 내적은?',ans:-0.751,tol:0.004,hint:'표의 세 곱 −0.277, 0.022, −0.496을 더해 보세요.',ok:'−0.751 → 중심각 138.69°, 거리 0.751이 아니라 6,371 × 2.4206 = 15,422 km.'},
   items:function(){return base([{t:'arrow',v:A,c:col('--c-doc'),lab:'서울'},{t:'arrow',v:HA,c:col('--i1'),lab:'부베'},{t:'poly',pts:gcPts(A,HA),c:col('--gc'),w:2.4,fade:true}]);},
   rows:function(){var p=prod(A,HA);return [['부베 (x, y, z)',fv(HA)],['x끼리 곱',f3(p[0])],['y끼리 곱',f3(p[1])],['z끼리 곱',f3(p[2])],['합','?']];}},
  {who:'moa',m:'moa_e04',say:'지구 속을 똑바로 뚫는 터널이 있다면 서울–클리퍼턴은 얼마나 짧을까요? 두 화살표 끝을 잇는 직선 길이는 √(2 − 2 × 내적)이래요.',task:{q:'√(2 − 2 × (−0.325))는? (반지름 1 기준)',ans:1.628,tol:0.01,hint:'2 − 2 × (−0.325) = 2.650, 그 제곱근이에요.',ok:'1.628 → 6,371을 곱하면 10,370 km. 땅 위 대원(12,115 km)보다 짧지만, 배는 지구 속으로 못 가죠!'},
   items:function(){return base([{t:'arrow',v:A,c:col('--c-doc'),lab:'서울'},{t:'arrow',v:SI,c:col('--i2'),lab:'클리퍼턴'},{t:'seg',a:A,b:SI,c:col('--amber'),w:2.6,dash:[6,4]},{t:'poly',pts:gcPts(A,SI),c:col('--gc'),w:2.4,fade:true}]);},
   rows:function(){return [['내적',f3(C.dot(A,SI))],['터널(직선)','√(2 − 2 × 내적) = ?'],['대원(호)','1.902 × 6,371 = 12,115 km']];}},
  {who:'asst',m:'asst_e19',tag:'정리',say:'내적 하나로 중심각이 나오고, 거리는 6,371 × 중심각. 구면 코사인 법칙은 이 내적을 위도·경도로 풀어 쓴 식이었어요. AI의 코사인 유사도도 바로 이 내적이에요!',items:function(){return base([{t:'arrow',v:A,c:col('--c-doc'),lab:'서울'},{t:'arrow',v:SI,c:col('--i2'),lab:'클리퍼턴'},{t:'arrow',v:HA,c:col('--i1'),lab:'부베'},{t:'arrow',v:MO,c:col('--i3'),lab:'허드'}]);},
   rows:function(){return [['서울·클리퍼턴',f3(C.dot(A,SI))+' → '+km(C.dist(A,SI))],['서울·부베',f3(C.dot(A,HA))+' → '+km(C.dist(A,HA))],['서울·허드',f3(C.dot(A,MO))+' → '+km(C.dist(A,MO))]];}}]},

 s3:{img:'hl3_angle',imgAlt:'지구본 위 빛나는 밧줄 삼각형의 세 꼭짓점에서 하루·시아·모아가 각각 화살표 두 개와 각도기로 각을 잰다',view:{yaw:-2.0,pitch:-0.5},no:'③',title:'꼭짓점에서 출발하는 두 화살표로 각 재기',aria:'세 섬 삼각형과 꼭짓점의 접선 화살표 두 개',intro:'각은 꼭짓점에서 두 변이 출발하는 방향 사이의 각입니다. 방향은 "상대 좌표 B에서 내 좌표 A 쪽 성분을 뺀 것" B − (A·B)A로 구해요.',st:{v:0},steps:[
  {who:'asst',m:'asst_e16',say:'제 섬 부베에서 시범이에요. 클리퍼턴 쪽 방향 = 클리퍼턴 − (부베·클리퍼턴) × 부베, 허드 쪽도 같은 방법. 두 방향을 길이 1로 맞춰 내적하면 cos(각) = <b>−0.760</b> → 각 <b>139.5°</b>.',items:function(){return triItems(0);},rows:function(){return triRows(0);}},
  {who:'sia',m:'sia_e19',say:'제 섬 클리퍼턴 꼭짓점은 37.7°, 모아네 허드 꼭짓점은 62.8°래요. 표에서 확인했어요. 이제 셋을 더해 볼게요.',task:{q:'139.5° + 37.7° + 62.8° = ?',ans:239.9,tol:0.15,unit:'°',hint:'세 각을 그냥 더하면 돼요.',ok:'239.9°. 평면이면 180°였을 거예요.'},items:function(){return triItems(1);},rows:function(){return triRows(1);}},
  {who:'moa',m:'moa_e09',say:'넘친 각을 구하고, 그걸 라디안으로 바꿔 넓이를 알아볼게요. 반지름 1인 공에서는 넘친 각(라디안)이 곧 넓이래요.',task:{q:'넘친 각 = 239.9° − 180° = ?',ans:59.9,tol:0.15,unit:'°',hint:'세 각의 합에서 평면 삼각형의 합 180°를 빼요.',ok:'59.9° = 1.046 라디안. 반지름 1인 공에서 넓이 1.046, 지구로는 1.046 × 6,371² = 4,247만 km².'},items:function(){return triItems(2);},rows:function(){return triRows(2);}},
  {who:'asst',m:'asst_e01',tag:'정리',say:'꼭짓점마다 "출발 방향 화살표 두 개의 내적"만 하면 각이 나와요. 넘친 각이 크면 굽은 곳을 많이 둘러싼 삼각형이에요. 이게 다음 단계 곡률로 이어져요!',items:function(){return triItems(-1);},rows:function(){var t=C.tri(HA,SI,MO);return [['세 각',t.A.toFixed(1)+'° + '+t.B.toFixed(1)+'° + '+t.C.toFixed(1)+'°'],['합',t.sum.toFixed(1)+'°'],['넘친 각',t.excess.toFixed(1)+'° = '+(t.excess*C.D2R).toFixed(3)+' rad']];}}]},

 s4:{img:'hl4_circle',imgAlt:'북극 둘레 깃발 고리를 하루가 줄자로 잇고, 시아는 깃발을 더 꽂고, 모아는 적도에서 긴 줄자를 끌며 손을 흔든다',view:{yaw:-0.9,pitch:0.55},no:'④',title:'북극 둘레의 원을 점 N개로 재기',aria:'북극을 중심으로 한 원과 그 위의 점 N개를 잇는 다각형',intro:'북극에서 땅 위 거리 r만큼 떨어진 원 위의 점은 (sin(r/R)·cos t, sin(r/R)·sin t, cos(r/R))입니다. 점을 N개 찍어 이웃 점끼리 직선으로 이은 둘레를 더하면 원 둘레에 다가가요.',st:{n:6,r:3000},steps:[
  {who:'asst',m:'asst_e16',say:'반지름 r = 3,000 km 원이에요. r/R = 3,000 ÷ 6,371 = 0.471, 원 위 점의 높이 z = cos 0.471 = <b>0.891</b>, 축에서 떨어진 거리 = sin 0.471 = <b>0.454</b>. 점 6개를 이으면 육각형이에요.',items:function(st){return circItems(6,3000);},rows:function(){return circRows(6,3000);}},
  {who:'sia',m:'sia_e09',say:'점 개수를 늘리면 둘레가 어떻게 될까요? 슬라이더로 6개부터 96개까지 올려 볼게요. 그리고 진짜 원 둘레를 계산해 볼게요.',ctl:{key:'n',label:'점 개수 N',min:6,max:96,step:6},
   task:{q:'원 둘레 = 2π × 0.4537 × 6,371 km는?',ans:18161,tol:25,unit:' km',hint:'2 × 3.1416 × 0.4537 = 2.851, 여기에 6,371을 곱해요.',ok:'18,161 km. N = 96이면 다각형 둘레가 18,157 km로 거의 같아요.'},items:function(st){return circItems(st.n,3000);},rows:function(st){return circRows(st.n,3000);}},
  {who:'moa',m:'moa_e04',say:'북극에서 10,008 km 가면 적도예요(지구 둘레의 4분의 1). 그 원의 둘레를 평면 공식 2πr로 구하면 62,882 km인데, 실제는요?',ctl:{key:'r',label:'반지름 r',min:500,max:10000,step:500,fmt:function(v){return v.toLocaleString('ko-KR')+' km';}},
   task:{q:'적도 둘레 = 2π × 1 × 6,371 km는? (반지름 r이 10,008 km일 때 sin(r/R) = 1)',ans:40030,tol:30,unit:' km',hint:'적도에서는 축에서 떨어진 거리가 1이에요. 2 × 3.1416 × 6,371.',ok:'40,030 km. 평면 공식(62,882 km)보다 36% 짧아요. 공은 둘레가 반지름만큼 늘지 않아요(K > 0).'},items:function(st){return circItems(48,st.r);},rows:function(st){return circRows(48,st.r);}},
  {who:'asst',m:'asst_e19',tag:'정리',say:'지구 밖으로 나가지 않고 원 위 점들만 이어 재도 "둘레가 2πr보다 짧다"를 알 수 있어요. 그게 공의 곡률이에요. 말안장에서는 반대로 2πr보다 길어져요.',items:function(st){return circItems(48,3000);},rows:function(){return [['r = 3,000 km 공 위 둘레','18,161 km'],['평면 2πr','18,850 km'],['말안장','19,554 km']];}}]},

 s5:{img:'hl5_logexp',imgAlt:'하루가 지구본 위에 판을 대고 화살표를 그리고, 시아는 직각자로 확인, 모아는 화살표 방향으로 걸어 섬에 도착한다',view:{yaw:1.15,pitch:0.35},no:'⑤',title:'접평면 위 화살표(로그)와 화살표대로 걷기(지수)를 좌표로',aria:'서울의 접평면과 그 위의 화살표, 그 화살표를 따라 대원을 걷는 점',intro:'서울에 댄 평평한 판(접평면) 위의 화살표 v를 3차원 좌표로 만들고, 그 화살표대로 걸어 클리퍼턴에 도착하는지 확인합니다.',st:{t:0.5},steps:[
  {who:'asst',m:'asst_e16',say:'로그 사상은 세 줄이면 돼요. ① u = B − (A·B)A ② u를 길이 1로 ③ 중심각 θ = 1.902를 곱하기. 서울 → 클리퍼턴은 v = <b>'+fv(C.log(A,SI))+'</b>. 이 화살표는 접평면 위에 누워 있어요.',items:function(){return logItems(0);},rows:function(){var u=C.add(SI,A,-C.dot(A,SI));return [['① u = B − (A·B)A',fv(u)],['② |u| = sin θ',f3(C.nrm(u))],['③ v = u ÷ |u| × θ',fv(C.log(A,SI))],['|v| = θ','1.902 (× 6,371 = 12,115 km)']];}},
  {who:'sia',m:'sia_e09',say:'"판 위에 누워 있다"는 건 서울 화살표 A와 직각이라는 뜻이래요. A·v를 직접 더해 확인할게요.',task:{q:'A·v = 0.459 + (−0.921) + 0.462 = ?',ans:0,tol:0.004,hint:'세 값을 더해 보세요. 반올림 때문에 0.000에 아주 가까운 값이 나와요.',ok:'0이에요. v는 A에 수직, 곧 접평면 위에 있어요.'},items:function(){return logItems(0);},rows:function(){var v=C.log(A,SI),p=prod(A,v);return [['A',fv(A)],['v',fv(v)],['x끼리·y끼리·z끼리 곱',p.map(f3).join(' · ')],['A·v','?']];}},
  {who:'moa',m:'moa_e09',say:'이제 지수 사상으로 걸어 볼게요. t만큼 간 점은 cos(tθ)·A + sin(tθ)·(v 방향). t를 0에서 1로 밀어요.',ctl:{key:'t',label:'걸은 비율 t',min:0,max:1,step:0.05,fmt:function(v){return v.toFixed(2);}},
   task:{q:'t = 1에서 도착한 점의 z(표에서 읽기)는?',ans:0.179,tol:0.004,hint:'슬라이더를 끝(1.00)까지 밀고 표의 z를 보세요.',ok:'0.179 — 클리퍼턴의 z와 같아요. 화살표대로 걸으면 섬에 도착!'},items:function(st){return logItems(st.t);},rows:function(st){var P=C.exp(A,C.mul(C.log(A,SI),st.t)),l=C.ll(P);return [['t',st.t.toFixed(2)],['도착점 (x, y, z)',fv(P)],['위도·경도',l[0].toFixed(2)+'°, '+l[1].toFixed(2)+'°'],['걸은 거리',km(st.t*C.dist(A,SI))]];}},
  {who:'asst',m:'asst_e19',tag:'정리',say:'Log로 점을 판 위 화살표로, Exp로 화살표를 다시 점으로. 파이썬 도구 Geoopt의 logmap·expmap도 공 위에서 같은 식이고, AI의 쌍곡 신경망도 이 왕복을 써요. 다음 단계에서는 이 화살표 세 개를 평균 내서 걸어요!',items:function(){return logItems(1);},rows:function(){return [['Log 서울(클리퍼턴)',fv(C.log(A,SI))],['Exp 서울(v)',fv(C.exp(A,C.log(A,SI)))],['클리퍼턴',fv(SI)]];}}]},

 s6:{img:'hl6_step',imgAlt:'하루가 세 섬을 가리키는 화살표 셋을 하나로 합쳐 한 걸음 가고, 모아는 땅속 깊이 있는 빨간 공(좌표 평균)을 내려다본다',view:{yaw:-2.1,pitch:-0.3},no:'⑥',title:'세 화살표의 평균으로 한 걸음 — 좌표로 계산하는 경사하강',aria:'서울에서 세 섬으로 향하는 접평면 화살표, 그 평균, 한 걸음 간 점, 지구 속에 생긴 좌표 평균',intro:'단계 ⑥의 첫 걸음을 3차원 좌표로 직접 계산합니다. 그리고 "좌표를 그냥 평균 내면 왜 땅속인가"를 숫자로 확인해요.',st:{k:1},steps:[
  {who:'asst',m:'asst_e16',say:'서울에서 세 섬으로 향하는 로그 화살표 세 개를 더해 3으로 나누면 평균 화살표 g = <b>'+fv(KG.g)+'</b>, 길이 0.817(5,205 km). 이 화살표대로 걸으면 '+fv(KG.x1)+' = 남위 6.28°, 동경 109.41°.',items:function(){return kItems(1,true);},rows:function(){return [['Log → 부베',fv(KG.L[0])],['Log → 클리퍼턴',fv(KG.L[1])],['Log → 허드',fv(KG.L[2])],['평균 g',fv(KG.g)],['한 걸음 뒤',fv(KG.x1)]];}},
  {who:'sia',m:'sia_e09',say:'주판봇처럼 세 섬 좌표를 그냥 평균 내 볼게요. z부터요: 부베 −0.813, 클리퍼턴 0.179, 허드 −0.800.',task:{q:'z의 평균 = (−0.813 + 0.179 − 0.800) ÷ 3 = ?',ans:-0.478,tol:0.004,hint:'세 수를 더하면 −1.434, 3으로 나눠요.',ok:'−0.478. x·y까지 하면 m = '+fv(KG.m)+'.'},items:function(){return kItems(0,false,true);},rows:function(){return [['부베',fv(HA)],['클리퍼턴',fv(SI)],['허드',fv(MO)],['평균 m의 z','?']];}},
  {who:'moa',m:'moa_e04',say:'평균 m의 길이는 √(0.143² + 0.106² + 0.478²) = 0.510이에요. 지구 표면은 길이 1인데…',task:{q:'땅속 깊이 = (1 − 0.510) × 6,371 km는?',ans:3121,tol:12,unit:' km',hint:'1 − 0.510 = 0.490, 거기에 6,371을 곱해요.',ok:'약 3,121 km 땅속! 그래서 평균도 지구 위에서 화살표로 내야 해요.'},items:function(){return kItems(0,false,true);},rows:function(){return [['m',fv(KG.m)],['|m|',KG.m.length?f3(C.nrm(KG.m)):''],['땅속 깊이','?']];}},
  {who:'asst',m:'asst_e01',tag:'정리',say:'걸음 수를 올려 보세요. 걸음마다 새 자리에서 화살표를 다시 재요. 18걸음이면 남위 64.92°, 서경 61.74°에서 화살표가 0이 돼요.',ctl:{key:'k',label:'걸음 수',min:0,max:18,step:1},items:function(st){return kItems(st.k,false,false);},rows:function(st){var x=KG.tr[st.k],l=C.ll(x);return [['걸음',String(st.k)],['비행선 (x, y, z)',fv(x)],['위도·경도',l[0].toFixed(2)+'°, '+l[1].toFixed(2)+'°'],['비용',C.cost(x,ISL).toFixed(1)]];}}]},

 s7:{img:'hl7_bowl',imgAlt:'분홍 그릇 바닥의 하루, 벽을 오르며 점을 놓는 시아, 아래 원판 매트에서 손전등 빛으로 눌러 내린 점을 받는 모아',no:'⑦',title:'쌍곡면 위의 연락망 — 로런츠 모형의 (x, y, z)',aria:'쌍곡면 z² − x² − y² = 1 위의 점과, 그 점을 원판으로 눌러 내린 푸앵카레 원판의 점',intro:'말안장처럼 굽은 공간은 3차원 좌표의 쌍곡면 z² − x² − y² = 1(z &gt; 0) 위에 그릴 수 있어요(로런츠 모형). 여기서 재는 "거리"는 보통 거리와 계산법이 달라요.',st:{d:1.5},desk:'실험대 좌표 (x, y, z) · 쌍곡면 z² − x² − y² = 1',view:{scale:0.14,cz:1.9,pitch:0.3},steps:[
  {who:'asst',m:'asst_e16',say:'본부는 쌍곡면 꼭대기 (0, 0, 1)이에요. 본부에서 쌍곡 거리 d, 방향 a인 점은 <b>(sinh d·cos a, sinh d·sin a, cosh d)</b>. sinh·cosh는 지수함수로 만든 짝꿍 함수예요.',items:function(st){return hypItems(st,false);},rows:function(){return [['본부','(0, 0, 1)'],['cosh d','(eᵈ + e⁻ᵈ) ÷ 2'],['sinh d','(eᵈ − e⁻ᵈ) ÷ 2']];}},
  {who:'sia',m:'sia_e09',say:'첫 연락 팀원을 d = 1.5, 방향 0°에 놓으면 (2.129, 0, 2.352)래요. 정말 쌍곡면 위인지 확인할게요.',ctl:{key:'d',label:'거리 d',min:0.5,max:2,step:0.5},
   task:{q:'z² − x² = 2.352² − 2.129² = ?',ans:1,tol:0.01,hint:'2.352² = 5.532, 2.129² = 4.533이에요.',ok:'1이에요. d를 바꿔도 z² − x² − y²는 늘 1, 그래서 쌍곡면 위예요.'},items:function(st){return hypItems(st,false);},rows:function(st){var p=[Math.sinh(st.d),0,Math.cosh(st.d)];return [['팀원 (x, y, z)',fv(p)],['z² − x² − y²',(p[2]*p[2]-p[0]*p[0]).toFixed(3)]];}},
  {who:'moa',m:'moa_e09',say:'본부에서 똑같이 d = 2 떨어진 두 대원 P(방향 0°)와 Q(방향 40°) 사이 쌍곡 거리는 cosh(거리) = z₁z₂ − x₁x₂ − y₁y₂로 구한대요. 보통 내적이랑 부호가 달라요!',
   task:{q:'cosh(거리) = 3.762 × 3.762 − 3.627 × 2.778 − 0 × 2.331 = ?',ans:4.077,tol:0.03,hint:'14.154 − 10.077을 계산해요.',ok:'4.08 → 거리는 cosh가 4.08이 되는 값, 2.08이에요. 평면이었다면 40° 벌어진 두 점은 2 × 2 × sin 20° = 1.37. 쌍곡 공간에서는 같은 각이 더 멀어서 자리가 넉넉해요.'},items:function(st){return hypItems(st,true);},rows:function(){return [['P',fv([Math.sinh(2),0,Math.cosh(2)])],['Q',fv([Math.sinh(2)*Math.cos(40*C.D2R),Math.sinh(2)*Math.sin(40*C.D2R),Math.cosh(2)])],['cosh(거리)','?']];}},
  {who:'asst',m:'asst_e19',tag:'정리',say:'쌍곡면 점 (x, y, z)를 (x, y) ÷ (1 + z)로 눌러 내리면 푸앵카레 원판의 점이 돼요. d = 1.5 팀원은 2.129 ÷ 3.352 = 0.635. 단계 ⑦의 원판 그림이 바로 이렇게 만든 거예요!',ctl:{key:'d',label:'거리 d',min:0.5,max:2,step:0.5},items:function(st){return hypItems(st,false,true);},rows:function(st){var p=[Math.sinh(st.d),0,Math.cosh(st.d)];return [['쌍곡면 점',fv(p)],['원판 점 x ÷ (1 + z)',(p[0]/(1+p[2])).toFixed(3)],['= tanh(d ÷ 2)',Math.tanh(st.d/2).toFixed(3)]];}}]}
};
/* 계산 보조 */
function triItems(k){var V3=[HA,SI,MO],nm=['부베','클리퍼턴','허드'],cs=['--i1','--i2','--i3'],it=[{t:'sphere'},{t:'axes',len:1.2}];
  for(var i=0;i<3;i++)it.push({t:'poly',pts:gcPts(V3[i],V3[(i+1)%3]),c:col('--gc'),w:2.4,fade:true});
  V3.forEach(function(p,i){it.push({t:'pt',p:p,c:col(cs[i]),lab:nm[i]});});
  if(k>=0){var a=V3[k],b=V3[(k+1)%3],c=V3[(k+2)%3];it.push({t:'arrow',from:a,v:C.mul(C.unit(C.add(b,a,-C.dot(a,b))),0.45),c:col('--amber')});it.push({t:'arrow',from:a,v:C.mul(C.unit(C.add(c,a,-C.dot(a,c))),0.45),c:col('--amber')});}
  return it;}
function triRows(k){var V3=[HA,SI,MO],nm=['부베','클리퍼턴','허드'],a=V3[k],b=V3[(k+1)%3],c=V3[(k+2)%3],t1=C.unit(C.add(b,a,-C.dot(a,b))),t2=C.unit(C.add(c,a,-C.dot(a,c))),cs=C.dot(t1,t2);
  return [['꼭짓점',nm[k]+' '+fv(a)],[nm[(k+1)%3]+' 쪽 방향',fv(t1)],[nm[(k+2)%3]+' 쪽 방향',fv(t2)],['두 방향의 내적 = cos(각)',f3(cs)],['각',(Math.acos(cs)*C.R2D).toFixed(1)+'°']];}
function circPts(n,r){var x=r/C.R,o=[];for(var i=0;i<=n;i++){var t=i/n*2*Math.PI;o.push([Math.sin(x)*Math.cos(t),Math.sin(x)*Math.sin(t),Math.cos(x)]);}return o;}
function circItems(n,r){var sm=circPts(200,r);return [{t:'sphere'},{t:'axes',len:1.25},{t:'poly',pts:sm,c:col('--gc'),w:2.2,fade:true},{t:'poly',pts:circPts(n,r),c:col('--amber'),w:1.8,fade:true},{t:'pt',p:[0,0,1],c:col('--c-doc'),lab:'북극'},{t:'seg',a:[0,0,Math.cos(r/C.R)],b:circPts(1,r)[0],c:col('--muted'),dash:[3,3],w:1.2}];}
function circRows(n,r){var x=r/C.R,poly=n*2*Math.sin(x)*Math.sin(Math.PI/n)*C.R;return [['r ÷ R',x.toFixed(3)],['원 높이 z = cos(r ÷ R)',f3(Math.cos(x))],['축에서 거리 sin(r ÷ R)',f3(Math.sin(x))],['점 '+n+'개 다각형 둘레',km(poly)],['공 위 원 둘레',km(2*Math.PI*Math.sin(x)*C.R)],['평면 공식 2πr',km(2*Math.PI*r)]];}
function logItems(t){var v=C.log(A,SI),P=C.exp(A,C.mul(v,t));return base([{t:'tplane',p:A,r:0.5},{t:'arrow',v:A,c:col('--c-doc'),lab:'A 서울'},{t:'arrow',from:A,v:C.mul(v,0.45),c:col('--amber'),lab:'v (길이 줄여 그림)'},{t:'poly',pts:C.gc(A,P,Math.max(2,Math.round(60*t))),c:col('--gc'),w:2.6,fade:true},{t:'pt',p:SI,c:col('--i2'),lab:'클리퍼턴'},{t:'pt',p:P,c:col('--gc'),r:6}]);}

function kItems(k,showLogs,showMean){var it=base([]),nm=['부베','클리퍼턴','허드'],cs=['--i1','--i2','--i3'];ISL.forEach(function(p,i){it.push({t:'pt',p:p,c:col(cs[i]),lab:nm[i]});});
  it.push({t:'pt',p:A,c:col('--c-doc'),lab:'본부'});
  if(showLogs){KG.L.forEach(function(l,i){it.push({t:'arrow',from:A,v:C.mul(l,0.3),c:col(cs[i])});});it.push({t:'arrow',from:A,v:C.mul(KG.g,0.3),c:col('--gc'),w:3,lab:'평균 g'});it.push({t:'poly',pts:C.gc(A,KG.x1,30),c:col('--gc'),w:2.4,fade:true});it.push({t:'pt',p:KG.x1,c:col('--gc'),r:6,lab:'한 걸음'});}
  if(showMean){it.push({t:'seg',a:[0,0,0],b:KG.m,c:col('--rl'),w:2,dash:[4,3]});it.push({t:'pt',p:KG.m,c:col('--rl'),r:6,lab:'좌표 평균 m (땅속)',back:false});}
  if(k>0){it.push({t:'poly',pts:KG.tr.slice(0,k+1).reduce(function(a,p,i,arr){return i?a.concat(C.gc(arr[i-1],p,12)):a;},[]),c:col('--gc'),w:2.4,fade:true});it.push({t:'pt',p:KG.tr[k],c:col('--gc'),r:6.5,lab:'비행선'});}
  return it;}
function hypItems(st,pair,proj){var it=[{t:'axes',len:2.4,olab:'원점'},{t:'hyper',dmax:2.2},{t:'disk0'},{t:'pt',p:[0,0,1],c:col('--c-doc'),lab:'본부 (0, 0, 1)'}];
  var p=[Math.sinh(st.d),0,Math.cosh(st.d)];
  if(!pair){it.push({t:'pt',p:p,c:col('--i2'),r:6,lab:'팀원 d = '+st.d});it.push({t:'poly',pts:(function(){var o=[];for(var i=0;i<=30;i++){var d=st.d*i/30;o.push([Math.sinh(d),0,Math.cosh(d)]);}return o;})(),c:col('--gc'),w:2.4});}
  else{var P1=[Math.sinh(2),0,Math.cosh(2)],Q=[Math.sinh(2)*Math.cos(40*C.D2R),Math.sinh(2)*Math.sin(40*C.D2R),Math.cosh(2)];it.push({t:'poly',pts:(function(){var o=[];for(var i=0;i<=30;i++){var u=C.add(C.mul(P1,1-i/30),C.mul(Q,i/30)),nn=Math.sqrt(u[2]*u[2]-u[0]*u[0]-u[1]*u[1]);o.push(C.mul(u,1/nn));}return o;})(),c:col('--gc'),w:2.4});it.push({t:'pt',p:P1,c:col('--i1'),r:6,lab:'P'});it.push({t:'pt',p:Q,c:col('--i3'),r:6,lab:'Q'});}
  if(proj){var q=[p[0]/(1+p[2]),0,0];it.push({t:'seg',a:[0,0,-1],b:p,c:col('--amber'),w:1.6,dash:[4,3]});it.push({t:'pt',p:[0,0,-1],c:col('--muted'),r:4,lab:'(0, 0, −1)'});it.push({t:'pt',p:q,c:col('--amber'),r:6,lab:'원판 점'});}
  return it;}
function mountAll(){Object.keys(LABS).forEach(function(k){var el=document.querySelector('[data-hlab="'+k+'"]');if(el)new Lab(el,LABS[k]);});}
return {mountAll:mountAll,LABS:LABS,KG:KG};
})();
