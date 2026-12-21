// QR Model 2, version 5-L, single block, byte mode. No network request.
function matrix(text){
 const bytes=Array.from(new TextEncoder().encode(text));
 if(bytes.length>106) throw Error("Link zu lang");
 const bits=[];
 const write=(n,k)=>{for(let i=k-1;i>=0;i--) bits.push(n>>i&1)};
 write(4,4);write(bytes.length,8);bytes.forEach(b=>write(b,8));write(0,4);
 for(let i=0;bits.length<864;i++)write(i%2?17:236,8);
 function mul(a,b){let v=0;while(b){if(b&1)v^=a;b>>=1;a=(a<<1)^((a&128)?285:0)}return v}
 let gen=[1],a=1;
 for(let n=0;n<26;n++){
  gen=[...gen,0].map((x,i)=>x^mul(gen[i-1]||0,a));a=mul(a,2);
 }
 let check=Array(26).fill(0);
 for(let i=0;i<864;i+=8){
  const high=check.shift()^bits.slice(i,i+8).reduce((a,b)=>a*2+b);
  check.push(0);check=check.map((c,j)=>c^mul(high,gen[j+1]));
 }
 check.forEach(v=>write(v,8));
 const m=Array.from({length:37},()=>Array(37).fill(null));
 function square(x,y,r,light){
  for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){
   let d=Math.max(Math.abs(i),Math.abs(j));
   if(m[y+i]&&m[y+i][x+j]===null)m[y+i][x+j]=+(d!==light&&d!==4)
  }
 }
 square(3,3,4,2);square(33,3,4,2);square(3,33,4,2);square(30,30,2,1);
 for(let i=8;i<29;i++)m[6][i]=m[i][6]=1-i%2;
 // L, mask 0
 for(let i=0;i<15;i++){
  const b=0x77c4>>i&1;
  if(i<8){m[i<6?i:i+1][8]=b;m[8][36-i]=b}
  else {m[8][i===8?7:14-i]=b;m[22+i][8]=b}
 }
 m[29][8]=1;
 let k=0,up=true;
 for(let r=36;r>=1;r-=2){
  if(r===6)r--;
  for(let j=0;j<37;j++)for(let x=r;x>=r-1;x--){
   const y=up?36-j:j;
   if(m[y][x]===null)m[y][x]=(bits[k++]||0)^Number((x+y)%2===0);
  }
  up=!up
 }
 return m
}
function qr(text){
 const d=matrix(text).map((r,y)=>r.map((v,x)=>v?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('');
 return '<svg class="qr" viewBox="-4 -4 45 45" shape-rendering="crispEdges" aria-hidden="true"><rect x="-4" y="-4" width="45" height="45" fill="white"/><path fill="#061025" d="'+d+'"/></svg>'
}
