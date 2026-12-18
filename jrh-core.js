/*!
 * JRH Core v1 — 儒鴻結構工程計算中心 共用核心
 * 包含：Domain lock / Email gate / 意見回饋 / 列印強制展開 / localStorage 自動存取 / PDF 檔名
 * 各工具引入方式：<script src="https://yj-chen0830.github.io/jrh-core/jrh-core.js?v=3" defer></script>
 * 並在 <body> 加上 data-tool="工具代碼"（sc/fw/ro/rb/fn/hyd...）
 */

/* ── Domain lock ── */
(function(){
  var h=location.hostname;
  var ok= !h || h==='localhost' || h==='127.0.0.1' || h==='yj-chen0830.github.io' || h==='juhongstructural.com' || h==='www.juhongstructural.com';
  if(!ok){
    document.body.innerHTML='<div style="padding:60px 30px;text-align:center;font-family:sans-serif;color:#333;"><h2 style="color:#0b1f3a;">⚠ 未授權使用</h2><p>本工具版權屬於 <strong>儒鴻結構技師事務所</strong>，<br>僅授權於 <a href="https://yj-chen0830.github.io">yj-chen0830.github.io</a> 使用。<br>如需合作授權，請聯繫原作者。</p></div>';
    throw new Error('Unauthorized domain: '+h);
  }
})();

/* ── 廣告欄位：載入首頁 repo 的 ads/ads.js（設定在 ads/config.json，預設全關）。
   只在正式網域載入；工具頁沒有 data-ad-slot 時會加在頁面最下方，列印時隱藏。 */
(function(){
  var h=location.hostname;
  if(h!=='juhongstructural.com' && h!=='www.juhongstructural.com')return;
  var s=document.createElement('script');
  s.async=true;
  s.src='https://juhongstructural.com/ads/ads.js';
  s.setAttribute('data-placement','tool');
  document.head.appendChild(s);
})();

/* ── GA4 (only on the real production hosts, not localhost/dev testing) ── */
(function(){
  var h=location.hostname;
  if(h!=='yj-chen0830.github.io' && h!=='juhongstructural.com' && h!=='www.juhongstructural.com')return;
  var s=document.createElement('script');
  s.async=true;
  s.src='https://www.googletagmanager.com/gtag/js?id=G-23YS9T7EEK';
  document.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments);}
  window.gtag=gtag;
  gtag('js',new Date());
  gtag('config','G-23YS9T7EEK');
})();

