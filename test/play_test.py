# 놀이 흐름 확인(모음 칸·도움·첫 판 시범·표지·연출 넘기기·스티커 크게 보기·크기 변경·백업·음성): python3 test/play_test.py
# 웹 오프라인까지 보려면 site.py로 만든 폴더를 같이 줘요: python3 test/play_test.py _site/app
import os, sys, http.server, threading, functools, json
from playwright.sync_api import sync_playwright
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'android', 'assets')
HOOK = "window.__t={ALB,get S(){return S},get cur(){return cur},got,pick,play,album,save,force(i,k){const a=ALB[i],b={...got(a)};a.items.forEach(([w],n)=>{if(n!==k)got(a)[w]=2;else delete got(a)[w]});play(i);S[a.id]=b}};"
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
def serve(d):
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=d)); threading.Thread(target=s.serve_forever, daemon=True).start(); return s
bad = 0
def ck(n, ok, x=''):
    global bad; bad += not ok; print('✅' if ok else '❌', n, '' if ok else x)
POS = "([sel,j])=>{const e=[...document.querySelectorAll(sel)].find(e=>j==null||e.dataset.j===j).getBoundingClientRect();return[e.x+e.width/2,e.y+e.height/2]}"
def drag(pg, a, b):
    pg.mouse.move(*a); pg.mouse.down(); pg.mouse.move(*b, steps=4); pg.mouse.up(); pg.wait_for_timeout(300)
def solve(pg):
    for _ in range(40):
        j = pg.evaluate("(document.querySelector('#word .slot:not(.f)')||{dataset:{}}).dataset.j||null")
        if not j: return
        drag(pg, pg.evaluate(POS, ['.tile', j]), pg.evaluate(POS, ['#word .slot:not(.f)', j]))
