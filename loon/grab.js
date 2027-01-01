// 支付宝积分通用抢兑 v2
const KEY = "alipay_band_capture_v1";
const LOCK_KEY = "alipay_grab_lock_v2";
let ITEM = null;

function md5cycle(x, k) {
  let a = x[0], b = x[1], c = x[2], d = x[3];
  function ff(a,b,c,d,x,s,t){a=(a+((b&c)|(~b&d))+x+t)|0;return(((a<<s)|(a>>>(32-s)))+b)|0;}
  function gg(a,b,c,d,x,s,t){a=(a+((b&d)|(c&~d))+x+t)|0;return(((a<<s)|(a>>>(32-s)))+b)|0;}
  function hh(a,b,c,d,x,s,t){a=(a+(b^c^d)+x+t)|0;return(((a<<s)|(a>>>(32-s)))+b)|0;}
  function ii(a,b,c,d,x,s,t){a=(a+(c^(b|~d))+x+t)|0;return(((a<<s)|(a>>>(32-s)))+b)|0;}
  a=ff(a,b,c,d,k[0],7,-680876936);d=ff(d,a,b,c,k[1],12,-389564586);c=ff(c,d,a,b,k[2],17,606105819);b=ff(b,c,d,a,k[3],22,-1044525330);
  a=ff(a,b,c,d,k[4],7,-176418897);d=ff(d,a,b,c,k[5],12,1200080426);c=ff(c,d,a,b,k[6],17,-1473231341);b=ff(b,c,d,a,k[7],22,-45705983);
  a=ff(a,b,c,d,k[8],7,1770035416);d=ff(d,a,b,c,k[9],12,-1958414417);c=ff(c,d,a,b,k[10],17,-42063);b=ff(b,c,d,a,k[11],22,-1990404162);
  a=ff(a,b,c,d,k[12],7,1804603682);d=ff(d,a,b,c,k[13],12,-40341101);c=ff(c,d,a,b,k[14],17,-1502002290);b=ff(b,c,d,a,k[15],22,1236535329);
  a=gg(a,b,c,d,k[1],5,-165796510);d=gg(d,a,b,c,k[6],9,-1069501632);c=gg(c,d,a,b,k[11],14,643717713);b=gg(b,c,d,a,k[0],20,-373897302);
  a=gg(a,b,c,d,k[5],5,-701558691);d=gg(d,a,b,c,k[10],9,38016083);c=gg(c,d,a,b,k[15],14,-660478335);b=gg(b,c,d,a,k[4],20,-405537848);
  a=gg(a,b,c,d,k[9],5,568446438);d=gg(d,a,b,c,k[14],9,-1019803690);c=gg(c,d,a,b,k[3],14,-187363961);b=gg(b,c,d,a,k[8],20,1163531501);
  a=gg(a,b,c,d,k[13],5,-1444681467);d=gg(d,a,b,c,k[2],9,-51403784);c=gg(c,d,a,b,k[7],14,1735328473);b=gg(b,c,d,a,k[12],20,-1926607734);
  a=hh(a,b,c,d,k[5],4,-378558);d=hh(d,a,b,c,k[8],11,-2022574463);c=hh(c,d,a,b,k[11],16,1839030562);b=hh(b,c,d,a,k[14],23,-35309556);
  a=hh(a,b,c,d,k[1],4,-1530992060);d=hh(d,a,b,c,k[4],11,1272893353);c=hh(c,d,a,b,k[7],16,-155497632);b=hh(b,c,d,a,k[10],23,-1094730640);
  a=hh(a,b,c,d,k[13],4,681279174);d=hh(d,a,b,c,k[0],11,-358537222);c=hh(c,d,a,b,k[3],16,-722521979);b=hh(b,c,d,a,k[6],23,76029189);
  a=hh(a,b,c,d,k[9],4,-640364487);d=hh(d,a,b,c,k[12],11,-421815835);c=hh(c,d,a,b,k[15],16,530742520);b=hh(b,c,d,a,k[2],23,-995338651);
  a=ii(a,b,c,d,k[0],6,-198630844);d=ii(d,a,b,c,k[7],10,1126891415);c=ii(c,d,a,b,k[14],15,-1416354905);b=ii(b,c,d,a,k[5],21,-57434055);
  a=ii(a,b,c,d,k[12],6,1700485571);d=ii(d,a,b,c,k[3],10,-1894986606);c=ii(c,d,a,b,k[10],15,-1051523);b=ii(b,c,d,a,k[1],21,-2054922799);
  a=ii(a,b,c,d,k[8],6,1873313359);d=ii(d,a,b,c,k[15],10,-30611744);c=ii(c,d,a,b,k[6],15,-1560198380);b=ii(b,c,d,a,k[13],21,1309151649);
  a=ii(a,b,c,d,k[4],6,-145523070);d=ii(d,a,b,c,k[11],10,-1120210379);c=ii(c,d,a,b,k[2],15,718787259);b=ii(b,c,d,a,k[9],21,-343485551);
  x[0]=(a+x[0])|0;x[1]=(b+x[1])|0;x[2]=(c+x[2])|0;x[3]=(d+x[3])|0;
}
function md5blk(s){const md5blks=[];for(let i=0;i<64;i+=4){md5blks[i>>2]=s.charCodeAt(i)+(s.charCodeAt(i+1)<<8)+(s.charCodeAt(i+2)<<16)+(s.charCodeAt(i+3)<<24);}return md5blks;}
function md5(s){
  s=unescape(encodeURIComponent(s));
  const n=s.length;let state=[1732584193,-271733879,-1732584194,271733878];let i;
  for(i=64;i<=n;i+=64)md5cycle(state,md5blk(s.substring(i-64,i)));
  s=s.substring(i-64);const tail=new Array(16).fill(0);
  for(i=0;i<s.length;i++)tail[i>>2]|=s.charCodeAt(i)<<((i%4)<<3);
  tail[i>>2]|=0x80<<((i%4)<<3);
  if(i>55){md5cycle(state,tail);for(i=0;i<16;i++)tail[i]=0;}
  tail[14]=n*8;md5cycle(state,tail);
  let out="";for(let j=0;j<4;j++){for(let k=0;k<4;k++){out+=("0"+((state[j]>>(k*8+4))&0xf).toString(16)).slice(-1)+("0"+((state[j]>>(k*8))&0xf).toString(16)).slice(-1);}}
  return out;
}

