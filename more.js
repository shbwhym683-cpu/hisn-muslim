var H = A.H;
/* reminders, progress, settings, events, init */
A.ROUTES.rem = function(){
  var ar=A.ar, ico=A.ico;
  var rows=A.S.rem.map(function(r){
    return '<div class="setrow"><div class="tx"><b>'+A.esc(r.title)+'</b><span>'+A.timeAr(r.t)+'</span></div>'+
      '<input type="time" value="'+r.t+'" data-act="rem-time" data-id="'+r.id+'" aria-label="وقت التذكير">'+
      '<button class="sw '+(r.on?'on':'')+'" data-act="rem-toggle" data-id="'+r.id+'" aria-label="تشغيل"><i></i></button>'+
      '<button class="tool" style="flex:0 0 auto;padding:8px" data-act="rem-del" data-id="'+r.id+'" aria-label="حذف">'+ico('trash')+'</button></div>';
  }).join('');
  var perm=('Notification' in window)?Notification.permission:'unsupported';
  var status= perm==='granted' ? 'الإشعارات مفعّلة على هذا الجهاز.' : (perm==='denied'?'الإشعارات مرفوضة من إعدادات المتصفح.':'لم يتم تفعيل الإشعارات بعد.');
  var how = A.canSchedule()
    ? 'جهازك بيدعم جدولة الإشعار: التذكير هييجي في معاده حتى لو التطبيق مقفول (بشرط يكون التطبيق متثبّت والإشعارات مفعّلة).'
    : 'التذكير بييجي والتطبيق مفتوح أو في الخلفية. لو التطبيق مقفول تمامًا، مفيش إشعار في الميعاد: أول ما تفتح التطبيق في نفس اليوم، التذكير بيظهر مرة واحدة فوق في الرئيسية.';
  return {top:A.topPage('التذكيرات','مواعيد الصباح والمساء والنوم'), html:
    '<div class="list" style="margin-top:6px">'+rows+'</div>'+
    '<div class="wrap" style="margin-top:14px;display:flex;gap:10px"><button class="btn" style="flex:1;justify-content:center" data-act="rem-add">'+ico('plus')+' إضافة تذكير</button>'+
    (perm==='granted'?'':'<button class="btn ghost" style="flex:1;justify-content:center" data-act="notif">تفعيل الإشعارات</button>')+'</div>'+
    '<div class="wrap"><div class="card" style="padding:12px 14px;margin-top:14px"><div style="font-size:.72em;color:var(--muted);line-height:1.9">'+status+'<br>'+how+'</div></div></div>'+
    '<div class="footnote">التذكيرات تُحفظ على جهازك ولا تحتاج إنترنت.</div>'
  };
};

