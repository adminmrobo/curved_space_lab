/* 굽은 지구 계산 모듈 (페이지·검사 공용) — 지구는 반지름 6371 km인 공으로 단순화 */
(function(root){
'use strict';
var R=6371,D2R=Math.PI/180,R2D=180/Math.PI;
function v(lat,lon){var a=lat*D2R,b=lon*D2R;return [Math.cos(a)*Math.cos(b),Math.cos(a)*Math.sin(b),Math.sin(a)];}
function ll(p){var n=Math.hypot(p[0],p[1],p[2]);return [Math.asin(p[2]/n)*R2D,Math.atan2(p[1],p[0])*R2D];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function add(a,b,s){s=s==null?1:s;return [a[0]+s*b[0],a[1]+s*b[1],a[2]+s*b[2]];}
function mul(a,s){return [a[0]*s,a[1]*s,a[2]*s];}
function nrm(a){return Math.hypot(a[0],a[1],a[2]);}
function unit(a){var n=nrm(a);return n?mul(a,1/n):[0,0,0];}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function cl(x){return Math.max(-1,Math.min(1,x));}
/* 각거리(라디안)와 거리(km) */
function ang(a,b){return Math.atan2(nrm(cross(a,b)),dot(a,b));}
function dist(a,b){return R*ang(a,b);}
/* 구면 코사인 법칙: 변 b, c(라디안)와 끼인각 A(라디안) → 맞은편 변 a */
function cosLaw(b,c,A){return Math.acos(cl(Math.cos(b)*Math.cos(c)+Math.sin(b)*Math.sin(c)*Math.cos(A)));}
/* 북극을 꼭짓점으로 한 항해 삼각형: 두 지점의 거리 */
function navDist(lat1,lon1,lat2,lon2){var b=(90-lat1)*D2R,c=(90-lat2)*D2R,A=Math.abs(lon2-lon1)*D2R;if(A>Math.PI)A=2*Math.PI-A;return R*cosLaw(b,c,A);}
/* 로그 사상: p에서 q로 향하는 접평면 화살표(길이 = 각거리) */
function log(p,q){var t=ang(p,q),u=add(q,p,-dot(p,q));var n=nrm(u);if(n<1e-12)return [0,0,0];return mul(u,t/n);}
/* 지수 사상: p에서 화살표 w 방향으로 |w|만큼 대원을 따라 간 점 */
function exp(p,w){var t=nrm(w);if(t<1e-12)return p.slice();return add(mul(p,Math.cos(t)),mul(w,Math.sin(t)/t));}
/* 처음 출발 방위각(북=0, 동=90, 도) */
function bearing(p,q){var w=log(p,q),N=[0,0,1],e=unit(cross(N,p)),n=cross(p,e);if(nrm(e)<1e-9)return 0;var b=Math.atan2(dot(w,e),dot(w,n))*R2D;return (b+360)%360;}
/* 대원 경로 점들 */
function gc(p,q,n){var o=[],w=log(p,q);n=n||64;for(var i=0;i<=n;i++)o.push(exp(p,mul(w,i/n)));return o;}
/* 평면 지도(경위도 직사각형 지도)에서 직선으로 그은 길을 실제로 따라갈 때의 길이 */
function mapLine(lat1,lon1,lat2,lon2,n){var dl=lon2-lon1;if(dl>180)dl-=360;if(dl<-180)dl+=360;n=n||2000;var s=0,prev=v(lat1,lon1),pts=[[lat1,lon1]];
  for(var i=1;i<=n;i++){var la=lat1+(lat2-lat1)*i/n,lo=lon1+dl*i/n,c=v(la,lo);s+=dist(prev,c);prev=c;if(i%(n/50)===0)pts.push([la,lo]);}return {km:s,pts:pts};}
/* 구면 삼각형의 각(라디안): 꼭짓점 a에서 b·c 쪽 대원 사이 각 */
function angAt(a,b,c){var t1=unit(add(b,a,-dot(a,b))),t2=unit(add(c,a,-dot(a,c)));return Math.acos(cl(dot(t1,t2)));}
function tri(a,b,c){var A=angAt(a,b,c),B=angAt(b,c,a),C=angAt(c,a,b),E=A+B+C-Math.PI;return {A:A*R2D,B:B*R2D,C:C*R2D,sum:(A+B+C)*R2D,excess:E*R2D,area:E*R*R};}
/* 반지름 r인 수색 원의 둘레·넓이 (K>0 공, K=0 평면, K<0 말안장면; 곡률 반지름 Rk) */
function circle(r,kind,Rk){Rk=Rk||R;var x=r/Rk;if(kind==='flat')return {len:2*Math.PI*r,area:Math.PI*r*r};
  if(kind==='sphere')return {len:2*Math.PI*Rk*Math.sin(x),area:2*Math.PI*Rk*Rk*(1-Math.cos(x))};
  return {len:2*Math.PI*Rk*Math.sinh(x),area:2*Math.PI*Rk*Rk*(Math.cosh(x)-1)};}
/* 비용: 기지 x에서 섬들까지 거리 제곱 합 (단위: 천 km의 제곱) */
/* 메르카토르 해도 위 직선 = 항정선(방위가 일정한 길)의 길이 */
function rhumb(l1,o1,l2,o2){var p1=l1*D2R,p2=l2*D2R,dl=o2-o1;if(dl>180)dl-=360;if(dl<-180)dl+=360;dl*=D2R;var dp=p2-p1,ds=Math.log(Math.tan(Math.PI/4+p2/2)/Math.tan(Math.PI/4+p1/2)),q=Math.abs(ds)>1e-12?dp/ds:Math.cos(p1);return R*Math.sqrt(dp*dp+q*q*dl*dl);}
function rhumbPts(l1,o1,l2,o2,n){var dl=o2-o1;if(dl>180)dl-=360;if(dl<-180)dl+=360;n=n||80;var y1=Math.log(Math.tan(Math.PI/4+l1*D2R/2)),y2=Math.log(Math.tan(Math.PI/4+l2*D2R/2)),o=[];
  for(var i=0;i<=n;i++){var t=i/n,y=y1+(y2-y1)*t,la=(2*Math.atan(Math.exp(y))-Math.PI/2)*R2D;if(Math.abs(y2-y1)<1e-12)la=l1;o.push([la,o1+dl*t]);}return o;}
function mercY(lat){var a=Math.max(-85,Math.min(85,lat))*D2R;return Math.log(Math.tan(Math.PI/4+a/2));}
function cost(x,P){var s=0;P.forEach(function(p){var d=dist(x,p)/1000;s+=d*d;});return s;}
/* 지구 위 경사하강: 로그 사상으로 평균 화살표 → 지수 사상으로 이동 (보폭 eta) */
function karcher(P,x0,eta,steps,tol){var x=x0.slice(),tr=[x.slice()],k;tol=tol||1e-7;
  for(k=0;k<steps;k++){var g=[0,0,0];P.forEach(function(p){g=add(g,log(x,p));});g=mul(g,1/P.length);if(nrm(g)<tol)break;x=unit(exp(x,mul(g,eta)));tr.push(x.slice());}
  return {x:x,tr:tr,steps:k,grad:nrm((function(){var g=[0,0,0];P.forEach(function(p){g=add(g,log(x,p));});return mul(g,1/P.length);})())};}
/* 같은 일을 '지구를 뚫고' 하는 평균: 세 점 좌표 평균 → 땅속 깊이 → 지표로 끌어올림 */
function chordMean(P){var m=[0,0,0];P.forEach(function(p){m=add(m,p);});m=mul(m,1/P.length);return {depth:R*(1-nrm(m)),surf:unit(m)};}
function llMean(L){var a=0,b=0;L.forEach(function(x){a+=x[0];b+=x[1];});return [a/L.length,b/L.length];}
/* 푸앵카레 원판 거리 (곡률 −1) */
function pdist(u,w){var du=(u[0]-w[0])*(u[0]-w[0])+(u[1]-w[1])*(u[1]-w[1]),a=1-u[0]*u[0]-u[1]*u[1],b=1-w[0]*w[0]-w[1]*w[1];return Math.acosh(1+2*du/(a*b));}
/* 가지 수 b, 깊이 d 연락망을 원판에 놓기: 깊이마다 쌍곡 거리 s씩 바깥으로 */
function tree(b,d,s,hyper){var out=[{id:0,dep:0,par:-1,a0:0,a1:2*Math.PI,p:[0,0]}],lev=[out[0]];
  for(var k=1;k<=d;k++){var nx=[];lev.forEach(function(n){for(var j=0;j<b;j++){var a0=n.a0+(n.a1-n.a0)*j/b,a1=n.a0+(n.a1-n.a0)*(j+1)/b,am=(a0+a1)/2;
    var r=hyper?Math.tanh(k*s/2):k/d*0.95;var c={id:out.length,dep:k,par:n.id,a0:a0,a1:a1,p:[r*Math.cos(am),r*Math.sin(am)]};out.push(c);nx.push(c);}});lev=nx;}
  return out;}
var SPOT={hq:{name:'서울 본부',lat:37.57,lon:126.98},haru:{name:'부베섬',lat:-54.42,lon:3.37},sia:{name:'클리퍼턴섬',lat:10.30,lon:-109.22},moa:{name:'허드섬',lat:-53.10,lon:73.51}};
root.CM={R:R,D2R:D2R,R2D:R2D,v:v,ll:ll,dot:dot,add:add,mul:mul,nrm:nrm,unit:unit,cross:cross,ang:ang,dist:dist,cosLaw:cosLaw,navDist:navDist,log:log,exp:exp,bearing:bearing,gc:gc,mapLine:mapLine,angAt:angAt,tri:tri,circle:circle,rhumb:rhumb,rhumbPts:rhumbPts,mercY:mercY,cost:cost,karcher:karcher,chordMean:chordMean,llMean:llMean,pdist:pdist,tree:tree,SPOT:SPOT};
})(typeof window!=='undefined'?window:globalThis);
