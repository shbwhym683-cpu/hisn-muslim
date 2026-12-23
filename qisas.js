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
    return { pct: p && p.pct ? p.pct : 0, done: !!(p && p.done), ch: (p && typeof p.ch === 'number') ? p.ch : null };
  }
  function setProg(id, pct, done){
    var s = store();
    var cur = s[id] || {pct:0, done:false};
    s[id] = { pct: Math.max(cur.pct || 0, Math.min(100, Math.round(pct))), done: !!(cur.done || done), at: Date.now() };
    if(typeof cur.ch === 'number') s[id].ch = cur.ch;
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
          if(!hit && p.story){
            for(var c=0; c<p.story.length && !hit; c++){
              if(qn(p.story[c].t).indexOf(nq) > -1) hit = true;
              else {
                for(var q=0; q<(p.story[c].txt||[]).length && !hit; q++) if(qn(p.story[c].txt[q]).indexOf(nq) > -1) hit = true;
                for(var k2=0; k2<p.story[c].ay.length && !hit; k2++) if(qn(p.story[c].ay[k2].t).indexOf(nq) > -1) hit = true;
              }
            }
          }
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


  /* ---------- سرد القصة: فصول + دليل منبثق ---------- */
  function ayahBody(p){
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
    return body;
  }

  function numsLabel(nums){
    var a = nums.slice().sort(function(x,y){ return x-y; });
    if(a.length === 1) return ar(a[0]);
    var seq = true;
    for(var i=1;i<a.length;i++) if(a[i] !== a[i-1]+1){ seq = false; break; }
    if(seq) return ar(a[0]) + '–' + ar(a[a.length-1]);
    return a.map(function(n){ return ar(n); }).join('، ');
  }

  function evLabel(ay){
    var order = [], byS = {};
    ay.forEach(function(a){
      if(!byS[a.s]){ byS[a.s] = []; order.push(a.s); }
      byS[a.s].push(a.a);
    });
    if(order.length === 1){
      return 'سورة ' + surahName(order[0]) + ' ' + numsLabel(byS[order[0]]);
    }
    if(order.length <= 3){
      return order.map(function(s){ return 'سورة ' + surahName(s) + ' ' + numsLabel(byS[s]); }).join(' · ');
    }
    var first = order[0];
    return 'سورة ' + surahName(first) + ' ' + numsLabel(byS[first]) + ' · و' + ar(order.length - 1) + ' سورة أخرى';
  }

  function storyBody(p){
    var out = '';
    out += '<div class="qs-idx">' +
      '<button class="qs-idx-h" data-act="qs-idx">' + ico('book') + '<span>فهرس المواقف</span><b>' + ar(p.story.length) + ' موقف</b>' + ico('chevron') + '</button>' +
      '<div class="qs-idx-b" id="qsIdxB">' +
        p.story.map(function(c, i){
          return '<button class="qs-idx-i" data-act="qs-jump" data-ch="' + i + '"><i>' + ar(i+1) + '</i><span>' + A.esc(c.t) + '</span></button>';
        }).join('') +
      '</div></div>';

    p.story.forEach(function(c, i){
      out += '<section class="qs-chap" id="qch-' + i + '" data-ch="' + i + '">';
      out += '<div class="qs-chap-h"><span class="qs-chap-n"><i>' + ar(i+1) + '</i></span><h3>' + A.esc(c.t) + '</h3></div>';
      out += '<div class="qs-chap-tx">' + (c.txt || []).map(function(t){ return '<p class="qs-para">' + A.esc(t).replace(/\uFD3F([^\uFD3E]*)\uFD3E/g, '<span class="qs-q">\uFD3F$1\uFD3E</span>') + '</p>'; }).join('') + '</div>';
      if(c.src) out += '<div class="qs-src">' + ico('book') + '<span>المصدر: ' + A.esc(c.src) + '</span></div>';
      if(c.ay && c.ay.length){
        out += '<button class="qs-ev" data-act="qs-ev" data-ch="' + i + '">' +
          '<span class="qs-ev-ic">' + ico('book') + '</span>' +
          '<span class="qs-ev-tx"><b>الدليل من القرآن الكريم</b><i>' + A.esc(evLabel(c.ay)) + '</i></span>' +
          '<span class="qs-ev-n">' + ar(c.ay.length) + ' آية</span>' +
          '<span class="qs-ev-go">' + ico('chevron') + '</span>' +
        '</button>';
      }
      (c.hd || []).forEach(function(h, hi){
        out += '<button class="qs-ev qs-ev-had" data-act="qs-had" data-ch="' + i + '" data-hd="' + hi + '">' +
          '<span class="qs-ev-ic">' + ico('star') + '</span>' +
          '<span class="qs-ev-tx"><b>الدليل من السنة النبوية</b><i>' + A.esc(h.book) + ' · ' + A.esc(h.ref) + '</i></span>' +
          '<span class="qs-ev-go">' + ico('chevron') + '</span>' +
        '</button>';
      });
      out += '<div class="qs-cnav">' +
        (i > 0 ? '<button data-act="qs-jump" data-ch="' + (i-1) + '">' + ico('back') + '<span>الموقف السابق</span></button>' : '<span></span>') +
        (i < p.story.length-1 ? '<button data-act="qs-jump" data-ch="' + (i+1) + '"><span>الموقف التالي</span>' + ico('chevron') + '</button>' : '<span></span>') +
      '</div>';
      out += '</section>';
    });

    if(p.lessons && p.lessons.length){
      out += '<section class="qs-chap qs-lessons" id="qch-lessons">' +
        '<div class="qs-chap-h"><span class="qs-chap-n">' + ico('spark') + '</span><h3>دروس وعبر</h3></div>' +
        '<div class="qs-chap-tx">' + p.lessons.map(function(t){ return '<p class="qs-para qs-less">' + A.esc(t) + '</p>'; }).join('') + '</div>' +
      '</section>';
    }
    return out;
  }

  function openEvidence(p, ci){
    var c = p.story[ci];
    if(!c) return;
    var groups = [], byS = {};
    c.ay.forEach(function(a){
      if(!byS[a.s]){ byS[a.s] = []; groups.push(a.s); }
      byS[a.s].push(a);
    });
    var html = '<div class="qs-sheet">' +
      '<div class="qs-sheet-h"><span class="qs-sheet-ic">' + ico('book') + '</span>' +
        '<div><b>الدليل من القرآن الكريم</b><span>' + A.esc(c.t) + '</span></div>' +
        '<button class="qs-sheet-x" data-act="qs-close" aria-label="قفل">' + ico('close') + '</button></div>' +
      '<div class="qs-sheet-b">';
    groups.forEach(function(s){
      html += '<div class="qs-sheet-s">سورة ' + A.esc(surahName(s)) + ' · ' + A.esc(surahType(s)) + '</div>';
      byS[s].forEach(function(a){
        html += '<p class="qs-ayah qs-ayah-sheet">' + A.esc(a.t) + '<span class="qs-an">' + ar(a.a) + '</span></p>';
      });
    });
    if(c.why) html += '<div class="qs-why"><b>وجه الدلالة</b><span>' + A.esc(c.why) + '</span></div>';
    if(c.src) html += '<div class="qs-sheet-src">المصدر: ' + A.esc(c.src) + '</div>';
    html += '<button class="qs-sheet-btn" data-act="qs-close">قفل</button></div></div>';
    A.sheet(html);
  }

  function openHadith(p, ci, hi){
    var c = p.story[ci], h = c && c.hd && c.hd[hi];
    if(!h) return;
    var html = '<div class="qs-sheet">' +
      '<div class="qs-sheet-h"><span class="qs-sheet-ic">' + ico('star') + '</span>' +
        '<div><b>الدليل من السنة النبوية</b><span>' + A.esc(c.t) + '</span></div>' +
        '<button class="qs-sheet-x" data-act="qs-close" aria-label="قفل">' + ico('close') + '</button></div>' +
      '<div class="qs-sheet-b">' +
        '<p class="qs-had-tx">«' + A.esc(h.txt) + '»</p>' +
        '<div class="qs-had-m">' +
          '<div><b>الراوي</b><span>' + A.esc(h.narr) + '</span></div>' +
          '<div><b>الكتاب</b><span>' + A.esc(h.book) + '</span></div>' +
          '<div><b>الموضع</b><span>' + A.esc(h.ref) + '</span></div>' +
          (h.grade ? '<div><b>الدرجة</b><span>' + A.esc(h.grade) + '</span></div>' : '') +
        '</div>' +
        '<button class="qs-sheet-btn" data-act="qs-close">قفل</button>' +
      '</div></div>';
    A.sheet(html);
  }

  function jumpTo(ci){
    var el = document.getElementById('qch-' + ci);
    if(!el) return;
    var y = el.getBoundingClientRect().top + window.scrollY - 66;
    window.scrollTo({top: y, behavior: 'smooth'});
  }

  /* ---------- قارئ القصة ---------- */
  A.ROUTES.qstory = function(args){
    var p = byId(args[0]);
    if(!p) return null;
    A.qsCur = p;
    var i = idxOf(p.id);
    var pr = prog(p.id);

    var body = p.story ? storyBody(p) : ayahBody(p);

    var prev = i > 0 ? Q.prophets[i - 1] : null;
    var next = i < Q.prophets.length - 1 ? Q.prophets[i + 1] : null;

    var html =
      '<section class="qs-story-hero">' +
        '<div class="qs-sh-bg" style="background-image:url(qisas/' + p.art + '.svg)"></div>' +
        '<div class="qs-sh-in">' +
          '<h2>' + A.esc(p.name) + '<span class="qs-hon">' + A.esc(p.hon) + '</span></h2>' +
          '<div class="qs-role">' + A.esc(p.role) + '</div>' +
          '<p>' + A.esc(p.line) + '</p>' +
          '<div class="qs-sh-meta"><span><b>' + ar(p.story ? p.story.length : p.secs.length) + '</b> موقف</span><span><b>' + ar(p.ayahCount) + '</b> آية</span><span>قراءة <b>' + ar(readMin(p)) + '</b> دقيقة</span></div>' +
        '</div>' +
      '</section>' +
      '<div class="qs-progress" id="qsProg"><i id="qsProgBar" style="width:' + (pr.pct || 0) + '%"></i></div>' +
      (p.story && pr.ch ? '<div class="qs-resume"><button data-act="qs-jump" data-ch="' + pr.ch + '">' + ico('bookmark') + '<span>كمّل من: ' + A.esc(p.story[pr.ch] ? p.story[pr.ch].t : '') + '</span>' + ico('chevron') + '</button></div>' : '') +
      '<div class="qs-body" id="qsBody">' + body + '</div>' +
      '<div class="qs-actions">' +
        '<button class="qs-btn ' + (pr.done ? '' : 'gold') + '" data-act="qs-done" data-id="' + p.id + '">' + ico('check') + (pr.done ? 'تمت القراءة ✓' : 'تمت القراءة') + '</button>' +
        '<button class="qs-btn" data-act="qs-share" data-id="' + p.id + '">' + ico('share') + ' مشاركة</button>' +
      '</div>' +
      '<div class="qs-foot" style="margin-top:6px">' +
        (p.story
          ? '<b>المصادر:</b> الشرح مكتوب من كتب التفسير المعتمدة (تفسير ابن كثير، تفسير السعدي، جامع البيان للطبري) وكل موقف مذكور مصدره تحته. ' +
            'الآيات هي الدليل، وتفتح من زر «الدليل من القرآن الكريم» تحت كل موقف. الأحاديث من الصحيحين مع التخريج. ' +
            'مفيش تفاصيل من غير مصدر، ومفيش تصوير لنبي أو مَلَك.'
          : '<b>تنبيه:</b> القصة معروضة بآيات القرآن الكريم وحدها، بترتيب المواقف، من غير أي تفاصيل من غير مصدر. ' +
            'الخلفية رسم رمزي للبيئة (طبيعة أو عمارة) ومفيش فيها أي تصوير لنبي أو مَلَك.') + '<br>' +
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
    var curCh = -1;
    _scrollHandler = function(){
      var top = body.getBoundingClientRect().top + window.scrollY;
      var h = body.offsetHeight;
      var vh = window.innerHeight;
      var seen = window.scrollY + vh - top;
      var pct = Math.max(0, Math.min(100, seen / Math.max(1, h) * 100));
      if(pct > max) max = pct;
      if(bar) bar.style.width = Math.round(max) + '%';
      var now = Date.now();
      var secs = body.querySelectorAll('.qs-chap[data-ch]');
      var cur = -1;
      for(var i=0;i<secs.length;i++){
        var r = secs[i].getBoundingClientRect();
        if(r.top <= 120) cur = +secs[i].getAttribute('data-ch');
      }
      if(cur >= 0 && cur !== curCh) curCh = cur;
      if(now - _lastSave > 1200){
        _lastSave = now;
        setProg(id, max, max >= 96);
        if(cur >= 0){ var st = store(); if(st[id]){ st[id].ch = cur; A.save(); } }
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
    if(act === 'qs-ev'){
      if(A.qsCur && A.qsCur.story) openEvidence(A.qsCur, +t.getAttribute('data-ch'));
      return;
    }
    if(act === 'qs-had'){
      if(A.qsCur && A.qsCur.story) openHadith(A.qsCur, +t.getAttribute('data-ch'), +t.getAttribute('data-hd'));
      return;
    }
    if(act === 'qs-close'){ A.closeSheet(); return; }
    if(act === 'qs-jump'){ jumpTo(+t.getAttribute('data-ch')); return; }
    if(act === 'qs-idx'){
      var b = document.getElementById('qsIdxB');
      if(b) b.classList.toggle('on');
      t.classList.toggle('on');
      return;
    }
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
