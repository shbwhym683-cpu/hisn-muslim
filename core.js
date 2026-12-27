/* حصن المسلم — core */
var A = window.A = {};
A.H = window.HISN;
A.CH = A.H.chapters;
A.CH.forEach(function(c){ c.items.forEach(function(it,i){ it.c=c.id; it.i=i; }); });
A.BY = {}; A.CH.forEach(function(c){ A.BY[c.id]=c; });
A.ALL = []; A.CH.forEach(function(c){ c.items.forEach(function(it){ A.ALL.push(it); }); });

A.ICON = {
 sunrise:'<path d="M12 4v3M4.5 9.5l2 2M19.5 9.5l-2 2M3 18h18M6.5 18a5.5 5.5 0 0111 0"/>',
 sunset:'<path d="M12 6v3M4.5 11.5l2 2M19.5 11.5l-2 2M3 20h18M6.5 20a5.5 5.5 0 0111 0"/><path d="M9 15h6"/>',
 moon:'<path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z"/>',
 prayer:'<path d="M4 20V11a8 8 0 0116 0v9"/><path d="M8 20v-6a4 4 0 018 0v6"/><path d="M12 3v2"/>',
 bed:'<path d="M3 18v-7h13a4 4 0 014 4v3M3 11V7M3 18h18"/><circle cx="7.5" cy="8.5" r="1.5"/>',
 home:'<path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z"/>',
 book:'<path d="M4 5.5A2.5 2.5 0 016.5 3H19v15H6.5A2.5 2.5 0 004 20.5z"/><path d="M4 5.5V20.5"/><path d="M8 7h7M8 10.5h7"/>',
 food:'<path d="M4 12h16a8 8 0 01-16 0z"/><path d="M8 12V6M12 12V4M16 12V6"/>',
 travel:'<path d="M21 12l-9-7v5l-8 2v4l8-1v4l3 1v-5l6-1z"/>',
 heart:'<path d="M12 20s-7-4.6-7-9.2A4 4 0 0112 8a4 4 0 017 2.8C19 15.4 12 20 12 20z"/>',
 people:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0112 0"/><path d="M16 5.5a3 3 0 010 5.8M17 14a5 5 0 014 5"/>',
 wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16.5 14.5h.01"/>',
 heal:'<path d="M12 20s-7-4.6-7-9.2A4 4 0 0112 8a4 4 0 017 2.8C19 15.4 12 20 12 20z"/><path d="M8.5 13h2l1-2 1.5 3 1-1h1.5"/>',
 cloud:'<path d="M7 17a4 4 0 010-8 5 5 0 019.6 1.3A3.5 3.5 0 0117 17z"/><path d="M9 20l-.8 1.6M13 20l-.8 1.6"/>',
 rings:'<circle cx="9.5" cy="13.5" r="5"/><circle cx="15" cy="12" r="5"/>',
 star:'<path d="M12 3l2.3 6.2L21 11l-6.7 1.8L12 19l-2.3-6.2L3 11l6.7-1.8z"/>',
 shield:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9.5 12l2 2 3.5-4"/>',
 plane:'<path d="M3 13l18-8-6 17-3-6z"/>',
 drop:'<path d="M12 3s6 6.5 6 10.5A6 6 0 016 13.5C6 9.5 12 3 12 3z"/>',
 flower:'<circle cx="12" cy="12" r="2.2"/><path d="M12 9.8c0-2.5-1-4.8-2.5-4.8S7 6.6 8.6 8.8M14.2 12c2.5 0 4.8-1 4.8-2.5S17.4 7 15.2 8.6M12 14.2c0 2.5 1 4.8 2.5 4.8s2.5-1.6 1-3.8M9.8 12c-2.5 0-4.8 1-4.8 2.5S6.6 17 8.8 15.4"/>',
 eye:'<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"/>',
 back:'<path d="M9 5l7 7-7 7"/>',
 bookmark:'<path d="M7 4h10a1 1 0 011 1v15l-6-4-6 4V5a1 1 0 011-1z"/>',
 share:'<circle cx="17" cy="6" r="2.5"/><circle cx="6.5" cy="12" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M15 7.4L8.5 10.8M8.5 13.2L15 16.6"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 bell:'<path d="M6 16V11a6 6 0 1112 0v5l1.5 2.5h-15z"/><path d="M10 21h4"/>',
 chart:'<path d="M4 20V10M10 20V5M16 20v-7M22 20H2"/>',
 counter:'<circle cx="12" cy="12" r="8.5"/><path d="M9 12h6M12 9v6"/>',
 close:'<path d="M6 6l12 12M18 6L6 18"/>',
 install:'<path d="M12 4v10M8 11l4 4 4-4M4 19h16"/>',
 chevron:'<path d="M15 5l-7 7 7 7"/>',
 trash:'<path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'
};
A.ico = function(n,cls){ return '<svg class="'+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true">'+(A.ICON[n]||A.ICON.spark)+'</svg>'; };

/* شعار التطبيق الداخلي: شخص بلا وش رافع إيديه بالدعاء + هلال.
   الشكل والألوان من theme.css (--logo-*) فهو بيتلوّن مع الثيم. */
A.logoMark = function(cls){ return '<span class="mark logo'+(cls?' '+cls:'')+'" aria-hidden="true"><i class="lg-f"></i><i class="lg-c"></i></span>'; };
var ico = A.ico;

/* ---------- store ---------- */
var KEY='hisn.v1';
var DEF={fav:[],done:{},cnt:{},theme:'emerald',scale:1,vib:true,notif:false,
 rem:[{id:'r1',t:'06:30',title:'أذكار الصباح',c:27,on:true},
      {id:'r2',t:'17:30',title:'أذكار المساء',c:133,on:true},
      {id:'r3',t:'22:30',title:'أذكار النوم',c:28,on:true}],
 stats:{},last:null,tas:{total:0,day:{},target:33,dh:0},fired:{},audio:{dl:{},rec:'dur',rep:'off',seq:true}};
A.S = (function(){ try{ var raw=localStorage.getItem(KEY); if(raw){ var o=JSON.parse(raw); for(var k in DEF){ if(!(k in o)) o[k]=DEF[k]; } return o; } }catch(e){} return JSON.parse(JSON.stringify(DEF)); })();
/* ترحيل: تذكير المساء القديم كان مربوط بباب ٢٧ قبل ما البابين يتفصلوا */
try{ (A.S.rem||[]).forEach(function(r){ if(r && r.c===27 && /مساء/.test(r.title||'')) r.c=133; }); }catch(e){}
A.SAVE_OK = true;
A.save = function(){ try{ localStorage.setItem(KEY,JSON.stringify(A.S)); }catch(e){ A.SAVE_OK=false; } };

/* ---------- helpers ---------- */
A.ar = function(n){ return String(n).replace(/[0-9]/g,function(d){ return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
function pad(n){ return n<10?'0'+n:''+n; }
A.tk = function(d){ d=d||new Date(); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); };
A.nz = function(s){ return String(s||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064A0-9\s]/g,' ').replace(/\s+/g,' ').trim(); };
A.esc = function(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); };
A.body = function(t){ return A.esc(t).replace(/﴿([^﴾]*)﴾/g,'<span class="q">﴿$1﴾</span>'); };
A.idOf = function(it){ return it.c+':'+it.i; };
A.chapDone = function(c){ var n=0; c.items.forEach(function(it){ if(A.S.done[A.idOf(it)]) n++; }); return n; };
/* العدّاد الكلي (كل الأيام) وشارات الإنجاز — مش بيتأثروا بتجديد اليوم */
A.totalDone = function(){ return A.S.allDone||0; };
A.chapDoneAll = function(){ var n=0; for(var k in A.S.chapAll){ if(A.S.chapAll[k]) n++; } return n; };
/* بيتنادى لما ذكر يتعلّم «تمّ الذكر»: بيزوّد العدّاد الكلي وبيسجّل الباب لو كمل */
A.countDone = function(id){
  A.S.allDone=(A.S.allDone||0)+1;
  var cid=+String(id).split(':')[0], c=A.BY[cid];
  if(c && c.items.length && A.chapDone(c)===c.items.length) A.S.chapAll[c.id]=true;
};

/* ---------- التجديد اليومي ----------
   حالة «تمّ الذكر» والعدّاد بتخص اليوم الحالي بس. أول ما تاريخ الجهاز (محلي)
   يتغيّر، done وcnt بيرجعوا صفر لوحدهم أول ما التطبيق يرسم أو يرجع للشاشة.
   الإحصائيات (stats) والعدّاد الكلي (allDone) والشارات بتفضل زي ما هي. */
A.S.chapAll = A.S.chapAll || {};
if(typeof A.S.allDone!=='number'){
  var _nd=0;
  for(var _k in A.S.done){ if(A.S.done[_k]) _nd++; }
  A.S.allDone=_nd;
  A.CH.forEach(function(c){ if(c.items.length && A.chapDone(c)===c.items.length) A.S.chapAll[c.id]=true; });
}
A.rollDay = function(){
  var k=A.tk();
  if(A.S.day===k) return false;
  A.S.day=k; A.S.done={}; A.S.cnt={}; A.save();
  return true;
};
A.rollDay();
A.favHas = function(it){ return A.S.fav.indexOf(A.idOf(it))>-1; };
A.toast = function(m){ var t=document.getElementById('toast'); t.textContent=m; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('show'); },1900); };
A.vibrate = function(ms){ if(A.S.vib && navigator.vibrate){ try{ navigator.vibrate(ms||12); }catch(e){} } };
A.hijri = function(){ try{ return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(new Date()); }catch(e){ return ''; } };
A.greg = function(){ try{ return new Intl.DateTimeFormat('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date()); }catch(e){ return ''; } };
A.greet = function(){ var h=new Date().getHours(); return (h>=4&&h<12)?'صباح الخير':'مساء الخير'; };
A.timeAr = function(t){ var p=t.split(':'),h=+p[0],m=p[1]; var ap=h<12?'ص':'م'; var hh=h%12; if(hh===0)hh=12; return A.ar(hh)+':'+A.ar(m)+' '+ap; };
A.today = function(){ var k=A.tk(); if(!A.S.stats[k]) A.S.stats[k]={d:0,t:0}; return A.S.stats[k]; };
A.streak = function(){ var n=0, d=new Date(); for(var i=0;i<400;i++){ var k=A.tk(d); var s=A.S.stats[k]; if(s && (s.d>0||s.t>0)){ n++; } else if(i>0){ break; } d=new Date(d.getTime()-86400000); } return n; };

/* ---------- router ---------- */
A.ROUTES = {};
A.parse = function(){ var h=location.hash.replace(/^#\/?/,''); var p=h?h.split('/'):[]; return {name:p[0]||'home',args:p.slice(1)}; };
A.go = function(h){ if(('#'+h)===location.hash){ A.render(); } else { location.hash=h; } };
A.back = function(){ if(history.length>1) history.back(); else A.go('home'); };
A.render = function(){
  A.rollDay();               /* يوم جديد = حالة جديدة */
  var r=A.parse(); var fn=A.ROUTES[r.name]||A.ROUTES.home;
  var out=fn?fn(r.args):null;
  if(!out){ A.go('home'); return; }
  document.getElementById('topbar').innerHTML=out.top||'';
  document.getElementById('view').innerHTML=out.html||'';
  document.getElementById('tabbar').innerHTML=A.navBar(r.name);
  document.documentElement.setAttribute('data-theme',(A.themeOf?A.themeOf():(A.S.theme||'emerald')));
  document.documentElement.style.setProperty('--fs',String(A.S.scale));
  window.scrollTo(0,0);
  try{ document.dispatchEvent(new CustomEvent('hisn:rendered',{detail:{route:r.name}})); }catch(e){}
};
window.addEventListener('hashchange',A.render);
/* التطبيق فاتح والتاريخ اتغيّر (نص الليل أو رجوع من الخلفية): يتجدّد لوحده */
document.addEventListener('visibilitychange',function(){ if(!document.hidden && A.rollDay()) A.render(); });
setInterval(function(){ if(A.rollDay()) A.render(); },60000);

A.navBar = function(cur){
  var tabs=[['home','الرئيسية','home'],['library','المكتبة','book'],['tasbih','المسبحة','counter'],['search','البحث','search'],['fav','المفضلة','bookmark'],['rem','التذكيرات','bell'],['prog','إنجازاتي','chart'],['set','الإعدادات','gear']];
  var map={home:'home',guide:'home',library:'library',cat:'library',sec:'library',ch:'library',d:'library',audios:'library',ruqya:'library',jibal:'library',jcat:'library',jitem:'library',qisas:'library',qstory:'library',tasbih:'tasbih',search:'search',fav:'fav',rem:'rem',prog:'prog',set:'set'};
  var act=map[cur]||'home';
  return tabs.map(function(t){
    return '<button class="tab '+(act===t[0]?'on':'')+'" data-go="'+t[0]+'">'+ico(t[2])+'<span>'+t[1]+'</span></button>';
  }).join('');
};
A.topHome = function(){
  return '<div class="brand">'+A.logoMark()+'<div><h1>حصن المسلم</h1><div class="tag">رفيقك اليومي للذكر والدعاء</div></div></div>'+
   '<button class="iconbtn" data-go="rem" aria-label="التذكيرات">'+ico('bell')+'</button>'+
   '<button class="iconbtn" data-go="set" aria-label="الإعدادات">'+ico('gear')+'</button>';
};
A.topPage = function(title,sub,right){
  return '<button class="iconbtn" data-back aria-label="رجوع">'+ico('back')+'</button>'+
   '<div class="brand"><div style="min-width:0"><h1>'+A.esc(title)+'</h1>'+(sub?'<div class="tag">'+A.esc(sub)+'</div>':'')+'</div></div>'+(right||'');
};
A.srcLine = function(it){
  var s='<b>حصن المسلم '+A.ar(it.h)+'</b>';
  if(it.r) s+=' · '+A.esc(it.r);
  return s;
};
