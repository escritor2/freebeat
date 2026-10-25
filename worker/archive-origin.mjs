// Bind ARCHIVE_BUCKET to the private R2 bucket. Never enable public bucket access.
export default {
  async fetch(request, env) {
    if (!env.ARCHIVE_ORIGIN_TOKEN || env.ARCHIVE_ORIGIN_TOKEN.length < 32 || !env.ARCHIVE_BUCKET) return new Response('Unavailable',{status:503});
    const expected = new TextEncoder().encode(`Bearer ${env.ARCHIVE_ORIGIN_TOKEN}`);
    const supplied = new TextEncoder().encode(request.headers.get('Authorization') || '');
    const [a,b] = await Promise.all([crypto.subtle.digest('SHA-256',expected),crypto.subtle.digest('SHA-256',supplied)]);
    const x=new Uint8Array(a),y=new Uint8Array(b);let different=0;for(let i=0;i<x.length;i++)different|=x[i]^y[i];
    if(different)return new Response('Unauthorized',{status:401,headers:{'Cache-Control':'no-store'}});
    if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405});
    let key;try{key=decodeURIComponent(new URL(request.url).pathname).replace(/^\//,'');}catch{return new Response('Bad path',{status:400});}
    if(!key||key.split('/').some(s=>s==='..'||s==='.')||key.includes('\\'))return new Response('Bad path',{status:400});
    try {
      const object=request.method==='HEAD'?await env.ARCHIVE_BUCKET.head(key):await env.ARCHIVE_BUCKET.get(key,{range:request.headers});
      if(!object)return new Response('Not found',{status:404});
      const headers=new Headers({'Cache-Control':'private, no-store','Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff'});
      headers.set('Content-Type',object.httpMetadata?.contentType || (key.endsWith('.json')?'application/json':'application/octet-stream'));
      headers.set('Content-Length',String(object.range?.length??object.size));
      let status=200;
      if(object.range){const offset=object.range.offset??(object.range.suffix?Math.max(0,object.size-object.range.suffix):0);const length=object.range.length??object.size-offset;headers.set('Content-Range',`bytes ${offset}-${offset+length-1}/${object.size}`);status=206;}
      return new Response(request.method==='HEAD'?null:object.body,{status,headers});
    } catch { return new Response('Unavailable',{status:502}); }
  }
};
