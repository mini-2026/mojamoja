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
const save=()=>{try{localStorage.setItem('jamo_st_v1',JSON.stringify(S));if(window.saveOk)saveOk()}catch(e){if(window.saveFail)saveFail()}};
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
 if(cur){clearTimeout(cur.t);cur=null;hush();undemo()}
 const sp=document.getElementById('spin');if(sp){sp.remove();const pv=document.getElementById('pic');if(pv)pv.style.visibility=''}
 const wb=document.getElementById('win');if(wb)wb.classList.remove('on');
 $('albs').replaceChildren(...ALB.map((a,i)=>{const n=cnt(a),L=locked(i),F=full(a),G=gold(a),r2=rd(a)===2,pn=picN(a),R=pn>0,T=a.items.length;
  return E('div',{cls:'alb'+(G?' gold':'')+(L?' lock':'')},E('button',{cls:'cv',[F?'data-v':'data-p']:i,'aria-label':a.name+(F?' 보기':' 놀기')},E('img',{src:`img/cover_${a.id}.webp`,alt:''})),
   E('div',{style:'flex:1'},E('div',{cls:'nm'},a.name,G&&E('span',{cls:'badge',text:'완성'})),
    E('div',{cls:'pg'},E('i',{style:`width:${n/T*100}%`})),
    !R?E('small',{text:'그림 준비 중이에요'}):pn<T&&E('small',{text:`그림 ${pn}/${T}장 준비됨`}),
    R&&E('div',{cls:'bt'},F?E('button',{cls:'y','data-r':i,text:'다시 하기'}):E('button',{cls:'y go','data-p':i,text:'놀기'}),E('button',{'data-v':i,text:`${r2?'반짝이':'수첩 보기'} ${n}/${T}`}))))}));
 show('home');
 moreHint();
}
// 목록이 화면 밖까지 이어지면 아래쪽을 살짝 흐리게 해서 더 있다는 걸 보여 줘요
function moreHint(){const el=$('albs');if(!el)return;
 const f=()=>el.classList.toggle('more',el.scrollHeight-el.clientHeight-el.scrollTop>8);
 requestAnimationFrame(f);if(!el.dataset.mh){el.dataset.mh='1';el.addEventListener('scroll',f,{passive:true});addEventListener('resize',f)}}
$('albs').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p)play(+b.dataset.p);else if(b.dataset.v)album(+b.dataset.v);else if(b.dataset.r)again(+b.dataset.r)}
// 다시 하기: 스티커 다 모으면 → 반짝이로 다시 모으기, 반짝이도 다 모으면 → 수첩 비우고 처음부터(금박 표지는 남음)
function again(i){const a=ALB[i],r2=rd(a)===2,no=E('button',{cls:r2?'y':'',text:'돌아가기'}),ok=E('button',{cls:r2?'bad':'y',text:'다시 하기'});
 $('winBox').replaceChildren(E('h2',{text:a.name}),E('p',{text:r2?'수첩을 비우고 처음부터 다시 모을까요? 금박 표지는 남아요':'반짝이 스티커로 다시 모을까요? 모은 스티커는 그대로예요'}),E('div',{cls:'bt'},...(r2?[ok,no]:[no,ok])));
 $('win').classList.add('on');no.onclick=()=>$('win').classList.remove('on');
 ok.onclick=()=>{$('win').classList.remove('on');S.gd[a.id]=1;if(r2){S[a.id]={};delete S.rd[a.id]}else S.rd[a.id]=2;save();home()}};

