// 처음 숨 쉰 날의 바람 · 바람의 선으로 다시 쓴 판
const tr=$("trail"),fx=$("fx"),g=fx.getContext("2d"),tn=$("tint"),tg=tn?tn.getContext("2d"):null;let TINT=false,COLA=0;const TP=[];
// ── 점 바람 그리기: WebGL(점 10만 개) · 안 되면 예전 방식
let GL=null;try{if(!/[?&]gl=0/.test(location.search))GL=tr.getContext("webgl",{alpha:false,antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:false});}catch(e){GL=null;}
const tx=GL?{strokeStyle:"rgba(242,242,240,.4)",fillStyle:"",lineWidth:1,lineCap:"",globalCompositeOperation:"",setTransform(){},fillRect(){},beginPath(){},moveTo(){},arc(){},fill(){},save(){},restore(){}}:tr.getContext("2d");
const DOT={buf:new Float32Array(4*240000),col:new Float32Array(240000),n:0,prog:null,fade:null,vb:null,qb:null,cb:null};const WHITE=0xF2F2F0;
function glInit(){const gl=GL;const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);return o;};
  const mk=(vs,fs)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);return p;};
  DOT.prog=mk(`attribute vec4 a;attribute float k;uniform vec2 res;uniform float dpr;varying float al;varying vec3 cl;void main(){vec2 c=a.xy/res*2.0-1.0;gl_Position=vec4(c.x,-c.y,0,1);gl_PointSize=max(1.0,a.z*2.0*dpr+1.0);al=a.w;float r=floor(k/65536.0);float g=floor((k-r*65536.0)/256.0);float b=k-r*65536.0-g*256.0;cl=vec3(r,g,b)/255.0;}`,
    `precision mediump float;varying float al;varying vec3 cl;void main(){vec2 d=gl_PointCoord*2.0-1.0;float r=dot(d,d);if(r>1.0)discard;gl_FragColor=vec4(cl,al*smoothstep(1.0,0.45,r));}`);
  DOT.fade=mk(`attribute vec2 q;void main(){gl_Position=vec4(q,0,1);}`,`precision mediump float;uniform vec4 col;void main(){gl_FragColor=col;}`);
  DOT.vb=gl.createBuffer();DOT.qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,DOT.qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER,DOT.vb);gl.bufferData(gl.ARRAY_BUFFER,DOT.buf.byteLength,gl.DYNAMIC_DRAW);DOT.cb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,DOT.cb);gl.bufferData(gl.ARRAY_BUFFER,DOT.col.byteLength,gl.DYNAMIC_DRAW);gl.enable(gl.BLEND);}
if(GL)try{glInit();}catch(e){GL=null;}
function glClear(){if(!GL)return;GL.viewport(0,0,tr.width,tr.height);GL.clearColor(0,0,0,1);GL.clear(GL.COLOR_BUFFER_BIT);}
function glFade(f){const gl=GL;gl.useProgram(DOT.fade);gl.bindBuffer(gl.ARRAY_BUFFER,DOT.qb);const q=gl.getAttribLocation(DOT.fade,"q");gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,2,gl.FLOAT,false,0,0);
  const col=gl.getUniformLocation(DOT.fade,"col");
  gl.blendEquation(gl.FUNC_ADD);gl.blendFunc(gl.ZERO,gl.ONE_MINUS_SRC_ALPHA);gl.uniform4f(col,0,0,0,f);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  // 남는 잿빛을 없애려고 아주 조금씩 빼기
  gl.blendEquation(gl.FUNC_REVERSE_SUBTRACT);gl.blendFunc(gl.ONE,gl.ONE);gl.uniform4f(col,1.5/255,1.5/255,1.5/255,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.blendEquation(gl.FUNC_ADD);gl.disableVertexAttribArray(q);}
function glDots(){const gl=GL;if(!DOT.n)return;gl.useProgram(DOT.prog);gl.bindBuffer(gl.ARRAY_BUFFER,DOT.vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,DOT.buf.subarray(0,DOT.n*4));
  const a=gl.getAttribLocation(DOT.prog,"a");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,4,gl.FLOAT,false,0,0);
  {const kl=gl.getAttribLocation(DOT.prog,"k");if(kl>=0){gl.bindBuffer(gl.ARRAY_BUFFER,DOT.cb);gl.bufferSubData(gl.ARRAY_BUFFER,0,DOT.col.subarray(0,DOT.n));gl.enableVertexAttribArray(kl);gl.vertexAttribPointer(kl,1,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,DOT.vb);}}
  gl.uniform2f(gl.getUniformLocation(DOT.prog,"res"),W,H);gl.uniform1f(gl.getUniformLocation(DOT.prog,"dpr"),DPR);
  gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.POINTS,0,DOT.n);gl.disableVertexAttribArray(a);DOT.n=0;}
let W=0,H=0,DPR=1,CXv=0,CYv=0,K=1;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,ramp=(t,a,b)=>clamp((t-a)/(b-a),0,1);
function seeded(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646;}}
const MONO='"SF Mono",ui-monospace,Menlo,monospace',SERIF='"AppleMyungjo","Noto Serif KR","Nanum Myeongjo",serif',SANS='-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
const YANG=2.5,DAY=15,STAR=27.9;
// ── 2분 모드: 담당자 설정의 "체험 길이"(또는 주소 끝 ?short=1). 흐름은 같고 장면마다 짧게.
// 시각 묻기 건너뜀 · 설명 2.5초 · 하루 바람 8초 · 두 날 비교 5초 · 숨은 마이크로 바로 · 저절로 채움 15초 · 별 12초 · 카드 30초
const SHORT=()=>!!(typeof CFG!=="undefined"&&CFG.short)||/[?&]short=1/.test(location.search);
const TSCALE=s=>!SHORT()?1:s==="day"?DAY/8:s==="cmp"?2:s==="star"?STAR/12:1;   // 장면 시계를 빠르게 돌림
// ── 바람의 성격: 그날 기록이 점의 흔들림·간격·밝기·돌풍을 정함 (고요한 날은 성기고 잔잔, 센 날은 촘촘하고 거칢)
const WC0={turb:1,gap:1,al:1,fq:1,gust:0,calm:0,storm:0,chaos:0};let WCB=WC0,CH=WC0;
function windChar(b){if(!b||!b.hours)return WC0;const hs=b.hours,n=hs.length,avg=hs.reduce((a,c)=>a+c,0)/n,mx=Math.max(...hs),sd=Math.sqrt(hs.reduce((a,c)=>a+(c-avg)*(c-avg),0)/n);
  let sx=0,sy=0;b.dirs.forEach(d=>{sx+=Math.sin(d*Math.PI/180);sy+=Math.cos(d*Math.PI/180);});const steady=Math.hypot(sx,sy)/b.dirs.length;
  const calm=clamp((2.2-avg)/2,0,1),storm=clamp((mx-5)/8,0,1),chaos=clamp((1-steady)*1.3+sd/5,0,1);
  return {turb:.3+chaos*1.3+storm*.35,gap:1+calm*.9-storm*.4,al:1+storm*.3-calm*.2,fq:.75+chaos*1.4,gust:clamp(storm*.7+sd/8,0,1),calm,storm,chaos};}
function windWord(c){return c.storm>.4?L_("바람이 거셌던 날","a day of strong wind"):c.calm>.6?L_("바람이 잠잠했던 날","a day of still air"):c.chaos>.55?L_("바람이 이리저리 돌던 날","a day of wandering wind"):L_("바람이 고르게 불던 날","a day of steady wind");}
// ── 세월을 거슬러: 태어난 해를 넣으면 지금에서 그해로 해가 거꾸로 흐르고, 바람도 거꾸로 붐
const NOW_Y=new Date().getFullYear();let REW={y:NOW_Y,tgt:NOW_Y,v:0};
function rewTarget(){const y=$("by").value;REW.tgt=y.length===4&&+y>=1940&&+y<=NOW_Y?+y:NOW_Y;}
function rewStep(dt){const d=REW.tgt-REW.y;if(Math.abs(d)<.01){REW.y=REW.tgt;REW.v=0;return 0;}REW.y+=Math.sign(d)*Math.min(Math.abs(d),Math.max(dt*3,Math.abs(d)*dt*1.5));REW.v=Math.abs(d);return REW.v;}
// ── 숫자 감지 상자 (Roboflow식 탐지 상자 + 신뢰도 숫자)
// 한 번에 5~7개(바람이 셀수록 많이)만 떠서, 바람이 부는 쪽으로 점과 함께 흘러가다 사라져요.
// 화면 위 글자줄과 아래 시각·24시간 막대 자리는 비워 둠
const DET={b:[],last:0,next:0},DIR8=["N","NE","E","SE","S","SW","W","NW"];
function drawDetect(now,w){
  if(!w||!isFinite(w.v))return;
  if(now-DET.last>600)DET.b=[];const dt=Math.min(.05,Math.max(0,(now-DET.last)/1000));DET.last=now;
  const k=clamp(K,.7,1.2),want=5+Math.round(clamp(w.v/3,0,2)),pxs=clamp(.1+w.v*.2,.1,3.4)*K*90*.9,top=70*k,bot=H-120*k,mx=40;
  if(DET.b.length<want&&now>DET.next){DET.next=now+300+Math.random()*500;
    for(let t=0;t<14;t++){const x=mx+Math.random()*(W-2*mx),y=top+30+Math.random()*Math.max(10,bot-top-60);
      // 상자는 생긴 순간의 실제 바람(그 시각 · 풍속 · 풍향)을 붙잡아 들고 흘러감. 바람이 셀수록 상자도 큼
      if(DET.b.every(b=>Math.hypot(b.x-x,b.y-y)>170*k)){const hh=clamp(Math.floor(w.h),0,23),v=B&&isFinite(B.hours[hh])?+B.hours[hh]:w.v,d=B&&B.dirs&&isFinite(B.dirs[hh])?+B.dirs[hh]:w.d;   // 그 시각의 기록 값 그대로
        DET.b.push({x,y,born:now,life:3800+Math.random()*3200,s:clamp(20+v*3.2,20,46)*k,hh,v,d});break;}}}
  g.save();g.font=`${14*k}px ${MONO}`;g.textAlign="left";g.lineWidth=1.6;g.shadowColor="rgba(0,0,0,.95)";g.shadowBlur=10;
  for(const b of DET.b){b.x+=Math.cos(w.a)*pxs*dt;b.y+=Math.sin(w.a)*pxs*dt;const age=now-b.born;
    const a=clamp(Math.min(age/450,(b.life-age)/700),0,1)*(1-smo(bot-30,bot+10,b.y+b.s))*smo(top-10,top+30,b.y-b.s)*.92;if(a<=0)continue;
    const s=b.s*(1+.5*(1-ease(clamp(age/420,0,1)))),L=s*.38;   // 처음 잡힐 때 크게 → 제자리로 조여드는 느낌
    g.strokeStyle=`rgba(242,242,240,${a})`;g.fillStyle=`rgba(242,242,240,${a})`;g.beginPath();
    for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const x=b.x+sx*s,y=b.y+sy*s;g.moveTo(x-sx*L,y);g.lineTo(x,y);g.lineTo(x,y-sy*L);}
    g.stroke();g.fillRect(b.x-1.5,b.y-1.5,3,3);
    // 위: 그 시각과 풍속 / 아래(작게): 불어온 쪽 화살표 · 방위 · 각도
    const dd=isFinite(b.d)?Math.round(b.d)%360:null;
    g.font=`${14*k}px ${MONO}`;g.fillText(`${pad(b.hh)}:00  ${b.v.toFixed(1)} m/s`,b.x-s,b.y-s-24*k);
    if(dd!=null){g.font=`${11*k}px ${MONO}`;g.fillStyle=`rgba(242,242,240,${a*.75})`;g.fillText(`${darrow(dd)} ${DIR8[Math.round(dd/45)%8]} ${dd}°`,b.x-s,b.y-s-8*k);}}
  g.restore();
  DET.b=DET.b.filter(b=>now-b.born<b.life&&b.x>-90&&b.x<W+90&&b.y>-90&&b.y<H+90);
}
function drawRew(){const k=clamp(K,.7,1.3),y=Math.round(REW.y),ago=NOW_Y-y,full=step==="city"&&checkDateQuiet();g.save();g.fillStyle="#f2f2f0";g.font=`300 ${46*k}px ${MONO}`;
  g.fillText(full?full.replaceAll("-","."):String(y),24,H-52*k);g.fillStyle="#bdbdbd";g.font=`${14*k}px ${SANS}`;
  g.fillText(ago<=0?L_("지금","now"):REW.v>.5?L_(`${ago}년 전으로 거슬러 가는 중`,`going back ${ago} years`):L_(`${ago}년 전, 기억하지 못하는 날`,`${ago} years ago, a day you cannot remember`),26,H-24*k);g.restore();}
function checkDateQuiet(){const y=+$("by").value,m=+$("bm").value,d=+$("bd").value,dt=new Date(y,m-1,d);return y>=1940&&dt.getFullYear()===y&&dt.getMonth()===m-1&&dt.getDate()===d?`${y}-${pad(m)}-${pad(d)}`:null;}
// 긴 숨의 기준: 그 사람의 앞선 숨들의 평균보다 길면 이어진 줄 (첫 숨은 2.2초)
function yangT(){const ls=lines.filter(l=>!l.auto).map(l=>l.len);if(!ls.length)return 2.2;return clamp(ls.reduce((a,b)=>a+b,0)/ls.length,1.2,3.6);}

// ── 화면 크기
function resize(){DPR=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;
  [tr,fx].forEach(c=>{c.width=W*DPR;c.height=H*DPR;c.style.width=W+"px";c.style.height=H+"px";});if(tn){tn.width=W;tn.height=H;tn.style.width=W+"px";tn.style.height=H+"px";TINT=true;}
  tx.setTransform(DPR,0,0,DPR,0,0);g.setTransform(DPR,0,0,DPR,0,0);tx.fillStyle="#000";tx.fillRect(0,0,W,H);glClear();
  CXv=W/2;CYv=H/2;K=Math.min(W,H)/900;makeParts();HEXC=null;}

// ── 바람 알갱이 (점을 남기며 흐름)
let PS=[];
// 컴퓨터가 느리면 점 수를 저절로 줄임
let last0=0,pf={n:0,sum:0},PQ=1;function perfTune(ms){if(!(ms>0&&ms<500))return;pf.n++;pf.sum+=ms;if(pf.n<90)return;const fps=1000/(pf.sum/pf.n);pf.n=0;pf.sum=0;
  if(/[?&]perf=0/.test(location.search))return;if(fps<38){if(GL&&PS.length>8000)PS.length=Math.max(8000,Math.round(PS.length*.8));PQ=Math.max(.35,PQ*.8);}}
function makeParts(){const n=GL?Math.round(clamp(W*H/52,9000,32000)):Math.round(clamp(W*H/170,1800,7200));PS=[];for(let i=0;i<n;i++)PS.push(spawn({},false));}
function spawn(p,edge){if(edge){const s=Math.random()*2*(W+H);if(s<W){p.x=s;p.y=-4;}else if(s<W+H){p.x=W+4;p.y=s-W;}else if(s<2*W+H){p.x=s-W-H;p.y=H+4;}else{p.x=-4;p.y=s-2*W-H;}}
  else{p.x=Math.random()*W;p.y=Math.random()*H;}p.age=0;p.life=60+Math.random()*120;p.ph=Math.random()*6.28;p.dx=null;p.s=Math.random()*12;p.sz=Math.pow(Math.random(),2);return p;}
const bearingToAngle=b=>Math.atan2(-Math.cos(b*Math.PI/180),Math.sin(b*Math.PI/180));   // 화면 각도
function windAt(sec){if(!B)return {a:-.12,v:3};const h=clamp(sec/DAY*24,0,23.999),i=Math.floor(h),j=Math.min(23,i+1),f=h-i;
  let d1=B.dirs[i],d2=B.dirs[j];if(d2-d1>180)d2-=360;if(d1-d2>180)d2+=360;const d=(d1+(d2-d1)*f+360)%360,v=B.hours[i]*(1-f)+B.hours[j]*f;
  return {a:bearingToAngle((d+180)%360),v,d,h};}
// ── 숨이 바람에 낸 빈자리 (괘)
let VOID=null,VQm=0,VQs=0,VQr=0,VT=0;
const smo=(e0,e1,t)=>{t=clamp((t-e0)/(e1-e0),0,1);return t*t*(3-2*t);};
//   빈 길 반폭 bh = 줄 간격의 0.2, 가장자리 폭 e = 0.16, 가장자리 바깥 띠(rim)까지 bh + e×1.8
//   돌려주는 값 = 비는 정도(0~1) · VQr = 가장자리 정도 · VQs = 길 중심보다 아래(+1)/위(-1)
function voidQ(px,py,G,rows,k){VQm=0;VQs=0;VQr=0;if(!(k>.01))return 0;const bh=G.gap*.2,e=G.gap*.16,rr=bh+e*1.8,wm=G.gap*.06*2;
  if(px<G.x0-e*2||px>G.x0+G.lw+e*2||py>G.y0+2.5*G.gap+rr+wm||py<G.y0-2.5*G.gap-rr-wm)return 0;
  const wv=Math.sin(px*.018+VT*.6)*G.gap*.06,u=px-G.x0;
  for(let i=0;i<6;i++){const r=rows[i];if(!r||r.w<=0)continue;const yc=G.y0+2.5*G.gap-i*G.gap,d0=py-yc-wv*(1+i*.15),dy=Math.abs(d0);if(dy>rr)continue;
    let hz=smo(-e*1.4,e*1.2,u)*smo(-e*2,e*1.2,r.w*G.lw-u);
    if(!r.yang)hz*=smo(G.lw*.06,G.lw*.06+e*1.2,Math.abs(px-G.x0-G.lw/2));   // 짧은 숨: 가운데가 막힘
    hz*=r.a*k;const v=hz*smo(bh+e,bh-e*.6,dy);if(v>VQm)VQm=v;
    const rim=hz*smo(rr,bh+e*.9,dy)*(1-smo(bh+e*.9,bh,dy));if(rim>VQr){VQr=rim;VQs=d0>=0?1:-1;}}return VQm;}
// ── 앞사람의 흔적: 다녀간 사람들의 빈자리 괘가 바람 속을 희미하게 흘러감
let GH=[],ghT=0;
function ghostsOn(){return (S==="idle"||S==="ask")&&STARS.length>0;}
function stepGhosts(dt,now,ang){if(!ghostsOn()){GH.length=0;return;}
  if(now>ghT&&GH.length<2){ghT=now+4500+Math.random()*4000;const st=STARS[Math.floor(Math.random()*STARS.length)];if(st&&/^[01]{6}$/.test(st.b)){const sc=(.9+Math.random()*.5)*K,lw=230*sc,gap=40*sc;
      GH.push({b:st.b,num:st.no||0,lw,gap,x:Math.random()*W*.7+W*.15,y:(Math.random()<.5?.22:.74)*H+(Math.random()-.5)*H*.1,born:now,life:14000+Math.random()*6000,rows:st.b.split("").map(c=>({yang:c==="1",w:1,a:1})),k:0});}}
  for(const h of GH){const u=(now-h.born)/h.life;h.k=Math.pow(Math.sin(Math.PI*clamp(u,0,1)),.7)*.75;h.x+=Math.cos(ang)*14*K*dt;h.y+=Math.sin(ang)*14*K*dt;h.G={lw:h.lw,gap:h.gap,x0:h.x-h.lw/2,y0:h.y};}
  GH=GH.filter(h=>now-h.born<h.life);}
