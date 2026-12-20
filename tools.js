var H = A.H;
/* tasbih, search, favourites */
A.ROUTES.tasbih = function(){
  var T=A.S.tas, ar=A.ar, ico=A.ico;
  var list=H.tasbih.map(function(x){ return A.BY[x.c].items[x.i]; });
  var cur=list[T.dh]||list[0];
  var cnt=T.cur||0, target=T.target||33, pct=Math.min(100,Math.round(cnt/target*100));
  var C=2*Math.PI*52, off=C-(pct/100)*C;
  var chips=list.map(function(it,k){
    return '<button class="chip '+(k===T.dh?'on':'')+'" data-act="tas-dh" data-k="'+k+'">'+A.esc(it.t.slice(0,26))+'</button>';
  }).join('');
  var tg=[33,100,1000].map(function(n){ return '<button class="chip '+(n===target?'on':'')+'" data-act="tas-target" data-n="'+n+'">'+ar(n)+'</button>'; }).join('');
  return {top:A.topPage('المسبحة الإلكترونية','عدّادك اليومي للذكر'), html:
   '<div class="tasbih-wrap"><div class="tasbih" data-act="tas-tap">'+
     '<svg viewBox="0 0 120 120"><defs><linearGradient id="goldgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E8CF9C"/><stop offset="1" stop-color="#B98F3E"/></linearGradient></defs>'+
     '<circle class="bg" cx="60" cy="60" r="52"/><circle class="fg" cx="60" cy="60" r="52" stroke-dasharray="'+C+'" stroke-dashoffset="'+off+'"/></svg>'+
     '<div class="inner"><div class="n" id="tasn">'+ar(cnt)+'</div><div class="lbl">من '+ar(target)+'</div></div></div>'+
     '<button class="tapbtn" data-act="tas-tap">اضغط للتسبيح</button>'+
   '</div>'+
   '<div class="sec-title" style="margin:20px 18px 8px"><span>الذكر</span><span class="ln"></span></div>'+
   '<div class="chips">'+chips+'</div>'+
   '<div class="wrap"><div class="card" style="padding:12px 14px"><div class="src" style="font-size:.68em;color:var(--muted);line-height:1.8">'+A.esc(cur.t)+'<br><b style="color:var(--gold)">'+A.esc(cur.r||('حصن المسلم '+ar(cur.h)))+'</b></div></div></div>'+
   '<div class="sec-title" style="margin:18px 18px 8px"><span>الهدف</span><span class="ln"></span></div>'+
   '<div class="chips">'+tg+'</div>'+
   '<div class="statgrid" style="margin-top:16px"><div class="stat"><b>'+ar(T.total||0)+'</b><span>إجمالي التسبيح</span></div><div class="stat"><b>'+ar((T.day&&T.day[A.tk()])||0)+'</b><span>اليوم</span></div><div class="stat"><b>'+ar(A.streak())+'</b><span>يوم متتالي</span></div></div>'+
   '<div class="wrap" style="display:flex;gap:10px;margin-top:16px"><button class="btn ghost" style="flex:1;justify-content:center" data-act="tas-reset">تصفير العداد</button><button class="btn ghost" style="flex:1;justify-content:center" data-go="prog">سجل التسبيح</button></div>'+
   '<div class="footnote">العدّاد يعمل بدون إنترنت ويُحفظ على جهازك.</div>'
  };
};