A.ROUTES.prog = function(){
  var ar=A.ar, ico=A.ico;
  var days=[], max=1;
  for(var i=6;i>=0;i--){
    var d=new Date(Date.now()-i*86400000), k=A.tk(d), s=A.S.stats[k]||{d:0,t:0};
    var v=(s.d||0)+(s.t||0); if(v>max) max=v;
    days.push({k:k,v:v,lab:new Intl.DateTimeFormat('ar-EG',{weekday:'short'}).format(d)});
  }
  var bars=days.map(function(x){
    var h=Math.max(4,Math.round(x.v/max*100));
    return '<div class="b"><i style="height:'+h+'%"></i><span>'+x.lab+'</span></div>';
  }).join('');
  var doneCh=A.CH.filter(function(c){ return A.chapDone(c)===c.items.length&&c.items.length>0; }).length;
  var badges=[
    {t:'أول ذكر',ok:A.totalDone()>0},{t:'١٠ أذكار',ok:A.totalDone()>=10},{t:'١٠٠ ذكر',ok:A.totalDone()>=100},
    {t:'٧ أيام',ok:A.streak()>=7},{t:'١٠٠٠ تسبيحة',ok:(A.S.tas.total||0)>=1000},{t:'باب كامل',ok:doneCh>0}
  ].map(function(b){ return '<span class="badge" style="'+(b.ok?'':'opacity:.45')+'">'+(b.ok?'✓':'•')+' '+b.t+'</span>'; }).join(' ');
  return {top:A.topPage('إنجازاتي','متابعة القراءة والأهداف'), html:
    '<div class="statgrid" style="margin-top:6px"><div class="stat"><b>'+ar(A.streak())+'</b><span>يوم متتالي</span></div>'+
    '<div class="stat"><b>'+ar(A.totalDone())+'</b><span>ذكر مكتمل</span></div>'+
    '<div class="stat"><b>'+ar(A.S.tas.total||0)+'</b><span>تسبيحة</span></div></div>'+
    '<div class="sec-title"><span>آخر ٧ أيام</span><span class="ln"></span></div>'+
    '<div class="bars">'+bars+'</div>'+
    '<div class="sec-title"><span>الشارات</span><span class="ln"></span></div>'+
    '<div class="wrap" style="display:flex;flex-wrap:wrap;gap:8px">'+badges+'</div>'+
    '<div class="sec-title"><span>أبواب أكملتها</span><span class="ln"></span></div>'+
    '<div class="wrap"><div class="card" style="padding:14px;display:flex;align-items:center;gap:12px"><div style="font-size:1.6em;font-weight:700;color:var(--emerald)">'+ar(doneCh)+'</div><div style="font-size:.74em;color:var(--muted)">من '+ar(A.CH.length)+' باب في المكتبة<br>أكملت كل أذكارها</div></div></div>'+
    '<div class="footnote">الإحصائيات محفوظة على جهازك فقط.</div>'
  };
};

/* ==========================================================================
   دليل التطبيق — كل قسم وشرحه في سطر
   الهدف: أي حد بيفتح التطبيق لأول مرة يعرف فيه إيه من غير ما يدور.
   ========================================================================== */
A.ROUTES.guide = function(){
  var ico=A.ico, ar=A.ar;
  var nCh=(A.CH||[]).length, nIt=(A.ALL||[]).length;
  var jb=(window.JIBAL&&window.JIBAL.items)?window.JIBAL.items.length:0;
  var qs=(window.QISAS&&window.QISAS.meta)?window.QISAS.meta:null;
  var nAu=(window.HISN_AUDIO&&window.HISN_AUDIO.ch)?Object.keys(window.HISN_AUDIO.ch).length:0;

  function r(go,icon,title,desc){
    return '<button class="row" data-go="'+go+'"><span class="ic">'+ico(icon)+'</span>'+
      '<span class="tx"><b>'+A.esc(title)+'</b><span>'+A.esc(desc)+'</span></span>'+
      '<span class="go">'+ico('chevron')+'</span></button>';
  }
  function grp(title,rows){
    return '<div class="sec-title"><span>'+A.esc(title)+'</span><span class="ln"></span></div>'+
      '<div class="wrap"><div class="card guide" style="overflow:hidden">'+rows+'</div></div>';
  }

  var html =
    '<div class="wrap" style="margin-top:8px"><div class="card" style="padding:14px;border-color:var(--gold-2)">'+
      '<b style="display:block;font-size:.86em">كل حاجة في التطبيق هنا</b>'+
      '<span style="display:block;margin-top:6px;font-size:.72em;line-height:1.9;color:var(--ink-2)">كل قسم وتحته سطر بيقول هو فيه إيه. اضغط أي سطر يفتحه على طول. والتطبيق كله شغال بدون إنترنت بعد أول تحميل.</span>'+
    '</div></div>'+
    grp('الأذكار',
      r('library','book','مكتبة الأذكار', ar(nCh)+' باب: الصباح والمساء والنوم والصلاة وغيرها')+
      r('search','search','البحث','اكتب حالتك أو كلمة، وهات الذكر المناسب')+
      r('fav','bookmark','المفضلة','الأذكار اللي بتحبها محفوظة في مكان واحد')+
      r('tasbih','counter','المسبحة','عدّ التسبيح بهدف يومي، ومحفوظ لك'))+
    grp('القرآن والقصص',
      r('qisas','people','قصص الأنبياء',(qs?ar(qs.count)+' نبي و'+ar(qs.ayahTotal)+' آية':'قصص الأنبياء')+' بالرسم العثماني')+
      r('ruqya','shield','الرقية الشرعية','آيات وأدعية الرقية بصوت قارئ، جاهزة للسمع')+
      r('jibal','star','جبال الحسنات',(jb?ar(jb)+' ذكر وحديث':'أذكار وأحاديث')+' بأجورها الثابتة في الصحيح'))+
    grp('الصوت',
      r('audios','headphones','المكتبة الصوتية',(nAu?ar(nAu)+' باب':'كل الأبواب')+' تسمعها أو تنزّلها على جهازك'))+
    grp('متابعتك',
      r('rem','bell','التذكيرات','نبهني على أذكار الصباح والمساء والنوم في وقتها')+
      r('prog','chart','إنجازاتي','وردك اليومي، السلسلة، وتقدمك في الأقسام'))+
    grp('التطبيق',
      r('themes','spark','المظهر والثيمات','أربع ثيمات: زمردي، رملي، ياقوتي، ليلي')+
      r('set','gear','الإعدادات','حجم الخط، التثبيت على الشاشة، والصوت'))+
    '<div class="footnote">الإصدار ١٫٠ — يعمل بدون إنترنت بعد أول تحميل.</div>';

  return { top:A.topPage('أقسام التطبيق','كل قسم وشرحه في سطر'), html:html };
};

