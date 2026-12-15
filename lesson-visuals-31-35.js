/* Exact section visuals for FTA Lessons 31–35. */
(function(){
 'use strict';
 if(window.FTALessonVisuals31to35)return;
 const C={gold:'#f4c76b',blue:'#7ba7ff',green:'#43c59e',red:'#e28b78',white:'#f2f5f9',muted:'#aab9c5',grid:'#52677c'};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tx=(x,y,s,c=C.white,z=10,a='start')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" text-anchor="'+a+'" font-family="Arial,sans-serif">'+esc(s)+'</text>';
 const ln=(x1,y1,x2,y2,c=C.grid,w=1,d='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
 const svg=(body,label)=>'<svg viewBox="0 0 340 176" role="img" aria-label="'+esc(label)+'"><rect width="340" height="176" rx="8" fill="#101c2b"/>'+body+tx(170,166,'Educational schematic • not a trading instruction',C.muted,8,'middle')+'</svg>';
 const drawings={
  mirror:()=>svg(
   ['Time available','Capital / risk capacity','Temperament'].map((v,i)=>{const y=34+i*34,c=[C.blue,C.gold,C.green][i];return '<rect x="24" y="'+y+'" width="292" height="25" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(36,y+16,v,C.white,9);}).join('')+
   tx(170,147,'Choose a style that fits all three constraints',C.gold,9,'middle'),
   'Trader identity fit across time capital and temperament'
  ),
  pillars:()=>svg(
   '<rect x="22" y="32" width="296" height="90" rx="6" fill="'+C.blue+'" fill-opacity=".08" stroke="'+C.blue+'"/>'+
   ['TIME','CAPITAL','TEMPERAMENT'].map((v,i)=>{const x=72+i*98;return '<rect x="'+(x-39)+'" y="58" width="78" height="48" rx="5" fill="'+[C.blue,C.gold,C.green][i]+'" fill-opacity=".18" stroke="'+[C.blue,C.gold,C.green][i]+'"/>'+tx(x,86,v,[C.blue,C.gold,C.green][i],8,'middle');}).join('')+
   tx(170,22,'Your operating constraints',C.white,10,'middle')+tx(170,144,'Timeframe • position size • decision pace',C.muted,9,'middle'),
   'Three pillars of trading identity'
  ),
  drift:()=>svg(
   '<path d="M28 44 L100 44 L145 84 L198 84 L246 126 L312 126" fill="none" stroke="'+C.red+'" stroke-width="2.5"/>'+
   tx(60,30,'Planned style',C.green,9,'middle')+tx(170,70,'Boredom / fear',C.gold,9,'middle')+tx(275,112,'Unplanned style',C.red,9,'middle')+
   tx(170,148,'A rule break can quietly change the strategy',C.muted,9,'middle'),
   'Style drift from planned trading into impulsive behavior'
  ),
  formula:()=>svg(
   ['CONTEXT','LOCATION','TRIGGER','EXECUTION'].map((v,i)=>{const x=12+i*82,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="54" width="72" height="46" rx="5" fill="'+c+'" fill-opacity=".16" stroke="'+c+'"/>'+tx(x+36,81,v,c,8,'middle')+(i<3?tx(x+78,81,'→',C.white,12,'middle'):'');}).join('')+
   tx(170,32,'All four parts must agree',C.white,10,'middle')+tx(170,132,'Missing one part = no complete setup',C.gold,9,'middle'),
   'Four part trading setup formula'
  ),
  contextLocation:()=>svg(
   '<rect x="22" y="28" width="296" height="38" rx="5" fill="'+C.blue+'" fill-opacity=".14" stroke="'+C.blue+'"/>'+
   '<rect x="68" y="90" width="204" height="36" rx="5" fill="'+C.gold+'" fill-opacity=".16" stroke="'+C.gold+'"/>'+
   tx(170,52,'CONTEXT • higher-timeframe bias',C.blue,9,'middle')+tx(170,112,'LOCATION • planned price zone',C.gold,9,'middle')+
   ln(170,66,170,88,C.white,1.5,'4 3')+tx(170,148,'Bias narrows the search; location defines where',C.muted,8,'middle'),
   'Higher timeframe context and specific trade location'
  ),
  triggerExecution:()=>svg(
   '<path d="M22 112 L70 92 L112 104 L156 62 L198 84 L242 50 L318 60" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
   '<rect x="142" y="48" width="30" height="30" fill="'+C.green+'" fill-opacity=".18" stroke="'+C.green+'"/>'+
   ln(156,34,156,122,C.gold,1,'4 3')+tx(156,24,'Trigger close',C.green,9,'middle')+
   tx(248,96,'Entry + stop + target',C.white,9,'middle')+tx(170,146,'Execution follows the trigger; it is not a guess',C.muted,8,'middle'),
   'Price trigger candle and planned execution'
  ),
  gate:()=>svg(
   ['Bias clear','At planned zone','Trigger confirmed','Risk and exit defined'].map((v,i)=>{const y=28+i*29;return '<rect x="28" y="'+y+'" width="16" height="16" rx="3" fill="none" stroke="'+C.green+'"/>'+tx(56,y+12,v,C.white,9);}).join('')+
   '<path d="M272 42 L302 86 L272 130" fill="none" stroke="'+C.gold+'" stroke-width="2"/>'+tx(284,93,'GO',C.green,10,'middle')+
   tx(170,151,'All boxes checked or stand aside',C.gold,9,'middle'),
   'Pre-trade checklist gate'
  ),
  rMultiple:()=>svg(
   '<rect x="28" y="40" width="284" height="82" rx="5" fill="'+C.grid+'" fill-opacity=".12" stroke="'+C.grid+'"/>'+
   ln(170,42,170,120,C.white,1)+
   '<rect x="70" y="72" width="100" height="28" fill="'+C.red+'" fill-opacity=".3" stroke="'+C.red+'"/><rect x="170" y="44" width="100" height="56" fill="'+C.green+'" fill-opacity=".25" stroke="'+C.green+'"/>'+
   tx(120,90,'−1R',C.red,11,'middle')+tx(220,75,'+2R',C.green,11,'middle')+
   tx(170,24,'Risk unit = planned loss if stop is hit',C.white,9,'middle')+tx(170,145,'R compares outcomes independent of account currency',C.muted,8,'middle'),
   'R multiple comparison showing minus one R and plus two R'
  ),
  asymmetry:()=>svg(
   '<rect x="36" y="42" width="86" height="72" rx="5" fill="'+C.red+'" fill-opacity=".2" stroke="'+C.red+'"/><rect x="218" y="24" width="86" height="90" rx="5" fill="'+C.green+'" fill-opacity=".2" stroke="'+C.green+'"/>'+
   tx(79,74,'1R',C.red,13,'middle')+tx(79,92,'Risk',C.white,9,'middle')+tx(261,62,'2R',C.green,13,'middle')+tx(261,80,'Potential',C.white,9,'middle')+
   tx(170,138,'Reward is larger than risk in this example',C.muted,9,'middle'),
   'Asymmetric risk and reward illustration'
  ),
  ruin:()=>svg(
   '<path d="M26 36 L80 52 L134 68 L188 84 L242 100 L314 116" fill="none" stroke="'+C.red+'" stroke-width="2.5"/>'+
   [0,1,2,3,4,5].map((v)=>tx(26+v*56,132,'↓',C.red,12,'middle')).join('')+
   tx(170,22,'Repeated losses reduce remaining equity',C.white,10,'middle')+tx(170,150,'Larger risk accelerates drawdown; recovery needs more than the loss %',C.muted,8,'middle'),
   'Compounding drawdown and risk of ruin concept'
  ),
  rules:()=>svg(
   ['Set risk before entry','Hard stop defined','Never widen the stop','Never add to a loser'].map((v,i)=>{const y=28+i*29;return '<circle cx="38" cy="'+(y+7)+'" r="8" fill="'+[C.blue,C.gold,C.green,C.red][i]+'" fill-opacity=".2" stroke="'+[C.blue,C.gold,C.green,C.red][i]+'"/>'+tx(56,y+11,v,C.white,9);}).join('')+
   tx(170,151,'Rules protect the process from emotion',C.muted,9,'middle'),
   'Non-negotiable risk management rules'
  ),
  rr:()=>svg(
   '<path d="M34 116 H306" stroke="'+C.grid+'" stroke-width="1.5"/>'+
   [1,2,3,4].map((v)=>{const x=36+v*64;return ln(x,108,x,124,C.grid,1)+tx(x,139,'1:'+v,C.white,9,'middle');}).join('')+
   '<rect x="98" y="56" width="64" height="52" fill="'+C.red+'" fill-opacity=".2" stroke="'+C.red+'"/><rect x="162" y="30" width="128" height="78" fill="'+C.green+'" fill-opacity=".18" stroke="'+C.green+'"/>'+
   tx(130,82,'1R risk',C.red,9,'middle')+tx(226,72,'2R reward',C.green,10,'middle')+
   tx(170,20,'Example: 1 unit risk for 2 units potential reward',C.white,9,'middle'),
   'Risk reward ratio geometry'
  ),
  expectancy:()=>svg(
   '<rect x="24" y="34" width="292" height="88" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   tx(170,55,'Expectancy = (Win% × Avg Win) − (Loss% × Avg Loss)',C.white,9,'middle')+
   tx(170,82,'40% × 2R − 60% × 1R = +0.2R',C.green,12,'middle')+
   tx(170,106,'Illustrative sample only',C.muted,8,'middle')+
   tx(170,146,'Use your own verified journal statistics',C.gold,9,'middle'),
   'Expectancy equation with illustrative positive example'
  ),
  process:()=>svg(
   ['Repeat setup','Record outcome','Review sample','Adjust carefully'].map((v,i)=>{const x=14+i*82,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="56" width="72" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+36,81,v,c,8,'middle')+(i<3?tx(x+78,81,'→',C.white,12,'middle'):'');}).join('')+
   tx(170,34,'Evidence over pretty ratios',C.white,10,'middle')+tx(170,128,'Do not force trades to manufacture a target R:R',C.muted,8,'middle'),
   'Process review loop for trading system quality'
  ),
  lab:()=>svg(
   '<rect x="28" y="34" width="284" height="92" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   tx(170,56,'HYPOTHESIS',C.gold,10,'middle')+tx(170,78,'Execute written rules',C.white,10,'middle')+tx(170,100,'Journal every trade',C.white,10,'middle')+
   tx(170,148,'Demo = process data, not profit screenshots',C.muted,9,'middle'),
   'Demo account as a controlled trading experiment'
  ),
  demoTrap:()=>svg(
   '<rect x="22" y="38" width="132" height="76" rx="5" fill="'+C.green+'" fill-opacity=".14" stroke="'+C.green+'"/><rect x="186" y="38" width="132" height="76" rx="5" fill="'+C.red+'" fill-opacity=".14" stroke="'+C.red+'"/>'+
   tx(88,60,'DEMO',C.green,11,'middle')+tx(88,82,'Low emotion',C.white,9,'middle')+tx(88,98,'Easy discipline',C.white,9,'middle')+
   tx(252,60,'LIVE',C.red,11,'middle')+tx(252,82,'Real emotion',C.white,9,'middle')+tx(252,98,'Pressure appears',C.white,9,'middle')+
   tx(170,142,'Practice realistic rules and risk limits in demo',C.muted,8,'middle'),
   'Demo versus live emotional pressure comparison'
  ),
  graduate:()=>svg(
   ['Sample of trades logged','Rule compliance reviewed','Expectancy understood','Routine followed calmly'].map((v,i)=>{const y=28+i*29;return '<rect x="28" y="'+y+'" width="16" height="16" rx="3" fill="none" stroke="'+C.green+'"/>'+tx(56,y+12,v,C.white,9);}).join('')+
   tx(170,151,'Graduate on evidence, not confidence alone',C.gold,9,'middle'),
   'Evidence based graduation checklist'
  )
 };
 const plans={
 31:[
  ['THE MIRROR TEST','mirror','Choose a trading style that matches your actual schedule, resources and temperament. A borrowed identity rarely survives real conditions.'],
  ['TIME, CAPITAL, AND TEMPERAMENT','pillars','Time shapes the timeframe, capital constrains position sizing, and temperament affects how much screen time and decision pressure you can handle.'],
  ['THE DANGER OF STYLE DRIFT','drift','Changing from scalping to swing trading because of boredom or fear breaks the original plan. Record the style and rules you intend to follow.']
 ],
 32:[
  ['THE FOUR-PART FORMULA','formula','A complete setup has context, location, trigger and execution. Each component has a separate job; do not skip one.'],
  ['PILLARS 1 & 2: CONTEXT AND LOCATION','contextLocation','Context sets the broader bias. Location identifies the specific price area where a setup is allowed.'],
  ['PILLARS 3 & 4: TRIGGER AND EXECUTION','triggerExecution','The trigger confirms price response at the location. Execution defines entry, stop, target and position size.'],
  ['THE CHECKLIST GATE','gate','Only execute when all four conditions are present and risk is defined. If a condition is missing, wait.']
 ],
 33:[
  ['THE PILLAR THAT HOLDS THE ROOF','rules','Risk management protects the account from a sequence of losses and from one oversized mistake. A high win rate does not remove risk.'],
  ['ASYMMETRIC RETURNS AND R-MULTIPLES','rMultiple','R is the planned amount at risk. Expressing wins and losses in R makes results comparable across different position sizes.'],
  ['THE RUIN THRESHOLD','ruin','Repeated percentage losses compound against remaining equity. Larger risk per trade makes a damaging losing streak harder to recover from.'],
  ['THE NON-NEGOTIABLES','rules','Define risk before entry, use a hard stop, never widen it to avoid a loss, and do not add to a losing position.']
 ],
 34:[
  ['THE GEOMETRY OF SURVIVAL','rr','Risk-reward compares planned loss with potential gain. A larger ratio lowers the mathematical breakeven win rate, but does not make a setup more likely to win.'],
  ['EXPECTANCY: THE BUSINESS MODEL','expectancy','Expectancy combines win rate and average win/loss. Positive expectancy is meaningful only when calculated from a sufficiently consistent sample of your own trades.'],
  ['CHASE PROCESS, NOT RATIOS','process','Repeat a tested process and review the data. Do not force poor trades just to achieve an attractive reward-to-risk number.']
 ],
 35:[
  ['THE LABORATORY, NOT THE CASINO','lab','Use demo trading to test whether you can execute written rules consistently and collect reliable data, not to chase large simulated profits.'],
  ['THE DEMO TRAP','demoTrap','Demo removes much of the financial pressure of live trading. Treat the transition carefully because real emotions can change execution.'],
  ['GRADUATION DAY','graduate','Move forward only when you have a meaningful journal sample, reviewed rule compliance, understood expectancy and a stable routine.']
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
   const p=document.createElement('p');p.textContent=caption+' Educational schematic only; not live data, a trade signal or a promise of results.';
   card.append(title,art,p);let next=h.nextElementSibling;while(next&&next.tagName!=='H3')next=next.nextElementSibling;host.insertBefore(card,next||null);count++;
  });
  return count;
 }
 const style=document.createElement('style');style.id='fta-exact-lesson-visual-css-31-35';
 style.textContent='.fta-exact-lesson-visual{margin:14px 0 20px;padding:13px;border:1px solid var(--line,#33415a);border-radius:13px;background:#172638;color:#f2f5f9}.fta-exact-lesson-visual h4{font-size:14px;line-height:1.4;margin:0 0 9px;color:#f4c76b}.fta-exact-lesson-art{background:#101c2b;border-radius:9px;padding:5px}.fta-exact-lesson-art svg{display:block;width:100%;height:auto}.fta-exact-lesson-visual p{font-size:12px;line-height:1.55;color:#dbe4f0;margin:8px 0 0}';
 document.head.appendChild(style);
 if(typeof window.openLesson==='function'&&!window.openLesson.__ftaExact31to35){
  const previous=window.openLesson;const wrapped=function(id){const result=previous.apply(this,arguments);mount(id);return result;};wrapped.__ftaExact31to35=true;window.openLesson=wrapped;
 }
 window.FTALessonVisuals31to35={version:'1.0.0',lessons:plans,mount:mount,renderers:Object.keys(drawings)};
})();