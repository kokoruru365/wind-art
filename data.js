const $=id=>document.getElementById(id);
const CITIES=[["서울",37.57,126.98],["부산",35.18,129.08],["대구",35.87,128.6],["인천",37.46,126.71],["광주",35.16,126.85],["대전",36.35,127.38],["울산",35.54,129.31],["수원",37.26,127.03],["청주",36.64,127.49],["전주",35.82,127.15],["춘천",37.88,127.73],["강릉",37.75,128.88],["포항",36.02,129.34],["창원",35.23,128.68],["제주",33.5,126.53]];
const DIRS=["북","북동","동","남동","남","남서","서","북서"];
const ARROW=["↓","↙","←","↖","↑","↗","→","↘"];
const dname=d=>DIRS[Math.round(d/45)%8], darrow=d=>ARROW[Math.round(d/45)%8];
const pad=n=>String(n).padStart(2,"0");
// ── 한국어 / English ─────────────────────────────────────
let LANG="ko";try{LANG=localStorage.getItem("fb2_lang")==="en"?"en":"ko";}catch(e){}
const L_=(ko,en)=>LANG==="en"?en:ko;
const CITY_EN=["Seoul","Busan","Daegu","Incheon","Gwangju","Daejeon","Ulsan","Suwon","Cheongju","Jeonju","Chuncheon","Gangneung","Pohang","Changwon","Jeju"];
const DIRS_EN=["north","northeast","east","southeast","south","southwest","west","northwest"];
const cityName=i=>LANG==="en"?CITY_EN[i]:CITIES[i][0];
const dirName=d=>LANG==="en"?DIRS_EN[Math.round(d/45)%8]:DIRS[Math.round(d/45)%8];
const MON_EN=["January","February","March","April","May","June","July","August","September","October","November","December"];
const fmtDate=d=>LANG==="en"?`${MON_EN[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`:`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`;
// ── 태어난 곳: 한반도 지도 (해안선은 단순하게 그린 윤곽)
const KOREA=[[40.10,124.40],[40.45,124.95],[40.90,125.60],[41.40,126.40],[41.75,126.90],[41.60,127.50],[41.45,128.10],[42.00,128.30],[42.45,129.00],[42.45,129.75],[42.95,130.20],[42.30,130.68],[42.25,130.30],[41.78,129.78],[41.20,129.65],[40.67,129.20],[40.46,128.91],[40.10,128.40],[39.85,127.65],[39.55,127.55],[39.15,127.45],[38.95,127.85],[38.62,128.30],[38.20,128.59],[37.77,128.95],[37.52,129.12],[37.45,129.17],[36.99,129.40],[36.41,129.37],[36.03,129.38],[36.08,129.57],[35.80,129.48],[35.50,129.43],[35.30,129.28],[35.10,129.10],[35.05,128.95],[35.08,128.85],[34.85,128.70],[34.84,128.43],[34.97,128.32],[34.75,127.95],[34.74,127.73],[34.55,127.45],[34.70,127.10],[34.45,126.95],[34.32,126.75],[34.30,126.53],[34.55,126.40],[34.79,126.38],[35.00,126.30],[35.28,126.40],[35.60,126.50],[35.97,126.60],[36.08,126.62],[36.33,126.50],[36.55,126.30],[36.75,126.12],[36.98,126.35],[36.95,126.85],[37.15,126.70],[37.45,126.60],[37.70,126.45],[37.75,126.30],[37.85,125.95],[38.03,125.70],[37.90,125.20],[38.10,124.70],[38.40,125.00],[38.72,125.25],[39.20,125.30],[39.62,125.30],[39.75,124.65],[40.10,124.40]];
const JEJU=[[33.52,126.55],[33.47,126.90],[33.38,126.97],[33.25,126.80],[33.22,126.50],[33.25,126.22],[33.35,126.15],[33.45,126.28]];
// ── 세계 지도: 점으로 찍을 대륙 윤곽 (아주 단순하게 그린 [경도, 위도]). 한반도는 위의 KOREA·JEJU를 그대로 씀
const WORLD=(()=>{const EA=[[-10,36],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[8,57],[5,59],[5,62],[14,67],[20,70],[28,71],[40,67],[44,68],[55,70],[68,69],[72,73],[80,73],[90,76],[105,78],[112,74],[130,72],[140,72],[160,70],[170,70],[180,66],[178,62],[164,60],[162,56],[156,51],[156,57],[150,59],[140,59],[135,55],[140,48],[135,43],[131,43]],
  EB=[[122,40.8],[121,39],[118,39],[119,37],[122,37.4],[120,35],[121,32],[122,30],[120,26],[117,23],[111,21],[108,21],[106,18],[109,12],[105,9],[103,10],[100,13],[100,7],[103,1.5],[101,3],[98,8],[98,16],[94,17],[92,22],[88,22],[85,20],[80,15],[78,8],[76,10],[73,18],[72,22],[67,25],[62,25],[57,26],[51,27],[48,30],[50,26],[52,24],[56,24],[59,22],[56,17],[52,16],[45,13],[43,13],[39,21],[35,28],[33,31],[35,36],[30,36],[27,37],[26,40],[23,40],[20,40],[19,42],[13,45],[12,44],[16,41],[18,40],[16,38],[12,38],[10,44],[7,44],[3,43],[3,42],[0,39],[-2,37],[-6,36]],
  KN=KOREA.slice(0,12).reverse().map(([la,lo])=>[lo,la]);   // 한반도 북쪽 경계를 따라 돌아서 한반도는 대륙 윤곽에서 빠짐
  return [EA.concat(KN,EB),
  [[-168,66],[-162,70],[-156,71],[-140,70],[-128,70],[-115,68],[-95,72],[-82,73],[-78,63],[-90,58],[-82,52],[-78,57],[-64,60],[-56,52],[-66,45],[-70,42],[-76,38],[-81,31],[-80,25],[-83,29],[-90,29],[-97,26],[-97,21],[-90,21],[-87,16],[-83,10],[-78,8],[-80,7],[-86,12],[-92,15],[-105,20],[-110,24],[-115,30],[-117,33],[-122,37],[-124,42],[-124,48],[-130,54],[-138,59],[-150,60],[-158,57],[-165,60]],
  [[-55,60],[-44,60],[-20,70],[-18,77],[-30,83],[-60,82],[-72,78],[-58,75],[-52,68]],
  [[-78,8],[-72,12],[-62,11],[-52,5],[-35,-5],[-35,-9],[-39,-15],[-41,-22],[-48,-26],[-53,-34],[-58,-38],[-62,-40],[-65,-45],[-68,-50],[-70,-54],[-74,-52],[-73,-45],[-73,-37],[-71,-30],[-70,-18],[-76,-14],[-81,-6],[-80,-2],[-78,2]],
  [[-17,21],[-16,28],[-10,30],[-6,36],[3,37],[10,37],[11,33],[20,31],[25,32],[32,31],[34,28],[39,21],[43,12],[51,12],[51,10],[44,4],[40,-2],[39,-7],[40,-11],[40,-15],[35,-24],[33,-27],[32,-29],[27,-34],[20,-35],[18,-32],[15,-27],[12,-18],[13,-12],[12,-6],[9,-1],[10,3],[6,4],[-2,5],[-8,4],[-13,8],[-17,13]],
  [[44,-25],[47,-25],[50,-15],[49,-12],[44,-16]],
  [[-5,50],[1,51],[2,53],[-1,55],[-2,58],[-5,58.5],[-6,56],[-3,54.5],[-5,52]],[[-10,52],[-6,52],[-6,55],[-8,55],[-10,54]],[[-24,64],[-13,65],[-15,66.5],[-22,66.5]],
  [[130,31],[131,34],[133,34],[135,34],[137,34.6],[139,35],[141,36],[141,38],[142,40],[141.5,41.5],[140,40],[139.8,38],[138.5,37.5],[137,37],[136,36],[133,35.5],[131,34.5],[130,33],[129.8,32.5]],
  [[140,41.5],[141,42.5],[143,42],[145,43.3],[142,45.5],[141,45],[140,43]],[[142,46],[143.5,46],[143,54],[142,54]],[[120,22],[121,22],[122,25],[121,25.3],[120,23.5]],
  [[120,14],[122,14],[122,18.5],[120.5,18.5]],[[122,7],[126,7],[126,9.5],[123,9]],
  [[95,5.5],[98,4],[104,-2],[106,-6],[104,-5],[100,-1],[96,3]],[[109,1],[111,-3],[116,-4],[119,1],[117,7],[114,4],[110,2]],[[105,-6],[114,-7],[114,-8.5],[106,-7.5]],
  [[131,-1],[138,-1.5],[147,-6],[150,-10],[143,-9],[138,-8],[132,-4]],
  [[114,-22],[114,-26],[115,-34],[118,-35],[124,-33.5],[129,-31.5],[132,-32],[135,-34.5],[138,-35],[140,-38],[146,-39],[150,-37],[153,-31],[153,-25],[149,-20],[146,-18],[145,-14],[142,-10.7],[141,-13],[141,-17],[136,-15],[137,-12],[132,-11],[129,-15],[125,-14],[122,-17],[118,-20]],
  [[172,-34.5],[174,-37],[178,-38],[176,-41.5],[172,-41],[173,-35]],[[167,-46],[171,-44],[174,-41.5],[172,-41],[167,-44.5]],[[-85,22],[-74,20],[-77,21],[-84,23]]];})();
