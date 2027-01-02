/* まいるーむ LP 計測設定
 * META_PIXEL_ID に「まいるーむ専用」のピクセルIDを入れると有効になります。
 * （プラトン・ガリレオのピクセルIDは絶対に入れないこと）
 * - 全ページ：PageView
 * - /lp/form/：InitiateCheckout と ViewContent（フォーム到達。フォームのページに入った時点）
 * - LINE相談ボタンのタップ：Contact
 * - /lp/thanks/：Lead（無料体験の申込み完了）
 * - /lp/・/lp/test/・/lp/habit/・/lp/monitor/・/lp/promise/ の申込みボタンのタップ：LpCtaClick（独自イベント。広告の最適化には使わない）
 * - フォーム到達と Lead には、どのLPから来たか（lp）を付けて送る（sessionStorage の mr_lp。LPを通っていなければ none）
 * - /lp/form/・/lp/thanks/ を再読み込み・戻る/進むで開き直したときは、到達と Lead を送り直さない（二重計測を防ぐ）
 */
/* Microsoft Clarity（公式サイトと同じプロジェクト zp5rr2r1i7）：/lp/ 以下の全ページ。本番以外では読み込まない */
(function (c, l, a, r, i, t, y) {
  if (!/(^|\.)myroom-juku\.jp$/.test(c.location.hostname)) return;
  c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments) };
  t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
  y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
})(window, document, "clarity", "script", "zp5rr2r1i7");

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

  /* どのLPから来たか（各LPが sessionStorage の mr_lp に入れている） */
  var lpName = 'none';
  try { lpName = sessionStorage.getItem('mr_lp') || 'none'; } catch (e) {}

  /* 再読み込み・戻る/進むで開き直したページかどうか */
  var reopened = false;
  try {
    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (nav) reopened = nav.type === 'reload' || nav.type === 'back_forward';
    else if (performance.navigation) reopened = performance.navigation.type === 1 || performance.navigation.type === 2;
  } catch (e) {}

  if (/^\/lp\/thanks\/?$/.test(location.pathname) && !reopened) {
    fbq('track', 'Lead', { content_name: 'まいるーむ 1週間無料体験', lp: lpName });
  }

  /* マイクロCV：フォーム到達＝申込みフォームのページ（/lp/form/）に入った時点 */
  if (/^\/lp\/form\/?$/.test(location.pathname) && !reopened) {
    fbq('track', 'InitiateCheckout', { content_name: 'まいるーむ LP フォーム到達', lp: lpName });
    /* 広告の最適化用。リード目的のキャンペーンでは InitiateCheckout を選べないため ViewContent も送る */
    fbq('track', 'ViewContent', { content_name: 'まいるーむ LP フォーム到達', lp: lpName });
  }

  /* 申込みボタンのタップ（LpCtaClick）：/lp/・/lp/test/・/lp/habit/・/lp/monitor/・/lp/promise/ だけ。B版は対象外 */
  var ctaLp = { '/lp/': 'meta-lp-v1', '/lp/test/': 'meta-lp-test', '/lp/habit/': 'meta-lp-habit', '/lp/monitor/': 'meta-lp-monitor', '/lp/promise/': 'meta-lp-promise' }[location.pathname.replace(/\/?$/, '/')];
  if (ctaLp) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="/lp/form/"]') : null;
      if (!a) return;
      var pos = 'other';
      if (a.closest('#sticky')) pos = 'sticky';
      else {
        var list = [].filter.call(document.querySelectorAll('a[href^="/lp/form/"]'), function (x) { return !x.closest('#sticky'); });
        pos = ['fv', 'middle', 'offer', 'bottom'][list.indexOf(a)] || 'other';
      }
      fbq('trackCustom', 'LpCtaClick', { lp: ctaLp, cta_position: pos });
    });
  }

  /* LINE相談ボタンのタップ（Contact） */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href*="lin.ee"]') : null;
    if (a) fbq('track', 'Contact', { content_name: 'まいるーむ LP LINE相談' });
  });
})();