A.ROUTES.set = function(){
  var S=A.S, ico=A.ico, ar=A.ar;
  var sc=[0.9,1,1.15,1.3].map(function(v){ return '<button class="'+(Math.abs(S.scale-v)<0.01?'on':'')+'" data-act="scale" data-v="'+v+'">'+ar(Math.round(v*100))+'٪</button>'; }).join('');
  return {top:A.topPage('الإعدادات','المظهر والقراءة والبيانات'), html:
    '<div class="list" style="margin-top:6px">'+
      '<div class="setrow"><div class="tx"><b>المظهر</b><span>نهاري أو ليلي</span></div><div class="seg">'+
        '<button class="'+(S.theme==='day'?'on':'')+'" data-act="theme" data-v="day">نهاري</button>'+
        '<button class="'+(S.theme==='night'?'on':'')+'" data-act="theme" data-v="night">ليلي</button></div></div>'+
      '<div class="setrow" style="display:block"><div class="tx"><b>حجم الخط</b><span>حجم نصوص الأذكار والواجهة</span></div>'+
        '<div class="seg" style="margin-top:10px">'+sc+'</div></div>'+
      '<div class="setrow"><div class="tx"><b>الاهتزاز</b><span>اهتزاز خفيف مع العدّ</span></div><button class="sw '+(S.vib?'on':'')+'" data-act="vib"><i></i></button></div>'+
      '<div class="setrow"><div class="tx"><b>الإشعارات</b><span>تنبيه بمواعيد الأذكار (شوف تفاصيل التذكيرات)</span></div><button class="sw '+(S.notif?'on':'')+'" data-act="notif"><i></i></button></div>'+
      '<div class="setrow"><div class="tx"><b>التنزيلات الصوتية</b><span>'+(A.AU?A.ar(A.AU.count())+' تسجيل · '+A.AU.size(A.AU.totalBytes()):'تسجيلاتك المحفوظة')+'</span></div><button class="btn" data-go="audios">فتح</button></div>'+
      '<div class="setrow"><div class="tx"><b>الرقية الشرعية</b><span>استماع وتنزيل</span></div><button class="btn ghost" data-go="ruqya">فتح</button></div>'+
      '<div class="setrow"><div class="tx"><b>تثبيت التطبيق</b><span>أضفه إلى شاشتك الرئيسية</span></div><button class="btn" data-act="install">تثبيت</button></div>'+
      '<div class="setrow"><div class="tx"><b>حذف بياناتي</b><span>المفضلة والعدادات والتذكيرات</span></div><button class="btn ghost" data-act="reset">حذف</button></div>'+
    '</div>'+
    '<div class="fontdemo">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ — ﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾</div>'+
    '<div class="sec-title"><span>عن التطبيق</span><span class="ln"></span></div>'+
    '<div class="wrap"><div class="card" style="padding:14px;font-size:.74em;line-height:2;color:var(--ink-2)">'+
      A.logoMark('about-logo')+
      '<b>حصن المسلم</b> — رفيقك اليومي للذكر والدعاء.<br>'+
      'النصوص والتخريج: كتاب «حصن المسلم من أذكار الكتاب والسنة» للشيخ سعيد بن علي بن وهف القحطاني.<br>'+
      'المصدر الرقمي: OpenDua (opendua.org) برخصة CC BY 4.0، مع حواشي الكتاب في التخريج.<br>'+
      'قسم «قصص الأنبياء»: آيات القرآن الكريم بالرسم العثماني من مصحف المدينة (عبر AlQuran Cloud / Tanzil)، بلا أي تصوير للأنبياء.<br>'+
      'لا يُضاف أي ذكر بغير مصدر، والدرجة تُنقل كما وردت في حواشي الكتاب.<br>'+
      'الصوت: تسجيلات الأبواب من IslamHouse.com، ومقاطع كل ذكر على حدة من hisnmuslim.com، والقراءة للقارئ حمد الدريهم في الاتنين.'+
    '</div></div>'+
    '<div class="footnote">الإصدار ١٫٠ — يعمل بدون إنترنت بعد أول تحميل.</div>'+
    '<div class="sec-title"><span>عن المطور</span><span class="ln"></span></div>'+
    '<div class="wrap"><div class="devcard">'+
      '<img class="devava" src="dev-avatar.png" alt="م. أحمد السيد" width="512" height="512" decoding="async">'+
      '<b class="devname">م. أحمد السيد</b>'+
      '<span class="devrole">مطور التطبيق</span>'+
      '<div class="devdua">نسأل الله العلي القدير أن يتقبل هذا العمل خالصًا لوجهه الكريم، وأن يجعله صدقة جارية، ذخرًا ليوم لا ينفع مال ولا بنون، وأن ينفع به كل طالب علم ومستمع في مشارق الأرض ومغاربها.</div>'+
      '<div class="devline">وادعوا لي بالهداية والتوبة، فدعاء أخٍ لأخيه مستجاب</div>'+
    '</div></div>'
  };
};