function album(i){albI=i;const a=ALB[i],g=got(a);
 $('aTitle').textContent=a.name;$('aSub').textContent=`${rd(a)===2?'반짝이 ':''}${cnt(a)} / ${a.items.length}`+(rd(a)===2?(full(a)?' · 반짝이 수첩 완성!':' · 반짝이 모으는 중'):full(a)?' · 금박 수첩 완성!':'');
 $('aGrid').replaceChildren(...a.items.map(([w],k)=>g[w]?E('button',{cls:'st'+(g[w]===2?' sh':''),'data-k':k},E('b',null,pic(a,k)),E('span',{text:w})):E('div',{cls:'st no',role:'img','aria-label':'아직 못 모은 스티커'},E('b',null,pic(a,k)),E('span',{text:'?'}))));
 show('album');
}
$('aBack').onclick=home;
// 모은 스티커를 누르면 크게 보여 주고 이름을 읽어 줘요
let albI=0;
$('aGrid').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=ALB[albI],k=+b.dataset.k,w=a.items[k][0],x=E('button',{cls:'y',text:'닫기'});
 $('winBox').replaceChildren(E('div',{cls:'big'},pic(a,k)),E('h2',{text:w}),E('div',{cls:'bt',style:'margin-top:12px'},x));
 $('win').classList.add('on');speak(w);x.onclick=()=>{$('win').classList.remove('on');hush()}};

