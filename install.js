/* حصن المسلم — بانر تثبيت التطبيق
   يظهر لوحده لأول زيارة لو التطبيق مش متثبت، وفيه زرار تثبيت حقيقي على أندرويد/كروم،
   وشرح خطوات على آيفون. بعد الإغلاق أو التثبيت مابيظهرش تاني (localStorage). */
(function(){
  var A = window.A;
  if(!A || !A.sheet) return;

  var KEY = 'hisn.inst';
  var LS = {
    get: function(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } },
    set: function(v){ try{ localStorage.setItem(KEY, v); }catch(e){} }
  };

  function isStandalone(){
    try{ if(window.matchMedia && matchMedia('(display-mode: standalone)').matches) return true; }catch(e){}
    try{ if(window.matchMedia && matchMedia('(display-mode: fullscreen)').matches) return true; }catch(e){}
    if(navigator.standalone === true) return true;
    return false;
  }
  var UA = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isIOSBrowser = isIOS && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(UA);
  var deferred = null;
  var el = null;

  /* ---------- التنسيق ---------- */
  function injectCSS(){
    if(document.getElementById('instcss')) return;
    var st = document.createElement('style');
    st.id = 'instcss';
    st.textContent =
      '.instbar{position:fixed;left:8px;right:8px;bottom:calc(var(--nav-h) + var(--safe-b) + 10px);z-index:44;max-width:520px;margin:0 auto;'+
        'display:flex;align-items:center;gap:10px;padding:11px 10px 11px 13px;border-radius:18px;'+
        'background:linear-gradient(160deg,#0F4433,#0A3327);color:#FBF3DF;border:1px solid rgba(217,185,120,.45);'+
        'box-shadow:0 16px 34px -16px rgba(0,0,0,.65);animation:instin .28s ease-out}'+
      '@keyframes instin{from{transform:translateY(14px);opacity:0}to{transform:translateY(0);opacity:1}}'+
      'body.mini-on .instbar{bottom:calc(var(--nav-h) + var(--safe-b) + 84px)}'+
      '.instbar .ii{width:38px;height:38px;flex:0 0 auto;border-radius:12px;display:grid;place-items:center;background:rgba(255,255,255,.08);border:1px solid rgba(217,185,120,.35)}'+
      '.instbar .ii svg{width:20px;height:20px;stroke:var(--gold-2);fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}'+
      '.instbar .it{flex:1;min-width:0}'+
      '.instbar b{display:block;font-size:.8em;font-weight:800;line-height:1.5}'+
      '.instbar span{display:block;font-size:.66em;opacity:.8;margin-top:2px;line-height:1.6}'+
      '.instbar .ib{flex:0 0 auto;border:0;border-radius:12px;padding:9px 14px;font:inherit;font-size:.74em;font-weight:800;'+
        'color:#241A06;background:linear-gradient(180deg,var(--gold-2),var(--gold));box-shadow:0 6px 14px -8px rgba(0,0,0,.6)}'+
      '.instbar .ib:active{transform:scale(.96)}'+
      '.instbar .ix{flex:0 0 auto;width:26px;height:26px;border:0;border-radius:8px;background:rgba(255,255,255,.09);color:#FBF3DF;'+
        'display:grid;place-items:center;font:inherit;font-size:.9em;line-height:1}'+
      'body.inst-on #app{padding-bottom:calc(var(--nav-h) + var(--safe-b) + 96px)}'+
      'body.inst-on.mini-on #app{padding-bottom:calc(var(--nav-h) + var(--safe-b) + 168px)}'+
      'body.inst-on #toast{bottom:calc(var(--nav-h) + 100px + var(--safe-b))}';
    document.head.appendChild(st);
  }

  /* ---------- البانر ---------- */
  function hide(){
    if(el && el.parentNode) el.parentNode.removeChild(el);
    el = null;
    document.body.classList.remove('inst-on');
  }
  function dismiss(){
    LS.set('off');
    hide();
  }

  function show(){
    if(el) return;
    if(isStandalone()) return;
    if(LS.get() === 'off') return;
    if(!deferred && !isIOSBrowser) return;
    injectCSS();
    el = document.createElement('div');
    el.className = 'instbar';
    el.setAttribute('role','region');
    el.setAttribute('aria-label','تثبيت التطبيق');
    el.innerHTML =
      '<span class="ii">'+A.ico('download')+'</span>'+
      '<div class="it"><b>ثبّت «حصن المسلم» على شاشتك</b>'+
        '<span>'+(deferred ? 'يفتح بضغطة، ويشتغل من غير إنترنت' : 'من سفاري: مشاركة ← إضافة إلى الشاشة الرئيسية')+'</span></div>'+
      '<button class="ib" type="button" data-inst="go">'+(deferred ? 'تثبيت' : 'إزاي أثبّت')+'</button>'+
      '<button class="ix" type="button" data-inst="x" aria-label="إغلاق">✕</button>';
    document.body.appendChild(el);
    document.body.classList.add('inst-on');
  }

  function install(){
    var ev = deferred || A.deferredPrompt;
    if(ev && typeof ev.prompt === 'function'){
      deferred = null; A.deferredPrompt = null;
      try{ ev.prompt(); }catch(e){}
      var done = function(){
        try{
          ev.userChoice.then(function(r){
            if(r && r.outcome === 'accepted'){ LS.set('off'); hide(); }
          }).catch(function(){});
        }catch(e){}
      };
      done();
      return;
    }
    deferred = null; A.deferredPrompt = null;
    A.install();   /* آيفون أو متصفح مافيهوش prompt: لوحة الخطوات */
  }

  document.addEventListener('click', function(e){
    var t = e.target && e.target.closest ? e.target.closest('[data-inst]') : null;
    if(!t) return;
    var act = t.getAttribute('data-inst');
    e.preventDefault(); e.stopPropagation();
    if(act === 'x'){ dismiss(); }
    else if(act === 'go'){ install(); }
  }, true);

  window.addEventListener('beforeinstallprompt', function(e){
    try{ e.preventDefault(); }catch(err){}
    deferred = e;
    setTimeout(show, 900);
  });
  window.addEventListener('appinstalled', function(){ LS.set('off'); hide(); });

  /* آيفون: مفيش beforeinstallprompt، فنعرض بعد ثانية ونص */
  if(isIOSBrowser) setTimeout(show, 1500);

  /* لو التطبيق اتفتح من الشاشة الرئيسية بعد ما كان ظاهر */
  window.addEventListener('load', function(){ if(isStandalone()) hide(); });
})();