/* ---------- sheet ---------- */
A.sheet = function(html){
  var s=document.getElementById('sheet');
  document.getElementById('sheetPanel').innerHTML=html;
  s.classList.add('show');
};
A.closeSheet = function(){ document.getElementById('sheet').classList.remove('show'); };

/* ---------- notifications ---------- */
A.notify = function(title,body){
  try{
    if(!('Notification' in window)||Notification.permission!=='granted') return false;
    if(navigator.serviceWorker && navigator.serviceWorker.ready){
      navigator.serviceWorker.ready.then(function(reg){
        reg.showNotification(title,{body:body,icon:'icon-192.png',badge:'icon-192.png',tag:'hisn-'+Date.now(),dir:'rtl',lang:'ar'});
      }).catch(function(){ new Notification(title,{body:body,dir:'rtl'}); });
    } else { new Notification(title,{body:body,dir:'rtl'}); }
    return true;
  }catch(e){ return false; }
};
A.dueRem = function(){
  var now=new Date(), hm=now.getHours()*60+now.getMinutes(), day=A.tk();
  for(var i=0;i<A.S.rem.length;i++){
    var r=A.S.rem[i]; if(!r.on) continue;
    var p=r.t.split(':'), mins=(+p[0])*60+(+p[1]);
    if(hm>=mins && A.S.fired[r.id]!==day) return r;
  }
  return null;
};
A.markRem = function(id){ A.S.fired[id]=A.tk(); A.save(); };
A.tickReminders = function(){
  var r=A.dueRem();
  if(!r) return;
  if('Notification' in window && Notification.permission==='granted'){
    if(A.notify(r.title,'حان وقت '+r.title+' — حصن المسلم')) A.markRem(r.id);
  }
};
A.canSchedule = function(){ return (typeof TimestampTrigger!=='undefined'); };
A.scheduleAll = function(){
  try{
    if(!A.canSchedule()) return false;
    if(!('Notification' in window)||Notification.permission!=='granted') return false;
    navigator.serviceWorker.ready.then(function(reg){
      A.S.rem.forEach(function(r){
        if(!r.on) return;
        var now=new Date(), p=r.t.split(':');
        var t=new Date(now.getFullYear(),now.getMonth(),now.getDate(),+p[0],+p[1],0,0);
        if(t.getTime()<=now.getTime()) t=new Date(t.getTime()+86400000);
        try{
          reg.showNotification(r.title,{body:'حان وقت '+r.title,tag:'hisn-sched-'+r.id,icon:'icon-192.png',badge:'icon-192.png',dir:'rtl',lang:'ar',showTrigger:new TimestampTrigger(t.getTime())});
        }catch(e){}
      });
    });
    return true;
  }catch(e){ return false; }
};