// 게임
let cur=null;
function pick(a,not){const g=got(a),r=rd(a),n=cnt(a),max=1+Math.floor(n/12),u=a.items.map((x,k)=>[...x,k]).filter(x=>has(a,x[2])&&(g[x[0]]||0)<r&&x[0]!==not);
 if(!u.length)return null; // 이번 판에서 다 모음 → 다시 하기 전까지 안 나옴
 let c=u.filter(([w])=>diff(w)<=max);
 if(!c.length){c=u;
  /* 공룡 수첩처럼 쉬운 낱말이 아예 없는 수첩: 짧은 낱말부터 나오게 하고, 모을수록 긴 낱말이 열린다 */
  let lim=3+Math.floor(n/6),sh=[];for(;sh.length<Math.min(4,c.length);lim++)sh=c.filter(([w])=>w.length<=lim); // 늘 같은 낱말만 나오지 않게 네 개 넘게 두고 뽑아요
  c=sh}
 return c[Math.floor(Math.random()*c.length)];
}
function play(i,not){const a=ALB[i],pk=pick(a,not);if(!pk)return home();const [w,,k]=pk,syl=dec(w),d=diff(w);
 cur={i,a,w,k,syl,miss:0,left:syl.reduce((s,x)=>s+x.parts.length,0)};$('gSkip').hidden=true;
 $('gTitle').textContent=`${a.name} ${cnt(a)}/${a.items.length}`;
 $('pic').replaceChildren(pic(a,k));voiceBtn();
 const L=syl.length;$('pic').style.fontSize=L>4?'clamp(90px,34vh - 128px,120px)':'';
 $('word').replaceChildren(...syl.map((s,n)=>E('div',{cls:'syl'+('ㅗㅛㅜㅠㅡ'.includes(s.parts[1])?s.parts[2]?' v v3':' v':''),'data-k':n},...s.parts.map((p,j)=>E('div',{cls:'slot'+(j===2?' jong':''),'data-j':p})))));
 const parts=syl.flatMap(s=>s.parts),used=new Set(parts),pool=DIS.filter(x=>!used.has(x)),mix=a=>a.sort(()=>Math.random()-.5);
 const like=mix([...new Set(parts.flatMap(x=>[...(SIM[x]||'')]))].filter(x=>!used.has(x))),more=Math.max(2,Math.min(d+3,7,20-parts.length)); // 긴 단어는 조각이 너무 많아지지 않게
 for(const x of [...like,...mix(pool.filter(x=>!like.includes(x)))].slice(0,more))parts.push(x);
 parts.sort(()=>Math.random()-.5);cur.n=parts.length;
 show('game');
 const P=$('pool');P.replaceChildren();
 const c=cur;requestAnimationFrame(()=>{if(cur!==c)return; // 그 사이 다른 판이 열렸으면 그만
  for(const p of parts){const t=E('div',{cls:'tile','data-j':p,text:p});drag(t);P.appendChild(t)}
  lay();demo()});
}
// 조각 n개가 W×H 안에 겹치지 않고 들어가는 가장 큰 크기 (못 들어가면 0)
const fitT=(n,W,H)=>{for(let T=56;T>=24;T-=2)if(Math.floor(W/(T+6))*Math.floor(H/(T+6))>=n)return T;return 0};
// 글자칸과 조각의 크기·자리를 화면에 맞춰요. 남은 조각만 옮기고 맞춘 칸은 그대로 둬요
let layW=0;
function lay(){const P=$('pool'),WD=$('word'),ts=[...P.querySelectorAll('.tile')],L=cur.syl.length,n=ts.length;
 const g=$('game'),W=P.clientWidth,all=g.getBoundingClientRect().bottom-parseFloat(getComputedStyle(g).paddingBottom)-WD.getBoundingClientRect().top-18;let best=null;layW=W;if(!n||!W)return;
 // 글자를 1~3줄로 고르게 나눠 보고, 글자칸과 조각이 가장 큰 것을 골라요 (세 글자까지는 늘 한 줄)
 for(let r=1;r<=(L<4?1:3);r++){const c=Math.ceil(L/r);if(Math.ceil(L/c)!==r)continue;
  for(let s=Math.min(L<4?52:44,Math.floor((W-21*c-6*(c-1))/(2*c)));s>=14;s-=2){
   const h=r*Math.ceil(Math.max(s*2.3+18,s*2.28+27))+6*(r-1),T=fitT(cur.n,W,all-h);if(!T)continue;
   const v=Math.min(T,48)*1.2+Math.min(s,32)*1.5+s*.5-(r>1&&L%c===1?14:0); // 한 글자만 떨어지는 줄은 피해요
   if(!best||v>best.v)best={v,s,c}}}
 if(!best)best={s:14,c:L}; // 아주 작은 화면
 {WD.style.setProperty('--s',best.s+'px');WD.style.maxWidth=best.c*(best.s*2+21)+6*(best.c-1)+1+'px'}
 const H=Math.max(P.clientHeight,40),T=fitT(cur.n,W,H)||24,m=cur.n; // 조각이 줄어도 크기는 그대로
 const cols=Math.min(Math.floor(W/(T+6)),Math.max(3,Math.floor(W/(T+18)),Math.ceil(m/Math.max(1,Math.floor(H/(T+6)))))),rows=Math.ceil(m/cols),cw=W/cols,ch=H/rows;
 const cells=[...Array(cols*rows).keys()].sort(()=>Math.random()-.5);
 ts.forEach((t,k)=>{const c=cells[k];t.style.cssText=T<56?`width:${T}px;height:${T}px;font-size:${Math.round(T*.57)}px`:'';
  const x=(c%cols)*cw+(cw-T)/2+(Math.random()-.5)*Math.max(0,cw-T-6),y=Math.floor(c/cols)*ch+(ch-T)/2+(Math.random()-.5)*Math.max(0,ch-T-6);
  t.hx=Math.round(Math.max(0,Math.min(W-T,x)));t.hy=Math.round(Math.max(0,Math.min(H-T,y)));t.style.left=t.hx+'px';t.style.top=t.hy+'px'});
}
// 화면을 돌리거나 크기가 바뀌어 조각이 밖으로 나가면 다시 놓아요 (끄는 중이면 손을 뗀 뒤에)
function relay(){if(!cur||cur.done||!$('game').classList.contains('on')||document.querySelector('.tile.drag'))return;
 const P=$('pool');if(P.clientWidth!==layW||[...P.querySelectorAll('.tile')].some(t=>t.hy+t.offsetHeight>P.clientHeight)){lay();demo()}}
