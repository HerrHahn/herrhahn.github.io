export const profiles = ['food','metal','social','wood','logistics'];
export const degrees = ['none','vocational','hsa','qhsa','msa','qmsa','other'];
export const goals = ['hsa','qhsa','msa','qmsa','fhr','abi','undecided','other'];
export const areas = ['technicalArea','socialArea','businessArea'];
export const reviewStates = ['received','checking','missingDocs','reviewed'];
export const labels = ['person','family','education','choice','checkData'];
const familyFields = id => ['Role','First','Last','Address','Street','Zip','Town','Mail','PhoneOK','Mobile','Phone'].map(suffix => id+suffix);
export const steps = [
  ['first','last','birthName','birthday','birthplace','birthCountry','gender','nationality','religion','street','zip','town','contactOK','email','mobile','phone'],
  ['familyCount',...familyFields('g1'),...familyFields('g2')],
  ['school','schoolTown','primaryEntry','preclass','preEntry','english','degree','expected','goal','application'],
  ['area1','area2','area3','profile','profile2','profile3','club'],
  []
];
export const fields = steps.flat();
export const ranks = [['area1','area2','area3'],['profile','profile2','profile3']];
export const picks = {gender:['female','male','diverse','noEntry'],degree:degrees,expected:degrees,goal:goals,
  preclass:['attended','notAttended'],...Object.fromEntries(ranks.flatMap((keys,i)=>keys.map(k=>[k,i?profiles:areas])))};
export const flags = ['contactOK','g1PhoneOK','g2PhoneOK','application'];
export const optional = ['birthName','religion','club','email','mobile','phone','g1Mail','g2Mail','g1Mobile','g2Mobile','g1Phone','g2Phone',...flags];
export const dates = ['birthday','primaryEntry','preEntry'];
export const todayInHesse = () => new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin'}).format(new Date());
export function minor(data,today=todayInHesse()){
  if(typeof data?.birthday!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(data.birthday))return false;
  const [year,month,day]=data.birthday.split('-');
  return today < `${Number(year)+18}-${month}-${day}`;
}
export function optionsFor(k,d,today=todayInHesse()){
  if(k==='familyCount')return minor(d,today)?['oneContact','twoContacts']:['noContact','oneContact','twoContacts'];
  if(k.endsWith('Role'))return minor(d,today)?['mother','father','guardian']:['contactPerson'];
  if(k.endsWith('Address'))return ['sameAddress','differentAddress'];
  return picks[k];
}
export function visible(k,d){
  if(['email','mobile','phone'].includes(k))return d.contactOK==='yes';
  if(k==='preEntry')return d.preclass==='attended';
  const m=/^(g[12])(.*)$/.exec(k);
  if(!m)return true;
  const [,id,suffix]=m;
  if(!['oneContact','twoContacts'].includes(d.familyCount)||(id==='g2'&&d.familyCount!=='twoContacts'))return false;
  if(['Street','Zip','Town'].includes(suffix))return d[id+'Address']==='differentAddress';
  if(['Mobile','Phone'].includes(suffix))return d[id+'PhoneOK']==='yes';
  return true;
}
export function blank(){
  return Object.fromEntries(fields.map(k=>[k,flags.includes(k)?'no':'']));
}
export function normalize(data){
  const values=Object.fromEntries(fields.map(k=>[k,typeof data?.[k]==='string'?data[k].trim():flags.includes(k)?'no':'']));
  for(const k of fields)if(!visible(k,values))values[k]='';
  return values;
}
export const sample=normalize({...blank(), first:'Mika',last:'Muster',birthday:'2010-03-16',birthplace:'Musterstadt',birthCountry:'Deutschland',
  gender:'noEntry',nationality:'deutsch',street:'Musterweg 12',zip:'36341',town:'Lauterbach',familyCount:'twoContacts',
  g1Role:'mother',g1First:'Andrea',g1Last:'Muster',g1Address:'sameAddress',g1Mail:'andrea@example.invalid',
  g2Role:'father',g2First:'Alex',g2Last:'Muster',g2Address:'sameAddress',
  school:'Beispielschule',schoolTown:'Musterstadt',primaryEntry:'2016-08-30',preclass:'notAttended',english:'5',degree:'none',expected:'hsa',goal:'msa',
  area1:'technicalArea',area2:'socialArea',area3:'businessArea',profile:'wood',profile2:'metal',profile3:'logistics',club:'Eintracht Frankfurt'});
export function isOptional(k,data,today=todayInHesse()){
  if(k==='g1Mail'&&minor(data,today)&&!(data.familyCount==='twoContacts'&&typeof data.g2Mail==='string'&&data.g2Mail.trim()))return false;
  return optional.includes(k);
}
export function validate(data,today=todayInHesse()){
  if(!data||typeof data!=='object'||Array.isArray(data))return fields;
  return fields.filter(k=>{
    if(!visible(k,data))return false;
    const raw=data[k];
    if(raw==null||raw==='')return !isOptional(k,data,today);
    if(typeof raw!=='string'||raw.length>140||/[\u0000-\u001f]/.test(raw))return true;
    const v=raw.trim();
    if(!v)return !isOptional(k,data,today);
    if(flags.includes(k))return !['yes','no'].includes(v);
    const opts=optionsFor(k,data,today);
    if(opts&&!opts.includes(v))return true;
    const group=ranks.find(keys=>keys.includes(k));
    if(group&&group.slice(0,group.indexOf(k)).some(other=>v===data[other]))return true;
    if(dates.includes(k)){
      if(!/^\d{4}-\d{2}-\d{2}$/.test(v)||v<'1900-01-01'||v>today)return true;
      const d=new Date(v+'T12:00:00Z');
      if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==v)return true;
      if(k!=='birthday' && v<=data.birthday)return true;
      if(k==='preEntry' && data.primaryEntry && v>data.primaryEntry)return true;
    }
    if(k==='english')return !/^(?:[0-9]|1[0-5])$/.test(v);
    if(k==='email'||k.endsWith('Mail'))return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if(k==='phone'||k==='mobile'||/Phone$|Mobile$/.test(k))return !/^\+?[0-9 ()/.-]{3,30}$/.test(v)||v.replace(/\D/g,'').length<3;
    return false;
  });
}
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