const KPOLY=[KOREA,JEJU].map(p=>p.map(([la,lo])=>[lo,la]));
function inPoly(x,y,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const xi=P[i][0],yi=P[i][1],xj=P[j][0],yj=P[j][1];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c;}return c;}
const WBOX=WORLD.map(P=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;P.forEach(([x,y])=>{a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y);});return [a,b,c,d];});
const isKorea=(lo,la)=>KPOLY.some(P=>inPoly(lo,la,P));
// 대한민국만 (휴전선 아래): 지도에서 대한민국만 진하게 칠할 때 씀
const DMZ=[[124,37.6],[126.1,37.75],[126.7,37.95],[127.1,38.3],[127.8,38.33],[128.35,38.62],[129,38.62]];
function isSouth(lo,la){if(!isKorea(lo,la))return false;for(let i=1;i<DMZ.length;i++){const [x0,y0]=DMZ[i-1],[x1,y1]=DMZ[i];if(lo<=x1||i===DMZ.length-1)return la<y0+(y1-y0)*clamp((lo-x0)/(x1-x0),0,1);}return false;}
function isLand(lo,la){if(isKorea(lo,la))return true;for(let i=0;i<WORLD.length;i++){const b=WBOX[i];if(lo<b[0]||lo>b[1]||la<b[2]||la>b[3])continue;if(inPoly(lo,la,WORLD[i]))return true;}return false;}
// 옛 로마자 표기로 써도 찾게 (Pusan → 부산)
const ALIAS={pusan:"부산",taegu:"대구",inchon:"인천",kwangju:"광주",taejon:"대전",cheju:"제주",chonju:"전주",chongju:"청주",kangnung:"강릉",chunchon:"춘천",kyongju:"경주",kyeongju:"경주",chinju:"진주",kunsan:"군산",iri:"익산",yosu:"여수",masan:"마산",pyeongyang:"평양",keumsan:"금산"};
// [이름, 위도, 경도, 영어]
const PLACES=[["서울",37.57,126.98,"Seoul"],["인천",37.46,126.71,"Incheon"],["수원",37.26,127.03,"Suwon"],["성남",37.42,127.13,"Seongnam"],["의정부",37.74,127.03,"Uijeongbu"],["고양",37.66,126.83,"Goyang"],["안산",37.32,126.83,"Ansan"],["평택",36.99,127.11,"Pyeongtaek"],["이천",37.27,127.44,"Icheon"],["파주",37.76,126.78,"Paju"],["강화",37.75,126.49,"Ganghwa"],
["춘천",37.88,127.73,"Chuncheon"],["원주",37.34,127.92,"Wonju"],["강릉",37.75,128.88,"Gangneung"],["속초",38.21,128.59,"Sokcho"],["동해",37.52,129.11,"Donghae"],["삼척",37.45,129.17,"Samcheok"],["태백",37.16,128.99,"Taebaek"],["철원",38.15,127.31,"Cheorwon"],["홍천",37.70,127.89,"Hongcheon"],["영월",37.18,128.46,"Yeongwol"],
["청주",36.64,127.49,"Cheongju"],["충주",36.99,127.93,"Chungju"],["제천",37.13,128.19,"Jecheon"],["천안",36.81,127.15,"Cheonan"],["공주",36.45,127.12,"Gongju"],["대전",36.35,127.38,"Daejeon"],["보령",36.33,126.61,"Boryeong"],["서산",36.78,126.45,"Seosan"],["논산",36.19,127.10,"Nonsan"],["홍성",36.60,126.66,"Hongseong"],["옥천",36.31,127.57,"Okcheon"],
["전주",35.82,127.15,"Jeonju"],["군산",35.97,126.74,"Gunsan"],["익산",35.95,126.96,"Iksan"],["정읍",35.57,126.86,"Jeongeup"],["남원",35.42,127.39,"Namwon"],["무주",36.01,127.66,"Muju"],["고창",35.44,126.70,"Gochang"],
["광주",35.16,126.85,"Gwangju"],["목포",34.81,126.39,"Mokpo"],["여수",34.76,127.66,"Yeosu"],["순천",34.95,127.49,"Suncheon"],["나주",35.02,126.71,"Naju"],["해남",34.57,126.60,"Haenam"],["강진",34.64,126.77,"Gangjin"],["고흥",34.61,127.28,"Goheung"],["완도",34.31,126.76,"Wando"],["영광",35.28,126.51,"Yeonggwang"],["구례",35.20,127.46,"Gurye"],
["대구",35.87,128.60,"Daegu"],["포항",36.02,129.34,"Pohang"],["경주",35.86,129.22,"Gyeongju"],["안동",36.57,128.73,"Andong"],["구미",36.12,128.34,"Gumi"],["김천",36.14,128.11,"Gimcheon"],["영주",36.81,128.62,"Yeongju"],["상주",36.41,128.16,"Sangju"],["울진",36.99,129.40,"Uljin"],["영덕",36.41,129.37,"Yeongdeok"],["문경",36.59,128.19,"Mungyeong"],["영천",35.97,128.94,"Yeongcheon"],["청송",36.44,129.06,"Cheongsong"],
["부산",35.18,129.08,"Busan"],["울산",35.54,129.31,"Ulsan"],["창원",35.23,128.68,"Changwon"],["마산",35.21,128.57,"Masan"],["진주",35.18,128.11,"Jinju"],["김해",35.23,128.89,"Gimhae"],["통영",34.85,128.43,"Tongyeong"],["거제",34.88,128.62,"Geoje"],["밀양",35.50,128.75,"Miryang"],["거창",35.69,127.91,"Geochang"],["남해",34.84,127.89,"Namhae"],["하동",35.07,127.75,"Hadong"],
["제주",33.50,126.53,"Jeju"],["서귀포",33.25,126.56,"Seogwipo"],["울릉",37.48,130.90,"Ulleung"],
["평양",39.03,125.75,"Pyongyang"],["개성",37.97,126.55,"Kaesong"],["해주",38.04,125.71,"Haeju"],["남포",38.73,125.40,"Nampo"],["사리원",38.51,125.76,"Sariwon"],["원산",39.15,127.44,"Wonsan"],["평강",38.42,127.30,"Pyonggang"],["고성",38.38,128.47,"Goseong"]];
// 지도 위 큰 원: 한반도의 주요 도시 (누르면 바로 고름)
const KBIG=["서울","강릉","대전","광주","대구","부산","제주"];
// 세계의 주요 도시: [이름, 위도, 경도, 영어, 나라, 나라(영어)] · 세계 지도에서 큰 원으로 보이고, 이름으로도 찾을 수 있음
const WPLACES=[["도쿄",35.68,139.69,"Tokyo","일본","Japan"],["베이징",39.90,116.40,"Beijing","중국","China"],["홍콩",22.32,114.17,"Hong Kong","중국","China"],["방콕",13.76,100.50,"Bangkok","태국","Thailand"],
 ["싱가포르",1.35,103.82,"Singapore","싱가포르","Singapore"],["뉴델리",28.61,77.21,"New Delhi","인도","India"],["두바이",25.20,55.27,"Dubai","아랍에미리트","UAE"],["모스크바",55.76,37.62,"Moscow","러시아","Russia"],
 ["런던",51.51,-0.13,"London","영국","UK"],["카이로",30.04,31.24,"Cairo","이집트","Egypt"],["나이로비",-1.29,36.82,"Nairobi","케냐","Kenya"],["뉴욕",40.71,-74.01,"New York","미국","USA"],
 ["로스앤젤레스",34.05,-118.24,"Los Angeles","미국","USA"],["멕시코시티",19.43,-99.13,"Mexico City","멕시코","Mexico"],["상파울루",-23.55,-46.63,"Sao Paulo","브라질","Brazil"],["시드니",-33.87,151.21,"Sydney","호주","Australia"]];
PLACES.push(...WPLACES);
// 시각은 그 자리의 시간으로 (한반도는 서울 시간)
const tzOf=(la,lo)=>la>32&&la<44&&lo>124&&lo<132?"Asia%2FSeoul":"auto";
function kmDist(a,b,c,d){const p=Math.PI/180,x=(d-b)*p*Math.cos((a+c)/2*p),y=(c-a)*p;return 6371*Math.hypot(x,y);}
function placeName(la,lo){let best=PLACES[0],bd=1e9;for(const p of PLACES){const d=kmDist(la,lo,p[1],p[2]);if(d<bd){bd=d;best=p;}}const nm=LANG==="en"?best[3]:best[0];
  if(bd<10)return nm;if(bd<60)return L_(`${nm} 근처`,`near ${nm}`);return L_(`북위 ${la.toFixed(1)}° 동경 ${lo.toFixed(1)}°`,`${la.toFixed(1)}°N ${lo.toFixed(1)}°E`);}
