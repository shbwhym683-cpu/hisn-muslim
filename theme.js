/* ==========================================================================
   حصن المسلم — نظام الثيمات: الإدارة + شاشة «المظهر والثيمات»
   بيشتغل فوق core.js / more.js من غير ما يعيد بناء التطبيق.
   - الثيم بيتحفظ في نفس تخزين التطبيق (A.S.theme) وبيترجع بعد أي ريفريش.
   - data-theme على <html> هو اللي بيحوّل كل التوكنز في theme.css.
   ========================================================================== */
(function(){
  var A = window.A;
  if(!A || !A.ROUTES) return;

  var root = document.documentElement;
  var FADE_MS = 300;

  /* ---------- الثيمات الأربعة ---------- */
  var LIST = [
    { id:'emerald', name:'الزمردي الملكي',
      desc:'أخضر زمردي غامق مع ذهبي وعاجي دافئ، ونقوش إسلامية خفيفة. هوية التطبيق الأصلية.',
      dots:['#0B3B2E','#13513E','#B98F3E','#FAF6EC'],
      pv:{bg:'#FAF6EC',paper:'#FFFFFF',line:'#E8DFC8',ink:'#16261F',emerald:'#0B3B2E',gold:'#B98F3E',on:'#FBF3DF',deep1:'#0B3B2E',deep2:'#124A38'} },
    { id:'sand', name:'الرملي الهادئ',
      desc:'بيج ورملي وكريمي بلمسات بني هادي، بسيط ومريح للعين في القراءة الطويلة.',
      dots:['#6E4F36','#A9835F','#EFE2CC','#FAF4EA'],
      pv:{bg:'#FAF4EA',paper:'#FFFDF8',line:'#E7DAC5',ink:'#33291F',emerald:'#6E4F36',gold:'#A9835F',on:'#FFF7EA',deep1:'#6B4C34',deep2:'#7C5A3E'} },
    { id:'sapphire', name:'الأزرق الملكي',
      desc:'كحلي ملكي وأزرق ياقوتي مع ذهبي أنيق ونقوش إسلامية هادية.',
      dots:['#12294A','#2A5C96','#C6A15B','#F3F6FC'],
      pv:{bg:'#F3F6FC',paper:'#FFFFFF',line:'#DCE4F1',ink:'#131F33',emerald:'#12294A',gold:'#B3893F',on:'#F2F6FD',deep1:'#12294A',deep2:'#1B3B66'} },
    { id:'night', name:'الوضع الليلي',
      desc:'خلفية فحمي غامق وأسطح زمردية وذهبي، بتباين مريح وواضح بالليل.',
      dots:['#0F1412','#161F1B','#D9B978','#2E7A5C'],
      pv:{bg:'#0F1412',paper:'#161F1B',line:'#26332C',ink:'#EFE9DA',emerald:'#1A2C24',gold:'#D9B978',on:'#F3EDDD',deep1:'#101A16',deep2:'#16261F'} }
  ];
  var META = { emerald:'#0B3B2E', sand:'#6B4C34', sapphire:'#12294A', night:'#0F1412' };
  var byId = {}; LIST.forEach(function(t){ byId[t.id]=t; });

  function norm(id){
    if(id==='day') return 'emerald';           /* القيمة القديمة للثيم النهاري */
    return byId[id] ? id : 'emerald';
  }
  A.THEMES = LIST;
  A.themeId = function(){ return norm(A.S && A.S.theme); };
  A.themeOf = function(){ return A.thPreview || A.themeId(); };
  A.thPreview = null;

  /* ---------- تطبيق الثيم ---------- */
  function paint(id, animate){
    id = norm(id);
    root.setAttribute('data-theme', id);
    var m = document.querySelector('meta[name="theme-color"]');
    if(m) m.setAttribute('content', META[id] || META.emerald);
    if(animate){
      root.classList.add('th-fade');
      clearTimeout(paint._h);
      paint._h = setTimeout(function(){ root.classList.remove('th-fade'); }, FADE_MS+120);
    }
  }

  A.themeApply = function(id, opts){
    id = norm(id);
    var preview = !!(opts && opts.preview);
    if(!preview){
      A.S.theme = id;
      A.thPreview = null;
      A.save();
      hidePreviewBar();
    }
    paint(id, !(opts && opts.silent));
    return id;
  };

  /* ---------- شريط المعاينة ---------- */
  function hidePreviewBar(){
    var el = document.getElementById('thPbar');
    if(el && el.parentNode) el.parentNode.removeChild(el);
  }
  function showPreviewBar(id){
    hidePreviewBar();
    var t = byId[id] || byId.emerald;
    var el = document.createElement('div');
    el.id = 'thPbar';
    el.className = 'th-pbar';
    el.innerHTML = '<div class="tp">معاينة: '+t.name+'<span>الثيم مش محفوظ لسه — شوفه وبعدين طبّقه أو الغيه.</span></div>'+
      '<button class="apply" data-act="th-apply" data-v="'+id+'">تطبيق</button>'+
      '<button data-act="th-cancel">إلغاء</button>';
    document.body.appendChild(el);
  }
  function endPreview(){
    A.thPreview = null;
    hidePreviewBar();
    paint(A.themeId(), true);
  }

  /* ---------- شاشة المظهر والثيمات ---------- */
  function pvStyle(t){
    var p = t.pv;
    return '--pv-bg:'+p.bg+';--pv-paper:'+p.paper+';--pv-line:'+p.line+';--pv-ink:'+p.ink+';'+
           '--pv-emerald:'+p.emerald+';--pv-gold:'+p.gold+';--pv-on:'+p.on+';'+
           '--pv-deep-1:'+p.deep1+';--pv-deep-2:'+p.deep2;
  }
  function prevMarkup(t){
    return '<div class="th-prev-top"><b>حصن المسلم</b><span>'+t.name+'</span></div>'+
      '<div class="th-prev-card">'+
        '<span class="th-tx">سُبْحَانَ اللهِ وَبِحَمْدِهِ، سُبْحَانَ اللهِ العَظِيم</span>'+
        '<i class="th-line" style="width:94%"></i><i class="th-line" style="width:76%"></i>'+
        '<div class="th-prev-row"><span class="th-prev-btn">ذكّرني</span>'+
        '<span class="th-prev-btn alt">حفظ</span>'+
        '<span class="th-prev-dot" style="background:'+t.dots[2]+'"></span></div>'+
      '</div>';
  }

  A.ROUTES.themes = function(){
    var cur = A.themeId(), ico = A.ico;
    var cards = LIST.map(function(t){
      var on = (t.id===cur);
      return '<div class="th-card'+(on?' on':'')+'">'+
        '<div class="th-card-head"><b>'+t.name+'</b>'+(on?'<span class="th-cur">مُطبَّق الآن ✓</span>':'')+'</div>'+
        '<div class="th-prev" style="'+pvStyle(t)+'">'+prevMarkup(t)+'</div>'+
        '<div class="th-desc">'+t.desc+'</div>'+
        '<div class="th-foot">'+
          '<div class="th-dots">'+t.dots.map(function(c){ return '<i style="background:'+c+'"></i>'; }).join('')+'</div>'+
          '<div class="th-acts">'+
            '<button class="btn ghost" data-act="th-preview" data-v="'+t.id+'">معاينة</button>'+
            (on ? '' : '<button class="btn" data-act="th-apply" data-v="'+t.id+'">تطبيق</button>')+
          '</div>'+
        '</div>'+
      '</div>';
    }).join('');

    return { top:A.topPage('المظهر والثيمات','أربع ثيمات كاملة للتطبيق'),
      html:
      '<div class="wrap"><div class="card th-note">'+ico('spark')+
        '<div><b>الثيم الحالي: '+byId[cur].name+'.</b><br>'+
        'الثيم بيتطبّق على كل شاشات التطبيق: الرئيسية، المكتبة، صفحة الذكر، المسبحة، جبال الحسنات، قصص الأنبياء، البحث، المفضلة، التذكيرات، الإعدادات، والأزرار والنوافذ كلها. '+
        'تقدر تعاين أي ثيم قبل ما تطبّقه، والاختيار بيتحفظ على جهازك ويرجع زي ما هو بعد أي ريفريش أو إعادة فتح للتطبيق.</div>'+
      '</div></div>'+
      '<div class="th-grid">'+cards+'</div>'+
      '<div class="footnote">الثيمات كلها بتحافظ على وضوح النصوص العربية وتباين مريح للقراءة.</div>'
    };
  };

  /* ---------- إدخال القسم في الإعدادات ---------- */
  var _set = A.ROUTES.set;
  A.ROUTES.set = function(){
    var out = _set.apply(A, arguments);
    try{
      var cur = byId[A.themeId()].name;
      var row = '<div class="setrow"><div class="tx"><b>المظهر والثيمات</b>'+
        '<span>الثيم الحالي: '+cur+' — أربع ثيمات كاملة</span></div>'+
        '<button class="btn" data-go="themes">تغيير</button></div>';
      var re = /<div class="setrow"><div class="tx"><b>المظهر<\/b>[\s\S]*?data-v="night">ليلي<\/button><\/div><\/div>/;
      if(re.test(out.html)) out.html = out.html.replace(re, row);
      else out.html = out.html.replace('<div class="list" style="margin-top:6px">', '<div class="list" style="margin-top:6px">'+row);
    }catch(e){}
    return out;
  };

  /* التبويب السفلي يفضل مولّع على «الإعدادات» جوه شاشة الثيمات */
  var _nav = A.navBar;
  A.navBar = function(cur){ return _nav.call(A, cur==='themes' ? 'set' : cur); };

  /* ---------- الأحداث ---------- */
  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-act]');
    if(!t) return;
    var act = t.getAttribute('data-act'), id = t.getAttribute('data-v');
    if(act==='th-preview'){
      A.thPreview = norm(id);
      paint(A.thPreview, true);
      showPreviewBar(A.thPreview);
      return;
    }
    if(act==='th-apply'){
      A.themeApply(id);
      A.toast('تم تطبيق «'+byId[norm(id)].name+'»');
      A.render();
      return;
    }
    if(act==='th-cancel'){ endPreview(); A.toast('رجعت للثيم المحفوظ'); return; }
  }, true);

  /* لو المستخدم ساب الشاشة وهو بيعاين: نرجّع الثيم المحفوظ */
  window.addEventListener('hashchange', function(){ if(A.thPreview) endPreview(); });

  /* ---------- التهيئة ---------- */
  (function init(){
    if(A.S.theme==='day' || !byId[A.S.theme]){
      A.S.theme = 'emerald';
      try{ A.save(); }catch(e){}
    }
    paint(A.themeId(), false);
    try{ A.render(); }catch(e){}
  })();
})();
