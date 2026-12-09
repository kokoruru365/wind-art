// ── 전시 담당자 설정 · 전시 기록 내보내기 ─────────────────────
// 여는 법: 키보드 Shift + S  /  화면 왼쪽 위 모서리를 3초 누르고 있기  /  주소 끝에 #admin
(function(){
const css=`#adm{position:fixed;inset:0;z-index:98;background:#000;color:#f2f2f0;font-family:'Noto Sans KR',sans-serif;overflow:auto;display:none}
#adm .in{max-width:760px;margin:0 auto;padding:40px 24px 60px}
#adm h1{font:300 28px 'Noto Serif KR',serif;margin:0 0 6px}#adm h2{font-size:13px;letter-spacing:.14em;color:#aaa;margin:34px 0 12px;font-weight:500}
#adm p{color:#999;font-size:13px;line-height:1.7;margin:6px 0}
#adm .box{border:1px solid #333;padding:18px 18px 14px}
#adm button{background:#f2f2f0;color:#000;border:0;padding:11px 18px;font-size:14px;cursor:pointer;margin:6px 8px 6px 0}
#adm button.g{background:transparent;color:#f2f2f0;border:1px solid #555}
#adm .meter{position:relative;height:16px;background:#1a1a1a;margin:10px 0 4px}
#adm .meter i{position:absolute;left:0;top:0;bottom:0;background:#f2f2f0;width:0}
#adm .meter b{position:absolute;top:-4px;bottom:-4px;width:2px;background:#e66}
#adm label{display:flex;align-items:center;gap:12px;font-size:14px;margin:12px 0}
#adm label span{width:110px;color:#ccc}#adm input[type=range]{flex:1}
#adm input[type=text]{flex:1;background:#111;border:1px solid #444;color:#fff;padding:8px;font-size:14px}
#adm .st{font-size:14px;margin-top:8px;min-height:20px}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const el=document.createElement("div");el.id="adm";el.innerHTML=`<div class="in">
<h1>전시 담당자 설정</h1><p>버전 ${typeof BUILD!=="undefined"?BUILD:""}</p><p>관객에게는 보이지 않는 화면입니다. 설정은 이 기기에 저장됩니다.</p>
<h2>체험 길이</h2><div class="box">
<div class="st" id="alN"></div>
<button id="alFull">전체 · 4~5분</button><button id="alShort">2분</button>
<p>2분: 태어난 시각을 묻지 않고, 설명은 짧게, 하루 바람 8초, 두 날 비교 5초, 숨은 마이크로 바로 시작, 숨이 없으면 15초 뒤 저절로 채움, 별이 되는 장면 12초, 카드 30초.<br>학회처럼 사람이 많고 머무는 시간이 짧은 곳에서 쓰세요. 흐름과 내용은 같습니다.</p></div>
<h2>현장</h2><div class="box">
<label><span>기본 언어</span><select id="avLang" style="flex:1;background:#111;color:#fff;border:1px solid #444;padding:8px;font-size:14px"><option value="">마지막 관객이 고른 언어 그대로</option><option value="ko">한국어 · 관객마다 한국어로 시작</option><option value="en">English · 관객마다 영어로 시작</option></select></label>
<label><span>숨 쉬는 방법</span><select id="avIn" style="flex:1;background:#111;color:#fff;border:1px solid #444;padding:8px;font-size:14px"><option value="touch">화면 누르기만 (지금 쓰는 방법)</option><option value="auto">보통 · 숨구멍 센서 → 마이크 → 화면 누르기</option><option value="quiet">시끄러운 곳 · 마이크를 쓰지 않음 (숨구멍 센서 또는 화면 누르기)</option></select></label>
<p>학회처럼 외국 관객이 많으면 기본 언어를 English로 두세요. 관객이 EN 버튼으로 바꿔도, 다음 관객은 다시 기본 언어로 시작합니다.<br>
사람 소리가 커서 마이크가 숨을 잘못 들으면 "시끄러운 곳"을 고르세요. 숨구멍 센서를 꽂아 두면 센서로, 없으면 화면을 누르는 동안이 숨이 됩니다.<br>
여러 사람이 숨을 쉬므로 숨구멍에는 일회용 빨대나 종이 마우스피스를 끼워 관객마다 바꿔 주세요.</p></div>
<h2>소리 듣는 선풍기 모빌</h2><div class="box">
<div class="st" id="afN"></div>
<button id="afOn">켜기</button><button id="afOff">끄기</button><button class="g" id="afTest">선풍기 시험 (6초 가장 세게)</button>
<label><span>신호 높이</span><select id="afBand" style="flex:1;background:#111;color:#fff;border:1px solid #444;padding:8px;font-size:14px"><option value="high">높게 · 17000/18000 Hz (거의 안 들림)</option><option value="mid">보통 · 14000/15000 Hz (더 잘 잡힘)</option></select></label>
<label><span>신호 크기</span><input type="range" id="afVol" min="0.05" max="1" step="0.05"><em id="afVv"></em></label>
<label><span>쉴 때 바람</span><input type="range" id="afIdle" min="0" max="0.5" step="0.05"><em id="afIv"></em></label>
<label><span>숨 되돌려 불기</span><select id="afBack" style="flex:1;background:#111;color:#fff;border:1px solid #444;padding:8px;font-size:14px"><option value="1">켜기 · 괘가 별이 된 뒤 관객의 숨 여섯 번을 되돌려 붊</option><option value="0">끄기</option></select></label>
<p>켜 두면 아이패드가 귀에 거의 들리지 않는 높은 소리로 모빌의 선풍기에 바람 세기를 알려 줍니다. 태어난 날의 바람이 셀수록 선풍기가 세게 불고, 관객이 숨 쉬는 차례에는 멈춥니다. 괘가 별이 되면 관객이 쉰 숨 여섯 번을 같은 순서로 되돌려 붑니다 (긴 숨은 한 번 길게, 짧은 숨은 두 번 짧게).<br>
전시 시작할 때: 아이패드 소리를 크게 하고, 모빌 선풍기를 켠 뒤 <b style="color:#fff">선풍기 시험</b>을 한 번 누르세요 (선풍기가 가장 센 세기를 배웁니다). 신호 높이는 모빌 아두이노 프로그램의 설정과 같아야 합니다.<br>
첫 관객이 화면을 누른 뒤부터 신호가 나갑니다 (아이패드는 화면을 누르기 전에는 소리를 낼 수 없습니다).</p></div>
<h2>그림 판매</h2><div class="box">
<div class="st" id="asN"></div>
<button id="asOn">켜기</button><button id="asOff">끄기</button><button class="g" id="asChk">사진 다시 세기</button>
<div class="st" id="asC"></div>
<p>켜 두면 카드 옆에 관객의 괘와 같은 번호의 그림이 나오고, "구매하기"를 누르면 큰 QR이 뜹니다. 관객은 자기 휴대폰으로 QR을 찍어 구매 페이지에서 삽니다.<br>
그림 사진은 <b style="color:#fff">paintings</b> 폴더에 01.jpg ~ 64.jpg로, 제목·가격·구매 주소는 <b style="color:#fff">artworks.js</b>에 적습니다. 사진이 없는 괘는 그림 칸이 나오지 않고, 구매 주소가 없으면 버튼이 나오지 않습니다.<br>
<b style="color:#fff">학회(DIS 등)에서는 끄기</b>로 두세요. 학회장에서는 판매가 허용되지 않을 수 있고, 그림 사진의 색이 흑백 화면과 섞입니다. 미술관·전시장에서만 켜는 것을 권합니다.</p></div>
<h2>마이크 감도</h2><div class="box">
<p>막대는 지금 들리는 소리, 빨간 선은 숨으로 읽기 시작하는 높이입니다.<br>
<b style="color:#fff">주변 소리만 있을 때</b> 막대가 빨간 선에 닿지 않고, <b style="color:#fff">숨구멍에 후— 불 때</b>만 빨간 선을 넘으면 알맞습니다.</p>
<div class="meter"><i id="amI"></i><b id="amB" style="left:30%"></b></div>
<div class="st" id="amS">마이크가 꺼져 있습니다.</div><div class="st" id="amSen" style="color:#aaa"></div>
<button id="amMic">마이크 켜기</button><button class="g" id="amCal">지금 주변 소리 재기 (3초 조용히)</button>
<label><span>숨 감도</span><input type="range" id="amGain" min="6" max="70" step="1"><em id="amGv"></em></label>
<label><span>주변 소리 거르기</span><input type="range" id="amTh" min="1.1" max="5" step="0.1"><em id="amTv"></em></label>
<p>쇼핑몰처럼 시끄러우면: 주변 소리 거르기를 올리고, 숨 감도를 조금 내리세요. 숨이 잘 안 잡히면 반대로 하세요.</p>
<label><span>센서 시작 풍속</span><input type="range" id="amSth" min="0.1" max="3" step="0.1"><em id="amSv"></em></label>
<p>숨 풍속 센서를 꽂으면 마이크 대신 센서로 숨을 읽습니다. 센서 시작 풍속보다 센 바람이 숨으로 읽힙니다.</p>
<button class="g" id="amReset">처음 값으로</button></div>
<h2>진짜 바람 기록</h2><div class="box">
<div class="st" id="awN">확인 중…</div>
<p>인터넷이 되면 관객마다 그날의 바람을 바로 불러옵니다. 인터넷이 없는 곳에서 전시하려면 미리 받아 두세요 (와이파이, 약 1시간 30분, 충전기 연결).</p>
<button id="awGo">바람 기록 받기</button></div>
<h2>전시 기록</h2><div class="box">
<div class="st" id="axN"></div>
<label><span>전시 제목</span><input type="text" id="axTitle"></label>
<label><span>장소</span><input type="text" id="axPlace"></label>
<label><span>작가</span><input type="text" id="axArtist"></label>
<button id="axToday">오늘의 하늘 그림 저장</button><button id="axSky">별 하늘 인쇄용 그림 저장</button><button id="axCsv">괘 기록 표 저장</button><br>
<button class="g" id="axBak">백업 파일 저장</button><button class="g" id="axRes">백업 불러오기</button><input type="file" id="axFile" accept=".json" style="display:none">
<p>오늘의 하늘: 오늘 관객들의 별만 모은 한 장입니다. 전시가 끝날 때마다 저장해 두면 날마다의 하늘이 기록으로 남고, 논문과 기록 영상에도 쓸 수 있습니다.<br>백업 파일은 하루에 한 번 USB 등에 저장해 두세요. 브라우저 기록을 지우면 별도 함께 지워집니다.<br>기록에는 이름과 생년월일이 들어가지 않습니다. 괘 모양과 저장 시각만 남습니다.</p>
<div class="st" id="axS"></div></div>
<button class="g" id="admClose" style="margin-top:28px">닫기</button></div>`;
document.body.appendChild(el);
const $$=id=>document.getElementById(id);
let open=false,raf=0,calib=null;
function show(){open=true;el.style.display="block";loadStars();fill();loop();windInfo();}
async function windInfo(){const k=await wkeys(),all=CITIES.length*(new Date().getFullYear()-WY0+1),n=Math.min(k.length,all);
  $$("awN").textContent=n>=all-CITIES.length?`● 저장됨 · 인터넷 없이도 진짜 바람이 나옵니다 (${n}/${all})`:n?`○ 일부만 저장됨 (${n}/${all}) · 다시 받으면 이어서 받습니다`:(navigator.onLine?"○ 저장된 기록 없음 · 지금은 인터넷으로 불러옵니다":"○ 저장된 기록 없음 · 인터넷도 없어 날짜로 그린 바람이 나옵니다");}
function hide(){open=false;el.style.display="none";cancelAnimationFrame(raf);}
function fillLen(){const s=!!CFG.short;$$("alN").textContent=s?"● 지금: 2분":"● 지금: 전체 (4~5분)";$$("alFull").className=s?"g":"";$$("alShort").className=s?"":"g";}
function fillFan(){$$("afN").textContent=(CFG.fan?"● 지금: 켜짐":"○ 지금: 꺼짐")+(performance.now()<fanTestEnd?" · 시험 중":"");$$("afOn").className=CFG.fan?"":"g";$$("afOff").className=CFG.fan?"g":"";
  $$("afBand").value=CFG.fanBand;$$("afVol").value=CFG.fanVol;$$("afVv").textContent=Math.round(CFG.fanVol*100)+"%";$$("afIdle").value=CFG.fanIdle;$$("afIv").textContent=Math.round(CFG.fanIdle*100)+"%";$$("afBack").value=CFG.fanBack?"1":"0";}
function fillShop(){const has=typeof ARTWORKS!=="undefined",url=has&&typeof SHOP_URL!=="undefined"&&String(SHOP_URL).trim();
  $$("asN").textContent=(CFG.shop?"● 지금: 켜짐":"○ 지금: 꺼짐")+(has?"":" · artworks.js를 읽지 못했습니다 (따옴표·쉼표를 확인하세요)");$$("asOn").className=CFG.shop?"":"g";$$("asOff").className=CFG.shop?"g":"";
  if(has&&$$("asU")){const own=Object.values(ARTWORKS).filter(a=>a&&a[2]).length;$$("asU").textContent=url?`구매 주소: ${url}`:own?`구매 주소: 그림별 ${own}개`:"구매 주소: 없음 (artworks.js의 SHOP_URL을 채우세요)";}}
let shopCount=null;
function countShop(){shopCount=0;let done=0;$$("asC").textContent="사진을 세는 중…";
  for(let n=1;n<=64;n++){const im=new Image();im.onload=()=>{shopCount++;end();};im.onerror=end;im.src="paintings/"+String(n).padStart(2,"0")+".jpg";}
  function end(){if(++done===64)$$("asC").innerHTML=`사진이 있는 괘: ${shopCount} / 64<br><span id="asU"></span>`,fillShop();}}
function fill(){fillLen();$$("avLang").value=CFG.lang||"";$$("avIn").value=CFG.breathIn||"touch";fillFan();fillShop();if(shopCount===null)countShop();$$("amSth").value=CFG.sth;$$("amSv").textContent=(+CFG.sth).toFixed(1)+" m/s";$$("amGain").value=CFG.gain;$$("amTh").value=CFG.th;$$("amGv").textContent=CFG.gain;$$("amTv").textContent=(+CFG.th).toFixed(1);
  $$("axTitle").value=CFG.title;$$("axPlace").value=CFG.place;$$("axArtist").value=CFG.artist;
  const ts=STARS.map(s=>s.t).filter(Boolean);$$("axN").textContent=`지금까지 ${STARS.length}개의 숨이 별이 되었습니다`+(ts.length?` · ${fmt(Math.min(...ts))} ~ ${fmt(Math.max(...ts))}`:"");}
const fmt=t=>{const d=new Date(t);return `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,"0")}.${String(d.getDate()).padStart(2,"0")}`;};
function loop(){if(!open)return;raf=requestAnimationFrame(loop);$$("amSen").textContent=pollSensor()?`● 숨 풍속 센서 연결됨 · 지금 ${SENS.ms.toFixed(2)} m/s`:"숨 풍속 센서: 연결되지 않음 (마이크로 읽습니다)";
  if(mode==="mic"){const lv=level();
    $$("amI").style.width=Math.min(100,lastR*300)+"%";$$("amB").style.left=Math.min(98,noise*CFG.th*300+ .3/CFG.gain*300)+"%";
    $$("amS").textContent=lv>.3?"● 숨으로 읽는 중":"○ 조용함 (숨으로 읽지 않음)";
    if(calib){calib.sum+=lastR;calib.n++;if(performance.now()>calib.end){noise=calib.sum/calib.n;calib=null;$$("amS").textContent="주변 소리를 쟀습니다.";}}}}
$$("amMic").onclick=async()=>{initAudio();if(ac&&ac.state!=="running")ac.resume();const ok=await useMic();$$("amS").textContent=ok?"마이크가 켜졌습니다.":"마이크를 켤 수 없습니다. 아이패드는 설정 › Safari › 마이크에서 허용해 주세요. 컴퓨터는 크롬 주소창 왼쪽에서 허용합니다.";};
$$("amCal").onclick=()=>{if(mode!=="mic"){$$("amS").textContent="먼저 마이크를 켜 주세요.";return;}calib={sum:0,n:0,end:performance.now()+3000};$$("amS").textContent="3초 동안 조용히… 재는 중";};
$$("amGain").oninput=e=>{CFG.gain=+e.target.value;$$("amGv").textContent=CFG.gain;saveCfg();};
$$("amTh").oninput=e=>{CFG.th=+e.target.value;$$("amTv").textContent=CFG.th.toFixed(1);saveCfg();};
$$("amSth").oninput=e=>{CFG.sth=+e.target.value;$$("amSv").textContent=CFG.sth.toFixed(1)+" m/s";saveCfg();};
$$("amReset").onclick=()=>{CFG.gain=28;CFG.th=1.6;CFG.sth=.5;saveCfg();fill();};
["Title","Place","Artist"].forEach(k=>$$("ax"+k).oninput=e=>{CFG[k.toLowerCase()]=e.target.value;saveCfg();});
$$("alFull").onclick=()=>{CFG.short=false;saveCfg();fillLen();};
$$("alShort").onclick=()=>{CFG.short=true;saveCfg();fillLen();};
$$("asOn").onclick=()=>{CFG.shop=true;saveCfg();fillShop();};
$$("asOff").onclick=()=>{CFG.shop=false;saveCfg();fillShop();};
$$("asChk").onclick=countShop;
$$("afOn").onclick=()=>{CFG.fan=true;saveCfg();initAudio();if(ac&&ac.state!=="running")ac.resume();fillFan();};
$$("afOff").onclick=()=>{CFG.fan=false;saveCfg();fanSet(0);fillFan();};
$$("afTest").onclick=()=>{initAudio();if(ac&&ac.state!=="running")ac.resume();fanTestEnd=performance.now()+6000;fanSet(1);fillFan();setTimeout(()=>{fanSet(0);fillFan();},6100);};
$$("afBand").onchange=e=>{CFG.fanBand=e.target.value;saveCfg();};
$$("afVol").oninput=e=>{CFG.fanVol=+e.target.value;$$("afVv").textContent=Math.round(CFG.fanVol*100)+"%";saveCfg();};
$$("avLang").onchange=e=>{CFG.lang=e.target.value;saveCfg();if(CFG.lang&&LANG!==CFG.lang){LANG=CFG.lang;try{localStorage.setItem("fb2_lang",LANG);}catch(err){}applyLang();}};
$$("avIn").onchange=e=>{CFG.breathIn=e.target.value;saveCfg();};
$$("afBack").onchange=e=>{CFG.fanBack=e.target.value==="1";saveCfg();};
$$("afIdle").oninput=e=>{CFG.fanIdle=+e.target.value;$$("afIv").textContent=Math.round(CFG.fanIdle*100)+"%";saveCfg();};
$$("admClose").onclick=hide;
$$("awGo").onclick=()=>{hide();prepareWind();};
const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
async function shareBlob(name,blob){const f=new File([blob],name,{type:blob.type||"application/octet-stream"});
  if(!(navigator.canShare&&navigator.canShare({files:[f]})))return false;
  try{await navigator.share({files:[f],title:name});return true;}
  catch(e){if(e&&e.name==="AbortError")return true;
    // 그리는 데 시간이 걸려 누른 손이 풀렸으면, 버튼을 한 번 더 누르게 한다
    $$("axS").innerHTML="";const b=document.createElement("button");b.textContent="저장하기 · "+name;b.onclick=async()=>{try{await navigator.share({files:[f],title:name});}catch(err){}$$("axS").textContent="";};$$("axS").appendChild(b);return "wait";}}
async function saveBlob(name,blob){if(!blob){$$("axS").textContent="그림을 만들지 못했습니다.";return "fail";}try{if(dl){await dl.save({filename:name,data:blob});return;}}catch(e){}
  if(IOS){const r=await shareBlob(name,blob);if(r)return r;}
  const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);}
const stamp=()=>{const d=new Date();return `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}`;};
// 별 하늘 인쇄용 그림
async function skyPNG(LIST,DAY){$$("axS").textContent="그리는 중…";await new Promise(r=>setTimeout(r,30));
  const PW=6000,PH=3750,SK=IOS?.8:1,c=document.createElement("canvas");c.width=Math.round(PW*SK);c.height=Math.round(PH*SK);const x=c.getContext("2d");x.scale(SK,SK);x.fillStyle="#000";x.fillRect(0,0,PW,PH);
  const r=seeded(2024);x.fillStyle="#f2f2f0";
  for(let n=0;n<9000;n++){let px=r()*PW,py=r()*PH;const len=10+Math.floor(r()*20);
    for(let k=0;k<len;k++){const a=-.12+.55*Math.sin(px*.0009+py*.0007)+.4*Math.cos(py*.0013-px*.0005);px+=Math.cos(a)*26;py+=Math.sin(a)*26;
      const l=Math.sin(Math.PI*k/len);if(l<.25)continue;x.globalAlpha=.1*l;x.beginPath();x.arc(px,py,1.3+l*1.6,0,6.29);x.fill();}}
  x.globalAlpha=1;const cx=PW/2,cy=PH*.46,many=LIST.length,base=many>600?26:many>150?40:60;
  LIST.forEach((s,i)=>{const a=s.a*Math.PI/180,px=cx+Math.sin(a)*s.d*PW*.44,py=cy-Math.cos(a)*s.d*PH*.4,R=base*(.75+s.d*.5);
    x.globalCompositeOperation="lighter";const g=x.createRadialGradient(px,py,0,px,py,R*1.4);g.addColorStop(0,"rgba(255,255,255,.35)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.beginPath();x.arc(px,py,R*1.4,0,6.29);x.fill();
    x.globalCompositeOperation="source-over";drawPlanet(x,px,py,R*.55,s.b,1);x.fillStyle="#8a8a8a";x.font="400 18px monospace";x.textAlign="left";x.fillText(String(s.no||i+1),px+R*.75,py+R*.75);});
  const ts=LIST.map(s=>s.t).filter(Boolean),per=DAY?("오늘의 하늘 · "+fmt(Date.now())):ts.length?`${fmt(Math.min(...ts))} – ${fmt(Math.max(...ts))}`:"";
  x.fillStyle="#f2f2f0";x.textAlign="left";x.font="300 110px 'Noto Serif KR',serif";x.fillText(CFG.title,200,PH-330);
  x.font="400 52px 'Noto Sans KR',sans-serif";x.fillStyle="#cfcfcf";x.fillText([per,CFG.place,`${many.toLocaleString()}개의 숨`].filter(Boolean).join("  ·  "),200,PH-230);
  x.font="400 40px 'Noto Sans KR',sans-serif";x.fillStyle="#8a8a8a";x.fillText("별 하나는 한 사람의 여섯 번 숨입니다. 이어진 빛살은 긴 숨, 끊긴 빛살은 짧은 숨입니다. 별 옆의 숫자는 카드에 적힌 관객 번호입니다.",200,PH-160);
  x.textAlign="right";x.fillText(CFG.artist,PW-200,PH-160);
  c.toBlob(async b=>{if(!/wait|fail/.test(String(await saveBlob(`${DAY?"오늘의하늘":"별하늘"}_${many}개의숨_${stamp()}.png`,b))))$$("axS").textContent=`저장했습니다 · ${c.width}×${c.height} (A1 크기로 인쇄할 수 있습니다)`;},"image/png");}
$$("axSky").onclick=()=>skyPNG(STARS,false);
$$("axToday").onclick=()=>{const d0=new Date();d0.setHours(0,0,0,0);const list=STARS.filter(s=>s.t&&s.t>=d0.getTime());
  if(!list.length){$$("axS").textContent="오늘은 아직 별이 된 숨이 없습니다";return;}skyPNG(list,true);};
// 괘 기록 표
$$("axCsv").onclick=async()=>{const cnt={};STARS.forEach(s=>cnt[s.n]=(cnt[s.n]||0)+1);
  let t="﻿괘 번호,괘 이름,한자,나온 횟수\n";for(let n=1;n<=64;n++){const T=GT[n]||GT[String(n)]||["",""];t+=`${n},${T[0]},${T[1]},${cnt[n]||0}\n`;}
  t+="\n관객 번호,저장 시각,괘 번호,괘 이름,숨 (아래 줄부터 · 1=긴 숨 0=짧은 숨)\n";
  STARS.forEach((s,i)=>{const T=GT[s.n]||GT[String(s.n)]||[""];const d=s.t?new Date(s.t):null;t+=`${s.no||i+1},${d?d.toLocaleString("ko-KR"):""},${s.n||""},${T[0]},="${s.b}"\n`;});
  if(!/wait|fail/.test(String(await saveBlob(`괘기록_${STARS.length}개_${stamp()}.csv`,new Blob([t],{type:"text/csv"})))))$$("axS").textContent="괘 기록 표를 저장했습니다 (엑셀로 열 수 있습니다).";};
// 백업
$$("axBak").onclick=async()=>{const j=JSON.stringify({work:CFG.title,exported:new Date().toISOString(),stars:STARS});if(!/wait|fail/.test(String(await saveBlob(`별백업_${STARS.length}개_${stamp()}.json`,new Blob([j],{type:"application/json"})))))$$("axS").textContent="백업 파일을 저장했습니다.";};
$$("axRes").onclick=()=>$$("axFile").click();
$$("axFile").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text()),add=(j.stars||[]).filter(s=>s&&isFinite(s.a)&&isFinite(s.d)&&/^[01]{6}$/.test(s.b));
  const key=s=>[s.a,s.d,s.b,s.t].join("|"),have=new Set(STARS.map(key));let k=0;add.forEach(s=>{if(!have.has(key(s))){STARS.push(s);k++;}});
  localStorage.setItem("fb2_stars",JSON.stringify(STARS.slice(-20000)));fill();$$("axS").textContent=`${k}개의 별을 불러왔습니다.`;}catch(err){$$("axS").textContent="불러오지 못했습니다. 백업 파일이 맞는지 확인해 주세요.";}e.target.value="";};
// 여는 방법
addEventListener("keydown",e=>{if(e.shiftKey&&(e.key==="S"||e.key==="s")&&e.target.tagName!=="INPUT"){e.preventDefault();open?hide():show();}if(e.key==="Escape"&&open)hide();});
let hold=0;addEventListener("pointerdown",e=>{if(e.clientX<70&&e.clientY<70)hold=setTimeout(show,3000);},true);
["pointerup","pointercancel"].forEach(ev=>addEventListener(ev,()=>clearTimeout(hold),true));
const chk=()=>{if(location.hash==="#admin"&&!open)show();};if(document.readyState==="complete")chk();else addEventListener("load",chk);addEventListener("hashchange",chk);
window.openAdmin=show;
})();