function nearCity(la,lo){let bi=0,bd=1e9;CITIES.forEach((c,i)=>{const d=kmDist(la,lo,c[1],c[2]);if(d<bd){bd=d;bi=i;}});return bi;}
// 64괘 영어: [이름, 뜻, 물음, 맺음말]
const GT_EN={1:["Qian","The sky that never stops","What am I moving for?","The sky never rests, yet never hurries."],
2:["Kun","The earth that receives all","What am I unable to accept?","The earth receives without choosing. Acceptance is a strength too."],
3:["Zhun","The first sprout breaking frozen ground","What is trying to be born now?","Every beginning is unsettled. Unrest is proof of life."],
4:["Meng","Learning in the fog","What do I not yet know?","Learning begins with knowing that you do not know."],
5:["Xu","Clouds waiting for rain","How am I living while I wait?","Waiting is not stopping; it is trusting the time."],
6:["Song","Words at cross purposes","Do I want to be right, or to be close?","Words that try to win push hearts apart."],
7:["Shi","People setting out together","Who walks the same road as me?","Going rightly together lasts longer than being strong alone."],
8:["Bi","Hearts standing side by side","Whom do I lean on, and who leans on me?","Closeness comes from the direction of the heart, not distance."],
9:["Xiao Chu","Clouds before the rain","What am I gathering little by little?","Small things must gather to become rain. Now is the time to gather."],
10:["Lü","Stepping on the tiger's tail","With what kind of step am I passing through?","Care is not fear; it is courtesy."],
11:["Tai","When sky and earth meet","What is meeting what right now?","When above and below turn toward each other, blockage disappears."],
12:["Pi","When nothing passes through","What am I keeping safe in a blocked time?","A blocked time is for guarding what is inside, not forcing it open."],
13:["Tong Ren","Companions met in the open field","With whom am I looking at the same thing?","Shared hearts come from the same direction, not the same place."],
14:["Da You","Abundance like the noon sun","What do my possessions shine on?","The more you have, the more it matters what it lights."],
15:["Qian","A mountain hidden beneath the earth","Before what can I make myself low?","A high mountain is widest when it lies beneath the earth."],
16:["Yu","The thrill of thunder waking the earth","What am I preparing for with excitement?","Joy comes to a heart that has prepared."],
17:["Sui","A heart that follows the flow","What am I following?","To follow is not to lose yourself, but to know the time."],
18:["Gu","Mending what has long decayed","What have I long turned away from?","The courage to look at what has spoiled makes something new."],
19:["Lin","Drawing near","To whom do I want to come closer?","To draw near is not to look down, but to look together."],
20:["Guan","The eye of wind over the earth","How do I look from one step back?","Some things are seen only from afar. So am I."],
21:["Shi He","The resolve to bite through","What is blocking my way?","Bite through what is caught between, and above and below meet."],
22:["Bi","Simple adornment","What is my ground?","Adornment is beautiful when it reveals the ground beneath."],
23:["Bo","When the bark peels away","Who am I when everything is taken away?","Even when all is stripped, one seed remains."],
24:["Fu","The first light returning","What is returning within me?","At the end of the longest night, light returns from below."],
25:["Wu Wang","An unadorned heart","What would I do if I did not calculate?","Done without wanting, work finds its own shape."],
26:["Da Chu","Sky stored within the mountain","What have I been storing up?","What is stored does not vanish. When the time comes, it flows."],
27:["Yi","What nourishes me","What has been nourishing me lately?","What I take in and what I say make me who I am."],
28:["Da Guo","A ridgepole grown too heavy","What would not collapse if I set it down?","What is carried too long will one day bend."],
29:["Kan","Deep water met again and again","What is this difficulty teaching me?","Water flows on only after it has filled the hollow."],
30:["Li","Fire that clings and blazes","On what do I lean to shine?","Fire is bright only when it clings to something. So are people."],
31:["Xian","A heart that feels because it is empty","What moved me today?","Empty your heart, and another heart can enter."],
32:["Heng","A heart that keeps going","What do I want to carry on, even as it changes?","What lasts does so not by staying the same, but by changing and continuing."],
33:["Dun","A step back","What can I protect only by stepping back now?","Retreat is not defeat; it is a way of keeping yourself."],
34:["Da Zhuang","Great rising strength","Where is this strength heading?","The greater the strength, the more it needs the right road to last."],
35:["Jin","The sun rising over the earth","With what light am I moving forward?","To advance is not to get ahead of others, but to light yourself."],
36:["Ming Yi","Light hidden beneath the earth","What am I keeping safe in the dark?","Even in darkness the light does not go out. It only turns inward."],
37:["Jia Ren","The people of the house","What kind of person am I to those close to me?","The wind that blows outward begins with the fire inside the house."],
38:["Kui","Eyes looking different ways","What in another person resembles me?","Different does not mean far."],
39:["Jian","A rough road with bound feet","What is this blockage asking me?","When the road is blocked, you look not at the road but at yourself."],
40:["Xie","Spring when the ice melts","What can I let go of?","To be released is not to forget, but to stop holding on."],
41:["Sun","Lightened by letting go","What could I let go of to feel lighter?","Only in the space you clear does what you need come in."],
42:["Yi","Made rich by giving","What did I add to someone today?","What you give returns in another form."],
43:["Guai","Water over the dike, a decision","What have I hesitated over for so long?","Decision is not a loud cry, but a clear letting go."],
44:["Gou","An unexpected meeting","What came to me today?","Meetings arrive. Whether to welcome them is mine to choose."],
45:["Cui","Gathering at the pond","What do I hold at my center?","Where things gather, there is first a reason to gather."],
46:["Sheng","A tree growing up through the earth","What is growing unseen?","Growth happens without a sound."],
47:["Kun","A pond run dry","On days that feel dried up, what holds me?","When words do not reach, the heart speaks."],
48:["Jing","The well that never runs dry","Where do I go to be filled again?","The well never moves, yet it waters everyone."],
49:["Ge","Change like shedding a skin","What skin must I shed now?","Change earns trust when its time has ripened."],
50:["Ding","A cauldron newly cast","What is being newly made within me?","The old is melted down to cast a new vessel."],
51:["Zhen","Rolling thunder","Where is this shaking waking me to?","Where the shock has passed, laughter remains."],
52:["Gen","The mountain standing still","What should I stop now?","Knowing when to stop is knowing when to go."],
53:["Jian","Advancing slowly","What is good because it is slow?","A tree does not grow in a day. That is why its roots go deep."],
54:["Gui Mei","A place not of my choosing","What can I do in this place?","Even in a place I did not choose, there is a part for me."],
55:["Feng","The full noon","How do I want to enjoy what is full now?","The sun begins to set at its highest. So enjoy the now."],
56:["Lü","The traveler on a strange road","Who do I find myself to be in an unfamiliar place?","When there is nowhere to stay, you come to know yourself better."],
57:["Xun","The wind that seeps in","How do I want to seep in?","The wind does not push; it seeps in and moves things."],
58:["Dui","The pond that laughs together","With whom do I want to share joy?","Two joined ponds never run dry. Neither does joy."],
59:["Huan","Wind scattering over water","What is loosening and flowing away?","Scattering is not an end, but the loosening of what was hard."],
60:["Jie","A joint that cuts just right","What pause do I need right now?","Bamboo grows tall because it has joints."],
61:["Zhong Fu","A true heart, empty within","What do I truly believe in?","Trust stays in a heart that has emptied itself."],
62:["Xiao Guo","A bird flying low","Am I flying too high right now?","Knowing where to land is wiser than flying high."],
63:["Ji Ji","The river already crossed","How do I want to keep what I have achieved?","The moment of completion is when things begin to scatter again."],
64:["Wei Ji","The river not yet crossed","Where I thought it ended, what do I want to begin again?","The end is the first line of what comes next."]};
// 괘 글을 언어에 맞게: {name, ch, title, q, line}
function gtx(n){const T=GT[n]||GT[String(n)];if(!T)return null;const E=GT_EN[n];
  return LANG==="en"&&E?{name:E[0],ch:T[1],title:E[1],q:E[2],line:E[3]}:{name:T[0],ch:T[1],title:T[2],q:T[4],line:T[5]};}

// ── 64괘 (아래 괘 3효, 위 괘 3효 · 아래에서 위로)
const TRI={"111":0,"100":1,"010":2,"001":3,"000":4,"011":5,"101":6,"110":7};
const TRI_NAME=["하늘","우레","물","산","땅","바람","불","못"],TRI_SYM=["☰","☳","☵","☶","☷","☴","☲","☱"];
const KW=[[1,25,6,33,12,44,13,10],[34,51,40,62,16,32,55,54],[5,3,29,39,8,48,63,60],[26,27,4,52,23,18,22,41],[11,24,7,15,2,46,36,19],[9,42,59,53,20,57,37,61],[14,21,64,56,35,50,30,38],[43,17,47,31,45,28,49,58]];
const GUA="중천건 중지곤 수뢰둔 산수몽 수천수 천수송 지수사 수지비 풍천소축 천택리 지천태 천지비 천화동인 화천대유 지산겸 뇌지예 택뢰수 산풍고 지택림 풍지관 화뢰서합 산화비 산지박 지뢰복 천뢰무망 산천대축 산뢰이 택풍대과 중수감 중화리 택산함 뇌풍항 천산돈 뇌천대장 화지진 지화명이 풍화가인 화택규 수산건 뇌수해 산택손 풍뢰익 택천쾌 천풍구 택지췌 지풍승 택수곤 수풍정 택화혁 화풍정 중뢰진 중산간 풍산점 뇌택귀매 뇌화풍 화산려 중풍손 중택태 풍수환 수택절 풍택중부 뇌산소과 수화기제 화수미제".split(" ");
function gua(lines){const lo=TRI[lines.slice(0,3).map(l=>l.yang?1:0).join("")],up=TRI[lines.slice(3,6).map(l=>l.yang?1:0).join("")];const n=KW[up][lo];
  return {n,name:GUA[n-1],ch:String.fromCodePoint(0x4DC0+n-1),up,lo};}