/* ---------- events ---------- */
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-go],[data-back],[data-act]');
  if(!t) return;
  if(t.hasAttribute('data-go')){ A.go(t.getAttribute('data-go')); return; }
  if(t.hasAttribute('data-back')){ A.back(); return; }
  var act=t.getAttribute('data-act'), id=t.getAttribute('data-id');
  var S=A.S;
  if(act==='fav'){
    var i=S.fav.indexOf(id);
    if(i>-1){ S.fav.splice(i,1); A.toast('أُزيل من المفضلة'); } else { S.fav.unshift(id); A.toast('أُضيف إلى المفضلة'); }
    A.save(); A.render(); return;
  }
  if(act==='unfav'){ var j=S.fav.indexOf(id); if(j>-1) S.fav.splice(j,1); A.save(); A.render(); A.toast('أُزيل من المفضلة'); return; }
  if(act==='copy'){
    var it=A.ALL.filter(function(x){ return A.idOf(x)===id; })[0];
    if(it){ A.copy(it.t+' — (حصن المسلم '+A.ar(it.h)+')'); }
    return;
  }
  if(act==='share'){
    var it2=A.ALL.filter(function(x){ return A.idOf(x)===id; })[0];
    if(it2){
      var txt=it2.t+' — حصن المسلم '+A.ar(it2.h);
      if(navigator.share){ navigator.share({title:'حصن المسلم',text:txt}).catch(function(){}); }
      else A.copy(txt);
    }
    return;
  }
  if(act==='tap'){ A.tapCount(id); return; }
  if(act==='reset1'){ S.cnt[id]=0; S.done[id]=false; A.save(); A.render(); A.toast('تم تصفير العداد'); return; }
  if(act==='done'){
    S.done[id]=!S.done[id];
    if(S.done[id]){ var td=A.today(); td.d=(td.d||0)+1; }
    A.save(); A.render(); A.toast(S.done[id]?'تمّ الذكر ✓':'أُلغي الإتمام'); return;
  }
  if(act==='tas-tap'){ A.tasTap(); return; }
  if(act==='tas-reset'){ S.tas.cur=0; A.save(); A.render(); A.toast('تم تصفير المسبحة'); return; }
  if(act==='tas-dh'){ S.tas.dh=+t.getAttribute('data-k'); S.tas.cur=0; A.save(); A.render(); return; }
  if(act==='tas-target'){ S.tas.target=+t.getAttribute('data-n'); A.save(); A.render(); return; }
  if(act==='theme'){ S.theme=t.getAttribute('data-v'); A.save(); A.render(); return; }
  if(act==='scale'){ S.scale=parseFloat(t.getAttribute('data-v')); A.save(); A.render(); return; }
  if(act==='vib'){ S.vib=!S.vib; A.save(); A.render(); return; }
  if(act==='notif'){ A.askNotif(); return; }
  if(act==='install'){ A.install(); return; }
  if(act==='reset'){ A.sheet('<h3>حذف كل بياناتي؟</h3><p style="font-size:.8em;color:var(--muted);line-height:1.9">هيمسح المفضلة والعدادات والتذكيرات والإحصائيات من هذا الجهاز. مفيش رجوع بعد الحذف.</p><div style="display:flex;gap:10px;margin-top:16px"><button class="btn ghost" style="flex:1;justify-content:center" data-act="sheet-close">إلغاء</button><button class="btn" style="flex:1;justify-content:center;background:#8a2f2f" data-act="reset-confirm">احذف</button></div>'); return; }
  if(act==='reset-confirm'){ try{ localStorage.removeItem('hisn.v1'); }catch(e){} location.reload(); return; }
  if(act==='sheet-close'){ A.closeSheet(); return; }
  if(act==='rem-ack'){ A.markRem(id); A.render(); A.toast('تمام، اتأجل لبكرة'); return; }
  if(act==='rem-toggle'){ S.rem.forEach(function(r){ if(r.id===id) r.on=!r.on; }); A.save(); A.render(); A.scheduleAll(); return; }
  if(act==='rem-del'){ S.rem=S.rem.filter(function(r){ return r.id!==id; }); A.save(); A.render(); A.toast('حُذف التذكير'); return; }
  if(act==='rem-add'){
    A.sheet('<h3>تذكير جديد</h3><label style="font-size:.76em;color:var(--muted)">الاسم</label><input id="rtitle" type="text" placeholder="مثال: ورد الاستغفار" style="width:100%;margin:6px 0 14px;padding:11px;border-radius:12px;border:1px solid var(--line);background:var(--paper-2);font:inherit;color:var(--ink)">'+
    '<label style="font-size:.76em;color:var(--muted)">الوقت</label><input id="rtime" type="time" value="20:00" style="width:100%;margin:6px 0 16px;padding:11px;border-radius:12px;border:1px solid var(--line);background:var(--paper-2);font:inherit;color:var(--ink)">'+
    '<div style="display:flex;gap:10px"><button class="btn ghost" style="flex:1;justify-content:center" data-act="sheet-close">إلغاء</button><button class="btn" style="flex:1;justify-content:center" data-act="rem-save">حفظ</button></div>');
    return;
  }
  if(act==='rem-save'){
    var tt=document.getElementById('rtitle'), tm=document.getElementById('rtime');
    var name=(tt&&tt.value||'').trim()||'تذكير بالذكر';
    var time=(tm&&tm.value)||'20:00';
    S.rem.push({id:'r'+Date.now(),t:time,title:name,c:27,on:true});
    A.save(); A.closeSheet(); A.render(); A.scheduleAll(); A.toast('أُضيف التذكير');
    if('Notification' in window && Notification.permission==='default') A.askNotif();
    return;
  }
  if(act==='q'){ var q=t.getAttribute('data-q'); var inp=document.getElementById('q'); if(inp){ inp.value=q; A.runSearch(q); } return; }
  if(act==='sheet-bg'){ A.closeSheet(); return; }
});
document.getElementById('sheet').addEventListener('click',function(e){ if(e.target===this) A.closeSheet(); });

