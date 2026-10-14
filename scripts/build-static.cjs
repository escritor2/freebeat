const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
execFileSync('tar',['-xzf','freebeat-sites-deploy.tar.gz'],{stdio:'inherit'});
for(const file of ['freebeat-ui.css','freebeat-ui.js'])fs.copyFileSync(path.join('web',file),path.join('dist',file));
const index=path.join('dist','index.html');
let html=fs.readFileSync(index,'utf8').replace(/<title>[^<]*<\/title>/,'<title>FreeBeat — Sua frequência</title>');
html=html.replace('</head>','<link rel="stylesheet" href="/freebeat-ui.css"><script defer src="/freebeat-ui.js"></script></head>');
html=html.replace(/(<meta name="theme-color" content=")[^"]*/, '$1#0c1011');
fs.writeFileSync(index,html);
const manifestPath=path.join('dist','manifest.webmanifest');
const manifest=JSON.parse(fs.readFileSync(manifestPath,'utf8'));
manifest.theme_color='#0c1011';manifest.background_color='#0c1011';
fs.writeFileSync(manifestPath,JSON.stringify(manifest,null,2));
const files=[];
function walk(folder){for(const entry of fs.readdirSync(folder,{withFileTypes:true})){if(entry.name.startsWith('.'))continue;const file=path.join(folder,entry.name);if(entry.isDirectory())walk(file);else if(entry.name!=='sw.js'&&!entry.name.endsWith('.map'))files.push('/'+path.relative('dist',file).split(path.sep).join('/'));}}
walk('dist');files.sort();
const digest=crypto.createHash('sha256');for(const file of files)digest.update(file).update(fs.readFileSync(path.join('dist',file.slice(1))));
const version=digest.digest('hex').slice(0,16);
const worker='const CACHE='+JSON.stringify('freebeat-shell-'+version)+';const FILES='+JSON.stringify(files)+';const FILE_SET=new Set(FILES);\n'+
'self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));\n'+
'self.addEventListener("activate",event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith("freebeat-shell-")&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));\n'+
'self.addEventListener("fetch",event=>{const request=event.request;if(request.method!=="GET")return;const url=new URL(request.url);if(url.origin!==self.location.origin)return;if(request.mode==="navigate")event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match("/index.html")||fetch(request);})());else if(FILE_SET.has(url.pathname))event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(url.pathname)||fetch(request);})());});\n';
fs.writeFileSync(path.join('dist','sw.js'),worker);
console.log('FreeBeat visual atualizado; cache offline '+version+'; '+files.length+' recursos.');
