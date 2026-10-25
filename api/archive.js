const { Readable } = require('node:stream');
const { createHash } = require('node:crypto');
const core = require('../server/archive-core.cjs');
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  const send = (status, body) => res.status(status).json(body);
  let cfg;
  try { cfg = core.config(); } catch { return send(503, { error:'Acervo ainda não configurado pelo administrador.' }); }
  const route = req.query?.route || 'status';
  if (req.method === 'POST') {
    const origin = req.headers.origin;
    if (!origin || origin !== `https://${req.headers.host}` || req.headers['sec-fetch-site'] === 'cross-site') return send(403,{error:'Origem não permitida.'});
    if (!(req.headers['content-type'] || '').startsWith('application/json')) return send(415,{error:'Formato inválido.'});
    if (route === 'lock') { res.setHeader('Set-Cookie',core.cookie('',0)); return send(200,{enabled:false}); }
    if (route !== 'unlock') return send(404,{error:'Não encontrado.'});
    // Per-instance backstop. Configure a distributed IP limit for this route in Vercel WAF.
    const ip = String(req.headers['x-vercel-forwarded-for'] || req.socket?.remoteAddress || 'unknown');
    if (!core.consumeAttempt(ip)) { res.setHeader('Retry-After','900'); return send(429,{error:'Muitas tentativas. Aguarde 15 minutos.'}); }
    try {
      if (!await core.verify(req.body?.password,cfg.hash)) return send(401,{error:'Senha do acervo incorreta.'});
      const access = core.seal({kind:'session',exp:Math.floor(Date.now()/1000)+core.TTL},cfg.key);
      res.setHeader('Set-Cookie',core.cookie(access)); return send(200,{enabled:true});
    } catch { return send(503,{error:'Não foi possível ativar o acervo.'}); }
  }
  if (!['GET','HEAD'].includes(req.method)) { res.setHeader('Allow','GET, HEAD, POST'); return send(405,{error:'Método não permitido.'}); }
  const access = core.session(req,cfg);
  if (route === 'status') return send(200,{enabled:!!access});
  if (!access) return send(401,{error:'Ative o acervo com a senha nas configurações avançadas.'});
  if (route === 'audio') {
    const track = core.open(req.query.token,cfg.key);
    if (track?.kind !== 'audio') return send(403,{error:'Link expirado. Reative o acervo.'});
    try {
      const url = core.audioUrl(track.url,cfg);
      const range = req.headers.range;
      if (range && !/^bytes=\d*-\d*$/.test(range)) return send(416,{error:'Intervalo inválido.'});
      const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),30000);
      let upstream;
      try { upstream = await fetch(url,{method:req.method,redirect:'error',headers:{Authorization:`Bearer ${cfg.originToken}`,...(range?{Range:range}:{})},signal:controller.signal}); } finally { clearTimeout(timeout); }
      res.status(upstream.status);
      for (const key of ['content-type','content-length','content-range','accept-ranges']) { const value=upstream.headers.get(key);if(value)res.setHeader(key,value); }
      if (req.method === 'HEAD' || !upstream.body) return res.end();
      const stream=Readable.fromWeb(upstream.body);req.on('aborted',()=>stream.destroy());stream.on('error',()=>res.destroy());return stream.pipe(res);
    } catch { if (!res.headersSent) return send(502,{error:'Áudio indisponível no momento.'}); return res.end(); }
  }
  if (route !== 'catalog') return send(404,{error:'Não encontrado.'});
  try {
    const upstream=await fetch(cfg.catalog,{redirect:'error',headers:{Authorization:`Bearer ${cfg.originToken}`},signal:AbortSignal.timeout(15000)});
    if (!upstream.ok) throw Error('catalog');
    const reader=upstream.body.getReader();let size=0;const chunks=[];
    try { while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>8*1024*1024){await reader.cancel();throw Error('size');}chunks.push(Buffer.from(value));} } finally { reader.releaseLock(); }
    const data=JSON.parse(Buffer.concat(chunks).toString());if(!Array.isArray(data)||data.length>15000)throw Error('format');
    const songs=data.flatMap((item,index)=>{
      try {
        if(!item||typeof item!=='object')return [];
        const url=core.itemAudioUrl(item,cfg);
        const token=core.seal({kind:'audio',url,exp:access.exp},cfg.key);
        return [{id:String(item.id||createHash('sha256').update(new URL(url).pathname).digest('hex').slice(0,24)),titulo:String(item.titulo||item.title||'Música'),artista:String(item.artista||item.artist||''),genero:String(item.genero||item.genre||''),url:`/api/archive?route=audio&token=${token}`}];
      } catch { return []; }
    });
    if(!songs.length)throw Error('empty');return send(200,songs);
  } catch { return send(502,{error:'Não foi possível carregar o acervo. Tente novamente.'}); }
};
