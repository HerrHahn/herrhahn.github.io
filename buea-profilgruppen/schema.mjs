export const profiles = ['food','metal','social','wood','logistics'];
export const degrees = ['none','hsa','qhsa','msa','qmsa','other'];
export const goals = ['hsa','qhsa','msa','qmsa','fhr','abi','undecided','other'];
export const steps = [['first','last','birthday','birthplace','town','nationality','religion'],['school','english','degree','goal','application'],['profile','profile2','profile3','club']];
export const fields = steps.flat();
export const optional = ['religion','nationality','club'];
export const sample = {first:'Mika',last:'Muster',birthday:'2010-03-16',birthplace:'Musterstadt',town:'Beispieldorf',nationality:'deutsch',religion:'',school:'Beispielschule',english:'5',degree:'hsa',goal:'msa',application:'no',profile:'wood',profile2:'metal',profile3:'logistics',club:'Eintracht Frankfurt'};
export function validate(data, today=new Date().toISOString().slice(0,10)) {
  if (!data || typeof data !== 'object') return fields;
  return fields.filter(key=>{
    const v=data[key];
    if(typeof v!=='string' || v.trim().length>100) return true;
    if(!v.trim()) return !optional.includes(key);
    if(key==='application')return !['yes','no'].includes(v);
    if(key==='degree')return !degrees.includes(v);
    if(key==='goal')return !goals.includes(v);
    if(['profile','profile2','profile3'].includes(key)){const ix=['profile','profile2','profile3'].indexOf(key);return !profiles.includes(v)||['profile','profile2','profile3'].slice(0,ix).some(k=>data[k]===v);}
    if(key==='english')return !/^(?:[0-9]|1[0-5])$/.test(v);
    if(key==='birthday'){
      if(!/^\d{4}-\d{2}-\d{2}$/.test(v)||v<'1900-01-01'||v>today)return true;
      const d=new Date(v+'T12:00:00Z');return !Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==v;
    }
    return /[\u0000-\u001f]/.test(v);
  });
}
export function normalize(data) { return Object.fromEntries(fields.map(k=>[k,String(data[k]??'').trim()])); }
export function demoRows() {
  const first=['Lina','Amir','Alex','Jona','Mia','Robin','Sam','Daria','Eli','Romy','Kian','Lou','Toni','Nika','Jan','Maja','Elif','Leon'];
  const mix=['food','wood','social','metal','logistics','social','wood','food','metal','wood','social','food','logistics','wood','metal','social','food','logistics'];
  return first.map((name,i)=>({id:'demo-'+String(i+1).padStart(2,'0'), ...sample,first:name,last:'Beispiel '+String(i+1).padStart(2,'0'),profile:mix[i],profile2:profiles[(profiles.indexOf(mix[i])+1+i%2)%5],profile3:profiles[(profiles.indexOf(mix[i])+3+i%2)%5]}));
}
export function settings(capacity=16){
  return profiles.map(profile=>({id:profile+'-1',profile,capacity}));
}
// Bundle identical ranked ballots. Flow first finds places for as many people as possible;
// at equal coverage, the cost minimizes non-first choices, then third choices.
export function propose(roster, groups) {
  const pools=new Map();
  for(const person of [...roster].sort((a,b)=>a.id.localeCompare(b.id))){
    const ranks=[...new Set([person.profile,person.profile2,person.profile3].filter(p=>profiles.includes(p)))];
    const key=ranks.join('|');if(!pools.has(key))pools.set(key,{ranks,ids:[],edges:[]});
    pools.get(key).ids.push(person.id);
  }
  const ballots=[...pools.values()],offset=1+ballots.length,sink=offset+profiles.length;
  const graph=Array.from({length:sink+1},()=>[]);
  function edge(from,to,cap,cost){
    const f={to,cap,cost,rev:graph[to].length,initial:cap};
    const back={to:from,cap:0,cost:-cost,rev:graph[from].length};
    graph[from].push(f);graph[to].push(back);return f;
  }
  for(const [i,pool] of ballots.entries()){
    edge(0,i+1,pool.ids.length,0);
    for(const [rank,profile] of pool.ranks.entries()){
      const link=edge(i+1,offset+profiles.indexOf(profile),pool.ids.length,rank===0?0:roster.length+rank);
      pool.edges.push({profile,link});
    }
  }
  profiles.forEach((p,i)=>edge(offset+i,sink,groups.filter(g=>g.profile===p).reduce((sum,g)=>sum+g.capacity,0),0));
  for(;;){
    const dist=Array(graph.length).fill(Infinity),prev=Array(graph.length),queue=[0],queued=new Set([0]);dist[0]=0;
    for(let i=0;i<queue.length;i++){
      const n=queue[i];queued.delete(n);
      graph[n].forEach((a,j)=>{if(!a.cap||dist[n]+a.cost>=dist[a.to])return;
        dist[a.to]=dist[n]+a.cost;prev[a.to]=[n,j];if(!queued.has(a.to)){queue.push(a.to);queued.add(a.to);}
      });
    }
    if(!prev[sink])break;
    let amount=Infinity;
    for(let v=sink;v!==0;){const [n,j]=prev[v];amount=Math.min(amount,graph[n][j].cap);v=n;}
    for(let v=sink;v!==0;){const [n,j]=prev[v],a=graph[n][j];a.cap-=amount;graph[v][a.rev].cap+=amount;v=n;}
  }
  const placed={},counts=Object.fromEntries(groups.map(g=>[g.id,0]));
  for(const pool of ballots){
    let idx=0;
    for(const {profile,link} of pool.edges)for(let k=0;k<link.initial-link.cap;k++){
      const available=groups.filter(g=>g.profile===profile&&counts[g.id]<g.capacity).sort((a,b)=>counts[a.id]/a.capacity-counts[b.id]/b.capacity||a.id.localeCompare(b.id));
      placed[pool.ids[idx++]]=available[0].id;counts[available[0].id]++;
    }
  }
  return placed;
}
export function validPlan(groups,placed,ids){
  if(!Array.isArray(groups)||!groups.length||groups.length>40||!placed||typeof placed!=='object'||Array.isArray(placed))return false;
  const counted=new Map();
  for(const g of groups){
    if(!g||!profiles.includes(g.profile)||typeof g.id!=='string'||!/^([a-z]+)-([1-9][0-9]?)$/.test(g.id)||!g.id.startsWith(g.profile+'-')||counted.has(g.id)||!Number.isInteger(g.capacity)||g.capacity<1||g.capacity>40)return false;
    counted.set(g.id,0);
  }
  for(const [person,group] of Object.entries(placed)){
    if(!ids.has(person)||!counted.has(group))return false;
    counted.set(group,counted.get(group)+1);
  }
  return groups.every(g=>counted.get(g.id)<=g.capacity);
}
