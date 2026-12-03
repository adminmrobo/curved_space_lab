# 지식 그래프·참고문헌·페이지 서지 정의 → kg_0.json / refs_0.json / meta_0.json
# python3 build/kg_defs.py
import json,os
B=os.path.dirname(os.path.abspath(__file__));PG='index'
def N(i,t,ko,en,a,lv,df,fam='geometry',dom=('math','ai')):
    return {"id":i,"type":t,"label":{"ko":ko,"en":en},"page":PG,"anchor":a,"level":lv,"status":"known","confidence":"high","coverage":"explained","family":fam,"domain":list(dom),"match":[],"definition":{"ko":df}}
nodes=[
 N("lab:concept/great-circle","Concept","대원 (공 위의 최단 길)","Great circle","#s1",1,"지구 중심을 지나는 평면으로 자른 가장 큰 원. 그 호가 공 위의 최단 길(측지선)이다. 서울→클리퍼턴 12,115 km."),
 N("lab:concept/rhumb-line","Concept","항정선 (해도 위 직선)","Rhumb line","#s1",1,"메르카토르 해도 위 직선. 방위가 일정하지만 최단은 아니다. 서울→뉴욕에서 대원보다 24% 길다."),
 N("lab:concept/parallel-postulate","Concept","평행선 공준","Parallel postulate","#s1",1,"직선 밖 한 점을 지나 만나지 않는 직선은 하나뿐이라는 유클리드의 다섯째 약속. 공 위에서는 평행선이 없다."),
 N("lab:method/spherical-law-of-cosines","Method","구면 코사인 법칙 (항해 삼각형)","Spherical law of cosines","#s2",2,"cos a = cos b cos c + sin b sin c cos A. 북극·두 지점의 삼각형으로 위도·경도에서 거리를 구한다."),
 N("lab:concept/spherical-excess","Concept","넘친 각 (구면 과잉)","Spherical excess","#s3",2,"공 위 삼각형 각의 합 − 180°. 넓이 = 넘친 각(라디안) × R². 세 섬 삼각형은 59.9°."),
 N("lab:concept/gaussian-curvature","Concept","가우스 곡률","Gaussian curvature","#s4",2,"굽은 정도와 방향. 공 K>0, 평면 0, 말안장 K<0. 원 둘레를 2πr과 비교해 표면 안에서 잰다."),
 N("lab:concept/theorema-egregium","Concept","놀라운 정리 (내재적 곡률)","Theorema Egregium","#s4",2,"곡률은 표면 안의 길이 측정만으로 정해진다(가우스 1827)."),
 N("lab:concept/tangent-plane","Concept","접평면","Tangent plane","#s5",2,"곡면의 한 점에 댄 평평한 판. 그 위의 화살표가 방향과 거리를 나타낸다."),
 N("lab:method/log-exp-map","Method","로그 사상·지수 사상","Logarithmic and exponential maps","#s5",3,"점 ↔ 접평면 화살표를 서로 바꾸는 짝. 본부에서 펼친 지도(정거 방위 도법)가 로그 사상이다."),
 N("lab:concept/parallel-transport-holonomy","Concept","평행 이동과 한 바퀴 어긋남","Parallel transport and holonomy","#s5",3,"화살표를 돌리지 않고 세 섬 둘레를 옮기면 59.9° 돌아온다. 넘친 각과 같다."),
 N("lab:method/riemannian-gradient-descent","Method","리만 경사하강","Riemannian gradient descent","#s6",3,"로그 사상 화살표의 평균 방향으로 지수 사상(리트랙션)을 따라 걷는 최적화."),
 N("lab:concept/frechet-mean","Concept","지구 위 평균 (프레셰 평균)","Fréchet (Karcher) mean","#s6",3,"거리 제곱 합이 가장 작은 곡면 위의 점. 세 섬은 남위 64.92°, 서경 61.74°, 비용 139.0."),
 N("lab:concept/matrix-manifolds","Concept","행렬 다양체 (슈티펠·그라스만·SPD)","Matrix manifolds","#s6",3,"직교·길이·양의 정부호 조건을 만족하는 행렬들이 이루는 굽은 공간. 주성분 분석·뇌파 분류에 쓴다."),
 N("lab:concept/poincare-disk","Concept","푸앵카레 원판","Poincaré disk","#s7",3,"쌍곡 공간을 원판 하나에 그린 지도. 가장자리까지 거리가 끝이 없다."),
 N("lab:method/poincare-embedding","Method","푸앵카레 임베딩","Poincaré embeddings","#s7",3,"계층(나무) 데이터를 쌍곡 공간에 넣어 적은 차원으로 표현하는 방법(Nickel·Kiela 2017)."),
 N("lab:simulation/rescue-route","Simulation","항로 비교 (해도 직선 vs 대원)","Route comparison","#s1",1,"서울 본부에서 세 섬·뉴욕·정반대편까지 두 길을 비교하는 패널."),
 N("lab:simulation/relay-descent","Simulation","중계 비행선 경사하강","Relay airship descent","#s6",3,"보폭을 바꿔 지구 위 평균을 찾는 패널. 보폭 1은 18걸음, 2.1은 수렴하지 않는다."),
 N("lab:simulation/practice-command-room","Simulation","실전 연습장 — 구조 지휘실","Practice: rescue command room","#practice",3,"항로·수색 원·중계 지점 세 장면, 미션 9개."),
 N("lab:simulation/haru-3d-lab","Simulation","하루의 3차원 실험실 (단계마다 좌표 실습)","Haru's 3D coordinate lab","#s1",1,"단계마다 하루가 (x, y, z) 좌표로 시범을 보이고 시아·모아가 숫자를 넣어 따라 하는 실습 7개, 따라 하기 문제 14개."),
 N("lab:method/hyperboloid-model","Method","로런츠(쌍곡면) 모형","Hyperboloid (Lorentz) model","#s7",3,"쌍곡 공간을 3차원 좌표의 쌍곡면 z² − x² − y² = 1 위에 놓는 방법. 거리는 cosh d = z₁z₂ − x₁x₂ − y₁y₂."),
 N("lab:limitation/flat-map-shortest","Limitation","해도 직선은 최단이 아니다","A straight chart line is not the shortest","#s1",1,"메르카토르 해도는 고위도를 늘려 그려 직선이 대원보다 길어진다."),
 N("lab:limitation/coordinate-mean","Limitation","좌표 평균의 함정","Pitfall of coordinate averaging","#duel",2,"위도·경도 평균은 날짜변경선 근처에서 지구 반대편으로 튈 수 있고, 3차원 평균은 땅속에 생긴다."),
 N("lab:limitation/sphere-approximation","Limitation","지구를 공으로 본 근사","Spherical Earth approximation","#s1",1,"실제 지구는 타원체라 거리에 최대 0.5% 안팎의 차이가 생긴다."),
 N("lab:question/coordinate-mean-enough","Question","중계 지점은 위도·경도 평균이면 충분할까?","Is a lat-lon average good enough?","#duel",2,"세 섬 배치에서 32%, 날짜변경선 배치에서 수백 배 손해로 '충분하지 않다'."),
]
E=lambda s,p,o,a:{"s":s,"p":p,"o":o,"anchor":a,"confidence":"high"}
edges=[
 E("lab:concept/great-circle","lab:broader","lab:topic/geodesics","#s1"),
 E("lab:concept/parallel-postulate","lab:broader","lab:topic/non-euclidean-geometry","#s1"),
 E("lab:concept/rhumb-line","lab:contrastsWith","lab:concept/great-circle","#s1"),
 E("lab:concept/rhumb-line","lab:hasLimitation","lab:limitation/flat-map-shortest","#s1"),
 E("lab:concept/great-circle","lab:demonstratedBy","lab:simulation/rescue-route","#s1"),
 E("lab:concept/great-circle","lab:hasLimitation","lab:limitation/sphere-approximation","#s1"),
 E("lab:method/spherical-law-of-cosines","lab:broader","lab:topic/distance-angle","#s2"),
 E("lab:method/spherical-law-of-cosines","lab:prerequisiteOf","lab:concept/spherical-excess","#s3"),
 E("lab:concept/spherical-excess","lab:prerequisiteOf","lab:concept/gaussian-curvature","#s4"),
 E("lab:concept/gaussian-curvature","lab:broader","lab:topic/curvature","#s4"),
 E("lab:concept/theorema-egregium","lab:relatedTo","lab:concept/gaussian-curvature","#s4"),
 E("lab:concept/tangent-plane","lab:broader","lab:topic/tangent-space","#s5"),
 E("lab:method/log-exp-map","lab:relatedTo","lab:concept/tangent-plane","#s5"),
 E("lab:concept/parallel-transport-holonomy","lab:broader","lab:topic/parallel-transport","#s5"),
 E("lab:concept/parallel-transport-holonomy","lab:relatedTo","lab:concept/spherical-excess","#s5"),
 E("lab:method/log-exp-map","lab:prerequisiteOf","lab:method/riemannian-gradient-descent","#s6"),
 E("lab:method/riemannian-gradient-descent","lab:broader","lab:topic/gradient-descent","#s6"),
 E("lab:method/riemannian-gradient-descent","lab:relatedTo","lab:concept/frechet-mean","#s6"),
 E("lab:concept/frechet-mean","lab:demonstratedBy","lab:simulation/relay-descent","#s6"),
 E("lab:concept/matrix-manifolds","lab:broader","lab:topic/manifold","#s6"),
 E("lab:concept/poincare-disk","lab:broader","lab:topic/non-euclidean-geometry","#s7"),
 E("lab:method/poincare-embedding","lab:relatedTo","lab:concept/poincare-disk","#s7"),
 E("lab:method/poincare-embedding","lab:broader","lab:topic/word-embedding","#s7"),
 E("lab:method/log-exp-map","lab:demonstratedBy","lab:simulation/haru-3d-lab","#s5"),
 E("lab:concept/great-circle","lab:demonstratedBy","lab:simulation/haru-3d-lab","#s1"),
 E("lab:method/hyperboloid-model","lab:relatedTo","lab:concept/poincare-disk","#s7"),
 E("lab:method/hyperboloid-model","lab:broader","lab:topic/non-euclidean-geometry","#s7"),
 E("lab:question/coordinate-mean-enough","lab:addressedBy","lab:limitation/coordinate-mean","#duel"),
 E("lab:concept/frechet-mean","lab:contrastsWith","lab:limitation/coordinate-mean","#duel"),
 E("lab:simulation/practice-command-room","lab:raises","lab:question/coordinate-mean-enough","#practice"),
]
kg={"version":"1.3","page":PG,"nodes":nodes,"edges":edges}
def R(i,t,title,auth,yr,role,sup,ver,cb,extra=None,note=None):
    d={"id":i,"type":t,"title":title,"author":auth}
    if yr:d["issued"]={"date-parts":[[yr]]}
    if extra:d.update(extra)
    d["lab"]={"work":"lab:work/"+i,"role":role,"supports":sup,"locs":[],"verified":ver,"checkedBy":cb}
    if note:d["lab"]["note"]=note
    return d
