// 앱 정보 (버전은 index.html의 app-version 한 곳에서만 바꿔요)
(function(){
var VERSION=(document.querySelector('meta[name=app-version]')||{}).content||'1.0';
window.APP_INFO={name:'모자모자',repo:'mini-2026/mojamoja',apkName:'mojamoja.apk',version:VERSION,online:location.protocol!=='file:',mount:'#ver',
  notes:[["0.1.08", "2026.12.21", ["✅ 이미 모은 그림은 다시 나오지 않아요", "🔁 수첩을 다 채우면 '다시 하기'로 반짝이 스티커를 모아요"]], ["0.1.07", "2026.12.21", ["🎉 첫 버전이에요", "🖐️ 그림을 보고 자음·모음을 끌어 글자를 맞추면 스티커를 받아요 (힌트 없이)", "📒 음식·동물·자동차·공룡 수첩 4권, 50장씩 모아요", "🔊 맞히면 단어를 소리 내 읽어 줘요 (위쪽 버튼으로 끄기)", "🏅 수첩을 다 채우면 금박 표지, 같은 스티커가 또 나오면 반짝이 스티커"]]],
  privacy:'모은 스티커는 이 휴대폰에만 저장돼요. 어디에도 올리지 않아요. 인터넷은 새 버전을 확인할 때만 써요.'};
})();
