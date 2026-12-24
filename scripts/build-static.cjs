const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const manifest = JSON.parse(fs.readFileSync('release-manifest.json', 'utf8'));
const hash = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
if (hash('freebeat-sites-deploy.tar.gz') !== manifest.artifacts['freebeat-sites-deploy.tar.gz']) throw Error('Pacote de publicação divergente.');
execFileSync('tar', ['-xzf', 'freebeat-sites-deploy.tar.gz'], { stdio: 'inherit' });
for (const [file, expected] of Object.entries(manifest.files)) {
  const full = path.resolve('dist', file);
  if (!full.startsWith(path.resolve('dist') + path.sep) || hash(full) !== expected) throw Error('Arquivo de publicação divergente: ' + file);
}
for (const f of ['freebeat-ui.css','freebeat-ui.js']) { fs.copyFileSync(path.join('web',f), path.join('dist',f)); const pub=path.join('dist','public',f); if (fs.existsSync(path.dirname(pub))) fs.copyFileSync(path.join('web',f), pub); }
const uiHash=crypto.createHash('sha256').update(fs.readFileSync('web/freebeat-ui.css')).update(fs.readFileSync('web/freebeat-ui.js')).digest('hex').slice(0,12);
for (const f of ['dist/index.html','dist/sw.js']) { if(fs.existsSync(f)){let c=fs.readFileSync(f,'utf8');c=c.replaceAll('freebeat-ui.css','freebeat-ui.css?v='+uiHash).replaceAll('freebeat-ui.js','freebeat-ui.js?v='+uiHash);c=c.replace(/freebeat-shell-[a-z0-9]+/,'freebeat-shell-'+uiHash);fs.writeFileSync(f,c);} }
console.log('FreeBeat ' + manifest.version + ' verificado; worker ' + manifest.serviceWorker + '.');
for (const [file,expected] of Object.entries(manifest.serverFiles || {})) { if(hash(file)!==expected)throw Error('Servidor divergente: '+file); }
