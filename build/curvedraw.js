/* 굽은 지구 그리기 도우미 (본문·실전 연습장 공용) — U(common.js)와 CM(curvemath.js)이 먼저 있어야 함 */
var GD=(function(){
'use strict';
var C=CM;
function col(n){return U.cssv(n)||n;}
/* ── 지구본 (정사영). 끌어서 돌린다 ── */
function Globe(cv,o){var S=this;S.cv=cv;S.o=o||{};S.lat0=S.o.lat0==null?20:S.o.lat0;S.lon0=S.o.lon0==null?150:S.o.lon0;S.dirty=true;S.paint=S.o.paint||function(){};
  var drag=null;cv.style.cursor='grab';
  cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,a:S.lat0,b:S.lon0};cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing';});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var k=180/Math.max(160,S.rad||160);S.lon0=drag.b-(e.clientX-drag.x)*k;S.lat0=U.clamp(drag.a+(e.clientY-drag.y)*k,-89,89);S.dirty=true;});
  function up(){drag=null;cv.style.cursor='grab';}cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  U.reg(cv,function(dt){if(S.dirty||dt===0){S.draw();S.dirty=false;}});}
Globe.prototype.look=function(lat,lon){this.lat0=lat;this.lon0=lon;this.dirty=true;};
/* 모든 점이 가장 앞쪽에 오도록(가장 먼 점까지의 각이 가장 작게) 보는 방향을 고른다. tilt만큼 위로 비켜 대원이 직선으로 보이지 않게 */
Globe.prototype.lookAt=function(vs,tilt){var best=null,bv=9;for(var la=-80;la<=80;la+=5)for(var lo=-180;lo<180;lo+=5){var c=C.v(la,lo),mx=0;for(var i=0;i<vs.length;i++){var a=C.ang(c,vs[i]);if(a>mx)mx=a;}if(mx<bv-1e-9){bv=mx;best=[la,lo];}}
  this.look(U.clamp(best[0]+(tilt==null?12:tilt),-80,80),best[1]);};
Globe.prototype.draw=function(){var S=this,R=U.setup(S.cv),g=R.g,w=R.w,h=R.h,cx=w/2,cy=h/2,rad=Math.min(w,h)/2-14;S.rad=rad;
  var c=C.v(S.lat0,S.lon0),e=C.unit(C.cross([0,0,1],c));if(C.nrm(e)<1e-9)e=[0,1,0];var n=C.cross(c,e);
  function P(p){return {x:cx+rad*C.dot(p,e),y:cy-rad*C.dot(p,n),z:C.dot(p,c)};}
  S.P=P;
  var gr=g.createRadialGradient(cx-rad*.35,cy-rad*.4,rad*.1,cx,cy,rad);gr.addColorStop(0,'#f3f9ff');gr.addColorStop(1,'#d9e9f7');
  g.beginPath();g.arc(cx,cy,rad,0,7);g.fillStyle=gr;g.fill();g.strokeStyle='#9fbcd6';g.lineWidth=1.2;g.stroke();
  /* 경위선 30°마다 */
  g.lineWidth=0.8;
  for(var la=-60;la<=60;la+=30){S.line(lineLL(la,null),'rgba(60,100,140,'+(la===0?.45:.22)+')',la===0?1.2:.8);}
  for(var lo=-180;lo<180;lo+=30){S.line(lineLL(null,lo),'rgba(60,100,140,.22)',.8);}
  S.paint(g,P,w,h,S);};
function lineLL(la,lo){var o=[],i;if(lo==null){for(i=0;i<=72;i++)o.push(C.v(la,-180+i*5));}else{for(i=0;i<=36;i++)o.push(C.v(-90+i*5,lo));}return o;}
/* 앞면만 실선, 뒷면은 아주 옅은 점선 */
Globe.prototype.line=function(vs,color,width,dash,backAlpha){var g=this.cv.getContext('2d'),P=this.P,prev=null;g.save();g.strokeStyle=color;g.lineWidth=width||2;
  for(var i=0;i<vs.length;i++){var q=P(vs[i]);if(prev){var front=q.z>=0&&prev.z>=0;if(front){g.setLineDash(dash||[]);g.globalAlpha=1;}else{if(!backAlpha){prev=q;continue;}g.setLineDash([2,4]);g.globalAlpha=backAlpha;}g.beginPath();g.moveTo(prev.x,prev.y);g.lineTo(q.x,q.y);g.stroke();}prev=q;}
  g.restore();};
Globe.prototype.dot=function(p,color,r,lab,shape){var g=this.cv.getContext('2d'),q=this.P(p);g.save();g.globalAlpha=q.z>=0?1:.28;g.fillStyle=color;g.strokeStyle='#fff';g.lineWidth=1.5;r=r||5;g.beginPath();
  if(shape==='d'){g.moveTo(q.x,q.y-r-1);g.lineTo(q.x+r+1,q.y);g.lineTo(q.x,q.y+r+1);g.lineTo(q.x-r-1,q.y);g.closePath();}
  else if(shape==='s'){g.rect(q.x-r,q.y-r,2*r,2*r);}else if(shape==='t'){g.moveTo(q.x,q.y-r-2);g.lineTo(q.x+r+1,q.y+r);g.lineTo(q.x-r-1,q.y+r);g.closePath();}
  else if(shape==='star'){for(var k=0;k<10;k++){var a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.45:r+2;k?g.lineTo(q.x+rr*Math.cos(a),q.y+rr*Math.sin(a)):g.moveTo(q.x+rr*Math.cos(a),q.y+rr*Math.sin(a));}g.closePath();}
  else g.arc(q.x,q.y,r,0,7);
  g.fill();g.stroke();if(lab){g.globalAlpha=q.z>=0?1:.55;U.label(g,q.x+r+5,q.y,lab+(q.z<0?' (뒤쪽)':''),color);}g.restore();return q;};
/* ── 태평양 중심 메르카토르 해도 ── */
function Merc(cv,o){var S=this;S.cv=cv;S.o=o||{};S.Lc=S.o.Lc==null?160:S.o.Lc;S.dirty=true;S.paint=S.o.paint||function(){};U.reg(cv,function(dt){if(S.dirty||dt===0){S.draw();S.dirty=false;}});}
Merc.prototype.draw=function(){var S=this,R=U.setup(S.cv),g=R.g,w=R.w,h=R.h,m=8,ymax=C.mercY(80);
  function X(lon){var d=((lon-S.Lc+540)%360)-180;return m+(d+180)/360*(w-2*m);}
  function Y(lat){return h/2-C.mercY(lat)/ymax*(h/2-m);}
  S.X=X;S.Y=Y;g.fillStyle='#eef6fd';g.fillRect(m,m,w-2*m,h-2*m);g.strokeStyle='#9fbcd6';g.strokeRect(m+.5,m+.5,w-2*m-1,h-2*m-1);
  g.strokeStyle='rgba(60,100,140,.22)';g.lineWidth=.8;
  [-60,-30,0,30,60].forEach(function(la){g.beginPath();g.moveTo(m,Y(la));g.lineTo(w-m,Y(la));g.stroke();});
  for(var lo=-180;lo<180;lo+=30){var x=X(lo);g.beginPath();g.moveTo(x,m);g.lineTo(x,h-m);g.stroke();}
  g.fillStyle=U.cssv('--muted');g.font='10.5px '+U.cssv('--font');[-60,-30,0,30,60].forEach(function(la){g.fillText((la>0?'북':la<0?'남':'')+Math.abs(la)+'°',m+3,Y(la)-3);});
  S.paint(g,X,Y,w,h,S);};
Merc.prototype.path=function(lls,color,width,dash){var g=this.cv.getContext('2d'),S=this;g.save();g.strokeStyle=color;g.lineWidth=width||2;g.setLineDash(dash||[]);g.beginPath();var prev=null;
  lls.forEach(function(p){var x=S.X(p[1]),y=S.Y(p[0]);if(prev&&Math.abs(x-prev[0])>S.cv.clientWidth*0.5){g.moveTo(x,y);}else if(prev)g.lineTo(x,y);else g.moveTo(x,y);prev=[x,y];});g.stroke();g.restore();};
Merc.prototype.dot=function(lat,lon,color,lab,shape){var g=this.cv.getContext('2d'),x=this.X(lon),y=this.Y(lat);g.save();g.fillStyle=color;g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();
  if(shape==='d'){g.moveTo(x,y-6);g.lineTo(x+6,y);g.lineTo(x,y+6);g.lineTo(x-6,y);g.closePath();}else g.arc(x,y,5,0,7);g.fill();g.stroke();if(lab)U.label(g,x+(x>this.cv.clientWidth-90?-9:9),y,lab,color,x>this.cv.clientWidth-90?'right':'left');g.restore();};
/* ── 본부 중심 정거 방위 지도(로그 사상) ── */
function aeXY(p0,q){var c=p0,e=C.unit(C.cross([0,0,1],c));if(C.nrm(e)<1e-9)e=[0,1,0];var n=C.cross(c,e),l=C.log(c,q);return [C.dot(l,e)*C.R,C.dot(l,n)*C.R];}
/* ── 연락망 원판 ── */
function drawDisk(cv,T,hyper){var R=U.setup(cv),g=R.g,w=R.w,h=R.h,cx=w/2,cy=h/2,rad=Math.min(w,h)/2-10;
  g.beginPath();g.arc(cx,cy,rad,0,7);g.fillStyle=hyper?'#fbf2f7':'#f6f8fa';g.fill();g.strokeStyle=hyper?'#d9a9c2':'#c9d2dc';g.lineWidth=1.5;g.stroke();
  if(hyper){g.strokeStyle='rgba(196,42,110,.12)';g.lineWidth=1;[1,2,3,4,5,6].forEach(function(k){var r=Math.tanh(k);g.beginPath();g.arc(cx,cy,rad*r,0,7);g.stroke();});}
  var maxD=0;T.forEach(function(n){if(n.dep>maxD)maxD=n.dep;});
  g.lineWidth=maxD>4?.6:1;T.forEach(function(n){if(n.par<0)return;var p=T[n.par];g.strokeStyle='rgba(22,33,43,'+(0.55-0.07*n.dep)+')';g.beginPath();g.moveTo(cx+rad*p.p[0],cy-rad*p.p[1]);g.lineTo(cx+rad*n.p[0],cy-rad*n.p[1]);g.stroke();});
  T.forEach(function(n){var r=Math.max(1.2,5-0.7*n.dep);g.beginPath();g.arc(cx+rad*n.p[0],cy-rad*n.p[1],r,0,7);g.fillStyle=n.dep===0?U.cssv('--c-doc'):n.dep===maxD?(hyper?U.cssv('--c-asst'):U.cssv('--muted')):U.cssv('--terrain');g.fill();});}
/* 이웃 비율: 이웃한 두 끝 대원의 원판 거리 ÷ (둘의 상관까지 갔다 오는 가지 길이) */
function nbRatio(T,hyper){var maxD=0;T.forEach(function(n){if(n.dep>maxD)maxD=n.dep;});var L=T.filter(function(n){return n.dep===maxD;});if(L.length<2)return NaN;
  var a=L[0],b=L[1],d=hyper?C.pdist(a.p,b.p):Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1]);
  function pd(x,y){return hyper?C.pdist(x.p,y.p):Math.hypot(x.p[0]-y.p[0],x.p[1]-y.p[1]);}
  var pa=T[a.par],pb=T[b.par],path=pd(a,pa)+pd(b,pb);if(pa.id!==pb.id)path+=pd(pa,T[pa.par])+pd(pb,T[pb.par]);return d/path;}
return {Globe:Globe,Merc:Merc,aeXY:aeXY,drawDisk:drawDisk,nbRatio:nbRatio,col:col};
})();