/* ── Email gate + 意見回饋 FAB ── */
(function(global){var GAS_URL='https://script.google.com/macros/s/AKfycbwuUO7eaRhoJ2KPNYoQFZwsTT5vIgY3pQ0T0pnoajI49haZg5KFn3YQ9jW_Gn7r_Uogrw/exec';var DONATE_URL='https://pay.ecpay.com.tw/CreditPayment/FromCredit?c=3508756&installment=0&payOff=0';var EMAIL_KEY='jrh_hub_email';var SENT_KEY='jrh_hub_sent';function stored(){return localStorage.getItem(EMAIL_KEY)||'';}function gasGet(params){var qs=Object.keys(params).map(function(k){return encodeURIComponent(k)+'='+encodeURIComponent(params[k]);}).join('&');fetch(GAS_URL+'?'+qs,{method:'GET',mode:'no-cors'}).catch(function(){});}function sendEmail(email,tool,interest){var key=SENT_KEY+'_'+email;if(localStorage.getItem(key))return;gasGet({type:'email',email:email,tool:tool||document.title,interest:interest||''});localStorage.setItem(key,'1');}var VERIFY_API='https://cloud-sync-mvp-production.up.railway.app/api/email-verify/request';var FEEDBACK_API='https://cloud-sync-mvp-production.up.railway.app/api/feedback';var CTA_API='https://cloud-sync-mvp-production.up.railway.app/api/cta-clicks';var HIRE_API='https://cloud-sync-mvp-production.up.railway.app/api/hire-requests';function sendVerification(email,tool){fetch(VERIFY_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email,tool:tool||document.title})}).catch(function(){});}function trackCta(cta){var tool=(document.body&&document.body.dataset&&document.body.dataset.tool)||null;fetch(CTA_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cta:cta,tool:tool})}).catch(function(){});}function injectStyles(){if(document.getElementById('jrh-eg-css'))return;var s=document.createElement('style');s.id='jrh-eg-css';s.textContent='#jrh-ov{position:fixed;inset:0;background:rgba(11,31,58,.72);z-index:9999;display:flex;align-items:center;justify-content:center;font-family:"Noto Sans TC","Segoe UI",sans-serif;animation:jrhFd .22s ease;}@keyframes jrhFd{from{opacity:0}to{opacity:1}}#jrh-box{background:#fff;border-radius:18px;padding:34px 30px;max-width:400px;width:92%;box-shadow:0 12px 50px rgba(0,0,0,.3);}#jrh-box h2{font-size:19px;font-weight:900;color:#0b1f3a;margin-bottom:5px;}#jrh-box .sub{font-size:12.5px;color:#666;line-height:1.75;margin-bottom:16px;}#jrh-box .sub b{color:#0b1f3a;}.jrh-item{display:flex;align-items:center;gap:9px;font-size:12.5px;color:#333;margin-bottom:7px;}.jrh-item .ck{color:#1a6e35;font-weight:900;font-size:15px;}#jrh-inp{width:100%;padding:11px 13px;border:1.5px solid #ccc;border-radius:9px;font-size:14px;font-family:inherit;margin:14px 0 6px;box-sizing:border-box;}#jrh-inp:focus{outline:none;border-color:#c9a14a;}#jrh-inp.err{border-color:#c00;}#jrh-errmsg{font-size:11.5px;color:#c00;min-height:14px;margin-bottom:8px;}#jrh-btn{width:100%;padding:12px;background:#0b1f3a;color:#fff;border:none;border-radius:9px;font-size:14px;font-weight:800;cursor:pointer;}#jrh-btn:hover{background:#13284a;}#jrh-skip{display:block;text-align:center;color:#bbb;font-size:11.5px;margin-top:11px;cursor:pointer;}#jrh-skip:hover{color:#888;text-decoration:underline;}#jrh-fb-ov{position:fixed;inset:0;background:rgba(11,31,58,.6);z-index:9998;display:flex;align-items:center;justify-content:center;font-family:"Noto Sans TC","Segoe UI",sans-serif;animation:jrhFd .22s ease;}#jrh-fb-box{background:#fff;border-radius:16px;padding:28px 26px;max-width:420px;width:92%;box-shadow:0 10px 40px rgba(0,0,0,.25);}#jrh-fb-box h3{font-size:17px;font-weight:900;color:#0b1f3a;margin-bottom:5px;}#jrh-fb-box .desc{font-size:12px;color:#888;margin-bottom:14px;line-height:1.6;}#jrh-fb-ta{width:100%;height:110px;padding:10px 12px;border:1.5px solid #ccc;border-radius:8px;font-size:13px;font-family:inherit;resize:vertical;box-sizing:border-box;}#jrh-fb-ta:focus{outline:none;border-color:#c9a14a;}.jrh-fb-row{display:flex;gap:8px;margin-top:10px;}#jrh-fb-ok{flex:1;padding:10px;background:#1a6e35;color:#fff;border:none;border-radius:8px;font-size:13px;font-weight:800;cursor:pointer;}#jrh-fb-ok:hover{background:#155c2c;}#jrh-fb-cl{padding:10px 18px;background:#eee;color:#666;border:none;border-radius:8px;font-size:13px;cursor:pointer;}#jrh-fb-msg{font-size:11.5px;color:#1a6e35;min-height:14px;margin-top:7px;}#jrh-fab{position:fixed;bottom:20px;right:18px;z-index:8000;display:flex;flex-direction:column;gap:8px;align-items:flex-end;}.jrh-fb-fab{padding:9px 14px;border:none;border-radius:24px;cursor:pointer;font-size:12.5px;font-weight:700;box-shadow:0 3px 12px rgba(0,0,0,.18);display:flex;align-items:center;gap:6px;white-space:nowrap;transition:transform .15s;}.jrh-fb-fab:hover{transform:scale(1.05);}#jrh-fab-fb{background:#0b1f3a;color:#f5f3ee;}#jrh-fab-donate{background:#c9a14a;color:#fff;}@media print{#jrh-fab{display:none!important;}}.jrh-consent{display:flex;align-items:flex-start;gap:7px;font-size:11px;color:#666;line-height:1.5;margin:10px 0 4px;text-align:left;}.jrh-consent input{-webkit-appearance:checkbox;appearance:checkbox;width:16px!important;height:16px!important;min-width:16px;padding:0!important;margin:2px 0 0!important;flex-shrink:0;flex-grow:0;flex-basis:16px;border:1.5px solid #ccc!important;border-radius:3px!important;background:#fff!important;}.jrh-consent a{color:#0b1f3a;text-decoration:underline;}.jrh-consent span{flex:1;min-width:0;}#jrh-interest{margin:14px 0 4px;padding-top:14px;border-top:1px solid #eee;text-align:left;}#jrh-interest .q{font-size:12px;color:#333;font-weight:700;margin-bottom:8px;}.jrh-int-row{display:flex;gap:8px;}.jrh-int-btn{flex:1;padding:8px;font-size:12px;border:1.5px solid #ccc;border-radius:7px;background:#fff;color:#666;cursor:pointer;}.jrh-int-btn.sel{border-color:#0b1f3a;background:#0b1f3a;color:#fff;font-weight:700;}.jrh-fb-ov{position:fixed;inset:0;background:rgba(11,31,58,.6);z-index:9998;display:flex;align-items:center;justify-content:center;font-family:"Noto Sans TC","Segoe UI",sans-serif;animation:jrhFd .22s ease;}.jrh-fb-box{background:#fff;border-radius:16px;padding:28px 26px;max-width:420px;width:92%;box-shadow:0 10px 40px rgba(0,0,0,.25);}.jrh-fb-box h3{font-size:17px;font-weight:900;color:#0b1f3a;margin-bottom:5px;}.jrh-fb-box .desc{font-size:12px;color:#888;margin-bottom:14px;line-height:1.6;}@media print{.jrh-fb-ov{display:none!important;}}';document.head.appendChild(s);}function showEmailModal(onPass){if(document.getElementById('jrh-ov'))return;injectStyles();var ov=document.createElement('div');ov.id='jrh-ov';ov.innerHTML='<div id="jrh-box"><h2>🔓 解鎖完整功能</h2><p class="sub">輸入 Email 即可使用所有功能，<b>完全免費</b>。<br>同個瀏覽器只需輸入一次，跨工具共用。</p><div class="jrh-item"><span class="ck">✓</span>高品質 PDF 送審報告輸出</div><div class="jrh-item"><span class="ck">✓</span>新工具上線優先通知</div><div class="jrh-item"><span class="ck">✓</span>優先收到功能改善回報管道</div><div id="jrh-interest"><div class="q">🚀 如果未來有「雲端存檔 / 多人協作」進階功能，你會有興趣嗎？</div><div class="jrh-int-row"><button type="button" class="jrh-int-btn" data-v="yes">有興趣</button><button type="button" class="jrh-int-btn" data-v="no">目前沒興趣</button></div></div><input id="jrh-inp" type="email" placeholder="your@email.com" autocomplete="email"><label class="jrh-consent"><input type="checkbox" id="jrh-consent-ck"><span>我同意接收產品更新通知，可隨時取消訂閱。詳見<a href="https://juhongstructural.com/privacy.html" target="_blank" rel="noopener">隱私權說明</a>。</span></label><div id="jrh-errmsg"></div><button id="jrh-btn">確認，繼續使用 →</button><span id="jrh-skip">略過（功能將受限）</span></div>';document.body.appendChild(ov);var inp=document.getElementById('jrh-inp'),err=document.getElementById('jrh-errmsg');inp.focus();var interestVal='';document.querySelectorAll('.jrh-int-btn').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.jrh-int-btn').forEach(function(x){x.classList.remove('sel');});b.classList.add('sel');interestVal=b.dataset.v;});});function submit(){var v=inp.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){inp.classList.add('err');err.textContent='請輸入有效的 Email 格式';return;}if(!document.getElementById('jrh-consent-ck').checked){err.textContent='請先勾選同意接收通知，才能繼續。';return;}localStorage.setItem(EMAIL_KEY,v);sendEmail(v,document.title,interestVal);sendVerification(v,document.title);ov.remove();onPass();}document.getElementById('jrh-btn').addEventListener('click',submit);inp.addEventListener('keydown',function(e){if(e.key==='Enter')submit();});inp.addEventListener('input',function(){inp.classList.remove('err');err.textContent='';});document.getElementById('jrh-skip').addEventListener('click',function(){ov.remove();onPass();});}function showFeedback(){injectStyles();if(document.getElementById('jrh-fb-ov'))return;var ov=document.createElement('div');ov.id='jrh-fb-ov';ov.innerHTML='<div id="jrh-fb-box"><h3>💬 意見回饋</h3><p class="desc">遇到問題、想要的功能、或任何想說的——都歡迎！<br>你的回饋直接幫助工具變得更好。</p><textarea id="jrh-fb-ta" placeholder="例如：希望可以匯出 Excel、某個計算結果好像不對..."></textarea><div class="jrh-fb-row"><button id="jrh-fb-ok">送出回饋</button><button id="jrh-fb-cl">取消</button></div><div id="jrh-fb-msg"></div></div>';document.body.appendChild(ov);document.getElementById('jrh-fb-cl').addEventListener('click',function(){ov.remove();});ov.addEventListener('click',function(e){if(e.target===ov)ov.remove();});document.getElementById('jrh-fb-ok').addEventListener('click',function(){var msg=document.getElementById('jrh-fb-ta').value.trim();if(!msg){document.getElementById('jrh-fb-msg').textContent='請輸入內容再送出。';return;}gasGet({type:'feedback',email:stored(),tool:document.title,msg:msg});fetch(FEEDBACK_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:stored(),tool:document.title,msg:msg})}).catch(function(){});document.getElementById('jrh-fb-msg').style.color='#1a6e35';document.getElementById('jrh-fb-msg').textContent='✔ 已送出，感謝你的回饋！';document.getElementById('jrh-fb-ok').disabled=true;setTimeout(function(){ov.remove();},1800);});}function showDonate(){injectStyles();if(document.getElementById('jrh-donate-ov'))return;var ov=document.createElement('div');ov.id='jrh-donate-ov';ov.className='jrh-fb-ov';ov.innerHTML='<div class="jrh-fb-box"><h3>☕ 贊助支持</h3><p class="desc">贊助將用於主機／網域等維運費用，以及持續開發新工具的時間投入，讓這些工具可以一直免費維持下去。感謝支持！<br>（贊助與付費點數是分開的兩件事，贊助不會轉換成點數。）</p><p style="font-size:12.5px;color:#555;line-height:1.7;margin:0 0 14px;">透過<b>綠界科技 ECPay</b> 以信用卡付款，會在新分頁開啟綠界的付款頁面。刷卡項目可填「工程計算中心贊助」，金額自訂。</p><div class="jrh-fb-row"><a id="jrh-donate-go" href="'+DONATE_URL+'" target="_blank" rel="noopener" style="flex:1;padding:10px;background:#c9a14a;color:#fff;border:none;border-radius:8px;font-size:13px;font-weight:800;text-align:center;text-decoration:none;">前往綠界贊助 →</a><button id="jrh-donate-cl" style="padding:10px 18px;background:#eee;color:#666;border:none;border-radius:8px;font-size:13px;cursor:pointer;">關閉</button></div></div>';document.body.appendChild(ov);document.getElementById('jrh-donate-cl').addEventListener('click',function(){ov.remove();});document.getElementById('jrh-donate-go').addEventListener('click',function(){setTimeout(function(){ov.remove();},300);});ov.addEventListener('click',function(e){if(e.target===ov)ov.remove();});}function showHire(){injectStyles();if(document.getElementById('jrh-hire-ov'))return;trackCta('hire_open');var ov=document.createElement('div');ov.id='jrh-hire-ov';ov.className='jrh-fb-ov';ov.innerHTML='<div class="jrh-fb-box"><h3>🏗️ 委託專業複核／簽證</h3><p style="font-size:12.5px;color:#8A5C2A;font-style:italic;margin:0 0 10px;">「造不出來的東西，就不算真的懂。」——費曼</p><p class="desc">這105個工具背後的邏輯，都是我們自己真的會用、真的在用的東西。如果您需要正式送審、簽證，或有其他委託需求，歡迎聯繫儒鴻結構土木技師事務所：</p><p style="font-size:13px;line-height:2;color:#333;margin:0 0 14px;">📍 420080 台中市南村路19號<br>📞 <a id="jrh-hire-tel" href="tel:0932611195" style="color:#0b1f3a;font-weight:700;">0932-611-195</a></p><div class="jrh-fb-row"><a id="jrh-hire-about" href="https://juhongstructural.com/about.html" target="_blank" rel="noopener" style="flex:1;padding:10px;background:#0b1f3a;color:#fff;border:none;border-radius:8px;font-size:13px;font-weight:800;cursor:pointer;text-align:center;text-decoration:none;">看事務所完整資訊</a><button id="jrh-hire-cl" style="padding:10px 18px;background:#eee;color:#666;border:none;border-radius:8px;font-size:13px;cursor:pointer;">關閉</button></div><div style="margin:14px 0 4px;padding-top:14px;border-top:1px solid #eee;"><p style="font-size:12px;color:#888;margin:0 0 8px;">或直接留言，我們會盡快回覆您：</p><input id="jrh-hire-name" placeholder="怎麼稱呼您（選填）" style="width:100%;padding:9px 11px;margin-bottom:8px;border:1.5px solid #ccc;border-radius:8px;font-size:13px;font-family:inherit;box-sizing:border-box;"><input id="jrh-hire-contact" placeholder="電話或Email，方便我們回覆您" style="width:100%;padding:9px 11px;margin-bottom:8px;border:1.5px solid #ccc;border-radius:8px;font-size:13px;font-family:inherit;box-sizing:border-box;"><textarea id="jrh-hire-ta" placeholder="請簡述您的委託需求，例如工程地點、項目、期程..." style="width:100%;height:80px;padding:10px 12px;border:1.5px solid #ccc;border-radius:8px;font-size:13px;font-family:inherit;resize:vertical;box-sizing:border-box;"></textarea><div class="jrh-fb-row"><button id="jrh-hire-ok" style="flex:1;padding:10px;background:#c9a14a;color:#fff;border:none;border-radius:8px;font-size:13px;font-weight:800;cursor:pointer;">送出委託需求</button></div><div id="jrh-hire-status" style="font-size:12px;margin-top:6px;"></div><p style="font-size:10.5px;color:#aaa;margin:6px 0 0;">您的聯絡資料僅用於本次委託回覆，不會用於其他用途。</p></div></div>';document.body.appendChild(ov);document.getElementById('jrh-hire-contact').value=stored();document.getElementById('jrh-hire-cl').addEventListener('click',function(){ov.remove();});document.getElementById('jrh-hire-about').addEventListener('click',function(){trackCta('hire_about_link');});document.getElementById('jrh-hire-tel').addEventListener('click',function(){trackCta('hire_phone');});document.getElementById('jrh-hire-ok').addEventListener('click',function(){var contact=document.getElementById('jrh-hire-contact').value.trim();var msg=document.getElementById('jrh-hire-ta').value.trim();var name=document.getElementById('jrh-hire-name').value.trim();var st=document.getElementById('jrh-hire-status');if(!contact){st.style.color='#c0392b';st.textContent='請留下電話或Email，方便我們回覆您。';return;}if(!msg){st.style.color='#c0392b';st.textContent='請簡述您的委託需求再送出。';return;}fetch(HIRE_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:name,contact:contact,message:msg,tool:document.title})}).then(function(r){return r.ok;}).then(function(ok){if(ok){st.style.color='#1a6e35';st.textContent='✔ 已送出，我們會盡快與您聯繫！';document.getElementById('jrh-hire-ok').disabled=true;}else{st.style.color='#c0392b';st.textContent='送出失敗，請稍後再試或直接來電。';}}).catch(function(){st.style.color='#c0392b';st.textContent='送出失敗，請確認網路連線後再試。';});});ov.addEventListener('click',function(e){if(e.target===ov)ov.remove();});}function injectFAB(){if(document.getElementById('jrh-fab'))return;injectStyles();var fab=document.createElement('div');fab.id='jrh-fab';fab.innerHTML='<button class="jrh-fb-fab" id="jrh-fab-hire" style="background:#8A5C2A;color:#fff;">🏗️ 委託專業服務</button><button class="jrh-fb-fab" id="jrh-fab-fb">💬 意見回饋</button><button class="jrh-fb-fab" id="jrh-fab-donate">☕ 贊助支持</button>';document.body.appendChild(fab);document.getElementById('jrh-fab-hire').addEventListener('click',showHire);document.getElementById('jrh-fab-fb').addEventListener('click',showFeedback);document.getElementById('jrh-fab-donate').addEventListener('click',showDonate);}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',injectFAB);}else{injectFAB();}global.JRH=global.JRH||{};global.JRH.checkEmail=function(onPass){if(stored()){onPass();return;}showEmailModal(onPass);};global.JRH.getEmail=function(){return stored();};global.JRH.showFeedback=showFeedback;global.JRH.reset=function(){localStorage.removeItem(EMAIL_KEY);Object.keys(localStorage).filter(function(k){return k.indexOf(SENT_KEY)===0;}).forEach(function(k){localStorage.removeItem(k);});};})(window);

/* ── 雲端帳號（登入狀態 + 個人化 PDF 品牌設定）──
   跟 hub（juhongstructural.com）用的是同一套帳號系統（同一個 cloud-sync-mvp 後端／users 表），
   但 104 個工具頁跟 hub 分屬不同網域，localStorage 不共通，所以工具頁這邊要另外登入一次
   （用同一組 Email/密碼即可）；登入狀態則在所有工具頁間共用，因為它們都在同一個
   yj-chen0830.github.io 網域下。未登入完全不影響既有功能——PDF 封面照舊顯示事務所名稱。 */
(function(global){
  var API='https://cloud-sync-mvp-production.up.railway.app';
  var TOKEN_KEY='jrh_cloud_token';
  var PROFILE_CACHE_KEY='jrh_cloud_profile_cache';

  function token(){return localStorage.getItem(TOKEN_KEY)||'';}
  function isLoggedIn(){return !!token();}

  function api(path,opts){
    opts=opts||{};
    var headers=Object.assign({'Content-Type':'application/json'},opts.headers||{});
    if(token())headers.Authorization='Bearer '+token();
    return fetch(API+path,Object.assign({},opts,{headers:headers})).then(function(res){
      return res.json().catch(function(){return {};}).then(function(body){
        if(!res.ok){
          if(res.status===401)logout();
          throw new Error(body.error||('請求失敗 ('+res.status+')'));
        }
        return body;
      });
    });
  }

  function signup(email,password){
    return api('/api/auth/signup',{method:'POST',body:JSON.stringify({email:email,password:password})})
      .then(function(r){localStorage.setItem(TOKEN_KEY,r.token);return r;});
  }
  function login(email,password){
    return api('/api/auth/login',{method:'POST',body:JSON.stringify({email:email,password:password})})
      .then(function(r){localStorage.setItem(TOKEN_KEY,r.token);return r;});
  }
  // Same backend endpoint index.html's Google button already posts to.
  // Before this, an account created via Google on the hub had no
  // password_hash at all and this login box only ever offered email+
  // password — meaning that account had no way to sign into workflow.html
  // or any of the 104 tool pages (and forgot-password deliberately no-ops
  // for password-less OAuth accounts, so that wasn't a way out either).
  function googleLogin(idToken){
    return api('/api/auth/google',{method:'POST',body:JSON.stringify({idToken:idToken})})
      .then(function(r){localStorage.setItem(TOKEN_KEY,r.token);return r;});
  }
  function logout(){
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(PROFILE_CACHE_KEY);
    // Dispatched here (rather than left to each caller to remember) because
    // api() also calls this same logout() on any 401 — a silently-expired
    // token used to clear storage but leave the FAB still reading "我的帳號"
    // and workflow.html's team card still showing a logged-in state, until
    // the user happened to reload the page. updateAccBtn() itself lives in
    // a later, separate IIFE in this file (not reachable from here directly
    // — confirmed by an actual ReferenceError when this was first tried),
    // so this stays a plain event dispatch; that other module listens for
    // 'jrh:logout' itself to update its own UI.
    window.dispatchEvent(new CustomEvent('jrh:logout'));
  }

  // buildCover() runs synchronously on the 'beforeprint' event, so it can't
  // reliably await a fresh network call — it reads this cache instead, which
  // getProfile()/saveProfile() below keep fresh right after login and after
  // any edit.
  function getProfileCached(){
    if(!isLoggedIn())return null;
    try{return JSON.parse(localStorage.getItem(PROFILE_CACHE_KEY))||null;}catch(e){return null;}
  }
  function getProfile(){
    if(!isLoggedIn())return Promise.resolve(null);
    return api('/api/profile').then(function(p){
      localStorage.setItem(PROFILE_CACHE_KEY,JSON.stringify(p));
      return p;
    });
  }
  function saveProfile(data){
    return api('/api/profile',{method:'PUT',body:JSON.stringify(data)}).then(function(p){
      localStorage.setItem(PROFILE_CACHE_KEY,JSON.stringify(p));
      return p;
    });
  }
  // Always resolves (never rejects on "email not found") — same
  // enumeration-safety contract as the backend endpoint it calls.
  function forgotPassword(email){
    return api('/api/auth/forgot-password',{method:'POST',body:JSON.stringify({email:email})});
  }
  // Used by showProfileBox() to show the current balance before the user
  // decides to unlock branding — not cached, this one's cheap enough (only
  // called when the settings panel opens) to just always hit the network.
  function getCredits(){
    if(!isLoggedIn())return Promise.resolve(null);
    return api('/api/credits');
  }

  global.JRH=global.JRH||{};
  global.JRH.isLoggedIn=isLoggedIn;
  global.JRH.cloudSignup=signup;
  global.JRH.cloudLogin=login;
  global.JRH.cloudGoogleLogin=googleLogin;
  global.JRH.cloudLogout=logout;
  global.JRH.forgotPassword=forgotPassword;
  global.JRH.getProfile=getProfile;
  global.JRH.getProfileCached=getProfileCached;
  global.JRH.saveProfile=saveProfile;
  global.JRH.getCredits=getCredits;
  global.JRH.cloudApi=api;
})(window);

/* ── 帳號 UI：登入/註冊燈箱 + 個人化設定面板 ──
   FAB 多一顆「帳號」按鈕；未登入顯示登入/註冊燈箱，登入後顯示公司名稱/Logo/預設計算者
   /審核者設定面板。存檔後同步更新 profile cache，並嘗試把預設計算者/審核者帶入目前頁面
   的 pj-calc / pj-review 欄位（只在使用者自己還沒填過時才帶入，不覆蓋既有輸入）。 */
(function(){
  var GOOGLE_CLIENT_ID='404538232688-uo6nro1a53aqougja3dprjvj4msodigm.apps.googleusercontent.com';
  // Same OAuth client as engineering-hub's index.html. Unlike index.html,
  // none of the 104 tool pages (or workflow.html) load Google's GSI script
  // in their own <head> — it has to be injected here on demand, once, the
  // first time this login box actually needs it.
  var gsiLoading=null;
  function ensureGsiLoaded(){
    if(typeof google!=='undefined'&&google.accounts)return Promise.resolve();
    if(gsiLoading)return gsiLoading;
    gsiLoading=new Promise(function(resolve,reject){
      var existing=document.querySelector('script[src*="accounts.google.com/gsi/client"]');
      if(existing){existing.addEventListener('load',function(){resolve();});return;}
      var s=document.createElement('script');
      s.src='https://accounts.google.com/gsi/client?hl=zh-TW';
      s.async=true;
      s.defer=true;
      s.onload=function(){resolve();};
      s.onerror=function(){reject(new Error('Google 登入元件載入失敗'));};
      document.head.appendChild(s);
    });
    return gsiLoading;
  }

  function injectStyles(){
    if(document.getElementById('jrh-acc-css'))return;
    var s=document.createElement('style');
    s.id='jrh-acc-css';
    s.textContent=
      '#jrh-acc-ov{position:fixed;inset:0;background:rgba(11,31,58,.72);z-index:9998;display:flex;align-items:center;justify-content:center;font-family:"Noto Sans TC","Segoe UI",sans-serif;animation:jrhFd .22s ease;}'+
      '#jrh-acc-box{background:#fff;border-radius:16px;padding:28px 26px;max-width:400px;width:92%;max-height:86vh;overflow:auto;box-shadow:0 10px 40px rgba(0,0,0,.25);}'+
      '#jrh-acc-box h3{font-size:17px;font-weight:900;color:#0b1f3a;margin-bottom:5px;}'+
      '#jrh-acc-box .desc{font-size:12px;color:#888;margin-bottom:14px;line-height:1.6;}'+
      '#jrh-acc-box label{display:block;font-size:12px;color:#555;margin:10px 0 4px;}'+
      '#jrh-acc-box input[type=email],#jrh-acc-box input[type=password],#jrh-acc-box input[type=text]{width:100%;padding:10px 12px;border:1.5px solid #ccc;border-radius:8px;font-size:14px;font-family:inherit;box-sizing:border-box;}'+
      '#jrh-acc-box input:focus{outline:none;border-color:#c9a14a;}'+
      '#jrh-acc-tabs{display:flex;gap:6px;margin-bottom:6px;}'+
      '.jrh-acc-tab{flex:1;padding:8px;text-align:center;font-size:12.5px;font-weight:700;border:1.5px solid #ccc;border-radius:7px;background:#fff;color:#666;cursor:pointer;}'+
      '.jrh-acc-tab.sel{border-color:#0b1f3a;background:#0b1f3a;color:#fff;}'+
      '#jrh-acc-msg{font-size:11.5px;color:#c00;min-height:14px;margin:8px 0;}'+
      '#jrh-acc-ok{width:100%;padding:11px;background:#0b1f3a;color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:800;cursor:pointer;margin-top:6px;}'+
      '#jrh-acc-ok:hover{background:#13284a;}'+
      '#jrh-acc-logo-preview{max-height:44px;max-width:180px;display:block;margin:8px 0;border:1px solid #eee;border-radius:6px;padding:4px;}'+
      '#jrh-acc-logout{display:block;text-align:center;color:#bbb;font-size:11.5px;margin-top:12px;cursor:pointer;}'+
      '#jrh-acc-logout:hover{color:#888;text-decoration:underline;}'+
      '#jrh-acc-cl{position:absolute;top:10px;right:12px;background:none;border:none;font-size:18px;color:#999;cursor:pointer;}';
    document.head.appendChild(s);
  }

  function fileToCompressedDataUrl(file){
    return new Promise(function(resolve,reject){
      if(!file)return resolve(null);
      var img=new Image();
      var reader=new FileReader();
      reader.onload=function(e){img.src=e.target.result;};
      reader.onerror=reject;
      img.onload=function(){
        // Only capping width used to mean a tall, narrow image (e.g. a
        // 100×20000px screenshot scroll-capture) barely got downscaled at
        // all — width 100 is already under maxW=240, so scale stayed ~1 and
        // produced a canvas (and resulting dataURL) as tall as the original.
        var maxW=240,maxH=240;
        var scale=Math.min(1,maxW/img.width,maxH/img.height);
        var canvas=document.createElement('canvas');
        canvas.width=Math.round(img.width*scale);
        canvas.height=Math.round(img.height*scale);
        canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
        resolve(canvas.toDataURL('image/png'));
      };
      img.onerror=reject;
      reader.readAsDataURL(file);
    });
  }

  function showLoginBox(){
    injectStyles();
    var ov=document.createElement('div');
    ov.id='jrh-acc-ov';
    ov.innerHTML=
      '<div id="jrh-acc-box" style="position:relative;">'+
        '<button id="jrh-acc-cl" aria-label="關閉">✕</button>'+
        '<h3>👤 帳號登入</h3>'+
        '<p class="desc">跟工程計算中心首頁是同一組帳號。登入後可以在所有工具的 PDF 封面自動帶入你自己的公司名稱與 Logo，不用每次重填。</p>'+
        '<div id="jrh-acc-google-btn" style="min-height:40px;"></div>'+
        '<div style="text-align:center;font-size:11.5px;color:#999;margin:12px 0;">或使用 email</div>'+
        '<div id="jrh-acc-tabs"><button type="button" class="jrh-acc-tab sel" data-t="login">登入</button><button type="button" class="jrh-acc-tab" data-t="signup">註冊新帳號</button></div>'+
        '<label>Email</label><input id="jrh-acc-email" type="email" autocomplete="email">'+
        '<label>密碼</label><input id="jrh-acc-pass" type="password" autocomplete="current-password">'+
        '<div id="jrh-acc-forgot-row" style="text-align:right;margin-top:-8px;"><span id="jrh-acc-forgot" style="font-size:12px;color:#9A7B2A;cursor:pointer;">忘記密碼？</span></div>'+
        '<div id="jrh-acc-msg"></div>'+
        '<button id="jrh-acc-ok">登入</button>'+
      '</div>';
    document.body.appendChild(ov);
    var mode='login';
    var msg=document.getElementById('jrh-acc-msg');

    // Shared by both the email/password submit button and the Google
    // credential callback below — previously only existed inline in the
    // email/password handler, with no way for a Google sign-in to reach it.
    function onAuthSuccess(){
      return window.JRH.getProfile().then(function(){
        ov.remove();
        applyProfileDefaults();
        updateAccBtn();
        // Pages like workflow.html render their own login-state-dependent
        // UI (team card, sync buttons) on load, using window.JRH.isLoggedIn()
        // at that moment — nothing tells them login state just changed
        // without this, so that UI silently stays stuck on "not logged in"
        // until the next full page reload even though the FAB button itself
        // already updated correctly via updateAccBtn() above.
        window.dispatchEvent(new CustomEvent('jrh:login'));
      });
    }

    if(GOOGLE_CLIENT_ID){
      ensureGsiLoaded().then(function(){
        var container=document.getElementById('jrh-acc-google-btn');
        if(!container)return; // modal already closed before this resolved
        google.accounts.id.initialize({
          client_id:GOOGLE_CLIENT_ID,
          callback:function(response){
            window.JRH.cloudGoogleLogin(response.credential).then(onAuthSuccess).catch(function(e){
              msg.textContent=e.message||'Google 登入失敗，請稍後再試。';
            });
          }
        });
        google.accounts.id.renderButton(container,{type:'standard',theme:'outline',size:'large',width:300,text:'continue_with',logo_alignment:'center'});
      }).catch(function(){
        // GSI failed to load (network/ad-block) — email/password below still
        // works, so just leave the button container empty rather than
        // blocking the whole modal on it.
      });
    }

    document.querySelectorAll('.jrh-acc-tab').forEach(function(b){
      b.addEventListener('click',function(){
        document.querySelectorAll('.jrh-acc-tab').forEach(function(x){x.classList.remove('sel');});
        b.classList.add('sel');
        mode=b.dataset.t;
        document.getElementById('jrh-acc-ok').textContent=mode==='login'?'登入':'註冊';
        document.getElementById('jrh-acc-forgot-row').style.display=mode==='login'?'':'none';
        msg.textContent='';
      });
    });
    ov.addEventListener('click',function(e){if(e.target===ov)ov.remove();});
    document.getElementById('jrh-acc-cl').addEventListener('click',function(){ov.remove();});
    document.getElementById('jrh-acc-forgot').addEventListener('click',function(){
      var email=document.getElementById('jrh-acc-email').value.trim();
      if(!email){msg.style.color='#c00';msg.textContent='請先輸入 Email，再點忘記密碼。';return;}
      window.JRH.forgotPassword(email).then(function(){
        msg.style.color='#1a6e35';
        msg.textContent='如果這個 Email 有註冊過，重設密碼連結已經寄出，請查收信箱。';
      }).catch(function(){
        msg.style.color='#c00';
        msg.textContent='無法連線到伺服器，請稍後再試。';
      });
    });
    document.getElementById('jrh-acc-ok').addEventListener('click',function(){
      var email=document.getElementById('jrh-acc-email').value.trim();
      var pass=document.getElementById('jrh-acc-pass').value;
      if(!email||!pass){msg.textContent='請輸入 Email 與密碼。';return;}
      var action=mode==='login'?window.JRH.cloudLogin:window.JRH.cloudSignup;
      action(email,pass).then(onAuthSuccess).catch(function(e){msg.textContent=e.message||'登入失敗，請確認帳號密碼。';});
    });
  }

  var BRANDING_COST=299;
  var DEFAULT_SIG_ROLES=[{zh:'計算者',en:'Prepared by'},{zh:'審核者',en:'Checked by'},{zh:'核准者',en:'Approved by'}];
  function h(s){return String(s==null?'':s).replace(/"/g,'&quot;').replace(/</g,'&lt;');}

  function showProfileBox(){
    injectStyles();
    var cached=window.JRH.getProfileCached()||{};
    var unlocked=!!cached.unlocked;
    var sigRoles=(cached.signatureRoles&&cached.signatureRoles.length)?cached.signatureRoles:DEFAULT_SIG_ROLES;
    var ov=document.createElement('div');
    ov.id='jrh-acc-ov';
    ov.innerHTML=
      '<div id="jrh-acc-box" style="position:relative;">'+
        '<button id="jrh-acc-cl" aria-label="關閉">✕</button>'+
        '<h3>🏢 個人化 PDF 設定</h3>'+
        '<div id="jrh-acc-scope-note"></div>'+
        '<label>計算書日期格式</label>'+
        '<select id="jrh-acc-datefmt" style="width:100%;padding:10px 12px;border:1.5px solid #ccc;border-radius:8px;font-size:14px;font-family:inherit;">'+
          '<option value="ad"'+(cached.dateFormat==='roc'?'':' selected')+'>西元（2026-07-24）</option>'+
          '<option value="roc"'+(cached.dateFormat==='roc'?' selected':'')+'>民國（115-07-24）</option>'+
        '</select>'+
        '<p class="desc" style="margin-top:6px;">日期格式免費，登入即可設定，跟下方品牌設定是否解鎖無關。</p>'+
        '<hr style="border:none;border-top:1px solid #eee;margin:16px 0;">'+
        '<p class="desc">'+(unlocked
          ?'所有工具的 PDF 封面都會自動顯示你的公司名稱、Logo、執業證號與簽章（取代預設的事務所資訊），計算者/審核者也會自動帶入（可在各工具頁再個別調整）。'
          :'解鎖後，所有工具的 PDF 封面會自動顯示你的公司名稱、Logo、執業證號與簽章（取代預設的「儒鴻結構」）。解鎖為一次性費用 '+BRANDING_COST+' 點，之後編輯不再收費。')+'</p>'+
        (unlocked?'':'<p class="desc" id="jrh-acc-balance" style="margin-top:-8px;">目前點數餘額：查詢中…</p>')+
        '<label>公司/事務所名稱</label><input id="jrh-acc-company" type="text" maxlength="200" value="'+h(cached.companyName)+'">'+
        '<label>事務所登記字號（統編等）</label><input id="jrh-acc-firmreg" type="text" maxlength="50" value="'+h(cached.firmRegNumber)+'">'+
        '<label>Logo（建議寬版、簡潔圖形，會自動縮圖）</label>'+
        (cached.logoDataUrl?'<img id="jrh-acc-logo-preview" src="'+h(cached.logoDataUrl)+'">':'')+
        '<input id="jrh-acc-logo-file" type="file" accept="image/*">'+
        '<label>預設計算者</label><input id="jrh-acc-calc" type="text" maxlength="200" value="'+h(cached.defaultCalculator)+'">'+
        '<label>預設審核者</label><input id="jrh-acc-review" type="text" maxlength="200" value="'+h(cached.defaultReviewer)+'">'+
        '<label>技師執業證號</label><input id="jrh-acc-license" type="text" maxlength="50" value="'+h(cached.licenseNumber)+'">'+
        '<label>簽章圖片（會顯示在 PDF 簽署欄）</label>'+
        (cached.signatureDataUrl?'<img id="jrh-acc-sig-preview" src="'+h(cached.signatureDataUrl)+'">':'')+
        '<input id="jrh-acc-sig-file" type="file" accept="image/*">'+
        '<label>簽署欄位標題（預設「計算者/審核者/核准者」，可改成貴事務所的稱呼）</label>'+
        '<div id="jrh-acc-sigroles" style="display:flex;flex-direction:column;gap:6px;">'+
          sigRoles.map(function(r,i){
            return '<div style="display:flex;gap:6px;">'+
              '<input class="jrh-sigrole-zh" data-i="'+i+'" type="text" maxlength="20" placeholder="中文標題" value="'+h(r.zh)+'" style="flex:1;padding:8px 10px;border:1.5px solid #ccc;border-radius:7px;font-size:13px;">'+
              '<input class="jrh-sigrole-en" data-i="'+i+'" type="text" maxlength="30" placeholder="英文標題" value="'+h(r.en)+'" style="flex:1;padding:8px 10px;border:1.5px solid #ccc;border-radius:7px;font-size:13px;">'+
            '</div>';
          }).join('')+
        '</div>'+
        '<label>自訂免責聲明附加文字（選填，會加在標準免責聲明之後，不會取代標準免責聲明）</label>'+
        '<textarea id="jrh-acc-disclaimer" maxlength="1000" style="width:100%;min-height:60px;padding:10px 12px;border:1.5px solid #ccc;border-radius:8px;font-size:13px;font-family:inherit;box-sizing:border-box;">'+h(cached.customDisclaimer)+'</textarea>'+
        '<div id="jrh-acc-msg"></div>'+
        '<button id="jrh-acc-ok">'+(unlocked?'儲存設定':'解鎖並儲存（扣 '+BRANDING_COST+' 點）')+'</button>'+
        '<div style="display:flex;justify-content:space-between;margin-top:12px;">'+
          '<span id="jrh-acc-clear-local" style="font-size:11.5px;color:#bbb;cursor:pointer;">清除本機專案串接資料</span>'+
          '<span id="jrh-acc-logout" style="margin-top:0;">登出</span>'+
        '</div>'+
      '</div>';
    document.body.appendChild(ov);
    if(!unlocked){
      window.JRH.getCredits().then(function(c){
        var el=document.getElementById('jrh-acc-balance');
        // Guard against an unexpected response shape (e.g. balance missing
        // or non-numeric) rendering literally "undefined 點" instead of
        // failing visibly or falling back to something sane.
        var balance=c&&typeof c.balance==='number'?c.balance:null;
        if(el&&balance!==null)el.textContent='目前點數餘額：'+balance+' 點'+(balance<BRANDING_COST?'（不足，可至工程計算中心首頁儲值）':'');
        else if(el)el.textContent='目前點數餘額：查詢失敗';
      }).catch(function(){});
    }
    // This box now edits whatever /api/profile resolves to server-side —
    // for a team member that's the team's shared settings, not a private
    // copy — so surface that plainly rather than let someone discover it
    // the hard way (edit something, and a teammate's PDF changes too).
    window.JRH.cloudApi('/api/teams/me').then(function(r){
      var el=document.getElementById('jrh-acc-scope-note');
      if(!el||!r||!r.team)return;
      el.innerHTML='<p class="desc" style="background:#fdf7ec;border:1px solid #e3c77e;border-radius:6px;padding:8px 10px;margin:-4px 0 10px;">👥 你目前在團隊「'+String(r.team.name).replace(/</g,'&lt;')+'」，這裡編輯的是<b>整個團隊共用</b>的設定，儲存後所有團隊成員的 PDF 都會跟著改變。</p>';
    }).catch(function(){});
    var msg=document.getElementById('jrh-acc-msg');
    var pendingLogoFile=null,pendingSigFile=null;
    // Previously the preview <img> only ever reflected whatever was already
    // saved when the modal opened — picking a new file updated
    // pendingLogoFile/pendingSigFile for the eventual save, but the user
    // had no visual confirmation of what they'd actually selected until
    // after saving and reopening the panel. If there was no prior saved
    // image, the <img> element doesn't even exist yet (see showProfileBox's
    // conditional markup above), so this creates one on demand.
    function updatePreview(inputId,previewId,dataUrl){
      var preview=document.getElementById(previewId);
      if(!preview){
        preview=document.createElement('img');
        preview.id=previewId;
        preview.style.cssText='max-height:44px;max-width:180px;display:block;margin:8px 0;border:1px solid #eee;border-radius:6px;padding:4px;';
        var input=document.getElementById(inputId);
        input.parentElement.insertBefore(preview,input);
      }
      preview.src=dataUrl;
    }
    document.getElementById('jrh-acc-logo-file').addEventListener('change',function(e){
      pendingLogoFile=e.target.files&&e.target.files[0]||null;
      if(pendingLogoFile)fileToCompressedDataUrl(pendingLogoFile).then(function(url){updatePreview('jrh-acc-logo-file','jrh-acc-logo-preview',url);}).catch(function(){});
      updateSaveLabel();
    });
    document.getElementById('jrh-acc-sig-file').addEventListener('change',function(e){
      pendingSigFile=e.target.files&&e.target.files[0]||null;
      if(pendingSigFile)fileToCompressedDataUrl(pendingSigFile).then(function(url){updatePreview('jrh-acc-sig-file','jrh-acc-sig-preview',url);}).catch(function(){});
      updateSaveLabel();
    });
    // Before this, an unlocked=false user saw "解鎖並儲存（扣5點）" on the
    // button no matter what — including someone who only ever wanted to
    // flip the free date-format dropdown and touched nothing else. Mirrors
    // profile.js's own wantsBranding check (the actual server-side gate)
    // so the button never promises/threatens a charge that won't happen.
    if(!unlocked){
      var okBtn=document.getElementById('jrh-acc-ok');
      var updateSaveLabel=function(){
        var wantsBranding=
          document.getElementById('jrh-acc-company').value.trim()||
          document.getElementById('jrh-acc-calc').value.trim()||
          document.getElementById('jrh-acc-review').value.trim()||
          document.getElementById('jrh-acc-license').value.trim()||
          document.getElementById('jrh-acc-firmreg').value.trim()||
          document.getElementById('jrh-acc-disclaimer').value.trim()||
          pendingLogoFile||pendingSigFile||
          Array.prototype.some.call(document.querySelectorAll('.jrh-sigrole-zh,.jrh-sigrole-en'),function(el,i){
            var idx=parseInt(el.getAttribute('data-i'),10);
            var dflt=DEFAULT_SIG_ROLES[idx]||{zh:'',en:''};
            var isEn=el.className.indexOf('jrh-sigrole-en')!==-1;
            return el.value.trim()!==(isEn?dflt.en:dflt.zh);
          });
        okBtn.textContent=wantsBranding?'解鎖並儲存（扣 '+BRANDING_COST+' 點）':'儲存設定';
      };
      ['jrh-acc-company','jrh-acc-calc','jrh-acc-review','jrh-acc-license','jrh-acc-firmreg','jrh-acc-disclaimer'].forEach(function(id){
        document.getElementById(id).addEventListener('input',updateSaveLabel);
      });
      document.querySelectorAll('.jrh-sigrole-zh,.jrh-sigrole-en').forEach(function(el){
        el.addEventListener('input',updateSaveLabel);
      });
      // Run once immediately — the common case this fix targets (a
      // not-yet-unlocked user who only ever touches the free date-format
      // dropdown and clicks save without typing anything else) never fires
      // any of the listeners above, so without this the button would sit on
      // its initial "解鎖並儲存（扣5點）" markup for the entire interaction.
      updateSaveLabel();
    } else {
      var updateSaveLabel=function(){};
    }
    ov.addEventListener('click',function(e){if(e.target===ov)ov.remove();});
    document.getElementById('jrh-acc-cl').addEventListener('click',function(){ov.remove();});
    document.getElementById('jrh-acc-logout').addEventListener('click',function(){
      window.JRH.cloudLogout();
      ov.remove();
    });
    // Two-tap confirm instead of a native confirm() dialog, consistent with
    // the rest of this UI. Scoped to only the cross-tool project-chain keys
    // (jrh_outputs/jrh_projects/jrh_wf/jrh_records/jrh_revisions) —
    // deliberately leaves the current page's own typed-in field values,
    // login state, and email-gate consent untouched, since clearing those
    // would be a surprising side effect of a button labeled "clear
    // project-chain data".
    var clearArmed=false;
    var clearArmedTimer=null;
    var CLEAR_LABEL='清除本機專案串接資料';
    document.getElementById('jrh-acc-clear-local').addEventListener('click',function(e){
      if(!clearArmed){
        clearArmed=true;
        e.target.textContent='確定清除？（此瀏覽器上不可復原）';
        e.target.style.color='#c00';
        // Auto-revert if the user doesn't confirm within a few seconds —
        // without this, "armed" state persisted indefinitely for as long as
        // the modal stayed open, so a later, unrelated click on this same
        // button (having forgotten it was already armed) would trigger the
        // destructive clear with no fresh confirmation step at all.
        clearArmedTimer=setTimeout(function(){
          clearArmed=false;
          e.target.textContent=CLEAR_LABEL;
          e.target.style.color='#bbb';
        },4000);
        return;
      }
      clearTimeout(clearArmedTimer);
      localStorage.removeItem('jrh_outputs');
      localStorage.removeItem('jrh_projects');
      localStorage.removeItem('jrh_wf');
      localStorage.removeItem('jrh_records');
      localStorage.removeItem('jrh_revisions');
      e.target.textContent='✔ 已清除';
      e.target.style.color='#1a6e35';
    });
    document.getElementById('jrh-acc-ok').addEventListener('click',function(){
      msg.style.color='#c00';
      msg.textContent='儲存中…';
      Promise.all([fileToCompressedDataUrl(pendingLogoFile),fileToCompressedDataUrl(pendingSigFile)]).then(function(files){
        var logoDataUrl=files[0],sigDataUrl=files[1];
        var roles=[];
        document.querySelectorAll('.jrh-sigrole-zh').forEach(function(el,i){
          var enEl=document.querySelectorAll('.jrh-sigrole-en')[i];
          var zh=el.value.trim();
          var en=enEl?enEl.value.trim():'';
          var dflt=DEFAULT_SIG_ROLES[i]||{zh:'',en:''};
          // Fill a cleared field with that slot's own default rather than
          // skipping it — skipping shifted later custom entries into the
          // wrong slot (e.g. clearing the middle field made the third
          // field's custom label get stored as the second field's value),
          // and separately caused this array's length to fall below 3,
          // which made buildCover() below discard the customization
          // entirely and fall back to all-default labels even though the
          // user had already paid to unlock it.
          roles.push({zh:zh||dflt.zh,en:en||dflt.en});
        });
        // The three inputs are always pre-filled with the default labels
        // for discoverability, so `roles` is never actually empty — without
        // this check, every save (including someone who only touched the
        // free date-format dropdown) would send a non-empty signatureRoles
        // array and silently trip the paid-branding gate on the backend.
        // Only treat it as an intentional customization when it differs
        // from the defaults.
        var rolesMatchDefault=roles.length===DEFAULT_SIG_ROLES.length&&roles.every(function(r,i){
          return r.zh===DEFAULT_SIG_ROLES[i].zh&&r.en===DEFAULT_SIG_ROLES[i].en;
        });
        if(rolesMatchDefault)roles=[];
        var payload={
          companyName:document.getElementById('jrh-acc-company').value.trim(),
          defaultCalculator:document.getElementById('jrh-acc-calc').value.trim(),
          defaultReviewer:document.getElementById('jrh-acc-review').value.trim(),
          licenseNumber:document.getElementById('jrh-acc-license').value.trim(),
          firmRegNumber:document.getElementById('jrh-acc-firmreg').value.trim(),
          customDisclaimer:document.getElementById('jrh-acc-disclaimer').value.trim(),
          dateFormat:document.getElementById('jrh-acc-datefmt').value,
          signatureRoles:roles.length?roles:null,
        };
        if(logoDataUrl)payload.logoDataUrl=logoDataUrl;
        else if(cached.logoDataUrl)payload.logoDataUrl=cached.logoDataUrl;
        if(sigDataUrl)payload.signatureDataUrl=sigDataUrl;
        else if(cached.signatureDataUrl)payload.signatureDataUrl=cached.signatureDataUrl;
        return window.JRH.saveProfile(payload);
      }).then(function(){
        msg.style.color='#1a6e35';
        msg.textContent='✔ 已儲存';
        applyProfileDefaults();
        setTimeout(function(){ov.remove();},900);
      }).catch(function(e){msg.textContent=e.message||'儲存失敗，請稍後再試。';});
    });
  }

  // Only fills pj-calc/pj-review when the field is genuinely empty (both on
  // this page and in the shared jrh_proj_ localStorage) — never overwrites
  // something the user already typed, on this page or a previous one.
  function applyProfileDefaults(){
    var p=window.JRH.getProfileCached();
    if(!p)return;
    [['pj-calc',p.defaultCalculator],['pj-review',p.defaultReviewer]].forEach(function(pair){
      var id=pair[0],val=pair[1];
      if(!val)return;
      var el=document.getElementById(id);
      var existing=(el&&el.value)||localStorage.getItem('jrh_proj_'+id)||'';
      if(existing.trim())return;
      if(el)el.value=val;
      localStorage.setItem('jrh_proj_'+id,val);
    });
  }

  function updateAccBtn(){
    var btn=document.getElementById('jrh-fab-acc');
    if(!btn)return;
    btn.textContent=window.JRH.isLoggedIn()?'👤 我的帳號':'👤 帳號登入';
  }
  // logout() (a different IIFE, earlier in this file) dispatches this on
  // both explicit logout and any 401-triggered auto-logout from api() — it
  // can't call updateAccBtn() directly (not in its lexical scope), so this
  // module reacts to the event instead of being called into.
  window.addEventListener('jrh:logout',updateAccBtn);

  function addAccFabLink(){
    var fab=document.getElementById('jrh-fab');
    if(!fab||document.getElementById('jrh-fab-acc'))return;
    var b=document.createElement('button');
    b.className='jrh-fb-fab';
    b.id='jrh-fab-acc';
    b.style.cssText='background:#fff;color:#0b1f3a;border:1.5px solid #0b1f3a;';
    b.addEventListener('click',function(){
      window.JRH.isLoggedIn()?showProfileBox():showLoginBox();
    });
    fab.insertBefore(b,fab.firstChild);
    updateAccBtn();
  }

  function init(){
    addAccFabLink();
    if(window.JRH&&window.JRH.isLoggedIn()){
      window.JRH.getProfile().then(applyProfileDefaults).catch(function(){});
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else setTimeout(init,300);

  window.JRH=window.JRH||{};
  window.JRH.showLoginBox=showLoginBox;
})();

/* ── 列印前強制展開所有計算過程 ── */
window.addEventListener('beforeprint', function(){
  document.querySelectorAll('details.proc').forEach(function(d){
    d.open = true;
    d.style.display = '';
  });
});

/* ── 數字欄位貼上防呆 ──
   type="number" 的欄位貼上「1,200」這種帶千分位逗號的數字時，多數瀏覽器
   會直接判定整個值不合法、el.value 變成空字串，後面的計算式再讀到的就是
   NaN/0 且通常沒有另外擋——使用者不會知道貼上的數字其實沒被吃進去。攔截
   paste 事件先把逗號/空白拿掉再塞回去，貼上就能直接變成合法數字。 */
document.addEventListener('paste', function(e){
  var el = e.target;
  if(!el || el.tagName !== 'INPUT' || el.type !== 'number') return;
  var cd = e.clipboardData || window.clipboardData;
  if(!cd) return;
  var text = cd.getData('text');
  var cleaned = text.replace(/[,\s]/g, '');
  if(cleaned === text || cleaned === '' || isNaN(parseFloat(cleaned))) return;
  e.preventDefault();
  el.value = cleaned;
  el.dispatchEvent(new Event('input', {bubbles: true}));
  el.dispatchEvent(new Event('change', {bubbles: true}));
});

/* ── 行動裝置觸控目標放大 ──
   工地手套/現場操作時，template 原本的 input/button 尺寸偏小不好點準；
   只在手機寬度下放大最小觸控高度，桌機排版不受影響。 */
(function(){
  var css = document.createElement('style');
  css.textContent = '@media (max-width:768px){input[type=number],input[type=text],input[type=email],input[type=date],select,button{min-height:44px;}}';
  document.head.appendChild(css);
})();

/* ── localStorage 自動儲存/還原 ──
   工具欄位：jrh_{tool}_{id}（tool 取自 <body data-tool>）
   專案欄位（id 以 pj- 開頭）：jrh_proj_{id}，全工具共享 */
(function(){
  function init(){
    var tool=(document.body&&document.body.dataset&&document.body.dataset.tool)||'x';
    var pfx='jrh_'+tool+'_';
    function keyFor(el){return el.id.indexOf('pj-')===0 ? 'jrh_proj_'+el.id : pfx+el.id;}
    document.querySelectorAll('input[id],select[id],textarea[id]').forEach(function(el){
      var v=localStorage.getItem(keyFor(el));
      if(v===null && el.id.indexOf('pj-')===0){
        v=localStorage.getItem(pfx+el.id); /* 舊資料遷移 */
        // Actually complete the migration by writing it to the new shared
        // key — previously this only ever read the old per-tool key as a
        // fallback and never wrote it forward, so every tool page kept
        // re-reading from the old location on every load instead of the
        // migration ever finishing.
        if(v!==null){try{localStorage.setItem(keyFor(el),v);}catch(e){}}
      }
      if(v!==null) el.value=v;
      // Safari private mode caps localStorage at ~0 usable bytes and throws
      // QuotaExceededError on every setItem; a full quota (any browser) does
      // the same. Without this, every single keystroke would throw here.
      function save(){
        try{localStorage.setItem(keyFor(el),el.value);}
        catch(e){
          if(!window.__jrhQuotaWarned){
            window.__jrhQuotaWarned=true;
            console.error('jrh-core autosave: localStorage.setItem failed',e);
            alert('目前瀏覽器無法自動儲存輸入內容（可能是無痕模式或儲存空間已滿），請留意畫面重整或關閉分頁後資料可能遺失。');
          }
        }
      }
      el.addEventListener('input',save);
      el.addEventListener('change',save);
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
  else init();
})();

/* ── PDF 檔名自動化 ──
   jrhPrint('施工架計算書') → 另存 PDF 檔名為「工程名稱_施工架計算書_2026-07-07.pdf」 */
window.jrhPrint=function(docName){
  window.__jrhDocName=docName;
  var el=document.getElementById('pj-name');
  var pj=(el&&el.value.trim())||(localStorage.getItem('jrh_proj_pj-name')||'').trim()||'未命名工程';
  var d=new Date();
  var ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  var old=document.title;
  document.title=pj+'_'+(docName||old.split('|')[0].trim())+'_'+ds;
  window.addEventListener('afterprint',function(){document.title=old;},{once:true});
  window.print();
};

/* 工具內容（jrhProjectState）的存取鍵與還原，供多專案切換與 ?proj= 共用。
   放在全域，名稱加 jrh 前綴與底線避免跟工具頁撞名。 */
function jrhToolStateKey_(){
  var tool=(document.body&&document.body.dataset&&document.body.dataset.tool)||'x';
  return '__tool_'+tool;
}
function jrhApplyToolState_(o){
  var h=window.jrhProjectState;
  if(!o||!h||typeof h.set!=='function')return;
  var st=o[jrhToolStateKey_()];
  if(st===undefined)return;
  try{h.set(st);}catch(e){console.error('jrh-core: jrhProjectState.set() failed',e);}
}

/* ── 多專案切換 ──
   有 .proj-section 的工具自動注入專案下拉選單。
   儲存於 jrh_projects（JSON），專案名稱取自「工程名稱」欄位。
   工具自己的內容（例如網狀圖畫的作業、拖過的節點）不在 pj-* 欄位裡，
   原本按「儲存專案」只會存到工程名稱，畫好的東西全部沒存。工具頁若有
   這類內容，在頁面上定義：
     window.jrhProjectState = { get:function(){ return {...可 JSON 化的資料}; },
                                set:function(data){ ...還原... } };
   儲存時存進 jrh_projects[專案]['__tool_'+data-tool]，切換專案或 ?proj=
   開啟時呼叫 set() 還原。沒有定義的工具行為完全不變。 */
(function(){
  var LIST='jrh_projects';
  function getAll(){try{return JSON.parse(localStorage.getItem(LIST))||{};}catch(e){return{};}}
  function setAll(o){localStorage.setItem(LIST,JSON.stringify(o));}
  function fields(){return document.querySelectorAll('input[id^="pj-"],select[id^="pj-"],textarea[id^="pj-"]');}
  function hook(){var h=window.jrhProjectState;return(h&&typeof h.get==='function'&&typeof h.set==='function')?h:null;}
  function snapshot(){
    var o={};fields().forEach(function(el){o[el.id]=el.value;});
    var h=hook();
    if(h){try{var st=h.get();if(st!==undefined)o[jrhToolStateKey_()]=st;}catch(e){console.error('jrh-core: jrhProjectState.get() failed',e);}}
    return o;
  }
  function apply(o){
    fields().forEach(function(el){
      if(o[el.id]!==undefined){el.value=o[el.id];try{localStorage.setItem('jrh_proj_'+el.id,el.value);}catch(e){}}
    });
    jrhApplyToolState_(o);
  }
  function init(){
    if(document.getElementById('jrh-proj-sel'))return;
    if(!fields().length)return;
    var sec=document.querySelector('.proj-section');
    var bar=document.createElement('div');
    bar.className='no-print';
    bar.style.cssText='display:flex;gap:8px;align-items:center;margin-bottom:14px;flex-wrap:wrap;';
    bar.innerHTML=
      '<select id="jrh-proj-sel" style="flex:1;min-width:150px;width:auto;padding:8px 10px;border:1.5px solid #d8d2c2;border-radius:7px;font-size:13px;background:#fafaf8;margin:0;"></select>'+
      '<button type="button" id="jrh-proj-save" style="margin:0;width:auto;padding:8px 14px;font-size:12.5px;font-weight:700;border:none;border-radius:7px;background:#0b1f3a;color:#fff;cursor:pointer;">💾 儲存專案</button>'+
      '<button type="button" id="jrh-proj-del" style="margin:0;width:auto;padding:8px 12px;font-size:12.5px;border:1px solid #c0392b;border-radius:7px;background:#fff;color:#c0392b;cursor:pointer;">刪除</button>'+
      '<button type="button" id="jrh-proj-up" style="margin:0;width:auto;padding:8px 12px;font-size:12.5px;border:1.5px solid #0b1f3a;border-radius:7px;background:#fff;color:#0b1f3a;cursor:pointer;">☁️ 同步到雲端</button>'+
      '<button type="button" id="jrh-proj-down" style="margin:0;width:auto;padding:8px 12px;font-size:12.5px;border:1.5px solid #0b1f3a;border-radius:7px;background:#fff;color:#0b1f3a;cursor:pointer;">⬇ 從雲端載入</button>';
    if(sec){
      var h3=sec.querySelector('h3');
      if(h3&&h3.nextSibling) sec.insertBefore(bar,h3.nextSibling);
      else sec.insertBefore(bar,sec.firstChild);
    }else{
      // Some tool pages have pj-* fields (工程名稱 etc.) without wrapping
      // them in a .proj-section container — this used to mean the entire
      // multi-project switcher (dropdown, save/delete/sync buttons) never
      // appeared at all on those pages, even though the underlying fields
      // work fine and would sync correctly if the bar just existed. Fall
      // back to inserting right before the first pj-* field's own
      // container instead of requiring that specific class.
      var firstField=fields()[0];
      var container=firstField.closest('div,section,fieldset')||firstField.parentElement;
      if(container&&container.parentElement)container.parentElement.insertBefore(bar,container);
    }
    var sel=document.getElementById('jrh-proj-sel');
    // Project names are free-text user input rendered via innerHTML — the
    // value attribute was quote-escaped but the option's text content
    // wasn't, so a name containing e.g. </option><script> could break out
    // of the <option> and inject markup into the select's parent.
    function escOption(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
    function refresh(keep){
      var all=getAll(),names=Object.keys(all).sort();
      sel.innerHTML='<option value="">── 切換已存專案 ──</option>'+
        names.map(function(n){return '<option value="'+escOption(n)+'">'+escOption(n)+'</option>';}).join('');
      if(keep&&all[keep])sel.value=keep;
    }
    refresh();
    sel.addEventListener('change',function(){
      if(!sel.value)return;
      var all=getAll();
      if(all[sel.value])apply(all[sel.value]);
    });
    document.getElementById('jrh-proj-save').addEventListener('click',function(){
      var nameEl=document.getElementById('pj-name');
      var name=(nameEl&&nameEl.value.trim())||'';
      if(!name){alert('請先填寫「工程名稱」再儲存專案。');return;}
      var all=getAll();
      // Only warn when this would overwrite a *different* already-saved
      // project — re-saving the one currently selected in the dropdown is
      // the normal, frequent "update my progress" flow and shouldn't be
      // interrupted. The case worth catching is typing/pasting a name that
      // happens to collide with an unrelated existing project, silently
      // clobbering it.
      if(all[name]&&sel.value!==name&&!confirm('已經有一個名稱相同的專案「'+name+'」，儲存會覆蓋它原本的內容，確定要繼續嗎？'))return;
      // 合併而不是整筆取代：同一個專案名稱也會在其他工具頁儲存，各工具
      // 的內容放在各自的 __tool_* 欄位，整筆取代會把別的工具存的內容洗掉。
      var merged={},prev=all[name]||{},snap=snapshot();
      Object.keys(prev).forEach(function(k){merged[k]=prev[k];});
      Object.keys(snap).forEach(function(k){merged[k]=snap[k];});
      all[name]=merged;
      try{setAll(all);}
      catch(e){
        console.error('jrh-core: saving project failed',e);
        alert('儲存失敗：瀏覽器的儲存空間可能已滿或處於無痕模式，這次的內容沒有存進專案。');
        return;
      }
      refresh(name);
      var btn=this,t=btn.textContent;btn.textContent='✔ 已儲存';
      setTimeout(function(){btn.textContent=t;},1200);
    });
    document.getElementById('jrh-proj-del').addEventListener('click',function(){
      if(!sel.value){alert('請先從下拉選單選擇要刪除的專案。');return;}
      if(!confirm('確定刪除專案「'+sel.value+'」的已存資料？（不影響目前表單內容）'))return;
      var all=getAll();delete all[sel.value];setAll(all);refresh();
    });
    // 本工具頁跟「專案工作流」頁分屬不同網域，儲存專案只會存在本工具的
    // 瀏覽器 localStorage，不會自動出現在工作流頁的合併列印/匯出裡——
    // 要跨網域帶過去，必須登入帳號，用下面兩顆按鈕手動同步到雲端。
    document.getElementById('jrh-proj-up').addEventListener('click',function(){
      var btn=this,t=btn.textContent;
      btn.disabled=true;btn.textContent='同步中…';
      window.JRH.syncProjectsToCloud(function(done,total){btn.textContent='同步中…('+done+'/'+total+')';})
        .then(function(r){
          btn.textContent='✔ 已同步 '+r.count+'/'+r.total+' 筆';
          if(r.failed&&r.failed.length){
            alert('以下專案這次沒有同步成功：\n'+r.failed.map(function(f){return '「'+f.name+'」：'+f.message;}).join('\n'));
          }
          setTimeout(function(){btn.disabled=false;btn.textContent=t;},1800);
        })
        .catch(function(e){alert(e.message||'同步失敗');btn.disabled=false;btn.textContent=t;});
    });
    document.getElementById('jrh-proj-down').addEventListener('click',function(){
      if(!confirm('從雲端載入會覆蓋本機同名專案的資料，確定繼續嗎？'))return;
      var btn=this,t=btn.textContent;
      btn.disabled=true;btn.textContent='載入中…';
      window.JRH.syncProjectsFromCloud(function(done,total){btn.textContent='載入中…('+done+'/'+total+')';})
        .then(function(r){
          btn.textContent='✔ 已載入 '+r.count+'/'+r.total+' 筆';
          refresh();
          if(r.failed&&r.failed.length){
            alert('以下專案這次沒有載入成功：\n'+r.failed.map(function(f){return '「'+f.name+'」：'+f.message;}).join('\n'));
          }
          setTimeout(function(){btn.disabled=false;btn.textContent=t;},1800);
        })
        .catch(function(e){alert(e.message||'載入失敗');btn.disabled=false;btn.textContent=t;});
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else init();
})();

/* ── 正式計算書：封面頁 + 設計依據與一般事項 + 表頭跨頁重複 ──
   各工具定義 window.jrhDocMeta = { doc:'計算書名稱', codes:[...], notes:[...] }
   列印時自動產生封面（需有 pj-name 欄位）與規範/一般事項頁。 */
(function(){
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  // esc() doesn't escape quotes, so it's not safe for src="..."/other quoted
  // attribute values (only for text content) — logoDataUrl/signatureDataUrl
  // are profile fields shared across a team and settable via the API, so a
  // value containing a '"' could break out of the attribute here.
  function escAttr(s){return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;');}
  function get(id){var el=document.getElementById(id);if(el)return el.value.trim();return (localStorage.getItem('jrh_proj_'+id)||'').trim();}
  function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
  // Same defaults as the profile-settings box (separate closure, kept in
  // sync by hand — both are three fixed {zh,en} label pairs).
  var DEFAULT_SIG_ROLES=[{zh:'計算者',en:'Prepared by'},{zh:'審核者',en:'Checked by'},{zh:'核准者',en:'Approved by'}];
  // 西元→民國 (year - 1911), only applied when the profile opts in — the
  // stored pj-date value itself always stays AD (ISO date input), this only
  // changes how it's displayed on the cover.
  function formatDate(dateStr,profile){
    if(!dateStr)return dateStr;
    if(!profile||profile.dateFormat!=='roc')return dateStr;
    var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
    if(!m)return dateStr;
    return (Number(m[1])-1911)+'-'+m[2]+'-'+m[3];
  }

  /* print-only CSS */
  var css=document.createElement('style');
  css.id='jrh-doc-css';
  css.textContent=
    '#jrh-cover,#jrh-notes{display:none;}'+
    '@media print{'+
      'thead{display:table-header-group;}'+
      '.print-sig{display:none!important;}'+
      '#jrh-cover{display:flex!important;flex-direction:column;height:255mm;page-break-after:always;font-family:"Noto Sans TC","Segoe UI",sans-serif;color:#111;}'+
      '#jrh-cover .jc-office{text-align:center;font-size:11pt;font-weight:700;color:#0b1f3a;letter-spacing:.35em;margin-top:18pt;}'+
      '#jrh-cover .jc-firmreg{text-align:center;font-size:8pt;color:#888;letter-spacing:.1em;margin-top:3pt;}'+
      '#jrh-cover .jc-logo{display:block;max-height:32pt;max-width:180pt;margin:14pt auto 0;}'+
      '#jrh-cover .jc-sig-img{max-height:26pt;max-width:70pt;}'+
      '#jrh-cover .jc-line{width:60%;margin:10pt auto 0;border-bottom:2pt solid #c9a14a;}'+
      '#jrh-cover .jc-mid{flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center;}'+
      '#jrh-cover .jc-proj{font-size:20pt;font-weight:700;color:#0b1f3a;line-height:1.5;margin-bottom:10pt;}'+
      '#jrh-cover .jc-doc{font-size:15pt;font-weight:700;color:#333;letter-spacing:.2em;}'+
      '#jrh-cover table{width:70%;margin:26pt auto 0;border-collapse:collapse;font-size:10pt;}'+
      '#jrh-cover th{background:#f0ece4!important;color:#0b1f3a;font-weight:700;text-align:left;width:30%;padding:7pt 10pt;border:1pt solid #999;-webkit-print-color-adjust:exact;print-color-adjust:exact;}'+
      '#jrh-cover td{padding:7pt 10pt;border:1pt solid #999;}'+
      '#jrh-cover .jc-sig{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0;width:86%;margin:0 auto 20pt;border:1pt solid #999;}'+
      '#jrh-cover .jc-sig>div{border-right:1pt solid #999;padding:8pt 10pt 34pt;font-size:9pt;color:#555;}'+
      '#jrh-cover .jc-sig>div:last-child{border-right:none;}'+
      '#jrh-notes{display:block!important;margin-top:14pt;border:1pt solid #0b1f3a;border-radius:4pt;background:#f9f9f6!important;break-inside:avoid;padding:0 0 8pt;}'+
      '#jrh-notes h4{font-size:9pt;font-weight:700;color:#0b1f3a;padding:8pt 12pt 4pt;margin:0;border-bottom:1pt solid #ccc;letter-spacing:.05em;}'+
      '#jrh-notes h5{font-size:8.5pt;font-weight:700;color:#0b1f3a;margin:8pt 12pt 2pt;}'+
      '#jrh-notes ol{margin:2pt 0 4pt;padding-left:26pt;}'+
      '#jrh-notes li{font-size:8pt;line-height:1.8;color:#222;}'+
    '}';
  document.head.appendChild(css);

  function buildCover(){
    var old=document.getElementById('jrh-cover');if(old)old.remove();
    if(!document.getElementById('pj-name')&&!(localStorage.getItem('jrh_proj_pj-name')||'').trim())return;
    var meta=window.jrhDocMeta||{};
    var docName=meta.doc||(window.__jrhDocName)||document.title.split('|')[0].trim();
    // Logged-in users with a saved profile get their own branding on the
    // cover page instead of the firm's default — this is the one place the
    // free vs. logged-in-with-profile distinction actually shows up.
    var profile=(window.JRH&&window.JRH.getProfileCached)?window.JRH.getProfileCached():null;
    // Latest entry from workflow.html's revision log (jrh_revisions[專案]),
    // an append-only audit trail — read directly from localStorage since
    // it's project-scoped the same way jrh_proj_*/jrh_wf/jrh_records are.
    var latestRev=null;
    try{
      var proj=get('pj-name');
      var revs=proj&&(JSON.parse(localStorage.getItem('jrh_revisions')||'{}')[proj]);
      // Not revs[revs.length-1] — workflow.html's importJSON() merges
      // cross-device revision histories by appending incoming entries onto
      // the existing array regardless of date, so array order doesn't
      // reliably track chronological order after a merge. date (always
      // YYYY-MM-DD from new Date(), see workflow.html's addRevBtn handler)
      // sorts correctly as a plain string, unlike rev which is a free-text
      // label ("A", "1.2", anything) with no consistent ordering.
      if(revs&&revs.length){
        latestRev=revs.reduce(function(best,r){
          return (!best||(r.date||'')>(best.date||''))?r:best;
        },null);
      }
    }catch(e){}
    var rows=[
      ['工程地點',get('pj-loc')],['承造廠商',get('pj-contractor')],
      ['文件編號',get('pj-docno')],['計算日期',formatDate(get('pj-date')||today(),profile)],
      ['修訂版次',latestRev?('Rev.'+latestRev.rev+'（'+formatDate(latestRev.date,profile)+'）'):''],
      // Opt-in: a tool sets window.jrhDocMeta.version (e.g. '1.2') when it
      // wants calculations traceable to a specific formula revision — most
      // tools don't set this yet, this just makes the plumbing exist for
      // when they do, without requiring any change to tools that don't.
      ['工具版本',meta.version?('v'+meta.version):'']
    ].filter(function(r){return r[1];});
    var officeBlock=(profile&&profile.companyName)
      ? (profile.logoDataUrl?'<img class="jc-logo" src="'+escAttr(profile.logoDataUrl)+'">':'')+
        '<div class="jc-office">'+esc(profile.companyName)+'</div>'+
        (profile.firmRegNumber?'<div class="jc-firmreg">登記字號：'+esc(profile.firmRegNumber)+'</div>':'')
      : '<div class="jc-office">儒鴻結構技師事務所</div>';
    // Map by index against the 3 fixed slots rather than requiring the
    // stored array be exactly length 3 — the save side now always sends
    // length-3 arrays (see showProfileBox's save handler), but this stays
    // defensive against any shorter/misaligned data saved before that fix,
    // filling any missing slot with its own default instead of discarding
    // the whole customization.
    var sigRoles=DEFAULT_SIG_ROLES.map(function(dflt,i){
      var custom=profile&&profile.signatureRoles&&profile.signatureRoles[i];
      return (custom&&(custom.zh||custom.en))?{zh:custom.zh||dflt.zh,en:custom.en||dflt.en}:dflt;
    });
    var sigValues=[get('pj-calc'),get('pj-review'),''];
    var licenseLine=(profile&&profile.licenseNumber)?'<br>證號 '+esc(profile.licenseNumber):'';
    var sigImg=(profile&&profile.signatureDataUrl)?'<br><img class="jc-sig-img" src="'+escAttr(profile.signatureDataUrl)+'">':'';
    var cover=document.createElement('div');
    cover.id='jrh-cover';
    cover.innerHTML=
      officeBlock+'<div class="jc-line"></div>'+
      '<div class="jc-mid">'+
        '<div class="jc-proj">'+esc(get('pj-name')||'（未填寫工程名稱）')+'</div>'+
        '<div class="jc-doc">'+esc(docName)+'</div>'+
        (rows.length?'<table>'+rows.map(function(r){return '<tr><th>'+r[0]+'</th><td>'+esc(r[1])+'</td></tr>';}).join('')+'</table>':'')+
      '</div>'+
      '<div class="jc-sig">'+
        sigRoles.map(function(role,i){
          // License number + signature image go on the LAST slot (核准者/
          // Approved by, by default) rather than the first — in Taiwan
          // engineering practice the licensed engineer's stamp is the final
          // sign-off, not necessarily whoever did the初算. If a firm
          // renames/reorders the three roles, this still tracks "last slot",
          // which is the closest generic proxy for "final approver" without
          // adding a separate "which slot is the license holder" setting.
          return '<div>'+esc(role.zh)+(role.en?' '+esc(role.en):'')+
            (i===sigRoles.length-1?licenseLine+sigImg:'')+
            (sigValues[i]?'<br><br>'+esc(sigValues[i]):'')+
          '</div>';
        }).join('')+
      '</div>';
    document.body.insertBefore(cover,document.body.firstChild);
  }

  // Appended to every tool's notes list regardless of what (if anything) the
  // tool itself defines — some earlier tools have no jrhDocMeta at all,
  // others phrase the "needs a licensed engineer's sign-off" point
  // inconsistently or omit it. This guarantees it's always present verbatim.
  var STANDARD_DISCLAIMER='本工具計算結果與PDF文件僅供工程初步評估、方案比較與第三方檢核參考，不取代正式設計計算書，亦不具技師簽證效力；正式送審、施工或驗收文件，應由具資格之專業技師依實際工程條件複核並簽證後方可使用。如需委託正式簽證服務，歡迎聯繫儒鴻結構土木技師事務所（0932-611-195）。';
  function buildNotes(){
    var old=document.getElementById('jrh-notes');if(old)old.remove();
    var meta=window.jrhDocMeta||{};
    var notes=(meta.notes&&meta.notes.length)?meta.notes.slice():[];
    notes.push(STANDARD_DISCLAIMER);
    // Appended, never substituted — a firm can add to the standard
    // disclaimer (e.g. citing which code edition they design to) but can't
    // configure it away, same "locked" intent as STANDARD_DISCLAIMER itself.
    var profile=(window.JRH&&window.JRH.getProfileCached)?window.JRH.getProfileCached():null;
    if(profile&&profile.customDisclaimer)notes.push(profile.customDisclaimer);
    var d=document.createElement('div');
    d.id='jrh-notes';
    var h='<h4>📌 設計依據與一般事項</h4>';
    if(meta.codes&&meta.codes.length)
      h+='<h5>一、設計依據</h5><ol>'+meta.codes.map(function(c){return '<li>'+esc(c)+'</li>';}).join('')+'</ol>';
    h+='<h5>二、一般事項</h5><ol>'+notes.map(function(n){return '<li>'+esc(n)+'</li>';}).join('')+'</ol>';
    d.innerHTML=h;
    var footer=document.querySelector('.print-footer');
    if(footer&&footer.parentElement)footer.parentElement.insertBefore(d,footer);
    else (document.querySelector('main')||document.body).appendChild(d);
  }

  // Any unexpected data shape (malformed profile, corrupted localStorage,
  // etc.) throwing here would previously abort the print job entirely —
  // buildCover()/buildNotes() only ever add a nicer cover/notes page, so a
  // failure in either should degrade to "print without them" rather than
  // block printing altogether.
  window.addEventListener('beforeprint',function(){
    try{buildCover();}catch(e){console.error('buildCover failed',e);}
    try{buildNotes();}catch(e){console.error('buildNotes failed',e);}
  });
})();

/* ── 畫面上常駐免責提示 ──
   STANDARD_DISCLAIMER（上面 buildNotes()）只會出現在列印/PDF輸出裡，使用者
   在螢幕上邊算邊看數字時完全看不到這行但書，直到真的按下列印才看得到。
   在「產出計算書 PDF」按鈕旁補一行永遠可見的短版提示；列印時隱藏，避免
   跟 buildNotes() 產生的完整版重複出現在 PDF 裡。 */
(function(){
  function inject(){
    if(document.getElementById('jrh-inline-disclaimer'))return;
    var btn=document.querySelector('.pro-btn');
    if(!btn||!btn.parentNode)return;
    var css=document.createElement('style');
    css.textContent='@media print{#jrh-inline-disclaimer{display:none!important;}}';
    document.head.appendChild(css);
    var note=document.createElement('div');
    note.id='jrh-inline-disclaimer';
    note.style.cssText='font-size:11px;color:#8a8578;line-height:1.6;margin-top:8px;';
    note.innerHTML='⚠️ 僅供初步估算與方案比較參考，不具技師簽證效力，正式送審應由專業技師複核。<br>「造不出來的東西，就不算真的懂。」——費曼｜每個工具，都是我們自己在用的邏輯。';
    btn.parentNode.insertBefore(note,btn.nextSibling);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);
  else inject();
})();

/* ── 專案工作流 ──
   1. jrhPrint 產出 PDF 時自動記錄完成狀態（jrh_wf）
   2. 網址 ?proj=專案名 開啟時自動載入該專案
   3. FAB 增加「專案工作流」入口 */
(function(){
  var WF='jrh_wf';
  function getWf(){try{return JSON.parse(localStorage.getItem(WF))||{};}catch(e){return{};}}
  function setWf(o){localStorage.setItem(WF,JSON.stringify(o));}

  /* 產出 PDF 時打卡：包裝 jrhPrint，同時把完整結果面板存進 jrh_records
     （跟 jrh_wf 只記錄「有沒有做」不同，這裡連結果本身都存下來，供
     workflow.html 的合併報告／Excel／Word 匯出使用）。用 [id$="-result"] /
     [id$="-proc-text"] 這種尾碼比對而非寫死特定 id，因為每個工具的 {{ID}}
     前綴不同，但 template 保證這兩個尾碼一定存在。 */
  var REC='jrh_records';
  function getRec(){try{return JSON.parse(localStorage.getItem(REC))||{};}catch(e){return{};}}
  function setRec(o){localStorage.setItem(REC,JSON.stringify(o));}
  // jrh_records accumulates one entry per (project × tool) forever, with no
  // eviction — resultHtml is the full innerHTML of a tool's result panel,
  // and unlike other autosave writes this one shares localStorage's single
  // per-origin quota with everything else on the page. A cap here on any
  // one capture doesn't fix unbounded growth across many projects/tools,
  // but it stops a single unusually large result panel (long tables, many
  // sections) from being the one that tips the whole origin over quota.
  var MAX_RESULT_HTML_LEN=200000;
  function captureRecord(){
    var resultEl=document.querySelector('[id$="-result"]');
    var procEl=document.querySelector('[id$="-proc-text"]');
    var h1=document.querySelector('h1');
    var resultHtml=resultEl?resultEl.innerHTML:'';
    if(resultHtml.length>MAX_RESULT_HTML_LEN){
      resultHtml=resultHtml.slice(0,MAX_RESULT_HTML_LEN)+'<p style="color:#c00;">（內容過長，已截斷，合併報告中此工具的結果可能不完整）</p>';
    }
    return {
      title:(h1?h1.textContent:document.title).trim(),
      resultHtml:resultHtml,
      procText:procEl?procEl.textContent:'',
      url:location.href.split('?')[0]
    };
  }

  var orig=window.jrhPrint;
  window.jrhPrint=function(docName){
    try{
      var nameEl=document.getElementById('pj-name');
      var proj=nameEl?nameEl.value.trim():(localStorage.getItem('jrh_proj_pj-name')||'').trim();
      var tool=(document.body&&document.body.dataset&&document.body.dataset.tool)||'';
      if(proj&&tool){
        var wf=getWf();
        if(!wf[proj])wf[proj]={};
        var d=new Date();
        var dateStr=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
        wf[proj][tool]={doc:docName||document.title,date:dateStr};
        setWf(wf);

        var rec=getRec();
        if(!rec[proj])rec[proj]={};
        var captured=captureRecord();
        if(captured.resultHtml){
          captured.date=dateStr;
          rec[proj][tool]=captured;
          setRec(rec);
        }
      }
    }catch(e){}
    orig(docName);
  };

  /* ?proj= 自動載入 */
  function autoLoad(){
    var m=location.search.match(/[?&]proj=([^&]+)/);
    if(!m)return;
    // A malformed %-escape (e.g. a lone "%" from a hand-edited/truncated
    // URL) throws URIError here — previously unguarded, unlike the
    // JSON.parse right below it which already had its own try/catch.
    var name;
    try{name=decodeURIComponent(m[1].replace(/\+/g,' '));}catch(e){return;}
    var all;try{all=JSON.parse(localStorage.getItem('jrh_projects'))||{};}catch(e){return;}
    var proj=all[name];
    if(!proj)return;
    Object.keys(proj).forEach(function(id){
      if(id.indexOf('__tool_')===0)return;
      var el=document.getElementById(id);
      if(el){el.value=proj[id];try{localStorage.setItem('jrh_proj_'+id,proj[id]);}catch(e){}}
    });
    jrhApplyToolState_(proj);
    var sel=document.getElementById('jrh-proj-sel');
    if(sel)sel.value=name;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',autoLoad);
  else autoLoad();

  /* FAB 入口 */
  function addFabLink(){
    var fab=document.getElementById('jrh-fab');
    if(!fab||document.getElementById('jrh-fab-wf'))return;
    var a=document.createElement('a');
    a.className='jrh-fb-fab';a.id='jrh-fab-wf';
    a.href='https://juhongstructural.com/workflow.html';
    a.style.cssText='background:#c9a14a;color:#0b1f3a;text-decoration:none;';
    a.textContent='📁 專案工作流';
    fab.insertBefore(a,fab.firstChild);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addFabLink);
  else setTimeout(addFabLink,300);
})();

/* ── 專案雲端同步 ──
   jrh_projects / jrh_wf / jrh_records / jrh_revisions 完全是瀏覽器
   localStorage，換裝置、清快取、多人協作都看不到彼此進度；而且 104 個
   工具頁跟 workflow.html 分屬不同網域，就算不換裝置，本機儲存也不會
   互通（jrh_revisions 原本沒被包進這份同步，導致 workflow.html 加的修訂
   履歷永遠不會出現在任何工具頁的 PDF 封面上——已修正，見這輪修正記錄）。
   這裡把四份資料依專案名稱打包，透過既有的 GET/PUT /api/projects/:name
   （cloud-sync-mvp）同步——有登入團隊帳號時後端會自動存進團隊共用空間，
   所有團隊成員都看得到；沒有團隊就是純個人雲端備份。手動觸發（工具頁
   /workflow.html 的「同步」按鈕），不做自動即時同步，避免兩人同時離線
   編輯造成的覆蓋在使用者沒發現的情況下發生。 */
(function(){
  function localNames(){
    var names={};
    ['jrh_projects','jrh_wf','jrh_records','jrh_revisions'].forEach(function(key){
      try{Object.keys(JSON.parse(localStorage.getItem(key))||{}).forEach(function(n){names[n]=1;});}catch(e){}
    });
    return Object.keys(names);
  }
  function bundleFor(name){
    // revisions 存的是陣列（append-only 稽核軌跡），不是物件，找不到時要
    // 給 [] 不能給 {}，不然 applyBundle 寫回去會把陣列型別弄壞。
    function pick(key,dfl){try{var v=(JSON.parse(localStorage.getItem(key))||{})[name];return v===undefined?dfl:v;}catch(e){return dfl;}}
    return {fields:pick('jrh_projects',{}),wf:pick('jrh_wf',{}),records:pick('jrh_records',{}),revisions:pick('jrh_revisions',[])};
  }
  function applyBundle(name,bundle){
    ['jrh_projects','jrh_wf','jrh_records','jrh_revisions'].forEach(function(key,i){
      var part=[bundle.fields,bundle.wf,bundle.records,bundle.revisions][i];
      // A bundle missing this key entirely (e.g. an older cloud-saved bundle
      // from before `records`/`revisions` existed in the sync schema) used
      // to fall back to an empty {}/[] default and overwrite whatever real
      // local data existed for this project — silently wiping data that had
      // simply never been synced up in that particular dimension yet.
      // "Missing from the bundle" now means "leave the local value alone",
      // not "the cloud says this is empty" — those are different things and
      // only the latter should actually overwrite.
      if(part===undefined)return;
      var all;try{all=JSON.parse(localStorage.getItem(key))||{};}catch(e){all={};}
      all[name]=part;
      localStorage.setItem(key,JSON.stringify(all));
    });
  }

  // Tracks the cloud updated_at we last saw for each project by name, so
  // syncToCloud can send it back as baseUpdatedAt (see projects.js's
  // optimistic-lock check) — without this, every push would look like "no
  // known prior version" and the lock could never actually catch a real
  // conflict between two devices.
  var VER_KEY='jrh_project_sync_versions';
  function getVersions(){try{return JSON.parse(localStorage.getItem(VER_KEY))||{};}catch(e){return{};}}
  function setVersion(name,updatedAt){
    if(!updatedAt)return;
    var v=getVersions();v[name]=updatedAt;localStorage.setItem(VER_KEY,JSON.stringify(v));
  }

  function syncToCloud(onProgress){
    if(!window.JRH||!window.JRH.isLoggedIn||!window.JRH.isLoggedIn()){
      return Promise.reject(new Error('請先登入帳號才能同步到雲端'));
    }
    var names=localNames();
    var versions=getVersions();
    var done=0,succeeded=[],failed=[];
    // Each project syncs independently now — previously the first failure
    // (network blip, or a 409 version conflict from another device) aborted
    // every remaining project with no report of which ones actually made
    // it, silently losing progress the user had no way to know about.
    // The backend caps request bodies at 2MB — without checking client-side
    // first, a project with many tools' worth of captured results (each up
    // to captureRecord()'s own 200KB cap, but there's no limit on how many
    // tools accumulate per project) would just fail with an opaque 413 or
    // connection error, surfacing as an unhelpful generic "同步失敗" with no
    // indication of why. 1.8MB leaves headroom for the {data:...,
    // baseUpdatedAt:...} JSON wrapper around the bundle itself.
    var MAX_BUNDLE_BYTES=1800000;
    return names.reduce(function(chain,name){
      return chain.then(function(){
        var bundle=bundleFor(name);
        if(JSON.stringify(bundle).length>MAX_BUNDLE_BYTES){
          failed.push({name:name,message:'這個專案累積的資料量過大（超過同步上限），請考慮清理較舊或不需要的工具結果後再試'});
          done++;
          if(onProgress)onProgress(done,names.length,name);
          return;
        }
        return window.JRH.cloudApi('/api/projects/'+encodeURIComponent(name),{
          method:'PUT',
          body:JSON.stringify({data:bundle,baseUpdatedAt:versions[name]||null})
        }).then(function(resp){
          if(resp&&resp.updated_at)setVersion(name,resp.updated_at);
          succeeded.push(name);
        }).catch(function(e){
          failed.push({name:name,message:(e&&e.message)||'同步失敗'});
        }).then(function(){
          done++;
          if(onProgress)onProgress(done,names.length,name);
        });
      });
    },Promise.resolve()).then(function(){
      return {count:succeeded.length,total:names.length,succeeded:succeeded,failed:failed};
    });
  }

  function syncFromCloud(onProgress){
    if(!window.JRH||!window.JRH.isLoggedIn||!window.JRH.isLoggedIn()){
      return Promise.reject(new Error('請先登入帳號才能從雲端載入'));
    }
    return window.JRH.cloudApi('/api/projects').then(function(list){
      var done=0,succeeded=[],failed=[];
      return list.reduce(function(chain,item){
        return chain.then(function(){
          return window.JRH.cloudApi('/api/projects/'+encodeURIComponent(item.name)).then(function(full){
            applyBundle(item.name,full.data||{});
            setVersion(item.name,full.updated_at);
            succeeded.push(item.name);
          }).catch(function(e){
            failed.push({name:item.name,message:(e&&e.message)||'載入失敗'});
          }).then(function(){
            done++;
            if(onProgress)onProgress(done,list.length,item.name);
          });
        });
      },Promise.resolve()).then(function(){
        return {count:succeeded.length,total:list.length,succeeded:succeeded,failed:failed};
      });
    });
  }

  window.JRH=window.JRH||{};
  window.JRH.syncProjectsToCloud=syncToCloud;
  window.JRH.syncProjectsFromCloud=syncFromCloud;
})();

/* ── 跨工具資料傳遞（組合技）──
   來源工具算完後呼叫 JRH.saveOutput({...}) 將結果存入目前專案。
   下游工具用 JRH.showInboundBanner('來源工具代碼','來源工具名稱',function(data){...帶入自己的欄位...})
   偵測是否有可帶入的上游結果，並顯示提示條（使用者仍可選擇忽略，不會自動覆蓋）。
   資料儲存於 jrh_outputs（依專案名稱、工具代碼分層），與 jrh_projects/jrh_wf 為同一套 key 慣例。 */
(function(){
  var OUT='jrh_outputs';
  function getAllOut(){try{return JSON.parse(localStorage.getItem(OUT))||{};}catch(e){return{};}}
  function setAllOut(o){localStorage.setItem(OUT,JSON.stringify(o));}
  function currentProj(){
    var el=document.getElementById('pj-name');
    return (el?el.value.trim():'')||(localStorage.getItem('jrh_proj_pj-name')||'').trim();
  }
  function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}

  function saveOutput(data){
    var proj=currentProj();
    var tool=(document.body&&document.body.dataset&&document.body.dataset.tool)||'';
    if(!proj||!tool){
      // Without a project name, this result can't be handed off to a
      // downstream tool (showInboundBanner keys off project name) — this
      // used to fail with zero trace, so a user filling in "工程名稱" only
      // after producing a result would never know why the next tool's
      // "偵測到...是否帶入？" banner never showed up.
      console.warn('saveOutput: 缺少工程名稱，這筆結果不會被記錄供其他工具帶入');
      return;
    }
    var all=getAllOut();
    if(!all[proj])all[proj]={};
    all[proj][tool]={data:data,date:today()};
    setAllOut(all);
  }
  function getOutput(toolCode){
    var proj=currentProj();
    if(!proj)return null;
    var all=getAllOut();
    return (all[proj]&&all[proj][toolCode])||null;
  }
  function injectBannerStyles(){
    if(document.getElementById('jrh-inbound-css'))return;
    var s=document.createElement('style');s.id='jrh-inbound-css';
    s.textContent='.jrh-inbound{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#fdf7ec;border:1.5px dashed #c9a14a;border-radius:9px;padding:12px 16px;margin-bottom:16px;font-size:13px;color:#333;}.jrh-inbound b{color:#0b1f3a;}.jrh-inbound .jrh-in-btns{display:flex;gap:8px;margin-left:auto;}.jrh-inbound button{padding:7px 14px;border-radius:6px;border:none;font-size:12.5px;font-weight:700;cursor:pointer;}.jrh-in-yes{background:#0b1f3a;color:#fff;}.jrh-in-no{background:#eee;color:#666;}';
    document.head.appendChild(s);
  }
  function showInboundBanner(sourceToolCode,sourceLabel,onAccept){
    var out=getOutput(sourceToolCode);
    if(!out)return false;
    var selfTool=(document.body&&document.body.dataset&&document.body.dataset.tool)||'';
    var dismissKey='jrh_inbound_dismiss_'+currentProj()+'_'+sourceToolCode+'_'+selfTool;
    if(sessionStorage.getItem(dismissKey))return false;
    injectBannerStyles();
    var host=document.querySelector('main')||document.body;
    var target=document.querySelector('.grid')||document.querySelector('.card')||host.firstChild;
    // out.date is a plain 'YYYY-MM-DD' string (see saveOutput/today() above),
    // safe to Date-parse directly. Old data usually just means "haven't
    // revisited this project in a while", but it's also exactly what a
    // reused project name across two unrelated real projects looks like —
    // flagging it costs nothing and the alternative is silent cross-project
    // data bleed with no signal at all.
    var ageDays=Math.floor((Date.now()-new Date(out.date+'T00:00:00').getTime())/86400000);
    var staleWarning=(ageDays>=30)?'（'+ageDays+' 天前，請確認這筆資料真的屬於目前這個工程專案）':'';
    var bar=document.createElement('div');
    bar.className='jrh-inbound no-print';
    bar.innerHTML='<span>💡 偵測到來自 <b>「'+sourceLabel+'」</b>（'+out.date+'）的計算結果'+staleWarning+'，是否帶入？</span><div class="jrh-in-btns"><button type="button" class="jrh-in-yes">帶入</button><button type="button" class="jrh-in-no">忽略</button></div>';
    if(target&&target.parentElement)target.parentElement.insertBefore(bar,target);
    else host.insertBefore(bar,host.firstChild);
    bar.querySelector('.jrh-in-yes').addEventListener('click',function(){
      // Each tool page supplies its own onAccept to populate its fields from
      // the handed-off data — if that per-tool logic throws on unexpected
      // data shape, the banner should still go away instead of getting
      // stuck on screen with a swallowed error and no visible feedback.
      try{onAccept(out.data);}catch(e){console.error('showInboundBanner onAccept failed',e);}
      bar.remove();
    });
    bar.querySelector('.jrh-in-no').addEventListener('click',function(){
      sessionStorage.setItem(dismissKey,'1');
      bar.remove();
    });
    return true;
  }
  window.JRH=window.JRH||{};
  window.JRH.saveOutput=saveOutput;
  window.JRH.getOutput=getOutput;
  window.JRH.showInboundBanner=showInboundBanner;
})();

/* ── 相關工具導覽 ──
   跟 saveOutput/showInboundBanner 用的是同一批已知資料鏈關係，但那個banner
   只有在「使用者剛好按對順序、且已有資料可帶入」時才會出現，平常瀏覽完全
   看不出這些工具之間有關聯。這裡改成不看資料狀態，只要目前頁面的
   data-tool 在關係表裡，就主動列出相關工具，讓串接本身變得看得見。 */
(function(){
  var TOOL_INFO={
    adm:{label:'進度網圖與S曲線',url:'https://yj-chen0830.github.io/adm-and-Scurve/'},
    rl:{label:'資源負荷計算書',url:'https://yj-chen0830.github.io/resource-loading/'},
    scr:{label:'工期趕工成本分析',url:'https://yj-chen0830.github.io/schedule-crashing/'},
    tia:{label:'工期展延分析',url:'https://yj-chen0830.github.io/schedule-delay-analysis/'},
    bsm:{label:'梁剪力彎矩圖計算書',url:'https://yj-chen0830.github.io/beam-shear-and-moment-diagram/'},
    rcb:{label:'RC 梁斷面設計計算書',url:'https://yj-chen0830.github.io/RC-Beam-Steel-Design/'},
    lc:{label:'載重組合計算書',url:'https://yj-chen0830.github.io/load-combo/'},
    rcd:{label:'RC 梁撓度計算書',url:'https://yj-chen0830.github.io/RC-Beams-deflection/'},
    pta:{label:'抽水試驗分析計算書',url:'https://yj-chen0830.github.io/pumping-test-analysis/'},
    dwt:{label:'降水計畫計算書',url:'https://yj-chen0830.github.io/dewatering/'},
    pgs:{label:'基樁群樁效率與沉陷計算書',url:'https://yj-chen0830.github.io/pile-group-settlement/'},
    stl:{label:'地層壓密沉陷量估算計算書',url:'https://yj-chen0830.github.io/settlement-calc/'},
    ro:{label:'逕流廢水削減計畫計算書',url:'https://yj-chen0830.github.io/runoff/'},
    dp:{label:'雨水滯洪池容量設計計算書',url:'https://yj-chen0830.github.io/detention-pond/'},
    dr:{label:'雨水下水道及揚程計算書',url:'https://yj-chen0830.github.io/drainage/'},
    srd:{label:'基地保水設計計算書',url:'https://yj-chen0830.github.io/site-retention-design/'},
    trs:{label:'桁架分析計算書',url:'https://yj-chen0830.github.io/truss-analysis/'},
    stc:{label:'鋼構接合計算書',url:'https://yj-chen0830.github.io/steel-connection/'},
    wfc:{label:'堰流量計算書',url:'https://yj-chen0830.github.io/weir-flow-calculation/'},
    hjc:{label:'水躍消能計算書',url:'https://yj-chen0830.github.io/hydraulic-jump-calculation/'},
    dwd:{label:'懸臂式連續壁入土深度設計計算書',url:'https://yj-chen0830.github.io/diaphragm-wall-design/'},
    esd:{label:'開挖支撐軸力與挫屈檢核計算書',url:'https://yj-chen0830.github.io/excavation-strut-design/'},
    bsg:{label:'攔污柵與沉砂池設計計算書',url:'https://yj-chen0830.github.io/bar-screen-grit-chamber/'},
    csd:{label:'混凝沉澱池設計計算書',url:'https://yj-chen0830.github.io/coagulation-sedimentation-design/'},
    asd:{label:'廢水處理槽體設計計算書',url:'https://yj-chen0830.github.io/activated-sludge-design/'},
    scd:{label:'二次沉澱池設計計算書',url:'https://yj-chen0830.github.io/secondary-clarifier-design/'},
    cct:{label:'消毒接觸池設計計算書',url:'https://yj-chen0830.github.io/chlorine-contact-tank/'},
    sla:{label:'土壤液化評估計算書',url:'https://yj-chen0830.github.io/soil-liquefaction-assessment/'},
    spc:{label:'單樁承載力計算書（軸向＋橫向）',url:'https://yj-chen0830.github.io/single-pile-capacity/'}
  };
  var TOOL_RELATIONS={
    adm:['rl','scr','tia'],rl:['adm'],scr:['adm'],tia:['adm'],
    bsm:['rcb'],lc:['rcb'],rcb:['bsm','lc','rcd'],rcd:['rcb'],
    pta:['dwt'],dwt:['pta'],
    pgs:['stl'],stl:['pgs'],
    ro:['dp','dr'],dp:['ro','srd'],dr:['ro'],srd:['dp'],
    trs:['stc'],stc:['trs'],
    wfc:['hjc'],hjc:['wfc'],
    dwd:['esd'],esd:['dwd'],
    bsg:['csd'],csd:['bsg','asd'],asd:['csd','scd'],scd:['asd','cct'],cct:['scd'],
    sla:['spc'],spc:['sla']
  };
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function render(){
    var tool=(document.body&&document.body.dataset&&document.body.dataset.tool)||'';
    var related=TOOL_RELATIONS[tool];
    if(!related||!related.length)return;
    if(document.getElementById('jrh-related-css'))return;
    var css=document.createElement('style');
    css.id='jrh-related-css';
    css.textContent='.jrh-related{background:#f4f7f6;border:1.5px dashed #7a9b8e;border-radius:9px;padding:12px 16px;margin-bottom:16px;font-size:13px;color:#333;font-family:"Noto Sans TC","Segoe UI",sans-serif;}.jrh-related b{color:#0b1f3a;}.jrh-related .jrh-rel-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;}.jrh-related a{display:inline-block;padding:5px 12px;border-radius:16px;background:#fff;border:1px solid #7a9b8e;color:#0b1f3a;text-decoration:none;font-size:12.5px;}.jrh-related a:hover{background:#7a9b8e;color:#fff;}@media print{.jrh-related{display:none!important;}}';
    document.head.appendChild(css);
    var links=related.map(function(code){
      var info=TOOL_INFO[code];
      if(!info)return '';
      return '<a href="'+info.url+'" target="_blank" rel="noopener">'+esc(info.label)+'</a>';
    }).join('');
    if(!links)return;
    var box=document.createElement('div');
    box.className='jrh-related no-print';
    box.innerHTML='<span>🔗 <b>相關工具</b>：此工具的計算結果可以直接帶入下列工具（或反過來），一起使用可以少打幾次重複的數字。</span><div class="jrh-rel-links">'+links+'</div>';
    var host=document.querySelector('main')||document.body;
    var target=document.querySelector('.grid')||document.querySelector('.card')||host.firstChild;
    if(target&&target.parentElement)target.parentElement.insertBefore(box,target);
    else host.insertBefore(box,host.firstChild);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);
  else render();
})();

/* ── 下一步建議（連擊）──
   上面的「相關工具」是雙向、一進頁面就列出；這裡是有方向的「做完這一步，
   通常接著做什麼」，在使用者真的做完時才主動詢問：
   1. 工具算完呼叫 JRH.saveOutput()（串接用的工具都會呼叫）
   2. 列印／存 PDF 之後（所有工具都適用）
   3. 右下角「🔗 下一步」按鈕，隨時可以叫出來
   順序依首頁「常見工作流程」的 7 組串接，加上既有資料鏈的上下游關係。
   「之後再說」本次瀏覽不再自動跳出；「不再提示」這個工具以後都不自動跳出
   （按鈕仍可手動叫出）。 */
(function(){
  var BASE='https://yj-chen0830.github.io/';
  var INFO={
    ro:['逕流廢水削減計畫','runoff'],dr:['雨水下水道及揚程','drainage'],dp:['雨水滯洪池容量設計','detention-pond'],srd:['基地保水設計','site-retention-design'],
    adm:['進度網狀圖與S曲線','adm-and-Scurve'],rl:['資源負荷計算','resource-loading'],scr:['工期趕工成本分析','schedule-crashing'],tia:['工期展延分析','schedule-delay-analysis'],
    pta:['抽水試驗分析','pumping-test-analysis'],dwt:['降水計畫','dewatering'],
    pgs:['基樁群樁效率與沉陷','pile-group-settlement'],stl:['地層壓密沉陷量估算','settlement-calc'],
    bsm:['梁剪力彎矩圖','beam-shear-and-moment-diagram'],rcb:['RC 梁斷面設計','RC-Beam-Steel-Design'],rcd:['RC 梁撓度計算','RC-Beams-deflection'],
    trs:['桁架分析','truss-analysis'],stc:['鋼構接合計算','steel-connection'],beg:['螺栓群偏心接合分析','bolt-group-eccentric'],
    lc:['載重組合計算','load-combo'],rcpm:['RC 柱 P-M 互動圖','RC-Column-PM-Interaction'],rsw:['RC 剪力牆設計','rc-shear-wall'],rw:['擋土牆設計','retaining-wall'],
    wfc:['堰流量計算','weir-flow-calculation'],hjc:['水躍消能計算','hydraulic-jump-calculation'],
    dwd:['連續壁入土深度設計','diaphragm-wall-design'],esd:['開挖支撐軸力與挫屈檢核','excavation-strut-design'],
    bsg:['攔污柵與沉砂池設計','bar-screen-grit-chamber'],csd:['混凝沉澱池設計','coagulation-sedimentation-design'],asd:['廢水處理槽體設計','activated-sludge-design'],scd:['二次沉澱池設計','secondary-clarifier-design'],cct:['消毒接觸池設計','chlorine-contact-tank'],
    sla:['土壤液化評估','soil-liquefaction-assessment'],spc:['單樁承載力','single-pile-capacity']
  };
  var NEXT={
    ro:['dr'],dr:['dp'],dp:['srd'],
    adm:['rl','tia'],rl:['scr'],
    pta:['dwt'],pgs:['stl'],
    bsm:['rcb'],rcb:['rcd'],
    trs:['stc'],stc:['beg'],
    lc:['rcb','rcpm','rsw','stc','rw'],
    wfc:['hjc'],dwd:['esd'],
    bsg:['csd'],csd:['asd'],asd:['scd'],scd:['cct'],
    sla:['spc']
  };
  var tool=(document.body&&document.body.dataset&&document.body.dataset.tool)||'';
  var next=(NEXT[tool]||[]).filter(function(c){return INFO[c];});
  if(!next.length)return;

  var SESSION_KEY='jrh_next_later_'+tool, MUTE_KEY='jrh_next_mute_'+tool;
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function currentProj(){
    var el=document.getElementById('pj-name');
    return (el?el.value.trim():'')||(localStorage.getItem('jrh_proj_pj-name')||'').trim();
  }
  function injectStyles(){
    if(document.getElementById('jrh-next-css'))return;
    var s=document.createElement('style');s.id='jrh-next-css';
    s.textContent='#jrh-next{position:fixed;left:18px;bottom:20px;z-index:8001;width:340px;max-width:calc(100vw - 36px);background:#fff;border:1.5px solid #c9a14a;border-radius:14px;box-shadow:0 10px 36px rgba(11,31,58,.22);padding:16px 18px 14px;font-family:"Noto Sans TC","Segoe UI",sans-serif;color:#333;animation:jrhNextIn .25s ease;}@keyframes jrhNextIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}#jrh-next h4{margin:0 26px 4px 0;font-size:14.5px;font-weight:900;color:#0b1f3a;}#jrh-next .jrh-next-sub{font-size:12px;color:#777;margin:0 0 10px;line-height:1.6;}#jrh-next .jrh-next-list{display:flex;flex-direction:column;gap:7px;}#jrh-next a.jrh-next-go{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:9px;background:#0b1f3a;color:#fff;text-decoration:none;font-size:13px;font-weight:700;}#jrh-next a.jrh-next-go:hover{background:#13284a;}#jrh-next .jrh-next-hint{font-size:11.5px;color:#8a6d1f;background:#fdf7ec;border-radius:7px;padding:7px 10px;margin:10px 0 0;line-height:1.6;}#jrh-next .jrh-next-foot{display:flex;gap:14px;justify-content:flex-end;margin-top:10px;}#jrh-next .jrh-next-foot button{border:none;background:none;padding:0;font-size:12px;color:#999;cursor:pointer;}#jrh-next .jrh-next-foot button:hover{color:#555;text-decoration:underline;}#jrh-next-x{position:absolute;top:10px;right:10px;width:26px;height:26px;border:none;border-radius:50%;background:#f2f0ea;color:#777;cursor:pointer;font-size:13px;line-height:1;}#jrh-fab-next{background:#fff;color:#0b1f3a;border:1.5px solid #c9a14a!important;}@media print{#jrh-next{display:none!important;}}';
    document.head.appendChild(s);
  }
  function close(){var el=document.getElementById('jrh-next');if(el)el.remove();}
  function show(trigger){
    injectStyles();
    close();
    var title=trigger==='manual'?'🔗 接下來常用的工具':'✅ 這一步完成了！接下來常用：';
    var hint='';
    if(trigger==='save'){
      var proj=currentProj();
      hint=proj
        ?'這次的結果已存在「'+esc(proj)+'」專案下，下一個工具若支援帶入，開啟後會詢問是否帶入。'
        :'在上方填寫「工程名稱」後重新計算，下一個工具就能直接帶入這次的結果。';
    }
    var box=document.createElement('div');
    box.id='jrh-next';box.className='no-print';box.setAttribute('role','dialog');box.setAttribute('aria-label','下一步建議');
    box.innerHTML='<button type="button" id="jrh-next-x" aria-label="關閉">✕</button><h4>'+title+'</h4>'
      +'<p class="jrh-next-sub">依常見工作流程整理，會在新分頁開啟。</p>'
      +'<div class="jrh-next-list">'+next.map(function(c){
        return '<a class="jrh-next-go" href="'+BASE+INFO[c][1]+'/" target="_blank" rel="noopener"><span>'+esc(INFO[c][0])+'</span><span>→</span></a>';
      }).join('')+'</div>'
      +(hint?'<p class="jrh-next-hint">💡 '+hint+'</p>':'')
      +(trigger==='manual'?'':'<div class="jrh-next-foot"><button type="button" data-act="later">之後再說</button><button type="button" data-act="mute">這個工具不再自動提示</button></div>');
    document.body.appendChild(box);
    box.querySelector('#jrh-next-x').addEventListener('click',function(){
      if(trigger!=='manual')sessionStorage.setItem(SESSION_KEY,'1');
      close();
    });
    box.addEventListener('click',function(e){
      var act=e.target&&e.target.getAttribute&&e.target.getAttribute('data-act');
      if(act==='later'){sessionStorage.setItem(SESSION_KEY,'1');close();}
      else if(act==='mute'){localStorage.setItem(MUTE_KEY,'1');close();}
      else if(e.target.closest&&e.target.closest('a.jrh-next-go')){sessionStorage.setItem(SESSION_KEY,'1');setTimeout(close,300);}
    });
  }
  var autoTimer=null;
  function autoShow(trigger){
    if(localStorage.getItem(MUTE_KEY)||sessionStorage.getItem(SESSION_KEY))return;
    if(document.getElementById('jrh-next'))return;
    // 很多工具每次改輸入值就重算一次（每次都會呼叫 saveOutput），延遲一下、
    // 只在使用者停手後跳一次，不要邊打字邊跳。
    clearTimeout(autoTimer);
    autoTimer=setTimeout(function(){show(trigger);},trigger==='save'?2500:400);
  }

  window.JRH=window.JRH||{};
  var origSave=window.JRH.saveOutput;
  if(typeof origSave==='function'){
    window.JRH.saveOutput=function(){
      var r=origSave.apply(this,arguments);
      autoShow('save');
      return r;
    };
  }
  window.addEventListener('afterprint',function(){autoShow('print');});
  window.JRH.showNextStep=function(){show('manual');};

  function addFabButton(){
    var fab=document.getElementById('jrh-fab');
    if(!fab||document.getElementById('jrh-fab-next'))return;
    injectStyles();
    var b=document.createElement('button');
    b.type='button';b.className='jrh-fb-fab';b.id='jrh-fab-next';b.textContent='🔗 下一步';
    b.addEventListener('click',function(){
      if(document.getElementById('jrh-next'))close();else show('manual');
    });
    fab.insertBefore(b,fab.firstChild);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addFabButton);
  else addFabButton();
})();

/* ── 計算書示意圖共用元件（SVG）──
   各工具在算完之後呼叫 JRH.diagram.wrap(...) 組出的 HTML 字串，直接塞進自己
   的 result innerHTML 即可（會跟著印在畫面上與 PDF 裡，不需要另外處理）。
   顏色慣例：navy 用於結構/尺寸標註，紅色用於力/壓力/反力，金色用於警示區域
   （如基礎中央三分之一），OK/NG 判定沿用各工具既有的綠/紅字。
   座標一律用等比例尺（同一個 px/單位 用在 x、y 兩軸），避免示意圖變形失真；
   若構件太細（如樁徑相對樁長）則另外用固定像素寬度誇大顯示，並在圖說註明
   「比例尺概略」，這是工程示意圖常見做法，不是誤導。 */
(function(){
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

  function defs(){
    return '<defs>'
      +'<pattern id="jrhSoil" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="8" stroke="#8a7a5c" stroke-width="1.3"/></pattern>'
      +'<pattern id="jrhConcrete" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#e9e6dc"/><circle cx="2.2" cy="2.2" r=".7" fill="#b8b2a0"/><circle cx="6.5" cy="6.5" r=".7" fill="#b8b2a0"/></pattern>'
      +'<marker id="jrhArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#c0392b"/></marker>'
      +'<marker id="jrhArrowNavy" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#5c5442"/></marker>'
      +'</defs>';
  }

  /* 把示意圖內容包成完整 <svg>，w/h 為 viewBox 邏輯座標（非實際像素） */
  function wrap(w,h,inner,opts){
    opts=opts||{};
    return '<div class="jrh-diagram no-select" style="margin:14px 0;text-align:center;">'
      +'<svg viewBox="0 0 '+w+' '+h+'" width="100%" style="max-width:'+(opts.maxWidth||440)+'px;height:auto;font-family:\'Noto Sans TC\',\'Segoe UI\',sans-serif;" xmlns="http://www.w3.org/2000/svg">'
      +defs()+inner
      +'</svg></div>';
  }

  /* 兩端帶箭頭的尺寸標註線 + 置中文字（水平/垂直皆可，依 x1==x2 或 y1==y2 判斷） */
  function dim(x1,y1,x2,y2,text,opts){
    opts=opts||{};
    var color=opts.color||'#5c5442';
    var isH=Math.abs(y1-y2)<0.01;
    var mx=(x1+x2)/2, my=(y1+y2)/2;
    var out='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+color+'" stroke-width="1" marker-start="url(#jrhArrowNavy)" marker-end="url(#jrhArrowNavy)"/>';
    if(isH){
      out+='<text x="'+mx+'" y="'+(my-4)+'" font-size="9" fill="'+color+'" text-anchor="middle">'+esc(text)+'</text>';
    }else{
      out+='<text x="'+(mx-4)+'" y="'+my+'" font-size="9" fill="'+color+'" text-anchor="middle" transform="rotate(-90 '+(mx-4)+' '+my+')">'+esc(text)+'</text>';
    }
    return out;
  }

  /* 單向箭頭（表示力、壓力、反力方向） */
  function arrow(x1,y1,x2,y2,opts){
    opts=opts||{};
    return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(opts.color||'#c0392b')+'" stroke-width="'+(opts.width||1.6)+'" marker-end="url(#jrhArrow)"/>';
  }

  /* 純文字標籤 */
  function label(x,y,text,opts){
    opts=opts||{};
    return '<text x="'+x+'" y="'+y+'" font-size="'+(opts.size||10)+'" fill="'+(opts.color||'#1c2530')+'" text-anchor="'+(opts.anchor||'middle')+'" font-weight="'+(opts.weight||'400')+'">'+esc(text)+'</text>';
  }

  window.JRH=window.JRH||{};
  window.JRH.diagram={wrap:wrap,dim:dim,arrow:arrow,label:label,esc:esc};
})();

/* ════════════════════════════════════════════════════════
   網址搬遷提示（只在舊網址 yj-chen0830.github.io 顯示）
   ════════════════════════════════════════════════════════
   工具即將從 yj-chen0830.github.io/<工具>/ 搬到 juhongstructural.com/<工具>/。
   瀏覽器的本機資料（localStorage）是依網域分開存的，搬家後不會自動帶過去，
   所以搬家前在舊網址顯示提示，並提供「搬移我的資料」：開一個新網址的小視窗
   （頂層視窗，才寫得進新網域自己的 localStorage），用 postMessage 把舊網址
   的資料交給它。新網址已有的同名資料不覆蓋。搬家後舊網址會直接轉址，這段
   程式不會再執行，之後可以整段刪掉。 */
(function(){
  if(location.hostname!=='yj-chen0830.github.io')return;
  var MOVE_AT='10/20（二）23:00';
  var TARGET='https://juhongstructural.com';
  var HIDE_KEY='jrh_move_banner_hidden';
  function hidden(){try{return sessionStorage.getItem(HIDE_KEY)==='1';}catch(e){return false;}}
  function snapshot(){
    var data={};
    for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);data[k]=localStorage.getItem(k);}
    return data;
  }
  function transfer(statusEl,btn){
    var data=snapshot(),n=Object.keys(data).length;
    if(!n){statusEl.textContent='這個瀏覽器沒有需要搬移的資料。';return;}
    var w=window.open(TARGET+'/migrate.html','jrh_migrate','width=480,height=360');
    if(!w){statusEl.textContent='小視窗被瀏覽器擋住了，請允許彈出視窗後再按一次。';return;}
    btn.disabled=true;statusEl.textContent='搬移中…';
    var done=false;
    function onMsg(e){
      if(e.origin!==TARGET||e.source!==w||!e.data||typeof e.data!=='object')return;
      if(e.data.type==='jrh-migrate-ready'){w.postMessage({type:'jrh-migrate-data',data:data},TARGET);}
      else if(e.data.type==='jrh-migrate-done'){
        done=true;window.removeEventListener('message',onMsg);
        statusEl.textContent='✔ 已搬移 '+e.data.written+' 筆資料'+(e.data.skipped?'（'+e.data.skipped+' 筆新網址已有，未覆蓋）':'')+'。';
      }
    }
    window.addEventListener('message',onMsg);
    setTimeout(function(){if(!done){btn.disabled=false;statusEl.textContent='沒有收到回應，請再按一次。';}},20000);
  }
  function show(){
    if(hidden()||document.getElementById('jrh-move-bar'))return;
    var bar=document.createElement('div');
    bar.id='jrh-move-bar';bar.setAttribute('role','status');
    bar.style.cssText='position:relative;z-index:8500;background:#FBF7EC;border-bottom:1px solid #E3CE96;color:#3d3420;font:13px/1.6 "Noto Sans TC","Segoe UI",sans-serif;padding:9px 44px 9px 16px;';
    bar.innerHTML='🔔 <b>網址即將變更</b>：'+MOVE_AT+' 起，所有工具搬到 <b>juhongstructural.com</b>（舊網址會自動轉址）。'+
      '瀏覽器裡的本機資料（專案資訊、Email、登入狀態、暫存結果）不會自動帶過去，請在搬遷前按 '+
      '<button type="button" id="jrh-move-go" style="margin:0 4px;padding:3px 11px;border:none;border-radius:6px;background:#0b1f3a;color:#fff;font:inherit;font-weight:700;cursor:pointer;">搬移我的資料</button>'+
      '<span id="jrh-move-st" style="color:#1a6e35;font-weight:700;"></span>'+
      '<button type="button" id="jrh-move-x" aria-label="關閉提示" style="position:absolute;right:10px;top:7px;border:none;background:none;font-size:18px;color:#8a7a50;cursor:pointer;">×</button>';
    document.body.insertBefore(bar,document.body.firstChild);
    var st=document.getElementById('jrh-move-st'),go=document.getElementById('jrh-move-go');
    go.addEventListener('click',function(){transfer(st,go);});
    document.getElementById('jrh-move-x').addEventListener('click',function(){
      bar.remove();try{sessionStorage.setItem(HIDE_KEY,'1');}catch(e){}
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show();
})();
