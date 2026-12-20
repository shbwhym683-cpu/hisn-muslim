/* جبال الحسنات — قسم الأذكار والأحاديث بأجورها الثابتة
   البيانات في jibal-data.js وكلها موثّقة على sunnah.com / القرآن الكريم. */
(function(){
  var J = window.JIBAL || {items:[],categories:[],meta:{}};
  var A = window.A;
  if(!A) return;
  var ar=A.ar, ico=A.ico;

  /* ---------- store ---------- */
  A.jbStore = function(){
    var s=A.S;
    if(!s.fav) s.fav=[];
    if(!s.jcnt) s.jcnt={};
    if(!s.jdone) s.jdone={};
    if(!s.jf) s.jf='all';
    return s;
  };
  A.jbStore();

  A.jbById = function(id){
    for(var i=0;i<J.items.length;i++){ if(J.items[i].id===id) return J.items[i]; }
    return null;
  };
  A.jbCat = function(id){
    for(var i=0;i<J.categories.length;i++){ if(J.categories[i].id===id) return J.categories[i]; }
    return null;
  };
  A.jbOfCat = function(cid){ return J.items.filter(function(x){ return x.cat===cid; }); };
  A.jbFav = function(id){ return A.S.fav.indexOf(id)>-1; };
  A.jbDoneN = function(){ var n=0; J.items.forEach(function(x){ if(A.S.jdone[x.id]) n++; }); return n; };

  /* تطبيع الأرقام: عربي-هندي ↔ لاتيني، عشان البحث بـ5088 أو ٥٠٨٨ يوصل لنفس الحديث */
  var dz=function(s){
    return String(s==null?'':s)
      .replace(/[٠-٩]/g,function(d){ return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); })
      .replace(/[۰-۹]/g,function(d){ return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)); });
  };

  A.jbMatch = function(x,q){
    if(!q) return true;
    var nq=A.nz(dz(q));
    if(!nq) return true;
    var toks=nq.split(' ').filter(function(t){ return t.length>1; });
    var hay=A.nz(dz([x.title,x.text,x.reward,x.narrator,x.book,x.number,x.explain,x.full].join(' ')));
    for(var i=0;i<toks.length;i++){ if(hay.indexOf(toks[i])<0) return false; }
    return true;
  };
  A.jbFind = function(q){ return J.items.filter(function(x){ return A.jbMatch(x,q); }).slice(0,5); };
  A.jbFiltered = function(){
    var f=A.S.jf||'all';
    return J.items.filter(function(x){
      if(f==='sahih') return /صحيح/.test(x.grade);
      if(f==='hasan') return /حسن/.test(x.grade);
      if(f==='quran') return x.grade==='قرآني';
      if(f==='fav') return A.jbFav(x.id);
      return true;
    });
  };

  /* ---------- cards ---------- */
  function countChip(x){
    if(!x.count) return '<span class="jb-chip">'+A.esc(x.countNote||'بغير عدد')+'</span>';
    return '<span class="jb-chip jb-chip-n">'+ar(x.count)+' مرة</span>';
  }
  A.jbCard = function(x){
    var done=A.S.jdone[x.id];
    return '<button class="jb-card'+(done?' done':'')+'" data-go="jitem/'+x.id+'">'+
      '<span class="jb-ct">'+A.esc(x.title)+(done?' <i class="jb-tick">✓</i>':'')+'</span>'+
      '<span class="jb-cx">'+A.body(x.text.length>150?x.text.slice(0,150)+'…':x.text)+'</span>'+
      '<span class="jb-cr">'+A.esc(x.reward.length>140?x.reward.slice(0,140)+'…':x.reward)+'</span>'+
      '<span class="jb-cm">'+countChip(x)+'<span class="jb-chip">'+A.esc(x.book)+' '+A.esc(x.number)+'</span></span>'+
    '</button>';
  };
  A.jbList = function(list,empty){
    if(!list.length) return '<div class="empty">'+(empty||'مفيش نتيجة هنا.')+'</div>';
    return '<div class="jb-list">'+list.map(A.jbCard).join('')+'</div>';
  };

  /* ---------- section ---------- */
  A.ROUTES.jibal = function(){
    var f=A.S.jf||'all';
    var filters=[['all','الكل'],['sahih','صحيح'],['hasan','حسن'],['quran','قرآني'],['fav','محفوظ']];
    var chips=filters.map(function(c){
      return '<button class="chip '+(f===c[0]?'on':'')+'" data-act="jb-filter" data-v="'+c[0]+'">'+c[1]+'</button>';
    }).join('');
    var cats=J.categories.map(function(c){
      return '<button class="jb-cat" data-go="jcat/'+c.id+'"><span class="jb-cic">'+ico(c.icon)+'</span>'+
        '<span class="jb-cn">'+A.esc(c.title)+'</span><span class="jb-cc">'+ar(A.jbOfCat(c.id).length)+' ذكر</span></button>';
    }).join('');
    return {top:A.topPage('جبال الحسنات','أذكارٌ وأحاديث بأجورها الثابتة'), html:
      '<div class="jb-hero">'+
        '<div class="jb-h1">'+ico('star')+'<span>جبال الحسنات</span></div>'+
        '<div class="jb-h2">أذكارٌ وأحاديثُ صحيحة، مكتوبٌ معها الأجر الذي ورد في الحديث نفسه، بمصدره ورقمه.</div>'+
        '<div class="jb-h3"><span>'+ar(J.items.length)+' ذكرًا وحديثًا</span><span class="jb-dot"></span><span>'+ar(J.categories.length)+' أقسام</span><span class="jb-dot"></span><span>'+ar(A.jbDoneN())+' أتممتها</span></div>'+
      '</div>'+
      '<div class="searchbar" style="margin-top:14px">'+ico('search')+'<input id="jbq" type="search" placeholder="ابحث في النص أو الأجر أو المصدر…" aria-label="بحث في جبال الحسنات"></div>'+
      '<div class="chips" style="margin-top:10px">'+chips+'</div>'+
      '<div class="sec-title" style="margin:18px 18px 10px"><span>الأقسام</span><span class="ln"></span></div>'+
      '<div class="jb-grid">'+cats+'</div>'+
      '<div class="sec-title" style="margin:20px 18px 10px"><span>الأذكار والأحاديث</span><span class="ln"></span></div>'+
      '<div id="jblist">'+A.jbList(A.jbFiltered())+'</div>'+
      '<div class="footnote">كل ذكر هنا اتشاف على مصدره ورقمه واحدًا واحدًا قبل النشر.<br>المراجعة الأخيرة: '+A.esc(J.meta.verified||'')+' — والعدّاد أداةٌ لضبط العدد، والأجر عند الله وحده.</div>'
    };
  };

  A.ROUTES.jcat = function(args){
    var c=A.jbCat(+args[0]);
    if(!c) return null;
    var list=A.jbOfCat(c.id);
    return {top:A.topPage(c.title,A.ar(list.length)+' ذكر'), html:
      '<div class="jb-chead">'+ico(c.icon)+'<div><b>'+A.esc(c.title)+'</b><span>'+A.esc(c.sub||'')+'</span></div></div>'+
      A.jbList(list)+
      '<div class="footnote">'+A.esc(J.meta.note||'')+'</div>'
    };
  };

  /* ---------- item ---------- */
  A.ROUTES.jitem = function(args){
    var x=A.jbById(args[0]);
    if(!x) return null;
    var cnt=A.S.jcnt[x.id]||0, target=x.count||0;
    var pct=target?Math.min(100,Math.round(cnt/target*100)):0;
    var done=!!A.S.jdone[x.id], fav=A.jbFav(x.id);
    var sib=A.jbOfCat(x.cat), idx=-1;
    sib.forEach(function(y,i){ if(y.id===x.id) idx=i; });
    var prev=idx>0?sib[idx-1]:null, next=(idx>-1&&idx<sib.length-1)?sib[idx+1]:null;
    var C=2*Math.PI*54, off=C-(pct/100)*C;

    var counter =
      '<div class="jb-counter'+(done?' done':'')+'" id="jbCount" data-act="jb-tap" data-id="'+x.id+'">'+
        '<svg viewBox="0 0 124 124" aria-hidden="true"><circle class="bgr" cx="62" cy="62" r="54"/>'+
        (target?'<circle class="fgr" id="jbArc" cx="62" cy="62" r="54" stroke-dasharray="'+C+'" stroke-dashoffset="'+off+'"/>':'')+
        '</svg>'+
        '<div class="jb-cin"><div class="jb-big" id="jbNum">'+ar(cnt)+'</div><div class="jb-of">'+(target?'من '+ar(target):'بغير عدد محدَّد')+'</div></div>'+
        '<div class="jb-hint">'+(done?'تمّ العدد ✓ — تقبّل الله':'اضغط في أي مكان هنا للعدّ')+'</div>'+
      '</div>'+
      '<div class="wrap" style="display:flex;gap:10px;margin-top:12px">'+
        '<button class="btn ghost" style="flex:1;justify-content:center" data-act="jb-reset" data-id="'+x.id+'">تصفير العدّاد</button>'+
        '<button class="btn '+(done?'ghost':'gold')+'" style="flex:1;justify-content:center" data-act="jb-done" data-id="'+x.id+'">'+(done?'تم ✓':'تمّ الذكر')+'</button>'+
      '</div>'+
      (target?'':'<div class="wrap" style="margin-top:10px"><div class="card jb-nocount">'+ico('spark')+'<div>الحديث مطلقٌ بغير عدد محدَّد، فلا نضع عددًا من عندنا. العدّاد للضبط فقط، وكرّر ما شئت.</div></div></div>');

    return {top:A.topPage(x.title,'جبال الحسنات'), html:
      '<div class="wrap"><article class="jb-detail">'+
        '<div class="jb-dt">'+A.esc(x.title)+'</div>'+
        '<div class="jb-dtext">'+A.body(x.text)+'</div>'+
        (x.count?'<div class="jb-dcount">'+ar(x.count)+' مرة — '+A.esc(x.countNote)+'</div>':'<div class="jb-dcount">'+A.esc(x.countNote)+'</div>')+
        '<div class="jb-reward"><span class="jb-rl">'+ico('star')+' '+(x.grade==='قرآني'?'الأجر كما ورد في الآية':'الأجر كما ورد في الحديث')+'</span><div>'+A.esc(x.reward)+'</div></div>'+
        '<div class="jb-meta">'+
          (x.narrator?'<div class="jb-mrow"><span>الراوي</span><b>'+A.esc(x.narrator)+'</b></div>':'')+
          '<div class="jb-mrow"><span>المصدر</span><b>'+A.esc(x.book)+' — رقم '+A.esc(x.number)+'</b></div>'+
          '<div class="jb-mrow"><span>الحكم</span><b>'+A.esc(x.grade)+'</b></div>'+
          '<div class="jb-mrow"><span>المراجعة</span><b>موثّق — '+A.esc(x.lastVerificationDate||'')+'</b></div>'+
        '</div>'+
        '<a class="jb-link" href="'+A.esc(x.url)+'" target="_blank" rel="noopener">'+ico('book')+' الصفحة على sunnah.com</a>'+
        '<div class="jb-explain"><b>المعنى باختصار</b><div>'+A.esc(x.explain)+'</div></div>'+
        '<details class="jb-full"><summary>نص الحديث كاملًا كما في المصدر</summary><div>'+A.esc(x.full)+'</div></details>'+
        '<div class="jb-acts">'+
          '<button class="tool" data-act="jb-go-count" data-id="'+x.id+'">'+ico('counter')+'<span>ابدأ العدّ</span></button>'+
          '<button class="tool '+(fav?'on':'')+'" data-act="jb-fav" data-id="'+x.id+'">'+ico('bookmark')+'<span>'+(fav?'محفوظ':'حفظ')+'</span></button>'+
          '<button class="tool" data-act="jb-copy" data-id="'+x.id+'">'+ico('copy')+'<span>نسخ</span></button>'+
          '<button class="tool" data-act="jb-share" data-id="'+x.id+'">'+ico('share')+'<span>مشاركة</span></button>'+
        '</div>'+
      '</article></div>'+
      counter+
      '<div class="wrap" style="display:flex;gap:10px;margin-top:12px">'+
        '<button class="btn ghost" style="flex:1;justify-content:center" '+(prev?'data-go="jitem/'+prev.id+'"':'disabled style="flex:1;justify-content:center;opacity:.4"')+'>'+ico('chevron')+' السابق</button>'+
        '<button class="btn ghost" style="flex:1;justify-content:center" '+(next?'data-go="jitem/'+next.id+'"':'disabled style="flex:1;justify-content:center;opacity:.4"')+'>التالي '+ico('back')+'</button>'+
      '</div>'+
      '<div class="footnote">العدّاد لتضبط العدد الذي ورد في الحديث، وليس قياسًا للأجر؛ والأجر عند الله وحده يُضاعفه لمن يشاء.</div>'
    };
  };

  /* ---------- search ---------- */
  A.jbSearch = function(q){
    var box=document.getElementById('jblist'); if(!box) return;
    var list=A.jbFiltered().filter(function(x){ return A.jbMatch(x,q); });
    box.innerHTML=A.jbList(list,'مفيش ذكر مطابق للكلمة دي.');
  };

  /* ---------- actions ---------- */
  A.jbTap = function(id){
    var x=A.jbById(id); if(!x) return;
    var S=A.S, target=x.count||0;
    S.jcnt[id]=(S.jcnt[id]||0)+1;
    A.vibrate(10);
    var el=document.getElementById('jbNum'), arc=document.getElementById('jbArc');
    if(el) el.textContent=ar(S.jcnt[id]);
    if(arc && target){
      var pct=Math.min(100,Math.round(S.jcnt[id]/target*100)), C=2*Math.PI*54;
      arc.setAttribute('stroke-dashoffset',String(C-(pct/100)*C));
    }
    if(target && S.jcnt[id]>=target && !S.jdone[id]){
      S.jdone[id]=true; A.vibrate([20,40,20]);
      var box=document.getElementById('jbCount'); if(box) box.classList.add('done');
      A.toast('تمّ العدد ✓');
      A.save();
      setTimeout(function(){ A.render(); },520);
      return;
    }
    A.save();
  };
  A.jbText = function(x){
    return x.text+' — '+x.reward+' ('+x.book+' '+x.number+'، '+x.grade+')';
  };

  document.addEventListener('click',function(e){
    var t=e.target.closest('[data-act]'); if(!t) return;
    var act=t.getAttribute('data-act'), id=t.getAttribute('data-id');
    if(act.indexOf('jb-')!==0) return;
    var S=A.S;
    if(act==='jb-filter'){ S.jf=t.getAttribute('data-v'); A.save(); A.render(); return; }
    if(act==='jb-tap'){ A.jbTap(id); return; }
    if(act==='jb-reset'){ S.jcnt[id]=0; S.jdone[id]=false; A.save(); A.render(); A.toast('تم تصفير العدّاد'); return; }
    if(act==='jb-done'){
      S.jdone[id]=!S.jdone[id];
      if(S.jdone[id]){ var td=A.today(); td.d=(td.d||0)+1; if(!S.jcnt[id]) S.jcnt[id]=A.jbById(id).count||0; }
      A.save(); A.render(); A.toast(S.jdone[id]?'تمّ الذكر ✓':'أُلغي الإتمام'); return;
    }
    if(act==='jb-fav'){
      var i=S.fav.indexOf(id);
      if(i>-1){ S.fav.splice(i,1); A.toast('أُزيل من المفضلة'); } else { S.fav.unshift(id); A.toast('أُضيف إلى المفضلة'); }
      A.save(); A.render(); return;
    }
    if(act==='jb-copy'){ var x=A.jbById(id); if(x) A.copy(A.jbText(x)); return; }
    if(act==='jb-share'){
      var y=A.jbById(id); if(!y) return;
      if(navigator.share){ navigator.share({title:'جبال الحسنات',text:A.jbText(y)}).catch(function(){}); }
      else A.copy(A.jbText(y));
      return;
    }
    if(act==='jb-go-count'){
      var box=document.getElementById('jbCount');
      if(box){ box.scrollIntoView({behavior:'smooth',block:'center'}); A.jbTap(id); }
      return;
    }
  });

  document.addEventListener('input',function(e){
    if(e.target && e.target.id==='jbq'){ A.jbSearch(e.target.value); }
  });
})();