document.addEventListener('input',function(e){
  if(e.target.id==='q'){ A.runSearch(e.target.value); }
  if(e.target.id==='libq'){ A.libSearch(e.target.value); }
  if(e.target.getAttribute && e.target.getAttribute('data-act')==='rem-time'){
    var id=e.target.getAttribute('data-id');
    A.S.rem.forEach(function(r){ if(r.id===id) r.t=e.target.value; });
    A.save();
  }
});
document.addEventListener('change',function(e){
  if(e.target.getAttribute && e.target.getAttribute('data-act')==='rem-time'){
    var id=e.target.getAttribute('data-id');
    A.S.rem.forEach(function(r){ if(r.id===id) r.t=e.target.value; });
    A.save(); A.render(); A.toast('تم تحديث الموعد');
  }
});

A.copy = function(text){
  var done=function(){ A.toast('تم النسخ'); };
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done,function(){ A.copyFallback(text,done); });
  } else A.copyFallback(text,done);
};
A.copyFallback = function(text,cb){
  var ta=document.createElement('textarea'); ta.value=text; ta.style.position='fixed'; ta.style.opacity='0';
  document.body.appendChild(ta); ta.select();
  try{ document.execCommand('copy'); cb(); }catch(e){ A.toast('تعذر النسخ'); }
  document.body.removeChild(ta);
};
A.tapCount = function(id){
  var S=A.S; S.cnt[id]=(S.cnt[id]||0)+1;
  var it=A.ALL.filter(function(x){ return A.idOf(x)===id; })[0];
  var target=(it&&it.n)||1;
  A.vibrate(10);
  var el=document.getElementById('cntv'), bar=document.getElementById('cntbar');
  if(el) el.textContent=A.ar(S.cnt[id]);
  if(bar) bar.style.width=Math.min(100,Math.round(S.cnt[id]/target*100))+'%';
  if(S.cnt[id]>=target && !S.done[id]){
    S.done[id]=true; var td=A.today(); td.d=(td.d||0)+1; A.vibrate([20,40,20]);
    A.toast('تمّ الذكر ✓');
    setTimeout(function(){ A.render(); },450);
  }
  A.save();
};
A.tasTap = function(){
  var S=A.S, T=S.tas; T.cur=(T.cur||0)+1; T.total=(T.total||0)+1;
  T.day=T.day||{}; T.day[A.tk()]=(T.day[A.tk()]||0)+1;
  A.vibrate(10);
  var el=document.getElementById('tasn');
  if(el) el.textContent=A.ar(T.cur);
  var target=T.target||33, pct=Math.min(100,Math.round(T.cur/target*100)), C=2*Math.PI*52;
  var fg=document.querySelector('.tasbih .fg');
  if(fg) fg.setAttribute('stroke-dashoffset', String(C-(pct/100)*C));
  if(T.cur===target){ A.vibrate([30,60,30]); A.toast('أتممت الهدف: '+A.ar(target)+' ✓'); }
  A.save();
};
A.askNotif = function(){
  if(!('Notification' in window)){ A.toast('جهازك لا يدعم الإشعارات'); return; }
  Notification.requestPermission().then(function(p){
    A.S.notif=(p==='granted'); A.save(); if(p==='granted') A.scheduleAll();
    A.toast(p==='granted'?'تم تفعيل الإشعارات':'لم يتم تفعيل الإشعارات');
    A.render();
  });
};
A.runSearch = function(q){
  var box=document.getElementById('results'); if(!box) return;
  if(!q.trim()){ box.innerHTML=''; return; }
  var r=A.search(q);
  var html='';
  if(r.topics.length){
    html+='<div class="sec-title" style="margin:16px 18px 8px"><span>أقرب ما يناسب حالتك</span><span class="ln"></span></div>';
    html+=r.topics.map(function(x){
      var chs=x.t.chapters.slice(0,4).map(function(id){
        return '<button class="chip" data-go="ch/'+id+'">'+A.esc(A.BY[id].title)+'</button>';
      }).join('');
      return '<div class="wrap" style="margin-bottom:10px"><div class="card" style="padding:14px"><div style="display:flex;align-items:center;gap:8px;font-weight:700;color:var(--emerald)">'+A.ico(x.t.icon)+' '+A.esc(x.t.title)+'</div><div class="chips" style="padding:8px 0 0">'+chs+'</div></div></div>';
    }).join('');
  }
  if(r.items.length){
    html+='<div class="sec-title" style="margin:16px 18px 8px"><span>'+A.ar(r.items.length)+' نتيجة</span><span class="ln"></span></div><div class="list" style="margin:0 18px">';
    html+=r.items.map(function(x){
      return '<button class="row" data-go="d/'+x.it.c+'/'+x.it.i+'"><span class="ic">'+A.ico('book')+'</span><span class="tx"><b style="white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">'+A.esc(x.it.t.slice(0,100))+'</b><span>'+A.esc(A.BY[x.it.c].title)+'</span></span><span class="go">'+A.ico('chevron')+'</span></button>';
    }).join('')+'</div>';
  }
  if(!r.topics.length && !r.items.length){
    html='<div class="empty"><div class="big">'+A.ico('search')+'</div>مفيش نتيجة للكلمة دي.<br>جرّب: رزق، هم، خوف، زواج، نوم، شفاء.</div>';
  }
  if(window.JIBAL&&A.jbFind){
    var jf=A.jbFind(q);
    if(jf.length){
      html+='<div class="sec-title" style="margin:16px 18px 8px"><span>من جبال الحسنات</span><span class="ln"></span><button class="more" data-go="jibal">الكل</button></div>'+A.jbList(jf);
    }
  }
  box.innerHTML=html;
};
A.libSearch = function(q){
  var box=document.getElementById('libresults'), list=document.getElementById('liblist');
  var nq=A.nz(q);
  if(!nq){ if(box) box.innerHTML=''; if(list) list.style.display=''; return; }
  if(list) list.style.display='none';
  var hits=[];
  A.CH.forEach(function(c){
    if(A.nz(c.title).indexOf(nq)>-1) hits.push({c:c,s:2});
    else { var found=c.items.some(function(it){ return A.nz(it.t).indexOf(nq)>-1; }); if(found) hits.push({c:c,s:1}); }
  });
  if(!box) return;
  box.innerHTML='<div class="sec-title" style="margin:16px 18px 8px"><span>'+A.ar(hits.length)+' باب</span><span class="ln"></span></div>'+
   (hits.length?'<div class="list" style="margin:0 18px">'+hits.slice(0,40).map(function(h){
     return '<button class="row" data-go="ch/'+h.c.id+'"><span class="ic">'+A.ico('book')+'</span><span class="tx"><b>'+A.esc(h.c.title)+'</b><span>'+A.ar(h.c.items.length)+' ذكر</span></span><span class="go">'+A.ico('chevron')+'</span></button>';
   }).join('')+'</div>':'<div class="empty">مفيش باب بالاسم ده.</div>');
};