T=lambda a,b,c,d:{"title":a,"author":b,"year":c,"url":d}
refs=[
 R("curved_spaces_infographic","graphic","The Geometry of Curved Spaces — An Unbroken Thread: From Ancient Cartography to Artificial Intelligence",[{"literal":"제작자 미확인"}],None,"background",["lab:concept/great-circle","lab:concept/gaussian-curvature","lab:method/riemannian-gradient-descent","lab:method/poincare-embedding"],T(True,False,False,False),"사용자 제공 인포그래픽 20장에서 옮김. 원 게시처·게시일은 받지 못함",{"accessed":{"date-parts":[[2026,12,3]]}},"순서와 주제만 참고. 원자료 오류 7곳은 페이지 바닥글에 정정 표기"),
 R("cia_factbook_islands","webpage","The World Factbook — Bouvet Island; Clipperton Island; Heard Island and McDonald Islands",[{"literal":"Central Intelligence Agency"}],None,"source",["lab:simulation/rescue-route"],T(True,True,False,True),"좌표·무인도 여부 확인 (2026-12-03)",{"URL":"https://www.cia.gov/the-world-factbook/","accessed":{"date-parts":[[2026,12,3]]}}),
 R("noaa_sarsat","webpage","Cospas-Sarsat System Overview",[{"literal":"NOAA SARSAT"}],None,"source",["lab:method/spherical-law-of-cosines"],T(True,True,False,True),"웹 페이지 확인 (2026-12-03)",{"URL":"https://www.sarsat.noaa.gov/","accessed":{"date-parts":[[2026,12,3]]}}),
 R("gauss1827","book","Disquisitiones generales circa superficies curvas",[{"family":"Gauss","given":"Carl Friedrich"}],1827,"source",["lab:concept/theorema-egregium"],T(True,True,True,False),"서지 정보 확인"),
 R("riemann1854","article","Über die Hypothesen, welche der Geometrie zu Grunde liegen",[{"family":"Riemann","given":"Bernhard"}],1868,"source",["lab:concept/gaussian-curvature"],T(True,True,True,False),"1854년 강연, 1868년 출판",{"container-title":"Abhandlungen der Königlichen Gesellschaft der Wissenschaften zu Göttingen","volume":"13"}),
 R("beltrami1868","article-journal","Saggio di interpretazione della geometria non-euclidea",[{"family":"Beltrami","given":"Eugenio"}],1868,"source",["lab:concept/parallel-postulate"],T(True,True,True,False),"서지 정보 확인",{"container-title":"Giornale di Matematiche","volume":"6"}),
 R("absil2008","book","Optimization Algorithms on Matrix Manifolds",[{"family":"Absil","given":"P.-A."},{"family":"Mahony","given":"Robert"},{"family":"Sepulchre","given":"Rodolphe"}],2008,"source",["lab:method/riemannian-gradient-descent","lab:concept/matrix-manifolds"],T(True,True,True,False),"서지 정보 확인",{"publisher":"Princeton University Press"}),
 R("nickel2017poincare","paper-conference","Poincaré Embeddings for Learning Hierarchical Representations",[{"family":"Nickel","given":"Maximilian"},{"family":"Kiela","given":"Douwe"}],2017,"source",["lab:method/poincare-embedding"],T(True,True,True,True),"서지 정보 확인",{"container-title":"Advances in Neural Information Processing Systems 30","URL":"https://arxiv.org/abs/1705.08039"}),
 R("ganea2018hnn","paper-conference","Hyperbolic Neural Networks",[{"family":"Ganea","given":"Octavian"},{"family":"Bécigneul","given":"Gary"},{"family":"Hofmann","given":"Thomas"}],2018,"source",["lab:method/log-exp-map"],T(True,True,True,True),"서지 정보 확인",{"container-title":"Advances in Neural Information Processing Systems 31","URL":"https://arxiv.org/abs/1805.09112"}),
 R("gu2019mixed","paper-conference","Learning Mixed-Curvature Representations in Product Spaces",[{"family":"Gu","given":"Albert"},{"family":"Sala","given":"Frederic"},{"family":"Gunel","given":"Beliz"},{"family":"Ré","given":"Christopher"}],2019,"source",["lab:concept/gaussian-curvature"],T(True,True,True,False),"서지 정보 확인",{"container-title":"International Conference on Learning Representations (ICLR)"}),
 R("barachant2012","article-journal","Multiclass Brain–Computer Interface Classification by Riemannian Geometry",[{"family":"Barachant","given":"Alexandre"},{"family":"Bonnet","given":"Stéphane"},{"family":"Congedo","given":"Marco"},{"family":"Jutten","given":"Christian"}],2012,"source",["lab:concept/matrix-manifolds"],T(True,True,True,False),"서지 정보 확인",{"container-title":"IEEE Transactions on Biomedical Engineering","volume":"59","issue":"4","page":"920-928"}),
]
meta={"title":"굽은 지구 구조 작전 — 무인도 세 곳의 조난 신호와 최단 거리","series":"굽은 공간 연구실","number":"1",
 "creator":[{"name":"안상선","role":"author","affiliation":"(주)M-Robo"}],"contributor":[{"name":"AI 보조 제작","role":"assistant"}],
 "date":"2026-12-03","version":"1.2","language":["ko"],"license":"","url":"https://adminmrobo.github.io/curved_space_lab/",
 "about":["lab:concept/great-circle","lab:concept/gaussian-curvature","lab:method/riemannian-gradient-descent","lab:method/poincare-embedding"],
 "basedOn":[r["id"] for r in refs],"educationalLevel":"입문","learningResourceType":"interactive explainer","registry":"KG_00_registry 0.2",
 "suggestedCitation":"안상선 (2026). 굽은 지구 구조 작전 — 무인도 세 곳의 조난 신호와 최단 거리. 굽은 공간 연구실 v1.2."}
for n,o in (("kg_0.json",kg),("refs_0.json",refs),("meta_0.json",meta)):
    json.dump(o,open(os.path.join(B,n),"w"),ensure_ascii=False,indent=1)
print(len(nodes),"nodes",len(edges),"edges",len(refs),"refs")
