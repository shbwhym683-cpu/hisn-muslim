var H = A.H;
/* library, category, chapter, dhikr */
A.ROUTES.library = function(){
  var ico=A.ico, ar=A.ar;
  var rows=H.categories.map(function(c,ci){
    var chn=c.branches.reduce(function(n,b){ return n+b.chapters.length; },0);
    return '<button class="row" data-go="cat/'+ci+'"><span class="ic">'+ico(c.icon)+'</span><span class="tx"><b>'+A.esc(c.title)+'</b><span>'+ar(c.branches.length)+' فرع · '+ar(chn)+' باب</span></span><span class="go">'+ico('chevron')+'</span></button>';
  }).join('');
  return {top:A.topPage('مكتبة الأذكار','٩ أقسام · '+ar(A.CH.length)+' باب'), html:
    '<div class="searchbar">'+ico('search')+'<input id="libq" type="search" placeholder="ابحث باسم الذكر أو الباب…" aria-label="بحث في المكتبة"></div>'+
    '<div class="wrap" style="margin-top:12px"><button class="qs-entry" data-go="qisas" style="margin-bottom:12px"><span class="qs-e-top"><span class="qs-e-ic"><img src="qisas/qisas-icon.svg" alt="" width="44" height="44" decoding="async"></span><span class="qs-e-tx"><b>قصص الأنبياء</b><span>رحلة إيمانية بين آيات القرآن الكريم</span></span></span><span class="qs-e-stats"><span>'+ar(A.QISAS?A.QISAS.meta.count:19)+' نبي</span><i></i><span>آيات بمصادرها</span></span></button><button class="jb-banner" data-go="jibal"><span class="jb-bn-ic">'+ico('star')+'</span><span class="jb-bn-tx"><b>جبال الحسنات</b><span>أذكارٌ وأحاديث بأجورها الثابتة في الصحيح</span></span><span class="jb-bn-go">'+ico('chevron')+'</span></button></div>'+
    '<div class="sec-title" style="margin:14px 18px 10px"><span>الأقسام</span><span class="ln"></span></div>'+
    '<div class="list" id="liblist">'+rows+'</div>'+
    '<div id="libresults"></div>'+
    '<div class="footnote">كل ذكر معروض بمصدره وتخريجه من حواشي الكتاب.</div>'
  };
};
A.ROUTES.cat = function(args){
  var ci=+args[0], c=H.categories[ci];
  if(!c) return null;
  var html='<div class="sec-title" style="margin:6px 18px 8px"><span>'+A.esc(c.title)+'</span><span class="ln"></span></div>';
  c.branches.forEach(function(b,bi){
    html+='<div class="branchhead">'+A.esc(b.title)+'<span>'+A.ar(b.chapters.length)+'</span></div><div class="list" style="margin:0 18px 14px">';
    b.chapters.forEach(function(id){
      var ch=A.BY[id]; if(!ch) return;
      var done=A.chapDone(ch);
      html+='<button class="row" data-go="ch/'+id+'"><span class="ic">'+A.ico('book')+'</span><span class="tx"><b>'+A.esc(ch.title)+'</b><span>'+A.ar(ch.items.length)+' ذكر · '+A.ar(done)+' مكتمل</span></span>'+(done?'<span class="cnt">'+A.ico('check')+'</span>':'<span class="go">'+A.ico('chevron')+'</span>')+'</button>';
    });
    html+='</div>';
  });
  return {top:A.topPage(c.title,'من مكتبة حصن المسلم'), html:html};
};
A.ROUTES.ch = function(args){
  var id=+args[0], c=A.BY[id];
  if(!c) return null;
  var done=A.chapDone(c), pct=Math.round(done/c.items.length*100);
  var rec0=(A.AU&&A.AU.reciter)?A.AU.reciter():'dur';
  var rows=c.items.map(function(it,k){
    var d=!!A.S.done[A.idOf(it)];
    var clip=(A.AU&&A.AU.hasClip)?A.AU.hasClip(rec0,c.id,k):false;
    var au=(A.AU&&A.AU.hasAudio)?A.AU.hasAudio(rec0,c.id):false;
    var pbtn=clip?'<button class="rplay" data-act="au-play" data-rec="'+rec0+'" data-ch="'+c.id+'" data-i="'+k+'" aria-label="استماع للذكر">'+A.ico('play')+'</button>':'';
    return '<div class="rwrap"><button class="row" data-go="d/'+c.id+'/'+k+'"><span class="ic" style="'+(d?'background:var(--gold-3);border-color:var(--gold-2)':'')+'">'+(d?A.ico('check'):A.ar(k+1))+'</span><span class="tx"><b style="white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">'+A.esc(it.t.slice(0,110))+'</b><span>'+(it.r?A.esc(it.r.slice(0,52)):'حصن المسلم '+A.ar(it.h))+'</span></span><span class="go">'+A.ico('chevron')+'</span></button>'+
      pbtn+'</div>';
  }).join('');
  return {top:A.topPage(c.title,A.ar(c.items.length)+' ذكر'), html:
    '<div class="wrap" style="margin-top:4px"><div class="card" style="padding:12px 14px;display:flex;align-items:center;gap:10px">'+
      '<div style="flex:1"><div style="font-size:.72em;color:var(--muted)">أكملت '+A.ar(done)+' من '+A.ar(c.items.length)+'</div>'+
      '<div style="height:6px;border-radius:6px;background:var(--line);margin-top:6px;overflow:hidden"><i style="display:block;height:100%;width:'+pct+'%;background:linear-gradient(90deg,var(--gold-2),var(--gold))"></i></div></div>'+
      '<div style="font-weight:700;color:var(--emerald)">'+A.ar(pct)+'٪</div></div></div>'+
    (A.auCard?A.auCard(id):'')+
    '<div class="list" style="margin-top:14px">'+rows+'</div>'+
    '<div class="footnote">المصادر من حواشي «حصن المسلم»؛ رقم الذكر كما في الكتاب.</div>'
  };
};
A.ROUTES.d = function(args){
  var c=A.BY[+args[0]]; var i=+args[1];
  if(!c||!c.items[i]) return null;
  var it=c.items[i], id=A.idOf(it);
  A.S.last={c:c.id,i:i}; A.save();
  var rec=(A.AU&&A.AU.reciter)?A.AU.reciter():'dur';
  var itemTools=(A.auItemTools?A.auItemTools(rec,c.id,i):'');
  var itemNote=(A.auItemNote?A.auItemNote(rec,c.id,i):'');
  var cnt=A.S.cnt[id]||0, target=it.n||1, pct=Math.min(100,Math.round(cnt/target*100));
  var isFav=A.favHas(it), isDone=!!A.S.done[id];
  var prev=i>0?i-1:null, next=i<c.items.length-1?i+1:null;
  var dots=c.items.map(function(_,k){ return '<i class="'+(k===i?'on':'')+(A.S.done[c.id+':'+k]?' done':'')+'"></i>'; }).join('');
  var toolsHtml='<div class="tools">'+
        (itemNote?'':itemTools)+
        (itemNote||!(A.AU&&A.AU.hasAudio&&A.AU.hasAudio(rec,c.id)&&(c.items.length>1||!itemTools))?'':'<button class="tool" data-act="au-play" data-rec="'+rec+'" data-ch="'+c.id+'">'+A.ico('play')+'<span>'+(c.items.length>1?'سماع الباب':'استماع')+'</span></button>')+
        '<button class="tool '+(isFav?'on':'')+'" data-act="fav" data-id="'+id+'">'+A.ico('bookmark')+'<span>'+(isFav?'محفوظ':'حفظ')+'</span></button>'+
        '<button class="tool" data-act="copy" data-id="'+id+'">'+A.ico('copy')+'<span>نسخ</span></button>'+
        '<button class="tool" data-act="share" data-id="'+id+'">'+A.ico('share')+'<span>مشاركة</span></button>'+
      '</div>';
  var metaHtml='<div class="rule"></div>'+
      '<div class="src">المصدر: '+A.srcLine(it)+'</div>'+
      (itemNote?'<div class="src" style="color:var(--muted);margin-top:4px">الصوت: '+A.esc(itemNote)+'، فمفيش استماع منفرد للذكر ده.</div>':'')+
      (it.note?'<div class="src" style="color:var(--gold);margin-top:4px">هذا إرشاد من الباب وليس نص ذكر.</div>':'')+
      toolsHtml;
  /* الذكر اللي فيه أكتر من سورة (السور الثلاث): كارت لكل سورة وترقيم آيات
     بيبدأ من جديد في كل سورة. النص جاي جاهز مقسّم من split.js زي ما هو. */
  var cardHtml;
  if(it.q && it.q.length){
    cardHtml=it.q.map(function(su,k){
      var verses=su.v.map(function(v,n){
        return '<span class="q">'+A.esc(v)+'</span><span class="vnum">'+A.ar(n+1)+'</span>';
      }).join(' ');
      return '<article class="dhikr qsurah">'+(k===0?'<span class="num">'+A.ar(i+1)+'</span>':'')+
        '<div class="qname">'+A.esc(su.name)+'</div>'+
        '<div class="body"><span class="basm">'+A.esc(it.b)+'</span> '+verses+'</div>'+
      '</article>';
    }).join('')+'<div class="qmeta">'+metaHtml+'</div>';
  }else{
    cardHtml='<article class="dhikr"><span class="num">'+A.ar(i+1)+'</span>'+
      '<div class="body">'+A.body(it.t)+'</div>'+metaHtml+
    '</article>';
  }
  return {top:A.topPage(c.title,A.ar(i+1)+' من '+A.ar(c.items.length)), html:
    '<div class="dots">'+dots+'</div>'+
    '<div class="wrap">'+cardHtml+'</div>'+
    '<div class="counter" id="counterBox" data-act="tap" data-id="'+id+'">'+
      '<div class="big" id="cntv">'+A.ar(cnt)+'</div>'+
      '<div class="of">من '+A.ar(target)+' — اضغط للتسبيح</div>'+
      '<div class="ring"><i id="cntbar" style="width:'+pct+'%"></i></div>'+
      '<div class="hint">'+(isDone?'تم إتمام هذا الذكر اليوم ✓':'اضغط في أي مكان هنا لعدّ الذكر')+'</div>'+
    '</div>'+
    '<div class="wrap" style="display:flex;gap:10px;margin-top:14px">'+
      '<button class="btn ghost" style="flex:1;justify-content:center" data-act="reset1" data-id="'+id+'">تصفير العداد</button>'+
      '<button class="btn '+(isDone?'ghost':'gold')+'" style="flex:1;justify-content:center" data-act="done" data-id="'+id+'">'+(isDone?'تم ✓':'تمّ الذكر')+'</button>'+
    '</div>'+
    '<div class="wrap" style="display:flex;gap:10px;margin-top:10px;margin-bottom:8px">'+
      '<button class="btn ghost" style="flex:1;justify-content:center'+(prev===null?';opacity:.4':'')+'" '+(prev===null?'disabled':'data-go="d/'+c.id+'/'+prev+'"')+'>'+A.ico('chevron')+' السابق</button>'+
      '<button class="btn ghost" style="flex:1;justify-content:center'+(next===null?';opacity:.4':'')+'" '+(next===null?'disabled':'data-go="d/'+c.id+'/'+next+'"')+'>التالي '+A.ico('back')+'</button>'+
    '</div>'
  };
};