function ghostHit(x,y){for(const h of GH){if(h.G&&voidQ(x,y,h.G,h.rows,h.k)>.3)return true;}return false;}
let BP=null,BPk=0,PL=null,PLn=null;
// ── 앞사람의 그림: 빈 화면에서 바람(10초) → 바로 앞사람 괘의 그림이 바람 결 속에 흑백 점으로 떠오름(12초) → 행성들(14초)
//   그림은 paintings 폴더의 괘 번호 사진(01.jpg ~ 64.jpg) · 사진이 없는 괘면 이 장면은 건너뜀
//   사람이 와서 화면을 누르거나 숨을 내쉬면 그림이 바람에 흩어짐 · 아이패드에 남는 것은 원래 별에 있던 괘 번호뿐
const PAINT_S=16.5;let PIM={},PP=null,PBOX=null,MEM=0,PST=0,GUST=0,SC=null,PLAB=false,PLA=0,paintTgt=false;
function paintGet(n,cb){if(!(n>=1&&n<=64))return null;let o=PIM[n];if(o&&o.ok)return o;
  if(!o){o=PIM[n]={n,ok:false,cbs:[]};const im=new Image();im.onload=()=>{try{const M=700,sc=Math.min(1,M/Math.max(im.width,im.height)),w=Math.max(1,Math.round(im.width*sc)),h=Math.max(1,Math.round(im.height*sc)),c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.drawImage(im,0,0,w,h);
      const d=x.getImageData(0,0,w,h).data,N=w*h,L=new Float32Array(N),idx=new Uint32Array(N),R=new Float32Array(N);for(let i=0;i<N;i++){L[i]=.299*d[i*4]+.587*d[i*4+1]+.114*d[i*4+2];idx[i]=i;}
      idx.sort((p,q)=>L[p]-L[q]);for(let i=0;i<N;i++)R[idx[i]]=i/N;
      const PC=new Uint32Array(N);for(let i=0;i<N;i++){const r=d[i*4],gg=d[i*4+1],b=d[i*4+2],m=Math.max(r,gg,b,1),k=255/m,s=v=>Math.round(Math.max(0,Math.min(255,255-(255-v*k)*1.12)));PC[i]=(s(r)<<16)|(s(gg)<<8)|s(b);}
      let T=null;try{T=document.createElement("canvas");T.width=w;T.height=h;const tx2=T.getContext("2d"),id=tx2.createImageData(w,h),q=id.data;for(let i=0;i<N;i++){const r=d[i*4],gg=d[i*4+1],b=d[i*4+2],m=Math.max(r,gg,b,1),k=255/m,sat=v=>Math.max(0,255-(255-v*k)*1.12);q[i*4]=sat(r);q[i*4+1]=sat(gg);q[i*4+2]=sat(b);q[i*4+3]=255;}tx2.putImageData(id,0,0);}catch(e){T=null;}
      Object.assign(o,{w,h,R,T,PC,ok:true});const cs=o.cbs;o.cbs=[];cs.forEach(f=>{try{f(o);}catch(e){}});}catch(e){}};im.src="paintings/"+String(n).padStart(2,"0")+".jpg";}
  if(cb)o.cbs.push(cb);return null;}
function prevPaint(){const s=STARS[STARS.length-1];if(!s)return null;const o=paintGet(s.n);return o?{o,no:s.no||STARS.length,s}:null;}
function boxIn(o,cx,cy,mw,mh){const s=Math.min(mw/o.w,mh/o.h);return {s,x:cx-o.w*s/2,y:cy-o.h*s/2,o};}
function paintBox(o){const s=Math.min(W*.92/o.w,H*.84/o.h);return {s,x:(W-o.w*s)/2,y:(H-o.h*s)/2-H*.03,o};}
function paintLum(x,y){const b=PBOX;if(!b)return -1;const u=Math.floor((x-b.x)/b.s),v=Math.floor((y-b.y)/b.s);if(u<0||v<0||u>=b.o.w||v>=b.o.h)return -1;return b.o.R[v*b.o.w+u];}
//   그림이 있으면: [그림 22초 (2~4.5초 바람 결로 비침 · 7~9.5초 점묘 차오름 · 14~16초 점묘 빠짐 · 17~19초 바람으로)] → 행성 14초
//   그림이 없으면: 바람 10초 → 행성 14초 (예전 그대로)
//   수정 2: 사람이 오면(누르기·마이크·센서) 그 순간의 정도(M0, S0)에서 점묘 1.1초·바람 결 1.8초에 걸쳐 흩어지고 바람이 셈(GUST)
function paintStep(now,dt){const pic=S==="idle"&&IDLEP==="empty"?prevPaint():null,C=pic?PAINT_S+PLAN_S:WIND_S+PLAN_S,c=((now-emptyT)/1000)%C,ez=v=>{v=clamp(v,0,1);return v*v*(3-2*v);};
  paintTgt=!!pic&&c<PAINT_S;
  if(paintTgt){PP=pic;PBOX=paintBox(pic.o);MEM=ez((c-2)/2.5)*(1-ez((c-12.8)/1.4));PST=ez((c-7)/2.5)*(1-ez((c-15.5)/1));PLAB=c>8&&c<14;SC=null;GUST=0;
    const ce=ez((c-14)/2);if(ce>0){const xy=starXY(pic.s);PBOX.m={e:ce,x:xy[0],y:xy[1],r:(4.5+pic.s.d*4)*clamp(K,.8,1.4)*1.55};}}
  else{PLAB=false;if(!SC&&(MEM>.03||PST>.03))SC={t:now,M0:MEM,S0:PST};
    if(SC){const k=(now-SC.t)/1000;MEM=SC.M0*(1-ez(k/1.8));PST=SC.S0*(1-ez(k/1.1));GUST=Math.min(1,k*3)*Math.max(0,1-k/2.4);if(k>2.6){SC=null;MEM=0;PST=0;GUST=0;}}else{MEM=0;PST=0;GUST=0;}}
  PLA+=((PLAB?1:0)-PLA)*Math.min(1,dt/1.6*3);if(MEM<=0&&PST<=0&&!SC)PBOX=null;
  return S==="idle"&&IDLEP==="empty"&&c>=(pic?PAINT_S-1.3:WIND_S);}
function stepParts(dt,t,base,speed,pull,swirl){const step=speed*K*90*dt,gap=(GL?(4.5+pull*3)*K+1.5:(5+pull*4)*K+1.5)*(S==="idle"||S==="ask"?.6:1)*CH.gap*(1-.15*MEM);const m=/([\d.]+)\)$/.exec(tx.strokeStyle),sa=m?+m[1]:.4,ga=Math.min(.95,sa*1.05*CH.al),gr=GL?.72:1;if(!GL)tx.fillStyle=`rgba(242,242,240,${Math.min(.95,sa*1.9)})`;tx.beginPath();
  for(const p of PS){const fq=CH.fq,n=(.55*Math.sin((p.x*.0035+p.y*.0028)*fq+t*.07)+.4*Math.cos((p.y*.0052-p.x*.0021)*fq-t*.05))*CH.turb;let jt=.35*CH.turb*Math.sin(t*.6+p.ph*3);if(VOID){const G=VOID.G;jt*=1-smo(G.lw*.5+G.gap*6,G.lw*.5,Math.abs(p.x-CXv))*smo(G.gap*7,G.gap*3,Math.abs(p.y-G.y0))*VOID.k;}let ang=base+n+jt;if(MEM>0)ang=ang*(1-.3*MEM)+(.5+.2*Math.sin(p.y*.01+t*.2))*.3*MEM;let vx=Math.cos(ang),vy=Math.sin(ang);
    if(pull>0){const dx=CXv-p.x,dy=CYv-p.y,d=Math.hypot(dx,dy)||1,px=dx/d+(-dy/d)*swirl,py=dy/d+(dx/d)*swirl,pm=Math.hypot(px,py);vx=vx*(1-pull)+px/pm*pull*1.8;vy=vy*(1-pull)+py/pm*pull*1.8;
      if(d<14*K+4){spawn(p,true);continue;}}
    if(VOID){const vq=voidQ(p.x,p.y,VOID.G,VOID.rows,VOID.k),rim=VQr,sg=VQs;if(vq>0||rim>0){const k=Math.min(.9,vq*.9+rim*.5),sx=vx>=0?1:-1;vx=vx*(1-k*.5)+sx*k*.5;vy=vy*(1-k*.55)+sg*k*.35;}}
    // 숨이 미는 바람: 숨을 내쉬는 동안 화면 아래 가운데에서 흰 점들이 부채꼴로 밀려 퍼짐 (숨이 셀수록 멀리, 세게)
    if(BP&&BP.k>.01){const dx=p.x-BP.x,dy=p.y-BP.y,d=Math.hypot(dx,dy)||1,f=BP.k*smo(BP.r,BP.r*.25,d);if(f>0){vx=vx*(1-f)+dx/d*f*1.6;vy=vy*(1-f)+dy/d*f*1.6;}}
    for(const h of GH){if(Math.abs(p.x-h.x)<h.lw*.5+h.gap*2.5&&Math.abs(p.y-h.y)<h.gap*3.6){const nb=h.k*.5*smo(h.gap*3.6,h.gap*2.2,Math.abs(p.y-h.y))*smo(h.lw*.5+h.gap*2.5,h.lw*.5,Math.abs(p.x-h.x)),sx=vx>=0?1:-1;vx=vx*(1-nb)+sx*nb;vy*=1-nb;}}
    if(PL){const dx=p.x-PL.x,dy=p.y-PL.y,d=Math.hypot(dx,dy)||1;if(d<PL.R*1.6){const k=(1-d/(PL.R*1.6))*.9,ux=-dy/d,uy=dx/d,sg=(vx*ux+vy*uy)>=0?1:-1;vx=vx*(1-k)+(ux*sg+dx/d*.4)*k;vy=vy*(1-k)+(uy*sg+dy/d*.4)*k;const m=Math.hypot(vx,vy)||1;vx/=m;vy/=m;}}
    p.x+=vx*step;p.y+=vy*step;p.s=(p.s||0)+step;
    // 점으로 부는 바람: 일정 거리마다 점 하나를 남김
    if(p.age>1&&p.s>=gap){p.s=0;const life=Math.sin(Math.PI*clamp(p.age/p.life,0,1));let r=(.6+p.sz*1.5)*life*(K*.35+.65)*gr;
      if(MEM>0&&PBOX){const L=paintLum(p.x,p.y),q=L<0?0:Math.pow(L,1.8);r*=1-MEM+MEM*(.45+1.7*q);if(Math.random()>=1-MEM+MEM*(L<0?.01:.02+.98*q))r=0;}
      let hide=!!(PL&&Math.hypot(p.x-PL.x,p.y-PL.y)<PL.R+3);if(!hide&&S==="star"&&PST>.05&&PBOX&&!PBOX.m){const B_=PBOX;if(p.x>B_.x&&p.y>B_.y&&p.x<B_.x+B_.o.w*B_.s&&p.y<B_.y+B_.o.h*B_.s&&Math.random()<.85*PST*(1-.75*MEM))hide=true;}if(!hide&&VOID){const q=voidQ(p.x,p.y,VOID.G,VOID.rows,VOID.k);if(q>0&&Math.random()<q*.99)hide=true;else if(VQr>0)r*=1+.65*VQr;}
      if(r>.2&&!hide&&!(GH.length&&ghostHit(p.x,p.y))){if(GL){if(DOT.n<240000){const o=DOT.n*4;DOT.buf[o]=p.x;DOT.buf[o+1]=p.y;DOT.buf[o+2]=r;DOT.buf[o+3]=ga*(.55+.45*life);DOT.col[DOT.n]=WHITE;DOT.n++;}}else{tx.moveTo(p.x+r,p.y);tx.arc(p.x,p.y,r,0,6.29);}}}
    if(++p.age>p.life||p.x<-10||p.x>W+10||p.y<-10||p.y>H+10)spawn(p,pull>.3);}
  if(!GL)tx.fill();
  // 그림의 밝은 곳에 흰 점을 더 찍어 흑백 점묘로 드러냄
  if(PST>.02&&PBOX){const b=PBOX,bw=b.o.w*b.s,bh=b.o.h*b.s,vx0=Math.max(b.x,0),vy0=Math.max(b.y,0),vw=Math.max(0,Math.min(b.x+bw,W)-vx0),vh=Math.max(0,Math.min(b.y+bh,H)-vy0),n=Math.round(clamp(vw*vh/26,400,11000)*PQ*(b.m?1-.8*b.m.e:1)),M=b.m&&b.m.e>0?b.m:null;if(!GL){tx.fillStyle=`rgba(242,242,240,${.68*PST})`;tx.beginPath();}
    TP.length=0;const LM=b.lm>0&&b.hg?b.lm:0,HG=b.hg,hx0=LM?Math.max(b.x,HG.x0-4):0,hx1=LM?Math.min(b.x+bw,HG.x0+HG.lw+4):0,hy0=LM?Math.max(b.y,HG.y0-2.9*HG.gap):0,hy1=LM?Math.min(b.y+bh,HG.y0+2.9*HG.gap):0,nn=LM?Math.round(n*(1+2*LM)):n;
    for(let i=0;i<nn;i++){const inL=LM&&hx1>hx0&&hy1>hy0&&Math.random()<LM;let x=inL?hx0+Math.random()*(hx1-hx0):(M?b.x+Math.random()*bw:vx0+Math.random()*vw),y=inL?hy0+Math.random()*(hy1-hy0):(M?b.y+Math.random()*bh:vy0+Math.random()*vh);
      if(LM){const q=voidQ(x,y,HG,b.hr,1),keep=(1-LM)+LM*Math.min(1,q*1.6+VQr*.5);if(Math.random()>keep)continue;}
      const L0=paintLum(x,y),L=L0>0?clamp((L0-.22)/.72,0,1):0;if(L>0&&Math.random()<Math.pow(L,1.5)){const r=(.32+.9*L)*gr;
      if(M){const u=(x-b.x)/bw*2-1,v=(y-b.y)/bh*2-1,du=u*Math.sqrt(Math.max(0,1-v*v/2)),dv=v*Math.sqrt(Math.max(0,1-u*u/2));x+=(M.x+du*M.r-x)*M.e;y+=(M.y+dv*M.r-y)*M.e;}if(!GL&&COLA>.01&&TP.length<36000)TP.push(x,y,r*1.15);if(GL){if(DOT.n<240000){const o=DOT.n*4;DOT.buf[o]=x;DOT.buf[o+1]=y;DOT.buf[o+2]=r;DOT.buf[o+3]=.68*PST*(1+.25*COLA);let kc=WHITE;if(COLA>.01&&b.o.PC){const u=Math.floor((x-b.x)/b.s),v=Math.floor((y-b.y)/b.s);if(u>=0&&v>=0&&u<b.o.w&&v<b.o.h){const c=b.o.PC[v*b.o.w+u],m=COLA;kc=(Math.round(242+(((c>>16)&255)-242)*m)<<16)+(Math.round(242+(((c>>8)&255)-242)*m)<<8)+Math.round(240+((c&255)-240)*m);}}DOT.col[DOT.n]=kc;DOT.n++;}}else{tx.moveTo(x+r,y);tx.arc(x,y,r,0,6.29);}}}
    if(!GL)tx.fill();}
  if(GL)glDots();}

// ── 상태
let S="idle",sT=0,B=null,lines=[],lastAct=performance.now(),breathIdle=0,myStar=null,STARS=[];
const setLayer=id=>["idle","ask","say","end"].forEach(k=>{const e=$(k);if(k===id){e.classList.remove("hidden");requestAnimationFrame(()=>e.classList.remove("fade"));}else{e.classList.add("fade");setTimeout(()=>{if(S!==k&&!(k==="say"&&S.startsWith("say")))e.classList.add("hidden");},700);}});
// 첫 화면의 글: 제목 → 시 한 줄 → 시 다음 줄 → 시작하는 법, 한 줄씩 떠올랐다 사라지며 되풀이
// 첫 화면의 두 모습
//   빈 화면(empty): 아무도 없을 때. 글 없이, 바람만 흐르다가(10초) 지금까지의 행성들이 번호와 함께 떠오르고(14초) 다시 바람으로 돌아감
//   맞이(welcome): 사람이 오면 (화면을 누르거나, 마이크에 가까운 소리가 들리면) 행성은 흐려지고 제목과 시가 나옴
//   맞이 화면에서 한 번 더 누르거나 숨을 내쉬면 시작 · 25초 동안 아무 일이 없으면 다시 빈 화면
let IDLEP="empty",idleSeen=0,wakeT=0,IDA=0,VIS=0,emptyT=0;
const WIND_S=10,PLAN_S=14;   // 빈 화면: 바람만 10초 → 행성과 번호 14초 → 다시 바람 …
// 행성 번호표: 행성 오른쪽에 붙은 검은 네모 칸, 흰 글씨 "No.12" (작게, 행성이 먼저 보이게) (가는 흰 테두리로 검은 하늘과 구분)
function starTag(g,x,y,R,no,al){const k=clamp(K,.8,1.3),fs=8.5*k,txt="No."+no;
  g.save();g.globalAlpha=al;g.font=`500 ${fs}px ${MONO}`;const tw=Math.ceil(g.measureText(txt).width)+6*k,th=Math.round(fs+5*k),tx0=Math.round(x+R+4*k),ty0=Math.round(y-th/2);
  g.fillStyle="rgba(0,0,0,.8)";g.fillRect(tx0,ty0,tw,th);g.strokeStyle="rgba(242,242,240,.22)";g.lineWidth=1;g.strokeRect(tx0+.5,ty0+.5,tw-1,th-1);
  g.fillStyle="rgba(242,242,240,.72)";g.textAlign="center";g.textBaseline="middle";g.fillText(txt,tx0+tw/2,ty0+th/2+.5);g.restore();}
// 사람이 오면(누르기·숨·센서 한 번): 그림이 보이던 중이면 먼저 흩어지고(제목은 1.8초 뒤부터),
//   제목이 약 3초 보인 뒤 저절로 날짜 입력으로 넘어감 (WAUTO) · 맞이 화면에서 한 번 더 누르면 바로 넘어감
let WDELAY=300,WAUTO=0;
function idleWake(){if(S!=="idle")return false;const n=performance.now();idleSeen=n;if(IDLEP==="welcome")return false;IDLEP="welcome";wakeT=n;
  WDELAY=(MEM>.03||PST>.03)?1800:300;WAUTO=n+WDELAY+800+3000;idleCycle();return true;}
function idleTap(){if(S!=="idle")return;if(idleWake())return;if(performance.now()-wakeT<450)return;startFlow();}
function idleCycle(){const id=idleCycle.id=(idleCycle.id||0)+1,el=$("idleLine");let i=0;
  if(S==="idle")$("corner").textContent="";
  if(IDLEP==="empty"){el.style.opacity=0;return;}   // 빈 화면: 글 없이 행성과 번호만
  const lines=()=>{const q=s=>(document.querySelector(s)||{}).textContent||"",poem=q("#idle .poem").split(/\.\s+/).map((t,j,a)=>t.trim()+(j<a.length-1?".":"")).filter(Boolean);
    return [[q("#idle h1"),"big",3600],...poem.map(t=>[t,"",3200]),[q("#idle .sub"),"small",3000]];};
  const next=()=>{if(idleCycle.id!==id||S!=="idle")return;const L=lines(),[t,cls,hold]=L[i%L.length];i++;
    el.textContent=t;el.className="serif"+(cls?" "+cls:"");requestAnimationFrame(()=>requestAnimationFrame(()=>el.style.opacity=1));
    setTimeout(()=>{if(idleCycle.id===id)el.style.opacity=0;},800+hold);setTimeout(next,800+hold+900);};
  el.style.opacity=0;setTimeout(next,IDLEP==="welcome"?WDELAY:300);}
