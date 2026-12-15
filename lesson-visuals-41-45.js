/* Exact section visuals for FTA Lessons 41–45. */
(function(){
 'use strict';
 if(window.FTALessonVisuals41to45)return;
 const C={gold:'#f4c76b',blue:'#7ba7ff',green:'#43c59e',red:'#e28b78',white:'#f2f5f9',muted:'#aab9c5',grid:'#52677c'};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tx=(x,y,s,c=C.white,z=10,a='start')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" text-anchor="'+a+'" font-family="Arial,sans-serif">'+esc(s)+'</text>';
 const ln=(x1,y1,x2,y2,c=C.grid,w=1,d='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
 const svg=(body,label)=>'<svg viewBox="0 0 340 176" role="img" aria-label="'+esc(label)+'"><rect width="340" height="176" rx="8" fill="#101c2b"/>'+body+tx(170,166,'Educational schematic • illustrative only',C.muted,8,'middle')+'</svg>';
 const drawings={
  journal:()=>svg(
   '<rect x="28" y="28" width="284" height="112" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   ['Entry / exit','Risk and R','Plan compliance','Emotion / notes'].map((v,i)=>tx(48,52+i*22,v,[C.blue,C.gold,C.green,C.red][i],9)).join('')+
   tx(282,52,'✓',C.green,12)+tx(282,74,'✓',C.green,12)+tx(282,96,'✓',C.green,12)+tx(282,118,'✓',C.green,12)+
   tx(170,20,'A record becomes useful when reviewed',C.white,9,'middle'),
   'Trade journal record fields and review'
  ),
  audit:()=>svg(
   [['A','Full compliance',C.green],['B','Partial deviation',C.gold],['C','Rule violation',C.red]].map((r,i)=>{const y=36+i*32;return '<rect x="26" y="'+y+'" width="42" height="24" rx="4" fill="'+r[2]+'" fill-opacity=".18" stroke="'+r[2]+'"/>'+tx(47,y+16,r[0],r[2],11,'middle')+tx(82,y+16,r[1],C.white,9);}).join('')+
   tx(170,148,'Grade process, not whether the trade won',C.muted,9,'middle'),
   'Weekly trade audit grading A B C'
  ),
  compliance:()=>svg(
   '<rect x="24" y="36" width="134" height="76" rx="5" fill="'+C.green+'" fill-opacity=".15" stroke="'+C.green+'"/><rect x="182" y="36" width="134" height="76" rx="5" fill="'+C.red+'" fill-opacity=".15" stroke="'+C.red+'"/>'+
   tx(91,58,'100% RULES',C.green,10,'middle')+tx(91,82,'Losing week',C.white,10,'middle')+tx(249,58,'RULE BREAKS',C.red,10,'middle')+tx(249,82,'Winning week',C.white,10,'middle')+
   tx(170,140,'Process quality is not the same as short-term P/L',C.gold,8,'middle'),
   'Compliance over cash comparison'
  ),
  oneFix:()=>svg(
   ['List all leaks','Rank by impact','Choose one','Recheck next week'].map((v,i)=>{const x=12+i*82,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="58" width="72" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+36,82,v,c,7,'middle')+(i<3?tx(x+78,82,'→',C.white,12,'middle'):'');}).join('')+
   tx(170,30,'One controlled improvement at a time',C.white,10,'middle')+tx(170,130,'Verify the change with journal data',C.muted,8,'middle'),
   'Weekly review prioritizing one behavioral leak'
  ),
  broker:()=>svg(
   ['Regulation / entity','Execution / slippage','Spread / commission','Contract specifications'].map((v,i)=>{const y=28+i*29;return '<rect x="22" y="'+y+'" width="296" height="22" rx="4" fill="'+[C.blue,C.gold,C.green,C.red][i]+'" fill-opacity=".13" stroke="'+[C.blue,C.gold,C.green,C.red][i]+'"/>'+tx(34,y+15,v,C.white,8);}).join('')+
   tx(170,151,'Verify the legal entity and terms yourself',C.muted,8,'middle'),
   'Broker due diligence checklist'
  ),
  leverage:()=>svg(
   '<rect x="24" y="42" width="292" height="82" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   tx(170,62,'ACCOUNT EQUITY',C.white,10,'middle')+tx(170,83,'Risk budget → stop distance → position size',C.gold,9,'middle')+
   tx(170,105,'Leverage changes margin, not the planned loss limit',C.green,8,'middle')+
   tx(170,145,'Do not size a trade from maximum leverage',C.muted,8,'middle'),
   'Position sizing and leverage relationship'
  ),
  prop:()=>svg(
   ['Daily loss limit','Maximum drawdown','Consistency rules','News / weekend restrictions'].map((v,i)=>{const y=28+i*29;return '<rect x="22" y="'+y+'" width="296" height="22" rx="4" fill="'+[C.red,C.gold,C.blue,C.green][i]+'" fill-opacity=".13" stroke="'+[C.red,C.gold,C.blue,C.green][i]+'"/>'+tx(34,y+15,v,C.white,8);}).join('')+
   tx(170,151,'Evaluation rules are contractual constraints',C.muted,8,'middle'),
   'Prop firm evaluation rule categories'
  ),
  rulebook:()=>svg(
   '<rect x="84" y="20" width="172" height="124" rx="6" fill="'+C.gold+'" fill-opacity=".10" stroke="'+C.gold+'"/>'+
   tx(170,42,'RULEBOOK',C.gold,11,'middle')+
   ['Daily stop','Max loss','Restricted times','Payout conditions'].map((v,i)=>tx(170,66+i*17,v,C.white,8,'middle')).join('')+
   tx(170,153,'Translate each clause into a written personal rule',C.muted,8,'middle'),
   'Prop firm rulebook translated into a personal plan'
  ),
  roadmap:()=>svg(
   ['DAYS 1–30','DAYS 31–60','DAYS 61–90'].map((v,i)=>{const x=18+i*108,c=[C.blue,C.gold,C.green][i];return '<rect x="'+x+'" y="44" width="96" height="70" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+48,64,v,c,8,'middle')+tx(x+48,84,['Demo routine','Test + audit','Review readiness'][i],C.white,8,'middle');}).join('')+
   tx(170,28,'A structured learning cycle',C.white,10,'middle')+tx(170,139,'Progress by evidence, not calendar alone',C.muted,8,'middle'),
   'Ninety day trader development roadmap'
  ),
  mastery:()=>svg(
   '<path d="M30 44 L90 58 L150 74 L210 94 L310 116" fill="none" stroke="'+C.red+'" stroke-width="2.5"/>'+
   '<path d="M30 118 L90 100 L150 86 L210 70 L310 50" fill="none" stroke="'+C.green+'" stroke-width="2.5"/>'+
   tx(28,28,'Rule violations',C.red,9)+tx(312,34,'Compliance',C.green,9,'end')+
   tx(170,145,'Mastery = fewer unplanned decisions',C.gold,9,'middle'),
   'Trading mastery measured as fewer rule violations'
  ),
  graduation:()=>svg(
   ['Journal sample reviewed','Compliance measured','Plan v2 documented','Edge explained clearly'].map((v,i)=>{const y=28+i*29;return '<rect x="24" y="'+y+'" width="16" height="16" rx="3" fill="none" stroke="'+C.green+'"/>'+tx(52,y+12,v,C.white,8);}).join('')+
   tx(170,151,'Readiness requires evidence, not confidence',C.gold,9,'middle'),
   'Graduation criteria checklist'
  ),
  nextStage:()=>svg(
   '<circle cx="170" cy="82" r="42" fill="'+C.blue+'" fill-opacity=".12" stroke="'+C.blue+'"/>'+tx(170,86,'PROCESS',C.blue,10,'middle')+
   ['Identity','Risk','Testing','Routine','Execution'].map((v,i)=>{const a=i*1.256-1.57,x=170+110*Math.cos(a),y=82+54*Math.sin(a);return ln(170,82,x,y,C.grid,1)+tx(x,y,v,[C.gold,C.green,C.red,C.blue,C.white][i],8,'middle');}).join('')+
   tx(170,148,'Next challenge: run the process under pressure',C.muted,8,'middle'),
   'Trading process components feeding the next psychology stage'
  ),
  scripts:()=>svg(
   '<rect x="22" y="36" width="92" height="54" rx="5" fill="'+C.red+'" fill-opacity=".14" stroke="'+C.red+'"/><rect x="124" y="36" width="92" height="54" rx="5" fill="'+C.gold+'" fill-opacity=".14" stroke="'+C.gold+'"/><rect x="226" y="36" width="92" height="54" rx="5" fill="'+C.blue+'" fill-opacity=".14" stroke="'+C.blue+'"/>'+
   tx(68,58,'BELIEF',C.red,9,'middle')+tx(170,58,'EMOTION',C.gold,9,'middle')+tx(272,58,'ACTION',C.blue,9,'middle')+
   tx(68,76,'scarcity',C.white,8,'middle')+tx(170,76,'fear',C.white,8,'middle')+tx(272,76,'early exit',C.white,8,'middle')+
   tx(170,120,'Notice the story before it becomes a trade decision',C.muted,8,'middle'),
   'Money belief emotion and trading behavior chain'
  ),
  lossAversion:()=>svg(
   '<rect x="34" y="48" width="112" height="62" rx="5" fill="'+C.red+'" fill-opacity=".20" stroke="'+C.red+'"/><rect x="194" y="48" width="112" height="62" rx="5" fill="'+C.green+'" fill-opacity=".20" stroke="'+C.green+'"/>'+
   tx(90,70,'LOSS',C.red,11,'middle')+tx(90,90,'Feels heavier',C.white,8,'middle')+tx(250,70,'GAIN',C.green,11,'middle')+tx(250,90,'Equal size',C.white,8,'middle')+
   tx(170,135,'Loss aversion can lead to early winners and held losers',C.gold,8,'middle'),
   'Loss aversion asymmetry in trading decisions'
  ),
  size:()=>svg(
   '<rect x="28" y="42" width="84" height="72" rx="5" fill="'+C.green+'" fill-opacity=".14" stroke="'+C.green+'"/><rect x="128" y="28" width="84" height="86" rx="5" fill="'+C.gold+'" fill-opacity=".16" stroke="'+C.gold+'"/><rect x="228" y="14" width="84" height="100" rx="5" fill="'+C.red+'" fill-opacity=".18" stroke="'+C.red+'"/>'+
   tx(70,76,'SMALL',C.green,9,'middle')+tx(170,72,'MEDIUM',C.gold,8,'middle')+tx(270,65,'OVERSIZED',C.red,7,'middle')+
   tx(170,137,'As size rises, emotional pressure can rise too',C.muted,8,'middle'),
   'Position size and psychological pressure'
  ),
  series:()=>svg(
   Array.from({length:10},(_,i)=>{const x=24+i*30,y=[94,64,106,76,48,98,68,112,58,82][i];return '<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+(i%2?C.red:C.green)+'"/>';}).join('')+
   ln(20,82,320,82,C.grid,1,'4 3')+tx(170,26,'One trade is one sample',C.gold,10,'middle')+
   tx(170,139,'Evaluate a series of trades, not one outcome',C.muted,9,'middle'),
   'Series of trade outcomes showing a distribution'
  ),
  biases:()=>svg(
   ['Confirmation','Recency','Anchoring','Availability'].map((v,i)=>{const y=26+i*29,c=[C.blue,C.gold,C.red,C.green][i];return '<rect x="24" y="'+y+'" width="292" height="22" rx="4" fill="'+c+'" fill-opacity=".13" stroke="'+c+'"/>'+tx(36,y+15,v,c,9);}).join('')+
   tx(170,151,'Recognize the shortcut before it drives a decision',C.muted,8,'middle'),
   'Common cognitive bias categories'
  ),
  behavior:()=>svg(
   [['Confirmation','Search only for agreement'],['Recency','Overweight last outcome'],['Anchoring','Fixate on entry price']].map((r,i)=>{const y=28+i*35;return tx(28,y+9,r[0],C.gold,8)+tx(128,y+9,r[1],C.white,8);}).join('')+
   ln(24,112,316,112,C.grid,1)+tx(170,136,'Track observable behavior, not labels alone',C.muted,9,'middle'),
   'Cognitive bias mapped to observable trading behavior'
  ),
  system:()=>svg(
   ['Pre-trade checklist','Fixed risk limit','Circuit breaker','Honest journal'].map((v,i)=>{const y=28+i*29;return '<rect x="24" y="'+y+'" width="292" height="22" rx="4" fill="'+[C.blue,C.gold,C.red,C.green][i]+'" fill-opacity=".13" stroke="'+[C.blue,C.gold,C.red,C.green][i]+'"/>'+tx(36,y+15,v,C.white,8);}).join('')+
   tx(170,151,'Build guardrails that work when willpower is low',C.muted,8,'middle'),
   'System controls for managing cognitive biases'
  )
 };
 const plans={
 41:[
  ['THE JOURNAL IS YOUR BOSS','journal','A journal becomes useful when you review the record and compare execution with the written plan.'],
  ['THE WEEKLY AUDIT ROUTINE','audit','Grade each trade by process compliance, then calculate win rate, average R, drawdown and compliance percentage.'],
  ['COMPLIANCE OVER CASH','compliance','A compliant losing week can still be a good process result; a profitable week full of violations is a warning.'],
  ['FIX ONE THING','oneFix','Prioritize the single behavioral leak with the greatest impact. Make one controlled change and verify it in the next review.']
 ],
 42:[
  ['CHOOSING A BROKER','broker','Check the legal entity and regulator, then compare execution, spreads, commissions and instrument contract specifications.'],
  ['ACCOUNT MATH AND LEVERAGE','leverage','Set the risk budget and stop distance first, then calculate position size. Maximum leverage is not a position-sizing target.'],
  ['PROP FIRMS, HONESTLY','prop','Evaluation terms can include daily loss, maximum drawdown, consistency and news or weekend restrictions. Read the contract before paying.'],
  ['READ THE RULEBOOK TWICE','rulebook','Translate each rule into a clear personal limit in your trading plan, including when to stop trading.']
 ],
 43:[
  ['THE 90-DAY ROADMAP','roadmap','Build a routine, test one setup, then review the evidence. Calendar progress alone does not prove readiness.'],
  ['MASTERY IS VIOLATING LESS','mastery','Progress is measured by fewer rule violations and steadier execution, not by predicting more price moves.'],
  ['GRADUATION CRITERIA','graduation','Use journal sample size, compliance, a reviewed plan and the ability to explain the setup as evidence of readiness.'],
  ['NEXT STOP: THE MIND','nextStage','Technical mechanics need to be supported by psychology and repeatable behavior under pressure.']
 ],
 44:[
  ['THE MONEY SCRIPTS YOU CARRY','scripts','A belief about money can trigger an emotion and then a trading action. Notice the chain before it changes your execution.'],
  ['LOSS AVERSION: THE BUILT-IN DISTORTION','lossAversion','Loss aversion can encourage closing winners too early and holding losers too long. Follow predefined exits rather than emotional relief.'],
  ['SIZE IS A PSYCHOLOGICAL INSTRUMENT','size','Oversized positions can amplify stress and narrow attention. Position size should remain within a tested risk plan.'],
  ['THINK IN SERIES, NOT IN SINGLE TRADES','series','One trade is a single observation. Evaluate performance across a consistent sample and avoid changing rules after one outcome.']
 ],
 45:[
  ['THE USUAL SUSPECTS','biases','Common shortcuts include confirmation bias, recency bias, anchoring and availability bias.'],
  ['HOW EACH ONE SHOWS UP IN YOUR TRADING','behavior','Translate each bias into an observable behavior in your journal so you can detect it early.'],
  ['YOU CANNOT DELETE BIASES, ONLY OUT-SYSTEM THEM','system','Use checklists, fixed risk, circuit breakers and honest journaling to manage predictable cognitive errors.']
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
   const p=document.createElement('p');p.textContent=caption+' Educational schematic only; not live market data or a trade signal.';
   card.append(title,art,p);let next=h.nextElementSibling;while(next&&next.tagName!=='H3')next=next.nextElementSibling;host.insertBefore(card,next||null);count++;
  });
  return count;
 }
 const style=document.createElement('style');style.id='fta-exact-lesson-visual-css-41-45';
 style.textContent='.fta-exact-lesson-visual{margin:14px 0 20px;padding:13px;border:1px solid var(--line,#33415a);border-radius:13px;background:#172638;color:#f2f5f9}.fta-exact-lesson-visual h4{font-size:14px;line-height:1.4;margin:0 0 9px;color:#f4c76b}.fta-exact-lesson-art{background:#101c2b;border-radius:9px;padding:5px}.fta-exact-lesson-art svg{display:block;width:100%;height:auto}.fta-exact-lesson-visual p{font-size:12px;line-height:1.55;color:#dbe4f0;margin:8px 0 0}';
 document.head.appendChild(style);
 if(typeof window.openLesson==='function'&&!window.openLesson.__ftaExact41to45){
  const previous=window.openLesson;const wrapped=function(id){const result=previous.apply(this,arguments);mount(id);return result;};wrapped.__ftaExact41to45=true;window.openLesson=wrapped;
 }
 window.FTALessonVisuals41to45={version:'1.0.0',lessons:plans,mount:mount,renderers:Object.keys(drawings)};
})();