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
console.log('FreeBeat ' + manifest.version + ' verificado; worker ' + manifest.serviceWorker + '.');
for (const [file,expected] of Object.entries(manifest.serverFiles || {})) { if(hash(file)!==expected)throw Error('Servidor divergente: '+file); }
