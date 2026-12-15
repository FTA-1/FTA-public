/* Exact section visuals for FTA Lessons 61–65.
 * Lesson 65's "Content Coming Soon" placeholder intentionally has no diagram.
 */
(function(){
 'use strict';
 if(window.FTALessonVisuals61to65)return;
 const C={gold:'#f4c76b',blue:'#7ba7ff',green:'#43c59e',red:'#e28b78',white:'#f2f5f9',muted:'#aab9c5',grid:'#52677c'};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tx=(x,y,s,c=C.white,z=10,a='start')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" text-anchor="'+a+'" font-family="Arial,sans-serif">'+esc(s)+'</text>';
 const ln=(x1,y1,x2,y2,c=C.grid,w=1,d='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
 const svg=(body,label)=>'<svg viewBox="0 0 340 176" role="img" aria-label="'+esc(label)+'"><rect width="340" height="176" rx="8" fill="#101c2b"/>'+body+tx(170,166,'Educational schematic • illustrative only',C.muted,8,'middle')+'</svg>';
 const drawings={
  excursions:()=>svg(
   '<path d="M24 86 L68 64 L112 92 L156 42 L200 78 L244 30 L316 52" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
   '<path d="M24 88 L68 112 L112 104 L156 120 L200 96 L244 110 L316 98" fill="none" stroke="'+C.red+'" stroke-width="1.5" stroke-dasharray="4 3"/>'+
   '<path d="M24 86 L68 42 L112 60 L156 26 L200 46 L244 18 L316 34" fill="none" stroke="'+C.green+'" stroke-width="1.5" stroke-dasharray="4 3"/>'+
   tx(40,22,'MFE • best favorable move',C.green,8)+tx(40,144,'MAE • deepest adverse move',C.red,8)+
   tx(170,151,'Measure excursion before final exit',C.muted,8,'middle'),
   'Maximum adverse and favorable excursion around a trade path'
  ),
  tags:()=>svg(
   ['Session','Setup','Emotion','Confluence'].map((v,i)=>{const x=18+i*80,c=[C.blue,C.gold,C.red,C.green][i];return '<rect x="'+x+'" y="38" width="70" height="30" rx="4" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+35,57,v,c,8,'middle');}).join('')+
   '<path d="M52 78 V112 H288 V78" fill="none" stroke="'+C.grid+'" stroke-width="1.5"/>'+
   tx(170,132,'Filter the journal by tags to find repeatable patterns',C.white,8,'middle'),
   'Journal metadata tags used to filter and analyze trades'
  ),
  equity:()=>svg(
   '<path d="M24 126 L62 112 L100 116 L138 92 L176 100 L214 68 L252 76 L316 36" fill="none" stroke="'+C.green+'" stroke-width="2.5"/>'+
   '<path d="M24 126 L62 86 L100 126 L138 70 L176 122 L214 44 L252 124 L316 28" fill="none" stroke="'+C.red+'" stroke-width="1.5" stroke-dasharray="4 3"/>'+
   tx(30,22,'Smooth progression',C.green,8)+tx(310,22,'High volatility',C.red,8,'end')+
   tx(170,147,'Plot in R to compare process independent of account size',C.muted,8,'middle'),
   'Equity curve audit comparing smoother and volatile outcomes'
  ),
  business:()=>svg(
   ['Trading plan','Risk controls','Journal / audit','Review / accounts'].map((v,i)=>{const y=28+i*29,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="24" y="'+y+'" width="292" height="22" rx="4" fill="'+c+'" fill-opacity=".13" stroke="'+c+'"/>'+tx(36,y+15,v,C.white,8);}).join('')+
   tx(170,151,'Treat trading activity as an organized operation',C.muted,8,'middle'),
   'Trading business record and process structure'
  ),
  audit:()=>svg(
   '<rect x="24" y="34" width="292" height="96" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   tx(170,56,'ORIGINAL TRADE RECORD',C.gold,9,'middle')+ln(60,68,280,68,C.grid,1)+
   tx(170,86,'Correction + reason appended',C.white,9,'middle')+tx(170,108,'Original value retained',C.green,9,'middle')+
   tx(170,148,'Keep a traceable history of changes and exports',C.muted,8,'middle'),
   'Immutable trade audit trail with correction history'
  ),
  receipts:()=>svg(
   ['Data / charting','Internet / hardware','Workspace costs','Receipts + records'].map((v,i)=>{const y=28+i*29,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="24" y="'+y+'" width="292" height="22" rx="4" fill="'+c+'" fill-opacity=".13" stroke="'+c+'"/>'+tx(36,y+15,v,C.white,8);}).join('')+
   tx(170,151,'Record expenses; tax treatment depends on local law',C.muted,8,'middle'),
   'Trading expense records and receipt organization'
  ),
  guru:()=>svg(
   ['Guaranteed returns','Secret system','Luxury lifestyle proof','Pressure to pay now'].map((v,i)=>{const y=28+i*29;return '<rect x="24" y="'+y+'" width="292" height="22" rx="4" fill="'+C.red+'" fill-opacity=".12" stroke="'+C.red+'"/>'+tx(36,y+15,v,C.white,8);}).join('')+
   tx(170,151,'Claims like these deserve independent verification',C.gold,8,'middle'),
   'Warning signs in misleading trading education marketing'
  ),
  lab:()=>svg(
   ['Question / hypothesis','Test one variable','Record a fair sample','Review out of sample'].map((v,i)=>{const x=12+i*82,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="58" width="72" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+36,82,v,c,7,'middle')+(i<3?tx(x+78,82,'→',C.white,12,'middle'):'');}).join('')+
   tx(170,30,'A repeatable research loop',C.white,10,'middle')+tx(170,130,'Change one variable at a time',C.muted,8,'middle'),
   'Independent trading research and hypothesis testing loop'
  ),
  humility:()=>svg(
   '<circle cx="170" cy="82" r="42" fill="'+C.gold+'" fill-opacity=".12" stroke="'+C.gold+'"/>'+tx(170,78,'EDGE',C.gold,11,'middle')+tx(170,94,'is limited',C.white,8,'middle')+
   ['Regime changes','Sample limits','Risk remains'].map((v,i)=>tx(170,26+i*18,v,[C.blue,C.green,C.red][i],8,'middle')).join('')+
   tx(170,145,'Stay curious; keep testing assumptions',C.muted,8,'middle'),
   'Maintaining humility about edge and changing market conditions'
  ),
  workspace:()=>svg(
   ['Clear desk','Prepared charts','Quiet focus','Defined session'].map((v,i)=>{const x=18+i*80,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="58" width="70" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+35,82,v,c,7,'middle');}).join('')+
   tx(170,30,'Reduce distractions before the session',C.white,10,'middle')+tx(170,130,'Environment supports execution discipline',C.muted,8,'middle'),
   'Focused physical trading environment'
  ),
  redundancy:()=>svg(
   ['PRIMARY POWER','BACKUP POWER','PRIMARY INTERNET','BACKUP CONNECTION'].map((v,i)=>{const y=24+i*31,c=[C.gold,C.green,C.blue,C.red][i];return '<rect x="24" y="'+y+'" width="292" height="24" rx="4" fill="'+c+'" fill-opacity=".13" stroke="'+c+'"/>'+tx(36,y+16,v,C.white,8);}).join('')+
   tx(170,155,'Plan for outages before managing live risk',C.muted,8,'middle'),
   'Power and connectivity redundancy plan'
  ),
  mobile:()=>svg(
   '<rect x="38" y="30" width="84" height="106" rx="10" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'" stroke-width="2"/><rect x="218" y="30" width="84" height="106" rx="4" fill="'+C.green+'" fill-opacity=".10" stroke="'+C.green+'" stroke-width="2"/>'+
   tx(80,76,'PHONE',C.blue,9,'middle')+tx(80,96,'Alerts',C.white,8,'middle')+tx(260,76,'LARGE',C.green,9,'middle')+tx(260,96,'Full context',C.white,8,'middle')+
   tx(170,150,'Small screens can hide context and increase input errors',C.muted,8,'middle'),
   'Phone monitoring versus larger screen analysis'
  ),
  community:()=>svg(
   ['Peer review','Shared learning','Accountability','Healthy boundaries'].map((v,i)=>{const x=18+i*80,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="58" width="70" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+35,82,v,c,7,'middle');}).join('')+
   tx(170,30,'A process-focused community',C.white,10,'middle')+tx(170,130,'Avoid signal-chasing and echo chambers',C.muted,8,'middle'),
   'Supportive trading community and peer accountability'
  ),
  prop:()=>svg(
   '<rect x="24" y="34" width="292" height="96" rx="6" fill="'+C.gold+'" fill-opacity=".10" stroke="'+C.gold+'"/>'+
   tx(170,54,'EVALUATION TERMS',C.gold,10,'middle')+tx(170,76,'Fees • drawdown • payout rules',C.white,9,'middle')+tx(170,98,'Track record • profit split • restrictions',C.white,8,'middle')+
   tx(170,148,'Verify the firm and contract before paying',C.red,8,'middle'),
   'Prop firm evaluation and contract risk checklist'
  ),
  mentor:()=>svg(
   ['Learn','Document','Explain','Review'].map((v,i)=>{const x=14+i*82,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="58" width="72" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+36,82,v,c,8,'middle')+(i<3?tx(x+78,82,'→',C.white,12,'middle'):'');}).join('')+
   tx(170,30,'Teaching tests whether you truly understand the process',C.white,8,'middle')+tx(170,130,'Explain clearly without promising results',C.muted,8,'middle'),
   'Learning and mentoring feedback cycle'
  )
 };
 const plans={
 61:[
  ['BEYOND WIN RATE: MAE AND MFE','excursions','MAE measures the greatest adverse movement during a trade; MFE measures the greatest favorable movement. Compare both with your planned exit.'],
  ['TAGGING FOR DEEP ANALYSIS','tags','Tag session, setup, emotional state and confluence so you can filter the journal and compare like-for-like trades.'],
  ['THE EQUITY CURVE AUDIT','equity','Plot results in R-multiples to compare consistency without account-currency differences. Look for drawdowns and volatility, not only slope.']
 ],
 62:[
  ['TRADING IS A BUSINESS, NOT A HOBBY','business','Organize your plan, risk controls, records and reviews. Tax and legal obligations depend on your jurisdiction and circumstances.'],
  ['THE AUDIT TRAIL AS LEGAL SHIELD','audit','Preserve original trade records and append corrections with reasons. Export records consistently and keep secure backups.'],
  ['WRITE-OFFS AND EXPENSES','receipts','Keep receipts and categorize business-related expenses. Whether an expense is deductible depends on local tax law and your circumstances.']
 ],
 63:[
  ['THE GURU TRAP','guru','Be skeptical of guaranteed returns, secret systems, luxury marketing and pressure tactics. Verify claims independently.'],
  ['BUILDING A RESEARCH LAB','lab','Test one hypothesis at a time using a fair sample, predefined rules and out-of-sample review.'],
  ['STAYING HUMBLE IN THE FACE OF THE MARKET','humility','Markets change and samples are limited. Keep reviewing your edge and remain aware that losses are possible.']
 ],
 64:[
  ['THE PHYSICAL ENVIRONMENT','workspace','A clean, prepared workspace and reduced distractions support attention and repeatable execution.'],
  ['REDUNDANCY IS SURVIVAL','redundancy','Plan backup power and connectivity before carrying live risk. Use protective orders and know how to contact your broker if systems fail.'],
  ['THE MOBILE FALLACY','mobile','A phone is useful for alerts and monitoring, but small screens can hide higher-timeframe context and increase input errors.']
 ],
 65:[
  ['THE LONELINESS OF THE JOB','community','A serious, process-focused community can provide peer review and accountability. Avoid echo chambers and signal-chasing groups.'],
  ['PROP FIRMS AND OUTSIDE CAPITAL','prop','Check evaluation fees, drawdown rules, payout conditions, restrictions and firm reliability. Outside capital is not guaranteed.'],
  ['BECOMING THE MENTOR','mentor','Teaching forces you to explain your process clearly and can reveal gaps in your own understanding. Never promise students trading results.']
 ]
 };
 const normalize=s=>String(s||'').replace(/^[^A-Za-z0-9]+/,'').replace(/\s+/g,' ').trim().toUpperCase();
 function mount(id){
  const ps=plans[Number(id)];if(!ps)return 0;
  const host=document.getElementById('lbody');if(!host)return 0;
  host.querySelectorAll('.fta-academy-visual,.fta-vl').forEach(n=>n.remove());
  const hs=Array.from(host.querySelectorAll('h3'));let count=0;
  ps.forEach(([heading,type,caption])=>{
   const h=hs.find(n=>normalize(n.textContent)===normalize(heading));if(!h)return;
   const card=document.createElement('section');card.className='fta-exact-lesson-visual';
   const title=document.createElement('h4');title.textContent=heading;
   const art=document.createElement('div');art.className='fta-exact-lesson-art';art.innerHTML=drawings[type]();
   const p=document.createElement('p');p.textContent=caption+' Educational schematic only; not live data or a trading signal.';
   card.append(title,art,p);let next=h.nextElementSibling;while(next&&next.tagName!=='H3')next=next.nextElementSibling;host.insertBefore(card,next||null);count++;
  });
  return count;
 }
 const style=document.createElement('style');style.id='fta-exact-lesson-visual-css-61-65';
 style.textContent='.fta-exact-lesson-visual{margin:14px 0 20px;padding:13px;border:1px solid var(--line,#33415a);border-radius:13px;background:#172638;color:#f2f5f9}.fta-exact-lesson-visual h4{font-size:14px;line-height:1.4;margin:0 0 9px;color:#f4c76b}.fta-exact-lesson-art{background:#101c2b;border-radius:9px;padding:5px}.fta-exact-lesson-art svg{display:block;width:100%;height:auto}.fta-exact-lesson-visual p{font-size:12px;line-height:1.55;color:#dbe4f0;margin:8px 0 0}';
 document.head.appendChild(style);
 if(typeof window.openLesson==='function'&&!window.openLesson.__ftaExact61to65){
  const previous=window.openLesson;const wrapped=function(id){const result=previous.apply(this,arguments);mount(id);return result;};wrapped.__ftaExact61to65=true;window.openLesson=wrapped;
 }
 window.FTALessonVisuals61to65={version:'1.0.0',lessons:plans,mount:mount,renderers:Object.keys(drawings)};
})();