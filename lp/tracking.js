/* まいるーむ LP 計測設定
 * META_PIXEL_ID に「まいるーむ専用」のピクセルIDを入れると有効になります。
 * （プラトン・ガリレオのピクセルIDは絶対に入れないこと）
 * - 全ページ：PageView
 * - /lp/：InitiateCheckout と ViewContent（フォーム到達。申込みフォームが画面に1秒以上表示されたら1ページ1回）
 * - LINE相談ボタンのタップ：Contact
 * - /lp/thanks/：Lead（無料体験の申込み完了）
 */
(function () {
  var META_PIXEL_ID = '1498422078924156'; // まいるーむ_ピクセル（公式サイトと同じ）
  if (!META_PIXEL_ID) return;
  /* プレビュー用URLなど本番以外では送らない（テストで計測を汚さないため） */
  if (!/(^|\.)myroom-juku\.jp$/.test(location.hostname)) return;

  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s)
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');

  if (/^\/lp\/thanks\/?$/.test(location.pathname)) {
    fbq('track', 'Lead', { content_name: 'まいるーむ 1週間無料体験' });
  }

  /* マイクロCV：フォーム到達（公式サイトと同じ InitiateCheckout を使用） */
  function watchForm() {
    var form = document.getElementById('form');
    if (!form) return;
    var sent = false, timer = null;
    function send() {
      if (sent) return;
      sent = true;
      fbq('track', 'InitiateCheckout', { content_name: 'まいるーむ LP フォーム到達' });
      /* 広告の最適化用。リード目的のキャンペーンでは InitiateCheckout を選べないため ViewContent も送る */
      fbq('track', 'ViewContent', { content_name: 'まいるーむ LP フォーム到達' });
    }
    if (!('IntersectionObserver' in window)) {
      [].forEach.call(document.querySelectorAll('a[href="#form"]'), function (a) { a.addEventListener('click', send); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          if (!timer) timer = setTimeout(function () { send(); io.disconnect(); }, 1000);
        } else if (timer) { clearTimeout(timer); timer = null; }
      });
    }, { threshold: 0.25 });
    io.observe(form);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchForm);
  else watchForm();

  /* LINE相談ボタンのタップ（Contact） */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href*="lin.ee"]') : null;
    if (a) fbq('track', 'Contact', { content_name: 'まいるーむ LP LINE相談' });
  });
})();
