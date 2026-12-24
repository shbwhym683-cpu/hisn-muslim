var H = A.H;
/* home */
A.ROUTES.home = function(){
  var S=A.S, ar=A.ar, ico=A.ico;
  var d=new Date(); var doy=Math.floor((d-new Date(d.getFullYear(),0,0))/86400000);
  var pool=A.ALL.filter(function(it){ var t=it.t.replace(/[^\u0621-\u064A ]/g,'').trim(); return !it.note && t.length>45 && t.length<240; });
  var dod=pool[doy%pool.length];
  var q=[{t:'الصباح',c:27,ic:'sunrise'},{t:'المساء',c:133,ic:'sunset'},{t:'الصلاة',c:25,ic:'prayer'},{t:'النوم',c:28,ic:'bed'}];
  var quick=q.map(function(x){
    var c=A.BY[x.c]; var done=A.chapDone(c); var pct=Math.round(done/c.items.length*100);
    return '<button class="qtile" data-go="ch/'+x.c+'"><span class="ic">'+ico(x.ic)+'</span><span class="lb">'+x.t+'</span><span class="pg">'+ar(done)+'/'+ar(c.items.length)+'</span><span class="bar"><i style="width:'+pct+'%"></i></span></button>';
  }).join('');
  var lastCard='';
  if(S.last && A.BY[S.last.c]){
    var lc=A.BY[S.last.c], li=lc.items[S.last.i];
    if(li) lastCard='<div class="sec-title"><span>آخر ما فتحته</span><span class="ln"></span></div>'+
      '<div class="wrap"><button class="row card" style="width:100%;text-align:right" data-go="d/'+S.last.c+'/'+S.last.i+'"><span class="ic">'+ico('clock')+'</span><span class="tx"><b>'+A.esc(lc.title)+'</b><span>'+A.esc(li.t.slice(0,58))+'…</span></span><span class="go">'+ico('chevron')+'</span></button></div>';
  }
  var cats=H.categories.map(function(c,ci){
    return '<button class="cattile" data-go="cat/'+ci+'"><span class="ic">'+ico(c.icon)+'</span><span class="lb">'+A.esc(c.title)+'</span></button>';
  }).join('');
  var t=A.today();
  var due=A.dueRem();
  var banner=due?('<div class="wrap" style="margin-top:12px"><div class="card" style="padding:12px 14px;display:flex;align-items:center;gap:10px;border-color:var(--gold-2);box-shadow:0 8px 22px -14px rgba(185,143,62,.9)">'+ico('bell')+'<div style="flex:1;min-width:0"><b style="font-size:.84em;display:block">حان وقت '+A.esc(due.title)+'</b><div style="font-size:.66em;color:var(--muted)">'+A.timeAr(due.t)+'</div></div><button class="btn" data-go="rem">افتح</button><button class="tool" style="flex:0 0 auto;padding:9px" data-act="rem-ack" data-id="'+due.id+'" aria-label="تم">'+ico('check')+'</button></div></div>'):'';
  return {top:A.topHome(), html:
   '<section class="hero"><div class="row"><div><div class="hi">حصن المسلم</div><div class="greet">'+A.greet()+'</div>'+
     '<div class="dates"><span>'+A.esc(A.hijri())+'</span><span class="dot"></span><span>'+A.esc(A.greg())+'</span></div></div>'+
     '<div class="moon">'+ico('moon')+'</div></div>'+
     '<button class="searchcard" data-go="search"><span class="ic">'+ico('search')+'</span><span style="flex:1"><b>ماذا تريد أن تذكّر؟</b><span>احكِ لي شعورك أو حالتك…</span></span></button>'+
   '</section>'+
   '<div class="wrap" style="margin-top:12px"><div class="card" style="overflow:hidden;border-color:var(--gold-2)">'+
     '<button class="row" data-go="guide"><span class="ic" style="background:var(--gold-3);border-color:var(--gold-2)">'+ico('eye')+'</span><span class="tx"><b>أقسام التطبيق</b><span>كل اللي في التطبيق مشروح في سطر واحد</span></span><span class="go">'+ico('chevron')+'</span></button>'+
   '</div></div>'+
   banner+
   (A.qsEntry?A.qsEntry():'')+
   '<div class="wrap" style="margin-top:12px"><div class="card" style="overflow:hidden">'+
     '<button class="row" data-go="ruqya"><span class="ic">'+ico('shield')+'</span><span class="tx"><b>الرقية الشرعية</b><span>قرآن وأدعية ثابتة بصوت '+A.esc(window.HISN_AUDIO?window.HISN_AUDIO.ruqya.reciter:'')+'</span></span><span class="go">'+ico('chevron')+'</span></button>'+
     '<button class="row" data-go="audios"><span class="ic">'+ico('headphones')+'</span><span class="tx"><b>المكتبة الصوتية</b><span>اسمع أي باب أو نزّله للجهاز</span></span><span class="go">'+ico('chevron')+'</span></button>'+
   '</div></div>'+
   '<div class="wrap" style="margin-top:12px"><button class="jb-banner" data-go="jibal"><span class="jb-bn-ic">'+ico('star')+'</span><span class="jb-bn-tx"><b>جبال الحسنات</b><span>أذكارٌ وأحاديث بأجورها الثابتة في الصحيح</span></span><span class="jb-bn-go">'+ico('chevron')+'</span></button></div>'+
   '<div class="quick">'+quick+'</div>'+
   '<div class="sec-title"><span>ذكر اليوم</span><span class="ln"></span><button class="more" data-go="d/'+dod.c+'/'+dod.i+'">اقرأ</button></div>'+
   '<div class="wrap"><div class="dod"><div class="top">'+ico('star')+'<span>'+A.esc(A.BY[dod.c].title)+'</span></div>'+
     '<div class="txt">'+A.body(dod.t.length>230?dod.t.slice(0,230)+'…':dod.t)+'</div>'+
     '<div class="ft"><span class="src">'+(dod.r?'<b style="color:var(--gold)">'+A.esc(dod.r.slice(0,66))+'</b><br>':'')+'حصن المسلم '+ar(dod.h)+'</span>'+
     '<button class="btn" data-go="d/'+dod.c+'/'+dod.i+'">افتح الذكر</button></div></div></div>'+
   lastCard+
   '<div class="sec-title"><span>مكتبة الأذكار</span><span class="ln"></span><button class="more" data-go="library">الكل</button></div>'+
   '<div class="catgrid">'+cats+'</div>'+
   '<div class="sec-title"><span>متابعتك اليوم</span><span class="ln"></span><button class="more" data-go="prog">إنجازاتي</button></div>'+
   '<div class="statgrid"><div class="stat"><b>'+ar(t.d)+'</b><span>ذكر اليوم</span></div><div class="stat"><b>'+ar(t.t)+'</b><span>تسبيحة</span></div><div class="stat"><b>'+ar(A.streak())+'</b><span>يوم متتالي</span></div></div>'+
   '<div class="divider-orn"><i></i></div>'+
   '<div class="footnote">النصوص والتخريج من كتاب <b>حصن المسلم</b> للقحطاني<br>المصدر الرقمي الموثق: OpenDua · رخصة CC BY 4.0</div>'
  };
};