/* ---------- install ---------- */
A.deferredPrompt=null;
window.addEventListener('beforeinstallprompt',function(e){ e.preventDefault(); A.deferredPrompt=e; });
A.install = function(){
  if(A.deferredPrompt){ A.deferredPrompt.prompt(); A.deferredPrompt=null; return; }
  var iOS=/iPad|iPhone|iPod/.test(navigator.userAgent);
  A.sheet('<h3>تثبيت «حصن المسلم»</h3><div style="font-size:.8em;line-height:2;color:var(--ink-2)">'+
    (iOS?'<b>على الآيفون (سفاري):</b><br>١. اضغط زر المشاركة في الأسفل ⬆︎<br>٢. اختَر «إضافة إلى الشاشة الرئيسية»<br>٣. اضغط «إضافة»<br><br><span style="color:var(--muted)">ملاحظة: التثبيت على الآيفون بيدوي من سفاري، ومفيش زرار تلقائي زي أندرويد. الإشعارات على الآيفون تحتاج iOS 16.4 أو أحدث وبعد التثبيت.</span>'
      :'<b>على أندرويد (كروم):</b><br>١. افتح قائمة المتصفح ⋮<br>٢. اختَر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»<br>٣. اضغط «تثبيت»<br><br><span style="color:var(--muted)">لو التطبيق مفتوح من داخل متصفح مضمّن (زي فيسبوك)، افتحه أول في كروم أو سفاري.</span>')+
    '</div><div style="margin-top:16px"><button class="btn" style="width:100%;justify-content:center" data-act="sheet-close">تمام</button></div>');
};

/* ---------- init ---------- */
A.init = function(){
  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){
      navigator.serviceWorker.register('sw.js').catch(function(){});
    });
  }
  if(!A.S.last) A.S.last=null;
  A.render();
  setInterval(A.tickReminders, 45000);
  setTimeout(A.tickReminders, 2500);
  A.scheduleAll();
  document.addEventListener('visibilitychange',function(){ if(!document.hidden) A.tickReminders(); });
};
A.init();