addEventListener('resize',()=>requestAnimationFrame(relay));
function drag(t){let sx,sy,ox,oy;
 t.onpointerdown=e=>{t.setPointerCapture(e.pointerId);t.classList.add('drag');sx=e.clientX;sy=e.clientY;ox=t.offsetLeft;oy=t.offsetTop};
 t.onpointermove=e=>{if(!t.classList.contains('drag'))return;t.style.left=ox+e.clientX-sx+'px';t.style.top=oy+e.clientY-sy+'px'};
 t.onpointerup=t.onpointercancel=e=>{if(!t.classList.contains('drag'))return;t.classList.remove('drag');
  if(!cur||!$('game').classList.contains('on'))return; // 끌던 중에 나갔으면 그만
  const r=t.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  // 맞는 글자 상자 안이면 칸에서 조금 빗나가도 받아 줘요 (같은 글자 칸이 여러 개면 가까운 쪽)
  const inn=(q,m)=>cx>q.left-m&&cx<q.right+m&&cy>q.top-m&&cy<q.bottom+m,far=s=>{const q=s.getBoundingClientRect();return Math.hypot(cx-q.left-q.width/2,cy-q.top-q.height/2)};
  const s=[...document.querySelectorAll('#word .slot:not(.f)')].filter(s=>s.dataset.j===t.dataset.j&&(inn(s.getBoundingClientRect(),14)||inn(s.parentElement.getBoundingClientRect(),4))).sort((a,b)=>far(a)-far(b))[0];
  if(s){s.textContent=t.dataset.j;s.classList.add('f');t.remove();fill(s)}
  else{t.style.left=t.hx+'px';t.style.top=t.hy+'px';if(inn($('word').getBoundingClientRect(),10)&&++cur.miss%3===0)hint()}
  relay()};
}
// 세 번 틀리면 다음 칸의 글자를 흐리게 보여 주고 맞는 조각을 노랗게 해요. '다른 그림' 버튼도 나와요
function hint(){const s=document.querySelector('#word .slot:not(.f)');if(!s)return;s.dataset.h=s.dataset.j;
 const t=[...document.querySelectorAll('.tile')];if(!t.some(x=>x.classList.contains('hint')&&x.dataset.j===s.dataset.j)){const x=t.find(x=>x.dataset.j===s.dataset.j);if(x)x.classList.add('hint')}
 $('gSkip').hidden=!pick(cur.a,cur.w)}
$('gSkip').onclick=()=>{if(cur&&!cur.done)play(cur.i,cur.w)};
// 스티커가 하나도 없는 첫 판에는 손가락이 조각을 끌어 넣는 모습을 보여 줘요. 화면을 만지면 사라져요
const undemo=()=>{const d=$('demo');if(d)d.remove()};
function demo(){undemo();if(!cur||cur.seen||ALB.some(a=>Object.keys(got(a)).length))return;
 const s=document.querySelector('#word .slot:not(.f)'),t=s&&[...document.querySelectorAll('.tile')].find(t=>t.dataset.j===s.dataset.j);if(!t)return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!t.animate){t.classList.add('hint');return}
 const p=$('pool').getBoundingClientRect(),q=s.getBoundingClientRect(),w=t.offsetWidth,x=p.left+t.hx,y=p.top+t.hy+3,dx=q.left+q.width/2-w/2-x,dy=q.top+q.height/2-w/2-y;
 const d=E('div',{id:'demo','aria-hidden':'true',style:`left:${x}px;top:${y}px;width:${w}px;height:${w}px;font-size:${Math.round(w*.57)}px`},t.dataset.j,E('i'));document.body.append(d);
 d.animate([{transform:'none',opacity:0},{transform:'none',opacity:1,offset:.15},{transform:'none',opacity:1,offset:.25},{transform:`translate(${dx}px,${dy}px)`,opacity:1,offset:.75},{transform:`translate(${dx}px,${dy}px)`,opacity:1,offset:.88},{transform:`translate(${dx}px,${dy}px)`,opacity:0}],{duration:2600,iterations:Infinity,easing:'ease-in-out'})}
document.addEventListener('pointerdown',()=>{if($('demo')){undemo();if(cur)cur.seen=1}},true);
function fill(s){const b=s.parentElement;
 if(!b.querySelector('.slot:not(.f)')){b.classList.add('done');b.textContent=cur.syl[+b.dataset.k].ch}
 if(--cur.left===0){award();cur.t=setTimeout(spin,350)}
}
// 글자를 다 맞춘 순간 바로 저장해요 (연출 중에 나가도 스티커가 남아요)
function award(){const c=cur;if(!c||c.done)return;const a=c.a,g=got(a),wasFull=full(a);
 c.r2=rd(a)===2;g[c.w]=c.r2?2:1;c.nowFull=!wasFull&&full(a);if(c.nowFull&&!c.r2)S.gd[a.id]=1;c.done=1;save();}
