/* WeTalk/PingMe 参数抓取：存到 Loon 本地，供 signin.js 使用 */
(function () {
  try {
    var url = $request.url;
    var host = url.split('/')[2];
    var key = host.indexOf('pingme') >= 0 ? 'pingme_capture_v3' : 'wetalk_capture_v3';
    var name = host.indexOf('pingme') >= 0 ? 'PingMe' : 'WeTalk';
    var qs = (url.split('?')[1] || '').split('#')[0];
    var paramsRaw = {};
    qs.split('&').forEach(function (p) { var i = p.indexOf('='); if (i > 0) paramsRaw[p.slice(0, i)] = p.slice(i + 1); });
    if (!paramsRaw.callpin && !paramsRaw.email) { $done({}); return; }
    var old = $persistentStore.read(key);
    var data = JSON.stringify({ paramsRaw: paramsRaw, headers: $request.headers || {} });
    if (old !== data) {
      $persistentStore.write(data, key);
      $notification.post(name + ' 参数已保存', '', '本地签到插件已抓到账号参数');
    }
  } catch (e) {}
  $done({});
})();