function go(s){S=s;if(s==="idle"&&(CFG.lang==="ko"||CFG.lang==="en")&&LANG!==CFG.lang&&typeof applyLang==="function"){LANG=CFG.lang;applyLang();}if(s!=="end"){$("buyQ").classList.add("hidden");$("guaQ").classList.add("hidden");}if(!(s==="idle"||s==="ask"||s==="say1"||s==="day"||s==="say2"))GH.length=0;sT=performance.now();lastAct=sT;$("back").classList.toggle("hidden",s!=="ask");
  $("topL").textContent=B&&s!=="idle"&&s!=="ask"?`${B.date.replaceAll("-",".")}  ${B.city}`:"";$("corner").textContent="";$("cornerR").textContent="";
  if(s==="idle"){setLayer("idle");loadStars();IDLEP="empty";emptyT=performance.now();WAUTO=0;WDELAY=300;idleCycle();}
  else if(s==="ask")setLayer("ask");else if(s==="say1"||s==="say2")setLayer("say");else if(s==="end")setLayer("end");else setLayer(null);}

// ── 시작과 입력
// ── 태어난 곳: 지도를 짚기
// ── 태어난 곳 지도 (Roboflow식 점 지도): 세계 → 이름을 치면 한반도로 확대되며 날아감 → 그 도시가 점과 작은 카드로 뜸
let PICK=null,CAND=null,pickT=0,MAPG=null,MDOTS=null,NOW=null,RINGS=null;
const VW={from:0,to:0,t0:0,dur:1700};                      // 0 = 세계, 1 = 한반도
function mapZ(now){return VW.from+(VW.to-VW.from)*ease(clamp((now-VW.t0)/VW.dur,0,1));}
function mapFly(to){const now=performance.now();if(VW.to===to)return;VW.from=mapZ(now);VW.to=to;VW.t0=now;}
function mapReset(){VW.from=VW.to=0;VW.t0=0;CAND=null;}
function mapDots(){if(MDOTS)return MDOTS;const w=[],k=[];
  for(let la=-56;la<=80;la+=2.4)for(let lo=-180;lo<180;lo+=2.4)if(isLand(lo,la))w.push(lo,la,isSouth(lo,la)?1:0);
  // 한반도 둘레의 촘촘한 점: 가장자리로 갈수록 옅어지게 4단계로 나눠 둠 (네모난 경계가 안 보이게)
  const kb=[[],[],[],[]];
  for(let la=28;la<=47;la+=.13)for(let lo=111;lo<=144;lo+=.16){const f=(1-smo(10,16,Math.abs(lo-127.5)))*(1-smo(5.5,9,Math.abs(la-37.5)));if(f<.08)continue;
    if(isLand(lo,la))kb[Math.min(3,Math.floor(f*4))].push(lo,la,isSouth(lo,la)?1:0);}
  // 세계 화면용 대한민국: 촘촘한 점으로 채워 땅 전체가 진하게 보이게
  const s=[];for(let la=33;la<=38.8;la+=.3)for(let lo=124.5;lo<=130.9;lo+=.3)if(isSouth(lo,la))s.push(lo,la,1);
  return MDOTS={w,k:kb,s};}
function placeLabel(la,lo){let best=null,bd=1e9;for(const p of PLACES){const d=kmDist(la,lo,p[1],p[2]);if(d<bd){bd=d;best=p;}}
  if(best&&bd<60)return {ko:best[0],en:best[3]};const t=`${la.toFixed(1)}°N ${lo.toFixed(1)}°E`;return {ko:t,en:t};}
const spaced=t=>t.split("").join(" ");
function mapBox(now){const cv=$("map"),wide=W>=900,w=Math.round(wide?Math.min(W*.5,640):Math.min(W*.9,560)),h=Math.round(Math.min(w*.62,H*(wide?.62:.36)));
  if(cv.width!==Math.round(w*DPR)||cv.height!==Math.round(h*DPR)){cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);cv.style.width=w+"px";cv.style.height=h+"px";}
  const z=mapZ(now||performance.now()),zc=Math.pow(z,.7),clat=18+(36.8-18)*zc,clon=15+(127.6-15)*zc,kx=Math.cos(clat*Math.PI/180),HD=30,
    s0=w/300,s1=Math.min((h-HD)/8.5,w/(14*kx)),s=s0*Math.pow(s1/s0,z),cy=HD+(h-HD)/2;
  return MAPG={w,h,z,s,HD,toXY:(la,lo)=>[w/2+(lo-clon)*kx*s,cy-(la-clat)*s],toLL:(x,y)=>[clat-(y-cy)/s,clon+(x-w/2)/(kx*s)]};}
function drawMap(now){const cv=$("map");if(!cv||!cv.offsetParent)return;const M=mapBox(now),c=cv.getContext("2d"),D=mapDots(),z=M.z;
  c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,M.w,M.h);
  // 판: 검은 바탕, 가는 테두리, 위에 작은 머리줄
  c.fillStyle="rgba(0,0,0,.78)";c.fillRect(0,0,M.w,M.h);c.strokeStyle="rgba(242,242,240,.22)";c.lineWidth=1;c.strokeRect(.5,.5,M.w-1,M.h-1);
  c.beginPath();c.moveTo(0,M.HD+.5);c.lineTo(M.w,M.HD+.5);c.stroke();
  const P=PICK||CAND;c.font=`10px ${MONO}`;c.textBaseline="middle";c.fillStyle="rgba(242,242,240,.62)";c.textAlign="left";
  c.fillText((z>.5?"‹ ":"")+spaced(["EARTH"].concat(P&&P.w?(now>=P.t?[P.en.toUpperCase()]:[]):[...(z>.5?["KOREA"]:[]),...(P&&z>.85&&now>=P.t?[P.en.toUpperCase()]:[])]).join("  /  ")),14,M.HD/2+1);
  c.textAlign="right";c.fillStyle="rgba(242,242,240,.4)";c.fillText(spaced(P&&P.avg!=null?"24 H  ·  WIND":"HOURLY WIND  ·  1940—"),M.w-14,M.HD/2+1);
  c.save();c.beginPath();c.rect(1,M.HD+1,M.w-2,M.h-M.HD-2);c.clip();
  const dot=(arr,aLand,aKor,sz)=>{for(let i=0;i<arr.length;i+=3){const [x,y]=M.toXY(arr[i+1],arr[i]);if(x<-4||y<M.HD-4||x>M.w+4||y>M.h+4)continue;
      c.fillStyle=arr[i+2]?aKor:aLand;c.fillRect(x-sz/2,y-sz/2,sz,sz);}};
  const wa=1-smo(.35,.8,z),ka=smo(.3,.85,z);
  if(wa>0){dot(D.w,`rgba(242,242,240,${.34*wa})`,`rgba(242,242,240,${.95*wa})`,clamp(M.s*.9,1.3,2.2));dot(D.s,"",`rgba(255,255,255,${wa})`,clamp(M.s*.45,1.3,2.2));}
  if(ka>0)D.k.forEach((arr,b)=>{const f=ka*(b+1)/4;dot(arr,`rgba(242,242,240,${.22*f})`,`rgba(242,242,240,${.64*f})`,clamp(M.s*.075,1.3,2.2));});
  // 주요 도시: 이름 없이 진한 점만 (세계 화면에서는 세계의 주요 도시, 한반도 화면에서는 주요 도시) · 누르는 자리는 점보다 넓게 잡아 둠
  const cdot=(x,y,r,a)=>{if(a<=0||x<-r||x>M.w+r||y<M.HD||y>M.h+r)return;c.globalAlpha=a;c.fillStyle="#000";c.beginPath();c.arc(x,y,r+1.6,0,6.29);c.fill();
    c.fillStyle="#fff";c.beginPath();c.arc(x,y,r,0,6.29);c.fill();c.globalAlpha=1;};
  const dim=P?.35:1;
  WPLACES.forEach(p=>{if(P&&P.ko===p[0])return;const [x,y]=M.toXY(p[1],p[2]);cdot(x,y,3,(1-smo(.04,.3,z))*dim);});
  KBIG_P.forEach(p=>{if(P&&P.ko===p[0])return;const [x,y]=M.toXY(p[1],p[2]);cdot(x,y,4,smo(.75,.98,z)*dim);});
  // 세계 화면: 한반도 자리에 작은 고리 (여기를 눌러도 날아감)
  if(z<.15&&!P){const [x,y]=M.toXY(37.5,127.5),u=(now/1600)%1;c.strokeStyle=`rgba(242,242,240,${.6*(1-u)})`;c.beginPath();c.arc(x,y,4+u*14,0,6.29);c.stroke();
    c.fillStyle="rgba(242,242,240,.7)";c.font=`9px ${MONO}`;c.textAlign="center";c.fillText(spaced("KOREA"),x,y-20);}
  if(P)drawPin(c,M,P,now);
  c.restore();}
// 고른 곳: 점 + 퍼지는 고리 + 작은 카드 (이름 · 큰 숫자 · 그날 24시간 바람의 선)
function drawPin(c,M,P,now){const a=(P.w?clamp((.15-M.z)/.15,0,1):clamp((M.z-.85)/.15,0,1))*clamp((now-P.t)/450,0,1);if(a<=0)return;const [x,y]=M.toXY(P.lat,P.lon),u=(((now-P.t)/1400)%1+1)%1;
  c.globalAlpha=a;c.strokeStyle=`rgba(242,242,240,${.75*(1-u)})`;c.lineWidth=1.2;c.beginPath();c.arc(x,y,5+u*22,0,6.29);c.stroke();
  c.fillStyle="#f2f2f0";c.beginPath();c.arc(x,y,4,0,6.29);c.fill();
  const cw=178,ch=P.hours?92:70,below=y<M.HD+(M.h-M.HD)*.5,bx=clamp(x-cw/2,8,M.w-cw-8),by=below?y+18:y-18-ch,ny=below?by:by+ch;
  c.fillStyle="rgba(0,0,0,.86)";c.strokeStyle="rgba(242,242,240,.78)";c.lineWidth=1;c.fillRect(bx,by,cw,ch);c.strokeRect(bx+.5,by+.5,cw-1,ch-1);
  c.beginPath();c.moveTo(x-6,ny);c.lineTo(x,below?ny-7:ny+7);c.lineTo(x+6,ny);c.closePath();c.fillStyle="rgba(0,0,0,.86)";c.fill();c.beginPath();c.moveTo(x-6,ny+(below?.5:-.5));c.lineTo(x,below?ny-7:ny+7);c.lineTo(x+6,ny+(below?.5:-.5));c.stroke();
  c.textBaseline="alphabetic";c.textAlign="left";c.fillStyle="rgba(242,242,240,.75)";c.font=`10px ${MONO}`;c.fillText(spaced(P.en.toUpperCase()),bx+12,by+19);
  if(LANG!=="en"&&P.ko!==P.en){c.textAlign="right";c.fillStyle="rgba(242,242,240,.9)";c.font=`15px ${SERIF}`;c.fillText(P.ko,bx+cw-12,by+20);c.textAlign="left";}
  const big=P.avg!=null?P.avg.toFixed(1):P.lat.toFixed(2),small=P.avg!=null?L_("m/s  그날의 평균 바람","m/s  avg wind that day"):`°N  ${P.lon.toFixed(2)}°E`;
  c.fillStyle="#f2f2f0";c.font=`300 24px ${MONO}`;c.fillText(big,bx+12,by+48);const bw=c.measureText(big).width;c.fillStyle="rgba(242,242,240,.5)";c.font=`9px ${MONO}`;c.fillText(small,bx+18+bw,by+48);
  if(P.hours){const hs=P.hours,mx=Math.max(1,...hs),x0=bx+12,x1=bx+cw-12,y0=by+ch-14,hh=22;c.strokeStyle="rgba(242,242,240,.85)";c.lineWidth=1.2;c.beginPath();
    hs.forEach((v,i)=>{const px=x0+(x1-x0)*i/(hs.length-1),py=y0-v/mx*hh;i?c.lineTo(px,py):c.moveTo(px,py);});c.stroke();
    if(BIRTH_H!=null){const px=x0+(x1-x0)*BIRTH_H/23,py=y0-hs[BIRTH_H]/mx*hh;c.fillStyle="#f2f2f0";c.beginPath();c.arc(px,py,2.6,0,6.29);c.fill();}}
  else if(P.loading){c.fillStyle="rgba(242,242,240,.5)";c.font=`9px ${MONO}`;c.fillText(L_("그날의 바람을 불러오는 중…","bringing back that day's wind…"),bx+12,by+ch-14);}
  c.globalAlpha=1;}
// ── 이름으로 찾기: 한 글자씩 치면 아래로 후보가 뜸 (초성만 쳐도 됨: ㄱㄹ → 강릉)
const RGN=[["서울","Seoul",["서울"]],["인천","Incheon",["인천","강화"]],["경기","Gyeonggi",["수원","성남","의정부","고양","안산","평택","이천","파주"]],["강원","Gangwon",["춘천","원주","강릉","속초","동해","삼척","태백","철원","홍천","영월","고성"]],
 ["충북","Chungbuk",["청주","충주","제천","옥천"]],["충남","Chungnam",["천안","공주","보령","서산","논산","홍성"]],["대전","Daejeon",["대전"]],["전북","Jeonbuk",["전주","군산","익산","정읍","남원","무주","고창"]],["광주","Gwangju",["광주"]],
 ["전남","Jeonnam",["목포","여수","순천","나주","해남","강진","고흥","완도","영광","구례"]],["대구","Daegu",["대구"]],["경북","Gyeongbuk",["포항","경주","안동","구미","김천","영주","상주","울진","영덕","문경","영천","청송","울릉"]],
 ["부산","Busan",["부산"]],["울산","Ulsan",["울산"]],["경남","Gyeongnam",["창원","마산","진주","김해","통영","거제","밀양","거창","남해","하동"]],["제주","Jeju",["제주","서귀포"]],["북한","North Korea",["평양","개성","해주","남포","사리원","원산","평강"]]];
const rgnOf=nm=>{const r=RGN.find(g=>g[2].includes(nm));return r?(LANG==="en"?r[1]:r[0]):"";};
const CHO="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ",cho=t=>[...t].map(ch=>{const c=ch.charCodeAt(0)-0xAC00;return c>=0&&c<11172?CHO[Math.floor(c/588)]:ch;}).join("");
// 영어로 써도 찾음: 대소문자·띄어쓰기·하이픈 무시, "Gyeonggi" 같은 도 이름, 옛 표기(Pusan, Taegu)도 됨
const norm=t=>t.toLowerCase().replace(/[\s\-'’.]/g,"");
const isKoreaQ=q=>/^(korea|southkorea|republicofkorea|한국|대한민국|남한|코리아)/.test(norm(q));
function findPlaces(q){q=q.trim();if(!q)return [];const jamo=/^[ㄱ-ㅎ]+$/.test(q),n=norm(q);
  const al=n.length>=3?Object.keys(ALIAS).filter(k=>k.startsWith(n)).map(k=>ALIAS[k]):[],rg=RGN.filter(r=>r[0]===q||(n.length>=3&&norm(r[1]).startsWith(n))).flatMap(r=>r[2]);
  const rank=p=>p[0]===q||norm(p[3])===n?0:p[0].startsWith(q)||norm(p[3]).startsWith(n)||al.includes(p[0])?1:2;
  return PLACES.filter(p=>jamo?cho(p[0]).startsWith(q):(p[0].includes(q)||norm(p[3]).includes(n)||al.includes(p[0])||rg.includes(p[0]))).sort((a,b)=>rank(a)-rank(b)).slice(0,6);}
// 세계의 도시는 세계 지도에서 바로 점과 카드로, 한반도의 도시는 한반도로 날아가서
const KBIG_P=KBIG.map(n=>PLACES.find(p=>p[0]===n)).filter(Boolean),isW=p=>p.length>4;
function setCand(p){const now=performance.now();if(!p){CAND=null;return;}if(CAND&&CAND.ko===p[0])return;const z=mapZ(now),tz=isW(p)?0:1;
  CAND={lat:p[1],lon:p[2],ko:p[0],en:p[3],w:isW(p),t:now+(VW.to===tz&&Math.abs(z-tz)<.1?0:VW.dur*.85)};mapFly(tz);}
// 점을 누르면: 그 도시의 이름이 카드와 지도 아래에 먼저 뜨고, "여기예요"를 누르거나 잠깐 기다리면 넘어감 (다른 점을 누르면 바꿀 수 있음)
// 지도에서 고르면 아래 글자 칸에도 같은 이름을 씀 (목록은 닫음)
function syncQ(n){const q=$("placeQ");q.value=n||"";$("placeX").parentNode.classList.toggle("has",!!q.value);$("placeList").innerHTML="";}
function tapCity(p){const now=performance.now();lastAct=now;pickT=now;PICK={lat:p[1],lon:p[2],name:LANG==="en"?p[3]:p[0],ko:p[0],en:p[3],w:isW(p),t:now};mapFly(isW(p)?0:1);
  $("mapL").textContent=PICK.name;syncQ(PICK.name);$("mapGo").style.visibility="visible";clearTimeout(pickGo.tm);pickGo.tm=setTimeout(pickGo,3500);}
function pickPlace(p){lastAct=performance.now();PICK={lat:p[1],lon:p[2],name:LANG==="en"?p[3]:p[0],ko:p[0],en:p[3],w:isW(p),t:CAND&&CAND.ko===p[0]?CAND.t:performance.now()};mapFly(isW(p)?0:1);$("placeQ").blur();pickGo();}
function showPlaces(){const q=$("placeQ").value,res=findPlaces(q),el=$("placeList");el.innerHTML="";
  res.forEach(p=>{const b=document.createElement("button");b.type="button";const nm=document.createElement("span");nm.textContent=LANG==="en"?p[3]:`${p[0]}  ${p[3]}`;const rg=document.createElement("span");rg.className="rg";rg.textContent=isW(p)?(LANG==="en"?p[5]:p[4]):rgnOf(p[0]);
    const co=document.createElement("small");co.textContent=`${p[1].toFixed(2)}°N ${p[2].toFixed(2)}°E`;b.append(nm,rg,co);
    b.onpointerenter=()=>{if(!PICK)setCand(p);};b.onclick=()=>pickPlace(p);el.appendChild(b);});
  if(!PICK){if(res.length)setCand(res[0]);else{setCand(null);if(isKoreaQ(q))mapFly(1);else if(!q.trim())mapFly(0);}}
  if(q.trim()&&!res.length&&!isKoreaQ(q)){const n=document.createElement("div");n.className="none";n.textContent=L_("찾는 곳이 없으면 지도에서 직접 짚어 주세요","Not listed? Touch the place on the map");el.appendChild(n);}}
$("placeQ").addEventListener("input",()=>{lastAct=performance.now();$("placeX").parentNode.classList.toggle("has",!!$("placeQ").value);showPlaces();});
$("placeQ").addEventListener("keydown",e=>{if(e.key==="Enter"){const r=findPlaces($("placeQ").value);if(r.length)pickPlace(r[0]);}});
let mapMode=true;function setMapMode(){mapMode=true;$("findWrap").classList.remove("hidden");$("mapWrap").classList.remove("hidden");}
$("mapToggle").onclick=()=>{lastAct=performance.now();setMapMode(!mapMode);};
function drawCities(){if($("mapL")&&PICK&&mapMode)$("mapL").textContent=PICK.name=placeName(PICK.lat,PICK.lon);$("placeQ").placeholder=L_("도시 이름 · Seoul","City name · 서울");setMapMode(mapMode);if($("placeQ").value)showPlaces();}
let step="name";
function showStep(s){step=s;if(typeof cityDone==="function")cityDone(null);document.querySelectorAll("#ask section").forEach(e=>e.classList.toggle("hidden",e.dataset.s!==s));if(s==="date"||s==="time")placeDrums();}
function startFlow(){if(S!=="idle")return;initAudio();if(ac&&ac.state==="suspended")ac.resume();$("name").value="";["by","bm","bd"].forEach(i=>{$(i).value="";$(i).classList.toggle("cur",i==="by");});REW={y:NOW_Y,tgt:NOW_Y,v:0};PICK=null;$("mapL").textContent="";$("mapGo").style.visibility="hidden";$("placeQ").value="";$("placeList").innerHTML="";$("placeX").parentNode.classList.remove("has");setMapMode(false);mapReset();NOW=null;RINGS=null;BIRTH_H=null;["y","m","d","h"].forEach(k=>{if(DR[k])DR[k].i=-1;});go("ask");showStep("date");}
function checkDate(){const y=+$("by").value,m=+$("bm").value,d=+$("bd").value,now=new Date(),dt=new Date(y,m-1,d);
  if(!(y>=1940&&dt.getFullYear()===y&&dt.getMonth()===m-1&&dt.getDate()===d&&dt<new Date(now-7*864e5))){$("dHint").textContent=L_("1940년부터 일주일 전까지의 날짜를 넣어 주세요","Enter a date from 1940 up to a week ago");$("dHint").classList.add("err");return null;}
  $("dHint").classList.remove("err");return `${y}-${pad(m)}-${pad(d)}`;}
document.querySelectorAll("[data-next]").forEach(b=>b.onclick=()=>{lastAct=performance.now();if(step==="name")showStep("date");else if(step==="date"&&checkDate())showStep("city");});
$("back").onclick=()=>{if(step==="city"){clearTimeout(pickGo.tm);showStep(SHORT()?"date":"time");}else if(step==="time")showStep("date");else go("idle");};
// ── 돌리는 선택: 위아래로 굴려서 고름 (년·월·일, 시각)
let BIRTH_H=null;const DRUM_H=46,DR={};
function makeDrum(el,items,init,onChange){el.innerHTML="";const pd=()=>{const p=document.createElement("div");p.className="pad";return p;};el.appendChild(pd());
  items.forEach((it,i)=>{const d=document.createElement("div");d.className="di";d.textContent=it.t;d.onclick=()=>el.scrollTo({top:i*DRUM_H,behavior:"smooth"});el.appendChild(d);});el.appendChild(pd());
  const st={i:-1,items,el,set(i,sm){el.scrollTo({top:clamp(i,0,items.length-1)*DRUM_H,behavior:sm?"smooth":"auto"});upd();},get v(){return items[clamp(st.i,0,items.length-1)].v;}};
  const upd=()=>{const i=clamp(Math.round(el.scrollTop/DRUM_H),0,items.length-1);if(i!==st.i){const ds=el.querySelectorAll(".di");if(ds[st.i])ds[st.i].classList.remove("on");if(ds[i])ds[i].classList.add("on");st.i=i;onChange&&onChange(items[i].v,i);}};
  let raf=0;el.addEventListener("scroll",()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;upd();lastAct=performance.now();});},{passive:true});st.init=init;return st;}