// 앱에서는 휴대폰의 읽어 주기(Bridge.speak)로, 웹에서는 브라우저 음성으로 읽어요
const hush=()=>{try{const B=window.Bridge;if(B&&B.stopSpeak)B.stopSpeak();if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}};
function speak(w){try{if(!S.voice)return;const B=window.Bridge;if(B&&B.speak)return B.speak(w);if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w);u.lang='ko-KR';u.rate=.8;speechSynthesis.speak(u)}catch(e){}}
const BOOM=2600; // 폭죽 시간(ms)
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
 const end=()=>{clearTimeout(c.t);ov.remove();$('pic').style.visibility='';if(cur===c)win()},t0=Date.now();
 c.t=setTimeout(end,1000+BOOM);ov.onclick=()=>{if(Date.now()-t0>1200)end()}; // '정답!'이 나온 뒤에는 누르면 바로 넘어가요
}
// 폭죽: 양옆에서 색종이가 솟고, 불꽃이 차례로 올라가 동그라미·하트·별·꽃비 모양으로 퍼져요 (그림 뒤쪽, 번쩍임 없이)
function boom(ov,mv){if(!ov.isConnected)return;const cv=E('canvas',{cls:'fx'}),x=cv.getContext('2d'),W=innerWidth,H=innerHeight,D=Math.min(2,devicePixelRatio||1),r=mv.getBoundingClientRect(),R=Math.random,END=BOOM;
 cv.width=W*D;cv.height=H*D;x.scale(D,D);ov.prepend(cv);
 const C=['#ffd34d','#ff7a59','#5fe0a0','#5cb8ff','#d79bff','#ff7fb0'],P=[],Q=[],U=Math.min(W,H*.6)/360;
 for(const d of [-1,1])for(let k=0;k<65;k++){const a=-Math.PI/2+d*(.02+R()*.5),v=8+R()*10;P.push({x:d<0?r.left+8:r.right-8,y:r.top+r.height*.4,vx:Math.cos(a)*v,vy:Math.sin(a)*v,w:6+R()*5,h:9+R()*6,a:R()*6,va:(R()-.5)*.4,c:C[k%6],o:k%3===0})}
 // [가로, 세로, 모양, 시작 시각]
 const F=[[.22,.2,0,0],[.78,.16,1,170],[.5,.11,3,360],[.17,.74,2,560],[.83,.76,0,740],[.3,.13,1,960],[.72,.24,2,1120],[.5,.8,3,1280]].map(([fx,fy,m,t],k)=>({x:W*(fx+(R()-.5)*.06),y:H*fy,m,t,c:C[k%6],c2:C[(k+2)%6]}));
 const burst=f=>{const n=f.m===3?54:44;for(let k=0;k<n;k++){const a=k/n*Math.PI*2-Math.PI/2;let u=Math.cos(a),v=Math.sin(a),s=5.2;
   if(f.m===1){const q=a+Math.PI/2;u=Math.sin(q)**3;v=-(13*Math.cos(q)-5*Math.cos(2*q)-2*Math.cos(3*q)-Math.cos(4*q))/16}
   else if(f.m===2){const z=k/n*10,g=Math.floor(z),pt=i=>{const b=i*Math.PI/5-Math.PI/2,l=i%2?.45:1;return[Math.cos(b)*l,Math.sin(b)*l]},A=pt(g),B=pt(g+1);u=A[0]+(B[0]-A[0])*(z-g);v=A[1]+(B[1]-A[1])*(z-g)}
   else if(f.m===3)s=2+R()*4.2;
   Q.push({x:f.x,y:f.y,vx:u*s*U,vy:v*s*U,c:f.m===3?C[0]:f.c,l:0,m:f.m===3?1150:950,g:f.m===3?.055:.025,z:3.4,p:[]});
   if(f.m!==3&&k%2)Q.push({x:f.x,y:f.y,vx:u*s*.5*U,vy:v*s*.5*U,c:f.c2,l:0,m:850,g:.025,z:2.8,p:[]})}};
 const UP=420;let last=0,t0=0;x.lineCap='round';
 requestAnimationFrame(function f(t){if(!cv.isConnected)return;if(!t0)t0=last=t;const e=t-t0,dt=Math.min(50,t-last),n=dt/16.7;last=t;x.clearRect(0,0,W,H);const end=Math.max(0,Math.min(1,(END-e)/400));
  for(const q of F){if(q.done||e<q.t)continue;const k=(e-q.t)/UP;if(k>=1){q.done=1;burst(q);continue}
   const y=k=>H+(q.y-H)*(1-(1-k)*(1-k));x.globalAlpha=end;x.strokeStyle=q.c;x.lineWidth=4;x.beginPath();x.moveTo(q.x,y(Math.max(0,k-.16)));x.lineTo(q.x,y(k));x.stroke()}
  for(let i=Q.length;i--;){const p=Q[i];p.l+=dt;if(p.l>=p.m){Q.splice(i,1);continue}
   p.p.push(p.x,p.y);if(p.p.length>12)p.p.splice(0,2);const d=Math.pow(.955,n);p.vx*=d;p.vy=p.vy*d+p.g*n;p.x+=p.vx*n;p.y+=p.vy*n;
   const al=end*Math.min(1,(p.m-p.l)/450);x.strokeStyle=x.fillStyle=p.c;x.globalAlpha=al*.45;x.lineWidth=p.z*.8;x.beginPath();x.moveTo(p.p[0],p.p[1]);x.lineTo(p.x,p.y);x.stroke();x.globalAlpha=al;x.beginPath();x.arc(p.x,p.y,p.z,0,7);x.fill()}
  x.globalAlpha=end;
  for(const p of P){const d=Math.pow(.985,n);p.vy=(p.vy+.26*n)*d;p.vx*=d;p.x+=p.vx*n;p.y+=p.vy*n;p.a+=p.va*n;if(p.y>H+20)continue;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.scale(1,Math.abs(Math.cos(p.a*1.7)));x.fillStyle=p.c;if(p.o){x.beginPath();x.arc(0,0,p.w*.7,0,7);x.fill()}else x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}
  if(e<END)requestAnimationFrame(f)});
}
function spinStop(){const o=$('spin');if(!o)return false;o.remove();$('pic').style.visibility='';if(cur)clearTimeout(cur.t);return true}
function win(){award();const {a,w,k,i}=cur,r2=cur.r2,nowFull=cur.nowFull;$('gTitle').textContent=`${a.name} ${cnt(a)}/${a.items.length}`;speak(w);
 const wA=E('button',{text:'수첩 보기'}),wN=E('button',{cls:'y',text:full(a)?'처음으로':'다음'});
 $('winBox').replaceChildren(E('div',{cls:'big'},pic(a,k)),E('h2',{text:w}),
  E('p',null,r2?'반짝이 스티커로 바뀌었어요!':'새 스티커를 붙였어요!',nowFull&&E('br'),nowFull&&E('b',{text:r2?`반짝이 ${a.name} 완성!`:`${a.name} 완성! 금박 표지가 생겼어요`})),
  E('div',{cls:'bt'},wA,wN));
 $('win').classList.add('on');
 wN.onclick=()=>{$('win').classList.remove('on');full(a)?home():play(i)};
 wA.onclick=()=>{$('win').classList.remove('on');album(i)};
}
function voiceBtn(){$('gVoice').textContent=S.voice?'🔊':'🔇';$('gVoice').setAttribute('aria-pressed',S.voice)}
$('gVoice').onclick=()=>{S.voice=!S.voice;if(!S.voice)hush();save();voiceBtn()};
$('gBack').onclick=home;

