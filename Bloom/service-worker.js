/* Cache only Bloom's versioned application shell, never personal records. */
const CACHE = 'bloom-shell-v1';
const ASSETS = ['./','./index.html','./style.css','./app.js','./manifest.json','./vendor/chart.umd.js','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png','./icons/splash-1125x2436.png','./icons/splash-1170x2532.png','./icons/splash-1179x2556.png','./icons/splash-1284x2778.png','./icons/splash-1290x2796.png','./icons/splash-750x1334.png',...Array.from({length:4},(_,i)=>'./icons/tree-'+i+'.png')];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('bloom-shell-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
  if(event.request.mode==='navigate'){
    event.respondWith(fetch(event.request).catch(()=>caches.match('./index.html')));return;
  }
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)));
});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(clients=>{let target=clients.find(c=>c.url.startsWith(self.registration.scope));return target?target.focus():self.clients.openWindow('./index.html')}))});
