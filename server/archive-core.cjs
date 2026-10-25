const crypto = require('node:crypto');
const { promisify } = require('node:util');
const scrypt = promisify(crypto.scrypt);
const attempts = new Map();
const COOKIE = '__Host-freebeat_archive';
const TTL = 7 * 24 * 60 * 60;
function config(env = process.env) {
  const hash = env.ARCHIVE_PASSWORD_HASH || '';
  if (!/^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/.test(hash) || (env.ARCHIVE_SESSION_SECRET || '').length < 32 || (env.ARCHIVE_ORIGIN_TOKEN || '').length < 32) throw Error('Acervo ainda não configurado pelo administrador.');
  const catalog = new URL(env.ARCHIVE_CATALOG_URL);
  if (catalog.protocol !== 'https:' || catalog.username || catalog.password) throw Error('Configuração de acervo inválida.');
  const key = crypto.createHash('sha256').update(env.ARCHIVE_SESSION_SECRET + ':' + hash + ':' + (env.ARCHIVE_REVISION || '1')).digest();
  const legacyOrigin = env.ARCHIVE_LEGACY_ORIGIN ? new URL(env.ARCHIVE_LEGACY_ORIGIN).origin : null;
  return { hash, catalog, key, originToken:env.ARCHIVE_ORIGIN_TOKEN, legacyOrigin };
}
function seal(data, key) {
  const iv = crypto.randomBytes(12), cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const content = Buffer.concat([cipher.update(JSON.stringify(data)), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), content]).toString('base64url');
}
function open(token, key) {
  try {
    if (!token || token.length > 12000) return null;
    const raw = Buffer.from(token, 'base64url');
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, raw.subarray(0,12));
    decipher.setAuthTag(raw.subarray(12,28));
    const data = JSON.parse(Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString());
    return Number.isFinite(data.exp) && data.exp > Date.now() / 1000 ? data : null;
  } catch { return null; }
}
function session(req, cfg) {
  const cookie = (req.headers.cookie || '').split(';').map(x => x.trim()).find(x => x.startsWith(COOKIE + '='));
  const data = open(cookie?.slice(COOKIE.length + 1), cfg.key);
  return data?.kind === 'session' ? data : null;
}
function cookie(value, age = TTL) { return `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`; }
async function verify(password, hash) {
  if (typeof password !== 'string' || [...password].length < 10 || Buffer.byteLength(password) > 256) return false;
  const [, salt, expected] = hash.split('$');
  const actual = await scrypt(password, salt, 64);
  return crypto.timingSafeEqual(actual, Buffer.from(expected, 'hex'));
}
function consumeAttempt(ip) {
  const now = Date.now();
  for (const [key, value] of attempts) if (value.until < now) attempts.delete(key);
  const entry = attempts.get(ip) || { count:0, until:now + 15*60*1000 };
  if (entry.count >= 5 || attempts.size >= 10000) return false;
  entry.count++; attempts.set(ip, entry); return true;
}
function audioUrl(value, cfg) {
  if (typeof value !== 'string' || !value.trim()) throw Error('Link de áudio ausente.');
  const url = new URL(value, cfg.catalog);
  if (cfg.legacyOrigin && url.origin === cfg.legacyOrigin) return new URL(url.pathname + url.search, cfg.catalog.origin).href;
  if (url.origin !== cfg.catalog.origin || url.username || url.password || url.hash) throw Error('Link de áudio inválido.');
  return url.href;
}
function itemAudioUrl(item, cfg) {
  const path = item.caminho_relativo || item.caminho || item.path;
  if (typeof path === 'string' && path.trim()) {
    const key = path.replace(/^musicas_nuvem\//,'').replace(/^\/+/, '');
    return audioUrl('/' + key.split('/').map(encodeURIComponent).join('/'),cfg);
  }
  return audioUrl(item.url || item.uri || item.audioUrl || item.link,cfg);
}
module.exports = { config, seal, open, session, cookie, verify, consumeAttempt, audioUrl, itemAudioUrl, TTL };