const GT={"1": ["건", "乾", "멈추지 않는 하늘", "힘이 남으면 미뤄 둔 일 하나를 오전에 끝낸다", "나는 무엇을 위해 움직이고 있나요?", "하늘은 쉬지 않지만 서두르지도 않는다."], "2": ["곤", "坤", "모든 것을 받아 내는 땅", "할 일이 많게 느껴지면 하나만 고르고 나머지는 내일로 둔다", "나는 무엇을 받아들이지 못하고 있나요?", "땅은 가리지 않고 받아들인다. 받아들임도 하나의 힘이다."], "3": ["둔", "屯", "언 땅을 뚫는 첫 싹", "막히면 혼자 버티지 말고 한 사람에게 도움을 청한다", "지금 무엇이 태어나려 하나요?", "모든 시작은 어수선하다. 어수선함은 살아 있다는 증거다."], "4": ["몽", "蒙", "안개 속의 배움", "헷갈리면 아는 사람에게 딱 하나만 묻는다", "나는 무엇을 모르고 있나요?", "모른다는 것을 아는 데서 배움이 시작된다."], "5": ["수", "需", "비를 기다리는 구름", "조급해지면 결정을 하루 미루고 먼저 따뜻한 밥을 먹는다", "기다리는 동안 나는 어떻게 지내고 있나요?", "기다림은 멈춤이 아니라 때를 믿는 일이다."], "6": ["송", "訟", "엇갈린 말", "말이 날카로워지면 대답하기 전에 숨을 한 번 쉰다", "나는 옳고 싶은가요, 가까워지고 싶은가요?", "이기려는 말은 마음을 멀게 한다."], "7": ["사", "師", "함께 나서는 사람들", "혼자 다 하려 하지 말고 맡길 일 하나를 정한다", "나는 누구와 같은 길을 가고 있나요?", "혼자 강한 것보다 함께 바르게 가는 것이 오래간다."], "8": ["비", "比", "서로 곁에 서는 마음", "생각나는 사람에게 짧은 안부 하나를 보낸다", "나는 누구에게 기대고, 누가 나에게 기대나요?", "가까움은 거리보다 마음의 방향에서 생긴다."], "9": ["소축", "小畜", "비가 되기 전의 구름", "큰일 대신 오늘 할 수 있는 작은 것 하나만 한다", "내가 조금씩 모으는 것은 무엇인가요?", "작은 것이 모여야 비가 된다. 아직은 모으는 때다."], "10": ["리", "履", "호랑이 꼬리를 밟는 걸음", "어려운 사람 앞에서는 말을 한 박자 늦춘다", "나는 어떤 걸음으로 이 자리를 지나고 있나요?", "조심스러움은 두려움이 아니라 예의다."], "11": ["태", "泰", "하늘과 땅이 통하는 때", "잘 풀리는 날엔 고마운 사람에게 그 마음을 말한다", "지금 무엇과 무엇이 통하고 있나요?", "위와 아래가 서로를 향할 때 막힘이 사라진다."], "12": ["비", "否", "막혀 통하지 않는 때", "말이 안 통하면 오늘은 설득을 쉬고 일찍 잔다", "막힌 시간에 나는 무엇을 지키고 있나요?", "막힌 때는 억지로 열기보다 안을 지키는 때다."], "13": ["동인", "同人", "들판에서 만난 동료", "같은 마음인 사람과 짧게라도 이야기를 나눈다", "나는 누구와 같은 것을 바라보고 있나요?", "같은 마음은 같은 자리가 아니라 같은 방향에서 생긴다."], "14": ["대유", "大有", "한낮의 해처럼 넉넉함", "가진 것 하나를 누군가와 나눈다", "내가 가진 것은 무엇을 비추고 있나요?", "많이 가질수록 그것이 무엇을 비추는지가 중요해진다."], "15": ["겸", "謙", "땅 아래 숨은 산", "내가 한 일을 말하기 전에 남이 한 일을 먼저 알아본다", "나는 무엇 앞에서 낮아질 수 있나요?", "높은 산이 땅 아래 있을 때 가장 넓어진다."], "16": ["예", "豫", "땅을 깨우는 천둥의 설렘", "기다려지는 일 하나를 달력에 적어 둔다", "나는 무엇을 준비하며 설레나요?", "즐거움은 미리 준비한 마음에 찾아온다."], "17": ["수", "隨", "흐름을 따르는 마음", "오늘 하루는 계획보다 몸의 흐름을 따라 본다", "나는 무엇을 따르고 있나요?", "따른다는 것은 나를 잃는 것이 아니라 때를 아는 것이다."], "18": ["고", "蠱", "오래 묵은 것을 고침", "미뤄 둔 정리 하나를 십 분만 한다", "오래 외면해 온 것은 무엇인가요?", "상한 자리를 들여다볼 용기가 새로움을 만든다."], "19": ["림", "臨", "가까이 다가감", "요즘 신경 쓰이는 사람에게 먼저 다가가 묻는다", "누구에게 더 가까이 가고 싶나요?", "다가간다는 것은 내려다보는 것이 아니라 함께 보는 것이다."], "20": ["관", "觀", "땅 위를 지나는 바람의 눈", "창밖이나 하늘을 오 분 동안 가만히 본다", "한 걸음 물러서면 내가 어떻게 보이나요?", "멀리서 보아야 보이는 것이 있다. 나 자신도 그렇다."], "21": ["서합", "噬嗑", "씹어서 끊어 내는 결단", "질질 끄는 일 하나에 오늘 답을 낸다", "나를 가로막고 있는 것은 무엇인가요?", "사이에 낀 것을 씹어 내야 위아래가 맞물린다."], "22": ["비", "賁", "소박한 꾸밈", "책상이나 식탁에 작은 것 하나를 놓아 둔다", "나의 바탕은 무엇인가요?", "꾸밈은 바탕을 드러낼 때 아름답다."], "23": ["박", "剝", "껍질이 벗겨지는 때", "힘이 빠진 날엔 새 일을 시작하지 않고 쉰다", "모두 덜어 내도 남는 나는 누구인가요?", "다 벗겨진 뒤에도 씨앗 하나는 남는다."], "24": ["복", "復", "다시 돌아오는 첫 빛", "작게라도 다시 시작하고 싶은 일을 하나 한다", "내 안에서 무엇이 다시 돌아오고 있나요?", "가장 긴 밤 끝에서 빛은 아래에서부터 돌아온다."], "25": ["무망", "無妄", "꾸밈없는 마음", "오늘은 잘 보이려 하지 말고 있는 그대로 말한다", "계산하지 않은 나는 무엇을 하고 싶나요?", "바라는 것 없이 할 때 일은 제 모습을 찾는다."], "26": ["대축", "大畜", "산 속에 쌓인 하늘", "오늘 배운 것 한 줄을 적어 둔다", "나는 무엇을 쌓아 왔나요?", "쌓인 것은 사라지지 않는다. 때가 오면 흐른다."], "27": ["이", "頤", "나를 기르는 것", "천천히 꼭꼭 씹어 한 끼를 먹는다", "요즘 나를 기르는 것은 무엇인가요?", "무엇을 먹고 무엇을 말하는지가 나를 만든다."], "28": ["대과", "大過", "너무 무거워진 대들보", "짐 하나를 내려놓거나 누군가에게 나눈다", "내려놓아도 무너지지 않는 것은 무엇인가요?", "지나치게 짊어진 것은 언젠가 휘어진다."], "29": ["감", "坎", "거듭 만나는 깊은 물", "힘든 날엔 오늘 할 일을 딱 하나로 줄인다", "이 어려움이 나에게 가르치는 것은 무엇인가요?", "물은 웅덩이를 다 채운 뒤에야 다시 흐른다."], "30": ["리", "離", "붙어서 타오르는 불", "마음이 가는 일에 한 시간을 온전히 쓴다", "나는 무엇에 기대어 빛나나요?", "불은 무언가에 붙어 있어야 밝다. 사람도 그렇다."], "31": ["함", "咸", "비어 있어 느끼는 마음", "끌리는 것이 있으면 이유를 따지기 전에 가까이 가 본다", "오늘 무엇이 나를 움직였나요?", "마음을 비워야 다른 마음이 들어온다."], "32": ["항", "恒", "오래 이어 가는 마음", "매일 하는 작은 습관 하나를 오늘도 한다", "변하면서도 이어 가고 싶은 것은 무엇인가요?", "오래가는 것은 변하지 않아서가 아니라 변하며 이어져서다."], "33": ["둔", "遯", "한 걸음 물러남", "버거운 자리에서는 잠시 빠져나와 혼자 있는다", "지금 물러서야 지킬 수 있는 것은 무엇인가요?", "물러남은 지는 것이 아니라 나를 지키는 방법이다."], "34": ["대장", "大壯", "크게 솟는 힘", "힘이 넘칠 땐 서두르지 말고 한 번 더 확인한다", "이 힘은 어디를 향하고 있나요?", "큰 힘일수록 바른 길 위에서만 오래간다."], "35": ["진", "晉", "땅 위로 떠오르는 해", "오늘 해낸 것을 스스로에게 말해 준다", "나는 어떤 빛으로 나아가고 있나요?", "나아감은 남을 앞서는 것이 아니라 나를 밝히는 것이다."], "36": ["명이", "明夷", "땅 아래 숨은 빛", "지친 날엔 설명하려 애쓰지 말고 조용히 지낸다", "어둠 속에서 나는 무엇을 지키고 있나요?", "어둠 속에서도 빛은 꺼지지 않는다. 안으로 감출 뿐이다."], "37": ["가인", "家人", "집 안의 사람들", "함께 사는 사람과 밥 한 끼를 마주 앉아 먹는다", "가까운 사람에게 나는 어떤 사람인가요?", "바깥으로 부는 바람은 집 안의 불에서 시작된다."], "38": ["규", "睽", "서로 다른 곳을 보는 눈", "생각이 다른 사람에게서 맞는 점 하나를 찾는다", "다른 사람 안에서 나와 닮은 것은 무엇인가요?", "다르다는 것이 멀다는 뜻은 아니다."], "39": ["건", "蹇", "발이 묶인 험한 길", "길이 막히면 돌아갈 길을 하나 더 찾아본다", "이 막힘이 나에게 묻는 것은 무엇인가요?", "길이 막히면 길이 아니라 나를 돌아보게 된다."], "40": ["해", "解", "얼음이 풀리는 봄", "풀린 날엔 마음에 걸렸던 일 하나를 흘려보낸다", "나는 무엇을 놓아줄 수 있나요?", "풀린다는 것은 잊는 것이 아니라 더는 붙잡지 않는 것이다."], "41": ["손", "損", "덜어 내어 가벼워짐", "오늘 하지 않아도 될 일 하나를 지운다", "무엇을 덜어 내면 내가 가벼워질까요?", "덜어 낸 자리에 비로소 필요한 것이 들어온다."], "42": ["익", "益", "더해 주어 넉넉해짐", "누군가에게 도움이 되는 일 하나를 한다", "나는 오늘 무엇을 더해 주었나요?", "나누어 준 것은 다른 모습으로 돌아온다."], "43": ["쾌", "夬", "둑을 넘는 물, 결단", "오래 망설인 일을 오늘은 말로 꺼낸다", "오래 망설여 온 것은 무엇인가요?", "결단은 크게 외치는 것이 아니라 분명하게 내려놓는 것이다."], "44": ["구", "姤", "뜻밖의 만남", "낯선 사람이나 낯선 길에 마음을 조금 연다", "오늘 나에게 찾아온 것은 무엇인가요?", "만남은 찾아오는 것이다. 맞이할지는 내가 정한다."], "45": ["췌", "萃", "연못가에 모여듦", "흩어진 생각을 종이 한 장에 모아 적는다", "나는 무엇을 중심에 두고 있나요?", "무언가 모이는 곳에는 모일 이유가 먼저 있다."], "46": ["승", "升", "땅속에서 자라 오르는 나무", "조금씩 나아지는 일에 오늘도 한 걸음 보탠다", "보이지 않게 자라고 있는 것은 무엇인가요?", "자라는 일은 소리 없이 일어난다."], "47": ["곤", "困", "물이 마른 연못", "말이 통하지 않을 땐 말을 아끼고 몸을 쉰다", "다 말라 버린 것 같은 날, 나를 붙드는 것은 무엇인가요?", "말이 닿지 않을 때에는 마음이 말한다."], "48": ["정", "井", "마르지 않는 우물", "나를 채워 주는 것 하나를 오늘 한다", "나를 다시 채우는 곳은 어디인가요?", "우물은 자리를 옮기지 않아도 모두를 적신다."], "49": ["혁", "革", "허물을 벗는 변화", "바꾸고 싶은 것 하나를 오늘 작게 바꿔 본다", "지금 벗어야 할 허물은 무엇인가요?", "바꾸는 일은 때가 무르익었을 때 믿음을 얻는다."], "50": ["정", "鼎", "새로 짓는 솥", "오래 미룬 것을 새로 정리해 한 그릇으로 담는다", "내 안에서 새로 지어지는 것은 무엇인가요?", "낡은 것을 녹여 새 그릇을 짓는다."], "51": ["진", "震", "울리는 천둥", "놀란 날엔 바로 반응하지 말고 잠시 앉아 숨을 고른다", "이 흔들림이 나를 어디로 깨우나요?", "놀람이 지나간 자리에 웃음이 남는다."], "52": ["간", "艮", "멈춰 선 산", "오늘은 하나를 멈추고 가만히 있는 시간을 갖는다", "지금 멈추어야 할 것은 무엇인가요?", "멈출 때를 아는 것이 갈 때를 아는 것이다."], "53": ["점", "漸", "천천히 나아감", "결과를 서두르지 말고 오늘 할 몫만 한다", "천천히여서 좋은 것은 무엇인가요?", "나무는 하루 만에 자라지 않는다. 그래서 깊이 뿌리내린다."], "54": ["귀매", "歸妹", "뜻대로 되지 않는 자리", "마음과 다른 자리에 있어도 할 수 있는 작은 일을 찾는다", "이 자리에서 나는 무엇을 할 수 있나요?", "내가 고르지 않은 자리에도 내가 할 몫은 있다."], "55": ["풍", "豐", "가득 찬 한낮", "가득한 날엔 지금을 사진이나 글로 남겨 둔다", "지금 가득한 것을 어떻게 누리고 싶나요?", "해는 가장 높을 때 기울기 시작한다. 그러니 지금을 누린다."], "56": ["려", "旅", "낯선 길의 나그네", "익숙한 길 대신 다른 길로 걸어 본다", "낯선 곳에서 발견한 나는 어떤가요?", "머물 곳이 없을 때 나를 더 잘 알게 된다."], "57": ["손", "巽", "스며드는 바람", "하고 싶은 말은 부드럽게 여러 번 나누어 건넨다", "나는 어떻게 스며들고 싶나요?", "바람은 밀지 않고 스며들어 움직인다."], "58": ["태", "兌", "함께 웃는 연못", "좋아하는 사람과 웃을 일을 하나 만든다", "누구와 기쁨을 나누고 싶나요?", "두 연못이 이어지면 마르지 않는다. 기쁨도 그렇다."], "59": ["환", "渙", "물 위로 흩어지는 바람", "굳은 몸을 풀듯 오 분 동안 몸을 움직인다", "무엇이 풀려 흘러가고 있나요?", "흩어짐은 끝이 아니라 굳은 것이 풀리는 일이다."], "60": ["절", "節", "알맞게 끊는 마디", "오늘 쓸 시간과 힘의 한계를 하나 정한다", "지금 나에게 필요한 쉼표는 무엇인가요?", "대나무는 마디가 있어 높이 자란다."], "61": ["중부", "中孚", "속이 비어 참된 마음", "가까운 사람에게 진심 한 줄을 전한다", "나는 무엇을 진심으로 믿고 있나요?", "속을 비운 마음에 믿음이 머문다."], "62": ["소과", "小過", "낮게 나는 새", "큰 결정은 미루고 작은 일만 꼼꼼히 한다", "지금 나는 너무 높이 날고 있지 않나요?", "높이 나는 것보다 내려앉을 곳을 아는 것이 지혜다."], "63": ["기제", "旣濟", "이미 건넌 강", "잘 마친 일을 한 번 더 살피고 마무리한다", "이룬 것을 어떻게 지키고 싶나요?", "다 이룬 때가 다시 흩어지기 시작하는 때다."], "64": ["미제", "未濟", "아직 건너지 않은 강", "끝나지 않은 일을 다음 첫걸음으로 적어 둔다", "끝이라 여긴 자리에서, 무엇을 다시 시작하고 싶나요?", "끝은 다음의 첫 줄이다."]};
const SITE="https://wind-art.vercel.app/";
// ── 화면
async function getJSON(u,ms){const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),ms);try{const r=await fetch(u,{signal:ctl.signal});return await r.json();}finally{clearTimeout(t);}}
function hashDay(date){const d=new Date(date+"T00:00:00");const k=d.getFullYear()*372+d.getMonth()*31+d.getDate();return x=>{x=Math.sin(k+x*12.9898)*43758.5453;return x-Math.floor(x);};}
function birthdayOf(y,m,d){if(m===2&&d===29&&!((y%4===0&&y%100!==0)||y%400===0))d=28;return `${y}-${pad(m)}-${pad(d)}`;}
// ── 바람 기록 저장소 (전시 컴퓨터에 미리 받아 두기) ─────────────
const WY0=1940,WDB="fb_wind_v1";
function wdb(){return new Promise((ok,no)=>{try{const r=indexedDB.open(WDB,1);r.onupgradeneeded=()=>r.result.createObjectStore("y");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);}catch(e){no(e);}});}
async function wget(key){try{const d=await wdb();return await new Promise(ok=>{const q=d.transaction("y").objectStore("y").get(key);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null);});}catch(e){return null;}}
async function wput(key,val){const d=await wdb();return new Promise((ok,no)=>{const t=d.transaction("y","readwrite");t.objectStore("y").put(val,key);t.oncomplete=()=>ok();t.onerror=()=>no(t.error);});}
async function wkeys(){try{const d=await wdb();return await new Promise(ok=>{const q=d.transaction("y").objectStore("y").getAllKeys();q.onsuccess=()=>ok(q.result||[]);q.onerror=()=>ok([]);});}catch(e){return [];}}
const dayIdx=(y,date)=>Math.round((Date.UTC(+date.slice(0,4),+date.slice(5,7)-1,+date.slice(8,10))-Date.UTC(y,0,1))/864e5);
async function fromStore(city,date){const y=+date.slice(0,4),rec=await wget(city+":"+y);if(!rec||date>rec.end)return null;
  const i=dayIdx(y,date),sp=rec.sp,dr=rec.dr;if((i+1)*24>sp.length)return null;const hours=[],dirs=[];
  for(let h=0;h<24;h++){const k=i*24+h;if(sp[k]===255)return null;hours.push(sp[k]/8);dirs.push(dr[k]*360/256);}return {hours,dirs};}
