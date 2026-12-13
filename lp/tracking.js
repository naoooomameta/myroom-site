/* まいるーむ LP 計測設定
 * META_PIXEL_ID に「まいるーむ専用」のピクセルIDを入れると有効になります。
 * （プラトン・ガリレオのピクセルIDは絶対に入れないこと）
 * - 全ページ：PageView
 * - /lp/thanks/：Lead（無料体験の申込み完了）
 */
(function () {
  var META_PIXEL_ID = '1498422078924156'; // まいるーむ_ピクセル（公式サイトと同じ）
  if (!META_PIXEL_ID) return;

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
})();
