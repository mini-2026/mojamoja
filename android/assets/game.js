// 모자모자 게임 화면 (그림 보고 자음·모음을 끌어 글자 맞추기 → 스티커 모으기)
{
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'.split('');
const JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'.split('');
const JONG=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const EASY='ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣㅐ';
// 헷갈리기 쉬운 비슷한 글자 (틀린 조각을 이 글자 위주로 섞어요)
const SIM={'ㄱ':'ㅋㄲㄴ','ㄲ':'ㄱㅋ','ㅋ':'ㄱㄲ','ㄴ':'ㄷㄹㄱ','ㄷ':'ㅌㄹㄴㄸ','ㄸ':'ㄷㅌ','ㅌ':'ㄷㄹ','ㄹ':'ㄷㅌㄴ','ㅁ':'ㅂㅇ','ㅂ':'ㅍㅁㅃ','ㅃ':'ㅂㅍ','ㅍ':'ㅂㅁ','ㅅ':'ㅈㅊㅆ','ㅆ':'ㅅㅉ','ㅈ':'ㅊㅅㅉ','ㅉ':'ㅈㅊ','ㅊ':'ㅈㅅ','ㅇ':'ㅎㅁ','ㅎ':'ㅇㅊ',
 'ㅏ':'ㅑㅓㅣ','ㅑ':'ㅏㅕ','ㅓ':'ㅕㅏ','ㅕ':'ㅓㅑ','ㅗ':'ㅛㅜㅡ','ㅛ':'ㅗㅠ','ㅜ':'ㅠㅗㅡ','ㅠ':'ㅜㅛ','ㅡ':'ㅜㅗ','ㅣ':'ㅏㅓ','ㅐ':'ㅔㅒㅏ','ㅒ':'ㅐㅖ','ㅔ':'ㅐㅖㅓ','ㅖ':'ㅔㅒ',
 'ㅘ':'ㅝㅗ','ㅙ':'ㅞㅚ','ㅚ':'ㅟㅙ','ㅝ':'ㅘㅜ','ㅞ':'ㅙㅟ','ㅟ':'ㅚㅢ','ㅢ':'ㅟㅡ','ㄳ':'ㄱㅅ','ㄵ':'ㄴㅈ','ㄶ':'ㄴㅎ','ㄺ':'ㄼㄹ','ㄻ':'ㄹㅁ','ㄼ':'ㄺㄹ','ㄽ':'ㄹㅅ','ㄾ':'ㄹㅌ','ㄿ':'ㄹㅍ','ㅀ':'ㄹㅎ','ㅄ':'ㅂㅅ'};
const DIS='ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅓㅗㅜㅡㅣㅑㅕ'.split('');
const ALB=[
 {id:'food',name:'음식 수첩',cv:0,items:[["사과","🍎"],["포도","🍇"],["우유","🥛"],["피자","🍕"],["수박","🍉"],["당근","🥕"],["딸기","🍓"],["라면","🍜"],["바나나","🍌"],["토마토","🍅"],["귤","🍊"],["배","🍐"],["복숭아","🍑"],["체리","🍒"],["레몬","🍋"],["파인애플","🍍"],["망고","🥭"],["키위","🥝"],["멜론","🍈"],["코코넛","🥥"],["옥수수","🌽"],["감자","🥔"],["고구마","🍠"],["버섯","🍄"],["오이","🥒"],["브로콜리","🥦"],["가지","🍆"],["마늘","🧄"],["양파","🧅"],["땅콩","🥜"],["밤","🌰"],["빵","🍞"],["치즈","🧀"],["달걀","🥚"],["햄버거","🍔"],["감자튀김","🍟"],["핫도그","🌭"],["샌드위치","🥪"],["스파게티","🍝"],["카레","🍛"],["주먹밥","🍙"],["초밥","🍣"],["만두","🥟"],["쿠키","🍪"],["케이크","🍰"],["도넛","🍩"],["사탕","🍬"],["초콜릿","🍫"],["아이스크림","🍦"],["팝콘","🍿"]]},
 {id:'animal',name:'동물 수첩',cv:1,items:[["하마","🦛"],["사자","🦁"],["오리","🦆"],["여우","🦊"],["고래","🐳"],["기린","🦒"],["토끼","🐰"],["돼지","🐷"],["거북이","🐢"],["코끼리","🐘"],["호랑이","🐯"],["곰","🐻"],["판다","🐼"],["코알라","🐨"],["원숭이","🐒"],["고릴라","🦍"],["강아지","🐶"],["고양이","🐱"],["햄스터","🐹"],["소","🐮"],["말","🐴"],["양","🐑"],["염소","🐐"],["닭","🐔"],["병아리","🐤"],["펭귄","🐧"],["부엉이","🦉"],["독수리","🦅"],["앵무새","🦜"],["홍학","🦩"],["개구리","🐸"],["악어","🐊"],["뱀","🐍"],["도마뱀","🦎"],["문어","🐙"],["오징어","🦑"],["게","🦀"],["새우","🦐"],["상어","🦈"],["돌고래","🐬"],["물개","🦭"],["얼룩말","🦓"],["낙타","🐫"],["캥거루","🦘"],["사슴","🦌"],["고슴도치","🦔"],["너구리","🦝"],["박쥐","🦇"],["나비","🦋"],["달팽이","🐌"]]},
 {id:'car',name:'자동차 수첩',cv:0,items:[["버스",null],["택시",null],["트럭",null],["기차",null],["비행기",null],["헬리콥터",null],["배",null],["자전거",null],["오토바이",null],["구급차",null],["소방차",null],["경찰차",null],["굴착기",null],["레미콘",null],["덤프트럭",null],["지게차",null],["트랙터",null],["불도저",null],["견인차",null],["청소차",null],["캠핑카",null],["스포츠카",null],["마차",null],["리무진",null],["킥보드",null],["잠수함",null],["로켓",null],["열기구",null],["요트",null],["지하철",null],["케이블카",null],["썰매",null],["탱크",null],["크레인",null],["고속버스",null],["이층버스",null],["전기차",null],["트레일러",null],["사다리차",null],["레이싱카",null],["경운기",null],["택배차",null],["유조차",null],["모노레일",null],["제설차",null],["미니버스",null],["스쿨버스",null],["푸드트럭",null],["세발자전거",null],["우주선",null]]},
 {id:'dino',name:'공룡 수첩',cv:0,items:[["티라노사우루스",null],["트리케라톱스",null],["스테고사우루스",null],["브라키오사우루스",null],["벨로키랍토르",null],["안킬로사우루스",null],["프테라노돈",null],["스피노사우루스",null],["파라사우롤로푸스",null],["이구아노돈",null],["아마르가사우루스",null],["알로사우루스",null],["카르노타우루스",null],["모사사우루스",null],["플레시오사우루스",null],["마이아사우라",null],["오비랍토르",null],["갈리미무스",null],["딜로포사우루스",null],["니게르사우루스",null],["기가노토사우루스",null],["코리토사우루스",null],["프로토케라톱스",null],["켄트로사우루스",null],["데이노니쿠스",null],["콤프소그나투스",null],["타페자라",null],["테리지노사우루스",null],["사우로펠타",null],["에드몬토사우루스",null],["스티라코사우루스",null],["오우라노사우루스",null],["바리오닉스",null],["트로오돈",null],["코엘로피시스",null],["수코미무스",null],["미크로랍토르",null],["프시타코사우루스",null],["헤레라사우루스",null],["이크티오사우루스",null],["람포린쿠스",null],["디메트로돈",null],["케찰코아틀루스",null],["크리올로포사우루스",null],["코스모케라톱스",null],["친타오사우루스",null],["코리아케라톱스",null],["레갈리케라톱스",null],["파키케팔로사우루스",null],["시조새",null]]}
];
const $=id=>document.getElementById(id);
const dec=w=>[...w].map(ch=>{const c=ch.charCodeAt(0)-0xAC00,a=[CHO[Math.floor(c/588)],JUNG[Math.floor(c%588/28)]],j=c%28;if(j)a.push(JONG[j]);return{ch,parts:a}});
const diff=w=>{if(w.length>=4)return 4;if(w.length===3)return 3;const s=dec(w);return s.some(x=>x.parts.length>2||'ㄲㄸㅃㅆㅉ'.includes(x.parts[0])||!EASY.includes(x.parts[1]))?2:1};

// 저장: {food:{사과:1|2}, voice:true}  1=스티커 2=반짝이
let S={voice:true,rd:{},gd:{}};
try{const r=JSON.parse(localStorage.getItem('jamo_st_v1')||'{}');
 if(r&&typeof r==='object'){if(typeof r.voice==='boolean')S.voice=r.voice;
  for(const a of ALB){if(r.rd&&typeof r.rd==='object'&&r.rd[a.id]===2)S.rd[a.id]=2;if(r.gd&&typeof r.gd==='object'&&r.gd[a.id]===1)S.gd[a.id]=1;const o=r[a.id];if(o&&typeof o==='object'){S[a.id]={};for(const [w] of a.items)if(Object.prototype.hasOwnProperty.call(o,w)&&(o[w]===1||o[w]===2))S[a.id][w]=o[w]}}}}catch(e){}
const save=()=>{try{localStorage.setItem('jamo_st_v1',JSON.stringify(S))}catch(e){}};
const got=a=>S[a.id]||(S[a.id]={});
const rd=a=>S.rd[a.id]===2?2:1; // 1=스티커 모으기, 2=반짝이로 다시 모으기
const cnt=a=>{const g=got(a),r=rd(a);return a.items.filter(([w])=>(g[w]||0)>=r).length};
const full=a=>cnt(a)>=a.items.length;
const gold=a=>S.gd[a.id]===1||rd(a)===2||full(a);
const IMGR={car:[[0,50]],dino:[[0,50]],food:[[0,50]],animal:[[0,50]]}; // 받은 그림 번호 범위
const isImg=(a,k)=>(IMGR[a.id]||[]).some(([b,e])=>k>=b&&k<e); // 받은 그림 수(앞에서부터)
const has=(a,k)=>!!a.items[k][1]||isImg(a,k);
const picN=a=>a.items.filter((_,k)=>has(a,k)).length;
// 화면 요소 만들기 (innerHTML 대신 DOM으로)
const E=(tag,at,...kids)=>{const e=document.createElement(tag);for(const k in at||{}){if(k==='cls')e.className=at[k];else if(k==='text')e.textContent=at[k];else if(k==='style')e.style.cssText=at[k];else e.setAttribute(k,at[k])}for(const c of kids)if(c!=null&&c!==false)e.append(c);return e};
const pic=(a,k)=>!isImg(a,k)&&a.items[k][1]||E('img',{cls:'im',src:`img/${a.id}_${String(k).padStart(2,'0')}.webp`,alt:''});
const locked=i=>false;

const show=id=>{for(const s of document.querySelectorAll('.scr'))s.classList.toggle('on',s.id===id);document.body.dataset.bg=id==='game'?ALB[cur.i].id:''};

function home(){
 $('albs').replaceChildren(...ALB.map((a,i)=>{const n=cnt(a),L=locked(i),F=full(a),G=gold(a),r2=rd(a)===2,pn=picN(a),R=pn>0,T=a.items.length;
  return E('div',{cls:'alb'+(G?' gold':'')+(L?' lock':'')},E('div',{cls:'cv'},L?'🔒':E('img',{src:`img/cover_${a.id}.webp`,alt:''})),
   E('div',{style:'flex:1'},E('div',{cls:'nm'},a.name,G&&E('span',{cls:'badge',text:'완성'})),
    E('div',{cls:'pg'},E('i',{style:`width:${n/T*100}%`})),
    !R?E('small',{text:'그림 준비 중이에요'}):pn<T&&E('small',{text:`그림 ${pn}/${T}장 준비됨`}),
    R&&E('div',{cls:'bt'},F?E('button',{cls:'y','data-r':i,text:'다시 하기'}):E('button',{cls:'y','data-p':i,text:'놀기'}),E('button',{'data-v':i,text:`${r2?'반짝이':'수첩 보기'} ${n}/${T}`}))))}));
 show('home');
}
$('albs').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p)play(+b.dataset.p);else if(b.dataset.v)album(+b.dataset.v);else if(b.dataset.r)again(+b.dataset.r)}
// 다시 하기: 스티커 다 모으면 → 반짝이로 다시 모으기, 반짝이도 다 모으면 → 수첩 비우고 처음부터(금박 표지는 남음)
function again(i){const a=ALB[i],r2=rd(a)===2,no=E('button',{text:'아니요'}),ok=E('button',{cls:'y',text:'다시 하기'});
 $('winBox').replaceChildren(E('h2',{text:a.name}),E('p',{text:r2?'수첩을 비우고 처음부터 다시 모을까요? 금박 표지는 남아요':'반짝이 스티커로 다시 모을까요? 모은 스티커는 그대로예요'}),E('div',{cls:'bt'},no,ok));
 $('win').classList.add('on');no.onclick=()=>$('win').classList.remove('on');
 ok.onclick=()=>{$('win').classList.remove('on');S.gd[a.id]=1;if(r2){S[a.id]={};delete S.rd[a.id]}else S.rd[a.id]=2;save();home()}};

