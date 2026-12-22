// Original score "Funkenflug". Bass ostinato, offbeat chords and mallet melody.
let ac,track,tick,enabled=true;
try{enabled=localStorage.getItem('qb-muted')!=='1'}catch{}
function audioReady(){
 if(!enabled)return;
 try{ac ||= new AudioContext();if(ac.state==='suspended')ac.resume()}catch{}
}
function note(out,midi,time,len,vol,shape='sine'){
 const n=ac.createOscillator(),v=ac.createGain();
 n.type=shape;n.frequency.value=440*2**((midi-69)/12);
 v.gain.setValueAtTime(.0001,time);v.gain.exponentialRampToValueAtTime(vol,time+.012);
 v.gain.exponentialRampToValueAtTime(.0001,time+len);
 n.connect(v).connect(out);n.start(time);n.stop(time+len+.01);
}
function effect(list){
 if(enabled&&ac)list.forEach((v,i)=>note(ac.destination,v,ac.currentTime+i*.095,.42,.18,'triangle'))
}
function silence(){
 clearInterval(tick);
 if(track){const x=track;x.gain.setTargetAtTime(0,ac.currentTime,.018);setTimeout(()=>x.disconnect(),160);track=null}
}
function play(){
 if(!enabled||!ac||track)return;
 track=ac.createGain();track.gain.value=.64;track.connect(ac.destination);
 const melody=[[76,0,72,74,0,69,0,72],[74,0,0,69,72,0,67,0],[69,0,72,0,76,77,0,72],[71,74,0,68,0,71,0,0],[76,0,81,0,79,76,0,72],[74,0,77,76,0,72,0,69],[71,0,74,77,0,74,71,0],[68,0,71,0,76,0,0,0]];
 const harmony=[[45,60,64],[43,59,62],[41,57,60],[40,56,59],[45,60,64],[38,57,62],[43,59,62],[40,56,59]];
 let i=0,t=ac.currentTime+.03;
 function schedule(){
  if(!track)return;
  if(t<ac.currentTime-.3)t=ac.currentTime;
  while(t<ac.currentTime+.22){
   const b=Math.floor(i/8)%8,s=i%8,[bass,a,c]=harmony[b],m=melody[b][s];
   if(m){note(track,m,t,.58,.104,'triangle');note(track,m+12,t,.19,.026)}
   if(s===0||s===3||s===6)note(track,bass+(s===3?7:0),t,.54,.145);
   if(s===2||s===5){note(track,a,t,.33,.06);note(track,c,t,.33,.047)}
   note(track,s%2?91:86,t,.042,.016);
   i++;t+=.258;
  }
 }
 schedule();tick=setInterval(schedule,90)
}