// 뒤로 가기: 정보 창 → 스티커 창 → 앞 화면 → 처음 화면이면 앱 닫기
window.onBackKey=()=>{
 if(window.AppInfo&&AppInfo.isOpen()){AppInfo.close();return true}
 if(spinStop()){home();return true}
 if($('win').classList.contains('on')){$('win').classList.remove('on');hush();if($('game').classList.contains('on'))home();return true}
 if(!$('home').classList.contains('on')){home();return true}
 return false;
};
// 기록 백업: 파일 하나로 저장하고 불러와요. 불러온 값은 다시 켤 때 위의 저장값 검사를 그대로 거쳐요
const BKMAX=262144,BKK='jamo_st_v1';
function bkAsk(h,p,btn,cb){const no=E('button',{cls:'y',text:btn?'돌아가기':'닫기'}),yes=btn?E('button',{cls:'bad',text:btn}):null;
 $('winBox').replaceChildren(E('h2',{text:h}),E('p',{text:p}),E('div',{cls:'bt'},yes,no));
 $('win').classList.add('on');no.onclick=()=>$('win').classList.remove('on');
 if(yes)yes.onclick=()=>{$('win').classList.remove('on');cb()};}
function bkMake(){save();/* 저장 공간이 가득 차도 지금 기록이 들어가게 화면의 값을 담아요 */return JSON.stringify({app:'mojamoja',v:1,at:new Date().toISOString().slice(0,10),d:{[BKK]:JSON.stringify(S)}})}
function bkRead(t){if(typeof t!=='string'||!t||t.length>BKMAX)return null;let o,m;
 try{o=JSON.parse(t)}catch(e){return null}
 if(!o||typeof o!=='object'||o.app!=='mojamoja'||o.v!==1||!o.d||typeof o.d!=='object'||typeof o.d[BKK]!=='string'||o.d[BKK].length>BKMAX)return null;
 try{m=JSON.parse(o.d[BKK])}catch(e){return null}
 if(!m||typeof m!=='object'||Array.isArray(m))return null;
 let n=0;for(const a of ALB){const g=m[a.id];if(g&&typeof g==='object'&&!Array.isArray(g))for(const [w] of a.items)if(Object.prototype.hasOwnProperty.call(g,w)&&(g[w]===1||g[w]===2))n++}
 return{t:o.d[BKK],at:/^\d{4}-\d\d-\d\d$/.test(o.at||'')?o.at:'',n}}