OFF = "()=>{const P=document.getElementById('pool').getBoundingClientRect();return[...document.querySelectorAll('.tile')].filter(t=>P.y+t.hy+t.offsetHeight>innerHeight+1||P.x+t.hx+t.offsetWidth>innerWidth+1).length}"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME') or None); srv = serve(A)
    def page(w, h, bridge=False, **kw):
        pg = b.new_context(viewport={'width': w, 'height': h}, accept_downloads=True, **kw).new_page(); pg.errs = []
        pg.on('pageerror', lambda e: pg.errs.append(str(e))); pg.on('console', lambda m: pg.errs.append(m.text) if 'Content Security' in m.text else None)
        def rt(r):
            s = open(os.path.join(A, 'game.js'), encoding='utf8').read(); i = s.rindex('}'); r.fulfill(body=s[:i] + HOOK + s[i:], content_type='text/javascript')
        pg.route('**/game.js*', rt); pg.route('https://**', lambda r: r.abort())
        if bridge: pg.add_init_script("window.__br=[];window.Bridge={isApp:()=>true,version:()=>'9.9.9',speak:t=>__br.push(t),stopSpeak:()=>{}}")
        pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html'); pg.wait_for_timeout(500); return pg
    for w, h in [(360, 640), (390, 844)]:
        t = f'{w}x{h} '; pg = page(w, h, True)
        pg.click('.cv[data-p="0"]'); pg.wait_for_timeout(500); ck(t + '표지를 누르면 시작, 첫 판 시범', pg.evaluate("document.querySelector('#game.on')&&!!document.getElementById('demo')"))
        pg.mouse.click(5, 5); ck(t + '만지면 시범이 사라짐', pg.evaluate("!document.getElementById('demo')"))
        pg.evaluate('__t.force(0,1)'); pg.wait_for_timeout(300)  # 포도
        q = pg.evaluate("[...document.querySelector('.syl').children].map(s=>{const r=s.getBoundingClientRect();return[r.top,r.bottom]})"); ck(t + 'ㅗ 칸이 자음 아래', q[1][0] >= q[0][1], q)
        ck(t + '처음에는 도움 없음', pg.evaluate("document.getElementById('gSkip').hidden&&!document.querySelector('[data-h]')"))
        wrong = pg.evaluate("[...document.querySelectorAll('.tile')].find(t=>!__t.cur.syl.some(s=>s.parts.includes(t.dataset.j))).dataset.j")
        for n in range(3):
            if n == 2: ck(t + '두 번 틀려도 아직 도움 없음', pg.evaluate("!document.querySelector('[data-h]')"))
            drag(pg, pg.evaluate(POS, ['.tile', wrong]), pg.evaluate(POS, ['.slot', None]))
        ck(t + '세 번 틀리면 흐린 글자·노란 조각·다른 그림', pg.evaluate("document.querySelector('[data-h]').dataset.h==='ㅍ'&&document.querySelectorAll('.tile.hint').length===1&&!document.getElementById('gSkip').hidden"))
        ck(t + '다른 그림 버튼이 안 가려짐', pg.evaluate("()=>{const r=gSkip.getBoundingClientRect();return gSkip.contains(document.elementFromPoint(r.x+24,r.y+24))}"))
        if os.environ.get('SHOT'): pg.screenshot(path=f"{os.environ['SHOT']}_hint{w}.png")
        pg.click('#gSkip'); pg.wait_for_timeout(300); ck(t + '다른 그림으로 바뀜', pg.evaluate("__t.cur.w!=='포도'&&gSkip.hidden"))
        pg.evaluate('__t.force(0,1)'); pg.wait_for_timeout(300)
        r = pg.evaluate("(()=>{const r=document.querySelector('.syl').getBoundingClientRect();return[r.right-12,r.top+14]})()"); drag(pg, pg.evaluate(POS, ['.tile', 'ㅗ']), r)
        ck(t + '글자 상자 안이면 빗나가도 들어감', pg.evaluate("document.querySelectorAll('.slot.f').length") == 1)
        solve(pg); pg.wait_for_selector('#spin'); pg.wait_for_timeout(300); pg.click('#spin', position={'x': 9, 'y': 9}); ck(t + '연출이 시작하자마자는 안 넘어감', pg.evaluate("!!document.getElementById('spin')"))
        pg.wait_for_timeout(1300); pg.click('#spin', position={'x': 9, 'y': 9}); ck(t + "'정답!' 뒤에는 누르면 넘어감", pg.evaluate("!document.getElementById('spin')&&document.getElementById('win').classList.contains('on')")); ck(t + '앱 음성으로 읽음', pg.evaluate('__br') == ['포도'], pg.evaluate('__br'))
        pg.click('#winBox button >> nth=0'); pg.wait_for_timeout(200); pg.click('button.st'); ck(t + '스티커 크게 보기·읽기', pg.evaluate("winBox.querySelector('h2').textContent==='포도'&&__br.length===2"))
        ck(t + '뒤로 가면 창만 닫힘', pg.evaluate("onBackKey()&&document.getElementById('album').classList.contains('on')&&!document.getElementById('win').classList.contains('on')"))
        d = pg.evaluate("(()=>{const s=new Set;for(let i=0;i<200;i++)s.add(__t.pick(__t.ALB[3])[0]);return[...s]})()"); ck(t + '공룡 첫 낱말이 여러 개', len(d) >= 4, d)
        pg.evaluate('__t.force(3,30)'); pg.wait_for_timeout(200)
        for z in [(h, w), (320, 568), (w, h)]:
            pg.set_viewport_size({'width': z[0], 'height': z[1]}); pg.wait_for_timeout(400); ck(t + f'→ {z[0]}x{z[1]} 조각이 화면 안', pg.evaluate(OFF) == 0)
        pg.evaluate("()=>{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='jamo_st_v1')throw new DOMException('f','QuotaExceededError');return o.call(this,k,v)};__t.got(__t.ALB[0]).사과=1;delete window.Bridge}")
        with pg.expect_download() as dl: pg.evaluate('APP_INFO.backup.save()')
        ck(t + '저장 공간이 가득 차도 백업에 최근 기록', len(json.loads(json.load(open(dl.value.path()))['d']['jamo_st_v1'])['food']) == 2)
        ck(t + '오류 0개', not pg.errs, pg.errs[:2]); pg.context.close()
    if len(sys.argv) > 1:
        s2 = serve(sys.argv[1]); c = b.new_context(); pg = c.new_page(); u = f'http://127.0.0.1:{s2.server_port}/'
        pg.goto(u); pg.evaluate("navigator.serviceWorker.ready.then(()=>1)"); pg.wait_for_timeout(500); s2.shutdown(); s2.server_close(); c.set_offline(True)
        pg.reload(); pg.wait_for_timeout(600); n = pg.evaluate("document.querySelectorAll('.alb').length")
        m = pg.evaluate("async()=>{let bad=0;for(const a of ['food','animal','car','dino'])for(let k=0;k<50;k++){const i=new Image;i.src=`img/${a}_${String(k).padStart(2,'0')}.webp`;try{await i.decode()}catch(e){bad++}}return bad}")
        ck('웹: 한 번 연 뒤 인터넷 없이 수첩 4권·그림 200장', n == 4 and m == 0, (n, m)); c.close()
    b.close()
sys.exit(1 if bad else 0)