A.ROUTES.search = function(){
  var ico=A.ico;
  var chips=H.topics.map(function(t){ return '<button class="chip" data-act="q" data-q="'+A.esc(t.kw[0])+'">'+ico(t.icon)+' '+A.esc(t.title)+'</button>'; }).join('');
  return {top:A.topPage('البحث الذكي','بالحالة أو الكلمة أو المعنى'), html:
    '<div class="searchbar">'+ico('search')+'<input id="q" type="search" placeholder="مثال: مهموم، مش قادر أنام، محتاج رزق" aria-label="ابحث"></div>'+
    '<div class="chips" style="margin-top:8px">'+chips+'</div>'+
    '<div id="results"></div>'+
    '<div class="footnote">البحث يعمل داخل جهازك على نصوص الأذكار وأبوابها، بدون إنترنت.<br>النتائج اقتراحات للذكر وليست فتوى.</div>'
  };
};
A.search = function(q){
  var nq=A.nz(q);
  if(!nq) return {topics:[],items:[]};
  var toks=nq.split(' ').filter(function(x){ return x.length>1; });
  var topics=H.topics.map(function(t){
    var s=0;
    t.kw.forEach(function(k){ var nk=A.nz(k); if(nq.indexOf(nk)>-1||nk.indexOf(nq)>-1&&nq.length>2) s+=6; });
    toks.forEach(function(tk){ t.kw.forEach(function(k){ if(A.nz(k).indexOf(tk)>-1) s+=2; }); });
    return {t:t,s:s};
  }).filter(function(x){ return x.s>0; }).sort(function(a,b){ return b.s-a.s; }).slice(0,4);
  var seen={}, items=[];
  A.ALL.forEach(function(it){
    var nt=A.nz(it.t), ntt=A.nz(A.BY[it.c].title), s=0;
    toks.forEach(function(tk){
      if(ntt.indexOf(tk)>-1) s+=4;
      if(nt.indexOf(tk)>-1) s+=3;
    });
    if(s>0){ var id=A.idOf(it); if(!seen[id]){ seen[id]=1; items.push({it:it,s:s}); } }
  });
  topics.forEach(function(x){
    x.t.chapters.slice(0,6).forEach(function(cid){
      var ch=A.BY[cid]; if(!ch) return;
      ch.items.slice(0,2).forEach(function(it){
        var id=A.idOf(it);
        if(!seen[id]){ seen[id]=1; items.push({it:it,s:5}); }
      });
    });
  });
  items.sort(function(a,b){ return b.s-a.s; });
  return {topics:topics,items:items.slice(0,30)};
};

A.ROUTES.fav = function(){
  var list=A.S.fav.map(function(id){
    var jj=(window.A.jbById?A.jbById(id):null);
    if(jj) return {j:jj,id:id};
    var p=id.split(':'); var c=A.BY[+p[0]]; if(!c) return null; var it=c.items[+p[1]]; if(!it) return null;
    return {c:c,it:it,id:id};
  }).filter(Boolean);
  var html;
  if(!list.length){
    html='<div class="empty"><div class="big">'+A.ico('bookmark')+'</div>لا يوجد محفوظ بعد.<br>اضغط «حفظ» في أي ذكر ليظهر هنا.</div>'+
      '<div class="wrap" style="text-align:center"><button class="btn" data-go="library">تصفّح المكتبة</button></div>';
  } else {
    html='<div class="sec-title" style="margin:6px 18px 10px"><span>'+A.ar(list.length)+' محفوظ</span><span class="ln"></span></div><div class="list">'+
      list.map(function(x){
        if(x.j) return '<div class="row"><button class="row" style="padding:0;border:0;flex:1" data-go="jitem/'+x.j.id+'"><span class="ic">'+A.ico('star')+'</span><span class="tx"><b>'+A.esc(x.j.title)+'</b><span>جبال الحسنات · '+A.esc(x.j.book)+' '+A.esc(x.j.number)+'</span></span></button><button class="tool" style="flex:0 0 auto;padding:8px" data-act="jb-fav" data-id="'+x.j.id+'" aria-label="إزالة">'+A.ico('trash')+'</button></div>';
        return '<div class="row"><button class="row" style="padding:0;border:0;flex:1" data-go="d/'+x.c.id+'/'+x.it.i+'"><span class="ic">'+A.ico('bookmark')+'</span><span class="tx"><b>'+A.esc(x.c.title)+'</b><span>'+A.esc(x.it.t.slice(0,60))+'…</span></span></button><button class="tool" style="flex:0 0 auto;padding:8px" data-act="unfav" data-id="'+x.id+'" aria-label="إزالة">'+A.ico('trash')+'</button></div>';
      }).join('')+'</div>';
  }
  return {top:A.topPage('المفضلة','أذكارك المحفوظة'), html:html};
};