const hourName=h=>L_(`${h<5?"새벽":h<12?"오전":h<18?"오후":"밤"} ${h%12||12}시`,`${h%12||12} ${h<12?"AM":"PM"}`);
function dateFromDrums(){if(!DR.y)return;const y=DR.y.v,m=DR.m.v,dim=new Date(y,m,0).getDate();if(DR.d.v>dim){DR.d.set(dim-1,true);return;}
  $("by").value=String(y);$("bm").value=pad(m);$("bd").value=pad(DR.d.v);$("dHint").classList.remove("err");$("dHint").textContent="";rewTarget();}
function buildDrums(){const keep=k=>DR[k]&&DR[k].i>=0?DR[k].i:null,yi=keep("y"),mi=keep("m"),di=keep("d"),hi=keep("h");
  const ys=[];for(let y=1940;y<=NOW_Y;y++)ys.push({v:y,t:L_(`${y}년`,String(y))});
  DR.y=makeDrum($("dY"),ys,yi==null?ys.length-1:yi,dateFromDrums);
  DR.m=makeDrum($("dM"),Array.from({length:12},(_,i)=>({v:i+1,t:LANG==="en"?MON_EN[i]:`${i+1}월`})),mi==null?new Date().getMonth():mi,dateFromDrums);
  DR.d=makeDrum($("dD"),Array.from({length:31},(_,i)=>({v:i+1,t:L_(`${i+1}일`,String(i+1))})),di==null?new Date().getDate()-1:di,dateFromDrums);
  DR.h=makeDrum($("dH"),Array.from({length:24},(_,h)=>({v:h,t:hourName(h)})),hi==null?new Date().getHours():hi,null);
  if(S==="ask")placeDrums();}
function placeDrums(){requestAnimationFrame(()=>{["y","m","d","h"].forEach(k=>{const st=DR[k];if(st&&st.el.offsetParent)st.set(st.i>=0?st.i:st.init,false);});});}
$("dateGo").onclick=()=>{lastAct=performance.now();dateFromDrums();if(checkDate()){if(SHORT()){BIRTH_H=null;showStep("city");}else showStep("time");}};
$("timeGo").onclick=()=>{lastAct=performance.now();BIRTH_H=DR.h.v;showStep("city");};
$("timeSkip").onclick=()=>{lastAct=performance.now();BIRTH_H=null;showStep("city");};
$("placeX").onclick=()=>{$("placeQ").value="";$("placeList").innerHTML="";$("placeX").parentNode.classList.remove("has");if(!loading){PICK=null;setCand(null);mapFly(0);$("mapGo").style.visibility="hidden";$("mapL").textContent="";}$("placeQ").focus();};
// ── 날짜 숫자판 (손가락으로 8자리 · 키보드 숫자도 됨)
const DF=["by","bm","bd"],DL=[4,2,2];
function dateKey(k){lastAct=performance.now();$("dHint").classList.remove("err");
  if(k==="del"){for(let i=2;i>=0;i--){const v=$(DF[i]).value;if(v){$(DF[i]).value=v.slice(0,-1);break;}}}
  else{for(let i=0;i<3;i++){const el=$(DF[i]),v=el.value;if(v.length<DL[i]){el.value=v+k;
        if(i===1&&v===""&&+k>1)el.value="0"+k;if(i===2&&v===""&&+k>3)el.value="0"+k;break;}}}
  rewTarget();
  DF.forEach((f,i)=>$(f).classList.toggle("cur",$(f).value.length<DL[i]&&DF.slice(0,i).every((g,j)=>$(g).value.length===DL[j])));
  if(DF.every((f,i)=>$(f).value.length===DL[i])){if(checkDate())setTimeout(()=>{if(step==="date")showStep("city");},450);}}
$("keypad").addEventListener("pointerdown",e=>{const b=e.target.closest("button");if(!b)return;e.preventDefault();dateKey(b.dataset.k);});
addEventListener("keydown",e=>{if(true)return;if(/^[0-9]$/.test(e.key)){e.preventDefault();dateKey(e.key);}else if(e.key==="Backspace"){e.preventDefault();dateKey("del");}else if(e.key==="Enter"&&checkDate())showStep("city");});
$("map").addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();if(loading)return;lastAct=performance.now();const r=$("map").getBoundingClientRect(),M=MAPG||mapBox(performance.now());
  const x=e.clientX-r.left,y=e.clientY-r.top;
  // 위 머리줄(‹ EARTH)을 누르면 세계 지도로 돌아감
  if(y<M.HD){if(M.z>.5){PICK=null;CAND=null;clearTimeout(pickGo.tm);$("mapGo").style.visibility="hidden";$("mapL").textContent="";syncQ("");mapFly(0);}return;}
  // 큰 원 가까이 누르면 그 도시를 바로 고름
  const near=(list,rad)=>{let best=null,bd=rad;for(const p of list){const [px,py]=M.toXY(p[1],p[2]),d=Math.hypot(px-x,py-y);if(d<bd){bd=d;best=p;}}return best;};
  // 세계 화면에서 한반도 쪽을 누르면 (베이징·도쿄보다 한반도가 가까우면) 한반도로 날아감: 서울을 누르려다 베이징이 골라지지 않게
  if(M.z<.15){const [kx0,ky0]=M.toXY(36.4,127.8),dK=Math.hypot(kx0-x,ky0-y),p=near(WPLACES,20);
    if(dK<16||(p&&(()=>{const [px,py]=M.toXY(p[1],p[2]);return dK<Math.hypot(px-x,py-y);})())){mapFly(1);return;}
    if(p){tapCity(p);return;}}
  if(M.z<.9){mapFly(1);return;}   // 세계 화면에서 다른 곳을 누르면 한반도로 날아감
  {const p=near(KBIG_P,22);if(p){tapCity(p);return;}}
  const [la,lo]=M.toLL(x,y);
  if(!(la>32.5&&la<43.5&&lo>123.5&&lo<132))return;const lb=placeLabel(la,lo);pickT=performance.now();PICK={lat:+la.toFixed(3),lon:+lo.toFixed(3),name:placeName(la,lo),ko:lb.ko,en:lb.en,t:pickT};
  $("mapL").textContent=PICK.name;syncQ(PICK.name);$("mapGo").style.visibility="visible";clearTimeout(pickGo.tm);pickGo.tm=setTimeout(pickGo,3500);});
$("mapGo").onclick=()=>pickGo();
// 도시를 다 고르면 지도와 찾기 칸을 거두고, 고른 도시 이름만 가운데에 남김 (또 입력해야 하나 헷갈리지 않게)
function cityDone(name,line){const sec=document.querySelector('#ask section[data-s="city"]'),h=$("cHint");if(name==null){sec.classList.remove("picked");h.textContent="";return;}
  sec.classList.add("picked");h.textContent="";const n=document.createElement("span");n.className="cn serif";n.textContent=name;const l=document.createElement("span");l.className="cl";l.textContent=line;h.append(n,l);}
async function pickGo(){clearTimeout(pickGo.tm);if(!PICK||loading||S!=="ask"||step!=="city")return;loading=true;$("mapGo").style.visibility="hidden";$("placeList").innerHTML="";cityDone(PICK.name,L_("그날의 바람을 불러오는 중…","bringing back that day's wind…"));
  const P0=PICK;P0.loading=true;mapFly(P0.w?0:1);const date=checkDate()||"1985-03-14";
  // 태어난 날의 바람 + 그 뒤 해마다 생일의 바람 + 오늘 같은 자리의 바람을 함께 불러옴
  const [r,nw]=await Promise.all([loadBirth(date,PICK,true),loadToday(PICK).catch(()=>null)]);B=r.b;WCB=windChar(B);
  RINGS=B.real&&B.ringsReal&&!B.stored?r.rings:null;NOW=B.real&&nw?nw:null;   // 둘 다 실제 기록일 때만 견줌
  // 카드에 그날 24시간 바람의 선과 평균 숫자를 새긴 뒤, 잠깐 보여 주고 넘어감
  P0.loading=false;P0.hours=B.hours.slice();P0.avg=B.hours.reduce((a,v)=>a+v,0)/B.hours.length;cityDone(P0.name,L_(`그날의 평균 바람 ${P0.avg.toFixed(1)} m/s`,`avg wind that day ${P0.avg.toFixed(1)} m/s`));
  const wait=Math.max(0,P0.t-performance.now())+(SHORT()?1200:2200);await new Promise(res=>setTimeout(res,wait));loading=false;
  if(S!=="ask"||step!=="city"||PICK!==P0)return;
  lines=[];myStar=null;breathIdle=0;intro1();}
let loading=false;

// ── 설명 (한 장씩)
// 글은 한 줄씩: 한 줄이 떠오르고, 잠깐 머물고, 사라진 뒤 다음 줄 (줄은 <br> 또는 " · " 로 나눔)
function say(lab,title,sub,btns,auto,autoFn,sp=1){clearTimeout(say.tm);(say.tl||[]).forEach(clearTimeout);say.tl=[];
  const T=$("sT"),lines=[title,...String(sub||"").split(/<br\s*\/?>|\s·\s/)].map(s=>s.trim()).filter(Boolean),FD=500,
    per=ln=>((SHORT()?900:1300)+Math.min(1500,ln.replace(/<[^>]*>/g,"").length*(SHORT()?22:35)))*sp,keep=btns.length>0;
  $("sL").textContent=lab;$("sS").innerHTML="";$("sB").innerHTML="";T.style.transition=`opacity ${FD}ms ease`;T.style.opacity=0;
  let t0=0;lines.forEach((ln,i)=>{const d=per(ln),last=i===lines.length-1;
    say.tl.push(setTimeout(()=>{T.innerHTML=ln;T.style.fontSize=i?"clamp(18px,2.7vw,28px)":"";T.style.color=i?"#d8d8d6":"";requestAnimationFrame(()=>requestAnimationFrame(()=>T.style.opacity=1));},t0));
    if(!(last&&keep))say.tl.push(setTimeout(()=>T.style.opacity=0,t0+FD+d));
    t0+=FD*2+d;});
  const tB=keep?t0-FD:0;
  say.tl.push(setTimeout(()=>btns.forEach(b=>{const e=document.createElement("button");e.className="btn"+(b.ghost?" ghost":"");e.innerHTML=b.t;e.onclick=()=>{clearTimeout(say.tm);say.tl.forEach(clearTimeout);b.fn();};$("sB").appendChild(e);}),tB));
  if(auto)say.tm=setTimeout(autoFn,Math.max(auto,t0));}
function intro1(){go("say1");const d=new Date(B.date+"T00:00:00");
  say("",L_("당신이 처음 숨 쉰 날의 바람","The wind on the day of your first breath"),`${fmtDate(d)}${BIRTH_H!=null?" "+hourName(BIRTH_H):""}, ${B.city} · ${windWord(WCB)} · ${L_("그날 24시간의 바람이 지금 다시 붑니다","those 24 hours of wind blow again now")}${B.real?(B.stored&&B.storeCity&&B.storeCity!==B.city?L_(` · ${B.storeCity}의 기록`,` · record from ${B.storeCity}`):""):L_(" · 날짜로 그린 바람"," · drawn from the date")}`,
    [{t:L_("바람 보기","See the wind"),fn:()=>go("day")}],SHORT()?2500:6000,()=>go("day"));}
// 2분 모드: 숨 쉬는 방법을 고르지 않고 바로 시작 (센서 → 마이크 → 안 되면 화면 누르기)
// 마이크를 열지 못하면(권한 거절·마이크 없음) 화면 누르기로 바뀌고, 숨 화면 아래에 그 사실을 한 줄로 알림
let MICFAIL=false;
async function breathNow(){if(S!=="say2")return;if(TOUCH_ONLY()){mode="touch";MICFAIL=false;go("breath");return;}if(pollSensor())mode="sensor";else if(CFG.breathIn==="quiet")mode="touch";else{const ok=analyser?true:await useMic().catch(()=>false);mode=ok?"mic":"touch";MICFAIL=!ok;}if(S==="say2")go("breath");}
function intro2(){go("say2");
  if(SHORT()){say("",L_("여섯 번, 숨을 내쉬세요","Breathe out six times"),L_("끝까지 닿으면 이어진 줄, 중간에 멈추면 끊긴 줄","Reach the end for an unbroken line; stop midway for a broken one"),[],2500,breathNow,.65);return;}
  say("",L_("여섯 번, 숨을 내쉬세요","Breathe out six times"),L_("숨이 바람을 밀어내며 줄을 새깁니다.<br>줄 끝까지 닿으면 이어진 줄, 중간에 멈추면 끊긴 줄이 돼요.","Your breath pushes the wind aside and carves a line.<br>Reach the end and it stays unbroken; stop midway and it breaks."),
    TOUCH_ONLY()?[{t:L_("화면을 눌러서","Press the screen"),fn:()=>{mode="touch";go("breath");}}]:[...(pollSensor()?[{t:L_("숨구멍에 숨 쉬기","Breathe into the breath hole"),fn:()=>{mode="sensor";go("breath");}}]:[]),...(CFG.breathIn==="quiet"?[]:[{t:L_("마이크로 숨 쉬기","Breathe into the microphone"),fn:async()=>{const ok=analyser?true:await useMic();if(ok)mode="mic";else{mode="touch";}MICFAIL=!ok;go("breath");}}]),{t:L_("화면을 눌러서","Press the screen"),ghost:true,fn:()=>{mode="touch";go("breath");}}],
    30000,()=>{mode=TOUCH_ONLY()?"touch":pollSensor()?"sensor":analyser&&CFG.breathIn!=="quiet"?"mic":"touch";go("breath");},.65);}

// ── 바람으로 된 괘
let HEXC=null;
function hexGeo(){const lw=Math.min(W*.42,460,H*.62),gap=Math.min(lw*.16,H*.085);return {lw,gap,band:gap*.42,x0:CXv-lw/2,y0:CYv-gap*.4};}
function bundle(x0,lw,yc,band,yin,n,seed){const r=seeded(seed),core=new Path2D(),tail=new Path2D();
  for(let s=0;s<n;s++){const off=(r()-.5)*band,ph=r()*6.28,ext=lw*(.14+r()*.18),side=off>=0?1:-1;let inC=false,inT=false;
    for(let x=x0-ext;x<=x0+lw+ext;x+=3){const u=(x-x0)/lw,inBar=u>=0&&u<=1;let y=yc+off+Math.sin(x*.02+ph)*1.2;
      if(!inBar){const d=u<0?-u:u-1;y=yc+off*(1+d*7)+Math.sin(x*.015+ph)*d*lw*.09;}
      let skip=false;if(yin&&inBar){const m=Math.abs(u-.5),push=Math.max(0,.1-m)/.1;y+=side*push*push*band*1.7;if(m<.055)skip=true;}
      const P=inBar?core:tail;
      if(skip){inC=inT=false;continue;}
      if(inBar){if(!inC){core.moveTo(x,y);inC=true;inT=false;}else core.lineTo(x,y);}else{if(!inT){tail.moveTo(x,y);inT=true;inC=false;}else tail.lineTo(x,y);}}}
  return {core,tail};}
function hexPaths(){const G0=hexGeo();if(HEXC&&HEXC.W===W&&HEXC.H===H)return HEXC;HEXC={W,H,G:G0,yang:[],yin:[]};
  for(let i=0;i<6;i++){const yc=G0.y0+2.5*G0.gap-i*G0.gap;HEXC.yang.push(bundle(G0.x0,G0.lw,yc,G0.band,false,46,11+i*7));HEXC.yin.push(bundle(G0.x0,G0.lw,yc,G0.band,true,46,11+i*7));}return HEXC;}
function drawBundle(c,b,t,a,clipW){c.save();if(clipW!=null){c.beginPath();c.rect(0,0,clipW,H);c.clip();}
  c.lineCap="round";c.lineWidth=.8;c.strokeStyle=`rgba(242,242,240,${.5*a})`;c.stroke(b.core);c.strokeStyle=`rgba(242,242,240,${.12*a})`;c.stroke(b.tail);
  c.setLineDash([60,40]);c.lineDashOffset=-t*55;c.strokeStyle=`rgba(242,242,240,${.5*a})`;c.stroke(b.core);c.strokeStyle=`rgba(242,242,240,${.18*a})`;c.stroke(b.tail);c.restore();}
function drawHex(c,now,t,alpha,scale,rot){const P=hexPaths(),G0=P.G,cur=inB&&lines.length<6?(now-bStart)/1000:0;
  c.save();if(scale!=null){c.translate(CXv,G0.y0);c.rotate(rot||0);c.scale(scale,scale);c.translate(-CXv,-G0.y0);}
  for(let i=0;i<6;i++){const L=lines[i],yc=G0.y0+2.5*G0.gap-i*G0.gap;
    if(L){const born=ramp(now,L.born,L.born+700);drawBundle(c,L.yang?P.yang[i]:P.yin[i],t,alpha*(L.auto?.55:1),born<1?G0.x0-G0.lw*.3+born*G0.lw*1.6:null);}
    else if(scale==null){c.setLineDash([2,7]);c.strokeStyle=`rgba(242,242,240,${i===lines.length?.35:.13})`;c.lineWidth=1;c.beginPath();c.moveTo(G0.x0,yc);c.lineTo(G0.x0+G0.lw,yc);c.stroke();c.setLineDash([]);
      if(i===lines.length&&cur>0)drawBundle(c,P.yang[i],t,.9,G0.x0+G0.lw*Math.min(1,cur/YANG));}}
  c.restore();}

