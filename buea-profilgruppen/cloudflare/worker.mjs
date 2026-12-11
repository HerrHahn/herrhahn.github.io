import {normalize,validate,validPlan,settings,reviewStates} from '../schema.mjs';
const schema=['CREATE TABLE IF NOT EXISTS registrations (id TEXT PRIMARY KEY NOT NULL,payload TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)','CREATE TABLE IF NOT EXISTS planning (id INTEGER PRIMARY KEY CHECK(id=1),version INTEGER NOT NULL DEFAULT 0,plan TEXT)','CREATE TABLE IF NOT EXISTS intake_reviews (registration_id TEXT PRIMARY KEY NOT NULL REFERENCES registrations(id), state TEXT NOT NULL, version INTEGER NOT NULL)','INSERT OR IGNORE INTO planning (id) VALUES (1)'];
let initialized;
async function ensureSchema(db){if(!initialized)initialized=db.batch(schema.map(sql=>db.prepare(sql))).catch(err=>{initialized=undefined;throw err;});await initialized;}
async function authorized(request,secret){
 if(!secret||secret.length<28)return false;
 const supplied=request.headers.get('Authorization')||'';if(!supplied.startsWith('Bearer ')||supplied.length>512)return false;
 const enc=new TextEncoder(),digest=s=>crypto.subtle.digest('SHA-256',enc.encode(s));
 const [a,b]=await Promise.all([digest(supplied.slice(7)),digest(secret)]);const av=new Uint8Array(a),bv=new Uint8Array(b);let diff=0;for(let i=0;i<av.length;i++)diff|=av[i]^bv[i];return diff===0;
}
async function body(req){if(!(req.headers.get('Content-Type')||'').startsWith('application/json'))return null;const limit=100000;if(Number(req.headers.get('Content-Length'))>limit)return null;
 const reader=req.body?.getReader();if(!reader)return null;const chunks=[];let size=0;while(true){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>limit){await reader.cancel();return null;}chunks.push(value);}try{return JSON.parse(await new Blob(chunks).text());}catch{return null;}}
export default {async fetch(req,env){
 const url=new URL(req.url),origin=req.headers.get('Origin');
 const allowed=(env.FRONTEND_ORIGINS||'https://herrhahn.github.io').split(',').map(s=>s.trim());
 const headers={'Cache-Control':'no-store','Content-Type':'application/json; charset=utf-8','X-Content-Type-Options':'nosniff','Vary':'Origin'};
 const reply=(obj,status=200)=>new Response(JSON.stringify(obj),{status,headers});
 if(origin&&origin!==url.origin&&!allowed.includes(origin))return reply({error:'origin'},403);
 if(origin)headers['Access-Control-Allow-Origin']=origin;
 if(req.method==='OPTIONS'){headers['Access-Control-Allow-Methods']='GET,POST,PUT,OPTIONS';headers['Access-Control-Allow-Headers']='Content-Type,Authorization';headers['Access-Control-Max-Age']='600';return new Response(null,{status:204,headers});}
 if(!env.DB||!env.ADMIN_KEY||env.ADMIN_KEY.length<28)return reply({service:'vbs-buea',ready:false},503);
 try{
  await ensureSchema(env.DB);
  if(url.pathname==='/api/status'&&req.method==='GET')return reply({service:'vbs-buea',ready:true,mode:env.MODE==='live'?'live':'demo'});
  if(url.pathname==='/api/register'&&req.method==='POST'){
   const input=await body(req);
   if(!input||typeof input.id!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.id)||!input.data||validate(input.data).length)return reply({error:'invalid'},422);
   const payload=JSON.stringify(normalize(input.data));
   const previous=await env.DB.prepare('SELECT payload FROM registrations WHERE id=?').bind(input.id).first();
   if(previous)return previous.payload===payload?reply({saved:true}):reply({error:'conflict'},409);
   if(env.LIMIT){const {success}=await env.LIMIT.limit({key:req.headers.get('CF-Connecting-IP')||'unknown'});if(!success)return reply({error:'rate'},429);}
   const inserted=await env.DB.prepare('INSERT OR IGNORE INTO registrations(id,payload) SELECT ?,? WHERE (SELECT COUNT(*) FROM registrations)<1500').bind(input.id,payload).run();
   if(!inserted.meta.changes){const retried=await env.DB.prepare('SELECT payload FROM registrations WHERE id=?').bind(input.id).first();if(retried?.payload===payload)return reply({saved:true});return reply({error:retried?'conflict':'full'},retried?409:429);}
   return reply({saved:true},201);
  }
  if(!['/api/plan','/api/review'].includes(url.pathname))return reply({error:'not-found'},404);
  if(!await authorized(req,env.ADMIN_KEY))return reply({error:'unauthorized'},401);
  if(url.pathname==='/api/review'){
   if(req.method!=='PUT')return reply({error:'method'},405);
   const item=await body(req);
   if(!item||typeof item.id!=='string'||!Number.isSafeInteger(item.version)||item.version<0||!reviewStates.includes(item.state))return reply({error:'invalid'},422);
   const result=item.version===0
     ?await env.DB.prepare('INSERT OR IGNORE INTO intake_reviews(registration_id,state,version) SELECT id,?,1 FROM registrations WHERE id=?').bind(item.state,item.id).run()
     :await env.DB.prepare('UPDATE intake_reviews SET state=?,version=version+1 WHERE registration_id=? AND version=?').bind(item.state,item.id,item.version).run();
   return result.meta.changes?reply({version:item.version+1}):reply({error:'changed'},409);
  }
  if(req.method==='GET'){
   const [roster,plan]=await env.DB.batch([env.DB.prepare('SELECT r.id,r.payload,v.state,v.version FROM registrations r LEFT JOIN intake_reviews v ON v.registration_id=r.id ORDER BY r.created_at,r.id'),env.DB.prepare('SELECT version,plan FROM planning WHERE id=1')]);
   const rows=roster.results.map(r=>({...JSON.parse(r.payload),id:r.id,review:r.state||'received',reviewVersion:r.version||0}));const state=plan.results[0];
   return reply({rows,count:rows.length,version:state.version,...(state.plan?JSON.parse(state.plan):{groups:settings(),placed:{}})});
  }
  if(req.method==='PUT'){
   const val=await body(req);if(!val||!Number.isSafeInteger(val.version)||!Number.isSafeInteger(val.count))return reply({error:'invalid'},422);
   const {results}=await env.DB.prepare('SELECT id FROM registrations').all();
   if(val.count!==results.length)return reply({error:'changed'},409);
   if(!validPlan(val.groups,val.placed,new Set(results.map(r=>r.id))))return reply({error:'invalid'},422);
   const groups=val.groups.map(({id,profile,capacity})=>({id,profile,capacity}));
   const out=await env.DB.prepare('UPDATE planning SET plan=?,version=version+1 WHERE id=1 AND version=? AND (SELECT COUNT(*) FROM registrations)=?').bind(JSON.stringify({groups,placed:val.placed}),val.version,val.count).run();
   return out.meta.changes?reply({version:val.version+1}):reply({error:'changed'},409);
  }
  return reply({error:'method'},405);
 }catch{return reply({error:'unavailable'},503);}
}};