function notify(t, s, b) { $notification.post(t, s, b); }

if (typeof $request !== "undefined" && typeof $response === "undefined") {
  // 抓参：确认订单页请求
  try {
    const url = $request.url;
    const q = {};
    (url.split("?")[1] || "").split("&").forEach(p => { const i = p.indexOf("="); if (i > 0) q[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1)); });
    let src = "";
    try { src = JSON.parse(JSON.parse(q.data || "{}").extJson || "{}").requestSourceInfo || ""; } catch (e) {}
    const old = JSON.parse($persistentStore.read(KEY) || "{}");
    const cap = Object.assign(old, {
      cookie: $request.headers["Cookie"] || $request.headers["cookie"] || old.cookie || "",
      appKey: q.appKey || old.appKey || "12574478",
      jsv: q.jsv || old.jsv || "2.7.2",
      requestSourceInfo: src || old.requestSourceInfo || "",
      time: Date.now()
    });
    $persistentStore.write(JSON.stringify(cap), KEY);
    console.log("[grab] captured login");
  } catch (e) { console.log("[grab] capture err " + e); }
  $done({});
} else if (typeof $response !== "undefined") {
  try {
    const body = $response.body || "";
    const m = body.match(/mtopjsonp\d*\((.*)\)\s*$/s);
    if (m) {
      const j = JSON.parse(m[1]);
      const model = j.data && j.data.model;
      const cap = JSON.parse($persistentStore.read(KEY) || "{}");
      if (model && model.addressInfos) {
        const def = model.addressInfos.find(a => a.default === "true") || model.addressInfos[0];
        cap.addressId = def.addressId;
        cap.points = model.buyerCurrentPoints;
      }
      const im = body.match(/"itemId"\s*:\s*"?([0-9]{6,})"?/);
      const sm = body.match(/"skuId"\s*:\s*"?([0-9]{6,})"?/);
      const lm = body.match(/"lmItemId"\s*:\s*"([0-9]+-[0-9]+)"/);
      // 只认本次确认页抓到的商品，绝不用上次记下的旧商品连发
      const freshItem = (im && sm && lm) ? { itemId: im[1], skuId: sm[1], lmItemId: lm[1] } : null;
      if (freshItem) { cap.item = freshItem; cap.itemTime = Date.now(); }
      $persistentStore.write(JSON.stringify(cap), KEY);
      const now = new Date();
      const mins = now.getHours() * 60 + now.getMinutes();
      if (freshItem && cap.cookie && cap.addressId && mins >= 599 && mins <= 602) {
        const lastStart = Number($persistentStore.read(LOCK_KEY) || 0);
        if (Date.now() - lastStart < 100000) {
          notify("通用抢兑 v2", "已在连发中", "不重复启动");
          $done({});
        } else {
          $persistentStore.write(String(Date.now()), LOCK_KEY);
          ITEM = freshItem;
          notify("通用抢兑 v2", "参数已抓，开始连发", "积分 " + cap.points);
          grab(cap);
        }
      } else {
        notify("通用抢兑 v2", freshItem ? "参数已记下" : "这次没抓齐参数", freshItem ? "开抢时点立即兑换即自动连发" : "不会拿旧商品凑数，请重新进确认页");
        $done({});
      }
    } else $done({});
  } catch (e) { console.log("[grab] resp err " + e); $done({}); }
} else {
  const cap0 = JSON.parse($persistentStore.read(KEY) || "{}");
  if (cap0.item) { ITEM = cap0.item; grab(cap0); } else { notify("通用抢兑 v2", "没抓到参数", "开抢时点立即兑换"); $done(); }
}
function grab(cap) {
  if (!cap.cookie || !cap.addressId) {
    notify("通用抢兑 v2", "没抓到参数", "开抢时点立即兑换");
    $done();
  } else {
    const tokenM = cap.cookie.match(/_m_h5_tk=([^_;]+)/);
    const token = tokenM ? tokenM[1] : "";
    let tries = 0, doneCount = 0, stopped = false, pending = 0, lastMsg = "无回复"; const testMode = (typeof $argument !== "undefined" && String($argument).indexOf("test") >= 0); notify("通用抢兑 v2", testMode ? "测试开始" : "开始抢", testMode ? "只试 3 次" : "9:59:50 已启动");
    const deadline = Date.now() + (testMode ? 2000 : 90000);
    function attempt() {
      if (stopped) return;
      tries++; pending++;
      const t = Date.now();
      const data = JSON.stringify({
        orderItems: JSON.stringify([{ itemId: ITEM.itemId, number: "1", skuId: ITEM.skuId, lmItemId: ITEM.lmItemId }]),
        extJson: JSON.stringify({ requestSourceInfo: cap.requestSourceInfo || "", appName: "AP" }),
        deliveryInfoId: "20", postFee: "0", addressId: String(cap.addressId), serviceType: "-4"
      });
      const sign = md5(token + "&" + t + "&" + cap.appKey + "&" + data);
      const url = "https://h5api.m.tmall.com/h5/mtop.aliyun.linkedmall.order.create/1.0/?jsv=" + cap.jsv +
        "&appKey=" + cap.appKey + "&t=" + t + "&sign=" + sign +
        "&api=mtop.aliyun.linkedmall.order.create&v=1.0&autoMsg=true&ignTbpass=true&type=jsonp&dataType=jsonp&callback=mtopjsonp1&data=" + encodeURIComponent(data);
      $httpClient.get({ url: url, headers: { Cookie: cap.cookie, Referer: "https://pages.tmall.com/", "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15" }, timeout: 3000, node: "DIRECT" }, (err, resp, body) => {
        pending--; doneCount++;
        let msg = err ? String(err) : "";
        try {
          const m = (body || "").match(/mtopjsonp\d*\((.*)\)\s*$/s);
          if (m) {
            const j = JSON.parse(m[1]);
            msg = (j.ret || []).join(",") + " " + ((j.data && j.data.message) || "");
            if ((j.ret || []).join("").indexOf("SUCCESS") >= 0 && j.data && j.data.code === "0000") {
              stopped = true;
              notify("通用抢兑 v2", "抢到了！", "第 " + tries + " 次提交成功，去支付宝付款 1 元");
              $done(); return;
            }
          }
        } catch (e) {}
        console.log("[grab] try " + tries + " " + msg);
        lastMsg = msg;
        if (Date.now() >= deadline && pending <= 0 && !stopped) { stopped = true; notify("通用抢兑 v2", testMode ? "测试完成" : "没抢到", "发出 " + tries + " 次，收到回复 " + doneCount + " 次：" + lastMsg); $done(); }
      });
    }
    const launch = () => { if (stopped || Date.now() >= deadline) return; attempt(); setTimeout(launch, testMode ? 700 : 300); };
    launch();
    setTimeout(() => { if (!stopped) { stopped = true; notify("通用抢兑 v2", testMode ? "测试结束" : "没抢到", "发出 " + tries + " 次，收到回复 " + doneCount + " 次，未回复 " + pending + " 次：" + lastMsg); $done(); } }, testMode ? 8000 : 100000);
  }
}