function voidRows(now,full){const cur=inB&&lines.length<6?(now-bStart)/1000:0,rows=[];
  for(let i=0;i<6;i++){const L=lines[i];
    if(L){const w0=L.w0==null?0:L.w0;rows.push({yang:L.yang,w:full?1:w0+(1-w0)*ease(ramp(now,L.born,L.born+800)),a:L.auto?.7:1});}
    else if(!full&&i===lines.length&&cur>0)rows.push({yang:true,w:Math.min(1,cur/yangT()),a:1});else rows.push(null);}return rows;}
function eraseVoid(G,rows,k,a){tx.save();tx.globalCompositeOperation="destination-out";tx.fillStyle=`rgba(0,0,0,${a*k})`;const bh=G.gap*.27;
  rows.forEach((r,i)=>{if(!r)return;const yc=G.y0+2.5*G.gap-i*G.gap,w=r.w*G.lw;
    if(r.yang)tx.fillRect(G.x0,yc-bh,w,bh*2);else{const h=G.lw*.425;tx.fillRect(G.x0,yc-bh,Math.min(w,h),bh*2);if(w>G.lw-h)tx.fillRect(G.x0+G.lw-h,yc-bh,w-(G.lw-h),bh*2);}});tx.restore();}
function drawBreathMarks(c,G,now){const k=clamp(K,.75,1.3),T=yangT(),cur=inB&&lines.length<6?(now-bStart)/1000:0,narrow=W<700,yr=i=>G.y0+2.5*G.gap-i*G.gap;
  c.save();c.font=`${12*k}px ${MONO}`;c.textBaseline="middle";c.shadowColor="rgba(0,0,0,.9)";c.shadowBlur=8;
  // 지금 새기는 줄: 끝 눈금, 끝까지 걸리는 시간, 숨의 앞머리
  if(lines.length<6){const i=lines.length,yc=yr(i),xe=G.x0+G.lw;c.fillStyle="rgba(242,242,240,.6)";c.fillRect(xe-1,yc-G.gap*.24,2,G.gap*.48);
    c.textAlign="left";c.fillStyle="rgba(242,242,240,.65)";c.fillText(narrow?`${T.toFixed(1)}s`:L_(`끝까지 ${T.toFixed(1)}초`,`end · ${T.toFixed(1)} s`),xe+12*k,yc);
    if(cur>0){const u=Math.min(1,cur/T),x=G.x0+u*G.lw;c.shadowBlur=0;c.globalCompositeOperation="lighter";glow(c,x,yc,G.gap*(u>=1?1.4:.85),u>=1?.8:.5);c.globalCompositeOperation="source-over";c.shadowBlur=8;
      if(u>=1){c.fillStyle="#f2f2f0";c.fillText(L_("이어진 줄 ⚊","unbroken ⚊"),xe+12*k,yc+17*k);}}}
  // 새겨진 줄: 무엇이 되었는지, 몇 초였는지
  lines.forEach((L,i)=>{const a=ramp(now,L.born+250,L.born+900);if(a<=0)return;c.globalAlpha=a*.85;c.fillStyle="#e6e6e4";c.textAlign="left";
    const sec=L.auto?L_("저절로","auto"):L.len.toFixed(1)+L_("초","s");c.fillText(narrow?`${L.yang?"⚊":"⚋"} ${sec}`:`${L.yang?L_("⚊ 이어진 줄","⚊ unbroken"):L_("⚋ 끊긴 줄","⚋ broken")}  ${sec}`,G.x0+G.lw+12*k,yr(i));});
  // 세 줄이 모이면: 아래 세 숨, 위 세 숨이 어떤 괘(하늘·땅·물…)가 되었는지
  c.globalAlpha=1;c.textAlign="right";[[0,"아래 세 숨","lower three"],[3,"위 세 숨","upper three"]].forEach(([s0,ko,en])=>{if(lines.length<s0+3)return;
    const tri=lines.slice(s0,s0+3).map(l=>l.yang?"1":"0").join(""),a=ramp(now,lines[s0+2].born+600,lines[s0+2].born+1500);if(a<=0)return;const yc=yr(s0+1),x=G.x0-14*k;
    c.globalAlpha=a;c.fillStyle="#f2f2f0";c.font=`300 ${18*k}px ${SERIF}`;c.fillText(`${LANG==="en"?TRI_EN[tri]:TRI_KO[tri]} ${TRI_SYM[TRI[tri]]}`,x-8*k,yc-8*k);
    c.fillStyle="#b0b0b0";c.font=`${11*k}px ${MONO}`;c.fillText(L_(ko,en),x-8*k,yc+13*k);c.shadowBlur=0;c.strokeStyle=`rgba(242,242,240,${.4*a})`;c.lineWidth=1;
    const y1=yr(s0)+G.gap*.3,y2=yr(s0+2)-G.gap*.3;c.beginPath();c.moveTo(x+4,y1);c.lineTo(x,y1);c.lineTo(x,y2);c.lineTo(x+4,y2);c.stroke();c.shadowBlur=8;});
  c.restore();}
// 숨이 새긴 줄을 흰 입자로: 가운데는 촘촘하고 가장자리는 성기게 반짝이는 점들이 모여 한 줄이 됨.
// 이어진 줄(양)은 한 줄, 끊긴 줄(음)은 가운데가 빈 두 줄. 줄이 자라는 앞머리에서는 점들이 흩날리다 제자리로 내려앉음.
const BARP=[];
function barParts(i){if(BARP[i])return BARP[i];const r=seeded(101+i*37),n=1500,u=new Float32Array(n),dy=new Float32Array(n),ph=new Float32Array(n),sz=new Float32Array(n),al=new Float32Array(n);
  for(let j=0;j<n;j++){u[j]=r();const gs=(r()+r()+r()-1.5)/1.5;dy[j]=gs*(r()<.12?2.2:1);ph[j]=r()*6.283;sz[j]=1+r()*1.5;al[j]=Math.exp(-dy[j]*dy[j]*1.6);}
  return BARP[i]={n,u,dy,ph,sz,al};}
function drawBars(c,G,rows,k){if(!rows||!(k>0))return;const bh=Math.max(3.5,G.gap*.12),gapU=(1-.425*2)/2,t=performance.now()/1000,sc=clamp(G.lw/420,.35,1.4);
  c.save();c.globalCompositeOperation="lighter";c.fillStyle="#fff";
  rows.forEach((r,i)=>{if(!r||!(r.w>0))return;const P=barParts(i),yc=G.y0+2.5*G.gap-i*G.gap,wpx=r.w*G.lw,base=(r.a<1?.55:.95)*k,front=Math.max(8,G.lw*.07);
    for(let j=0;j<P.n;j++){const u=P.u[j];if(!r.yang&&Math.abs(u-.5)<gapU)continue;const xr=u*G.lw;if(xr>wpx)continue;
      const f=r.w<1?clamp((wpx-xr)/front,0,1):1,sp=1-f;                       // 앞머리일수록 흩날림
      const x=G.x0+xr-sp*sp*front*.8*Math.sin(P.ph[j]),y=yc+P.dy[j]*bh*.9+Math.sin(t*1.7+P.ph[j])*.5+sp*sp*(P.dy[j]>=0?1:-1)*bh*2.2;
      const a=base*P.al[j]*(.62+.38*Math.sin(t*2.3+P.ph[j]*3))*(.35+.65*f);if(a<.02)continue;
      c.globalAlpha=Math.min(1,a);const s=P.sz[j]*sc;c.fillRect(x-s/2,y-s/2,s,s);}});
  c.restore();}
function drawGuides(c,G){for(let i=lines.length;i<6;i++){const yc=G.y0+2.5*G.gap-i*G.gap;c.fillStyle=`rgba(242,242,240,${i===lines.length?.4:.14})`;
    for(let x=G.x0;x<=G.x0+G.lw;x+=9)c.fillRect(x-.7,yc-.7,1.4,1.4);}}

// ── 숨
function addLine(len,auto){const T0=yangT(),yang=auto?len>=2:len>=T0;lines.push({len,yang,auto:!!auto,ms:!auto&&SENS.on?SENS.peak:null,born:performance.now(),w0:auto?0:Math.min(1,len/T0),th:T0});
  lineSound(lines.length-1,yang);if(lines.length===6)setTimeout(()=>{if(S==="breath")startStar();},1000);}
function trackBreath(now){const lv=level();det+= (lv-det)*(lv>det?.45:.25);smooth+=(lv-smooth)*.06;
  if(!inB&&det>.3){inB=true;bStart=now;SENS.peak=0;}if(inB&&SENS.on)SENS.peak=Math.max(SENS.peak,SENS.ms);
  if(inB&&det<.12){inB=false;const len=(now-bStart)/1000;if(len>=.35&&lines.length<6){addLine(len);breathIdle=0;}}}
fx.addEventListener("pointerdown",e=>{lastAct=performance.now();if(S==="idle"){idleTap();return;}touching=true;});
addEventListener("pointerup",()=>touching=false);addEventListener("pointercancel",()=>touching=false);
addEventListener("keydown",e=>{if(e.code!=="Space"||e.target.tagName==="INPUT")return;e.preventDefault();lastAct=performance.now();if(S==="idle")idleTap();else touching=true;});
addEventListener("keyup",e=>{if(e.code==="Space")touching=false;});
$("idle").addEventListener("pointerdown",e=>{e.stopPropagation();lastAct=performance.now();idleTap();});

// ── 별
function loadStars(){try{STARS=JSON.parse(localStorage.getItem("fb2_stars")||"[]").filter(s=>s&&isFinite(s.a)&&isFinite(s.d)&&/^[01]{6}$/.test(s.b));}catch(e){STARS=[];}}
function saveStar(){if(!myStar||myStar.saved)return;myStar.saved=true;STARS.push({a:myStar.a,d:myStar.d,b:myStar.b,n:myStar.n,no:myStar.no,t:Date.now()});try{localStorage.setItem("fb2_stars",JSON.stringify(STARS.slice(-20000)));}catch(e){}}
const starXY0=s=>{const a=s.a*Math.PI/180;return [CXv+Math.sin(a)*s.d*W*.4,CYv-Math.cos(a)*s.d*H*.36];};
const starXY=starXY0;   // 맨 처음 방식: 태어난 날 바람 방향·세기 자리 그대로 (겹쳐도 그대로)
function glow(c,x,y,r,a){if(!(r>0&&a>0))return;const gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(.16,`rgba(255,255,255,${a*.32})`);gr.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=gr;c.beginPath();c.arc(x,y,r,0,6.29);c.fill();}
function drawStar(c,x,y,R,bits,a){c.save();c.globalAlpha=a;c.strokeStyle="#fff";c.lineCap="round";c.lineWidth=Math.max(1,R*.045);
  for(let i=0;i<6;i++){const an=(90+60*i)*Math.PI/180,cs=Math.cos(an),sn=Math.sin(an),seg=(r1,r2)=>{c.beginPath();c.moveTo(x+cs*R*r1,y+sn*R*r1);c.lineTo(x+cs*R*r2,y+sn*R*r2);c.stroke();};
    if(bits[i]==="1")seg(.22,1);else{seg(.22,.5);seg(.62,.88);}}
  c.lineWidth=1;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const L=R*3.4,gr=c.createLinearGradient(x,y,x+dx*L,y+dy*L);gr.addColorStop(0,"rgba(255,255,255,.85)");gr.addColorStop(1,"rgba(255,255,255,0)");c.strokeStyle=gr;c.beginPath();c.moveTo(x,y);c.lineTo(x+dx*L,y+dy*L);c.stroke();}
  c.restore();}
// ── 괘의 행성: 위 반구 = 위 괘, 아래 반구 = 아래 괘 (모두 흰 점)
const PH=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v);};
const PN=(u,v)=>{const i=Math.floor(u),j=Math.floor(v),fu=u-i,fv=v-j,a=PH(i,j),b=PH(i+1,j),c=PH(i,j+1),d=PH(i+1,j+1),su=fu*fu*(3-2*fu),sv=fv*fv*(3-2*fv);return a+(b-a)*su+(c-a)*sv+(a-b-c+d)*su*sv;};
const PF=(u,v)=>PN(u,v)*.55+PN(u*2.1,v*2.1)*.3+PN(u*4.3,v*4.3)*.15;
const TRIG={"111":{f:(lo,la)=>.8+.15*PN(lo*20,la*20),s:.55},                       // 하늘
 "000":{f:(lo,la)=>.08+.62*Math.pow(PF(lo*4,la*14),1.6),s:1.35},                     // 땅
 "100":{f:(lo,la)=>.1+.78*Math.pow(.5+.5*Math.sin(lo*7+la*5+2.2*Math.sin(la*6+lo*2)),6),s:.8}, // 우레
 "011":{f:(lo,la)=>{let m=0;for(let k=0;k<4;k++){const y0=-1+k*.55+.2*Math.sin(k*3),yy=y0+.25*Math.sign(Math.sin(lo*7+k))*Math.pow(Math.abs(Math.sin(lo*7+k)),.3);m=Math.max(m,Math.exp(-((la-yy*.6)**2)/.0012));}return .08+.88*m;},s:.8}, // 바람
 "010":{f:(lo,la)=>.1+.75*Math.pow(.5+.5*Math.sin(la*34+1.6*Math.sin(lo*5)),4),s:.75},      // 물
 "101":{f:(lo,la,z)=>.08+.8*Math.pow(PF(lo*5,la*9+lo*3),2.2)+.55*Math.pow(1-z,2),s:.85,fl:1}, // 불
 "001":{f:(lo,la)=>{const n=PF(lo*6+9,la*6);return .1+.85*Math.pow(1-Math.abs(n*2-1),4);},s:1}, // 산
 "110":{f:(lo,la)=>{const d=Math.hypot(lo*.9-.15,la-.05);return .06+.88*Math.pow(.5+.5*Math.cos(d*38),6)*Math.exp(-d*1.1);},s:.7}}; // 못
const PCACHE={};
function planetSprite(b,size){const key=b+"@"+size;if(PCACHE[key])return PCACHE[key];
  const pad=Math.ceil(size*.14),cv=document.createElement("canvas");cv.width=cv.height=size+pad*2;const x=cv.getContext("2d"),r=size/2,cx=r+pad,cy=r+pad;
  const A=TRIG[b.slice(3,6)]||TRIG["111"],B=TRIG[b.slice(0,3)]||TRIG["000"],rnd=seeded(parseInt(b,2)*977+size),n=Math.round(Math.min(130000,size*size*.9));
  x.fillStyle="#000";x.beginPath();x.arc(cx,cy,r,0,6.29);x.fill();x.fillStyle="#f2f2f0";
  for(let k=0;k<n;k++){const a=rnd()*6.283,q=Math.sqrt(rnd()),px=Math.cos(a)*q,py=Math.sin(a)*q,z=Math.sqrt(Math.max(0,1-px*px-py*py)),la=Math.asin(-py),lon=Math.atan2(px,z),t=la>.04*Math.sin(lon*6)?A:B;
    const sh=.25+.75*Math.max(0,-.45*px-.35*py+.82*z),p=t.f(lon,la,z)*sh;if(rnd()<p){x.globalAlpha=Math.min(1,.35+p*.75);x.beginPath();x.arc(cx+px*r,cy+py*r,Math.max(.45,r*.0035*t.s*(.6+rnd()*.8)+.3),0,6.283);x.fill();}}
  [A,B].forEach((t,h)=>{if(!t.fl)return;for(let k=0;k<n*.03;k++){const a=(h?0:Math.PI)+(.12+rnd()*.76)*Math.PI,d=1+Math.pow(rnd(),3)*.1;x.globalAlpha=.15+.55*(1.1-d)/.1;x.beginPath();x.arc(cx+Math.cos(a)*r*d,cy+Math.sin(a)*r*d,Math.max(.45,r*.003+.3),0,6.283);x.fill();}});
  x.globalAlpha=1;return PCACHE[key]={cv,pad};}
// 고리: 한 바퀴가 그날의 24시간. 바람이 센 시간일수록 고리가 굵고 촘촘함. 기울기는 그날 바람이 불어 간 쪽
const RCACHE={};
function ringTilt(d){let th=bearingToAngle((d+180)%360);th=((th%Math.PI)+Math.PI)%Math.PI;if(th>Math.PI/2)th-=Math.PI;return th*.6;}
function ringSprite(w,d,sz,bh){const key=w.join(",")+"|"+Math.round(d)+"|"+bh+"@"+sz;if(RCACHE[key])return RCACHE[key];const S=Math.ceil(sz*1.8),mk=()=>{const c=document.createElement("canvas");c.width=c.height=S;return c;};
  const bk=mk(),fr=mk(),xb=bk.getContext("2d"),xf=fr.getContext("2d"),cx=S/2,r0=sz/2*1.42,sq=.27;const th=ringTilt(d);
  const vmx=Math.max(1,...w),ct=Math.cos(th),st=Math.sin(th),rnd=seeded(Math.round(w.reduce((a,c,i)=>a+c*(i+7)*31,0)+d*13)+sz),N=Math.round(sz*sz*.16);xb.fillStyle=xf.fillStyle="#f2f2f0";
  for(let k=0;k<N;k++){const ph=rnd()*6.2832,hf=ph/6.2832*24,i=Math.floor(hf)%24,j=(i+1)%24,f=hf-Math.floor(hf),v=w[i]*(1-f)+w[j]*f;const rel=v/vmx;if(rnd()>clamp(.03+rel*.22+Math.min(v,12)/12*.3,0,1))continue;
    const sp=.015+rel*.1+Math.min(v,14)/14*.3,rad=r0*(1+(rnd()-.5)*sp+(rnd()<.04?(rnd()-.3)*sp*2:0)),ex=Math.cos(ph)*rad,ey=Math.sin(ph)*rad*sq,X=cx+ex*ct-ey*st,Y=cx+ex*st+ey*ct,front=Math.sin(ph)>0,x=front?xf:xb;
    x.globalAlpha=(front?.3:.16)+.45*rnd()*rnd();x.beginPath();x.arc(X,Y,Math.max(.45,sz*.0026*(.6+rnd()*.8)),0,6.283);x.fill();}
  // 첫 숨의 시각: 고리 위 한 자리가 밝게
  if(bh!=null&&bh>=0&&bh<24)for(let k=0;k<N*.02;k++){const ph=((bh+.5)/24+(rnd()-.5)*.014)*6.2832,rad=r0*(1+(rnd()-.5)*.06),ex=Math.cos(ph)*rad,ey=Math.sin(ph)*rad*sq,X=cx+ex*ct-ey*st,Y=cx+ex*st+ey*ct,x=Math.sin(ph)>0?xf:xb;
    x.globalAlpha=.6+.4*rnd();x.beginPath();x.arc(X,Y,Math.max(.6,sz*.0034*(.7+rnd()*.6)),0,6.283);x.fill();}
  return RCACHE[key]={bk,fr,S};}
