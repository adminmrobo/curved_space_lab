(function(){
'use strict';
var $=U.$,$$=U.$$,cssv=U.cssv,C=CM,S=C.SPOT;
var V=function(k){return C.v(S[k].lat,S[k].lon);},HQ=V('hq'),ISL=['haru','sia','moa'],P3=ISL.map(V);
var IC={haru:'--i1',sia:'--i2',moa:'--i3'},IN={haru:'부베섬(하루)',sia:'클리퍼턴섬(시아)',moa:'허드섬(모아)'};
function km(x){return Math.round(x).toLocaleString('ko-KR')+' km';}
function f1(x){return x.toFixed(1);}
function fll(p){var l=C.ll(p);return (l[0]<0?'남위 ':'북위 ')+Math.abs(l[0]).toFixed(2)+'°, '+(l[1]<0?'서경 ':'동경 ')+Math.abs(l[1]).toFixed(2)+'°';}
function rng(id,vid,fv,cb){var r=$('#'+id);r.oninput=function(){$('#'+vid).textContent=fv(+r.value);cb(+r.value);};return +r.value;}

/* ── 대사 ── */
var DLG={
 pro:[["doc","doc_e09","새벽 3시예요. 무전기에서 조난 신호가 세 개나 들어왔습니다. 섬 체험 워크숍에 나간 우리 세 사람이에요."],
   ["asst","asst_e24","박사님, 하루예요! 배가 고장 나서 부베섬에 내렸어요. 다친 데는 없어요. 그런데 위치 장치가 꺼졌어요."],
   ["sia","sia_e04","시아예요, 클리퍼턴섬이에요! 산호섬이라 동그래요. 저는 괜찮아요."],
   ["moa","moa_e04","모아예요. 허드섬인데 빙하가 보여요… 근데 저희 셋, 서로 얼마나 떨어져 있는 거예요?"],
   ["robo","robo_e07","걱정 마! 세계 지도에 자만 대면 거리 계산은 1초야."],
   ["fly","fly_e07","잠깐. 지구는 둥근데 지도는 평평하잖아. 그 1초짜리 계산, 맞는지부터 보자."],
   ["x1","x1_e13","저희도 도울게요. 항로는 X1, 통신과 별 관측은 X2, 수색과 중계는 X3가 맡을게요."]],
 map:[["doc","doc_e07","구조 계획을 세우는 데 필요한 질문은 일곱 개예요. 길, 위치와 거리, 넓이, 굽은 정도, 길 알려 주기, 중계 지점, 연락망. 하나씩 풀면 됩니다."],
   ["fly","fly_e10","일곱 질문에 공통으로 흐르는 생각은 하나야. \"평평하다는 약속이 깨진 곳에서 어떻게 잴까.\" 그게 AI가 굽은 공간을 쓰는 이유이기도 하고."]],
 s1a:[["doc","doc_e09","클리퍼턴섬으로 구조선을 보내야 합니다. 해도에 자를 대고 직선을 그으면, 그게 가장 짧은 길일까요?"],
   ["x1","x1_e16","해도는 둥근 지구를 평평하게 펴느라 위로 갈수록 땅을 늘려 그렸어요. 진짜 최단 길은 지구 중심을 지나는 큰 원, 대원을 따라가요."],
   ["sia","sia_e09","(무전) 그럼 저한테 오는 배는 지도에서 휘어진 길로 와요? 왜 돌아서 와요?"],
   ["x1","x1_e13","돌아가는 게 아니라 지름길이라서요. 지도가 늘어나 있어서 휘어 보이는 거예요."]],
 s1t:[["doc","doc_e09","목적지를 하나씩 눌러 두 길이를 비교해 보세요. 차이가 가장 큰 곳은 어디인가요?"],
   ["robo","robo_e16","해도 직선이 언제나 최단이야. 자로 그은 선보다 짧은 길이 어디 있어!"],
   ["fly","fly_e07","그래? \"서울→뉴욕(비교)\"을 눌러 봐. 비행기가 실제로 어디로 가는지도."],
   ["asst","asst_e24","(무전) 해도 직선 13,714 km, 대원 11,052 km! 2,662 km나 차이 나요. 대원은 북위 77° 근처까지 올라가고요."]],
 s1z:[["doc","doc_e16","업무 말로 바꾸면 \"같은 연료로 더 멀리, 같은 거리를 더 빨리\"입니다. 클리퍼턴섬이면 대원으로 가는 것만으로 665 km를 아껴요. 여기서 한 번 멈춰도 괜찮아요. 해도 직선이 최단이 아니라는 건 처음 들으면 다들 놀랍니다."]],
 s2a:[["doc","doc_e09","하루의 위치 장치가 꺼졌어요. 무전만 됩니다. 하루가 어디 있는지 어떻게 알 수 있을까요?"],
   ["x2","x2_e16","별로요! 남반구에서는 하늘의 남극점이 지평선에서 그 자리 위도만큼 떠 있어요. 하루, 남십자자리로 그 점을 찾아 높이를 재 줄래요?"],
   ["asst","asst_e04","(무전) 재 볼게요… 지평선에서 54도쯤이에요!"],
   ["moa","moa_e09","(무전) 위도·경도를 알면 거리는 어떻게 구해요? 이건 어디에 써요?"],
   ["x2","x2_e13","북극을 꼭짓점으로 삼각형을 만들어요. 두 변과 끼인각을 알면 세 번째 변이 나와요. 배·비행기·배달 앱이 매일 쓰는 계산이에요."]],
 s2t:[["doc","doc_e09","섬을 바꾸며 표의 계산을 따라가 보세요. 평면 계산(피타고라스)과는 얼마나 다른가요?"],
   ["robo","robo_e01","위도 차, 경도 차에 111 km를 곱해서 피타고라스! 이게 더 간단하잖아."],
   ["fly","fly_e07","허드섬은 남위 53°야. 거기서도 경도 1°가 111 km일까? 부베섬도 눌러 봐."],
   ["asst","asst_e19","(무전) 부베섬은 평면 계산 17,132 km, 구면 계산 15,422 km예요. 위도가 높을수록 경도 1°가 짧아지는데 평면 계산은 그걸 몰라요."]],
 s2z:[["doc","doc_e16","업무 말로 바꾸면 \"거리표를 만들 때 위도·경도를 평면 모눈처럼 쓰면 안 된다\"입니다. 좁은 동네에서는 괜찮지만, 대륙을 넘는 거리에서는 10% 넘게 틀릴 수 있어요."]],
 s3a:[["doc","doc_e09","세 섬을 꼭짓점으로 수색 구역을 정하려 합니다. 세 각을 더하면 몇 도일까요?"],
   ["x3","x3_e16","학교에서는 180°라고 배웠죠. 그런데 공 위의 삼각형은 각이 더 커져요. 넘친 만큼이 바로 넓이예요."],
   ["sia","sia_e09","(무전) 각도를 알면 넓이를 안다고요? 왜요?"]],
 s3t:[["doc","doc_e09","\"세 섬\"을 눌러 각의 합을 보고, 크기 슬라이더로 삼각형을 가운데로 줄여 보세요. 넘친 각은 어떻게 변하나요?"],
   ["robo","robo_e16","삼각형 각의 합은 언제나 180°야. 교과서에 나와 있다고!"],
   ["fly","fly_e07","그 교과서는 평평한 종이 이야기야. 세 섬 삼각형을 봐."],
   ["asst","asst_e24","(무전) 139.5° + 37.7° + 62.8° = 239.9°! 60°나 넘쳐요. 그런데 크기를 5%로 줄이니까 180.1°로 거의 180°가 돼요."]],
 s3z:[["doc","doc_e16","업무 말로 바꾸면 \"세 섬이 둘러싼 바다는 지구 겉넓이의 8.3%\"입니다. 그리고 작은 구역은 평면처럼 계산해도 된다는 기준도 얻었어요. 넘친 각이 0에 가까우면 평면 계산으로 충분합니다."]],
 s4a:[["doc","doc_e09","우리처럼 지구 밖으로 나갈 수 없는 탐사대가, 땅이 굽었다는 걸 어떻게 알 수 있을까요?"],
   ["fly","fly_e10","원을 그리고 둘레를 재 보면 돼. 반지름에 2π를 곱한 값보다 둘레가 짧으면 공처럼 굽은 거야."],
   ["x3","x3_e13","수색 헬기가 본부 둘레로 원을 그리며 순찰할 거예요. 평면 공식으로 연료를 계산하면 남거나 모자라요."],
   ["moa","moa_e09","(무전) 밖에서 안 보고도 안다는 게 신기해요. 그런데 이게 AI랑 무슨 상관이에요?"],
   ["doc","doc_e07","AI의 데이터 공간에는 \"밖\"이 없어요. 안에서 재는 방법만 쓸 수 있죠. 그래서 이 생각이 중요합니다."]],
 s4t:[["doc","doc_e09","반지름을 100 km에서 6,000 km까지 움직이며 세 둘레를 비교해 보세요."],
   ["robo","robo_e07","반지름 3,000 km면 2πr = 18,850 km. 연료 계획 끝!"],
   ["fly","fly_e07","공 위에서는 몇 km지? 슬라이더를 3,000에 두고 초록 숫자를 봐."],
   ["asst","asst_e19","(무전) 18,161 km라서 689 km 짧아요. 반지름 100 km에서는 셋이 거의 같고, 클수록 벌어져요!"]],
 s4z:[["doc","doc_e16","업무 말로 바꾸면 \"넓은 지역 계획일수록 평면 공식의 오차가 커진다\"입니다. 반지름 3,000 km면 3.7%예요. 곡률은 처음엔 다들 낯설어합니다. 둘레가 덜 늘면 공, 더 늘면 말안장 — 이 한 줄이면 충분해요."]],
 s5a:[["doc","doc_e09","구조선 선장에게 무전으로 길을 알려 줄 때는 \"어느 방향으로 몇 km\"라고 하죠. 이 숫자 두 개로 지구 어디든 보낼 수 있을까요?"],
   ["x1","x1_e16","본부에 평평한 판을 대고, 섬마다 출발 방향과 대원 거리만큼 화살표를 그려요. 그 판이 본부에서 펼친 지도예요."],
   ["moa","moa_e04","(무전) UN 깃발 지도도 그렇게 생겼어요! 가운데에서 펼친 지도."],
   ["x2","x2_e13","맞아요. 화살표대로 대원을 따라가면 섬에 도착하고, 섬에서 거꾸로 화살표를 만들 수도 있어요. 서로 되돌리는 짝이에요."]],
 s5t:[["doc","doc_e09","두 섬을 골라 펼친 지도에서 자로 잰 거리와 실제 거리를 비교해 보세요."],
   ["robo","robo_e16","펼친 지도는 거리가 정확하니까, 섬과 섬 사이도 자로 재면 되지!"],
   ["fly","fly_e07","본부에서 섬까지는 정확해. 섬과 섬 사이도 그럴까? 부베–허드를 눌러 봐."],
   ["asst","asst_e04","(무전) 지도에서는 5,776 km인데 실제는 4,418 km예요. 31% 늘어났어요! 본부에서 멀수록 옆으로 늘어나요."]],
 s5z:[["doc","doc_e16","업무 말로 바꾸면 \"한 점 기준의 화살표는 그 점에서만 정확하다\"입니다. 그래서 한 걸음 가면 판을 새 자리로 옮겨 다시 재요. 이게 다음 단계의 핵심입니다."]],
 s6a:[["doc","doc_e09","세 섬 모두와 무전을 이어 줄 중계 비행선을 띄웁니다. 어디에 띄워야 세 섬에 고루 가까울까요?"],
   ["robo","robo_e07","평균이지! 세 섬 좌표를 더해서 3으로 나누면 끝."],
   ["x3","x3_e16","3차원 좌표를 그냥 평균 내면 지구 속 3,121 km 깊이에 점이 생겨요. 비행선을 땅속에 띄울 순 없죠. 지구 위에서 평균을 내야 해요."],
   ["sia","sia_e09","(무전) 지구 위에서 평균을 어떻게 내요?"],
   ["x3","x3_e13","지금 자리에서 세 섬으로 화살표를 그리고, 화살표들의 평균만큼 지구 위로 걸어요. 그걸 화살표가 0이 될 때까지 되풀이해요."]],
 s6t:[["doc","doc_e09","보폭 1로 \"한 걸음\"을 몇 번 눌러 보세요. 그다음 보폭 2.1로 \"끝까지\"를 눌러 보면요?"],
   ["robo","robo_e16","보폭이 클수록 빨리 도착하지! 2.1이 제일 좋을 거야."],
   ["fly","fly_e07","정말? 2.1로 끝까지 가 봐. 발자국이 어디로 가는지."],
   ["asst","asst_e24","(무전) 보폭 1은 18걸음 만에 도착했는데, 2.1은 500걸음을 가도 못 와요! 2까지는 느려도 도착하고요."]],
 s6z:[["doc","doc_e16","업무 말로 바꾸면 \"평균도 데이터가 사는 공간 위에서 내야 한다\"입니다. 그리고 보폭이 크다고 빠른 게 아니에요. 지나치면 맴돌기만 합니다. 처음엔 다들 \"평균은 그냥 더해서 나누기\"라고 생각해요. 괜찮아요."]],
 s7a:[["doc","doc_e09","한 사람이 세 명에게 연락하면, 여섯 단계 뒤엔 몇 명일까요? 그 사람들을 원판 하나에 고루 놓을 수 있을까요?"],
   ["moa","moa_e04","(구조선 위에서) 3, 9, 27… 여섯 단계면 729명이에요! 원판 가장자리가 꽉 차겠는데요."],
   ["x2","x2_e16","가장자리로 갈수록 자리가 기하급수로 넓어지는 원판이 있어요. 푸앵카레 원판이요. 단계 ④의 말안장 공간을 원판에 그린 지도예요."]],
 s7t:[["doc","doc_e09","연락 단계를 1에서 6까지 올리며 두 원판의 이웃 비율을 비교해 보세요."],
   ["robo","robo_e16","평면 원판도 크게 그리면 다 들어가! 화면을 키우면 되잖아."],
   ["fly","fly_e07","화면을 키워도 비율은 그대로야. 깊이 6에서 비율을 봐."],
   ["asst","asst_e19","(구조선 위에서) 평면은 비율이 점점 0에 가까워지는데, 푸앵카레 원판은 거의 그대로예요!"]],
 s7z:[["doc","doc_e16","업무 말로 바꾸면 \"계층 데이터를 평면에 억지로 넣으면 먼 사이가 가까워 보인다\"입니다. 데이터의 모양에 맞는 공간을 고르는 것, 그게 굽은 공간이 AI에 주는 가장 큰 선물이에요."]],
 duel0:[["doc","doc_e09","비행선 자리를 두고 의견이 갈렸어요. 위도·경도 평균이면 충분할까요?"],
   ["robo","robo_e16","1초면 계산 끝나는 좌표 평균, 조금 덜 정확해도 충분하다고 봐."],
   ["fly","fly_e07","섬 배치를 바꿔도 그럴까? 날짜변경선 근처 섬 세 곳으로도 해 보자."]],
 prac:[["doc","doc_e07","이제 여러분이 구조 지휘관입니다. 항로·수색 원·중계 지점, 세 장면에서 직접 조건을 바꾸고 미션을 풀어 보세요."],
   ["x3","x3_e13","장면마다 미션이 세 개씩 있어요. 직접 조작해야 통과 표시가 켜져요."]],
 outro:[["sia","sia_e01","구조선 왔어요! 지도에서는 휘어 보였는데 정말 지름길로 왔네요."],
   ["moa","moa_e13","저도 탔어요. 비행선 덕분에 무전이 한 번도 안 끊겼어요."],
   ["asst","asst_e16","별로 위도를 잰 것, 평생 기억할 것 같아요. 구면 코사인 법칙도요!"],
   ["robo","robo_e15","…\"해도 직선이 최단\", \"좌표 평균이면 충분\"은 취소할게. 계산 전에 공간부터 확인하기."],
   ["fly","fly_e10","좋은 수정이야. 계산은 1초여도, 가정을 확인하는 건 사람 몫이지."],
   ["doc","doc_e16","오늘 한 일을 한 줄로 말하면, 굽은 곳에서 길이·넓이·평균을 \"안에서\" 잰 거예요. 2,000년 전 별을 보던 사람들의 수학이, 지금은 AI가 데이터의 모양을 지키는 방법이 되었습니다. 다들 무사히 돌아와 줘서 고마워요."]]
};
U.dialogues(DLG);

/* ── 등장인물 ── */
var CAST=[["doc","doc_e07","박사","구조대 지휘. 상황을 묻고, 숫자가 구조에서 무슨 뜻인지 풀어 줘요."],
 ["robo","robo_e07","주판봇","계산 담당. 빠르지만 가끔 평평한 지도를 너무 믿어요."],
 ["fly","fly_e07","초파리 연구원","의심 담당. \"정말? 이걸 눌러 봐\"로 반례를 찾아요."],
 ["x1","x1_e13","미공개 X1 · 리본","항로 담당. 대원과 펼친 지도를 맡아요."],
 ["x2","x2_e13","미공개 X2 · 모자","통신·별 관측 담당. 위치와 거리를 계산해요."],
 ["x3","x3_e13","미공개 X3 · 꼬마","수색·중계 담당. 삼각형 넓이와 비행선 자리를 맡아요."],
 ["asst","asst_e13","조수 하루 · 부베섬","남대서양의 무인도에서 무전으로 수식을 대신 물어봐요."],
 ["sia","sia_e13","인턴 시아 · 클리퍼턴섬","동태평양의 산호섬에서 \"왜?\"를 물어요."],
 ["moa","moa_e13","인턴 모아 · 허드섬","남인도양의 빙하섬에서 \"어디에 써요?\"를 물어요."]];
$('#castgrid').innerHTML=CAST.map(function(c){var cc=c[0].charAt(0)==='x'?'var(--c-x)':'var(--c-'+c[0]+')';return '<div class="castc" style="--cc:'+cc+'"><img src="'+U.spr(c[1])+'" alt="" aria-hidden="true"><div><b>'+c[2]+'</b><p>'+c[3]+'</p></div></div>';}).join('');
U.fillImgs();

/* ── 대체 표지: 픽셀 지구본 (SVG 격자, 대륙은 아주 거칠게 단순화) ── */
(function(){var svg=$('#cover-svg');if(!svg)return;var o=[],W=160,H=90,cx=80,cy=37,r=28;
  function px(x,y,c,w,h){o.push('<rect x="'+x+'" y="'+y+'" width="'+(w||1)+'" height="'+(h||1)+'" fill="'+c+'"/>');}
  px(0,0,'#f4f8fc',160,90);for(var y=0;y<H;y+=6)for(var x=(y/6)%2?3:0;x<W;x+=6)px(x,y,'#dbe6f0');
  px(36,3,'#16243a',88,68);px(36,3,'#5b7fa6',88,1);px(36,70,'#5b7fa6',88,1);px(36,3,'#5b7fa6',1,68);px(123,3,'#5b7fa6',1,68);
  [[40,8],[47,15],[58,6],[105,9],[115,17],[118,40],[42,52],[110,60],[52,63],[100,64],[44,30],[119,28]].forEach(function(z){px(z[0],z[1],'#e8f0ff');});
  var LAND=[[50,60,28,48],[62,100,14,26],[48,10,12,16],[5,20,24,16],[45,-100,20,26],[-15,-60,22,13],[-25,135,9,14],[-80,0,10,180],[72,-40,8,14]];
  function land(p){var l=C.ll(p);for(var i=0;i<LAND.length;i++){var L=LAND[i],dl=Math.abs(((l[1]-L[1]+540)%360)-180);if(Math.pow((l[0]-L[0])/L[2],2)+Math.pow(dl/L[3],2)<1)return true;}return false;}
  var c=C.v(-25,40),e=C.unit(C.cross([0,0,1],c)),n=C.cross(c,e);
  function pr(p){return [Math.round(cx+r*C.dot(p,e)),Math.round(cy-r*C.dot(p,n)),C.dot(p,c)];}
  for(var yy=-r;yy<=r;yy++)for(var xx=-r;xx<=r;xx++){if(xx*xx+yy*yy>r*r)continue;var u=xx/r,w=-yy/r,z=Math.sqrt(Math.max(0,1-u*u-w*w)),p=C.add(C.add(C.mul(e,u),C.mul(n,w)),C.mul(c,z)),lit=(-0.45*u+0.55*w+0.7*z);
    var isl=land(p),col=isl?(lit>0.75?'#9fd08a':lit>0.4?'#7dbb6c':'#5e9a55'):(lit>0.75?'#4f8fcc':lit>0.4?'#3b78b6':'#2b5f96');px(cx+xx,cy+yy,col);}
  for(var lo=-180;lo<180;lo+=30)for(var la=-80;la<=80;la+=4){var q=pr(C.v(la,lo));if(q[2]>0.15)px(q[0],q[1],'rgba(200,225,255,.35)');}
  [-30,0,30].forEach(function(la){for(var lo=-180;lo<180;lo+=3){var q=pr(C.v(la,lo));if(q[2]>0.15)px(q[0],q[1],'rgba(200,225,255,.35)');}});
  function trail(a,b){C.gc(a,b,90).forEach(function(p){var q=pr(p);if(q[2]>0)px(q[0],q[1],'#f1c84a');});}
  trail(V('haru'),V('moa'));trail(V('haru'),V('sia'));trail(V('moa'),V('sia'));
  [['haru','#ff5fa2'],['moa','#ffb347'],['sia','#d9d9e6']].forEach(function(z){var q=pr(V(z[0]));if(q[2]>0){px(q[0]-1,q[1]-1,z[1],3,3);px(q[0],q[1]-4,z[1]);px(q[0],q[1]-6,z[1]);}});
  for(var k=0;k<4;k++){px(20+k*3,12+k,'#f1c84a',2,1);px(138-k*3,12+k,'#f1c84a',2,1);}
  px(0,72,'#e9eef3',160,18);for(var t=0;t<160;t+=8)px(t,72,'#d5dde6',1,18);
  svg.innerHTML=o.join('');})();

/* ── 단계 ①: 해도 직선 vs 대원 ── */
var DEST={haru:[S.haru.lat,S.haru.lon,'부베섬 · 하루'],sia:[S.sia.lat,S.sia.lon,'클리퍼턴섬 · 시아'],moa:[S.moa.lat,S.moa.lon,'허드섬 · 모아'],ny:[40.71,-74.01,'뉴욕(비교)'],anti:[-37.57,-53.02,'본부 정반대편']};
var s1='sia';
var m1=new GD.Merc($('#cv1a'),{paint:function(g,X,Y,w,h,M){var d=DEST[s1];if(s1!=='anti'){M.path(C.rhumbPts(S.hq.lat,S.hq.lon,d[0],d[1],120),cssv('--rl'),2.2,[6,4]);}
  var gcp=s1==='anti'?antiPaths():[C.gc(HQ,C.v(d[0],d[1]),160)];gcp.forEach(function(pp){M.path(pp.map(C.ll),cssv('--gc'),2.4);});
  M.dot(S.hq.lat,S.hq.lon,cssv('--c-doc'),'서울 본부');M.dot(d[0],d[1],s1==='ny'||s1==='anti'?cssv('--muted'):cssv(IC[s1]),d[2],'d');}});
function antiPaths(){var a=C.v(-37.57,-53.02),o=[];[0,60,120,180,240,300].forEach(function(b){var e=C.unit(C.cross([0,0,1],HQ)),n=C.cross(HQ,e),t=b*C.D2R,dir=C.add(C.mul(e,Math.sin(t)),C.mul(n,Math.cos(t)));var pts=[];for(var i=0;i<=120;i++)pts.push(C.exp(HQ,C.mul(dir,Math.PI*i/120*0.999)));o.push(pts);});return o;}
var g1=new GD.Globe($('#cv1b'),{lat0:30,lon0:-170,paint:function(g,P,w,h,G){var d=DEST[s1],q=C.v(d[0],d[1]);
  if(s1!=='anti'){G.line(C.rhumbPts(S.hq.lat,S.hq.lon,d[0],d[1],160).map(function(x){return C.v(x[0],x[1]);}),cssv('--rl'),2.2,[6,4],.25);G.line(C.gc(HQ,q,160),cssv('--gc'),2.6,null,.25);}
  else antiPaths().forEach(function(pp){G.line(pp,cssv('--gc'),2,null,.25);});
  G.dot(HQ,cssv('--c-doc'),5,'서울 본부');G.dot(q,s1==='ny'||s1==='anti'?cssv('--muted'):cssv(IC[s1]),5,d[2],'d');}});
function up1(){var d=DEST[s1],q=C.v(d[0],d[1]),gd=C.dist(HQ,q);
  if(s1==='anti'){$('#m1a').textContent=km(gd);$('#m1b').textContent='방향마다 같음';$('#m1c').textContent='—';$('#m1d').textContent='어느 쪽이든';
    U.ins($('#i1'),[['m','본부의 정반대편은 어느 방향으로 출발해도 대원 길이가 똑같이 '+km(gd)+'입니다. 최단 길이 무수히 많아요. 평면에서는 두 점을 잇는 최단 길이 하나뿐이었죠(원자료 4장: 공 위에서 깨지는 약속).']]);}
  else{var rl=C.rhumb(S.hq.lat,S.hq.lon,d[0],d[1]),mx=Math.max.apply(null,C.gc(HQ,q,300).map(function(p){return C.ll(p)[0];}));
    $('#m1a').textContent=km(gd);$('#m1b').textContent=km(rl);$('#m1c').textContent='+'+(100*(rl/gd-1)).toFixed(1)+'%';$('#m1d').textContent=C.bearing(HQ,q).toFixed(1)+'°';
    U.ins($('#i1'),[['g','대원으로 가면 해도 직선보다 '+km(rl-gd)+' 짧습니다(중심각 '+(gd/C.R*C.R2D).toFixed(2)+'°).'],['a','대원은 가장 북쪽으로 '+(mx>0?'북위 ':'남위 ')+Math.abs(mx).toFixed(1)+'°까지 갑니다. 해도에서는 그래서 휘어 보여요.'+(s1==='moa'?' 허드섬은 거의 남쪽이라 두 길이 비슷합니다(차이 0.3%). 경선을 따라가는 길은 해도 직선과 대원이 같아요.':'')]].concat(s1==='haru'?[['r','서울→부베섬 대원은 중국과 동남아시아 땅 위를 지나 인도양으로 나갑니다. 대원은 "바다만 있다고 볼 때"의 최단 길이고, 실제 구조선은 땅을 피해 바닷길로 갑니다.']]:[]));}
  m1.dirty=true;g1.dirty=true;}
U.btns($('#b1'),[['haru','하루 · 부베섬'],['sia','시아 · 클리퍼턴섬'],['moa','모아 · 허드섬'],['ny','서울→뉴욕(비교)'],['anti','본부 정반대편']],s1,function(k){s1=k;var d=DEST[k];g1.lookAt([HQ,C.v(d[0],d[1])]);if(k==='anti')g1.look(10,-150);up1();});
g1.lookAt([HQ,V('sia')]);up1();

/* ── 단계 ②: 항해 삼각형 ── */
var s2='sia',NP=[0,0,1];
function naive(l1,o1,l2,o2){var dl=Math.abs(o2-o1);if(dl>180)dl=360-dl;return 111.19*Math.hypot(l2-l1,dl);}
var g2=new GD.Globe($('#cv2'),{lat0:40,lon0:-150,paint:function(g,P,w,h,G){var q=V(s2);
  G.line(C.gc(NP,HQ,80),cssv('--c-doc'),2,null,.25);G.line(C.gc(NP,q,80),cssv(IC[s2]),2,null,.25);G.line(C.gc(HQ,q,120),cssv('--gc'),2.8,null,.25);
  G.dot(NP,cssv('--amber'),6,'북극','star');G.dot(HQ,cssv('--c-doc'),5,'서울(b)');G.dot(q,cssv(IC[s2]),5,IN[s2]+'(c)','d');}});
function up2(){var q=S[s2],b=90-S.hq.lat,c=90-q.lat,A=Math.abs(q.lon-S.hq.lon);if(A>180)A=360-A;var r=C.D2R;
  var cb=Math.cos(b*r),cc=Math.cos(c*r),sb=Math.sin(b*r),sc=Math.sin(c*r),cA=Math.cos(A*r),ca=cb*cc+sb*sc*cA,a=Math.acos(ca)*C.R2D,d=Math.acos(ca)*C.R,nv=naive(S.hq.lat,S.hq.lon,q.lat,q.lon);
  $('#m2a').textContent=b.toFixed(2)+'°';$('#m2b').textContent=c.toFixed(2)+'° · '+A.toFixed(2)+'°';$('#m2c').textContent=a.toFixed(2)+'° → '+km(d);$('#m2d').textContent=$('#r2').checked?km(nv)+' ('+(nv>d?'+':'')+(100*(nv/d-1)).toFixed(0)+'%)':'숨김';
  $('#t2').innerHTML='<thead><tr><th>계산 순서</th><th>값</th></tr></thead><tbody>'+
   '<tr><td>cos b · cos c</td><td>'+cb.toFixed(4)+' × '+cc.toFixed(4)+' = '+(cb*cc).toFixed(4)+'</td></tr>'+
   '<tr><td>sin b · sin c · cos A</td><td>'+sb.toFixed(4)+' × '+sc.toFixed(4)+' × '+cA.toFixed(4)+' = '+(sb*sc*cA).toFixed(4)+'</td></tr>'+
   '<tr><td>cos a (두 값의 합)</td><td><b>'+ca.toFixed(4)+'</b></td></tr><tr><td>a (중심각)</td><td>'+a.toFixed(2)+'° = '+(a*r).toFixed(4)+' 라디안</td></tr>'+
   '<tr><td>거리 = 6,371 × a</td><td><b>'+km(d)+'</b></td></tr>'+($('#r2').checked?'<tr><td>평면 계산 111.19 × √(위도 차² + 경도 차²)</td><td>'+km(nv)+'</td></tr>':'')+'</tbody>';
  var lonkm=111.19*Math.cos(q.lat*r);
  U.ins($('#i2'),[['g','북극–서울 '+b.toFixed(2)+'°, 북극–섬 '+c.toFixed(2)+'°, 벌어진 각 '+A.toFixed(2)+'° → 서울–섬 '+a.toFixed(2)+'° = '+km(d)+'.'],
    $('#r2').checked?['r','평면 계산은 '+km(nv)+'로 '+km(Math.abs(nv-d))+' '+(nv>d?'더 길게':'더 짧게')+' 잡았습니다. 이 섬의 위도에서 경도 1°는 '+lonkm.toFixed(0)+' km뿐인데, 평면 계산은 111 km로 봅니다.']:['m','평면 계산을 켜서 비교해 보세요.']]);
  g2.dirty=true;}
U.btns($('#b2'),[['haru','하루 · 부베섬'],['sia','시아 · 클리퍼턴섬'],['moa','모아 · 허드섬']],s2,function(k){s2=k;g2.lookAt([NP,HQ,V(k)]);up2();});
$('#r2').onchange=up2;g2.lookAt([NP,HQ,V('sia')]);up2();

/* ── 단계 ③: 공 위 삼각형 ── */
var TRI={isl:{n:'세 섬',p:P3,l:['부베','클리퍼턴','허드']},oct:{n:'북극·적도 1/8 조각',p:[C.v(90,0),C.v(0,0),C.v(0,90)],l:['북극','적도 0°','적도 90°']},small:{n:'서울 근처 작은 삼각형',p:[C.v(37.57,126.98),C.v(35.18,129.08),C.v(33.5,126.53)],l:['서울','부산','제주']}};
var s3='isl',sc3=1;
function triPts(){var T=TRI[s3].p;if(sc3>=0.999)return T;var m=C.unit(C.add(C.add(T[0],T[1]),T[2]));return T.map(function(p){return C.exp(m,C.mul(C.log(m,p),sc3));});}
var g3=new GD.Globe($('#cv3'),{paint:function(g,P,w,h,G){var T=triPts(),cs=['--i1','--i2','--i3'];
  for(var i=0;i<3;i++)G.line(C.gc(T[i],T[(i+1)%3],120),cssv('--gc'),2.6,null,.25);
  T.forEach(function(p,i){G.dot(p,cssv(s3==='isl'?cs[i]:'--c-doc'),5,TRI[s3].l[i]+(sc3<0.999?'′':''),s3==='isl'?'d':null);});}});
function up3(){var T=triPts(),t=C.tri(T[0],T[1],T[2]),earth=4*Math.PI*C.R*C.R;
  $('#m3a').textContent=t.A.toFixed(1)+'° · '+t.B.toFixed(1)+'° · '+t.C.toFixed(1)+'°';$('#m3b').textContent=t.sum.toFixed(1)+'°';$('#m3c').textContent=t.excess.toFixed(t.excess<1?3:1)+'°';
  $('#m3d').textContent=(t.area/1e4).toLocaleString('ko-KR',{maximumFractionDigits:0})+'만 km² ('+(100*t.area/earth).toFixed(t.area/earth<0.01?3:1)+'%)';
  U.ins($('#i3'),[['a','세 각의 합 '+t.sum.toFixed(1)+'° → 넘친 각 '+t.excess.toFixed(t.excess<1?3:1)+'° = '+(t.excess*C.D2R).toFixed(4)+' 라디안.'],['g','넓이 = '+(t.excess*C.D2R).toFixed(4)+' × 6,371² = '+Math.round(t.area).toLocaleString('ko-KR')+' km². '+(t.excess<0.5?'넘친 각이 거의 0이라 평면 계산으로도 충분한 크기입니다.':'평면 계산으로는 얻을 수 없는 값입니다.')]]);g3.dirty=true;}
U.btns($('#b3'),[['isl','세 섬'],['oct','북극·적도 1/8 조각'],['small','서울 근처 작은 삼각형']],s3,function(k){s3=k;g3.lookAt(TRI[k].p);up3();});
rng('r3','v3',function(v){return Math.round(v*100)+'%';},function(v){sc3=v;up3();});g3.lookAt(P3);up3();

/* ── 단계 ④: 수색 원 둘레 ── */
var r4=3000;
function draw4(){var pts={f:[],s:[],h:[]};for(var r=0;r<=6000;r+=50){pts.f.push([r,C.circle(r,'flat').len/1000]);pts.s.push([r,C.circle(r,'sphere').len/1000]);pts.h.push([r,C.circle(r,'saddle').len/1000]);}
  U.plot($('#cv4'),{xr:[0,6000],yr:[0,50],xt:[0,1000,2000,3000,4000,5000,6000],yt:[0,10,20,30,40,50],xf:function(t){return t.toLocaleString('ko-KR');},xl:'수색 반지름 r (km)',yl:'둘레 (천 km)',
    series:[{pts:pts.h,color:cssv('--rl'),width:2.4,name:'말안장'},{pts:pts.f,color:cssv('--muted'),width:2,dash:[6,4],name:'평면 2πr'},{pts:pts.s,color:cssv('--gc'),width:2.6,name:'공'}],vlines:[{x:r4,color:cssv('--amber'),label:'r = '+r4.toLocaleString('ko-KR')+' km'}],aria:'반지름에 따른 원 둘레: 공은 평면보다 짧고 말안장은 길다'});}
U.reg($('#cv4'),function(dt){if(dt===0||v4.dirty){draw4();v4.dirty=false;}});var v4={dirty:true};
function up4(){var f=C.circle(r4,'flat').len,s=C.circle(r4,'sphere').len,hh=C.circle(r4,'saddle').len;
  $('#m4a').textContent=km(f);$('#m4b').textContent=km(s);$('#m4c').textContent=km(hh);$('#m4d').textContent=km(s-f).replace('-','−')+' ('+(100*(s/f-1)).toFixed(1).replace('-','−')+'%)';
  U.ins($('#i4'),[['g','반지름 '+r4.toLocaleString('ko-KR')+' km 원을 공 위에서 그리면 둘레가 평면보다 '+km(f-s)+' 짧고, 말안장에서는 '+km(hh-f)+' 깁니다.'],
    ['m',r4<=500?'이 정도 반지름에서는 세 둘레가 0.1% 안쪽으로 같습니다. 좁은 곳은 어디서나 거의 평평해 보여요(리만의 "작게 보면 평평").':'반지름이 클수록 차이가 벌어집니다. 차이의 방향(짧음·김)이 곡률의 부호(+·−)를 알려 줍니다.']]);v4.dirty=true;}
rng('r4','v4',function(v){return v.toLocaleString('ko-KR')+' km';},function(v){r4=v;up4();});up4();

/* ── 단계 ⑤: 본부에서 펼친 지도 ── */
var s5='hm';var PAIR={hm:['haru','moa'],hs:['haru','sia'],sm:['sia','moa']};
var cv5=$('#cv5'),v5={dirty:true};
function draw5(){var R=U.setup(cv5),g=R.g,w=R.w,h=R.h,cx=w/2,cy=h/2,rad=Math.min(w,h)/2-12,k=rad/(Math.PI*C.R);
  function XY(p){var a=GD.aeXY(HQ,p);return [cx+a[0]*k,cy-a[1]*k];}
  g.beginPath();g.arc(cx,cy,rad,0,7);g.fillStyle='#eef6fd';g.fill();g.strokeStyle='#9fbcd6';g.stroke();
  g.strokeStyle='rgba(60,100,140,.12)';[5000,10000,15000].forEach(function(d){g.beginPath();g.arc(cx,cy,d*k,0,7);g.stroke();U.label(g,cx+3,cy-d*k+9,(d/1000)+'천 km',cssv('--muted'));});
  g.strokeStyle='rgba(60,100,140,.25)';g.lineWidth=.8;
  function poly(pts){var prev=null;g.beginPath();pts.forEach(function(p){if(C.ang(HQ,p)>Math.PI*0.96){prev=null;return;}var q=XY(p);if(prev&&Math.hypot(q[0]-prev[0],q[1]-prev[1])>rad*0.3){g.moveTo(q[0],q[1]);}else if(prev)g.lineTo(q[0],q[1]);else g.moveTo(q[0],q[1]);prev=q;});g.stroke();}
  [-60,-30,0,30,60].forEach(function(la){var o=[];for(var lo=-180;lo<=180;lo+=3)o.push(C.v(la,lo));poly(o);});
  for(var lo=-180;lo<180;lo+=30){var o=[];for(var la=-88;la<=88;la+=2)o.push(C.v(la,lo));poly(o);}
  var pr=PAIR[s5];
  var a=XY(V(pr[0])),b=XY(V(pr[1]));g.save();g.strokeStyle=cssv('--amber');g.setLineDash([5,4]);g.lineWidth=2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.restore();
  var gcp=C.gc(V(pr[0]),V(pr[1]),120).map(XY);g.strokeStyle=cssv('--gc');g.lineWidth=2.4;g.beginPath();gcp.forEach(function(q,i){i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);});g.stroke();
  ISL.forEach(function(kk){var q=XY(V(kk));U.arrow2(g,cx,cy,q[0],q[1],cssv(IC[kk]),pr.indexOf(kk)>=0?2.6:1.4);g.beginPath();g.arc(q[0],q[1],5,0,7);g.fillStyle=cssv(IC[kk]);g.fill();var ux=q[0]-cx,uy=q[1]-cy,L=Math.hypot(ux,uy)||1,lx=q[0]+ux/L*14+(kk==='haru'?-6:kk==='moa'?6:0),ly=q[1]+uy/L*14+(kk==='haru'?-10:kk==='moa'?10:0);U.label(g,lx,ly,IN[kk],cssv(IC[kk]),ux<0?'right':'left');});
  g.beginPath();g.arc(cx,cy,5,0,7);g.fillStyle=cssv('--c-doc');g.fill();U.label(g,cx+8,cy+12,'서울 본부',cssv('--c-doc'));
  U.label(g,8,12,'북 ↑',cssv('--muted'));}
U.reg(cv5,function(dt){if(dt===0||v5.dirty){draw5();v5.dirty=false;}});
function up5(){var pr=PAIR[s5],a=GD.aeXY(HQ,V(pr[0])),b=GD.aeXY(HQ,V(pr[1])),md=Math.hypot(a[0]-b[0],a[1]-b[1]),td=C.dist(V(pr[0]),V(pr[1]));
  $('#m5a').innerHTML=pr.map(function(k){return IN[k].split('(')[0]+' '+C.bearing(HQ,V(k)).toFixed(1)+'° · '+km(C.dist(HQ,V(k)));}).join('<br>');
  $('#m5b').textContent=km(md);$('#m5c').textContent=km(td);$('#m5d').textContent='×'+(md/td).toFixed(2);
  U.ins($('#i5'),[['g','본부에서 각 섬까지의 화살표(방향·길이)는 정확합니다. 이것이 로그 사상 Log<sub>본부</sub>입니다.'],['r','하지만 펼친 지도에서 자로 잰 섬–섬 거리는 실제 대원 거리의 '+(md/td).toFixed(2)+'배입니다. 본부에서 멀수록 지도가 옆으로 늘어나요.']]);v5.dirty=true;}
U.btns($('#b5'),[['hm','부베–허드'],['hs','부베–클리퍼턴'],['sm','클리퍼턴–허드']],s5,function(k){s5=k;up5();});up5();

/* ── 단계 ⑥: 지구 위 경사하강 ── */
var eta6=1,tr6=[HQ.slice()],cost6=[C.cost(HQ,P3)],done6=false,CH=C.chordMean(P3),LLM=C.llMean(P3.map(C.ll)),LLV=C.v(LLM[0],LLM[1]);
function grad(x){var g=[0,0,0];P3.forEach(function(p){g=C.add(g,C.log(x,p));});return C.mul(g,1/3);}
function step6(){var x=tr6[tr6.length-1],g=grad(x);if(C.nrm(g)<1e-6){done6=true;return false;}var nx=C.unit(C.exp(x,C.mul(g,eta6)));tr6.push(nx);cost6.push(C.cost(nx,P3));return true;}
var g6=new GD.Globe($('#cv6a'),{lat0:-35,lon0:-20,paint:function(g,P,w,h,G){
  ISL.forEach(function(k,i){G.dot(P3[i],cssv(IC[k]),5,IN[k].split('(')[0],'d');});G.dot(HQ,cssv('--c-doc'),4,'본부');
  G.dot(CH.surf,cssv('--amber'),5,null,'t');G.dot(LLV,cssv('--rl'),4.5,null,'s');
  var x=tr6[tr6.length-1];P3.forEach(function(p){G.line(C.gc(x,p,60),'rgba(19,100,154,.25)',1.2,[3,3]);});
  for(var i=1;i<tr6.length;i++)G.line(C.gc(tr6[i-1],tr6[i],30),cssv('--gc'),2,null,.25);
  tr6.forEach(function(p,i){if(i<tr6.length-1)G.dot(p,cssv('--gc'),2.2);});G.dot(x,cssv('--gc'),6.5,'비행선');}});
var cv6b=$('#cv6b'),v6={dirty:true};
U.reg(cv6b,function(dt){if(dt===0||v6.dirty){var n=Math.max(20,cost6.length);U.plot(cv6b,{xr:[0,n],yr:[0,Math.max(520,Math.min(1000,Math.max.apply(null,cost6)*1.05))],xt:[0,Math.round(n/4),Math.round(n/2),Math.round(3*n/4),n],yt:[0,100,200,300,400,500],xl:'걸음 수',yl:'비용',
  series:[{pts:cost6.map(function(c,i){return [i,c];}),color:cssv('--gc'),width:2.4,dots:cost6.length<60?2.5:0}],hlines:[{y:183.91,color:cssv('--rl'),label:'위도·경도 평균 183.9'},{y:139.0,color:cssv('--gfp'),label:'지구 위 평균 139.0',left:true}]});v6.dirty=false;}});
function up6(){var x=tr6[tr6.length-1],g=grad(x),c=cost6[cost6.length-1],gk=C.nrm(g)*C.R;
  $('#m6a').textContent=(tr6.length-1)+'걸음';$('#m6b').textContent=c.toFixed(1);$('#m6c').textContent=fll(x);$('#m6d').textContent=km(gk);
  var it=[];if(tr6.length===1)it.push(['m','본부에서 출발합니다. 옅은 점선이 세 섬으로 향하는 화살표(로그 사상)예요. "한 걸음"을 눌러 보세요.']);
  else if(done6||gk<0.01)it.push(['g',(tr6.length-1)+'걸음 만에 평균 화살표가 0이 되었습니다. 여기가 지구 위 평균('+fll(x)+')이고 비용은 '+c.toFixed(1)+'입니다. 좌표 평균을 끌어올린 ▲(143.1)과 위도·경도 평균 ■(183.9)보다 작아요.']);
  else if(tr6.length>200)it.push(['r',(tr6.length-1)+'걸음째인데도 평균 화살표가 '+km(gk)+'나 남았습니다. 보폭이 너무 커서 평균을 지나치고 맴돌아요. 보폭을 줄여 보세요.']);
  else it.push(['a','지금 비용 '+c.toFixed(1)+', 남은 평균 화살표 '+km(gk)+'. 화살표가 0이 될 때까지 걷습니다.']);
  U.ins($('#i6'),it);if(g6.P&&g6.P(x).z<0.15)g6.lookAt([x].concat(P3),5);g6.dirty=true;v6.dirty=true;}
function reset6(){tr6=[HQ.slice()];cost6=[C.cost(HQ,P3)];done6=false;g6.lookAt([HQ].concat(P3),5);up6();}
U.btns($('#b6'),[[0.5,'0.5'],[1,'1'],[1.5,'1.5'],[2.1,'2.1']],eta6,function(v){eta6=v;reset6();});
$('#b6s').onclick=function(){step6();up6();};$('#b6p').onclick=function(){for(var i=0;i<500&&!done6;i++){if(!step6())break;}up6();};$('#b6r').onclick=reset6;
reset6();

/* ── 단계 ⑦: 연락망 원판 ── */
var d7=4,b7=3;
function up7(){var TE=C.tree(b7,d7,1.5,false),TH=C.tree(b7,d7,1.5,true);GD.drawDisk($('#cv7a'),TE,false);GD.drawDisk($('#cv7b'),TH,true);
  var re=GD.nbRatio(TE,false),rh=GD.nbRatio(TH,true),leaves=Math.pow(b7,d7),tot=(Math.pow(b7,d7+1)-1)/(b7-1);
  $('#m7a').textContent=leaves.toLocaleString('ko-KR')+'명';$('#m7b').textContent=re.toFixed(3);$('#m7c').textContent=rh.toFixed(3);$('#m7d').textContent=tot.toLocaleString('ko-KR')+'명';
  U.ins($('#i7'),[['r','평면 원판: 이웃한 끝 대원이 가지를 따라 잰 거리의 '+(re*100).toFixed(1)+'%만큼만 떨어져 있습니다.'+(d7>=5?' 거의 붙어 있어 먼 사이가 이웃처럼 보여요.':'')],['g','푸앵카레 원판: '+(rh*100).toFixed(0)+'%로, 깊이를 올려도 크게 줄지 않습니다. 그림에서는 가장자리에 몰려 보여도, 가장자리일수록 자가 줄어든 지도라 실제 거리는 넉넉해요.']]);}
U.reg($('#cv7a'),function(dt){if(dt===0)up7();});
rng('r7a','v7a',function(v){return String(v);},function(v){d7=v;up7();});rng('r7b','v7b',function(v){return String(v);},function(v){b7=v;up7();});

/* ── 대결 ── */
var DL=[{n:'이 페이지의 세 섬',P:P3},{n:'날짜변경선 근처 섬 세 곳(예시)',P:[C.v(-17,178),C.v(-14,-172),C.v(-21,-175)]}];
U.Duel({el:'#duel',run:function(){return DL.map(function(d){var lm=C.llMean(d.P.map(C.ll)),lv=C.v(lm[0],lm[1]),K=C.karcher(d.P,d.P[0],1,500,1e-9).x,cl=C.cost(lv,d.P),ck=C.cost(K,d.P);return {n:d.n,lv:lv,K:K,cl:cl,ck:ck,loss:cl/ck-1};});},
  show:function(res,pred){var bad=res.filter(function(r){return r.loss>0.10;}).length;
    $('#d-tbl').innerHTML=res.map(function(r){return '<tr><td>'+r.n+'</td><td>'+fll(r.lv)+' ('+r.cl.toFixed(1)+')</td><td>'+fll(r.K)+' ('+r.ck.toFixed(2)+')</td><td>'+(r.loss>9?'×'+(r.loss+1).toFixed(0):'+'+(100*r.loss).toFixed(0)+'%')+'</td></tr>';}).join('');
    $('#d-vf').textContent='10% 넘는 손해 '+bad+' / '+res.length;$('#d-vr').textContent='충분한 배치 '+(res.length-bad)+' / '+res.length;
    $('#d-bf').style.width=(bad/res.length*100)+'%';$('#d-br').style.width=((res.length-bad)/res.length*100||4)+'%';
    var flyWin=bad>0;U.setMood($('#d-fly'),flyWin?'fly_e12':'fly_e13');U.setMood($('#d-robo'),flyWin?'robo_e15':'robo_e16');
    var t=res[1];
    $('#d-say').innerHTML=[U.say('fly','fly_e12','날짜변경선 근처에서는 동경 178°와 서경 172°를 그냥 평균 내니까 서경 56°가 나왔어. 남아메리카 한가운데야! 실제 평균은 '+fll(t.K)+'로 섬들 바로 옆이고. 세 섬 배치에서도 32% 손해였지.'),
      U.say('robo','robo_e15','…경도는 한 바퀴 돌면 제자리라는 걸 평균이 몰랐구나. "좌표 평균이면 충분"은 취소. "데이터가 사는 공간에서 평균을 낸다"로 고칠게.',true),
      U.say('doc','doc_e16','좋은 수정이에요. 같은 일이 AI에서도 일어나요. 각도·시각(23시와 1시의 평균은 12시가 아니라 0시)·방향 데이터처럼 한 바퀴 돌면 제자리인 값은, 평균도 원이나 공 위에서 내야 합니다.')].join('');
    $('#d-score').textContent='승자: 초파리 연구원 (두 배치 모두 10% 넘는 손해)';
    $('#d-pred').textContent=pred?(pred==='fly'?'예측 적중!':'예측 빗나감 — 날짜변경선이 함정이었어요'):'예측 없이 결과를 봤어요';},
  reset:function(){U.setMood($('#d-fly'),'fly_e07');U.setMood($('#d-robo'),'robo_e16');}});

/* ── 용어·퀴즈 ── */
HL.mountAll();
U.Gloss({
 '대원':['대원 (great circle)','기하','지구 중심을 지나는 평면으로 자른 가장 큰 원. 그 호가 공 위의 최단 길.'],
 '항정선':['항정선 (rhumb line)','항해','방위가 일정한 길. 메르카토르 해도 위의 직선. 최단 길은 아니다.'],
 '중심각':['중심각','기하','지구 중심에서 두 지점을 바라본 각. 거리 = 반지름 × 중심각(라디안).'],
 '넘친 각':['넘친 각 (구면 과잉)','기하','공 위 삼각형의 각의 합 − 180°. 넓이 ÷ R²와 같다.'],
 '곡률':['곡률 (가우스 곡률)','미분기하','굽은 정도와 방향. 공 +, 평면 0, 말안장 −. 표면 안에서 잴 수 있다.'],
 '접평면':['접평면 (접공간)','미분기하','곡면의 한 점에 살짝 댄 평평한 판. 그 위의 화살표가 방향과 거리.'],
 '로그 사상':['로그 사상 (Log map)','미분기하','점을 "한 점에서 어느 쪽으로 얼마나"인 화살표로 바꾼다.'],
 '지수 사상':['지수 사상 (Exp map)','미분기하','화살표 방향으로 화살표 길이만큼 최단 길을 따라 간 점.'],
 '리만 경사하강':['리만 경사하강','최적화','굽은 공간 위에서 기울기 반대 방향으로 걷는 최적화. 걸음마다 곡면 위로 되돌린다.'],
 '푸앵카레 원판':['푸앵카레 원판','쌍곡 기하','쌍곡 공간을 원판 하나에 그린 지도. 가장자리까지의 거리가 끝이 없다.'],
 '다양체':['다양체 (manifold)','미분기하','작게 보면 평평한 공간이 이어 붙어 만든 굽은 공간. 지구 표면이 2차원 다양체.']
},['대원','항정선','넘친 각','곡률','접평면','로그 사상','지수 사상','리만 경사하강','푸앵카레 원판']);
U.Study({quiz:{
 s1:[{q:'해도(메르카토르) 위에 자로 그은 직선 항로에 대해 맞는 것은?',o:['방위는 일정하지만 대원보다 길 수 있다','언제나 가장 짧은 길이다','언제나 대원보다 짧다'],a:0,why:'해도 직선은 항정선입니다. 서울→뉴욕에서 대원보다 24% 깁니다.',hint:'"서울→뉴욕(비교)" 버튼의 두 숫자를 보세요.'},
     {q:'적도 위의 두 배가 나란히 정북쪽으로 출발해 계속 직진(대원)하면?',o:['북극에서 만난다','영원히 만나지 않는다','점점 멀어진다'],a:0,why:'경선은 모두 대원이고 북극에서 모입니다. 공 위에는 평행선이 없어요.',hint:'30초 역사 상자의 마지막 문장.'}],
 s2:[{q:'구면 코사인 법칙에서 A(경도 차)가 0°이면 a는?',o:['b와 c의 차','b와 c의 합','항상 90°'],a:0,why:'cos A = 1이면 cos a = cos(b − c)라서 a = |b − c|. 같은 경선 위 두 지점의 위도 차입니다.',hint:'조수 하루의 마지막 말풍선.'}],
 s3:[{q:'공 위 삼각형의 세 각이 90°, 90°, 90°일 때 넓이는 지구 겉넓이의 얼마?',o:['1/8','1/4','1/2'],a:0,why:'넘친 각 90° = π/2, 넓이 = πR²/2 = 4πR² ÷ 8.',hint:'"북극·적도 1/8 조각" 버튼.'}],
 s4:[{q:'어떤 표면에서 반지름 1,000 km 원의 둘레가 6,400 km였다(2πr = 6,283 km). 이 표면의 곡률은?',o:['음수 (말안장처럼)','양수 (공처럼)','0 (평면)'],a:0,why:'둘레가 평면보다 길면 K < 0입니다.',hint:'"둘레가 덜 늘면 공, 더 늘면 말안장".'}],
 s5:[{q:'본부에서 펼친 지도(로그 사상)에서 정확한 것은?',o:['본부에서 각 지점까지의 방향과 거리','모든 두 지점 사이의 거리','모든 곳의 넓이'],a:0,why:'한 점 기준의 화살표만 정확합니다. 부베–허드는 31% 늘어났어요.',hint:'패널의 "늘어난 정도".'}],
 s6:[{q:'보폭 2.1에서 비행선이 500걸음을 가도 멈추지 않았다. 가장 알맞은 조치는?',o:['보폭을 1 안팎으로 줄인다','보폭을 더 키운다','좌표 평균으로 바꾼다'],a:0,why:'평균을 지나치고 맴도는 신호입니다. 보폭 1은 18걸음이면 도착했어요.',hint:'보폭 버튼을 바꿔 "끝까지"를 눌러 보세요.'},
     {q:'세 섬의 3차원 좌표를 그냥 평균 낸 점의 문제는?',o:['지구 속(3,121 km 깊이)에 생긴다','항상 지구 위 평균과 같다','북극에 생긴다'],a:0,why:'평평한 평균은 공 위에 있지 않습니다. 끌어올려도 최적이 아니에요(143.1 > 139.0).',hint:'X3의 첫 대사.'}],
 s7:[{q:'나무 모양 데이터에 쌍곡 공간이 잘 맞는 이유는?',o:['둘레가 반지름에 대해 지수적으로 늘어 가장자리에 자리가 넉넉하다','계산이 평면보다 쉽다','곡률이 양수라서'],a:0,why:'단계마다 3배씩 느는 대원을 붐비지 않게 놓을 수 있습니다(K < 0).',hint:'"이웃 비율" 두 숫자를 깊이 6에서 비교.'}],
 duel:[{q:'23시와 1시에 일어난 사건 시각의 "평균"으로 알맞은 것은?',o:['0시 (자정)','12시 (정오)','평균을 낼 수 없다'],a:0,why:'시각도 한 바퀴 돌면 제자리인 값입니다. 원 위에서 평균을 내면 0시예요. 그냥 더해 나누면 12시가 나옵니다.',hint:'박사의 마지막 대사.'}]
}});
U.start();
/* 검사용 */
window.__lab={eta:function(v){eta6=v;reset6();for(var i=0;i<500&&!done6;i++){if(!step6())break;}return {steps:tr6.length-1,cost:cost6[cost6.length-1],done:done6};}};
})();
