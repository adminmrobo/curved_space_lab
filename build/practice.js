(function(){
'use strict';
var $=U.$,$$=U.$$,cssv=U.cssv,C=CM,S=C.SPOT;
function km(x){return Math.round(x).toLocaleString('ko-KR')+' km';}
function fll(p){var l=C.ll(p);return (l[0]<0?'남위 ':'북위 ')+Math.abs(l[0]).toFixed(1)+'°, '+(l[1]<0?'서경 ':'동경 ')+Math.abs(l[1]).toFixed(1)+'°';}
function card(el,items){el.innerHTML=items.map(function(x){return '<div class="'+(x[2]||'')+'"><span>'+x[0]+'</span><b>'+x[1]+'</b></div>';}).join('');}
function mis(el,list,PASS){el.innerHTML=list.map(function(m,i){var p=PASS[m[0]];return '<li class="'+(p?'pass':'')+'"><span class="ck" aria-hidden="true">'+(p?'✓':i+1)+'</span><div><b>미션 '+(i+1)+'</b> '+m[1]+'<small>'+(p||m[2])+'</small></div></li>';}).join('');}
function says(el,arr){el.innerHTML=arr.map(function(x,i){return U.say(x[0],x[1],x[2],i%2===1);}).join('');}
function rng(id,cb,fmt){var r=$('#'+id),v=$('#'+id.replace('-','-v'));function show(){v.textContent=fmt(+r.value);}r.oninput=function(){show();cb(+r.value);};show();}
function setR(id,val,fmt){var r=$('#'+id);r.value=val;$('#'+id.replace('-','-v')).textContent=fmt(+r.value);}
var dg=function(v){return (v<0?'−':'')+(Math.round(Math.abs(v)*100)/100)+'°';};

/* ═══ 장면 1 · 항로 ═══ */
var R1={la1:38,lo1:127,la2:10,lo2:-109,ch:'gc'},t1=false,P1={};
var PRE1=[['sia','서울→클리퍼턴',[38,127,10,-109]],['ny','서울→뉴욕',[38,127,41,-74]],['eq','적도 따라',[0,10,0,100]],['anti','서울→정반대편',[38,127,-38,-53]]];
var m1=new GD.Merc($('#r-cv1'),{paint:function(g,X,Y,w,h,M){var a=C.v(R1.la1,R1.lo1),b=C.v(R1.la2,R1.lo2);M.path(C.rhumbPts(R1.la1,R1.lo1,R1.la2,R1.lo2,160),cssv('--rl'),R1.ch==='rl'?3:1.8,[6,4]);
  if(C.ang(a,b)<Math.PI-1e-3)M.path(C.gc(a,b,200).map(C.ll),cssv('--gc'),R1.ch==='gc'?3:1.8);M.dot(R1.la1,R1.lo1,cssv('--c-doc'),'출발');M.dot(R1.la2,R1.lo2,cssv('--i1'),'도착','d');}});
var cv12=$('#r-cv2'),v12={dirty:true};
U.reg(cv12,function(dt){if(!(dt===0||v12.dirty))return;v12.dirty=false;var pts=[];for(var la=-80;la<=80;la+=2){var g0=C.dist(C.v(la,R1.lo1),C.v(R1.la2,R1.lo2));pts.push([la,g0<1?0:Math.min(60,100*(C.rhumb(la,R1.lo1,R1.la2,R1.lo2)/g0-1))]);}
  var cur=diff1();U.plot(cv12,{xr:[-80,80],yr:[0,60],xt:[-80,-40,0,40,80],yt:[0,10,20,30,40,50,60],xl:'출발 위도(°)',yl:'해도 직선이 더 긴 정도(%)',series:[{pts:pts,color:cssv('--rl'),width:2.2},{pts:[[R1.la1,Math.min(60,cur)]],color:cssv('--gc'),dots:6,width:0}],hlines:[{y:20,color:cssv('--amber'),label:'미션 1 기준 20%'}]});});
function diff1(){var g0=C.dist(C.v(R1.la1,R1.lo1),C.v(R1.la2,R1.lo2));return g0<1?0:100*(C.rhumb(R1.la1,R1.lo1,R1.la2,R1.lo2)/g0-1);}
function up1(){var a=C.v(R1.la1,R1.lo1),b=C.v(R1.la2,R1.lo2),gd=C.dist(a,b),rl=C.rhumb(R1.la1,R1.lo1,R1.la2,R1.lo2),df=diff1(),anti=C.ang(a,b)>179*C.D2R,mine=R1.ch==='gc'?gd:rl,days=mine/37/24;
  card($('#r-card'),[['대원 (최단)',km(gd),'good'],['해도 직선',km(rl)],['해도 직선이 더 긴 정도','+'+df.toFixed(1)+'%',df>10?'bad':''],['내 선택의 항해 일수',days.toFixed(1)+'일 ('+(R1.ch==='gc'?'대원':'해도 직선')+')',R1.ch==='gc'?'good':'bad']]);
  P1={};if(t1){if(df>20)P1.m1='통과: 해도 직선이 '+df.toFixed(1)+'% 더 깁니다. 고위도를 지나 동서로 멀리 갈수록 차이가 커져요.';
    if(df<0.1&&gd>3000&&!anti)P1.m2='통과: 차이 '+df.toFixed(2)+'%. 같은 경선(남북)이나 적도를 따라가는 길은 해도 직선이 곧 대원입니다.';
    if(anti)P1.m3='통과: 중심각 '+(C.ang(a,b)*C.R2D).toFixed(1)+'°. 정반대편에서는 어느 방향으로 출발해도 거의 같은 길이 — 최단 길이 하나로 정해지지 않습니다.';}
  mis($('#r-mis'),[['m1','해도 직선이 대원보다 20% 넘게 긴 출발지·목적지 찾기','힌트: 오른쪽 그래프에서 곡선이 20% 선을 넘는 출발 위도를 보세요. 서울→뉴욕도 후보예요.'],
    ['m2','두 길의 차이가 0.1% 미만인데 거리는 3,000 km 넘는 길 찾기','힌트: 해도에서 직선이 곧 지구의 최단 길이 되는 특별한 선 두 종류가 있어요(남북, 그리고 적도).'],
    ['m3','최단 길이 하나로 정해지지 않는 두 지점 만들기','힌트: 출발지의 정반대편(위도 부호 반대, 경도 ±180° 차이)을 목적지로.']],P1);
  var lo=R1.ch==='rl'&&df>3;
  says($('#r-say'),[['doc',lo?'doc_e09':'doc_e10',anti?'정반대편이에요. 이럴 때 "최단 길"은 방향마다 다 같아서, 날씨와 바다 사정으로 고르게 됩니다.':lo?'해도 직선을 골랐군요. 방위를 한 번만 맞추면 되는 편리함은 있지만, '+km(rl-gd)+'를 더 가야 해요.':'대원을 골랐어요. 방위를 계속 고쳐 가며 가야 하지만 가장 짧습니다.'],
    ['asst','asst_e19','(무전) 대원 '+km(gd)+', 해도 직선 '+km(rl)+'. 차이는 '+df.toFixed(1)+'%예요.'],
    ['fly','fly_e07',df<1?'차이가 거의 없네. 그럼 언제 차이가 커지는지, 출발 위도를 북쪽으로 올려 봐.':'이 차이가 어디서 오는지 알아? 해도는 고위도를 늘려 그려서 직선이 북쪽(남쪽)으로 덜 휜 거야.'],
    ['robo',df>20?'robo_e04':'robo_e16',df>20?'…'+df.toFixed(0)+'%면 연료를 꽤 더 싣는 거잖아. 해도 직선이 늘 최단은 아니구나.':'이 정도 차이면 해도 직선으로 충분하지! 어디서나 그럴 거야.']]);
  m1.dirty=true;v12.dirty=true;}
U.btns($('#r-pre'),PRE1.map(function(p){return [p[0],p[1]];}),'sia',function(k){var p=PRE1.filter(function(x){return x[0]===k;})[0][2];R1.la1=p[0];R1.lo1=p[1];R1.la2=p[2];R1.lo2=p[3];t1=true;
  setR('r-la1',p[0],dg);setR('r-lo1',p[1],dg);setR('r-la2',p[2],dg);setR('r-lo2',p[3],dg);up1();});
U.btns($('#r-choice'),[['gc','대원 (방위를 계속 고침)'],['rl','해도 직선 (방위 일정)']],'gc',function(k){R1.ch=k;t1=true;up1();});
rng('r-la1',function(v){R1.la1=v;t1=true;up1();},dg);rng('r-lo1',function(v){R1.lo1=v;t1=true;up1();},dg);rng('r-la2',function(v){R1.la2=v;t1=true;up1();},dg);rng('r-lo2',function(v){R1.lo2=v;t1=true;up1();},dg);

/* ═══ 장면 2 · 수색 원 ═══ */
var R2={kind:'sphere',Rk:6371,r:1000},t2=false,P2={},KN={sphere:'공 (K > 0)',flat:'평면 (K = 0)',saddle:'말안장 (K < 0)'};
function rmax(){return R2.kind==='sphere'?Math.PI*R2.Rk*0.99:6000;}
var cv21=$('#s-cv1'),cv22=$('#s-cv2'),v2={dirty:true};
U.reg(cv21,function(dt){if(!(dt===0||v2.dirty))return;v2.dirty=false;var s=[],f=[],h=[];for(var r=50;r<=6000;r+=50){var fl=2*Math.PI*r;if(r<Math.PI*R2.Rk*0.99)s.push([r,C.circle(r,'sphere',R2.Rk).len/fl]);f.push([r,1]);h.push([r,Math.min(2,C.circle(r,'saddle',R2.Rk).len/fl)]);}
  var cr=C.circle(R2.r,R2.kind,R2.Rk).len/(2*Math.PI*R2.r);
  U.plot(cv21,{xr:[0,6000],yr:[0,2],xt:[0,2000,4000,6000],yt:[0,0.5,1,1.5,2],xf:function(t){return t.toLocaleString('ko-KR');},xl:'반지름 r (km)',yl:'둘레 ÷ 2πr',series:[{pts:h,color:cssv('--rl'),width:2.2,name:'말안장'},{pts:f,color:cssv('--muted'),dash:[6,4],width:1.6,name:'평면'},{pts:s,color:cssv('--gc'),width:2.4,name:'공'},{pts:[[R2.r,Math.min(2,cr)]],color:cssv('--amber'),dots:6,width:0}],hlines:[{y:0.95,color:cssv('--gc'),label:'0.95',dash:[2,4]},{y:1.1,color:cssv('--rl'),label:'1.10',dash:[2,4],left:true}]});
  var tp=[];for(var r2=50;r2<=Math.min(6000,rmax());r2+=50)tp.push([r2,C.circle(r2,R2.kind,R2.Rk).len/250]);var ct=C.circle(R2.r,R2.kind,R2.Rk).len/250;
  U.plot(cv22,{xr:[0,6000],yr:[0,Math.max(60,Math.ceil(Math.max.apply(null,tp.map(function(p){return p[1];}))/20)*20)],xt:[0,2000,4000,6000],yt:[0,20,40,60,80,100,120,140,160].filter(function(y){return y<=Math.max(60,Math.ceil(Math.max.apply(null,tp.map(function(p){return p[1];}))/20)*20);}),xf:function(t){return t.toLocaleString('ko-KR');},xl:'반지름 r (km)',yl:'순찰 시간(시간)',series:[{pts:tp,color:R2.kind==='sphere'?cssv('--gc'):R2.kind==='flat'?cssv('--muted'):cssv('--rl'),width:2.4},{pts:[[R2.r,ct]],color:cssv('--amber'),dots:6,width:0}]});});
function up2(){if(R2.r>rmax()){R2.r=Math.floor(rmax()/50)*50;setR('s-r',R2.r,kmf);}
  var c=C.circle(R2.r,R2.kind,R2.Rk),f=C.circle(R2.r,'flat'),rl=c.len/f.len,ra=c.area/f.area,hrs=c.len/250,x=R2.r/R2.Rk,es=Math.abs(Math.sin(x)/x-1),eh=Math.abs(Math.sinh(x)/x-1);
  card($('#s-card'),[['둘레 (순찰 거리)',km(c.len)],['넓이',(c.area/1e4).toLocaleString('ko-KR',{maximumFractionDigits:1})+'만 km²'],['평면 대비 둘레',(rl>=1?'+':'−')+Math.abs(100*(rl-1)).toFixed(2)+'%',Math.abs(rl-1)>0.05?'bad':'good'],['순찰 시간 (시속 250 km)',hrs.toFixed(1)+'시간']]);
  P2={};if(t2){if(R2.kind==='sphere'&&rl<0.95)P2.m1='통과: 공 위 둘레가 평면보다 '+(100*(1-rl)).toFixed(1)+'% 짧습니다. 평면 공식으로 연료를 실으면 그만큼 남아요.';
    if(R2.kind==='saddle'&&ra>1.10)P2.m2='통과: 말안장의 넓이가 평면보다 '+(100*(ra-1)).toFixed(1)+'% 넓습니다. 같은 반지름이라도 수색할 바다가 더 많아요.';
    if(es<0.001&&eh<0.001)P2.m3='통과: 이 반지름에서는 공·평면·말안장의 둘레 차이가 모두 0.1% 미만입니다. 좁은 곳은 어디서나 거의 평평해 보입니다.';}
  mis($('#s-mis'),[['m1','공에서 둘레가 평면보다 5% 넘게 짧아지는 반지름 찾기','힌트: 반지름을 곡률 반지름의 절반 넘게 키워 보세요.'],
    ['m2','말안장에서 넓이가 평면보다 10% 넘게 넓어지게 하기','힌트: 곡률 반지름을 줄이면(더 많이 굽으면) 같은 r에서도 차이가 커집니다.'],
    ['m3','세 가지 곡률의 둘레가 모두 0.1% 안으로 같아지는 반지름 찾기','힌트: 반지름을 곡률 반지름의 7% 아래로. 곡률 반지름을 키워도 됩니다.']],P2);
  says($('#s-say'),[['doc',Math.abs(rl-1)>0.05?'doc_e09':'doc_e10',Math.abs(rl-1)>0.05?'이 반지름이면 평면 공식과 '+Math.abs(100*(rl-1)).toFixed(1)+'% 차이가 나요. 연료 계획을 굽은 땅 기준으로 다시 세워야 합니다.':'이 반지름에서는 평면 공식으로도 거의 맞아요. 굽음이 드러나려면 원이 커야 합니다.'],
    ['asst','asst_e19','(무전) '+KN[R2.kind]+', 반지름 '+km(R2.r)+'이면 순찰 '+km(c.len)+', '+hrs.toFixed(1)+'시간이에요.'],
    ['fly','fly_e07',R2.kind==='flat'?'평면에서는 당연히 2πr이지. 곡률을 공이나 말안장으로 바꾸면 같은 r에서 무슨 일이 생길까?':'평면 공식으로 계산한 연료와 비교해 봐. 넉넉한 쪽이야, 모자란 쪽이야?'],
    ['robo',R2.kind==='saddle'&&rl>1.05?'robo_e04':'robo_e16',R2.kind==='saddle'&&rl>1.05?'말안장에서 평면 공식을 썼으면 연료가 모자랐겠네… 2πr이 언제나 맞는 건 아니구나.':'2πr이면 다 되지! 땅 모양까지 신경 쓸 필요 있어?']]);
  v2.dirty=true;}
var kmf=function(v){return Math.round(v).toLocaleString('ko-KR')+' km';};
U.btns($('#s-kind'),[['sphere','공'],['flat','평면'],['saddle','말안장']],'sphere',function(k){R2.kind=k;t2=true;up2();});
rng('s-R',function(v){R2.Rk=v;t2=true;up2();},kmf);rng('s-r',function(v){R2.r=v;t2=true;up2();},kmf);

/* ═══ 장면 3 · 중계 지점 ═══ */
var SETS={isl:{n:'세 섬',L:[[S.haru.lat,S.haru.lon],[S.sia.lat,S.sia.lon],[S.moa.lat,S.moa.lon]]},date:{n:'날짜변경선 근처(예시)',L:[[-17,178],[-14,-172],[-21,-175]]}};
var R3={set:'isl',lon3:73.51,eta:1,start:'hq'},t3=false,P3m={},RES3=null;
function pts3(){var L=SETS[R3.set].L.slice(0,2).concat([[SETS[R3.set].L[2][0],R3.lon3]]);return L.map(function(x){return C.v(x[0],x[1]);});}
function run3(){var P=pts3(),x0=R3.start==='hq'?C.v(S.hq.lat,S.hq.lon):C.v(0,0),x=x0.slice(),tr=[x.slice()],cs=[C.cost(x,P)],k,conv=false;
  for(k=0;k<500;k++){var g=[0,0,0];P.forEach(function(p){g=C.add(g,C.log(x,p));});g=C.mul(g,1/P.length);if(C.nrm(g)<1e-6){conv=true;break;}x=C.unit(C.exp(x,C.mul(g,R3.eta)));tr.push(x.slice());cs.push(C.cost(x,P));}
  var ref=C.karcher(P,P[0],1,800,1e-9).x,lm=C.llMean(P.map(C.ll)),lv=C.v(lm[0],lm[1]);
  return {P:P,tr:tr,cs:cs,steps:conv?k:null,x:x,ref:ref,refc:C.cost(ref,P),lv:lv,lc:C.cost(lv,P)};}
var g3=new GD.Globe($('#k-cv1'),{paint:function(g,P,w,h,G){if(!RES3)return;var r=RES3;r.P.forEach(function(p,i){G.dot(p,cssv(['--i1','--i2','--i3'][i]),5,'섬 '+(i+1),'d');});
  G.dot(r.lv,cssv('--rl'),4.5,'위도·경도 평균','s');var n=r.tr.length,st=Math.max(1,Math.floor(n/150));
  for(var i=st;i<n;i+=st)G.line(C.gc(r.tr[i-st],r.tr[i],12),cssv('--gc'),1.8,null,.25);G.dot(r.tr[0],cssv('--c-doc'),4,'출발');G.dot(r.x,cssv('--gc'),6,'비행선');}});
var cv32=$('#k-cv2'),v3={dirty:true};
U.reg(cv32,function(dt){if(!(dt===0||v3.dirty)||!RES3)return;v3.dirty=false;var r=RES3,n=Math.max(20,r.cs.length),ym=Math.max(200,Math.min(1200,Math.max(Math.max.apply(null,r.cs),r.lc)*1.08));
  U.plot(cv32,{xr:[0,n],yr:[0,ym],xt:[0,Math.round(n/2),n],yt:[0,Math.round(ym/2),Math.round(ym)],xl:'걸음 수',yl:'비용',series:[{pts:r.cs.map(function(c,i){return [i,c];}),color:cssv('--gc'),width:2.2}],hlines:[{y:Math.min(ym,r.lc),color:cssv('--rl'),label:'위도·경도 평균 '+r.lc.toFixed(1)},{y:r.refc,color:cssv('--gfp'),label:'지구 위 평균 '+r.refc.toFixed(1),left:true}]});});
function up3(){var r=RES3=run3(),loss=r.lc/r.refc-1;
  card($('#k-card'),[['걸음 수',r.steps==null?'500걸음에도 멈추지 않음':r.steps+'걸음',r.steps==null?'bad':r.steps<=30?'good':''],['지구 위 평균의 비용',r.refc.toFixed(r.refc<10?2:1),'good'],['위도·경도 평균의 비용',r.lc.toFixed(1)],['좌표 평균의 손해',loss>9?'×'+(loss+1).toFixed(0):'+'+(100*loss).toFixed(0)+'%',loss>0.1?'bad':'good']]);
  P3m={};if(t3){if(r.steps!=null&&r.steps<=30)P3m.m1='통과: '+r.steps+'걸음 만에 평균 화살표가 0이 됐습니다('+fll(r.x)+').';
    if(r.steps==null)P3m.m2='통과: 보폭 '+R3.eta.toFixed(1)+'에서는 평균을 지나쳐 맴돌기만 합니다. 오른쪽 비용 곡선이 내려가지 않고 출렁여요.';
    if(r.lc>=2*r.refc)P3m.m3='통과: 위도·경도 평균의 비용이 지구 위 평균의 '+(r.lc/r.refc).toFixed(1)+'배입니다. 경도가 ±180°에서 이어진다는 걸 평균이 모르기 때문이에요.';}
  mis($('#k-mis'),[['m1','보폭과 출발점을 정해 30걸음 안에 비행선 자리 찾기','힌트: 보폭 1 안팎에서 시작해 보세요.'],
    ['m2','비행선이 멈추지 못하는 보폭 찾기','힌트: 보폭을 2 넘게 키워 보세요.'],
    ['m3','위도·경도 평균이 지구 위 평균보다 2배 넘게 나빠지게 하기','힌트: "날짜변경선 근처" 배치를 고르거나, 셋째 섬의 경도를 ±180° 근처로 옮겨 보세요.']],P3m);
  says($('#k-say'),[['doc',r.steps==null?'doc_e09':'doc_e10',r.steps==null?'보폭이 너무 커서 평균을 지나치고 있어요. 걸음을 줄이면 더 빨리 도착합니다.':'비행선 자리는 '+fll(r.x)+'. 세 섬까지의 거리 제곱 합이 가장 작은 곳이에요.'],
    ['asst','asst_e19','(무전) 지구 위 평균 비용 '+r.refc.toFixed(1)+', 위도·경도 평균 비용 '+r.lc.toFixed(1)+'이에요.'],
    ['fly','fly_e07',loss>1?'봐, 좌표 평균이 엉뚱한 곳에 있지? 지도에서 ■가 어디 있는지 돌려서 확인해 봐.':'지금 배치에서는 좌표 평균도 그럭저럭이네. 섬 하나를 날짜변경선 쪽으로 옮기면 어떨까?'],
    ['robo',loss>1?'robo_e15':'robo_e16',loss>1?'…좌표 평균이 '+(loss+1).toFixed(1)+'배나 나쁘다고? 경도가 한 바퀴 돈다는 걸 깜빡했어.':'봐, 좌표 평균으로도 별 차이 없잖아. 언제나 이 정도일 거야.']]);
  g3.lookAt(r.P.concat([r.x]),8);v3.dirty=true;}
U.btns($('#k-set'),[['isl','세 섬'],['date','날짜변경선 근처(예시)']],'isl',function(k){R3.set=k;R3.lon3=SETS[k].L[2][1];setR('k-lon',R3.lon3,dg);t3=true;up3();});
U.btns($('#k-start'),[['hq','서울 본부'],['eq','적도 0°, 경도 0°']],'hq',function(k){R3.start=k;t3=true;up3();});
rng('k-lon',function(v){R3.lon3=v;t3=true;up3();},dg);rng('k-eta',function(v){R3.eta=Math.round(v*10)/10;t3=true;up3();},function(v){return v.toFixed(1);});

/* ═══ 탭 ═══ */
var TK=[['route','장면 1 · 항로'],['search','장면 2 · 수색 원'],['relay','장면 3 · 중계 지점']];
$('#tabs').innerHTML=TK.map(function(t){return '<button class="bt" type="button" role="tab" data-k="'+t[0]+'">'+t[1]+'</button>';}).join('');
function show(k){TK.forEach(function(t){$('#sc-'+t[0]).hidden=t[0]!==k;});$$('#tabs .bt').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.k===k));b.setAttribute('aria-selected',String(b.dataset.k===k));});setTimeout(U.drawAll,30);}
$$('#tabs .bt').forEach(function(b){b.onclick=function(){show(b.dataset.k);try{history.replaceState(null,'','#'+b.dataset.k);}catch(e){}};});
var hk=(location.hash||'').slice(1);show(TK.some(function(t){return t[0]===hk;})?hk:'route');
up1();up2();up3();U.fillImgs();U.start();
/* 검사용: 미션 정답 조작 흉내 */
window.__prac={route:function(o){Object.keys(o).forEach(function(k){R1[k]=o[k];});t1=true;up1();return P1;},search:function(o){Object.keys(o).forEach(function(k){R2[k]=o[k];});t2=true;up2();return P2;},
  relay:function(o){Object.keys(o).forEach(function(k){R3[k]=o[k];});t3=true;up3();return P3m;},pre:function(){return [Object.keys(P1).length,Object.keys(P2).length,Object.keys(P3m).length];}};
})();
