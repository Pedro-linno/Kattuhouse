self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={title:'Katta House',body:'Novo interesse em um imóvel',url:'/#admin'};
  try{d={...d,...e.data.json()}}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'icon-192.png',badge:'favicon-48.png',data:{url:d.url},tag:'lead',renotify:true}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const u=(e.notification.data&&e.notification.data.url)||'/#admin';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    for(const c of l){if('focus' in c){c.navigate(u);return c.focus()}}
    return self.clients.openWindow(u);
  }));
});