// 한 도시의 한 해를 받아 저장
async function fetchYear(city,y,endISO){const [,lat,lon]=CITIES[city],e=`${y}-12-31`<endISO?`${y}-12-31`:endISO;
  const u=`https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&wind_speed_unit=ms&timezone=Asia%2FSeoul&start_date=${y}-01-01&end_date=${e}&hourly=wind_speed_10m,wind_direction_10m`;
  const r=await fetch(u);if(r.status===429)throw new Error("limit");if(!r.ok)throw new Error("http "+r.status);const j=await r.json();
  const S=j.hourly.wind_speed_10m,D=j.hourly.wind_direction_10m,sp=new Uint8Array(S.length),dr=new Uint8Array(S.length);
  for(let k=0;k<S.length;k++){sp[k]=S[k]==null?255:Math.min(254,Math.round(S[k]*8));dr[k]=D[k]==null?0:Math.round(D[k]/360*256)%256;}
  await wput(city+":"+y,{sp,dr,end:e});}
// 준비 화면: index.html#prepare
async function prepareWind(){const box=document.createElement("div");box.id="prep";
  box.style.cssText="position:fixed;inset:0;z-index:99;background:#000;color:#f2f2f0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;font-family:'Noto Sans KR',sans-serif;text-align:center;padding:24px";
  box.innerHTML=`<div style="font:300 30px 'Noto Serif KR',serif">바람 기록 준비</div>
  <div style="color:#aaa;font-size:15px;line-height:1.8">15개 도시의 1940년부터 지금까지 시간별 바람 기록을 이 기기에 저장합니다.<br>인터넷이 연결된 상태에서 한 번만 하면, 전시장에 인터넷이 없어도 실제 바람이 나옵니다.<br>약 1시간 30분이 걸립니다. 창을 닫아도 다음에 열면 이어서 받습니다.</div>
  <div style="width:min(560px,80vw);height:6px;background:#222"><div id="pbar" style="height:100%;width:0;background:#f2f2f0"></div></div>
  <div id="ptxt" style="font-size:14px;color:#ccc">확인 중…</div>
  <button id="pgo" style="background:#f2f2f0;color:#000;border:0;padding:14px 34px;font-size:15px;cursor:pointer">받기 시작</button>
  <p style="color:#777;font-size:13px;line-height:1.7;max-width:560px">아이패드: 홈 화면 아이콘으로 연 작품 안에서 받아야 그 아이콘에 저장됩니다. 받는 동안 화면을 켜 두고 충전기를 꽂아 두세요.</p><a href="index.html" style="color:#888;font-size:13px">작품으로 돌아가기</a>`;
  document.body.appendChild(box);
  const endISO=new Date(Date.now()-8*864e5).toISOString().slice(0,10),Y1=+endISO.slice(0,4),jobs=[];
  const years=[];for(let y=1960;y<=2005;y++)years.push(y);for(let y=2006;y<=Y1;y++)years.push(y);for(let y=1959;y>=WY0;y--)years.push(y);
  years.forEach(y=>CITIES.forEach((_,c)=>jobs.push([c,y])));
  const have=new Set(await wkeys()),cur=`${Y1}`;const todo=jobs.filter(([c,y])=>!have.has(c+":"+y)||y===Y1);
  const P=document.getElementById("ptxt"),bar=document.getElementById("pbar"),go=document.getElementById("pgo");
  const show=d=>{const done=jobs.length-todo.length+d;bar.style.width=(done/jobs.length*100)+"%";const left=Math.ceil((todo.length-d)*4/60);
    P.textContent=done>=jobs.length?`완료 · ${jobs.length}개 모두 저장되었습니다. 이제 인터넷이 없어도 됩니다.`:`${done} / ${jobs.length} 저장됨 · 남은 시간 약 ${left}분`;};
  show(0);if(!todo.length){go.style.display="none";return;}
  go.onclick=async()=>{go.disabled=true;go.textContent="받는 중…";let d=0;
    for(const [c,y] of todo){let tries=0;
      for(;;){try{await fetchYear(c,y,endISO);break;}catch(e){tries++;P.textContent=e.message==="limit"?"요청이 많아 1분 쉬었다가 이어서 받습니다…":`연결을 다시 시도합니다 (${CITIES[c][0]} ${y})`;
          await new Promise(r=>setTimeout(r,e.message==="limit"?65000:Math.min(60000,5000*tries)));}}
      d++;show(d);await new Promise(r=>setTimeout(r,4000));}
    go.style.display="none";};}
