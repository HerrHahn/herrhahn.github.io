export const profiles = ['food','metal','social','wood','logistics'];
export const degrees = ['none','hsa','qhsa','msa','qmsa','other'];
export const goals = ['hsa','qhsa','msa','qmsa','fhr','abi','undecided','other'];
export const steps = [['first','last','birthday','birthplace','town','nationality','religion'],['school','english','degree','goal','application'],['profile','club']];
export const fields = steps.flat();
export const optional = ['religion','nationality','club'];
export const sample = {first:'Mika',last:'Muster',birthday:'2010-03-16',birthplace:'Musterstadt',town:'Beispieldorf',nationality:'deutsch',religion:'',school:'Beispielschule',english:'5',degree:'hsa',goal:'msa',application:'no',profile:'wood',club:'Eintracht Frankfurt'};
export function validate(data, today=new Date().toISOString().slice(0,10)) {
  if (!data || typeof data !== 'object') return fields;
  return fields.filter(key=>{
    const v=data[key];
    if(typeof v!=='string' || v.trim().length>100) return true;
    if(!v.trim()) return !optional.includes(key);
    if(key==='application')return !['yes','no'].includes(v);
    if(key==='degree')return !degrees.includes(v);
    if(key==='goal')return !goals.includes(v);
    if(key==='profile')return !profiles.includes(v);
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
  return first.map((name,i)=>({id:'demo-'+String(i+1).padStart(2,'0'), ...sample,first:name,last:'Beispiel '+String(i+1).padStart(2,'0'),profile:mix[i]}));
}
export function settings(capacity=16){
  return profiles.map(profile=>({id:profile+'-1',profile,capacity}));
}
// Only the selected profile, a neutral record ID and available places participate.
export function propose(roster, groups) {
  const counts=Object.fromEntries(groups.map(g=>[g.id,0])), placed={};
  for(const person of [...roster].sort((a,b)=>a.id.localeCompare(b.id))){
    const available=groups.filter(g=>g.profile===person.profile && counts[g.id]<g.capacity)
      .sort((a,b)=>counts[a.id]/a.capacity-counts[b.id]/b.capacity || a.id.localeCompare(b.id));
    if(available.length){const id=available[0].id;placed[person.id]=id;counts[id]++;}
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
