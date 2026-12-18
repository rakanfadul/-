/* سمّاع: يخلي الموقع يشتغل بدون إنترنت، ويجيب آخر نسخة أول ما يكون فيه إنترنت */
const PAGE='sama-page-v1',FILES='sama-files-v1';
const CORE=['./','index.html','manifest.json','icon-black-180.png','icon-black-512.png','preset-suwaid.json','preset-ghamdi.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(PAGE).then(c=>c.addAll(CORE)).catch(()=>{}));self.skipWaiting()});
const SHARH=['sh-v001.webp','sh-v002.webp','sh-v004.webp','sh-v005.webp','sh-v007.webp','sh-v009.webp','sh-v010.webp','sh-v011.webp','sh-v012.webp','sh-v015.webp','sh-v016.webp','sh-v019.webp','sh-v020.webp','sh-v021.webp','sh-v022.webp','sh-v023.webp','sh-v024.webp','sh-v027.webp','sh-v028.webp','sh-v030.webp','sh-v031.webp','sh-v032.webp','sh-v033.webp','sh-v034.webp','sh-v035.webp','sh-v037.webp','sh-v039.webp','sh-v040.webp','sh-v041.webp','sh-v043.webp','sh-v044.webp','sh-v045.webp','sh-v046.webp','sh-v047.webp','sh-v048.webp','sh-v049.webp','sh-v050.webp','sh-v052.webp','sh-v053.webp','sh-v054.webp','sh-v055.webp','sh-v057.webp','sh-v059.webp','sh-v060.webp','sh-v061.webp','sh-v062.webp','sh-v064.webp','sh-v065.webp','sh-v066.webp','sh-v067.webp','sh-v068.webp','sh-v069.webp','sh-v070.webp','sh-v071.webp','sh-v072.webp','sh-v073.webp','sh-v075.webp','sh-v077.webp','sh-v078.webp','sh-v079.webp','sh-v080.webp','sh-v081.webp','sh-v082.webp','sh-v083.webp','sh-v086.webp','sh-v089.webp','sh-v090.webp','sh-v092.webp','sh-v093.webp','sh-v094.webp','sh-v095.webp','sh-v096.webp','sh-v097.webp','sh-v098.webp','sh-v099.webp','sh-v101.webp','sh-v102.webp','sh-v104.webp','sh-v106.webp','sh-v107.webp','sh-v108.webp'];
// صفحات الشرح تنزل بالخلفية عشان تشتغل بدون إنترنت
const warm=async()=>{const c=await caches.open(FILES);for(const f of SHARH){try{if(!await c.match(f)){const r=await fetch(f);if(r.ok)await c.put(f,r)}}catch(e){}}};
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());warm()});
const fresh=async req=>{const c=await caches.open(PAGE);
  try{const r=await fetch(req,{cache:'no-store'});if(r.ok)c.put(req,r.clone());return r}
  catch(e){return (await c.match(req,{ignoreSearch:true}))||(req.mode==='navigate'?await c.match('index.html'):Response.error())}};
const kept=async req=>{const c=await caches.open(FILES),hit=await c.match(req);if(hit)return hit;
  const r=await fetch(req);if(r.ok&&r.status===200)c.put(req,r.clone());return r};
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);
  if(u.pathname.endsWith('version.json'))return;
  if(u.origin===location.origin){
    if(req.headers.has('range')||/\.mp3$/.test(u.pathname))return; // الصوت ينحفظ داخل التطبيق نفسه
    if(req.mode==='navigate'||/\.(html|json)$/.test(u.pathname)||u.pathname.endsWith('/'))return e.respondWith(fresh(req));
    return e.respondWith(kept(req))}
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(kept(req))});