if(location.hash==="#prepare")addEventListener("load",()=>prepareWind());

async function loadBirth(date,pl,withYears){
  if(typeof pl==="number")pl={name:cityName(pl),lat:CITIES[pl][1],lon:CITIES[pl][2]};
  const lat=+pl.lat,lon=+pl.lon,city=nearCity(lat,lon);
  const b={city:pl.name,ci:city,lat,lon,date,speed:0,dir:0,temp:null,hours:null,dirs:null,real:false};
  const base=`https://archive-api.open-meteo.com/v1/archive?latitude=${lat.toFixed(3)}&longitude=${lon.toFixed(3)}&wind_speed_unit=ms&timezone=${tzOf(lat,lon)}`;
  const end=new Date(Date.now()-7*864e5).toISOString().slice(0,10);
  const jobs=[getJSON(`${base}&start_date=${date}&end_date=${date}&hourly=wind_speed_10m,wind_direction_10m,temperature_2m`,7000)];
  if(withYears)jobs.push(getJSON(`${base}&start_date=${date}&end_date=${end}&daily=wind_speed_10m_max`,12000));
  jobs.forEach(j=>j.catch(()=>{}));
  const res=await Promise.allSettled(jobs);
  // 학회장처럼 와이파이가 붐빌 때: 그날 바람을 못 받았으면 1.5초 쉬고 한 번 더
  if(res[0].status!=="fulfilled"||!(res[0].value&&res[0].value.hourly)){await new Promise(r=>setTimeout(r,1500));
    try{res[0]={status:"fulfilled",value:await getJSON(`${base}&start_date=${date}&end_date=${date}&hourly=wind_speed_10m,wind_direction_10m,temperature_2m`,8000)};}catch(e){}}
  // 짚은 자리의 그날 바람 (인터넷)
  try{const j=res[0].value;const sp=j.hourly.wind_speed_10m;
    if(sp&&sp.length>=24&&sp.filter(v=>v!=null).length>=12){b.hours=sp.slice(0,24);b.dirs=j.hourly.wind_direction_10m.slice(0,24);b.speed=b.hours.reduce((a,c)=>a+c,0)/24;
      let sx=0,sy=0;b.dirs.forEach(d=>{sx+=Math.sin(d*Math.PI/180);sy+=Math.cos(d*Math.PI/180);});b.dir=(Math.atan2(sx,sy)*180/Math.PI+360)%360;
      b.temps=j.hourly.temperature_2m.slice(0,24);b.temp=b.temps.reduce((a,c)=>a+c,0)/24;b.real=true;}}catch(e){}
  // 인터넷이 없으면: 미리 받아 둔 가장 가까운 도시의 기록
  if(!b.real&&kmDist(lat,lon,CITIES[city][1],CITIES[city][2])<400){const st=await fromStore(city,date);
    if(st){b.hours=st.hours;b.dirs=st.dirs;b.speed=b.hours.reduce((a,c)=>a+c,0)/24;let sx=0,sy=0;b.dirs.forEach(d=>{sx+=Math.sin(d*Math.PI/180);sy+=Math.cos(d*Math.PI/180);});
      b.dir=(Math.atan2(sx,sy)*180/Math.PI+360)%360;b.temps=null;b.real=true;b.stored=true;b.storeCity=cityName(city);}}
  if(!b.real){const h=hashDay(date);b.speed=1.5+h(1)*5;b.dir=Math.floor(h(2)*360);
    b.hours=Array.from({length:24},(_,i)=>Math.max(.2,b.speed*(.55+.5*Math.sin(i/24*6.28-1.9)+.35*h(i+3))));
    b.dirs=b.hours.map((_,i)=>(b.dir+40*Math.sin(i/5+h(4)*6))%360);b.temps=null;}
  // 생일마다의 바람 → 나이테
  const [Y,M,D]=date.split("-").map(Number),rings=[];let ringsReal=false;
  if(withYears){
    try{const j=res[1].value;const idx={};j.daily.time.forEach((t,i)=>idx[t]=j.daily.wind_speed_10m_max[i]);
      for(let y=Y;;y++){const s=birthdayOf(y,M,D);if(s>end)break;if(idx[s]!=null)rings.push({year:y,speed:idx[s]});}
      ringsReal=rings.length>0;}catch(e){}
    if(!ringsReal){rings.length=0;const nowY=new Date().getFullYear();
      for(let y=Y;y<=nowY;y++){const s=birthdayOf(y,M,D);if(s>end)break;const h=hashDay(s);rings.push({year:y,speed:2+h(1)*7});}}
  }
  // 빠진 값(null)이 있으면 평균으로 채운다
  const fix=(a,def)=>{const ok=a.filter(v=>isFinite(v));const m=ok.length?ok.reduce((x,y)=>x+y,0)/ok.length:def;return a.map(v=>isFinite(v)?v:m);};
  b.hours=fix(b.hours,3);b.dirs=fix(b.dirs,0);if(b.temps)b.temps=fix(b.temps,0);if(!isFinite(b.speed))b.speed=3;if(!isFinite(b.dir))b.dir=0;
  b.ringsReal=ringsReal;return {b,rings:rings.filter(r=>isFinite(r.speed))};
}

