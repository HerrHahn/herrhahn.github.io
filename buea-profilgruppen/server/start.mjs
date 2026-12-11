import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {DatabaseSync} from 'node:sqlite';
import worker from '../cloudflare/worker.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const port=Number(process.env.PORT||3000);
const {DATA_DIR,ADMIN_KEY,PUBLIC_ORIGIN}=process.env;
if(!DATA_DIR||!path.isAbsolute(DATA_DIR)||!ADMIN_KEY||ADMIN_KEY.length<28||!PUBLIC_ORIGIN){
  throw Error('Set DATA_DIR (absolute path), ADMIN_KEY (at least 28 characters) and PUBLIC_ORIGIN.');
}
const origin=new URL(PUBLIC_ORIGIN).origin;
const mode=process.env.MODE==='live'?'live':'demo';
if(mode==='live'&&!origin.startsWith('https://'))throw Error('Live mode requires an HTTPS public origin.');
process.umask(0o077);
fs.mkdirSync(DATA_DIR,{recursive:true,mode:0o700});
const sqlite=new DatabaseSync(path.join(DATA_DIR,'aufnahme.sqlite'));
sqlite.exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000');
function statement(sql,args=[]){
  return {
    sql,bind:(...v)=>statement(sql,v),
    first:()=>sqlite.prepare(sql).get(...args),
    all:()=>({results:sqlite.prepare(sql).all(...args)}),
    run:()=>({meta:sqlite.prepare(sql).run(...args)})
  };
}
const db={
  prepare:sql=>statement(sql),
  batch(statements){
    sqlite.exec('BEGIN');
    try{
      const result=statements.map(s=>s.sql.startsWith('SELECT')?s.all():s.run());
      sqlite.exec('COMMIT');return Promise.resolve(result);
    }catch(error){sqlite.exec('ROLLBACK');return Promise.reject(error);}
  }
};
const hits=new Map();
const sweep=setInterval(()=>{const now=Date.now();for(const [ip,entry] of hits)if(entry.until<=now)hits.delete(ip);},60000);
sweep.unref();
const env={DB:db,ADMIN_KEY,MODE:mode,FRONTEND_ORIGINS:origin,LIMIT:{limit({key}){
  const now=Date.now();let entry=hits.get(key);
  if(!entry||entry.until<=now){entry={until:now+60000,count:0};hits.set(key,entry);}
  return {success:++entry.count<=120};
}}};
const assets=new Map(Object.entries({
  '/':'text/html','/index.html':'text/html','/app.mjs':'text/javascript','/lang.mjs':'text/javascript',
  '/schema.mjs':'text/javascript','/config.mjs':'text/javascript','/style.css':'text/css',
  '/assets/logo.png':'image/png','/assets/campus.webp':'image/webp'
}));
const server=http.createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Cache-Control','no-store');res.setHeader('X-Frame-Options','DENY');
  try{
    const pathname=new URL(req.url,'http://localhost').pathname;
    if(pathname.startsWith('/api/')){
      const headers=new Headers();
      for(const name of ['origin','content-type','authorization'])if(req.headers[name])headers.set(name,req.headers[name]);
      // The loopback reverse proxy overwrites X-Real-IP. Never trust a client-supplied Cloudflare header.
      headers.set('CF-Connecting-IP',String(req.headers['x-real-ip']||req.socket.remoteAddress));
      if(Number(req.headers['content-length'])>100000){res.writeHead(413);res.end();return;}
      let length=0;const chunks=[];
      for await(const chunk of req){length+=chunk.length;if(length>100000){res.writeHead(413);res.end();return;}chunks.push(chunk);}
      const response=await worker.fetch(new Request(origin+pathname,{method:req.method,headers,body:length?Buffer.concat(chunks):undefined}),env);
      res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));return;
    }
    const type=assets.get(pathname);
    if(!['GET','HEAD'].includes(req.method)||!type){res.writeHead(404);res.end();return;}
    res.setHeader('Content-Security-Policy',"default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");
    res.setHeader('Content-Type',type+(type.startsWith('text/')?'; charset=utf-8':''));
    if(req.method==='HEAD'){res.end();return;}
    res.end(await fs.promises.readFile(path.join(root,pathname==='/'?'index.html':pathname.slice(1))));
  }catch{if(!res.headersSent)res.writeHead(503);res.end();}
});
server.requestTimeout=15000;
server.listen(port,'127.0.0.1',()=>console.log('BÜA intake ('+mode+') listening on loopback port '+port));