function drawPlanet(c,x,y,R,b,a,ring){if(!(R>.5)||!(a>0)||!/^[01]{6}$/.test(b||""))return;const sz=R>150?512:R>60?256:R>22?96:32,sp=planetSprite(b,sz),k=R*2/sz;
  // 띠(고리)는 위 세 숨과 아래 세 숨이 같은 괘일 때(같은 것이 두 번 나온 괘: 건·곤·감·리·진·손·간·태)만 두름
  let rs=null,ra=0;if(ring&&b.slice(0,3)===b.slice(3,6)&&ring.w&&ring.w.length===24&&R>=14){ra=a*clamp((R-14)/18,0,1);if(ra>0)rs=ringSprite(ring.w,ring.d||0,sz,ring.bh);}
  c.save();if(rs){c.globalAlpha=ra;c.drawImage(rs.bk,x-rs.S/2*k,y-rs.S/2*k,rs.S*k,rs.S*k);}c.globalAlpha=a;
  c.drawImage(sp.cv,x-(sz/2+sp.pad)*k,y-(sz/2+sp.pad)*k,sp.cv.width*k,sp.cv.height*k);if(rs){c.globalAlpha=ra;c.drawImage(rs.fr,x-rs.S/2*k,y-rs.S/2*k,rs.S*k,rs.S*k);}c.restore();}
function drawDotStar(c,x,y,R,bits,a,t){if(!(R>0&&a>0))return;c.save();c.globalAlpha=a;c.fillStyle="#f2f2f0";const step=Math.max(2.2,R*.065),sr=seeded(77);
  for(let i=0;i<6;i++){const an=(90+60*i)*Math.PI/180,cs=Math.cos(an),sn=Math.sin(an);
    for(let r=R*.16;r<=R;r+=step){const u=r/R;if(bits[i]!=="1"&&u>.46&&u<.64)continue;const f=1-u,tw=.75+.25*Math.sin(t*3+r*.3+i);
      c.globalAlpha=a*(.3+f*.7)*tw;c.beginPath();c.arc(x+cs*r,y+sn*r,Math.max(.5,(.35+f*1.3)*R*.028+.3),0,6.29);c.fill();}}
  for(let k=0;k<60;k++){const an=sr()*6.28,r=Math.pow(sr(),2)*R*.16;c.globalAlpha=a*.85;c.beginPath();c.arc(x+Math.cos(an)*r,y+Math.sin(an)*r,Math.max(.5,R*.012+.4),0,6.29);c.fill();}
  c.globalAlpha=a;c.beginPath();c.arc(x,y,Math.max(1.4,R*.045),0,6.29);c.fill();c.restore();}
function startStar(){if(S==="star")return;loadStars();paintGet(gua(lines).n);MEM=0;PST=0;SC=null;PBOX=null;const G=gua(lines),r=Math.random,toward=(B.dir+180)%360;
  myStar={a:(toward+(r()-.5)*16+360)%360,d:clamp(.22+Math.min(1,B.speed/8)*.72+(r()-.5)*.06,.15,.98),b:lines.map(l=>l.yang?"1":"0").join(""),n:G.n,no:STARS.reduce((m,s)=>Math.max(m,s.no||0),STARS.length)+1,saved:false,w:B.hours.map(v=>Math.round(clamp(+v||0,0,30)*10)/10),wd:Math.round(B.dir),bh:BIRTH_H};go("star");planBack(lines,performance.now()+2600/TSCALE("star"));}

// ── 결과 카드 (행성 + 짧은 글, 테두리 상자)
const TRI_KO={"111":"하늘","000":"땅","100":"우레","011":"바람","010":"물","101":"불","001":"산","110":"못"},TRI_EN={"111":"sky","000":"earth","100":"thunder","011":"wind","010":"water","101":"fire","001":"mountain","110":"lake"};
function wrapText(x,t,maxW){const out=[];t.split("\n").forEach(par=>{let line="";par.split(" ").forEach(w=>{const tr=line?line+" "+w:w;if(x.measureText(tr).width>maxW&&line){out.push(line);line=w;}else line=tr;});out.push(line);});return out;}
// ── 결과 카드: 도감 한 쪽처럼. 자료 한 줄 · 주석 달린 행성 도판 · 괘 · 숨의 차트 · 할 것/하지 말 것
// 소괘마다 [할 것, 하지 말 것, do, don't]
const DOS={"111":[["새벽 산책","큰 결정 하나","높은 곳에서 내려다보기","먼저 연락하기"],["서두르기","남 탓","밤새우기","허세"],["a dawn walk","one big decision","the view from up high","reaching out first"],["rushing","blaming others","all-nighters","bravado"]],
 "000":[["맨발로 걷기","끝까지 듣기","화분에 물 주기","일찍 자기"],["혼자 다 떠안기","거절 못 하기","비교하기","과식"],["walking barefoot","listening to the end","watering a plant","an early night"],["carrying it all alone","saying yes to everything","comparing","overeating"]],
 "100":[["미뤄 둔 일 시작","소리 내어 웃기","아침 운동","새 공책"],["놀라서 피하기","충동구매","커피 세 잔","같은 말 되풀이"],["starting the postponed thing","laughing out loud","a morning workout","a new notebook"],["flinching away","impulse buys","a third coffee","repeating yourself"]],
 "011":[["창문 열기","짧은 편지","새 길로 걷기","천천히 스며들기"],["밀어붙이기","결론 서두르기","소문","한자리에 오래 앉기"],["opening a window","a short letter","a new route","seeping in slowly"],["pushing hard","jumping to conclusions","gossip","sitting still too long"]],
 "010":[["물 한 잔 더","오래된 친구","깊은 숨","일기"],["혼자 걱정하기","밤늦은 메시지","빈속에 커피","지난 실수 곱씹기"],["one more glass of water","an old friend","a deep breath","a diary"],["worrying alone","late-night texts","coffee on an empty stomach","replaying old mistakes"]],
 "101":[["햇볕 쬐기","좋아한다고 말하기","사진 한 장","정리된 책상"],["화난 채 답장","겉모습만 꾸미기","자랑","과열"],["sunlight","saying what you love","one photograph","a clear desk"],["replying in anger","dressing up the surface","showing off","overheating"]],
 "001":[["멈추기","혼자 있는 시간","오래 걷기","하나만 하기"],["억지로 넘기","고집","걸으며 휴대폰","일 벌이기"],["stopping","time alone","a long walk","doing one thing"],["forcing it","stubbornness","phone while walking","starting new projects"]],
 "110":[["수다","단 것 조금","고맙다는 말","함께 먹는 밥"],["빈말","뒷말","혼자 삼키기","지나친 농담"],["a good chat","a little something sweet","saying thank you","a shared meal"],["empty words","talking behind backs","swallowing it alone","jokes that go too far"]]};
function pickN(arr,n,seed){const r=seeded(seed),a=arr.slice(),o=[];while(o.length<n&&a.length)o.push(a.splice(Math.floor(r()*a.length),1)[0]);return o;}
function makeCard(){const d=new Date(B.date+"T00:00:00"),G=gua(lines),T=gtx(G.n),bits=lines.map(l=>l.yang?"1":"0").join(""),up=bits.slice(3,6),lo=bits.slice(0,3),EN=LANG==="en",TN=t=>EN?TRI_EN[t]:TRI_KO[t];
  const RW=1080,RH=1380,c=document.createElement("canvas");c.width=RW;c.height=RH;const x=c.getContext("2d"),F=(w,s,f)=>`${w} ${s}px ${f||SANS}`,hr=y=>{x.strokeStyle="#2a2a2a";x.lineWidth=1;x.beginPath();x.moveTo(72,y+.5);x.lineTo(RW-72,y+.5);x.stroke();};
  const ring={w:myStar.w,d:myStar.wd,bh:myStar.bh};x.fillStyle="#0b0b0b";x.fillRect(0,0,RW,RH);
  // 머리
  x.fillStyle="#8a8a8a";x.font=F(400,19,MONO);x.fillText(EN?"THE WIND OF YOUR FIRST BREATH":"처음 숨 쉰 날의 바람",72,80);x.textAlign="right";x.fillText(myStar&&myStar.no?`No. ${myStar.no}`:"",RW-72,80);hr(108);
  // 자료 한 줄
  x.textAlign="center";x.fillStyle="#c4c4c4";x.font=F(400,19,MONO);const coord=isFinite(B.lat)?`${B.lat.toFixed(2)}°N ${B.lon.toFixed(2)}°E`:"",dir=dirName((B.dir+180)%360);
  x.fillText(`${B.date.replaceAll("-",".")}${myStar.bh!=null?"  "+hourName(myStar.bh):""}  ·  ${B.city}${coord?"  ·  "+coord:""}`,RW/2,156);
  x.fillStyle="#8a8a8a";x.fillText(L_(`${dir}쪽으로 초속 ${B.speed.toFixed(1)}m  ·  ${windWord(WCB)}`,`toward the ${dir}, ${B.speed.toFixed(1)} m/s  ·  ${windWord(WCB)}`),RW/2,188);
  // 오늘 같은 자리의 바람 (실제 기록이 있을 때만)
  if(NOW){const dv=NOW.speed-B.speed,dn=dirName((NOW.dir+180)%360),sg=`${dv>=0?"+":""}${dv.toFixed(1)}`;x.fillStyle="#6e6e6e";
    x.fillText(NOW.src==="live"?L_(`오늘 같은 자리  ·  ${dn}쪽으로 초속 ${NOW.speed.toFixed(1)}m  (${sg})`,`today, same place  ·  toward the ${dn}, ${NOW.speed.toFixed(1)} m/s  (${sg})`)
      :L_(`최근 ${NOW.date.replaceAll("-",".")} ${NOW.storeCity}  ·  ${dn}쪽으로 초속 ${NOW.speed.toFixed(1)}m  (${sg})`,`recent ${NOW.date.replaceAll("-",".")} ${NOW.storeCity}  ·  toward the ${dn}, ${NOW.speed.toFixed(1)} m/s  (${sg})`),RW/2,220);}
  // 도판: 행성과 주석
  const PO=paintGet(G.n);
  if(PO){const s=Math.min(700/PO.w,480/PO.h),bw=PO.w*s,bh=PO.h*s,bx=(RW-bw)/2,by=500-bh/2,rr=seeded(G.n*131+7),N=Math.round(bw*bh*.6);x.fillStyle="#f2f2f0";
    for(let i=0;i<N;i++){const px=rr()*bw,py=rr()*bh,L=PO.R[Math.min(PO.h-1,Math.floor(py/s))*PO.w+Math.min(PO.w-1,Math.floor(px/s))];if(rr()<Math.pow(L,1.6)*.6){x.globalAlpha=.35+.6*L;x.beginPath();x.arc(bx+px,by+py,.6+1.3*L,0,6.283);x.fill();}}x.globalAlpha=1;
    if(PO.T){x.save();x.globalCompositeOperation="multiply";x.drawImage(PO.T,bx,by,bw,bh);x.restore();}
    const sx=RW-72-40,sy=Math.min(760,by+bh-30);drawPlanet(x,sx,sy,36,bits,1);x.textAlign="center";x.fillStyle="#9a9a9a";x.font=F(400,15,MONO);x.fillText(`${TRI_SYM[TRI[up]]} ${TRI_SYM[TRI[lo]]}`,sx,sy+60);}
  else{
  const pcx=RW/2,pcy=500,PR=185;drawPlanet(x,pcx,pcy,PR,bits,1,ring);
    const note=(ax,ay,side,ty,t1,t2)=>{x.font=F(300,27,SERIF);const w1=x.measureText(t1).width;x.font=F(400,15,MONO);const w2=x.measureText(t2).width,tw=Math.max(w1,w2);
    const lx=side<0?72:RW-72,ex=side<0?lx+tw+18:lx-tw-18;x.strokeStyle="#707070";x.lineWidth=1.1;x.beginPath();x.moveTo(ex,ty-9);x.lineTo(ax,ay);x.stroke();
    x.fillStyle="#f2f2f0";x.beginPath();x.arc(ax,ay,3.2,0,6.283);x.fill();x.textAlign=side<0?"left":"right";x.font=F(300,27,SERIF);x.fillText(t1,lx,ty);x.fillStyle="#9a9a9a";x.font=F(400,15,MONO);x.fillText(t2,lx,ty+28);};
  note(pcx-PR*.42,pcy-PR*.6,-1,pcy-205,L_(`위 반구 · ${TN(up)} ${TRI_SYM[TRI[up]]}`,`upper half · ${TN(up)} ${TRI_SYM[TRI[up]]}`),L_("위 세 숨","upper three breaths"));
  note(pcx-PR*.4,pcy+PR*.62,-1,pcy+232,L_(`아래 반구 · ${TN(lo)} ${TRI_SYM[TRI[lo]]}`,`lower half · ${TN(lo)} ${TRI_SYM[TRI[lo]]}`),L_("아래 세 숨","lower three breaths"));
  if(up===lo){const th=ringTilt(ring.d),r0=PR*1.42,ends=[0,Math.PI].map(ph=>[pcx+Math.cos(ph)*r0*Math.cos(th),pcy+Math.cos(ph)*r0*Math.sin(th)]),e=ends[0][0]>ends[1][0]?ends[0]:ends[1];
    note(e[0],e[1],1,clamp(e[1]-70,240,pcy+232),L_("고리 · 그날 24시간의 바람","ring · that day's 24 hours of wind"),L_("굵을수록 바람이 셌던 시간","thicker where the wind was stronger"));}
  }
  // 괘
  x.textAlign="center";const title=T?`${T.name} ${T.ch}`:`${G.name} ${G.ch}`;x.fillStyle="#f2f2f0";x.font=F(300,84,SERIF);x.fillText(title,RW/2,880);
  if(T){x.fillStyle="#9a9a9a";x.font=F(300,29,SERIF);x.fillText(`‘${T.title}’`,RW/2,930);x.fillStyle="#e6e6e4";x.font=F(300,33,SERIF);wrapText(x,T.line,820).forEach((l,i)=>x.fillText(l,RW/2,1000+i*48));}
  hr(1130);
  // 물음 (숨의 차트, 할 것/하지 말 것은 뺌)
  if(T){x.textAlign="center";x.font=F(300,30,SERIF);x.fillStyle="#d0d0d0";x.fillText(T.q,RW/2,1212);}
  // 아래
  const today=new Date();x.fillStyle="#5e5e5e";x.font=F(400,15,MONO);x.textAlign="left";x.fillText(`${today.getFullYear()}.${today.getMonth()+1}.${today.getDate()}  ·  ${B.real?"Open-Meteo":L_("날짜로 그린 바람","drawn from the date")}  ·  ${L_("괘는 점괘가 아닌 상징입니다","a hexagram is a symbol, not a fortune")}`,72,RH-40);
  try{const q=qrcode(0,"L");q.addData(CARDURL||SITE);q.make();const n=q.getModuleCount(),cs=Math.max(2,Math.floor(170/n)),qs=n*cs,qx=RW-60-qs,qy=RH-30-qs;x.fillStyle="#fff";x.fillRect(qx-6,qy-6,qs+12,qs+12);x.fillStyle="#000";
    for(let rr=0;rr<n;rr++)for(let cc=0;cc<n;cc++)if(q.isDark(rr,cc))x.fillRect(qx+cc*cs,qy+rr*cs,cs,cs);}catch(e){}
  return c.toDataURL("image/png");}
let dl=null;try{window.claude&&claude.use&&claude.use("downloads").then(v=>dl=v).catch(()=>{});}catch(e){}
$("save").addEventListener("click",async e=>{lastAct=performance.now();if(!dl)return;e.preventDefault();try{const b=await (await fetch($("save").href)).blob();await dl.save({filename:"처음숨쉰날의바람.png",data:b});}catch(err){}});
$("again").onclick=()=>go("idle");
// ── 휴대폰으로 가져가는 카드
//   카드를 다시 그리는 데 필요한 것(날짜·곳·바람·괘·번호)만 주소의 # 뒤에 담아 QR로 보여 줌
//   # 뒤는 서버로 보내지지 않음: 관객의 휴대폰 안에서만 카드가 다시 그려지고, 어디에도 저장되지 않음
let CARDURL="";
const b64e=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),
  b64d=s=>decodeURIComponent(escape(atob(s.replace(/-/g,"+").replace(/_/g,"/"))));
function cardPayload(){const r1=v=>Math.round((+v||0)*10)/10,p={v:1,L:LANG,d:B.date,c:B.city,la:Math.round(B.lat*100)/100,lo:Math.round(B.lon*100)/100,s:r1(B.speed),r:Math.round(B.dir),re:B.real?1:0,
  b:lines.map(l=>l.yang?"1":"0").join(""),k:[WCB.storm,WCB.calm,WCB.chaos].map(v=>Math.round((+v||0)*100)/100),n:myStar.no,w:myStar.w.map(r1),wd:myStar.wd,h:myStar.bh};
  if(NOW)Object.assign(p,{ns:r1(NOW.speed),nr:Math.round(NOW.dir),nx:NOW.src==="live"?1:0,nd:NOW.date,nc:NOW.storeCity||""});return b64e(JSON.stringify(p));}
function drawTakeQR(url){const c=$("takeC");if(!c)return;try{const q=qrcode(0,"L");q.addData(url);q.make();const n=q.getModuleCount(),cs=4,S=(n+8)*cs;c.width=c.height=S;const x=c.getContext("2d");
  x.fillStyle="#fff";x.fillRect(0,0,S,S);x.fillStyle="#000";for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect((k+4)*cs,(r+4)*cs,cs,cs);$("takeQ").classList.remove("hidden");}catch(e){$("takeQ").classList.add("hidden");}}
function openCard(){try{return openCard0();}catch(e){return false;}}
function openCard0(){const m=/^#c=([A-Za-z0-9_-]+)$/.exec(location.hash);if(!m)return false;let p;try{p=JSON.parse(b64d(m[1]));}catch(e){return false;}
  if(!p||!/^\d{4}-\d\d-\d\d$/.test(p.d)||!/^[01]{6}$/.test(p.b)||!Array.isArray(p.w))return false;
  LANG=p.L==="en"?"en":"ko";B={date:p.d,city:String(p.c||""),lat:+p.la,lon:+p.lo,speed:+p.s||0,dir:+p.r||0,real:!!p.re,hours:p.w.map(Number)};
  lines=p.b.split("").map(c=>({yang:c==="1"}));myStar={no:p.n,w:B.hours,wd:+p.wd||0,bh:p.h==null?null:+p.h};const k=Array.isArray(p.k)?p.k:[0,0,0];WCB=Object.assign({},WC0,{storm:+k[0]||0,calm:+k[1]||0,chaos:+k[2]||0});
  NOW=p.ns!=null?{speed:+p.ns,dir:+p.nr||0,src:p.nx?"live":"stored",date:String(p.nd||""),storeCity:String(p.nc||"")}:null;CARDURL=location.href;
  const u=makeCard(),v=document.createElement("div");v.id="cardView";
  v.innerHTML=`<img alt="">
    <p class="serif">${L_("이미지를 길게 눌러 사진에 저장하세요","Press and hold the image to save it")}</p>
    <a class="btn" download="처음숨쉰날의바람.png">${L_("이미지 저장","Save image")}</a>
    <p class="note mono">${L_("이 카드는 당신의 휴대폰 안에서만 그려졌고, 어디에도 저장되지 않았습니다","This card was drawn only on your phone and is stored nowhere")}</p>`;
  v.querySelector("img").src=u;v.querySelector("a").href=u;document.body.appendChild(v);paintGet(gua(lines).n,()=>{try{const u2=makeCard();v.querySelector("img").src=u2;v.querySelector("a").href=u2;}catch(e){}});document.title=L_("처음 숨 쉰 날의 바람 · 나의 카드","The Wind of Your First Breath · my card");return true;}
