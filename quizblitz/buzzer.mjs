// Cloudflare Worker. Bind a dedicated D1 database as DB.
const site = "https://herrhahn.github.io";
const headers = {"Access-Control-Allow-Origin": site, "Cache-Control":"no-store"};
const send = (body,status=200)=>Response.json(body,{status,headers});
const key = ()=>crypto.randomUUID().replaceAll("-","");
const valid = k=>typeof k==="string" && /^[a-f0-9]{32}$/.test(k);
const columns = "cycle,active,blocked,winner,rev";
const seen = [0,1,2,3,4].map(i=>"p"+i);
const names = seen.map((_,i)=>"n"+i);
const schema = "CREATE TABLE IF NOT EXISTS games (id TEXT PRIMARY KEY, host TEXT NOT NULL, expires INTEGER NOT NULL, cycle INTEGER DEFAULT 0, active INTEGER DEFAULT 0, blocked INTEGER DEFAULT 0, winner INTEGER DEFAULT -1, rev INTEGER DEFAULT 0, k0 TEXT,k1 TEXT,k2 TEXT,k3 TEXT,k4 TEXT,p0 INTEGER DEFAULT 0,p1 INTEGER DEFAULT 0,p2 INTEGER DEFAULT 0,p3 INTEGER DEFAULT 0,p4 INTEGER DEFAULT 0,n0 TEXT,n1 TEXT,n2 TEXT,n3 TEXT,n4 TEXT)";
export default {
 async fetch(req,env){
  if(req.method!=="POST" || req.headers.get("Origin")!==site) return send({error:"origin"},403);
  if(+req.headers.get("Content-Length")>1024) return send({},413);
  const x=await req.json().catch(()=>null);
  if(!x || typeof x!=="object") return send({},400);
  const {id,token,team,action,cycle,rev}=x, now=Date.now();
  const sql=(q,...v)=>v.length?env.DB.prepare(q).bind(...v):env.DB.prepare(q);
  if(action==="create"){
   const room={id:key(),host:key(),keys:seen.map(key),expires:now+21600000};
   await sql(schema).run();
   await env.DB.batch([sql("DELETE FROM games WHERE expires <= ?",now),
    sql("INSERT INTO games (id,host,expires,k0,k1,k2,k3,k4) VALUES (?,?,?,?,?,?,?,?)",room.id,room.host,room.expires,...room.keys)]);
   return send(room);
  }
  const host=team===-1;
  if(!valid(id)||!valid(token)||!Number.isInteger(team)||team< -1||team>4) return send({},400);
  const where="id=? AND "+(host?"host":"k"+team)+"=? AND expires>?";
  const args=[id,token,now];
  const fields=columns+","+names.join(",")+(host?","+seen.join(","):"");
  let row;
  if(host && ["open","close","retry","reset"].includes(action) && Number.isSafeInteger(rev)){
   const set={
    open:"active=1,blocked=0,winner=-1",
    close:"active=0,blocked=0,winner=-1",
    reset:"active=1,blocked=0,winner=-1",
    retry:"active=1,blocked=blocked | (1 << winner),winner=-1"
   }[action];
   row=await sql("UPDATE games SET "+set+",cycle=cycle+1,rev=rev+1 WHERE "+where+" AND rev=?"+(action==="retry"?" AND winner>=0":"")+" RETURNING "+fields,...args,rev).first();
   if(!row) return send({error:"conflict"},409);
  }else if(!host && action==="buzz" && Number.isSafeInteger(cycle)){
   // The conditional update assigns exactly one winner for this activation.
   row=await sql("UPDATE games SET winner=?,rev=rev+1 WHERE "+where+" AND active=1 AND winner=-1 AND cycle=? AND (blocked & ?)=0 RETURNING "+fields,team,...args,cycle,1<<team).first();
  }else if(!host && action==="name" && typeof x.name==="string"){
   const name=Array.from(x.name.normalize("NFC").replace(/[\p{C}<>]/gu,"").trim().replace(/\s+/gu," ")).slice(0,18).join("");
   row=await sql("UPDATE games SET n"+team+"=?,p"+team+"=? WHERE "+where+" AND active=0 RETURNING "+fields,name,now,...args).first();
   if(!row)return send({},409);
  }else if(!host && action==="ping"){
   row=await sql("UPDATE games SET p"+team+"=? WHERE "+where+" RETURNING "+fields,now,...args).first();
  }else if(action!=="state") return send({},400);
  if(!row) row=await sql("SELECT "+fields+" FROM games WHERE "+where,...args).first();
  if(!row) return send({},404);
  if(host) row.online=seen.map(k=>now-row[k]<16000);
  return send(row);
 }
};
