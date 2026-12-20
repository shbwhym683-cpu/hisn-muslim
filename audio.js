/* حصن المسلم — المكتبة الصوتية
   التشغيل والتنزيل والحفظ على الجهاز. الصوت اختياري: كل التطبيق يعمل بدونه. */
(function(){
var A=window.A, AD=window.HISN_AUDIO;
if(!A||!AD) return;

var CACHE='hisn-audio-v1';
var ITEMS=window.HISN_AUDIO_ITEMS||null;
var KEY=function(rec,ch,i){ return rec+':'+ch+((i===undefined||i===null)?'':':'+i); };

/* ---------- أيقونات إضافية ---------- */
A.ICON.play='<path d="M7 4.5l12 7.5-12 7.5z"/>';
A.ICON.pause='<path d="M9 5v14M15 5v14"/>';
A.ICON.download='<path d="M12 4v10M8 10.5l4 4 4-4M4 19h16"/>';
A.ICON.headphones='<path d="M4 15v-3a8 8 0 0116 0v3"/><rect x="2.6" y="13.5" width="4.4" height="7" rx="2.2"/><rect x="17" y="13.5" width="4.4" height="7" rx="2.2"/>';
A.ICON.repeat='<path d="M4 9a5 5 0 015-5h9M20 15a5 5 0 01-5 5H6"/><path d="M15.5 1.5L18 4l-2.5 2.5M8.5 22.5L6 20l2.5-2.5"/>';
A.ICON.forward='<path d="M4 12a8 8 0 108-8"/><path d="M12 1v6h6"/>';
A.ICON.rewind='<path d="M20 12a8 8 0 11-8-8"/><path d="M12 1v6H6"/>';
A.ICON.next='<path d="M6 5l9 7-9 7z"/><path d="M18 5v14"/>';
A.ICON.prev='<path d="M18 5l-9 7 9 7z"/><path d="M6 5v14"/>';
A.ICON.radio='<circle cx="12" cy="12" r="2.5"/><path d="M7.5 7.5a6.5 6.5 0 000 9M16.5 16.5a6.5 6.5 0 000-9M4.5 4.5a10.5 10.5 0 000 15M19.5 19.5a10.5 10.5 0 000-15"/>';

/* ---------- بيانات ---------- */
var AU=A.AU={};
var recById=AU.recById=function(id){
  for(var i=0;i<AD.reciters.length;i++) if(AD.reciters[i].id===id) return AD.reciters[i];
  if(id==='ruq') return {id:'ruq',name:AD.ruqya.reciter,chapters:1};
  return AD.reciters[0];
};
AU.reciter=function(){ var r=AU.S().rec; return recById(r)?r:'dur'; };
AU.recName=function(id){ return recById(id||AU.reciter()).name; };
AU.item=function(rec,ch){
  if(rec==='ruq') return (ch===0||ch==='0')?AD.ruqya.item:null;
  var c=AD.ch[ch]; return c?(c[rec]||null):null;
};
AU.url=function(rec,ch,i){
  var cu=AU.clipUrl(rec,ch,i); if(cu) return cu;
  var it=AU.item(rec,ch); if(!it) return null;
  if(it.u) return it.u;
  var r=recById(rec); var f=('000'+it.f).slice(-3);
  return r.base+r.pat.replace('%03d',f);
};
AU.title=function(rec,ch,i){
  if(rec==='ruq') return AD.ruqya.name;
  var c=A.BY[ch], t=c?c.title:'';
  if(i!==undefined&&i!==null&&i!==''&&c) t=t+' · ذكر '+A.ar(+i+1);
  return t;
};
AU.hasAudio=function(rec,ch){ return !!AU.item(rec,ch); };

/* ---------- مقطع الذكر الواحد (مصدر فيه ملف لكل ذكر) ---------- */
AU.clip=function(rec,ch,i){
  if(!ITEMS||rec!==ITEMS.reciter) return null;
  if(i===undefined||i===null||i==='') return null;
  var arr=ITEMS.map[ch]; if(!arr) return null;
  var c=arr[+i]; return (c&&c.n)?c:null;
};
AU.hasClip=function(rec,ch,i){ return !!AU.clip(rec,ch,i); };
AU.clipUrl=function(rec,ch,i){ var c=AU.clip(rec,ch,i); return c?ITEMS.base+c.n+'.mp3':null; };
AU.clipCount=function(rec,ch){
  if(!ITEMS||rec!==ITEMS.reciter) return 0;
  var arr=ITEMS.map[ch]; if(!arr) return 0;
  var n=0; for(var i=0;i<arr.length;i++){ if(arr[i]&&arr[i].n) n++; }
  return n;
};
AU.reviewNote=function(rec,ch,i){
  if(!ITEMS||!ITEMS.review) return '';
  return ITEMS.review[ch+':'+i]||'';
};
AU.list=function(rec){
  var out=[];
  if(rec==='ruq') return [0];
  for(var i=1;i<=132;i++){ if(AU.item(rec,i)) out.push(i); }
  return out;
};

/* ---------- الحالة المحفوظة ---------- */
AU.S=function(){
  var S=A.S;
  if(!S.audio || typeof S.audio!=='object') S.audio={};
  var a=S.audio;
  if(!a.dl || typeof a.dl!=='object') a.dl={};
  if(!a.rec) a.rec='dur';
  if(!a.rep) a.rep='off';
  if(typeof a.seq!=='boolean') a.seq=true;
  return a;
};
AU.has=function(rec,ch,i){ return !!AU.S().dl[KEY(rec,ch,i)]; };
AU.entry=function(rec,ch,i){ return AU.S().dl[KEY(rec,ch,i)]||null; };
AU.totalBytes=function(){ var t=0,dl=AU.S().dl; for(var k in dl){ t+=(dl[k]&&dl[k].b)||0; } return t; };
AU.count=function(){ var n=0,dl=AU.S().dl; for(var k in dl){ if(dl[k]) n++; } return n; };

AU.size=function(n){
  if(!n||n<0) return '';
  var kb=n/1024;
  if(kb<1024) return A.ar(Math.max(1,Math.round(kb)))+' كيلوبايت';
  var mb=kb/1024;
  return A.ar(mb.toFixed(mb<10?1:0))+' ميجابايت';
};
AU.curDur=function(){
  if(!AU.cur) return 0;
  if(AU.cur.i!==null&&AU.cur.i!==undefined){
    var c=AU.clip(AU.cur.rec,AU.cur.ch,AU.cur.i); if(c&&c.d) return c.d;
  }
  var it=AU.item(AU.cur.rec,AU.cur.ch)||{}; return it.d||0;
};
AU.durText=function(s){
  if(!s||!isFinite(s)) return '';
  s=Math.round(s); var m=Math.floor(s/60), r=s%60;
  return A.ar(m)+':'+A.ar((r<10?'0':'')+r);
};

/* ---------- عنصر الصوت ---------- */
var audio=new Audio();
audio.preload='none';
AU.audio=audio;
AU.cur=null;      /* {rec,ch,local} */
AU.blobUrl=null;
AU.busy={};       /* تنزيلات جارية: pct */

function revoke(){ if(AU.blobUrl){ try{ URL.revokeObjectURL(AU.blobUrl); }catch(e){} AU.blobUrl=null; } }
AU.revoke=revoke;

AU.play=function(rec,ch,i){
  var asItem=(i!==undefined&&i!==null&&i!=='');
  if(asItem){ i=+i; if(!AU.hasClip(rec,ch,i)){ asItem=false; i=null; } } else { i=null; }
  if(!asItem && !AU.hasAudio(rec,ch)) return false;
  var curI=(AU.cur&&AU.cur.i!==undefined&&AU.cur.i!==null)?+AU.cur.i:null;
  if(AU.cur && AU.cur.rec===rec && AU.cur.ch===ch && curI===i){ AU.toggle(); return true; }
  var url=AU.url(rec,ch,i), k=KEY(rec,ch,i);
  function go(src,local){
    if(AU.blobUrl && AU.blobUrl!==src) revoke();
    AU.blobUrl = local ? src : null;
    AU.audio.src=src;
    AU.cur={rec:rec,ch:ch,i:i,local:local};
    var p=AU.audio.play();
    if(p&&p.catch) p.catch(function(){ A.toast('تعذّر تشغيل التسجيل'); });
    AU.paint();
  }
  function stream(){
    if(navigator.onLine===false){ A.toast('محتاج إنترنت، أو نزّل التسجيل الأول'); return; }
    go(url,false);
  }
  if(AU.has(rec,ch,i) && window.caches){
    caches.open(CACHE).then(function(c){ return c.match(url); }).then(function(res){
      if(!res){ delete AU.S().dl[k]; A.save(); AU.paint(); stream(); return; }
      return res.blob().then(function(b){ AU.blobUrl=URL.createObjectURL(b); go(AU.blobUrl,true); });
    }).catch(stream);
  } else stream();
  return true;
};

AU.toggle=function(){
  if(!AU.cur){ var first=AU.list(AU.reciter())[0]; if(first!==undefined) AU.play(AU.reciter(),first); return; }
  if(audio.paused){ var p=audio.play(); if(p&&p.catch) p.catch(function(){}); } else audio.pause();
  AU.paint();
};
AU.stop=function(){
  try{ audio.pause(); }catch(e){}
  audio.removeAttribute('src');
  try{ audio.load(); }catch(e){}
  revoke(); AU.cur=null; AU.paint();
};
AU.seekBy=function(d){
  if(!AU.cur) return;
  var dur=isFinite(audio.duration)?audio.duration:0;
  var t=audio.currentTime+d;
  audio.currentTime=Math.max(0,Math.min(dur?dur-0.4:t,t));
  AU.paint();
};
AU.step=function(dir){
  if(!AU.cur) return;
  if(AU.cur.i!==null&&AU.cur.i!==undefined){
    var c0=A.BY[AU.cur.ch], clips=[];
    if(c0) for(var k0=0;k0<c0.items.length;k0++){ if(AU.hasClip(AU.cur.rec,AU.cur.ch,k0)) clips.push(k0); }
    var ci=clips.indexOf(+AU.cur.i), cn=ci+dir;
    if(ci>=0 && cn>=0 && cn<clips.length){ AU.play(AU.cur.rec,AU.cur.ch,clips[cn]); return; }
  }
  var list=AU.list(AU.cur.rec), i=list.indexOf(AU.cur.ch);
  if(i<0){ i=0; }
  var n=i+dir;
  if(n<0||n>=list.length){ if(AU.S().seq&&dir>0){ n=0; } else { return; } }
  AU.play(AU.cur.rec,list[n]);
};
AU.repeatOne=function(){ var s=AU.S(); s.rep=(s.rep==='one'?'off':'one'); A.save(); AU.paint(); A.toast(s.rep==='one'?'تكرار التسجيل: مفعّل':'تكرار التسجيل: متوقف'); };
AU.seqToggle=function(){ var s=AU.S(); s.seq=!s.seq; A.save(); AU.paint(); A.toast(s.seq?'التشغيل المتتابع: مفعّل':'التشغيل المتتابع: متوقف'); };
AU.setRec=function(id){
  var s=AU.S(); if(s.rec===id) return;
  s.rec=id; A.save();
  A.toast('القارئ: '+AU.recName(id));
  AU.refresh();
};

audio.addEventListener('ended',function(){
  var s=AU.S();
  if(s.rep==='one'){ try{ audio.currentTime=0; audio.play(); }catch(e){} return; }
  if(s.seq && AU.cur && AU.cur.i!==null && AU.cur.i!==undefined){
    var c0=A.BY[AU.cur.ch], clips=[];
    if(c0) for(var k0=0;k0<c0.items.length;k0++){ if(AU.hasClip(AU.cur.rec,AU.cur.ch,k0)) clips.push(k0); }
    var ci=clips.indexOf(+AU.cur.i);
    if(ci>=0 && ci+1<clips.length){ AU.play(AU.cur.rec,AU.cur.ch,clips[ci+1]); return; }
  }
  if(s.seq && AU.cur){
    var list=AU.list(AU.cur.rec), i=list.indexOf(AU.cur.ch), n=i+1;
    if(n<list.length){ AU.play(AU.cur.rec,list[n]); return; }
  }
  AU.paint();
});
audio.addEventListener('play',AU.paint);
audio.addEventListener('pause',AU.paint);
audio.addEventListener('timeupdate',function(){ AU.tick(); });
audio.addEventListener('loadedmetadata',AU.paint);
audio.addEventListener('error',function(){
  if(!AU.cur) return;
  /* الملف المحفوظ مش راضي يتقرأ: نشغّل من الإنترنت بدل ما نمسح التسجيل */
  if(AU.cur.local){
    var rec=AU.cur.rec, ch=AU.cur.ch, url=AU.url(rec,ch);
    AU.cur={rec:rec,ch:ch,local:false};
    revoke();
    AU.audio.src=url;
    var p=AU.audio.play(); if(p&&p.catch) p.catch(function(){});
    A.toast('الملف المحفوظ مش اتقرأ، بنشغّل من الإنترنت');
  }
  AU.paint();
});

/* ---------- التنزيل ---------- */
AU.download=function(rec,ch,i){
  var asItem=(i!==undefined&&i!==null&&i!=='');
  if(asItem){ i=+i; if(!AU.hasClip(rec,ch,i)){ asItem=false; i=null; } } else { i=null; }
  var url=AU.url(rec,ch,i); if(!url) return;
  var k=KEY(rec,ch,i);
  if(AU.has(rec,ch,i)){ A.toast('التسجيل منزّل بالفعل'); return; }
  if(AU.busy[k]) return;
  if(!window.caches || !window.fetch){ A.toast('المتصفح ده مايدعمش حفظ التسجيلات'); return; }
  var it=AU.item(rec,ch)||{};
  AU.busy[k]={pct:0};
  AU.paint();
  fetch(url,{mode:'cors',cache:'no-store'}).then(function(res){
    if(!res.ok) throw new Error('HTTP '+res.status);
    var total=+(res.headers.get('content-length')||it.b||0);
    if(!res.body||!res.body.getReader) return res.blob().then(function(b){ return {blob:b}; });
    var reader=res.body.getReader(), chunks=[], got=0;
    function pump(){
      return reader.read().then(function(r){
        if(r.done) return {blob:new Blob(chunks,{type:'audio/mpeg'})};
        chunks.push(r.value); got+=r.value.length;
        if(total){ var pct=Math.min(99,Math.round(got/total*100)); if(pct!==AU.busy[k].pct){ AU.busy[k].pct=pct; AU.paint(); } }
        return pump();
      });
    }
    return pump();
  }).then(function(r){
    var blob=r.blob;
    var resp=new Response(blob,{headers:{'Content-Type':'audio/mpeg','Content-Length':String(blob.size)}});
    return caches.open(CACHE).then(function(c){ return c.put(url,resp); }).then(function(){
      var s=AU.S();
      s.dl[k]={b:blob.size,t:Date.now(),rec:rec,ch:ch,i:i};
      A.save();
      delete AU.busy[k];
      AU.refresh();
      A.toast('تم التنزيل ('+AU.size(blob.size)+') ✓');
      try{ if(navigator.storage&&navigator.storage.persist) navigator.storage.persist().catch(function(){}); }catch(e){}
    });
  }).catch(function(e){
    delete AU.busy[k]; AU.paint();
    A.toast('تعذّر التنزيل: '+(e&&e.message?e.message:'خطأ في الشبكة'));
  });
};

AU.remove=function(rec,ch,i){
  if(i===undefined||i==='') i=null;
  var url=AU.url(rec,ch,i), k=KEY(rec,ch,i);
  var done=function(){
    delete AU.S().dl[k]; A.save();
    var curI=(AU.cur&&AU.cur.i!==undefined)?AU.cur.i:null;
    if(AU.cur && AU.cur.rec===rec && AU.cur.ch===ch && curI===i && AU.cur.local) AU.stop();
    AU.refresh();
    A.toast('تم حذف التسجيل');
  };
  if(window.caches&&url) caches.open(CACHE).then(function(c){ return c.delete(url); }).then(done).catch(done);
  else done();
};

AU.removeAll=function(){
  var s=AU.S(), keys=Object.keys(s.dl);
  var fin=function(){ s.dl={}; A.save(); AU.stop(); AU.refresh(); A.toast('اتحذفت كل التسجيلات'); };
  if(!window.caches) return fin();
  caches.open(CACHE).then(function(c){
    return Promise.all(keys.map(function(k){
      var e=s.dl[k]; var u=e?AU.url(e.rec,e.ch,e.i):null; return u?c.delete(u):null;
    }));
  }).then(fin).catch(fin);
};

AU.persist=function(){
  try{
    if(navigator.storage&&navigator.storage.persisted) return navigator.storage.persisted();
  }catch(e){}
  return Promise.resolve(false);
};

/* ---------- الرسم ---------- */
function el(id){ return document.getElementById(id); }
function ic(n){ return A.ico(n); }

AU.refresh=function(){
  AU.paint();
  try{ if(A.parse().name==='audios') A.render(); }catch(e){}
};

AU.paint=function(){
  var mini=el('mini');
  if(!mini) return;
  if(!AU.cur){ mini.hidden=true; mini.innerHTML=''; document.body.classList.remove('mini-on'); AU.paintSheet(); return; }
  mini.hidden=false; document.body.classList.add('mini-on');
  var playing=!audio.paused && !audio.ended;
  var t=AU.title(AU.cur.rec,AU.cur.ch,AU.cur.i);
  var sub=AU.cur.rec==='ruq'?AD.ruqya.reciter:(AU.recName(AU.cur.rec)+(AU.cur.local?' · منزّل':''));
  mini.innerHTML=
    '<div class="mini-in">'+
      '<button class="mtx" data-act="au-open"><b>'+A.esc(t)+'</b><span>'+A.esc(sub)+'</span></button>'+
      '<button class="mbtn" data-act="au-toggle" aria-label="'+(playing?'إيقاف مؤقت':'تشغيل')+'">'+ic(playing?'pause':'play')+'</button>'+
      '<button class="mbtn" data-act="au-close" aria-label="إغلاق">'+ic('close')+'</button>'+
      '<div class="mprog"><i id="miniBar" style="width:0%"></i></div>'+
    '</div>';
  AU.tick();
  AU.paintSheet();
};

AU.tick=function(){
  var bar=el('miniBar');
  var dur=isFinite(audio.duration)&&audio.duration>0?audio.duration:0;
  var pct=dur?Math.min(100,audio.currentTime/dur*100):0;
  if(bar) bar.style.width=pct+'%';
  var cur=el('pCur'), tot=el('pTot'), sl=el('pSeek');
  if(cur) cur.textContent=AU.durText(audio.currentTime);
  if(tot) tot.textContent=dur?AU.durText(dur):(AU.curDur()?AU.durText(AU.curDur()):'');
  if(sl && !sl._drag){ sl.value=String(pct); }
};

AU.paintSheet=function(){
  var box=el('pSheetBody');
  if(!box) return;
  if(!AU.cur){ box.innerHTML=''; return; }
  var rec=AU.cur.rec, ch=AU.cur.ch, ci=AU.cur.i;
  var it=AU.item(rec,ch)||{};
  var clip=(ci!==null&&ci!==undefined)?AU.clip(rec,ch,ci):null;
  var playing=!audio.paused && !audio.ended;
  var s=AU.S();
  var has=AU.has(rec,ch,ci);
  var busy=AU.busy[KEY(rec,ch,ci)];
  var dur=isFinite(audio.duration)&&audio.duration>0?audio.duration:(AU.curDur()||0);
  box.innerHTML=
    '<div class="psheet">'+
      '<div class="ptop"><span class="pic">'+ic(rec==='ruq'?'radio':'headphones')+'</span>'+
        '<div style="flex:1;min-width:0"><b>'+A.esc(AU.title(rec,ch,ci))+'</b>'+
        '<span>'+A.esc(rec==='ruq'?AD.ruqya.reciter:AU.recName(rec))+((clip&&clip.d)?' · '+AU.durText(clip.d):(it.b?' · '+AU.size(it.b):''))+(AU.cur.local?' · محفوظ على جهازك':' · بث من الإنترنت')+'</span></div>'+
      '</div>'+
      '<div class="pseek"><input id="pSeek" type="range" min="0" max="100" value="0" step="0.5" aria-label="موضع التشغيل">'+
        '<div class="ptime"><span id="pCur">'+AU.durText(audio.currentTime)+'</span><span id="pTot">'+(dur?AU.durText(dur):'')+'</span></div></div>'+
      '<div class="pctrl">'+
        '<button class="pbtn sm" data-act="au-b10" aria-label="رجوع ١٠ ثوان">'+ic('rewind')+'<i>١٠</i></button>'+
        '<button class="pbtn big" data-act="au-toggle" aria-label="تشغيل">'+ic(playing?'pause':'play')+'</button>'+
        '<button class="pbtn sm" data-act="au-f10" aria-label="تقديم ١٠ ثوان">'+ic('forward')+'<i>١٠</i></button>'+
      '</div>'+
      '<div class="prow">'+
        '<button class="chip '+(s.rep==='one'?'on':'')+'" data-act="au-rep">'+ic('repeat')+' تكرار</button>'+
        '<button class="chip '+(s.seq?'on':'')+'" data-act="au-seq">'+ic('next')+' متتابع</button>'+
        '<button class="chip '+(has?'on':'')+'" data-act="au-'+(busy?'wait':(has?'del':'dl'))+'">'+ic(has?'check':'download')+' '+(busy?A.ar(busy.pct)+'٪':(has?'منزّل':'تنزيل'))+'</button>'+
        '<button class="chip" data-act="au-prev">'+ic('prev')+' السابق</button>'+
        '<button class="chip" data-act="au-next">'+ic('next')+' التالي</button>'+
      '</div>'+
      '<div class="pnote">'+A.esc(rec==='ruq'?AD.ruqya.note:(clip?'تسجيل الذكر منفرد — مش ملف الباب.':(A.BY[ch]&&A.BY[ch].items.length>1?'تسجيل الباب كامل — فيه '+A.ar(A.BY[ch].items.length)+' أذكار.':'تسجيل الذكر منفرد.')))+'</div>'+
    '</div>';
  AU.tick();
};

AU.openSheet=function(){
  if(!AU.cur) return;
  A.sheet('<div id="pSheetBody"></div>');
  AU.paintSheet();
};
AU.close=function(){ A.closeSheet(); };

/* ---------- أزرار المشغّل ---------- */
document.addEventListener('click',function(e){
  var t=e.target.closest?e.target.closest('[data-act]'):null;
  if(!t) return;
  var act=t.getAttribute('data-act');
  if(act.indexOf('au-')!==0) return;
  var rec=AU.cur?AU.cur.rec:AU.reciter();
  var ch=AU.cur?AU.cur.ch:null;
  if(act==='au-toggle'){ AU.toggle(); }
  else if(act==='au-f10'){ AU.seekBy(10); }
  else if(act==='au-b10'){ AU.seekBy(-10); }
  else if(act==='au-next'){ AU.step(1); }
  else if(act==='au-prev'){ AU.step(-1); }
  else if(act==='au-close'){ AU.stop(); }
  else if(act==='au-open'){ AU.openSheet(); }
  else if(act==='au-rep'){ AU.repeatOne(); }
  else if(act==='au-seq'){ AU.seqToggle(); }
  else if(act==='au-dl'&&ch!==null){ AU.download(rec,ch,AU.cur?AU.cur.i:null); }
  else if(act==='au-del'&&ch!==null){ AU.remove(rec,ch,AU.cur?AU.cur.i:null); }
  else if(act==='au-wait'){ A.toast('التنزيل جاري…'); }
  else if(act==='au-play'){ AU.play(t.getAttribute('data-rec'),+t.getAttribute('data-ch'),t.hasAttribute('data-i')?+t.getAttribute('data-i'):null); }
  else if(act==='au-dlitem'){ AU.download(t.getAttribute('data-rec'),+t.getAttribute('data-ch'),t.hasAttribute('data-i')?+t.getAttribute('data-i'):null); }
  else if(act==='au-delitem'){ AU.remove(t.getAttribute('data-rec'),+t.getAttribute('data-ch'),t.hasAttribute('data-i')?+t.getAttribute('data-i'):null); }
  else if(act==='au-rec'){ AU.setRec(t.getAttribute('data-id')); }
  else if(act==='au-clearall'){
    A.sheet('<h3>حذف كل التسجيلات؟</h3><p style="font-size:.8em;color:var(--muted);line-height:1.9">هيتحذف كل الصوت المنزّل من جهازك، وتقدر تنزّله تاني في أي وقت. النصوص مش هتتأثر.</p><div style="display:flex;gap:10px;margin-top:16px"><button class="btn ghost" style="flex:1;justify-content:center" data-act="au-cancel">إلغاء</button><button class="btn" style="flex:1;justify-content:center;background:#8a2f2f" data-act="au-clearyes">احذف</button></div>');
  }
  else if(act==='au-clearall-yes'||act==='au-clearyes'){ AU.close(); AU.removeAll(); }
  else if(act==='au-cancel'){ AU.close(); }
  e.stopPropagation();
},true);

document.addEventListener('input',function(e){
  if(e.target&&e.target.id==='pSeek'){
    var dur=isFinite(audio.duration)?audio.duration:0;
    if(dur){ audio.currentTime=dur*(+e.target.value)/100; }
    var c=document.getElementById('pCur'); if(c) c.textContent=AU.durText(audio.currentTime);
  }
});
document.addEventListener('pointerdown',function(e){
  if(e.target&&e.target.id==='pSeek') e.target._drag=true;
});
document.addEventListener('pointerup',function(e){
  if(e.target&&e.target.id==='pSeek') e.target._drag=false;
});

/* ---------- أزرار داخل الصفحات ---------- */
/* يُستخدم من views.js / home.js */
A.auButton=function(rec,ch,label){
  var has=AU.has(rec,ch), busy=AU.busy[KEY(rec,ch)];
  return '<button class="tool" data-act="au-play" data-rec="'+rec+'" data-ch="'+ch+'" aria-label="استماع">'+ic('play')+'<span>'+(label||'استماع')+'</span></button>';
};
/* أدوات الذكر الواحد: استماع وتنزيل لمقطع الذكر نفسه */
A.auItemTools=function(rec,ch,i){
  if(!AU.hasClip(rec,ch,i)) return '';
  var has=AU.has(rec,ch,i), busy=AU.busy[KEY(rec,ch,i)];
  var c=AU.clip(rec,ch,i);
  return '<button class="tool" data-act="au-play" data-rec="'+rec+'" data-ch="'+ch+'" data-i="'+i+'">'+ic('play')+'<span>استماع للذكر'+(c&&c.d?' · '+AU.durText(c.d):'')+'</span></button>'+
    '<button class="tool '+(has?'on':'')+'" data-act="au-'+(busy?'wait':(has?'delitem':'dlitem'))+'" data-rec="'+rec+'" data-ch="'+ch+'" data-i="'+i+'">'+ic(busy?'clock':(has?'check':'download'))+'<span>'+(busy?A.ar(busy.pct)+'٪':(has?'منزّل':'تنزيل الذكر'))+'</span></button>';
};
A.auItemNote=function(rec,ch,i){ return AU.reviewNote(rec,ch,i); };

A.auCard=function(ch){
  var rec=AU.reciter();
  if(!AU.hasAudio(rec,ch)){
    /* لو القارئ المختار ناقصه الباب، جرّب القارئ التاني */
    var alt=null;
    for(var i=0;i<AD.reciters.length;i++){ if(AU.hasAudio(AD.reciters[i].id,ch)){ alt=AD.reciters[i].id; break; } }
    if(!alt) return '';
    rec=alt;
  }
  var it=AU.item(rec,ch);
  var has=AU.has(rec,ch), busy=AU.busy[KEY(rec,ch)];
  var c=A.BY[ch];
  var multi=c&&c.items.length>1;
  var recs=AD.reciters.map(function(r){
    var ok=AU.hasAudio(r.id,ch);
    return '<button class="chip '+(r.id===rec?'on':'')+'" data-act="au-rec" data-id="'+r.id+'" '+(ok?'':'disabled style="opacity:.45"')+'>'+A.esc(r.name)+'</button>';
  }).join('');
  return '<div class="wrap" style="margin-top:10px"><div class="card acard">'+
    '<div class="arow"><span class="aic">'+ic('headphones')+'</span>'+
      '<div style="flex:1;min-width:0"><b>سماع '+(multi?'الباب':'الذكر')+'</b>'+
      '<span>'+A.esc(AU.recName(rec))+' · '+AU.size(it.b)+(it.d?' · '+AU.durText(it.d):'')+'</span></div>'+
      '<button class="abtn" data-act="au-play" data-rec="'+rec+'" data-ch="'+ch+'" aria-label="تشغيل">'+ic('play')+'</button>'+
    '</div>'+
    '<div class="achips">'+recs+'</div>'+
    '<div class="afoot">'+
      '<button class="tool '+(has?'on':'')+'" data-act="au-'+(busy?'wait':(has?'delitem':'dlitem'))+'" data-rec="'+rec+'" data-ch="'+ch+'">'+ic(busy?'clock':(has?'check':'download'))+'<span>'+(busy?A.ar(busy.pct)+'٪':(has?'منزّل':'تنزيل للجهاز'))+'</span></button>'+
      '<button class="tool" data-act="au-open">'+ic('radio')+'<span>المشغّل</span></button>'+
    '</div>'+
    (multi?'<div class="anote">ده تسجيل الباب كامل ('+A.ar(c.items.length)+' ذكر). الأذكار اللي لها تسجيل منفرد في المصدر لها زر استماع لوحدها في قايمة الأذكار.</div>':'')+
  '</div></div>';
};

/* ---------- الصفحات ---------- */
A.ROUTES.audios=function(){
  var dl=AU.S().dl, rows=[], total=0, n=0;
  var byRec={};
  for(var k in dl){
    var e=dl[k]; if(!e) continue;
    byRec[e.rec]=byRec[e.rec]||[]; byRec[e.rec].push(e); total+=e.b||0; n++;
  }
  Object.keys(byRec).forEach(function(rec){
    byRec[rec].sort(function(a,b){ return a.ch-b.ch; });
    rows.push('<div class="branchhead">'+A.esc(recById(rec).name)+'<span>'+A.ar(byRec[rec].length)+'</span></div>');
    rows.push('<div class="list" style="margin:0 18px 14px">');
    byRec[rec].forEach(function(e){
      var iv=(e.i===null||e.i===undefined)?'':' data-i="'+e.i+'"';
      rows.push('<div class="dlrow">'+
        '<button class="dplay" data-act="au-play" data-rec="'+e.rec+'" data-ch="'+e.ch+'"'+iv+' aria-label="تشغيل">'+ic('play')+'</button>'+
        '<div class="dtx"><b>'+A.esc(AU.title(e.rec,e.ch,e.i))+'</b><span>'+AU.size(e.b)+'</span></div>'+
        '<button class="dbtn" data-act="au-delitem" data-rec="'+e.rec+'" data-ch="'+e.ch+'"'+iv+' aria-label="حذف">'+ic('trash')+'</button>'+
      '</div>');
    });
    rows.push('</div>');
  });
  var html;
  if(!n){
    html='<div class="empty"><div class="big">'+A.ico('headphones')+'</div>لسه مفيش تسجيلات محفوظة.<br>من أي باب اضغط «تنزيل للجهاز» وهتلاقيه هنا.</div>'+
      '<div class="wrap" style="text-align:center"><button class="btn" data-go="library">تصفّح المكتبة</button></div>';
  } else {
    html='<div class="statgrid" style="margin-top:6px"><div class="stat"><b>'+A.ar(n)+'</b><span>تسجيل محفوظ</span></div>'+
      '<div class="stat"><b style="font-size:.92em;line-height:1.5">'+AU.size(total)+'</b><span>المساحة المستخدمة</span></div>'+
      '<div class="stat"><b>'+A.ar(100)+'٪</b><span>يعمل بدون نت</span></div></div>'+
      rows.join('')+
      '<div class="wrap" style="margin-top:6px"><button class="btn ghost" style="width:100%;justify-content:center" data-act="au-clearall">'+A.ico('trash')+' حذف كل التسجيلات</button></div>';
  }
  return {top:A.topPage('التنزيلات الصوتية',n?A.ar(n)+' تسجيل · '+AU.size(total):'تسجيلاتك على الجهاز'), html:
    '<div class="wrap"><div class="card" style="padding:12px 14px;margin-top:6px;font-size:.72em;line-height:1.9;color:var(--muted)">'+
      'التسجيلات بتتحفظ على جهازك وتفضل موجودة بعد تحديث التطبيق. لو مسحت بيانات المتصفح أو مساحة الجهاز خلصت، تتحذف.'+
    '</div></div>'+
    html+
    '<div class="footnote">تسجيلات الأبواب من <b>IslamHouse.com</b>، ومقاطع كل ذكر على حدة من <b>hisnmuslim.com</b>، والقراءة للقارئ حمد الدريهم.<br>النصوص والتطبيق شغالين عادي بدون أي تسجيل.</div>'
  };
};

A.ROUTES.ruqya=function(){
  var R=AD.ruqya;
  var has=AU.has('ruq',0), busy=AU.busy['ruq:0'];
  return {top:A.topPage('الرقية الشرعية','قرآن وأدعية ثابتة'), html:
    '<div class="wrap" style="margin-top:6px"><div class="card" style="padding:16px">'+
      '<div class="arow"><span class="aic">'+A.ico('shield')+'</span><div style="flex:1;min-width:0">'+
        '<b style="display:block;font-size:.95em">الرقية الشرعية المطولة</b>'+
        '<span style="display:block;font-size:.7em;color:var(--muted);margin-top:3px">بصوت '+A.esc(R.reciter)+'</span></div>'+
        '<button class="abtn" data-act="au-play" data-rec="ruq" data-ch="0" aria-label="تشغيل">'+A.ico('play')+'</button></div>'+
      '<div style="font-size:.72em;color:var(--ink-2);line-height:1.95;margin-top:12px">'+A.esc(R.note)+'</div>'+
      '<div style="font-size:.7em;color:var(--muted);margin-top:8px">'+AU.size(R.item.b)+' · '+AU.durText(R.item.d)+'</div>'+
      '<div class="afoot" style="margin-top:12px">'+
        '<button class="tool '+(has?'on':'')+'" data-act="au-'+(busy?'wait':(has?'delitem':'dlitem'))+'" data-rec="ruq" data-ch="0">'+A.ico(busy?'clock':(has?'check':'download'))+'<span>'+(busy?A.ar(busy.pct)+'٪':(has?'منزّل':'تنزيل للجهاز'))+'</span></button>'+
        '<button class="tool" data-act="au-open">'+A.ico('radio')+'<span>المشغّل</span></button>'+
      '</div>'+
    '</div></div>'+
    '<div class="sec-title"><span>إيه اللي في الرقية</span><span class="ln"></span></div>'+
    '<div class="wrap"><div class="card" style="padding:14px;font-size:.74em;line-height:2;color:var(--ink-2)">'+
      'الرقية الشرعية هي القرآن والأدعية الثابتة عن النبي ﷺ، زي الفاتحة وآية الكرسي والمعوذتين وبعض آيات التوحيد والاستعاذة، وتُقرأ بنيّة الشفاء مع التوكل على الله.'+
    '</div></div>'+
    '<div class="footnote">المصدر: IslamHouse.com — مادة منشورة بحقوق مفتوحة للنشر مع ذكر المصدر.<br>الرقية سبب، والشفاء من الله وحده، ولو الحالة شديدة ارجع لطبيب أو راقٍ موثوق.</div>'
  };
};

/* ---------- التهيئة ---------- */
AU.init=function(){
  if(el('mini')) return;
  var d=document.createElement('div');
  d.id='mini'; d.className='mini'; d.hidden=true;
  document.body.appendChild(d);
  AU.paint();
  try{ if(navigator.storage&&navigator.storage.persist&&AU.count()>0) navigator.storage.persist().catch(function(){}); }catch(e){}
};

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',AU.init);
else AU.init();
})();
