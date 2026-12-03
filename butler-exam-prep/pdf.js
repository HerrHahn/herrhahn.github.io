/* Local-only PDF layout. Uses bundled jsPDF and embedded fonts. */
(function(root){
'use strict';
const COURSE='English Advanced Course 12BG Hahn';
const COLORS={ink:'#000000',blue:'#1823BD',green:'#085234',pink:'#F779BC',gold:'#E5AE00',orange:'#FF7200',muted:'#646578',pale:'#F3F3FC'};
const clean=s=>String(s??'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/\t/g,'    ');
root.buildStudyPDF=function(JsPDF,state,Q,A,content){
 const d=new JsPDF({unit:'mm',format:'a4',compress:true,putOnlyUsedFonts:true});
 d.addFileToVFS('regular.ttf',A.regular);d.addFont('regular.ttf','Study','normal');
 d.addFileToVFS('bold.ttf',A.bold);d.addFont('bold.ttf','Study','bold');
 d.setProperties({title:'Between Rights and Belonging - My Study Booklet',subject:COURSE,author:'Stephan Hahn',creator:'Q1 Exam Studio - local PDF export'});
 let y=0,section='',sectionColor=COLORS.blue;const toc=[];const f=state.fields||{};const M=root.PREP_MODELS;
 const font=(size=11,bold=false,color=COLORS.ink)=>{d.setFont('Study',bold?'bold':'normal');d.setFontSize(size);d.setTextColor(color);};
 const line=(t,x,yy,size=11,bold=false,color=COLORS.ink)=>{font(size,bold,color);d.text(clean(t),x,yy);};
 function page(title,color=COLORS.blue,continued=false){
  d.addPage();section=title;sectionColor=color;
  d.addImage(A.background,'JPEG',0,0,210,118.2,'background');d.setFillColor('#FFFFFF');d.rect(0,17,210,280,'F');
  line(COURSE,18,29,9,true);d.addImage(A.logo,'PNG',174,22,18,12.54,'logo');
  line('MY EXAM PREPARATION / '+(continued?'CONTINUED':'STUDY NOTES'),18,39,8,true,COLORS.muted);
  font(23,true,color);const lines=d.splitTextToSize(clean(title),174);d.text(lines,18,51);y=54+lines.length*8;
  d.setDrawColor(color);d.setLineWidth(.7);d.line(18,y,192,y);y+=9;
  if(!continued)toc.push([title,d.getNumberOfPages()]);
 }
 const ensure=h=>{if(y+h>271)page(section,sectionColor,true);};
 function text(s,{size=11,bold=false,color=COLORS.ink,x=18,width=174,gap=4}={}){
  font(size,bold,color);const lines=d.splitTextToSize(clean(s),width);const lh=size*.35278*1.35;
  for(const l of lines){ensure(lh);font(size,bold,color);d.text(l,x,y);y+=lh;}y+=gap;
 }
 function title(s){ensure(19);text(s,{size:13,bold:true,color:sectionColor,gap:3});}
 function model(kind,body){font(10.5);const height=d.splitTextToSize(clean(body),174).length*5.01+22;ensure(height<200?height:24);text(kind,{size:11,bold:true,color:COLORS.blue,gap:3});text(body,{size:10.5,color:COLORS.blue,gap:7});}
 function note(label,value,key){ensure(20);text(label,{size:12,bold:true,color:'#000000',gap:3});if(clean(value).trim())text(value,{color:'#000000'});else text('Not completed yet. Return to this activity and add your own notes.',{size:10,color:COLORS.muted});y+=2;if(key&&M[key])model(M[key].kind,M[key].text);}
 function callout(heading,body){font(10);const lines=d.splitTextToSize(clean(body),160);let h=lines.length*4.8+19;ensure(h+4);d.setFillColor(COLORS.pale);d.roundedRect(18,y-3,174,h,2,2,'F');line(heading,24,y+4,11,true,sectionColor);y+=12;for(const l of lines){line(l,24,y,10);y+=4.8;}y+=9;}
 function image(data,w,h){ensure(h+6);d.addImage(data,'JPEG',18,y,w,h);y+=h+6;}
 // Cover: original EduMap artwork, unchanged proportions, school logo on white.
 d.addImage(A.background,'JPEG',0,0,210,118.2,'background');d.setFillColor('#FFFFFF');d.roundedRect(16,12,48,35,3,3,'F');d.addImage(A.logo,'PNG',22,17,36,25.07,'logo');
 line('THE BUTLER × THE VANISHING HALF',18,135,10,true,COLORS.blue);
 line('Between rights',18,153,31,true);line('and belonging.',18,167,31,true);
 line('My exam preparation booklet',18,181,15,false,COLORS.green);
 line(COURSE,18,193,12,true);
 line('Created '+new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}),18,202,9,false,COLORS.muted);
 line('BLACK: MY WORK   /   BLUE: REFERENCE SOLUTIONS',18,214,9,true,COLORS.blue);
 line('Open tasks: model responses are possible, not exclusive answers.',18,221,8,false,COLORS.muted);
 const coverIndexY=229;
 // Mediation reference and own work.
 page('01 / Mediation',COLORS.blue);
 text('Select what your reader needs. Explain it clearly in your own English.',{size:14,bold:true});
 const steps=[['Read the situation','Identify the reader, purpose, text type, and requested aspects.'],['Select','Keep relevant information; leave out unrelated details and your own opinion.'],['Reorganize','Group related ideas in a useful order. Use an opening, focused paragraphs, and an appropriate ending.'],['Explain','Briefly explain unfamiliar cultural terms. Paraphrase instead of translating word for word.'],['Check','Check accuracy, register, tense, and completeness. Preserve qualifications such as “some” or “in the past”.']];
 for(const [h,b]of steps){title(h);text(b);}
 callout('Language toolkit','“The text explains that …” / “In this context, … refers to …” / “Although …, …” / “This made it possible to …”');
 title('Explain a cultural term');text('“They held a sit-in: protesters occupied seats and refused to leave in order to challenge exclusion.” This explains both the action and its purpose.');
 page('Mediation / My practice',COLORS.blue);
 text(content.mediationTask,{size:10});title('German practice source');text(content.source,{size:10});
 note('My plan',f['med-plan'],'med-plan');note('My practice email',f['med-draft'],'med-draft');
 callout('Check before the exam','Does my text address the reader’s needs? Did I select, reorganize, and explain? Is it accurate, clear, and appropriate for the text type?');
 if(content.mediationPrompt){
  page('Mediation / Optional AI feedback',COLORS.blue);
  text('Write your own draft first. Copy this prompt into your preferred AI tool and add only your own English draft; the task and German source are already included. Follow your teacher’s rules, remove personal information, and verify feedback against the source.',{size:10});
  text(content.mediationPrompt,{size:10});
 }
 // Export is a reference booklet: always include the complete answer key, without changing quiz state.
 for(const [k,name,color,gap]of [['history','02 / Civil rights',COLORS.green,'history-gap'],['novel','03 / The Vanishing Half: Chapter 1',COLORS.blue,'novel-gap']]){
  page(name,color);const qstate=state.quiz[k],answers=qstate.answers||[];
  const n=answers.filter(Number.isInteger).length,score=answers.reduce((a,v,i)=>a+(v===Q[k][i].answer?1:0),0);
  callout('My practice result',qstate.checked?`${score} / 20 correct. Use the explanations to repair misconceptions; rehearse the reasoning, not just the answer.`:`${n} / 20 questions answered. This attempt has not been checked. The reference solutions below are included for revision. Your online attempt remains unchanged.`);
  Q[k].forEach((q,i)=>{
   font(11,true);const a=d.splitTextToSize(`${i+1}. ${q.prompt}`,174).length;
   font(10);const b=[`Your answer: ${q.options[answers[i]]}`,`Correct answer: ${q.options[q.answer]}`,q.explanation].reduce((sum,t)=>sum+d.splitTextToSize(t,174).length,0);
   ensure(Math.min(245,a*5.3+b*4.8+23));
   text(`${i+1}. ${q.prompt}`,{bold:true,gap:2});
   text('My answer: '+(q.options[answers[i]]??'Not answered'),{size:10,color:'#000000',gap:2});
   text('Reference solution / Correct answer: '+q.options[q.answer],{size:10,bold:true,color:COLORS.blue,gap:2});
   text(q.explanation,{size:10,color:COLORS.blue,gap:3});d.setDrawColor('#DCDDEA');d.setLineWidth(.2);d.line(18,y,192,y);y+=7;
  });
  note(k==='history'?'A misconception I corrected':'A detail that changed my reading',f[gap],gap);
 }
 page('04 / Mallard, Louisiana, 1968',COLORS.green);
 callout('The central distinction','Mallard is a Black community known for exceptionally light skin. Its ideal of ever-lighter skin reveals colorism. Desiree is very light-skinned; her daughter Jude is dark-skinned and faces the community’s prejudice.');
 if(state.unlocked.mallard){image(A.mallard,174,97.88);text('Prepared AI illustration: an imaginative interpretation, not textual evidence or a historical photograph.',{size:9,color:COLORS.muted});}
 else text('Complete the keyword collection online to unlock the Mallard illustration.',{size:10,color:COLORS.muted});
 note('Physical setting / text or inference',f['mallard-place'],'mallard-place');note('Atmosphere',f['mallard-mood'],'mallard-mood');note('Social expectations and evidence',f['mallard-rules'],'mallard-rules');note('My critical comparison with the illustration',f['mallard-compare'],'mallard-compare');
 for(const [id,name]of [['desiree','Desiree Vignes'],['cecil','Cecil Gaines'],['louis','Louis Gaines']]){
  page('05 / '+name,COLORS.blue);
  if(state.unlocked[id]){
   const iy=y;d.addImage(A[id],'JPEG',18,y,64,64,id);font(18,true);d.text('My character reading',90,y+8);
   let ty=y+19;for(let i=1;i<=3;i++){font(11,true);const ls=d.splitTextToSize(clean(f[`${id}-trait-${i}`]),98);d.text(ls,90,ty);ty+=ls.length*5.1+4;}
   y=Math.max(iy+69,ty+4);text('Prepared AI interpretation. Appearance is not evidence of personality. Traits and notes are my own.',{size:9,color:COLORS.muted});
  }
  if(id==='desiree')text('Chapter 1 only: distinguish Desiree’s experiences from the town’s gossip. Her very light skin contrasts with Jude’s dark skin.',{size:10});
  else text('Trace the character’s development across the film. Avoid turning a changing person into a single label.',{size:10});
  for(let i=1;i<=3;i++){note(`My trait ${i}: ${f[`${id}-trait-${i}`]||'Not yet added'}`,f[`${id}-evidence-${i}`]);if(f[`${id}-meaning-${i}`])note('What this reveals',f[`${id}-meaning-${i}`]);}
  note('My reading: motivation and fear',f[id+'-want']);
  note('My reading: tension, contradiction, or change',f[id+'-tension']);
  page('Reference / '+name,COLORS.blue);
  model('Possible model characterization / trait + evidence + meaning',M.characters[id].traits.map(([trait,evidence,meaning],i)=>`${i+1}. ${trait}\nEvidence: ${evidence}\nInterpretation: ${meaning}`).join('\n\n'));
  model('Possible model response / motivation and fear',M.characters[id].want);
  model('Possible model response / tension and development',M.characters[id].tension);
 }
 page('06 / Writing in character',COLORS.green);
 callout('Diary or letter?','A diary explores private thoughts, uncertainty, and conflict. A letter addresses a specific reader for a reason. In both, embed relevant details naturally and stay within what the character knows at that moment.');
 note('My chosen rehearsal',content.practice);note('My perspective plan',f['voice-plan']);note('My practice draft',f['voice-draft']);
 for(const [id,name]of [['desiree','Desiree / leaving school'],['cecil','Cecil / an early White House workday'],['louis','Louis / preparing for nonviolent protest']]){
  page('Writing model / '+name,COLORS.blue);
  model('Possible model plan',M.writing[id].plan);
  model('Possible model text / original teaching example, not a quotation',M.writing[id].draft);
 }
 page('Writing / My revision checklist',COLORS.green);
 title('My final writing check');
 for(const [id,t]of [['check-voice','The voice fits the character and moment.'],['check-evidence','Details fit the work; no later knowledge slips in.'],['check-reflect','I explore thoughts and conflicts instead of retelling.'],['check-form','Purpose and form fit the diary or letter.'],['check-language','Tense, paragraphs, and American English are checked.']])text((f[id]?'[Done] ':'[To check] ')+t,{size:10});
 model(M.checklist.kind,M.checklist.text);
 note('My next preparation priority',f['next-step'],'next-step');
 page('Optional / Feedback from my AI',COLORS.blue);
 text('Copy this sample prompt into your own approved AI tool. Replace the brackets yourself. Use practice writing only and remove personal information.',{size:11});
 text(content.prompt,{size:10});
 title('Use feedback actively');text('Check the advice against the source and task. Revise your own text; do not copy an AI replacement. AI feedback can be wrong.');
 title('Sources and image notes');text('Brit Bennett, The Vanishing Half (2020), Chapter 1; Lee Daniels, The Butler (2013). History quiz: Library of Congress, The Segregation Era and Civil Rights Era; National Archives, Civil Rights Act and Voting Rights Act. Full source links are on the course website.',{size:9});
 text('The four study illustrations were prepared with AI. They are interpretations, not evidence. The cover uses the course’s Vanishing Half EduMap background. School logo: Vogelsbergschule Lauterbach, supplied by the teacher.',{size:9});
 // Cover directory and consistent page numbers.
 d.setPage(1);let cy=coverIndexY;
 for(const prefix of ['01','02','03','04','05','06']){const e=toc.find(t=>t[0].startsWith(prefix));if(e){line(e[0].replace(/^05.*$/,'05 / Character studio'),18,cy,10);line(String(e[1]),190,cy,10,true,COLORS.blue);cy+=7;}}
 for(let p=1;p<=d.getNumberOfPages();p++){d.setPage(p);d.setDrawColor('#DCDDEA');d.setLineWidth(.25);d.line(18,281,192,281);line(COURSE,18,287,8,false,COLORS.muted);font(8,false,COLORS.muted);d.text(`${p} / ${d.getNumberOfPages()}`,192,287,{align:'right'});}
 return d;
};
root.loadStudyPDFAssets=async function(){
 const files={background:'assets/vanishing-background.jpg',logo:'assets/vbs-logo.png',regular:'assets/pdf/regular.ttf',bold:'assets/pdf/bold.ttf',mallard:'assets/pdf/mallard.jpg',desiree:'assets/pdf/desiree.jpg',cecil:'assets/pdf/cecil.jpg',louis:'assets/pdf/louis.jpg'};
 const values=await Promise.all(Object.entries(files).map(async([k,path])=>{const response=await fetch(path);if(!response.ok)throw Error('A PDF asset could not be loaded.');const b=new Uint8Array(await response.arrayBuffer());let binary='';for(let i=0;i<b.length;i+=8192)binary+=String.fromCharCode(...b.subarray(i,i+8192));return[k,btoa(binary)];}));return Object.fromEntries(values);
};
})(typeof window==='undefined'?globalThis:window);
