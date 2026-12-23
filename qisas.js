/* قصص الأنبياء — القسم الكامل: الهوية، الكروت، وقارئ القصة
   النصوص في qisas-data.js وكلها آيات قرآنية بالرسم العثماني مع اسم السورة ورقم الآية. */
(function(){
  var Q = window.QISAS;
  var A = window.A;
  if(!Q || !A) return;
  var ar = A.ar, ico = A.ico;

  /* ---------- store ---------- */
  function store(){
    if(!A.S.qprog || typeof A.S.qprog!=='object') A.S.qprog = {};
    return A.S.qprog;
  }
  function prog(id){
    var p = store()[id];
    return { pct: p && p.pct ? p.pct : 0, done: !!(p && p.done) };
  }
  function setProg(id, pct, done){
    var s = store();
    var cur = s[id] || {pct:0, done:false};
    s[id] = { pct: Math.max(cur.pct || 0, Math.min(100, Math.round(pct))), done: !!(cur.done || done), at: Date.now() };
    A.save();
  }
  A.qsProg = prog;
  A.qsDone = function(){ var n=0; Q.prophets.forEach(function(p){ if(prog(p.id).done) n++; }); return n; };

  function byId(id){
    for(var i=0;i<Q.prophets.length;i++) if(Q.prophets[i].id===id) return Q.prophets[i];
    return null;
  }
  A.qsById = byId;
  function idxOf(id){
    for(var i=0;i<Q.prophets.length;i++) if(Q.prophets[i].id===id) return i;
    return -1;
  }
  function qn(t){ return A.nz(String(t||'').replace(/\u0671/g,'ا')); }
  function readMin(p){ return Math.max(1, Math.round(p.ayahCount * 4 / 60)); }
  function surahName(n){
    var s = Q.surahs[String(n)];
    return s ? s.name : ('سورة ' + n);
  }
  function surahType(n){
    var s = Q.surahs[String(n)];
    return s ? s.type : '';
  }

  /* ---------- مدخل الرئيسية ---------- */
  A.qsEntry = function(){
    var done = A.qsDone();
    return '<div class="wrap" style="margin-top:12px"><button class="qs-entry" data-go="qisas">' +
      '<div class="qs-e-top"><span class="qs-e-ic"><img src="qisas/qisas-icon.svg" alt="" width="44" height="44" decoding="async"></span>' +
      '<span class="qs-e-tx"><b>قصص الأنبياء</b><span>رحلة إيمانية بين آيات القرآن الكريم</span></span>' +
      '<span class="qs-e-badge">قسم جديد</span></div>' +
      '<div class="qs-e-stats"><span>' + ar(Q.meta.count) + ' نبي</span><i></i><span>' + ar(Q.meta.ayahTotal) + ' آية</span><i></i>' +
      '<span>' + (done ? 'أكملت ' + ar(done) : 'يعمل بدون إنترنت') + '</span></div>' +
      '<span class="qs-e-cta">' + ico('book') + ' ادخل القسم</span>' +
      '</button></div>';
  };

  /* ---------- كارت نبي ---------- */
  function card(p, i){
    var pr = prog(p.id);
    var doneTag = pr.done ? '<span class="qs-done">' + ico('check') + ' مكتملة</span>' : '';
    return '<button class="qs-card" data-go="qstory/' + p.id + '" style="animation-delay:' + (i * 35) + 'ms">' +
      '<span class="qs-bg" style="background-image:url(qisas/' + p.art + '.svg)"></span>' +
      '<span class="qs-scrim"></span>' +
      '<span class="qs-in">' +
        '<span class="qs-num">' + ar(i + 1) + ' / ' + ar(Q.meta.count) + '</span>' +
        '<span class="qs-name">' + A.esc(p.name) + ' <small>' + A.esc(p.hon) + '</small></span>' +
        '<span class="qs-line">' + A.esc(p.line) + '</span>' +
        '<span class="qs-meta">' +
          '<span class="qs-tag">' + A.esc(p.role) + '</span>' +
          '<span class="qs-tag">' + ar(p.ayahCount) + ' آية</span>' +
          (pr.pct > 0 && !pr.done ? '<span class="qs-prog"><i style="width:' + pr.pct + '%"></i></span>' : '') +
          doneTag +
          '<span class="qs-read">' + (pr.pct > 0 && !pr.done ? 'أكمل القراءة' : 'اقرأ القصة') + ico('chevron') + '</span>' +
        '</span>' +
      '</span>' +
    '</button>';
  }

  function list(html){
    var el = document.getElementById('qsGrid');
    if(el) el.innerHTML = html;
  }

  function filtered(q, f){
    var out = [];
    var nq = q ? qn(q) : '';
    Q.prophets.forEach(function(p, i){
      var pr = prog(p.id);
      if(f === 'todo' && (pr.done || pr.pct > 0)) return;
      if(f === 'reading' && !(pr.pct > 0 && !pr.done)) return;
      if(f === 'done' && !pr.done) return;
      if(nq){
        var hay = qn(p.name + ' ' + p.role + ' ' + p.line + ' ' + p.hon);
        var hit = hay.indexOf(nq) > -1;
        if(!hit){
          for(var s=0; s<p.secs.length && !hit; s++){
            if(qn(p.secs[s].title).indexOf(nq) > -1) hit = true;
            else {
              for(var k=0;k<p.secs[s].ayahs.length && !hit;k++){
                if(qn(p.secs[s].ayahs[k].t).indexOf(nq) > -1) hit = true;
              }
            }
          }
        }
        if(!hit) return;
      }
      out.push({p:p, i:i});
    });
    return out;
  }

  function gridHtml(q, f){
    var rows = filtered(q, f);
    if(!rows.length) return '<div class="qs-empty">مفيش قصة بالبحث ده.<br>جرّب اسم نبي أو كلمة من الآيات.</div>';
    return rows.map(function(x){ return card(x.p, x.i); }).join('');
  }

  /* ---------- شاشة القسم ---------- */
  A.ROUTES.qisas = function(){
    var done = A.qsDone();
    var scenes = 0;
    Q.prophets.forEach(function(p){ scenes += p.secs.length; });
    var html =
      '<section class="qs-hero"><div class="qs-hero-in">' +
        '<div class="qs-hero-ic"><img src="qisas/qisas-icon.svg" alt="قصص الأنبياء" width="72" height="72" decoding="async"></div>' +
        '<h2>قصص الأنبياء</h2>' +
        '<p>' + A.esc(Q.meta.subtitle) + '</p>' +
        '<div class="qs-hr"></div>' +
        '<div class="qs-stats">' +
          '<div><b>' + ar(Q.meta.count) + '</b><span>نبي</span></div>' +
          '<div><b>' + ar(Q.meta.ayahTotal) + '</b><span>آية</span></div>' +
          '<div><b>' + ar(scenes) + '</b><span>موقف</span></div>' +
        '</div>' +
      '</div></section>' +
      '<div class="qs-tools">' +
        '<label class="qs-search">' + ico('search') + '<input id="qsQ" type="search" placeholder="ابحث باسم نبي أو كلمة من الآيات…" aria-label="بحث في قصص الأنبياء"></label>' +
      '</div>' +
      '<div class="qs-chips" id="qsChips">' +
        '<button class="qs-chip on" data-qsf="all">الكل</button>' +
        '<button class="qs-chip" data-qsf="todo">لسه ما بدأتش</button>' +
        '<button class="qs-chip" data-qsf="reading">قيد القراءة</button>' +
        '<button class="qs-chip" data-qsf="done">مكتملة</button>' +
      '</div>' +
      '<div class="qs-grid" id="qsGrid">' + gridHtml('', 'all') + '</div>' +
      '<div class="wrap" style="margin-bottom:26px"><div class="qs-foot">' +
        '<b>المصدر:</b> ' + A.esc(Q.meta.source) + '<br>' +
        'كل نص هنا آية من القرآن الكريم كما هي، مع اسم السورة ورقم الآية. ' +
        'مفيش تصوير للأنبياء ولا للملائكة: الخلفيات رموز طبيعية ومعمارية فقط.<br>' +
        'القسم يعمل بدون إنترنت بعد أول تحميل.' +
      '</div></div>';

    var top = '<button class="iconbtn" data-back aria-label="رجوع">' + ico('back') + '</button>' +
      '<div class="brand"><div style="min-width:0"><h1>قصص الأنبياء</h1><div class="tag">' + ar(Q.meta.count) + ' نبي · ' + ar(Q.meta.ayahTotal) + ' آية</div></div></div>' +
      '<button class="iconbtn" data-go="home" aria-label="الرئيسية">' + ico('home') + '</button>';

    return {top: top, html: html};
  };

  /* ---------- قارئ القصة ---------- */
  A.ROUTES.qstory = function(args){
    var p = byId(args[0]);
    if(!p) return null;
    var i = idxOf(p.id);
    var pr = prog(p.id);

    var body = '';
    p.secs.forEach(function(sec, si){
      body += '<section class="qs-sec" data-sec="' + si + '">';
      body += '<div class="qs-sec-h"><span class="dot"></span><span>' + A.esc(sec.title) + '</span><span class="ln"></span></div>';
      var lastS = null;
      sec.ayahs.forEach(function(a){
        if(a.s !== lastS){
          body += '<div class="qs-surah">سورة ' + A.esc(surahName(a.s)) + ' · ' + surahType(a.s) + '</div>';
          lastS = a.s;
        }
        body += '<p class="qs-ayah">' + A.esc(a.t) + '<span class="qs-an">' + ar(a.a) + '</span></p>';
      });
      body += '<div class="qs-sec-end"><i></i><span class="ln"></span><i></i></div>';
      body += '</section>';
    });

    var prev = i > 0 ? Q.prophets[i - 1] : null;
    var next = i < Q.prophets.length - 1 ? Q.prophets[i + 1] : null;

    var html =
      '<section class="qs-story-hero">' +
        '<div class="qs-sh-bg" style="background-image:url(qisas/' + p.art + '.svg)"></div>' +
        '<div class="qs-sh-in">' +
          '<h2>' + A.esc(p.name) + '<span class="qs-hon">' + A.esc(p.hon) + '</span></h2>' +
          '<div class="qs-role">' + A.esc(p.role) + '</div>' +
          '<p>' + A.esc(p.line) + '</p>' +
          '<div class="qs-sh-meta"><span><b>' + ar(p.ayahCount) + '</b> آية</span><span><b>' + ar(p.secs.length) + '</b> موقف</span><span>قراءة <b>' + ar(readMin(p)) + '</b> دقيقة</span></div>' +
        '</div>' +
      '</section>' +
      '<div class="qs-progress" id="qsProg"><i id="qsProgBar" style="width:' + (pr.pct || 0) + '%"></i></div>' +
      '<div class="qs-body" id="qsBody">' + body + '</div>' +
      '<div class="qs-actions">' +
        '<button class="qs-btn ' + (pr.done ? '' : 'gold') + '" data-act="qs-done" data-id="' + p.id + '">' + ico('check') + (pr.done ? 'تمت القراءة ✓' : 'تمت القراءة') + '</button>' +
        '<button class="qs-btn" data-act="qs-share" data-id="' + p.id + '">' + ico('share') + ' مشاركة</button>' +
      '</div>' +
      '<div class="qs-foot" style="margin-top:6px">' +
        '<b>تنبيه:</b> القصة معروضة بآيات القرآن الكريم وحدها، بترتيب المواقف، من غير أي تفاصيل من غير مصدر. ' +
        'الخلفية رسم رمزي للبيئة (طبيعة أو عمارة) ومفيش فيها أي تصوير لنبي أو مَلَك.<br>' +
        '<b>الرسم العثماني:</b> ' + A.esc(Q.meta.source) +
      '</div>' +
      '<div class="qs-nav">' +
        (prev ? '<a data-go="qstory/' + prev.id + '">' + ico('chevron') + ' ' + A.esc(prev.name) + '</a>' : '') +
        '<a data-go="qisas">' + ico('book') + ' كل القصص</a>' +
        (next ? '<a data-go="qstory/' + next.id + '">' + A.esc(next.name) + ' ' + ico('back') + '</a>' : '') +
      '</div>';

    var top = '<button class="iconbtn" data-back aria-label="رجوع">' + ico('back') + '</button>' +
      '<div class="brand"><div style="min-width:0"><h1>' + A.esc(p.name) + ' ' + A.esc(p.hon) + '</h1><div class="tag">' + A.esc(p.role) + '</div></div></div>' +
      '<button class="iconbtn" data-go="qisas" aria-label="كل القصص">' + ico('book') + '</button>';

    /* تقدّم القراءة مع التمرير */
    setTimeout(function(){ bindScroll(p.id); }, 0);
    return {top: top, html: html};
  };

  var _scrollHandler = null;
  var _lastSave = 0;
  function bindScroll(id){
    if(_scrollHandler){
      window.removeEventListener('scroll', _scrollHandler);
      _scrollHandler = null;
    }
    var body = document.getElementById('qsBody');
    var bar = document.getElementById('qsProgBar');
    if(!body) return;
    var base = prog(id).pct || 0;
    var max = base;
    _scrollHandler = function(){
      var top = body.getBoundingClientRect().top + window.scrollY;
      var h = body.offsetHeight;
      var vh = window.innerHeight;
      var seen = window.scrollY + vh - top;
      var pct = Math.max(0, Math.min(100, seen / Math.max(1, h) * 100));
      if(pct > max) max = pct;
      if(bar) bar.style.width = Math.round(max) + '%';
      var now = Date.now();
      if(now - _lastSave > 1200){
        _lastSave = now;
        setProg(id, max, max >= 96);
      }
    };
    window.addEventListener('scroll', _scrollHandler, {passive:true});
    _scrollHandler();
  }

  /* ---------- أحداث القسم ---------- */
  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-qsf],[data-act]');
    if(!t) return;
    if(t.hasAttribute('data-qsf')){
      var f = t.getAttribute('data-qsf');
      var chips = document.querySelectorAll('#qsChips .qs-chip');
      for(var i=0;i<chips.length;i++) chips[i].classList.toggle('on', chips[i]===t);
      var q = document.getElementById('qsQ');
      list(gridHtml(q ? q.value : '', f));
      return;
    }
    var act = t.getAttribute('data-act');
    if(act === 'qs-done'){
      var id = t.getAttribute('data-id');
      setProg(id, 100, true);
      t.classList.remove('gold');
      t.innerHTML = ico('check') + 'تمت القراءة ✓';
      A.toast('تم تسجيل إنك قرأت القصة');
      return;
    }
    if(act === 'qs-share'){
      var p = byId(t.getAttribute('data-id'));
      if(!p) return;
      var url = location.origin + location.pathname + '#/qstory/' + p.id;
      var txt = p.name + ' ' + p.hon + ' — ' + p.role + '\n' + url;
      if(navigator.share){ navigator.share({title: p.name, text: p.name + ' ' + p.hon, url: url}).catch(function(){}); }
      else if(navigator.clipboard){ navigator.clipboard.writeText(txt).then(function(){ A.toast('اتنسخ اللينك'); }).catch(function(){ A.toast(url); }); }
      else A.toast(url);
      return;
    }
  });

  document.addEventListener('input', function(e){
    if(e.target && e.target.id === 'qsQ'){
      var on = document.querySelector('#qsChips .qs-chip.on');
      list(gridHtml(e.target.value, on ? on.getAttribute('data-qsf') : 'all'));
    }
  });

  /* لما الصفحة تتغيّر، نشيل مستمع التمرير القديم */
  document.addEventListener('hisn:rendered', function(e){
    var r = e.detail && e.detail.route;
    if(r !== 'qstory' && _scrollHandler){
      window.removeEventListener('scroll', _scrollHandler);
      _scrollHandler = null;
    }
    var app = document.getElementById('app');
    if(app) app.classList.toggle('qs-mode', r === 'qisas' || r === 'qstory');
  });
})();
