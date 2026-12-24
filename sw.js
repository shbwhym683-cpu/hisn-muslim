/* حصن المسلم — service worker: offline first */
var CACHE = 'hisn-v43';
var ASSETS = [
  './',
  'index.html',
  'app.css',
  'theme.css',
  'theme.js',
  'core.js',
  'home.js',
  'views.js',
  'tools.js',
  'audio-data.js',
  'audio.js',
  'audio-items.js',
  'more.js',
  'install.js',
  'update.js',
  'data.js',
  'split.js',
  'jibal-data.js',
  'jibal.js',
  'jibal.css',
  'qisas.css',
  'qisas-data.js',
  'qisas.js',
  'qisas/qisas-icon.svg',
  'qisas/garden.svg',
  'qisas/stars.svg',
  'qisas/ark-nuh.svg',
  'qisas/dunes.svg',
  'qisas/rocks.svg',
  'qisas/desert.svg',
  'qisas/storm.svg',
  'qisas/makkah.svg',
  'qisas/egypt.svg',
  'qisas/market.svg',
  'qisas/healing.svg',
  'qisas/sea.svg',
  'qisas/ocean.svg',
  'qisas/hills.svg',
  'qisas/kingdom.svg',
  'qisas/mihrab.svg',
  'qisas/spring.svg',
  'qisas/levant.svg',
  'qisas/madinah.svg',
  'manifest.webmanifest',
  'logo-160.png',
  'logo-figure.png',
  'logo-crescent.png',
  'icon-192.png',
  'icon-512.png',
  'maskable-512.png',
  'apple-touch-icon.png',
  'favicon-32.png',
  'favicon-16.png',
  'dev-avatar.png',
  'cairo.ttf',
  'amiri.ttf',
  'amiriquran.ttf'
];

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(c){
      return Promise.all(ASSETS.map(function(u){
        /* cache:'reload' عشان التحديث مايجيبش نسخة قديمة من كاش المتصفح */
        return c.add(new Request(u,{cache:'reload'})).catch(function(){ /* missing optional asset */ });
      }));
    })
  );
});

/* التحديث بيدوي: الشريط في update.js بيبعت الرسالة دي لما المستخدم يضغط «تحديث» */
self.addEventListener('message', function(e){
  if(e.data && e.data.type === 'SKIP_WAITING'){ self.skipWaiting(); }
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      /* التنزيلات الصوتية في كاش منفصل (hisn-audio-*) وما بتتمسحش مع تحديث التطبيق */
      return Promise.all(keys.filter(function(k){ return k!==CACHE && k.indexOf('hisn-audio-')!==0; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;
  var url = new URL(req.url);
  if(url.origin !== location.origin) return;

  if(req.mode === 'navigate'){
    e.respondWith(
      caches.match('index.html').then(function(hit){
        return hit || fetch(req).catch(function(){ return caches.match('./'); });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function(hit){
      if(hit) return hit;
      return fetch(req).then(function(res){
        if(res && res.status===200 && res.type==='basic'){
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(req, copy); });
        }
        return res;
      }).catch(function(){ return caches.match('index.html'); });
    })
  );
});

self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window'}).then(function(list){
    for(var i=0;i<list.length;i++){ if('focus' in list[i]) return list[i].focus(); }
    if(clients.openWindow) return clients.openWindow('./');
  }));
});