function finish(){saveStar();try{CARDURL=SITE+"#c="+cardPayload();}catch(e){CARDURL="";}const u=makeCard();$("result").src=u;$("save").href=u;showArt(gua(lines));go("end");}
// ── 괘의 그림 (판매): artworks.js와 paintings 폴더 · 구매는 관객의 휴대폰에서 (QR) · 아이패드에는 아무것도 남지 않음
function showArt(G){const box=$("art"),im=$("artImg");box.classList.add("hidden");$("result").classList.remove("withArt");im.onload=null;im.removeAttribute("src");
  if(!CFG.shop||typeof ARTWORKS==="undefined")return;
  const a=ARTWORKS[G.n]||["",""],T=gtx(G.n),url=String(a[2]||(typeof SHOP_URL!=="undefined"?SHOP_URL:"")||"").trim(),sold=/판매\s*완료|sold/i.test(a[1]||"");
  $("artT").textContent=a[0]||(T?`${T.name} ${T.ch}`:`${G.name} ${G.ch}`);
  $("artS").textContent=typeof ART_SIZE!=="undefined"?L_(ART_SIZE,typeof ART_SIZE_EN!=="undefined"?ART_SIZE_EN:ART_SIZE):"";
  $("artP").textContent=sold?L_("판매되었습니다","Sold"):(a[1]||"");
  $("buy").classList.toggle("hidden",sold||!url);$("buy").dataset.url=url;
  im.onload=()=>{if(S!=="end"&&S!=="star")return;box.classList.remove("hidden");$("result").classList.add("withArt");};   // 사진이 있을 때만 그림 칸을 보임
  im.src="paintings/"+String(G.n).padStart(2,"0")+".jpg";}
$("buy").onclick=()=>{const u=$("buy").dataset.url;if(!u)return;lastAct=performance.now()+60000;   // QR을 보는 동안은 처음으로 돌아가지 않게 (1분 더)
  try{qrcode.stringToBytes=qrcode.stringToBytesFuncs["UTF-8"]||qrcode.stringToBytes;const q=qrcode(0,"M");q.addData(u);q.make();const n=q.getModuleCount(),cs=Math.max(4,Math.floor(680/(n+8))),c=$("qrC"),x=c.getContext("2d");
    c.width=c.height=(n+8)*cs;x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.fillStyle="#000";
    for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect((k+4)*cs,(r+4)*cs,cs,cs);}catch(e){return;}
  $("buyQ").classList.remove("hidden");};
// 끝 카드의 "이 괘 자세히 보기": 괘의 모양(위·아래 소성괘), 이야기, 오늘 해 볼 일, 질문 (점괘가 아닌 상징으로)
const TRI_K=[["건","乾","하늘","☰"],["진","震","우레","☳"],["감","坎","물","☵"],["간","艮","산","☶"],["곤","坤","땅","☷"],["손","巽","바람","☴"],["리","離","불","☲"],["태","兌","못","☱"]];
const iga=w=>w+((w.charCodeAt(w.length-1)-44032)%28?"이":"가");
const TRI_E=["Heaven","Thunder","Water","Mountain","Earth","Wind","Fire","Lake"];
function showGua(){if(!lines||lines.length<6)return;lastAct=performance.now();const G=gua(lines),T=gtx(G.n),R=GT[G.n]||GT[String(G.n)],
  lo=TRI[lines.slice(0,3).map(l=>l.yang?1:0).join("")],up=TRI[lines.slice(3,6).map(l=>l.yang?1:0).join("")],U=TRI_K[up],D=TRI_K[lo],en=LANG==="en";
  $("gBars").innerHTML=lines.slice().reverse().map(l=>l.yang?'<i class="y"></i>':'<i class="n"><s></s><s></s></i>').join("");
  $("gNo").textContent=en?`HEXAGRAM ${G.n} / 64`:`제${G.n}괘 · 64괘 가운데`;$("gName").textContent=`${T.name} ${T.ch}`;$("gTitle").textContent=T.title;
  $("gShape").textContent=en?`${TRI_E[up]} ${U[3]} above, ${TRI_E[lo]} ${D[3]} below.`:(up===lo?`위도 ${U[2]}(${U[0]} ${U[3]}), 아래도 ${D[2]}(${D[0]} ${D[3]}). ${iga(U[2])} 두 번 겹친 모양이에요.`:`위에는 ${U[2]}(${U[0]} ${U[3]}), 아래에는 ${D[2]}(${D[0]} ${D[3]}). ${D[2]} 위에 ${iga(U[2])} 놓인 모양이에요.`);
  const E=typeof GDETAIL!=="undefined"&&GDETAIL[G.n]?GDETAIL[G.n][en?"en":"ko"]:null,box=$("gDet");box.textContent="";
  const add=(tag,txt,cls)=>{const e=document.createElement(tag);e.textContent=txt;if(cls)e.className=cls;box.appendChild(e);};
  if(E){add("h4",E.t);add("blockquote",E.q);E.b.forEach(p=>add("p",p));add("p",E.last,"last");}else add("p",T.line);
  $("gShape").parentNode.classList.toggle("hidden",!!E);   // 에세이에 괘의 모양 풀이가 들어 있으면 따로 보여 주지 않음
  $("gDo").textContent=en?"":(R?R[3]:"");$("gDo").parentNode.classList.toggle("hidden",en||!R||!R[3]);$("gQ").textContent=T.q;
  [["gShapeL","괘의 모양","The shape"],["gDetL","이 괘의 이야기","About this hexagram"],["gDoL","오늘 해 볼 한 가지","One thing to try"],["gQL","나에게 묻기","A question for you"],["gNote","괘는 점괘가 아닌 상징입니다","The hexagram is a symbol, not a fortune"],["guaX","닫기","Close"]].forEach(([id,k,e])=>$(id).textContent=en?e:k);
  $("guaQ").scrollTop=0;$("guaQ").classList.remove("hidden");}
$("more").onclick=showGua;
$("guaX").onclick=()=>{lastAct=performance.now();$("guaQ").classList.add("hidden");};
$("guaQ").addEventListener("scroll",()=>{lastAct=performance.now();},{passive:true});
$("buyX").onclick=()=>{lastAct=performance.now();$("buyQ").classList.add("hidden");};

// ── 소리
$("snd").onclick=()=>{soundOn=!soundOn;initAudio();if(master)master.gain.setTargetAtTime(soundOn?.7:0,ac.currentTime,.1);$("snd").textContent=soundOn?L_("소리 켜짐","Sound on"):L_("소리 꺼짐","Sound off");};
function windSound(v,f){if(!ac||!windGain||!isFinite(v)||!isFinite(f))return;{const r=backLevel();if(r>0){v=Math.max(v,.05+r*.16);f=Math.max(f,300+r*700);}}windGain.gain.setTargetAtTime(v,ac.currentTime,.3);windFilt.frequency.setTargetAtTime(f,ac.currentTime,.4);fanStep(v);}
// 선풍기 모빌의 세기: 바람 소리를 따라감 (그날 바람이 셀수록 세게) · 숨 쉬는 차례와 그 설명에서는 멈춤 (마이크가 선풍기 소리를 숨으로 듣지 않게)
//   첫 화면·카드에서는 아주 약하게 불어 모빌이 살짝 흔들림 · 담당자 설정의 "선풍기 시험"은 6초 동안 가장 세게
function fanStep(v){let L=S==="breath"||S==="say2"?0:S==="idle"||S==="end"||S==="ask"||S==="say1"?+CFG.fanIdle||0:clamp((v-.04)/.22,0,1);   // 초속 4m 바람 ≈ 절반, 초속 8m 넘으면 가장 세게
  {const r=backLevel();if(r>=0)L=r;}
  if(performance.now()<fanTestEnd)L=1;fanSet(L);}
// 숨 되돌려 불기: 괘가 별로 모인 뒤, 관객이 쉰 숨 여섯 번을 쉰 순서대로 선풍기가 되돌려 붊
//   숨의 길이 그대로 (전체 약 8초 안에 맞춤) · 이어진 줄(긴 숨)은 한 번 길게, 끊긴 줄(짧은 숨)은 두 번 짧게 · 숨 사이 0.5초 쉼
//   선풍기를 끈 곳에서도 바람 소리가 숨을 따라 함께 일어남 · 담당자 설정에서 끌 수 있음 (CFG.fanBack)
let BB=null;
function planBack(ls,t0){if(!CFG.fanBack||!ls.length){BB=null;return;}
  const GAP=.5,BUD=8,ds=ls.map(l=>clamp(+l.len||0,.4,3)),k=Math.min(1,(BUD-GAP*(ls.length-1))/ds.reduce((s,x)=>s+x,0)),segs=[];let t=t0;
  ls.forEach((l,i)=>{const dd=Math.max(.5,ds[i]*k)*1000;
    if(l.yang)segs.push([t,t+dd,1]);else{const p=Math.max(350,(dd-300)/2);segs.push([t,t+p,.8],[t+p+300,t+2*p+300,.8]);}
    t=segs[segs.length-1][1]+GAP*1000;});
  BB={segs,end:t};}
function backLevel(){if(!BB||(S!=="star"&&S!=="end"))return -1;const n=performance.now();if(n<BB.segs[0][0])return 0;if(n>BB.end){BB=null;return -1;}
  for(const s of BB.segs)if(n>=s[0]&&n<s[1])return s[2];return 0;}