function bkText(t){const r=bkRead(t);
 if(!r)return bkAsk('불러올 수 없는 파일이에요','모자모자에서 저장한 백업 파일을 골라 주세요. 지금 기록은 그대로예요');
 bkAsk('이 기록으로 바꿀까요?',(r.at?r.at+'에 저장한 기록 · ':'')+`스티커 ${r.n}장. 지금 기록은 사라져요`,'바꾸기',()=>{
  try{localStorage.setItem(BKK,r.t)}catch(e){return bkAsk('바꾸지 못했어요','휴대폰 저장 공간을 확인하고 다시 해 주세요')}
  location.reload()})}
window.onBackupText=bkText;
window.onBackupSaved=ok=>bkAsk(ok?'백업했어요':'저장하지 못했어요',ok?'휴대폰을 바꾸면 이 파일을 새 휴대폰으로 옮긴 뒤 불러와요':'저장할 곳을 바꿔서 다시 해 보세요');
if(window.APP_INFO)APP_INFO.backup={
 save(){let t;try{t=bkMake()}catch(e){return window.onBackupSaved(false)}
  const n='mojamoja-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'.json',B=window.Bridge;
  if(B&&B.saveBackup)return B.saveBackup(t);
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=n;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000)},
 open(){const B=window.Bridge;if(B&&B.pickBackup)return B.pickBackup();
  const i=document.createElement('input');i.type='file';i.accept='.json,application/json';
  i.onchange=()=>{const f=i.files&&i.files[0];if(!f)return;if(f.size>BKMAX*3)return bkText('');
   const r=new FileReader();r.onload=()=>bkText(String(r.result));r.onerror=()=>bkText('');r.readAsText(f)};
  i.click()}};

window.onAppPause=()=>{save();hush()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')window.onBackKey()});
home();
if(window.AppInfo)AppInfo.init();
document.fonts.ready.then(()=>dispatchEvent(new Event('resize')));   /* 글꼴이 들어온 뒤 자리를 다시 맞춰요 */
}