function album(i){const a=ALB[i],g=got(a);
 $('aTitle').textContent=a.name;$('aSub').textContent=`${rd(a)===2?'반짝이 ':''}${cnt(a)} / ${a.items.length}`+(rd(a)===2?' · 반짝이 모으는 중':full(a)?' · 금박 수첩 완성!':'');
 $('aGrid').replaceChildren(...a.items.map(([w],k)=>g[w]?E('div',{cls:'st'+(g[w]===2?' sh':'')},E('b',null,pic(a,k)),E('span',{text:w})):E('div',{cls:'st no',role:'img','aria-label':'아직 못 모은 스티커'},E('b',null,pic(a,k)),E('span',{text:'?'}))));
 show('album');
}
$('aBack').onclick=home;

// 게임
let cur=null;
function pick(a){const g=got(a),r=rd(a),n=cnt(a),max=1+Math.floor(n/12),u=a.items.map((x,k)=>[...x,k]).filter(x=>has(a,x[2])&&(g[x[0]]||0)<r);
 if(!u.length)return null; // 이번 판에서 다 모음 → 다시 하기 전까지 안 나옴
 let c=u.filter(([w])=>diff(w)<=max);
 if(!c.length){const m=Math.min(...u.map(([w])=>diff(w)));c=u.filter(([w])=>diff(w)===m)}
 return c[Math.floor(Math.random()*c.length)];
}
function play(i){const a=ALB[i],pk=pick(a);if(!pk)return home();const [w,,k]=pk,syl=dec(w),d=diff(w);
 cur={i,a,w,k,syl,left:syl.reduce((s,x)=>s+x.parts.length,0)};
 $('gTitle').textContent=`${a.name} ${cnt(a)}/${a.items.length}`;
 $('pic').replaceChildren(pic(a,k));voiceBtn();
 const L=syl.length;$('word').style.setProperty('--s',(L<=3?52:L===4?44:L===5?38:L===6?32:26)+'px');$('pic').style.fontSize=L>4?'90px':'';
 $('word').replaceChildren(...syl.map((s,n)=>E('div',{cls:'syl','data-k':n},...s.parts.map((p,j)=>E('div',{cls:'slot'+(j===2?' jong':''),'data-j':p})))));
 const parts=syl.flatMap(s=>s.parts),used=new Set(parts),pool=DIS.filter(x=>!used.has(x)),mix=a=>a.sort(()=>Math.random()-.5);
 const like=mix([...new Set(parts.flatMap(x=>[...(SIM[x]||'')]))].filter(x=>!used.has(x))),more=Math.max(2,Math.min(d+3,7,20-parts.length)); // 긴 단어는 조각이 너무 많아지지 않게
 for(const x of [...like,...mix(pool.filter(x=>!like.includes(x)))].slice(0,more))parts.push(x);
 parts.sort(()=>Math.random()-.5);
 show('game');
 const P=$('pool');P.replaceChildren();
 requestAnimationFrame(()=>{const W=P.clientWidth,H=Math.max(P.clientHeight,100),n=parts.length;
  // 글자 조각이 많거나 화면이 작으면 조각 크기를 줄여서 겹치지 않게
  let T=56,cols,rows;for(;;T-=4){cols=Math.max(3,Math.floor(W/(T+18)));rows=Math.ceil(n/cols);if(rows*(T+6)<=H&&cols*(T+6)<=W||T<=36){if(rows*(T+6)>H){cols=Math.max(cols,Math.ceil(n/Math.max(1,Math.floor(H/(T+6)))))}rows=Math.ceil(n/cols);break}}
  const cw=W/cols,ch=H/rows;
  const cells=[...Array(cols*rows).keys()].sort(()=>Math.random()-.5);
  parts.forEach((p,k)=>{const c=cells[k],t=document.createElement('div');t.className='tile';t.textContent=p;t.dataset.j=p;if(T<56)t.style.cssText=`width:${T}px;height:${T}px;font-size:${Math.round(T*.57)}px`;
   const x=(c%cols)*cw+(cw-T)/2+(Math.random()-.5)*Math.max(0,cw-T-6),y=Math.floor(c/cols)*ch+(ch-T)/2+(Math.random()-.5)*Math.max(0,ch-T-6);
   t.hx=Math.round(Math.max(0,Math.min(W-T,x)));t.hy=Math.round(Math.max(0,Math.min(H-T,y)));t.style.left=t.hx+'px';t.style.top=t.hy+'px';
   drag(t);P.appendChild(t)})});
}
function drag(t){let sx,sy,ox,oy;
 t.onpointerdown=e=>{t.setPointerCapture(e.pointerId);t.classList.add('drag');sx=e.clientX;sy=e.clientY;ox=t.offsetLeft;oy=t.offsetTop};
 t.onpointermove=e=>{if(!t.classList.contains('drag'))return;t.style.left=ox+e.clientX-sx+'px';t.style.top=oy+e.clientY-sy+'px'};
 t.onpointerup=t.onpointercancel=e=>{if(!t.classList.contains('drag'))return;t.classList.remove('drag');
  const r=t.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  const s=[...document.querySelectorAll('#word .slot:not(.f)')].find(s=>{const q=s.getBoundingClientRect();return cx>q.left-10&&cx<q.right+10&&cy>q.top-10&&cy<q.bottom+10});
  if(s&&s.dataset.j===t.dataset.j){s.textContent=t.dataset.j;s.classList.add('f');t.remove();fill(s)}
  else{t.style.left=t.hx+'px';t.style.top=t.hy+'px'}};
}
function fill(s){const b=s.parentElement;
 if(!b.querySelector('.slot:not(.f)')){b.classList.add('done');b.textContent=cur.syl[+b.dataset.k].ch}
 if(--cur.left===0)cur.t=setTimeout(spin,350);
}
function speak(w){try{if(!S.voice||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w);u.lang='ko-KR';u.rate=.8;speechSynthesis.speak(u)}catch(e){}}
// 정답 연출: 그림이 가운데로 와서 좌우로 한 바퀴 돌고 '정답!' → 스티커 창
function spin(){const r=$('pic').getBoundingClientRect(),c=cur;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!r.width||!document.body.animate)return win();
 const cd=E('div',{cls:'cd'},pic(c.a,c.k)),mv=E('div',null,cd),ok=E('div',{cls:'ok',text:'정답!'}),ov=E('div',{id:'spin'},mv,ok);document.body.append(ov);$('pic').style.visibility='hidden';
 const sz=Math.min(innerWidth*.6,240);cd.style.cssText=`width:${sz}px;height:${sz}px`;
 const f=mv.getBoundingClientRect(),dx=r.left+r.width/2-(f.left+f.width/2),dy=r.top+r.height/2-(f.top+f.height/2),s0=Math.min(1,r.height/sz);
 mv.animate([{transform:`translate(${dx}px,${dy}px) scale(${s0})`},{transform:'none'}],{duration:900,easing:'ease-out'});
 cd.animate([{transform:'perspective(800px) rotateY(0)'},{transform:'perspective(800px) rotateY(360deg)'}],{duration:1100,easing:'ease-in-out'});
 ok.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:300,delay:1100,fill:'backwards'});
 setTimeout(()=>boom(ov,mv),1000);
 c.t=setTimeout(()=>{ov.remove();$('pic').style.visibility='';if(cur===c)win()},2400);
}
// 폭죽: 그림 양옆에서 색종이가 위로 터졌다가 떨어져요 (번쩍임 없이)
function boom(ov,mv){if(!ov.isConnected)return;const cv=E('canvas',{cls:'fx'}),x=cv.getContext('2d'),W=cv.width=innerWidth,H=cv.height=innerHeight,r=mv.getBoundingClientRect();ov.append(cv);
 const C=['#ffcc33','#ff7a59','#4cc38a','#4aa8ff','#c77dff','#ff5c8a'],P=[];
 for(const sx of [r.left+8,r.right-8])for(let k=0;k<55;k++){const a=-Math.PI/2+(sx<W/2?-1:1)*(.05+Math.random()*.4),v=9+Math.random()*8;P.push({x:sx,y:r.top+r.height*.4,vx:Math.cos(a)*v,vy:Math.sin(a)*v,w:6+Math.random()*5,h:9+Math.random()*6,a:Math.random()*6,va:(Math.random()-.5)*.4,c:C[k%C.length]})}
 const t0=performance.now();(function f(t){if(!cv.isConnected)return;const e=t-t0;x.clearRect(0,0,W,H);x.globalAlpha=Math.max(0,Math.min(1,(1400-e)/400));
  for(const p of P){p.vy+=.28;p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.a*1.7)));x.restore()}
  if(e<1400)requestAnimationFrame(f)})(t0);
}
function spinStop(){const o=$('spin');if(!o)return false;o.remove();$('pic').style.visibility='';clearTimeout(cur&&cur.t);return true}
function win(){const {a,w,k,i}=cur,g=got(a),wasFull=full(a),r2=rd(a)===2;
 g[w]=r2?2:1;const nowFull=!wasFull&&full(a);if(nowFull&&!r2)S.gd[a.id]=1;save();speak(w);
 const wA=E('button',{text:'수첩 보기'}),wN=E('button',{cls:'y',text:full(a)?'처음으로':'다음'});
 $('winBox').replaceChildren(E('div',{cls:'big'},pic(a,k)),E('h2',{text:w}),
  E('p',null,r2?'반짝이 스티커로 바뀌었어요!':'새 스티커를 붙였어요!',nowFull&&E('br'),nowFull&&E('b',{text:r2?`반짝이 ${a.name} 완성!`:`${a.name} 완성! 금박 표지가 생겼어요`})),
  E('div',{cls:'bt'},wA,wN));
 $('win').classList.add('on');
 wN.onclick=()=>{$('win').classList.remove('on');full(a)?home():play(i)};
 wA.onclick=()=>{$('win').classList.remove('on');album(i)};
}
function voiceBtn(){$('gVoice').textContent=S.voice?'🔊':'🔇'}
$('gVoice').onclick=()=>{S.voice=!S.voice;save();voiceBtn()};
$('gBack').onclick=home;

// 뒤로 가기: 정보 창 → 스티커 창 → 앞 화면 → 처음 화면이면 앱 닫기
window.onBackKey=()=>{
 if(window.AppInfo&&AppInfo.isOpen()){AppInfo.close();return true}
 if(spinStop()){home();return true}
 if($('win').classList.contains('on')){$('win').classList.remove('on');home();return true}
 if(!$('home').classList.contains('on')){home();return true}
 return false;
};
window.onAppPause=()=>{save();try{speechSynthesis.cancel()}catch(e){}};
document.addEventListener('keydown',e=>{if(e.key==='Escape')window.onBackKey()});
home();
if(window.AppInfo)AppInfo.init();
}