// ── 매 프레임
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(S!=="star"&&(TINT||COLA)){COLA=0;if(tg){tg.clearRect(0,0,W,H);tn.style.opacity=0;}TINT=false;}if(S!=="breath"){BPk=0;BP=null;}PL=PLn;PLn=null;if(!(S==="idle"||S==="ask"||S==="say1"||S==="say2"||S==="end"||S==="star")&&(MEM||PST||SC)){MEM=0;PST=0;GUST=0;SC=null;PBOX=null;}const t=now/1000,e=(now-sT)/1000*TSCALE(S);perfTune(now-last0);last0=now;
  VT=t;const fadeA=S==="star"&&e>2.4&&e<3?.06:SC?.07:.045-.012*MEM-.004*PST+(PBOX&&PBOX.m?.09*PBOX.m.e:0);if(GL)glFade(fadeA);else{tx.globalCompositeOperation="destination-out";tx.fillStyle=`rgba(0,0,0,${fadeA})`;tx.fillRect(0,0,W,H);tx.globalCompositeOperation="source-over";}
  g.clearRect(0,0,W,H);CH=(B&&(S==="say1"||S==="day"||S==="cmp"||S==="say2"||S==="breath"||S==="star"))?WCB:WC0;let alpha=.5;if(S!=="breath"&&S!=="star")VOID=null;tx.lineWidth=.8;tx.lineCap="round";
  if(S==="idle"||S==="ask"||S==="say1"||S==="say2"||S==="end"){
    let wa=S==="say2"&&B?bearingToAngle((B.dir+180)%360):-.12,ws=.45,rv=0;if(S==="ask"){rv=rewStep(dt);wa=Math.PI-.12;ws=.45+Math.min(2.6,rv*.12);}const planetsNow=paintStep(now,dt);ws*=1-.55*MEM+2.2*GUST;stepGhosts(dt,now,wa);tx.strokeStyle=`rgba(242,242,240,${S==="idle"?.55-.27*IDA:.3})`;stepParts(dt,t,wa,ws,0,0);
    if(S==="ask"){drawRew();if(step==="city")drawMap(now);}
    if(S==="idle"){IDA+=((planetsNow?1:0)-IDA)*Math.min(1,dt*1.2);VIS+=((IDLEP==="welcome"||planetsNow?1:0)-VIS)*Math.min(1,dt*1.2);
      const SL=VIS>.01?STARS.slice(-400):[],pa=(.3+.7*IDA)*VIS,ps=1+.55*IDA,lab=SL.length<=150?0:SL.length-80,IR=(()=>{const rg=document.createRange();rg.selectNodeContents($("idleLine"));return rg.getBoundingClientRect();})(),inT=(x,y)=>IR.width>0&&$("idleLine").style.opacity!=="0"&&x>IR.left-24&&x<IR.right+24&&y>IR.top-26&&y<IR.bottom+20;
      g.globalCompositeOperation="lighter";SL.forEach((s,i)=>{const [x,y]=starXY(s),tw=.5+.4*Math.sin(t*1.3+i*1.7);glow(g,x,y,(8+s.d*6)*K*ps+3,(.12+.42*IDA)*tw*VIS);});g.globalCompositeOperation="source-over";
      SL.forEach((s,i)=>{const [x,y]=starXY(s),R=(4.5+s.d*4)*clamp(K,.8,1.4)*ps;drawPlanet(g,x,y,R,s.b,pa);
        if(IDA>.05&&i>=lab)starTag(g,x,y,R,s.no||STARS.length-SL.length+i+1,IDA*(inT(x,y)?.12:1));});
      if(PLA>.01&&PP){const T=gtx(PP.o.n),k=clamp(K,.8,1.3);g.save();g.globalAlpha=PLA;g.font=`${12*k}px ${SANS}`;g.fillStyle="#9a9a9a";g.shadowColor="#000";g.shadowBlur=10*k;g.textAlign="center";g.textBaseline="top";
        g.fillText(`${L_("앞사람이 남긴 그림","Left by the one before you")} · ${T?T.name+" ":""}${T?T.ch:""}`,W/2,30*k);g.restore();}
      // 행성 화면에서는 같은 자리(위 가운데)에 "다녀간 숨 N": 행성이 앞사람들의 숨이라는 것을 처음부터 알게 함
      {const na=IDLEP==="empty"&&STARS.length?IDA*(1-PLA):0;if(na>.02){const k=clamp(K,.8,1.3);g.save();g.globalAlpha=na;g.font=`${12*k}px ${SANS}`;g.fillStyle="#9a9a9a";g.shadowColor="#000";g.shadowBlur=10*k;g.textAlign="center";g.textBaseline="top";g.fillText(L_(`다녀간 숨 ${STARS.length}`,`Breaths left here · ${STARS.length}`),W/2,30*k);g.restore();}}
      if(IDLEP==="welcome"&&now-idleSeen>25000){IDLEP="empty";emptyT=now;idleCycle();}
      if(!TOUCH_ONLY()&&((analyser&&CFG.breathIn!=="quiet")||pollSensor())){const lv=level();det+=(lv-det)*.2;if(det>.35)idleWake();}
      if(IDLEP==="welcome"&&WAUTO&&now>=WAUTO){WAUTO=0;startFlow();}}
    windSound(S==="idle"?.05:S==="ask"?.08+Math.min(.18,rv*.006):.08,S==="ask"?320+Math.min(900,rv*25):320);
    if(S!=="idle"&&now-lastAct>90000)go("idle");
    if(S==="end"&&now-lastAct>(SHORT()?30000:60000))go("idle");}
  else if(S==="day"){const HOLD=BIRTH_H==null?0:2.8,T1=BIRTH_H==null?1e9:(BIRTH_H+.5)/24*DAY,inH=HOLD>0&&e>=T1&&e<T1+HOLD,sec=Math.min(DAY,e>=T1?(inH?T1:e-HOLD):e),w=windAt(sec);stepGhosts(dt,now,w.a);tx.strokeStyle=`rgba(242,242,240,${clamp(.32+w.v*.05+(inH?.14:0),.32,.78)})`;stepParts(dt,t,w.a,clamp(.1+w.v*.2,.1,3.4)*(1+CH.gust*.55*Math.sin(t*1.9)*Math.sin(t*.71)),0,0);
    const k=clamp(K,.7,1.3);g.fillStyle="#f2f2f0";g.font=`300 ${46*k}px ${MONO}`;g.fillText(`${pad(Math.floor(w.h))}:00`,24,H-52*k);
    g.fillStyle="#9a9a9a";g.font=`${13*k}px ${MONO}`;g.fillText(`${w.v.toFixed(1)} m/s`,26,H-26*k);drawDetect(now,w);
    const bw=Math.min(W*.36,420),bx0=CXv-bw/2,mx=Math.max(...B.hours);for(let i=0;i<24;i++){const hh=6+B.hours[i]/mx*34*k;g.fillStyle=i<=w.h?"#f2f2f0":"#3a3a3a";g.fillRect(bx0+i*bw/24,H-28*k-hh,Math.max(1.5,bw/24*.25),hh);}
    if(BIRTH_H!=null){const i=BIRTH_H,hh=6+B.hours[i]/mx*34*k,bxx=bx0+i*bw/24+Math.max(1.5,bw/24*.25)/2,pa=inH?.6+.4*Math.sin(t*5):e>=T1?.75:.25;g.fillStyle=`rgba(242,242,240,${pa})`;g.beginPath();g.arc(bxx,H-28*k-hh-10*k,3*k,0,6.29);g.fill();
      if(inH){const a=Math.min(1,(e-T1)/.5,(T1+HOLD-e)/.5);g.save();g.globalAlpha=a;g.textAlign="center";g.shadowColor="rgba(0,0,0,.9)";g.shadowBlur=14;g.fillStyle="#f2f2f0";g.font=`300 ${26*k}px ${SERIF}`;g.fillText(L_("당신이 첫 숨을 쉰 시각","The hour of your first breath"),CXv,H*.42);
        g.fillStyle="#c4c4c4";g.font=`${14*k}px ${MONO}`;g.fillText(`${hourName(BIRTH_H)}  ·  ${w.v.toFixed(1)} m/s`,CXv,H*.42+36*k);g.restore();}}
    $("cornerR").textContent=B.real?"":L_("날짜로 그린 바람","Wind drawn from the date");windSound(.05+w.v*.025,250+w.v*60);
    if(e>DAY+(BIRTH_H==null?0:2.8)+.6){if(NOW)go("cmp");else intro2();}}
  // ── 같은 자리, 두 날의 바람: 태어난 날 ↔ 오늘. 점 바람이 그날의 방향에서 오늘의 방향으로 천천히 돌아섬
  else if(S==="cmp"&&NOW){const k=clamp(K,.7,1.3),u=ease(ramp(e,3,6.5)),aB=bearingToAngle((B.dir+180)%360),aN=bearingToAngle((NOW.dir+180)%360);let da=aN-aB;da=Math.atan2(Math.sin(da),Math.cos(da));
    const v=B.speed+(NOW.speed-B.speed)*u;tx.strokeStyle=`rgba(242,242,240,${clamp(.32+v*.05,.32,.7)})`;stepParts(dt,t,aB+da*u,clamp(.1+v*.2,.1,3.4),0,0);
    const bw=Math.min(W*.46,520),x0=CXv-bw/2,mx=Math.max(1,...B.hours,...NOW.hours),fd=s=>s.replaceAll("-",".");
    g.save();g.shadowColor="rgba(0,0,0,.9)";g.shadowBlur=12;g.textAlign="center";g.globalAlpha=ramp(e,0,1);g.fillStyle="#bdbdbd";g.font=`${13*k}px ${MONO}`;
    g.fillText(spaced(L_("같은 자리, 두 날의 바람","THE SAME PLACE, TWO DAYS OF WIND")),CXv,H*.17);
    const row=(y,hours,prog,a,lab,sub,avg,dir)=>{if(a<=0)return;g.globalAlpha=a;g.fillStyle="#f2f2f0";
      for(let i=0;i<24;i++){if(i/24>=prog)break;const hh=4+hours[i]/mx*40*k;g.fillRect(x0+i*bw/24,y-hh,Math.max(1.5,bw/24*.3),hh);}
      g.textAlign="right";g.font=`${13*k}px ${MONO}`;g.fillText(lab,x0-18*k,y-22*k);g.fillStyle="#8a8a8a";g.font=`${11*k}px ${MONO}`;g.fillText(sub,x0-18*k,y-5*k);
      g.textAlign="left";g.fillStyle="#f2f2f0";g.font=`300 ${30*k}px ${MONO}`;const at=avg.toFixed(1);g.fillText(at,x0+bw+18*k,y-8*k);const aw=g.measureText(at).width;
      g.fillStyle="#9a9a9a";g.font=`${11*k}px ${MONO}`;g.fillText(`m/s  ${darrow(dir)} ${DIR8[Math.round(dir/45)%8]}`,x0+bw+24*k+aw,y-8*k);};
    row(H*.38,B.hours,1,ramp(e,.4,1.4),fd(B.date),L_("첫 숨의 날","day of first breath"),B.speed,B.dir);
    row(H*.58,NOW.hours,ramp(e,2.4,4.6),ramp(e,2.2,2.8),fd(NOW.date),NOW.src==="live"?L_("오늘","today"):L_(`가장 최근 기록 · ${NOW.storeCity}`,`latest record · ${NOW.storeCity}`),NOW.speed,NOW.dir);
    // 차이 한 줄 + 바람이 오는 쪽의 바뀜
    const dv=NOW.speed-B.speed,a5=ramp(e,5,6);if(a5>0){g.globalAlpha=a5;g.textAlign="center";g.fillStyle="#f2f2f0";g.font=`300 ${22*k}px ${SERIF}`;
      g.fillText(Math.abs(dv)<.3?L_("그날과 거의 같은 세기로 불어요","It blows about as hard as that day"):dv>0?L_(`그날보다 ${dv.toFixed(1)} m/s 더 세게 불어요`,`${dv.toFixed(1)} m/s stronger than that day`):L_(`그날보다 ${(-dv).toFixed(1)} m/s 더 약하게 불어요`,`${(-dv).toFixed(1)} m/s gentler than that day`),CXv,H*.71);
      const iB=Math.round(B.dir/45)%8,iN=Math.round(NOW.dir/45)%8;g.globalAlpha=ramp(e,SHORT()?5.8:6.3,SHORT()?6.5:7.1);g.fillStyle="#9a9a9a";g.font=`${13*k}px ${MONO}`;
      g.fillText(iB===iN?L_(`그날처럼 ${DIRS[iB]}풍`,`a ${DIRS_EN[iB]} wind, as on that day`):L_(`${DIRS[iB]}풍  →  ${DIRS[iN]}풍`,`${DIRS_EN[iB]} wind  →  ${DIRS_EN[iN]} wind`),CXv,H*.71+30*k);}
    // 그 뒤의 모든 생일: 이 자리에서 그날 가장 셌던 바람 (실제 기록일 때만)
    if(RINGS&&RINGS.length>2&&!SHORT()){const a6=ramp(e,6.5,7.6);if(a6>0){const y0=H*.86,hh=26*k,vs=RINGS.map(q=>q.speed),lo=Math.min(...vs),hi=Math.max(...vs),n=RINGS.length,X=i=>x0+bw*i/(n-1),Y=q=>y0-(q-lo)/Math.max(.1,hi-lo)*hh,pr=ramp(e,6.6,8.6);
      g.globalAlpha=a6;g.strokeStyle="rgba(242,242,240,.85)";g.lineWidth=1.2;g.beginPath();for(let i=0;i<n&&i/(n-1)<=pr;i++){i?g.lineTo(X(i),Y(vs[i])):g.moveTo(X(i),Y(vs[i]));}g.stroke();
      g.fillStyle="#f2f2f0";[0,n-1].forEach(i=>{if(i/(n-1)<=pr){g.beginPath();g.arc(X(i),Y(vs[i]),2.6,0,6.29);g.fill();}});
      g.textAlign="right";g.font=`${13*k}px ${MONO}`;g.fillText(L_(`${n}번의 생일`,`${n} birthdays`),x0-18*k,y0-hh+10*k);g.fillStyle="#8a8a8a";g.font=`${11*k}px ${MONO}`;g.fillText(L_("그날 가장 센 바람","strongest wind that day"),x0-18*k,y0-hh+27*k);
      g.textAlign="left";g.fillText(String(RINGS[0].year),x0,y0+16*k);g.textAlign="right";if(pr>=1)g.fillText(String(RINGS[n-1].year),x0+bw,y0+16*k);}}
    g.restore();windSound(.05+v*.025,250+v*60);
    if(e>(RINGS&&RINGS.length>2&&!SHORT()?11:9.5))intro2();}
  else if(S==="breath"){trackBreath(now);const A=bearingToAngle((B.dir+180)%360),P=clamp(smooth*1.4,0,.9);BPk+=((lines.length<6?P:0)-BPk)*Math.min(1,dt*(P>BPk?7:2.5));BP={x:CXv,y:H*1.04,k:BPk*.85,r:H*(.5+BPk*.75)};const G0=hexGeo();VOID={G:G0,rows:voidRows(now),k:1};tx.strokeStyle=`rgba(242,242,240,${.42+P*.25})`;stepParts(dt,t,A,clamp(.3+(B.speed||3)*.15,.3,1.6)+P*.9,0,0);
    // 괘 뒤를 살짝 어둡게
    if(lines.length<6)drawGuides(g,G0);
    if(mode==="touch"&&lines.length<2){const k=clamp(K,.8,1.3);g.save();g.globalAlpha=(touching?.35:.8)*(lines.length?.6:1);g.font=`${13*k}px ${SANS}`;g.fillStyle="#bdbdbd";g.textAlign="center";
      g.fillText(MICFAIL?L_("마이크를 쓸 수 없어요 · 화면을 누르고 있는 동안이 숨이에요","The microphone is unavailable · press and hold the screen while you breathe out"):L_("화면을 누르고 있는 동안이 숨이에요","Press and hold the screen while you breathe out"),W/2,H-34*k);g.restore();}
    drawBreathMarks(g,G0,now);
    const cur=inB?(now-bStart)/1000:0,k=clamp(K,.75,1.3);g.textAlign="center";g.fillStyle="#f2f2f0";g.font=`300 ${22*k}px ${SANS}`;
    const msg=lines.length>=6?(()=>{const G=gua(lines),T=gtx(G.n);return L_(`제${G.n}괘 ${G.name} ${G.ch}`,`Hexagram ${G.n} · ${T?T.name:""} ${G.ch}`);})():inB?L_(`${cur.toFixed(1)}초`,`${cur.toFixed(1)} s`):"";
    g.save();g.shadowColor="rgba(0,0,0,.95)";g.shadowBlur=16*k;g.fillText(msg,CXv,G0.y0+3.6*G0.gap+20*k);
    // 안내 문장: 점 바람 위에서도 읽히게 밝고 크게, 뒤에 어두운 그림자
    g.fillStyle="rgba(242,242,240,.94)";g.font=`400 ${18*k}px ${SANS}`;const hy=G0.y0+3.6*G0.gap+52*k;
    const hint=lines.length===0&&!inB?mode==="sensor"?L_(`숨구멍에 후— 하고 내쉬세요 · 지금 숨 ${SENS.ms.toFixed(1)} m/s`,`Breathe into the hole · now ${SENS.ms.toFixed(1)} m/s`):mode==="mic"?L_("마이크를 향해 후— 하고 내쉬세요 · 소리 크기만 읽고 녹음하지 않아요","Breathe out toward the microphone · it reads only loudness and records nothing"):L_("화면을 누르고 있는 동안이 내쉬는 숨이에요","Hold the screen for as long as you breathe out"):(!inB&&lines.length<6?L_(`여섯 번 중 ${lines.length}번`,`${lines.length} of 6`):"");
    if(hint){if(lines.length>0){g.fillStyle="rgba(242,242,240,.62)";g.font=`400 ${15*k}px ${SANS}`;}for(let i=0;i<2;i++)g.fillText(hint,CXv,hy);}
    g.restore();g.textAlign="left";
    
    windSound(mode==="mic"?.05:.05+P*.22,mode==="mic"?320:300+P*500);breathSound(lines.length<6?Math.max(det,mode==="touch"&&touching?.55:0):0);
    if(!inB&&lines.length<6){breathIdle+=dt;if(breathIdle>(SHORT()?15:35)){while(lines.length<6)addLine(Math.random()<.5?3:1,true);}}}
  else if(S==="star"){const G0=hexGeo(),col=ease(ramp(e,0,2.4));
    VOID=e<3.2?{G:G0,rows:voidRows(now,true),k:1-ease(ramp(e,.6,3))}:null;
    tx.strokeStyle=`rgba(242,242,240,${.25+(1-col)*.25})`;{const A0=bearingToAngle((B.dir+180)%360);tx.strokeStyle=`rgba(242,242,240,${e<2.4?.42+col*.2:.3})`;stepParts(dt,t,A0,e<3?1-ramp(e,.8,3)*.7:.3,0,.3);}
    breathSound(0);if(e<2.4)windSound(.08*(1-col)+.03,300);
    if(e>=2.4&&e<3&&!startStar.rang){startStar.rang=true;starSound(myStar.b);}
    if(e>=0){if(e>2.4)startStar.rang=e<3?startStar.rang:false;const f=e-2.4;
      // 그림이 있으면(f=e-2.4): 괘가 줄어들지 않고 제자리에서 천천히 사라지며(e 0.5~3.2초) 그 자리에 내 괘의 그림이 점묘로 떠오름(e 0.3~3.6초)
      //   f 0~2.6초 아주 크게 커짐 → 혼자 크게 보임(절정) → 7~8.5초 글이 들어갈 만큼 조금 작아짐 · 9~17.6초 글 · 17.6~19.1초 작은 카드
      //   19.4~21초 원판으로 모여 행성 · 22~26초 별 하늘 제자리로 날아가 흔적으로 남음
      // 그림이 없으면(사진을 못 읽음): 예전처럼 큰 행성
      const k=clamp(K,.75,1.3),mo=paintGet(gua(lines).n),R0=Math.min(W,H)*.2,R1=Math.min(W,H)*.055,Rf=(4.5+myStar.d*4)*clamp(K,.8,1.4),riseY=Math.max(R0*1.7+34,H*.3),CY1=H*.33;
      let B1=null,ty=riseY+R0*1.6+30*k;
      if(mo){const BC=boxIn(mo,CXv,H/2,W,H),cs_=Math.min(Math.max(W/mo.w,H/mo.h),BC.s*2.5),BB={s:cs_,x:CXv-mo.w*cs_/2,y:H/2-mo.h*cs_/2},BT=boxIn(mo,CXv,H*.33,W*.8,H*.52),g2=ease(ramp(f,7,8.5)),lerp=(p,q,u)=>({s:p.s+(q.s-p.s)*u,x:p.x+(q.x-p.x)*u,y:p.y+(q.y-p.y)*u});
        // 바람괘 자리에서 처음부터 한 화면 가득 크게(혼자 9초쯤) → 글이 들어갈 만큼 조금 작게
        B1=lerp(BB,BT,g2);ty=BT.y+mo.h*BT.s+40*k;
        const sh=ease(ramp(f,1e9,1e9+1)),cw=Math.min(W,H)*.24,B2=boxIn(mo,CXv,CY1,cw,cw*1.3),bs=B1.s+(B2.s-B1.s)*sh,bx=B1.x+(B2.x-B1.x)*sh,by=B1.y+(B2.y-B1.y)*sh;
        PBOX={s:bs,x:bx,y:by,o:mo};{const col=ease(ramp(f,1,4.2))*(1-ramp(f,16.6,17.8));COLA=mo.T?col:0;
          // 색판: 흔적이 천천히 사라지는 점들(흰색) → 그 위에만 그림의 색을 덮어 칠함(source-atop) → 화면 위에 col만큼 보임
          if(!GL&&col>.01&&tg&&mo.T){tg.globalCompositeOperation="destination-out";tg.fillStyle="rgba(0,0,0,.06)";tg.fillRect(0,0,W,H);tg.globalCompositeOperation="source-over";tg.fillStyle="#fff";tg.beginPath();for(let i=0;i<TP.length;i+=3){tg.moveTo(TP[i]+TP[i+2],TP[i+1]);tg.arc(TP[i],TP[i+1],TP[i+2],0,6.29);}tg.fill();
            tg.globalCompositeOperation="source-atop";tg.drawImage(mo.T,bx,by,mo.w*bs,mo.h*bs);tg.globalCompositeOperation="source-over";tn.style.opacity=col.toFixed(3);TINT=true;}
          else if(TINT&&tg){tg.clearRect(0,0,W,H);tn.style.opacity=0;TINT=false;}}const ce=ease(ramp(f,17.8,19.4));if(ce>0)PBOX.m={e:ce,x:CXv,y:CY1,r:R1};PST=ease(ramp(e,.5,3))*(1-ramp(f,19.2,20.2));MEM=ease(ramp(e,.3,2.6))*(1-ramp(f,17.6,19));
        const fa=0;if(fa>0){const pw=mo.w*bs,ph=mo.h*bs,pd=10*k;g.save();g.globalAlpha=fa*.6;g.strokeStyle="#f2f2f0";g.lineWidth=1;g.strokeRect(Math.round(bx-pd)+.5,Math.round(by-pd)+.5,Math.round(pw+pd*2),Math.round(ph+pd*2));g.restore();}}
      else{PST=0;PBOX=null;}
      // 다녀간 사람들의 행성
      g.globalCompositeOperation="lighter";const sa=ramp(f,18.7,20.5);STARS.slice(-400).forEach((s,i)=>{const [x,y]=starXY(s),tw=.5+.4*Math.sin(t*1.3+i*1.7);glow(g,x,y,(8+s.d*6)*K+3,.3*tw*sa);});g.globalCompositeOperation="source-over";if(sa>0)STARS.slice(-400).forEach(s=>{const [x,y]=starXY(s);drawPlanet(g,x,y,(4.5+s.d*4)*clamp(K,.8,1.4),s.b,.95*sa);});
      const fly=ease(ramp(f,20.4,24.4)),[sx,sy]=starXY(myStar),x0=CXv,y0=mo?CY1:G0.y0+(riseY-G0.y0)*ease(ramp(f,2,3.4)),x=x0+(sx-x0)*fly,y=y0+(sy-y0)*fly,
        R=mo?R1*(1-fly)+Rf*fly:(R0*(1-fly)+Rf*fly)*ease(clamp(f/2,0,1)),pa=mo?ramp(f,19,20):Math.max(0,Math.min(1,f/2));
      if(pa>0){g.globalCompositeOperation="lighter";glow(g,x,y,R*(2.6-fly),.32*(1-fly*.5)*pa);g.globalCompositeOperation="source-over";drawPlanet(g,x,y,R,myStar.b,pa,{w:myStar.w,d:myStar.wd,bh:myStar.bh});if(R>8&&fly<.6)PLn={x,y,R};}
      // 드러남: 요약 한 줄, 그리고 세 문장이 하나씩
      {const out=1-ramp(f,16.4,17.6);if(out>0&&f>8.8){const G=gua(lines),T=gtx(G.n),bits=myStar.b,up=bits.slice(3,6),lo=bits.slice(0,3),tn=b=>`${TRI_SYM[TRI[b]]} ${LANG==="en"?TRI_EN[b]:TRI_KO[b]}`;
        g.save();g.textAlign="center";g.shadowColor="rgba(0,0,0,.9)";g.shadowBlur=12;
        g.globalAlpha=ramp(f,9,10)*out;g.fillStyle="#bdbdbd";g.font=`${13*k}px ${MONO}`;
        g.fillText(`${tn(up)}     ${tn(lo)}     ↗ ${dirName((B.dir+180)%360)} ${B.speed.toFixed(1)} m/s${myStar.bh!=null?"     "+hourName(myStar.bh):""}`,CXv,ty);
        (T?[T.title,T.line,T.q]:[`${G.name} ${G.ch}`]).forEach((ln,i)=>{const t0=10.399999999999999+i*1.5,a=ramp(f,t0,t0+1.4);if(a<=0)return;g.globalAlpha=out*Math.min(1,a*3)*(.3+.7*a);g.fillStyle="#f2f2f0";g.font=`300 ${(i===0?27:21)*k}px ${SERIF}`;g.fillText(ln,CXv,ty+(50+i*40)*k);});
        g.restore();}}
      if(fly>.05){g.globalAlpha=Math.min(1,fly*2);g.fillStyle="#bdbdbd";g.font=`${11*clamp(K,.8,1.3)}px ${MONO}`;g.fillText(`No.${myStar.no}`,x+R+6,y+4);g.globalAlpha=1;}
      // 맺음 한 줄: 내 숨이 다음 사람에게 이어짐 ("별이 되었다"처럼 끝나는 말은 쓰지 않음)
      {const ca=ramp(f,20.8,22);if(ca>0){g.save();g.globalAlpha=ca;g.textAlign="center";g.shadowColor="rgba(0,0,0,.95)";g.shadowBlur=14;g.fillStyle="#f2f2f0";g.font=`300 ${24*k}px ${SERIF}`;g.fillText(L_("당신의 숨, 다음 사람의 바람이 됩니다","Your breath becomes the next person’s wind"),CXv,H-64*k);g.restore();}}
      if(f>0)windSound(Math.min(.06,ramp(f,3,11)*.06),280);}
    if(e>STAR)finish();}
  requestAnimationFrame(frame);}
addEventListener("hashchange",()=>{if(/^#c=/.test(location.hash))location.reload();});
if(!openCard()){addEventListener("resize",resize);resize();loadStars();go("idle");requestAnimationFrame(frame);}

// ── 한국어 / English 버튼
const STATIC=[["#idle h1","처음 숨 쉰 날의 바람","The Wind of Your First Breath"],["#idle .sub","숨을 내쉬거나 화면을 누르세요","Breathe out or touch the screen"],
 ['[data-s="name"] .lab',"이름","Name"],['[data-s="name"] .hint',"비워 두어도 괜찮아요","You may leave it blank"],['[data-s="date"] .lab',"언제 태어났나요?","When were you born?"],['[data-s="time"] .lab',"몇 시에 태어났나요?","What time were you born?"],['#dNote',"이 날짜와 태어난 곳으로 그날의 바람 기록을 불러옵니다. 아무것도 저장하지 않아요.","We use your date and place only to bring back that day's wind. Nothing is stored."],['#tNote',"시각을 알면, 그 시간의 바람이 당신의 첫 숨이 됩니다.","If you know the hour, that hour's wind becomes your first breath."],['#dateGo',"다음","Continue"],['#timeGo',"다음","Continue"],['#timeSkip',"모름 · 건너뛰기","Not sure · skip"],
 ['[data-s="city"] .lab',"어디에서 태어났나요?","Where were you born?"],['#mapT',"어디에서 태어났나요?","Where were you born?"],['#mapGo',"여기예요","Here"],['#more',"이 괘 자세히 보기","More about this hexagram"],['#idle .poem',"바람은 그날 하늘이 쉰 숨. 지금 당신의 숨이 그 위에 괘를 새깁니다.","The wind was the sky's breath that day. Your breath now carves a hexagram into it."],["#save","이미지 저장","Save image"],["#again","처음으로","Start over"],
 ["#artK","이 괘의 그림","The painting of this hexagram"],["#buy","구매하기","Buy"],["#buyM","휴대폰 카메라로 찍으면 구매 페이지가 열려요","Scan with your phone camera to open the shop page"],["#buyN","이 아이패드에는 아무 정보도 남지 않아요","Nothing is saved on this iPad"],["#buyX","닫기","Close"]];
function applyLang(){document.documentElement.lang=LANG;document.title=L_("처음 숨 쉰 날의 바람","The Wind of Your First Breath");
  STATIC.forEach(([q,ko,en])=>document.querySelectorAll(q).forEach(e=>e.textContent=L_(ko,en)));
  document.querySelectorAll("[data-next]").forEach(e=>e.textContent=L_("다음","Next"));
  $("name").placeholder=L_("이름","Name");const sp=document.querySelectorAll(".ymd span");["년","월","일"].forEach((k,i)=>{if(sp[i])sp[i].textContent=LANG==="en"?["Y","M","D"][i]:k;});
  if(!$("dHint").classList.contains("err"))$("dHint").textContent="";
  $("snd").textContent=soundOn?L_("소리 켜짐","Sound on"):L_("소리 꺼짐","Sound off");$("lang").textContent=LANG==="en"?"한국어":"EN";
  drawCities();buildDrums();}
$("lang").onclick=e=>{e.stopPropagation();LANG=LANG==="en"?"ko":"en";try{localStorage.setItem("fb2_lang",LANG);}catch(err){}applyLang();lastAct=performance.now();};
applyLang();
