const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const manifest = JSON.parse(fs.readFileSync('release-manifest.json', 'utf8'));
const hash = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
// Os .tar.gz viajam também em .tar.gz.b64 (texto) porque o envio ao GitHub só aceita UTF-8.
// Se o tar estiver ausente ou divergente do manifesto, ele é regenerado a partir do .b64.
for (const name of Object.keys(manifest.artifacts)) {
  const b64 = name + '.b64';
  const ok = fs.existsSync(name) && hash(name) === manifest.artifacts[name];
  const parts = [b64 + '.part1', b64 + '.part2'].filter(f => fs.existsSync(f));
  if (!ok && (fs.existsSync(b64) || parts.length)) {
    const text = fs.existsSync(b64) ? fs.readFileSync(b64, 'utf8') : parts.map(f => fs.readFileSync(f, 'utf8')).join('');
    fs.writeFileSync(name, Buffer.from(text.replace(/\s+/g, ''), 'base64'));
    console.log('Regenerado ' + name + ' a partir de ' + b64 + '.');
  }
}
if (hash('freebeat-sites-deploy.tar.gz') !== manifest.artifacts['freebeat-sites-deploy.tar.gz']) throw Error('Pacote de publicação divergente.');
execFileSync('tar', ['--no-same-owner', '-xzf', 'freebeat-sites-deploy.tar.gz'], { stdio: 'inherit' });
for (const [file, expected] of Object.entries(manifest.files)) {
  const full = path.resolve('dist', file);
  if (!full.startsWith(path.resolve('dist') + path.sep) || hash(full) !== expected) throw Error('Arquivo de publicação divergente: ' + file);
}
for (const f of ['freebeat-ui.css','freebeat-ui.js']) { fs.copyFileSync(path.join('web',f), path.join('dist',f)); const pub=path.join('dist','public',f); if (fs.existsSync(path.dirname(pub))) fs.copyFileSync(path.join('web',f), pub); }
const uiHash=crypto.createHash('sha256').update(fs.readFileSync('web/freebeat-ui.css')).update(fs.readFileSync('web/freebeat-ui.js')).digest('hex').slice(0,12);
for (const f of ['dist/index.html','dist/sw.js']) { if(fs.existsSync(f)){let c=fs.readFileSync(f,'utf8');c=c.replaceAll('freebeat-ui.css','freebeat-ui.css?v='+uiHash).replaceAll('freebeat-ui.js','freebeat-ui.js?v='+uiHash);c=c.replace(/freebeat-shell-[a-z0-9]+/,'freebeat-shell-'+uiHash);fs.writeFileSync(f,c);} }
console.log('FreeBeat ' + manifest.version + ' verificado; worker ' + manifest.serviceWorker + '.');
for (const [file,expected] of Object.entries(manifest.serverFiles || {})) { if(hash(file)!==expected)throw Error('Servidor divergente: '+file); }
