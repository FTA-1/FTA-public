/* Exact section visuals for FTA Lessons 46–50. */
(function(){
 'use strict';
 if(window.FTALessonVisuals46to50)return;
 const C={gold:'#f4c76b',blue:'#7ba7ff',green:'#43c59e',red:'#e28b78',white:'#f2f5f9',muted:'#aab9c5',grid:'#52677c'};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tx=(x,y,s,c=C.white,z=10,a='start')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" text-anchor="'+a+'" font-family="Arial,sans-serif">'+esc(s)+'</text>';
 const ln=(x1,y1,x2,y2,c=C.grid,w=1,d='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
 const svg=(body,label)=>'<svg viewBox="0 0 340 176" role="img" aria-label="'+esc(label)+'"><rect width="340" height="176" rx="8" fill="#101c2b"/>'+body+tx(170,166,'Educational schematic • not a trading signal',C.muted,8,'middle')+'</svg>';
 const drawings={
  spectrum:()=>svg(
   ['FEAR','GREED','HOPE','REGRET','BOREDOM'].map((v,i)=>{const x=16+i*65,c=[C.blue,C.gold,C.red,C.green,C.muted][i];return '<rect x="'+x+'" y="58" width="58" height="40" rx="5" fill="'+c+'" fill-opacity=".15" stroke="'+c+'"/>'+tx(x+29,82,v,c,7,'middle');}).join('')+
   tx(170,32,'Name the emotion before acting',C.white,10,'middle')+tx(170,130,'Emotion is information — not an instruction',C.muted,8,'middle'),
   'Trading emotional spectrum'
  ),
  halt:()=>svg(
   ['HUNGRY','ANGRY','LONELY','TIRED'].map((v,i)=>{const x=18+i*80,c=[C.gold,C.red,C.blue,C.green][i];return '<circle cx="'+(x+30)+'" cy="78" r="27" fill="'+c+'" fill-opacity=".16" stroke="'+c+'"/>'+tx(x+30,81,v,c,7,'middle');}).join('')+
   tx(170,28,'HALT check before opening the platform',C.white,9,'middle')+tx(170,132,'If a state is active: pause and reset',C.gold,9,'middle'),
   'HALT pre-trading self-check'
  ),
  breathing:()=>svg(
   '<path d="M54 94 Q54 34 170 34 Q286 34 286 94 Q286 144 170 144 Q54 144 54 94" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
   ['INHALE','HOLD','EXHALE','HOLD'].map((v,i)=>{const x=[170,286,170,54][i],y=[24,94,154,94][i];return tx(x,y,v,[C.green,C.gold,C.blue,C.red][i],9,'middle');}).join('')+
   tx(170,90,'4 • 4 • 4 • 4',C.white,12,'middle'),
   'Illustrative box breathing cycle for pausing and resetting'
  ),
  emotionLog:()=>svg(
   '<rect x="24" y="30" width="292" height="110" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   tx(40,52,'CALMNESS',C.gold,9)+[1,2,3,4,5].map((v,i)=>'<rect x="'+(40+i*32)+'" y="62" width="22" height="14" rx="3" fill="'+(i<3?C.green:C.grid)+'"/>').join('')+
   tx(40,98,'Emotion before entry',C.white,8)+ln(40,105,300,105,C.grid,1)+tx(40,126,'Outside stress / trigger / action',C.muted,8),
   'Emotional state journal field'
  ),
  feedback:()=>svg(
   ['Trade data','Emotional notes','Weekly review','One change'].map((v,i)=>{const x=14+i*82,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="58" width="72" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+36,82,v,c,7,'middle')+(i<3?tx(x+78,82,'→',C.white,12,'middle'):'');}).join('')+
   tx(170,30,'Journal feedback loop',C.white,10,'middle')+tx(170,130,'Use the review to change behavior',C.muted,8,'middle'),
   'Journal feedback loop from record to action'
  ),
  leaks:()=>svg(
   ['Overtrade after boredom','Move stop after loss','Exit winners early','Break session limits'].map((v,i)=>{const y=28+i*29;return '<rect x="24" y="'+y+'" width="292" height="22" rx="4" fill="'+C.red+'" fill-opacity=".12" stroke="'+C.red+'"/>'+tx(36,y+15,v,C.white,8);}).join('')+
   tx(170,151,'Look for repeated patterns across many trades',C.gold,8,'middle'),
   'Common behavioral leaks tracked in a journal'
  ),
  audit:()=>svg(
   '<rect x="24" y="34" width="292" height="96" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   tx(170,56,'ORIGINAL ENTRY',C.gold,9,'middle')+tx(170,76,'Correction appended',C.white,9,'middle')+tx(170,96,'Previous value retained',C.green,9,'middle')+
   tx(170,146,'Audit trail preserves history and accountability',C.muted,8,'middle'),
   'Journal audit trail with original and corrected record'
  ),
  weekly:()=>svg(
   ['Worst trade: why?','Best trade: skill or luck?','Compliance rate','One leak to fix'].map((v,i)=>{const y=28+i*29;return '<circle cx="34" cy="'+(y+7)+'" r="7" fill="'+[C.red,C.green,C.blue,C.gold][i]+'"/>'+tx(52,y+11,v,C.white,8);}).join('')+
   tx(170,151,'Weekend review, not mid-trade editing',C.muted,8,'middle'),
   'Weekly confession and review questions'
  ),
  filter:()=>svg(
   '<path d="M28 40 H312 L220 82 V126 L120 126 V82 Z" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'" stroke-width="1.5"/>'+
   tx(170,32,'All market movement',C.white,9,'middle')+tx(170,76,'Apply setup rules',C.gold,9,'middle')+tx(170,112,'Only valid setups',C.green,9,'middle')+
   tx(170,146,'Patience is selective filtering, not inactivity',C.muted,8,'middle'),
   'Patience as a selective trading filter'
  ),
  cash:()=>svg(
   '<rect x="34" y="38" width="122" height="76" rx="6" fill="'+C.green+'" fill-opacity=".15" stroke="'+C.green+'"/><rect x="184" y="38" width="122" height="76" rx="6" fill="'+C.gold+'" fill-opacity=".12" stroke="'+C.gold+'"/>'+
   tx(95,66,'NO TRADE',C.green,10,'middle')+tx(95,88,'Capital preserved',C.white,8,'middle')+tx(245,66,'FORCED TRADE',C.red,9,'middle')+tx(245,88,'Risk added',C.white,8,'middle')+
   tx(170,143,'Standing aside is a valid planned decision',C.muted,8,'middle'),
   'Cash position versus forced trade'
  ),
  habits:()=>svg(
   ['Sleep / energy','Clean workspace','Plan review','Stop at limits'].map((v,i)=>{const x=18+i*80,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="58" width="70" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+35,82,v,c,7,'middle');}).join('')+
   tx(170,30,'Discipline is practiced off-screen',C.white,10,'middle')+tx(170,130,'Small habits support consistent execution',C.muted,8,'middle'),
   'Daily off-screen habits supporting discipline'
  ),
  boredom:()=>svg(
   '<path d="M24 90 H316" stroke="'+C.grid+'" stroke-width="2"/>'+
   '<circle cx="78" cy="90" r="15" fill="'+C.gold+'" fill-opacity=".2" stroke="'+C.gold+'"/><circle cx="170" cy="90" r="15" fill="'+C.red+'" fill-opacity=".2" stroke="'+C.red+'"/><circle cx="262" cy="90" r="15" fill="'+C.green+'" fill-opacity=".2" stroke="'+C.green+'"/>'+
   tx(78,62,'Slow market',C.gold,8,'middle')+tx(170,62,'Urge to click',C.red,8,'middle')+tx(262,62,'Return to rules',C.green,8,'middle')+
   tx(170,136,'Notice the urge; do not trade to cure boredom',C.muted,8,'middle'),
   'Boredom trigger and response chain'
  ),
  drawdown:()=>svg(
   '<path d="M24 44 L70 52 L116 62 L162 90 L208 106 L254 118 L316 126" fill="none" stroke="'+C.red+'" stroke-width="2.5"/>'+
   ['Denial','Anger','Bargain','Acceptance'].map((v,i)=>tx(50+i*78,142,v,[C.gold,C.red,C.blue,C.green][i],8,'middle')).join('')+
   tx(170,24,'Equity falls; emotional pressure rises',C.white,9,'middle'),
   'Drawdown equity curve and emotional stages'
  ),
  recovery:()=>svg(
   '<rect x="24" y="34" width="292" height="90" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   tx(170,54,'NORMAL RISK',C.muted,9,'middle')+tx(170,73,'↓ Reduce risk under drawdown protocol',C.gold,9,'middle')+tx(170,94,'SMALLER RISK',C.green,10,'middle')+
   tx(170,145,'Recover by protecting capital, not increasing size',C.muted,8,'middle'),
   'Risk reduction during drawdown'
  ),
  breaker:()=>svg(
   ['Daily loss limit','Weekly loss limit','Consecutive loss cap'].map((v,i)=>{const y=32+i*31,c=[C.gold,C.red,C.blue][i];return '<rect x="24" y="'+y+'" width="292" height="23" rx="4" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(36,y+16,v,C.white,8)+tx(300,y+16,'STOP',c,8,'end');}).join('')+
   tx(170,145,'When a limit trips: platform off, no exceptions',C.muted,8,'middle'),
   'Trading circuit breaker limits'
  ),
  reframe:()=>svg(
   '<rect x="28" y="42" width="126" height="66" rx="5" fill="'+C.red+'" fill-opacity=".14" stroke="'+C.red+'"/><rect x="186" y="42" width="126" height="66" rx="5" fill="'+C.green+'" fill-opacity=".14" stroke="'+C.green+'"/>'+
   tx(91,66,'PERSONAL',C.red,9,'middle')+tx(91,86,'Failure',C.white,9,'middle')+tx(249,66,'BUSINESS',C.green,9,'middle')+tx(249,86,'Planned cost',C.white,9,'middle')+
   tx(170,140,'Review the process, then follow the next valid setup',C.muted,8,'middle'),
   'Reframing a planned trading loss as a business cost'
  ),
  micro:()=>svg(
   '<rect x="24" y="32" width="292" height="96" rx="6" fill="'+C.blue+'" fill-opacity=".08" stroke="'+C.blue+'"/>'+
   tx(170,52,'MATCHING ENGINE',C.gold,10,'middle')+tx(170,76,'Order book ↔ market orders',C.white,10,'middle')+tx(170,100,'Transactions create the price prints',C.green,9,'middle')+
   tx(170,145,'Microstructure: how orders interact',C.muted,8,'middle'),
   'Market microstructure matching engine and orders'
  ),
  book:()=>svg(
   ['SELL LIMITS','SELL LIMITS','CURRENT PRICE','BUY LIMITS','BUY LIMITS'].map((v,i)=>{const y=28+i*24,c=i<2?C.red:i===2?C.gold:C.green;return '<rect x="44" y="'+y+'" width="252" height="18" rx="3" fill="'+c+'" fill-opacity="'+(i===2?'.22':'.12')+'" stroke="'+c+'"/>'+tx(170,y+13,v,c,8,'middle');}).join('')+
   tx(170,155,'Resting orders represent displayed liquidity',C.muted,8,'middle'),
   'Order book with resting buy and sell liquidity'
  ),
  aggression:()=>svg(
   '<rect x="24" y="40" width="132" height="74" rx="5" fill="'+C.blue+'" fill-opacity=".14" stroke="'+C.blue+'"/><rect x="184" y="40" width="132" height="74" rx="5" fill="'+C.gold+'" fill-opacity=".14" stroke="'+C.gold+'"/>'+
   tx(90,62,'LIMIT ORDER',C.blue,9,'middle')+tx(90,84,'Passive • provides',C.white,8,'middle')+tx(250,62,'MARKET ORDER',C.gold,9,'middle')+tx(250,84,'Aggressive • consumes',C.white,8,'middle')+
   tx(170,142,'Order flow studies interaction between both sides',C.muted,8,'middle'),
   'Passive limit orders and aggressive market orders'
  ),
  alignment:()=>svg(
   '<rect x="24" y="30" width="292" height="34" rx="5" fill="'+C.blue+'" fill-opacity=".15" stroke="'+C.blue+'"/><rect x="24" y="78" width="292" height="34" rx="5" fill="'+C.green+'" fill-opacity=".15" stroke="'+C.green+'"/>'+
   tx(170,51,'MACRO • daily / higher-timeframe bias',C.blue,9,'middle')+tx(170,99,'MICRO • lower-timeframe order flow',C.green,9,'middle')+
   tx(170,140,'Aligned context is stronger than either alone',C.gold,9,'middle'),
   'Macro bias aligned with micro order flow'
  )
 };
 const plans={
 46:[
  ['THE EMOTIONAL SPECTRUM','spectrum','Recognize fear, greed, hope, regret and boredom as signals to pause and return to the written rules.'],
  ['THE HALT PROTOCOL','halt','Check whether hunger, anger, loneliness or tiredness is affecting your decisions. Pause if you are not in a suitable state to trade.'],
  ['PHYSIOLOGICAL REGULATION','breathing','A short breathing pause can help you slow down before deciding. It does not replace risk rules or professional support when needed.'],
  ['THE EMOTIONAL LOG','emotionLog','Record calmness, stressors and feelings before entry so patterns can be reviewed alongside trade results.']
 ],
 47:[
  ['THE FEEDBACK LOOP','feedback','Combine quantitative trade data with qualitative notes, review them, then make one measurable process adjustment.'],
  ['IDENTIFYING BEHAVIORAL LEAKS','leaks','Look for repeated mistakes across sessions and trades rather than treating each event as isolated.'],
  ['THE HONESTY TEST','audit','Preserve the original trade record and append corrections. Removing losing trades destroys the usefulness of the audit trail.'],
  ['THE WEEKLY CONFESSION','weekly','Review the worst and best trades, calculate compliance and choose one leak to address in the coming week.']
 ],
 48:[
  ['PATIENCE AS AN ACTIVE STATE','filter','Filter market movement through your predefined setup rules. Most movement should not become a trade.'],
  ['SITTING ON YOUR HANDS IS A POSITION','cash','Standing aside protects capital when conditions are unclear or no valid setup appears.'],
  ['DISCIPLINE IS BUILT OFF-SCREEN','habits','Sleep, preparation, workspace and respecting stop times support discipline before the trading session begins.'],
  ['THE BOREDOM TRAP','boredom','Notice the urge to click during quiet markets. Return to the checklist rather than trading to relieve boredom.']
 ],
 49:[
  ['THE ANATOMY OF A DRAWDOWN','drawdown','A drawdown affects both equity and decision-making. Recognize the emotional stages before they trigger impulsive changes.'],
  ['HOW TO TRADE OUT OF A HOLE','recovery','Follow a predefined reduced-risk recovery protocol. Increasing size to recover faster can deepen the drawdown.'],
  ['THE CIRCUIT BREAKER IN PRACTICE','breaker','Set daily, weekly and consecutive-loss limits in advance. When a limit trips, stop trading for the defined period.'],
  ['REFRAMING THE LOSS','reframe','A planned stop loss is a business cost. Review whether the process was followed instead of treating one loss as a personal failure.']
 ],
 50:[
  ['BEYOND THE RETAIL CHART','micro','Market microstructure examines the order book, matching engine and interaction of orders behind the price chart.'],
  ['THE ORDER BOOK AND LIQUIDITY','book','Resting limit orders form displayed liquidity above and below price. Displayed depth can change or disappear and is not a guarantee.'],
  ['AGGRESSION VS. PASSIVITY','aggression','Limit orders provide liquidity; market orders consume available liquidity. Their interaction helps explain short-term price movement.'],
  ['CONNECTING MICRO TO MACRO','alignment','Combine lower-timeframe order-flow evidence with higher-timeframe context. Micro signals without broader context can be misleading.']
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
 const style=document.createElement('style');style.id='fta-exact-lesson-visual-css-46-50';
 style.textContent='.fta-exact-lesson-visual{margin:14px 0 20px;padding:13px;border:1px solid var(--line,#33415a);border-radius:13px;background:#172638;color:#f2f5f9}.fta-exact-lesson-visual h4{font-size:14px;line-height:1.4;margin:0 0 9px;color:#f4c76b}.fta-exact-lesson-art{background:#101c2b;border-radius:9px;padding:5px}.fta-exact-lesson-art svg{display:block;width:100%;height:auto}.fta-exact-lesson-visual p{font-size:12px;line-height:1.55;color:#dbe4f0;margin:8px 0 0}';
 document.head.appendChild(style);
 if(typeof window.openLesson==='function'&&!window.openLesson.__ftaExact46to50){
  const previous=window.openLesson;const wrapped=function(id){const result=previous.apply(this,arguments);mount(id);return result;};wrapped.__ftaExact46to50=true;window.openLesson=wrapped;
 }
 window.FTALessonVisuals46to50={version:'1.0.0',lessons:plans,mount:mount,renderers:Object.keys(drawings)};
})();