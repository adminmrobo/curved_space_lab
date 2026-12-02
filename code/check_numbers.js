// 숫자 검산: node code/check_numbers.js  — 본문·연습장에 적은 수치를 build/curvemath.js로 다시 계산해 맞춰 본다
const path=require('path');require(path.join(__dirname,'..','build','curvemath.js'));const C=globalThis.CM,S=C.SPOT,V=k=>C.v(S[k].lat,S[k].lon);
let bad=0;const ok=(name,got,want,tol)=>{const pass=Math.abs(got-want)<=tol;if(!pass)bad++;console.log((pass?'OK  ':'FAIL')+' '+name+' = '+(+got.toFixed(4))+' (본문 '+want+')');};
const hq=V('hq'),P=['haru','sia','moa'].map(V);
ok('서울→클리퍼턴 대원 km',C.dist(hq,V('sia')),12115,0.5);ok('서울→클리퍼턴 항정선 km',C.rhumb(S.hq.lat,S.hq.lon,S.sia.lat,S.sia.lon),12780,0.5);
ok('서울→부베 대원',C.dist(hq,V('haru')),15422,0.5);ok('서울→허드 대원',C.dist(hq,V('moa')),11318,0.5);
const NY=C.v(40.71,-74.01);ok('서울→뉴욕 대원',C.dist(hq,NY),11052,0.5);ok('서울→뉴욕 항정선',C.rhumb(37.57,126.98,40.71,-74.01),13714,0.5);
ok('서울→뉴욕 차이 %',100*(C.rhumb(37.57,126.98,40.71,-74.01)/C.dist(hq,NY)-1),24,0.5);ok('서울→뉴욕 대원 최고 위도',Math.max(...C.gc(hq,NY,600).map(p=>C.ll(p)[0])),77.4,0.05);
ok('클리퍼턴 중심각°',C.ang(hq,V('sia'))*C.R2D,108.95,0.005);ok('클리퍼턴 방위°',C.bearing(hq,V('sia')),59.8,0.05);
ok('클리퍼턴 절약 km',C.rhumb(S.hq.lat,S.hq.lon,S.sia.lat,S.sia.lon)-C.dist(hq,V('sia')),665,0.6);
const d=C.D2R,ca=Math.cos(52.43*d)*Math.cos(79.70*d)+Math.sin(52.43*d)*Math.sin(79.70*d)*Math.cos(123.80*d);ok('cos a',ca,-0.3248,0.00005);
function naive(l1,o1,l2,o2){let dl=Math.abs(o2-o1);if(dl>180)dl=360-dl;return 111.19*Math.hypot(l2-l1,dl);}
ok('부베 평면 계산',naive(S.hq.lat,S.hq.lon,S.haru.lat,S.haru.lon),17132,0.6);ok('부베 평면 초과 km',naive(S.hq.lat,S.hq.lon,S.haru.lat,S.haru.lon)-C.dist(hq,V('haru')),1710,1);
ok('경도 1° km @서울',111.19*Math.cos(37.57*d),88,0.5);ok('경도 1° km @부베',111.19*Math.cos(54.42*d),65,0.5);
const t=C.tri(...P);ok('세 섬 각 A',t.A,139.5,0.05);ok('각 B',t.B,37.7,0.05);ok('각 C',t.C,62.8,0.05);ok('각의 합',t.sum,239.9,0.05);ok('넘친 각',t.excess,59.9,0.05);
ok('넓이 만 km²',t.area/1e4,4247,1);ok('지구 대비 %',100*t.area/(4*Math.PI*C.R*C.R),8.3,0.05);
ok('1/8 조각 넓이',C.tri(C.v(90,0),C.v(0,0),C.v(0,90)).area,63758059,1);
const sm=C.tri(C.v(37.57,126.98),C.v(35.18,129.08),C.v(33.5,126.53)),m=C.unit(C.add(C.add(P[0],P[1]),P[2])),P5=P.map(p=>C.exp(m,C.mul(C.log(m,p),0.05)));ok('5% 삼각형 각의 합',C.tri(...P5).sum,180.1,0.05);
ok('원 둘레 공 r3000',C.circle(3000,'sphere').len,18161,0.5);ok('평면 r3000',C.circle(3000,'flat').len,18850,0.5);ok('말안장 r3000',C.circle(3000,'saddle').len,19554,0.5);ok('공−평면 %',100*(C.circle(3000,'sphere').len/C.circle(3000,'flat').len-1),-3.7,0.05);
ok('sin(3000/6371)',Math.sin(3000/6371),0.4537,0.00005);
const e=C.unit(C.cross([0,0,1],hq)),n=C.cross(hq,e),L=C.log(hq,V('sia'));ok('클리퍼턴 동쪽 성분',C.dot(L,e)*C.R,10473,0.6);ok('북쪽 성분',C.dot(L,n)*C.R,6090,0.6);
ok('Exp(Log) 되돌림 오차 km',C.dist(C.exp(hq,L),V('sia')),0,0.001);
const ae=k=>{const l=C.log(hq,V(k));return [C.dot(l,e)*C.R,C.dot(l,n)*C.R];},a1=ae('haru'),a2=ae('moa');ok('펼친 지도 부베–허드',Math.hypot(a1[0]-a2[0],a1[1]-a2[1]),5776,0.6);ok('실제 부베–허드',C.dist(V('haru'),V('moa')),4418,0.5);
// 평행 이동: 세 섬 둘레를 대원으로 돌며 화살표를 접평면에 투영해 옮긴 뒤 회전각
function transport(v,path){for(let i=1;i<path.length;i++){const p=path[i];v=C.unit(C.add(v,p,-C.dot(v,p)));}return v;}
let v0=C.unit(C.add(C.log(P[0],P[1]),[0,0,0])),v=v0;for(let i=0;i<3;i++)v=transport(v,C.gc(P[i],P[(i+1)%3],20000));ok('평행 이동 회전각°',Math.acos(Math.min(1,C.dot(v,v0)))*C.R2D,59.9,0.1);
const cm=C.chordMean(P);ok('좌표 평균 깊이 km',cm.depth,3121,0.6);ok('끌어올린 점 비용',C.cost(cm.surf,P),143.1,0.05);
const lm=C.llMean(P.map(C.ll));ok('위도·경도 평균 위도',lm[0],-32.41,0.005);ok('경도',lm[1],-10.78,0.005);ok('위도·경도 평균 비용',C.cost(C.v(...lm),P),183.9,0.05);
ok('위도·경도 평균→클리퍼턴 km',C.dist(C.v(...lm),V('sia')),11406,1);
const K=C.karcher(P,hq,1,500,1e-6);ok('보폭 1 걸음 수',K.steps,18,0);ok('지구 위 평균 위도',C.ll(K.x)[0],-64.92,0.005);ok('경도',C.ll(K.x)[1],-61.74,0.005);ok('비용',C.cost(K.x,P),139.0,0.05);
ok('손해 %',100*(C.cost(C.v(...lm),P)/C.cost(K.x,P)-1),32,0.5);ok('줄어드는 비율 %',100*(1-C.cost(K.x,P)/C.cost(C.v(...lm),P)),24,0.5);
ok('본부 비용',C.cost(hq,P),512.7,0.05);const g=C.mul(P.map(p=>C.log(hq,p)).reduce((a,b)=>C.add(a,b)),1/3);ok('평균 화살표 km',C.nrm(g)*C.R,5205,0.6);
const x1=C.exp(hq,g);ok('첫 걸음 위도',C.ll(x1)[0],-6.28,0.005);ok('첫 걸음 경도',C.ll(x1)[1],109.41,0.005);ok('첫 걸음 비용',C.cost(x1,P),394.9,0.05);
ok('보폭 2.1 미수렴(1=예)',C.karcher(P,hq,2.1,500,1e-6).steps===500?1:0,1,0);ok('보폭 2 수렴(1=예)',C.karcher(P,hq,2,500,1e-6).steps<500?1:0,1,0);
let same=1;[[0,0],[60,100],[-80,0],[10,170],[-30,-150],[50,-30]].forEach(s=>{const k=C.karcher(P,C.v(...s),1,800,1e-9);if(C.dist(k.x,K.x)>1)same=0;});ok('출발점 6곳 같은 평균(1=예)',same,1,0);
const D=[[-17,178],[-14,-172],[-21,-175]].map(x=>C.v(...x)),dl=C.llMean(D.map(C.ll));ok('날짜변경선 좌표 평균 경도',dl[1],-56.3,0.05);ok('날짜변경선 배수',C.cost(C.v(...dl),D)/C.cost(C.karcher(D,D[0],1,500,1e-9).x,D),511,1);
[[0.5,1.10],[0.9,2.94],[0.99,5.29],[0.999,7.60]].forEach(([r,w])=>ok('푸앵카레 r='+r,Math.log((1+r)/(1-r)),w,0.005));
ok('729명',Math.pow(3,6),729,0);
// 하루의 3차원 실험실 (반지름 1 좌표)
const A=hq,SI=V('sia'),HA=V('haru'),MO=V('moa');
ok('실험① 서울 x',A[0],-0.477,0.0005);ok('서울 y',A[1],0.633,0.0005);ok('서울 z',A[2],0.610,0.0005);ok('클리퍼턴 z',SI[2],0.179,0.0005);
const NSI=C.cross(A,SI);ok('해도 직선 가운데 n·P',C.dot(NSI,C.v(24.67,-171.12)),-0.324,0.001);ok('대원 가운데 n·P',C.dot(NSI,C.exp(A,C.mul(C.log(A,SI),0.5))),0,1e-9);
ok('실험② 서울·클리퍼턴 내적',C.dot(A,SI),-0.325,0.0005);ok('서울·부베 내적',C.dot(A,HA),-0.751,0.0005);ok('터널(반지름 1)',Math.sqrt(2-2*C.dot(A,SI)),1.628,0.0005);ok('터널 km',6371*Math.sqrt(2-2*C.dot(A,SI)),10370,1);
const t1=C.unit(C.add(SI,HA,-C.dot(HA,SI))),t2=C.unit(C.add(MO,HA,-C.dot(HA,MO)));ok('실험③ 부베 cos(각)',C.dot(t1,t2),-0.760,0.0005);
ok('실험④ z = cos(r/R)',Math.cos(3000/6371),0.891,0.0005);ok('반지름 sin(r/R)',Math.sin(3000/6371),0.454,0.0005);ok('점 96개 다각형',96*2*Math.sin(3000/6371)*Math.sin(Math.PI/96)*6371,18157,1);ok('적도 둘레',2*Math.PI*6371,40030,1);ok('평면 2π×10,008',2*Math.PI*10008,62882,1);
const vv=C.log(A,SI);ok('실험⑤ v x',vv[0],-0.963,0.0005);ok('v y',vv[1],-1.454,0.0005);ok('v z',vv[2],0.758,0.0005);ok('A·v',C.dot(A,vv),0,1e-9);ok('A·v 첫 곱',A[0]*vv[0],0.459,0.0005);ok('둘째 곱',A[1]*vv[1],-0.921,0.0005);ok('셋째 곱',A[2]*vv[2],0.462,0.0005);
const m3=C.mul(C.add(C.add(HA,SI),MO),1/3);ok('실험⑥ 좌표 평균 z',m3[2],-0.478,0.0005);ok('|m|',C.nrm(m3),0.510,0.0005);ok('평균 화살표 길이(반지름 1)',C.nrm(g),0.817,0.0005);
const sh=Math.sinh,chh=Math.cosh,c40=Math.cos(40*C.D2R);ok('실험⑦ sinh 1.5',sh(1.5),2.129,0.0005);ok('cosh 1.5',chh(1.5),2.352,0.0005);ok('cosh(거리)',chh(2)*chh(2)-sh(2)*sh(2)*c40,4.077,0.0005);ok('쌍곡 거리',Math.acosh(chh(2)*chh(2)-sh(2)*sh(2)*c40),2.08,0.005);ok('평면 거리 2×2×sin20°',4*Math.sin(20*C.D2R),1.37,0.005);ok('원판 점',sh(1.5)/(1+chh(1.5)),0.635,0.0005);
console.log(bad?('\n틀린 값 '+bad+'개'):'\n모든 값 일치');process.exit(bad?1:0);
