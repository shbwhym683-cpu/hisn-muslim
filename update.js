/* حصن المسلم — شريط «فيه نسخة جديدة»
   ------------------------------------------------------------
   بيظهر بس لما يكون فيه service worker جديد مستني (نسخة جديدة فعلًا)،
   مش كل مرة التطبيق يفتح. زرار «تحديث» بيبعت SKIP_WAITING للـworker،
   وأول ما التحكم يتغيّر الصفحة بتعمل reload على النسخة الجديدة.
   ------------------------------------------------------------ */
(function(){
  var A = window.A;
  if(!('serviceWorker' in navigator)) return;

  var bar = null, reg = null, applying = false, seen = false;

  function hide(){
    if(bar && bar.parentNode) bar.parentNode.removeChild(bar);
    bar = null;
    document.body.classList.remove('upd-on');
    document.body.style.removeProperty('--upd-h');
  }

  function setOffset(){
    var h = bar ? Math.round(bar.getBoundingClientRect().height) : 0;
    if(bar) document.body.style.setProperty('--upd-h', h + 'px');
  }

  function show(){
    if(bar || applying) return;
    if(!document.body){ document.addEventListener('DOMContentLoaded', show); return; }
    bar = document.createElement('div');
    bar.className = 'updbar';
    bar.setAttribute('role','region');
    bar.setAttribute('aria-label','تحديث التطبيق');
    bar.innerHTML =
      '<span class="ui">'+(A && A.ico ? A.ico('forward') : '')+'</span>'+
      '<div class="ut"><b>فيه نسخة جديدة من «حصن المسلم»</b>'+
        '<span>اضغط تحديث عشان توصلك آخر التعديلات</span></div>'+
      '<button class="ub" type="button">تحديث</button>'+
      '<button class="ux" type="button" aria-label="لاحقًا">✕</button>';
    document.body.appendChild(bar);
    document.body.classList.add('upd-on');
    setOffset();
    window.addEventListener('resize', setOffset);
    bar.querySelector('.ub').addEventListener('click', apply);
    bar.querySelector('.ux').addEventListener('click', hide);
  }

  function apply(){
    if(applying) return;
    applying = true;
    var b = bar && bar.querySelector('.ub');
    if(b) b.textContent = 'بيحدّث…';
    var w = reg && (reg.waiting || reg.installing);
    var reloaded = false;
    function go(){ if(reloaded) return; reloaded = true; location.reload(); }
    navigator.serviceWorker.addEventListener('controllerchange', go);
    if(w){ try{ w.postMessage({type:'SKIP_WAITING'}); }catch(e){} }
    /* لو التحكم ماتغيّرش لأي سبب، منعقّدش على المستخدم */
    setTimeout(go, 3500);
  }

  function bind(r){
    if(!r || reg === r) return;
    reg = r;
    var ctrl = !!navigator.serviceWorker.controller;
    if(r.waiting && ctrl) show();
    function watch(w){
      if(!w) return;
      w.addEventListener('statechange', function(){
        if(w.state === 'installed' && navigator.serviceWorker.controller) show();
      });
    }
    r.addEventListener('updatefound', function(){ watch(r.installing); });
    watch(r.installing);
    if(r.update) r.update().catch(function(){});
  }

  if(navigator.serviceWorker.ready) navigator.serviceWorker.ready.then(bind);
  if(navigator.serviceWorker.getRegistration){
    navigator.serviceWorker.getRegistration().then(function(r){ if(r) bind(r); }).catch(function(){});
  }

  /* فحص التحديث لما المستخدم يرجع للتطبيق، وكل نص ساعة لو سايبه مفتوح */
  document.addEventListener('visibilitychange', function(){
    if(document.hidden) return;
    if(reg && reg.update) reg.update().catch(function(){});
  });
  setInterval(function(){ if(reg && reg.update) reg.update().catch(function(){}); }, 30*60*1000);

  /* علامة داخلية للمراجعة */
  window.__hisnUpdate = function(){ return {bound: !!reg, waiting: !!(reg && reg.waiting), shown: !!bar}; };
})();
