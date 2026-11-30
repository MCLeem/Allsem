/* 유입경로 기록: ?utm_source=daangn 같은 링크로 들어오면 상담 신청서에 함께 전달 */
(function () {
  var K = 'allsem_from', NAMES = { daangn: '당근', momcafe: '맘카페', place: '네이버 플레이스', blog: '네이버 블로그', kakao: '카카오톡', apt: '아파트 단톡방', flyer: '전단 QR', insta: '인스타그램', sms: '문자' };
  var s = '';
  try {
    var q = new URLSearchParams(location.search);
    s = q.get('utm_source') || q.get('from') || '';
    if (s) sessionStorage.setItem(K, s);
    else {
      s = sessionStorage.getItem(K) || '';
      if (!s && document.referrer) {
        var h = new URL(document.referrer).hostname;
        if (h && h !== location.hostname) { s = h; sessionStorage.setItem(K, s); }
      }
    }
  } catch (e) {}
  window.allsemFrom = function () {
    var v = s;
    try { v = sessionStorage.getItem(K) || s; } catch (e) {}
    if (!v) return '직접 방문';
    if (/naver\.com$/.test(v)) return '네이버 (' + v + ')';
    return NAMES[v] ? NAMES[v] + ' (' + v + ')' : v;
  };
})();