// ── 오늘 같은 자리의 바람 (태어난 날과 견주기)
// 인터넷이 되면 오늘 24시간(아직 오지 않은 시간은 예보), 안 되면 미리 받아 둔 가장 가까운 도시의 가장 최근 기록.
// 둘 다 없으면 null: 오늘의 바람은 지어내지 않음
function meanDir(ds){let sx=0,sy=0;ds.forEach(d=>{sx+=Math.sin(d*Math.PI/180);sy+=Math.cos(d*Math.PI/180);});return (Math.atan2(sx,sy)*180/Math.PI+360)%360;}
async function loadToday(pl){const lat=+pl.lat,lon=+pl.lon,isoOf=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const fill=a=>{const ok=a.filter(v=>isFinite(v));const m=ok.length?ok.reduce((x,y)=>x+y,0)/ok.length:0;return a.map(v=>isFinite(v)?+v:m);};
  const mk=(hours,dirs,date,src,storeCity)=>({date,hours,dirs,speed:hours.reduce((a,c)=>a+c,0)/hours.length,dir:meanDir(dirs),src,storeCity});
  try{const j=await getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(3)}&longitude=${lon.toFixed(3)}&wind_speed_unit=ms&timezone=${tzOf(lat,lon)}&forecast_days=1&hourly=wind_speed_10m,wind_direction_10m`,7000);
    const sp=j.hourly.wind_speed_10m;if(sp&&sp.length>=24&&sp.filter(v=>v!=null).length>=12)return mk(fill(sp.slice(0,24)),fill(j.hourly.wind_direction_10m.slice(0,24)),j.hourly.time[0].slice(0,10),"live");}catch(e){}
  const city=nearCity(lat,lon);if(kmDist(lat,lon,CITIES[city][1],CITIES[city][2])>=400)return null;   // 먼 나라는 한국 기록으로 대신하지 않음
  for(let back=8;back<=40;back++){const s=isoOf(new Date(Date.now()-back*864e5)),st=await fromStore(city,s);if(st)return mk(st.hours,st.dirs,s,"stored",cityName(city));}
  return null;}

// ── 소리 (모두 합성 · 녹음 없음) ─────────────────────────
// 바람: 낮은 바람 + 높은 바람결 + 좌우로 흔들림 · 숨: 공기 소리가 숨 세기를 따라감
// 괘의 줄: 양은 길게 한 번, 음은 짧게 두 번 · 빈자리가 닫힐 때 고요 · 별: 여섯 줄의 소리가 함께
let ac=null,master=null,windGain=null,windFilt=null,soundOn=true,rev=null,lowG=null,breathG=null,breathF=null,droneG=null;
let CONV=null;
const BUILD="fb-ipad-57";   // 관리 화면에 보이는 버전 (sw.js의 V와 같게)
function initAudio(){
  if(ac)return;try{const AC=window.AudioContext||window.webkitAudioContext;try{ac=new AC({latencyHint:"playback"});}catch(e2){ac=new AC();};}catch(e){return;}
  buildAudio();}
// 소리 재료와 연결을 지금의 ac 위에 만듦 (처음 한 번, 그리고 마이크를 연 뒤 한 번 더)
function buildAudio(){
  const comp=ac.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=3;comp.connect(ac.destination);
  master=ac.createGain();master.gain.value=soundOn?.7:0;master.connect(comp);
  // 공간의 울림
  const rl=Math.round(ac.sampleRate*2.2),ir=ac.createBuffer(2,rl,ac.sampleRate);
  for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<rl;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/rl,3.2);}
  const conv=ac.createConvolver();conv.buffer=ir;CONV=conv;rev=ac.createGain();rev.gain.value=.5;rev.connect(conv);conv.connect(master);
  // 바람 재료: 좌우가 다른 부드러운 소음
  const len=ac.sampleRate*4,buf=ac.createBuffer(2,len,ac.sampleRate);
  for(let c=0;c<2;c++){const d=buf.getChannelData(c);let l=0;for(let i=0;i<len;i++){l=l*.97+(Math.random()*2-1)*.03;d[i]=l*6;}}
  const src=(off)=>{const n=ac.createBufferSource();n.buffer=buf;n.loop=true;n.start(0,off);return n;};
  windGain=ac.createGain();windGain.gain.value=0;
  const pan=ac.createStereoPanner?ac.createStereoPanner():null;
  if(pan){windGain.connect(pan);pan.connect(master);pan.connect(rev);const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=.06;lg.gain.value=.45;lfo.connect(lg);lg.connect(pan.pan);lfo.start();}
  else{windGain.connect(master);windGain.connect(rev);}
  // 높은 바람결 (세기에 따라 음높이가 움직임)
  windFilt=ac.createBiquadFilter();windFilt.type="bandpass";windFilt.Q.value=.8;windFilt.frequency.value=400;src(0).connect(windFilt);windFilt.connect(windGain);
  // 낮은 바람
  const lp=ac.createBiquadFilter();lp.type="lowpass";lp.frequency.value=260;lowG=ac.createGain();lowG.gain.value=.9;src(1.7).connect(lp);lp.connect(lowG);lowG.connect(windGain);
  // 돌풍: 느린 흔들림 두 개
  [[.11,.25],[.043,.35]].forEach(([f,a])=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=a;o.connect(g);g.connect(lowG.gain);o.start();});
  // 숨의 공기 소리
  breathF=ac.createBiquadFilter();breathF.type="bandpass";breathF.Q.value=.7;breathF.frequency.value=700;breathG=ac.createGain();breathG.gain.value=0;
  src(2.9).connect(breathF);breathF.connect(breathG);breathG.connect(master);breathG.connect(rev);
  // 숨 쉬는 동안 아주 낮게 깔리는 울림
  droneG=ac.createGain();droneG.gain.value=0;droneG.connect(master);droneG.connect(rev);
  [110,164.8,220.4].forEach((f,i)=>{const o=ac.createOscillator();o.type="sine";o.frequency.value=f;const g=ac.createGain();g.gain.value=[.6,.35,.2][i];o.connect(g);g.connect(droneG);o.start();});
}
// ── 소리 듣는 선풍기 모빌: 귀에 거의 안 들리는 높은 소리 두 개를 냄
//   기준음(늘 같은 크기) + 세기음(바람이 셀수록 커짐). 모빌의 아두이노가 두 소리의 비율을 읽어 선풍기 세기로 바꿈
//   (비율을 쓰므로 모빌까지의 거리나 아이패드 소리 크기가 달라도 같은 세기로 읽힘). "소리 끔"이어도 선풍기 신호는 나감
const FAN_BANDS={high:[17000,18000],mid:[14000,15000]};let fanR=null,fanL=null,fanRG=null,fanLG=null,fanTestEnd=0;
function fanSet(L){if(!ac)return;const on=(!!CFG.fan||performance.now()<fanTestEnd)&&!(mode==="mic"&&(S==="breath"||S==="say2")),t=ac.currentTime;   // 마이크로 숨 쉬는 동안은 선풍기 신호음도 끔
  if(!on){if(fanRG){fanRG.gain.setTargetAtTime(0,t,.1);fanLG.gain.setTargetAtTime(0,t,.1);}return;}
  if(!fanR){const mk=()=>{const o=ac.createOscillator(),g=ac.createGain();o.type="sine";g.gain.value=0;o.connect(g);g.connect(ac.destination);o.start();return [o,g];};[fanR,fanRG]=mk();[fanL,fanLG]=mk();}
  const [fr,fl]=FAN_BANDS[CFG.fanBand]||FAN_BANDS.high,v=Math.max(.02,Math.min(1,+CFG.fanVol||.3))*.5;
  if(fanR.frequency.value!==fr){fanR.frequency.value=fr;fanL.frequency.value=fl;}
  fanRG.gain.setTargetAtTime(v,t,.1);fanLG.gain.setTargetAtTime(v*Math.max(0,Math.min(1,L)),t,.25);}
// ── 휴대폰에서 소리 깨우기 (아이폰 무음 스위치·잠든 소리 장치 대비)
let unlockEl=null;
function silentWav(){const n=800,b=new Uint8Array(44+n),v=new DataView(b.buffer),w=(o,t)=>[...t].forEach((c,i)=>b[o+i]=c.charCodeAt(0));
  w(0,"RIFF");v.setUint32(4,36+n,true);w(8,"WAVE");w(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,"data");v.setUint32(40,n,true);b.fill(128,44);
  let s="";b.forEach(x=>s+=String.fromCharCode(x));return "data:audio/wav;base64,"+btoa(s);}
function unlockAudio(){try{if(navigator.audioSession&&mode!=="mic")navigator.audioSession.type="playback";}catch(e){}
  initAudio();if(ac&&ac.state!=="running")ac.resume().catch(()=>{});
  if(!unlockEl){try{unlockEl=new Audio(silentWav());unlockEl.loop=true;unlockEl.setAttribute("playsinline","");unlockEl.volume=.01;}catch(e){}}
  if(unlockEl&&unlockEl.paused)unlockEl.play().catch(()=>{});
  // 아주 짧은 무음 소리를 한 번 내서 장치를 깨움
  if(ac){try{const b=ac.createBuffer(1,1,22050),s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start(0);}catch(e){}}}
["pointerdown","touchend","keydown","click"].forEach(ev=>addEventListener(ev,unlockAudio,{capture:true,passive:true}));
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&ac&&ac.state!=="running")ac.resume().catch(()=>{});});
// 마이크 모드에서는 숨의 공기 소리를 내지 않음 (스피커 소리가 마이크로 되돌아가 지지직거리지 않게) · 낮은 울림만 아주 작게
function breathSound(lv){if(!ac||!breathG)return;const t=ac.currentTime;lv=Math.max(0,Math.min(1,lv||0));const mic=mode==="mic";
  breathG.gain.setTargetAtTime(mic?0:lv*.5,t,.06);breathF.frequency.setTargetAtTime(500+lv*1100,t,.1);droneG.gain.setTargetAtTime(lv*.05,t,.4);}
function tone(freq,dur,vol,delay,wet){if(!ac||!isFinite(freq)||!isFinite(vol))return;const t=ac.currentTime+(delay||0),gn=ac.createGain();
  gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(vol,t+.03);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);gn.connect(master);
  if(rev){const s=ac.createGain();s.gain.value=wet==null?.8:wet;gn.connect(s);s.connect(rev);}
  [[1,1],[2.01,.18],[3.02,.06]].forEach(([m,a])=>{const o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.value=freq*m;g.gain.value=a;o.connect(g);g.connect(gn);o.start(t);o.stop(t+dur+.1);});}
const NOTE=[220,247.5,277.2,330,370,440]; // 아래 줄부터 위 줄까지, 맑은 다섯 음
// 마이크 모드에서는 줄 소리를 작게 (스피커 소리가 마이크에 숨으로 잡히지 않게)
function lineSound(i,yang){const f=NOTE[Math.max(0,Math.min(5,i))],q=mode==="mic"?.45:1;if(yang)tone(f,4.2,.09*q);else{tone(f,1.6,.075*q);tone(f,1.6,.06*q,.32);}}
// 싱잉볼: 부드럽게 한 번 치고 길게 울림. 배음은 그릇처럼 어긋나 있고, 두 줄이 살짝 어긋나 천천히 일렁임
function bowl(f0,vol,delay){if(!ac||!isFinite(f0))return;const t=ac.currentTime+(delay||0),out=ac.createGain();out.gain.value=1;out.connect(master);
  if(rev){const s=ac.createGain();s.gain.value=.9;out.connect(s);s.connect(rev);}
  [[1,1,11],[2.71,.42,7],[5.12,.16,4],[8.21,.06,2.4]].forEach(([m,a,dec],k)=>{[-1,1].forEach(sg=>{
    const o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.value=f0*m+sg*(.45+k*.35);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol*a*.5,t+.05+k*.01);g.gain.exponentialRampToValueAtTime(.0001,t+dec);
    o.connect(g);g.connect(out);o.start(t);o.stop(t+dec+.2);});});}
// 행성이 태어날 때: 낮은 그릇 한 번, 조금 뒤 높은 그릇이 작게. 긴 숨이 많을수록 그릇이 조금 낮아짐
function starSound(bits){const y=(bits||"").split("").filter(b=>b==="1").length,f=[220,207.7,196,185,174.6,164.8,155.6][y]||196;
  bowl(f,.2,0);bowl(f*1.5,.06,2.6);}

// ── 전시 담당자 설정 (마이크 감도 등)
let CFG={short:false,shop:false,fan:false,fanBand:"high",fanVol:.3,fanIdle:.15,fanBack:true,lang:"",breathIn:"touch",inV:2,gain:28,th:1.6,sth:.5,sspan:1.5,title:"처음 숨 쉰 날의 바람",place:"스타필드 하남 작은미술관",artist:"적현 이지연"},lastR=0;
try{Object.assign(CFG,JSON.parse(localStorage.getItem("fb2_cfg")||"{}"));}catch(e){}
// 2026-12-09: 숨은 화면 누르기만 쓰기로 함. 예전에 저장된 설정(보통·시끄러운 곳)도 한 번 화면 누르기로 바꿈
if(CFG.inV!==2){CFG.breathIn="touch";CFG.inV=2;try{localStorage.setItem("fb2_cfg",JSON.stringify(CFG));}catch(e){}}
const TOUCH_ONLY=()=>CFG.breathIn==="touch";
function saveCfg(){try{localStorage.setItem("fb2_cfg",JSON.stringify(CFG));}catch(e){}}
// ── 숨
let mode="",touching=false,analyser=null,abuf=null,noise=.01,smooth=0,det=0,inB=false,bStart=0;
async function useMic(){try{try{if(navigator.audioSession)navigator.audioSession.type="play-and-record";}catch(e){}const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
  // 먼저 만든 소리 장치를 닫고, 마이크와 같은 박자(sampleRate)로 새로 만듦 → 지지직 방지
  try{const t0=s.getAudioTracks()[0],sr=t0&&t0.getSettings?(t0.getSettings().sampleRate||0):0,old=ac;fanR=null;fanL=null;fanRG=null;fanLG=null;CONV=null;
    const AC=window.AudioContext||window.webkitAudioContext;let nc=null;try{nc=sr?new AC({sampleRate:sr,latencyHint:"playback"}):new AC({latencyHint:"playback"});}catch(e5){nc=new AC();}
    ac=nc;buildAudio();try{old&&old.close();}catch(e4){}}catch(e6){}
  const src=ac.createMediaStreamSource(s);analyser=ac.createAnalyser();analyser.fftSize=1024;src.connect(analyser);abuf=new Float32Array(analyser.fftSize);mode="mic";if(ac&&ac.state!=="running")ac.resume().catch(()=>{});return true;}catch(e){return false;}}
// ── 숨 풍속 센서 (아두이노가 게임패드처럼 연결됨 · 축 값 -1~1 = 0~10 m/s)
const SENS={on:false,ms:0,peak:0};
function pollSensor(){try{const gps=navigator.getGamepads?navigator.getGamepads():[];for(const gp of gps){if(gp&&/breath|arduino|leonardo|32u4|micro/i.test(gp.id)){SENS.on=true;SENS.ms=Math.max(0,(gp.axes[0]+1)*5);return true;}}}catch(e){}SENS.on=false;return false;}
function level(){
  if(mode!=="touch"&&pollSensor()){lastR=SENS.ms;return Math.max(0,Math.min(1,(SENS.ms-CFG.sth)/CFG.sspan));}
  if(mode==="mic"&&analyser){analyser.getFloatTimeDomainData(abuf);let s=0;for(const v of abuf)s+=v*v;const r=Math.sqrt(s/abuf.length);
    noise=noise*.995+Math.min(r,noise*1.5+.002)*.005;lastR=r;return Math.max(0,Math.min(1,(r-noise*CFG.th)*CFG.gain));}
  return touching?1:0;
}

// ── 흐름 상태
