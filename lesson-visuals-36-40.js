/* Exact section visuals for FTA Lessons 36–40. */
(function(){
 'use strict';
 if(window.FTALessonVisuals36to40)return;
 const C={gold:'#f4c76b',blue:'#7ba7ff',green:'#43c59e',red:'#e28b78',white:'#f2f5f9',muted:'#aab9c5',grid:'#52677c'};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tx=(x,y,s,c=C.white,z=10,a='start')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" text-anchor="'+a+'" font-family="Arial,sans-serif">'+esc(s)+'</text>';
 const ln=(x1,y1,x2,y2,c=C.grid,w=1,d='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
 const svg=(body,label)=>'<svg viewBox="0 0 340 176" role="img" aria-label="'+esc(label)+'"><rect width="340" height="176" rx="8" fill="#101c2b"/>'+body+tx(170,166,'Educational schematic • illustrative only',C.muted,8,'middle')+'</svg>';
 const drawings={
  replay:()=>svg(
   '<path d="M24 122 L72 94 L112 108 L156 64 L198 86 L242 48 L316 62" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
   '<rect x="198" y="22" width="118" height="24" rx="4" fill="'+C.red+'" fill-opacity=".18" stroke="'+C.red+'"/>'+tx(257,38,'Future candles hidden',C.red,8,'middle')+
   ln(198,48,198,130,C.gold,1,'4 3')+tx(170,146,'Replay left-to-right • decide only with visible data',C.muted,8,'middle'),
   'Historical chart replay with future candles hidden'
  ),
  bias:()=>svg(
   ['LOOK-AHEAD','CHERRY-PICKING','SURVIVORSHIP'].map((v,i)=>{const y=32+i*32,c=[C.red,C.gold,C.blue][i];return '<rect x="24" y="'+y+'" width="292" height="24" rx="4" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(36,y+16,v,c,9);}).join('')+
   tx(170,145,'Use fixed rules and include losing / missed setups',C.muted,8,'middle'),
   'Backtest bias risks to guard against'
  ),
  stats:()=>svg(
   ['Win rate','Average win / loss','Expectancy','Longest losing streak','Maximum drawdown'].map((v,i)=>{const x=22+(i%3)*105,y=34+Math.floor(i/3)*48,c=[C.blue,C.gold,C.green,C.red,C.muted][i];return '<rect x="'+x+'" y="'+y+'" width="94" height="34" rx="4" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+47,y+20,v,c,7,'middle');}).join('')+
   tx(170,145,'Measure the full sample, not just the win rate',C.muted,8,'middle'),
   'Backtest metrics dashboard for a hundred-trade sample'
  ),
  forward:()=>svg(
   ['PLAN','WAIT','EXECUTE','RECORD'].map((v,i)=>{const x=14+i*82,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="58" width="72" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+36,83,v,c,8,'middle')+(i<3?tx(x+78,83,'→',C.white,12,'middle'):'');}).join('')+
   tx(170,32,'Run rules in real time without hindsight',C.white,10,'middle')+tx(170,130,'Record spread, slippage, hesitation and missed trades',C.muted,8,'middle'),
   'Forward testing loop in real time'
  ),
  contract:()=>svg(
   '<rect x="90" y="20" width="160" height="126" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   tx(170,42,'TRADING PLAN',C.gold,11,'middle')+
   [58,76,94,112].map(y=>ln(110,y,230,y,C.grid,2)).join('')+
   tx(170,136,'Rules another trader could follow',C.white,8,'middle'),
   'Written trading plan as a personal contract'
  ),
  sections:()=>svg(
   ['Identity / goals','Sessions / instruments','Setup / risk rules','Management / review'].map((v,i)=>{const y=28+i*29,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="22" y="'+y+'" width="296" height="22" rx="4" fill="'+c+'" fill-opacity=".13" stroke="'+c+'"/>'+tx(34,y+15,v,C.white,8);}).join('')+
   tx(170,151,'Make every rule specific and testable',C.muted,8,'middle'),
   'Trading plan required sections'
  ),
  versions:()=>svg(
   ['v1 • baseline','Weekly review','v2 • one change','Retest'].map((v,i)=>{const x=14+i*82,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="56" width="72" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+36,81,v,c,8,'middle')+(i<3?tx(x+78,81,'→',C.white,12,'middle'):'');}).join('')+
   tx(170,30,'Version control for your rules',C.white,10,'middle')+tx(170,130,'Do not rewrite the plan mid-trade or mid-week',C.muted,8,'middle'),
   'Trading plan version control and review cycle'
  ),
  routine:()=>svg(
   ['Prepare','Mark levels','Wait for alert','Execute or stand aside'].map((v,i)=>{const x=14+i*82,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="58" width="72" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+36,82,v,c,7,'middle')+(i<3?tx(x+78,82,'→',C.white,12,'middle'):'');}).join('')+
   tx(170,32,'Same sequence each session',C.white,10,'middle')+tx(170,130,'Routine removes mood-based decisions',C.muted,8,'middle'),
   'Repeatable daily trading routine'
  ),
  sessions:()=>svg(
   [['ASIA',30,C.blue],['LONDON',130,C.gold],['NEW YORK',230,C.green]].map(([v,x,c])=>'<rect x="'+x+'" y="52" width="82" height="48" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+41,80,v,C.white,8,'middle')).join('')+
   '<rect x="178" y="42" width="76" height="68" fill="'+C.gold+'" fill-opacity=".08" stroke="'+C.gold+'" stroke-dasharray="3 3"/>'+
   tx(216,124,'Overlap',C.gold,8,'middle')+tx(170,28,'Session windows vary with daylight saving',C.muted,8,'middle')+
   tx(170,148,'Use your broker / local session clock',C.muted,8,'middle'),
   'Illustrative Asian London New York session map'
  ),
  checklist:()=>svg(
   ['Calendar checked','Daily → H4 → H1 bias','Levels marked / alerts set','Entry timeframe only at alert'].map((v,i)=>{const y=28+i*29;return '<rect x="24" y="'+y+'" width="16" height="16" rx="3" fill="none" stroke="'+C.green+'"/>'+tx(52,y+12,v,C.white,8);}).join('')+
   tx(170,151,'Preparation before the session begins',C.gold,9,'middle'),
   'Daily session preparation checklist'
  ),
  overpresence:()=>svg(
   '<path d="M24 106 L64 88 L104 110 L144 78 L184 106 L224 82 L264 112 L316 90" fill="none" stroke="'+C.blue+'" stroke-width="2"/>'+
   '<circle cx="170" cy="86" r="47" fill="none" stroke="'+C.red+'" stroke-width="2" stroke-dasharray="4 3"/>'+
   tx(170,82,'NO SETUP',C.red,10,'middle')+tx(170,98,'NO TRADE',C.white,9,'middle')+
   tx(170,148,'Close the chart and return at the next planned check',C.muted,8,'middle'),
   'Overpresence and the no setup no trade rule'
  ),
  entryGate:()=>svg(
   ['HTF bias aligned','Price at marked level','Trigger candle closed','Risk / news checked'].map((v,i)=>{const y=27+i*29;return '<rect x="22" y="'+y+'" width="16" height="16" rx="3" fill="none" stroke="'+[C.blue,C.gold,C.green,C.red][i]+'"/>'+tx(50,y+12,v,C.white,8);}).join('')+
   tx(170,151,'Any failed condition means skip',C.gold,9,'middle'),
   'Entry checklist with four gates'
  ),
  invalidation:()=>svg(
   '<rect x="24" y="54" width="292" height="34" rx="4" fill="'+C.blue+'" fill-opacity=".14" stroke="'+C.blue+'"/>'+
   ln(24,108,316,108,C.red,2,'4 3')+tx(34,48,'Planned entry zone',C.blue,9)+tx(34,126,'Invalidation / stop where idea is wrong',C.red,9)+
   tx(170,146,'If stop distance breaks risk limit, skip the trade',C.muted,8,'middle'),
   'Entry area and stop loss invalidation level'
  ),
  exitPlan:()=>svg(
   '<path d="M28 118 L82 92 L132 100 L182 60 L232 78 L310 36" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
   [82,182,310].map((x,i)=>'<circle cx="'+x+'" cy="'+[92,60,36][i]+'" r="5" fill="'+[C.gold,C.green,C.red][i]+'"/>').join('')+
   tx(82,78,'Partial',C.gold,8,'middle')+tx(182,46,'Break-even rule',C.green,8,'middle')+tx(286,24,'Runner exit',C.red,8,'middle')+
   tx(170,146,'Write exits before entry',C.muted,9,'middle'),
   'Predefined partial break even and final exit plan'
  ),
  impulseTax:()=>svg(
   ['Revenge entry','FOMO chase','Widened stop','Deleted stop'].map((v,i)=>{const y=28+i*29,c=C.red;return '<rect x="24" y="'+y+'" width="292" height="22" rx="4" fill="'+c+'" fill-opacity=".12" stroke="'+c+'"/>'+tx(36,y+15,v,C.white,9);}).join('')+
   tx(170,151,'Emotional decisions create avoidable costs',C.gold,9,'middle'),
   'Common impulsive trading behaviors and their cost'
  ),
  management:()=>svg(
   '<rect x="24" y="34" width="292" height="92" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   tx(170,57,'ENTRY → PRE-WRITTEN RULES',C.gold,10,'middle')+
   ['Partial level','Break-even condition','Trail / final exit'].map((v,i)=>tx(170,80+i*18,v,C.white,9,'middle')).join('')+
   tx(170,147,'No improvising under financial pressure',C.muted,8,'middle'),
   'Trade management plan written before entry'
  ),
  partials:()=>svg(
   '<rect x="28" y="50" width="284" height="26" rx="4" fill="'+C.green+'" fill-opacity=".20" stroke="'+C.green+'"/><rect x="28" y="86" width="284" height="26" rx="4" fill="'+C.blue+'" fill-opacity=".14" stroke="'+C.blue+'"/>'+
   tx(170,67,'At planned partial: close a portion',C.green,9,'middle')+tx(170,103,'Move stop only after structure confirms',C.blue,9,'middle')+
   tx(170,139,'Break-even is a rule, not an emotional reflex',C.gold,8,'middle'),
   'Partial profit taking and conditional break even'
  ),
  trailing:()=>svg(
   '<path d="M24 126 L70 98 L112 112 L154 72 L198 88 L244 48 L316 58" fill="none" stroke="'+C.green+'" stroke-width="2.5"/>'+
   '<path d="M24 140 L70 116 L112 126 L154 98 L198 108 L244 78 L316 86" fill="none" stroke="'+C.gold+'" stroke-width="2" stroke-dasharray="4 3"/>'+
   tx(170,24,'Trail behind confirmed swing structure',C.gold,9,'middle')+tx(170,150,'Runner size must fit the original risk plan',C.muted,8,'middle'),
   'Trailing stop behind swing structure with runner'
  ),
  loser:()=>svg(
   '<rect x="24" y="40" width="132" height="74" rx="5" fill="'+C.red+'" fill-opacity=".14" stroke="'+C.red+'"/><rect x="184" y="40" width="132" height="74" rx="5" fill="'+C.green+'" fill-opacity=".14" stroke="'+C.green+'"/>'+
   tx(90,62,'LOSING TRADE',C.red,9,'middle')+tx(90,84,'Do not add',C.white,10,'middle')+tx(250,62,'WINNING TRADE',C.green,9,'middle')+tx(250,84,'Only planned add',C.white,9,'middle')+
   tx(170,143,'Never average down to avoid accepting a loss',C.gold,8,'middle'),
   'Do not add to losing trades; only preplanned additions to winners'
  )
 };
 const plans={
 36:[
  ['BACKTESTING WITHOUT LYING TO YOURSELF','replay','Replay historical data left to right and make each decision using only candles that were visible at that moment. Avoid look-ahead and cherry-picking.'],
  ['WHAT A HUNDRED TRADES TELL YOU','stats','Review win rate, average win and loss in R, expectancy, longest losing streak and maximum drawdown across the full sample.'],
  ['FORWARD TESTING: WHERE REALITY MOVES IN','forward','Forward testing checks real-time execution, patience, spread, slippage and hesitation that historical replay cannot fully reproduce.']
 ],
 37:[
  ['A CONTRACT WITH YOURSELF','contract','A written plan should be specific enough that another disciplined trader could follow it without guessing your intentions.'],
  ['THE REQUIRED SECTIONS','sections','Include identity, sessions, instruments, bias routine, setup definitions, risk limits, entry and exit rules, news rules and review process.'],
  ['A LIVING DOCUMENT','versions','Version the plan and change one rule at a time after a scheduled review. Do not rewrite it during a trade or mid-week.']
 ],
 38:[
  ['WHY ROUTINE BEATS MOTIVATION','routine','A fixed preparation sequence removes mood-based decisions before the session begins.'],
  ['THE SESSION MAP, APPLIED','sessions','Use session windows as a planning guide. Daylight-saving changes affect the clock, so verify the relevant local and broker times.'],
  ['THE DAILY CHECKLIST','checklist','Check the calendar, review daily to H4 to H1 structure, mark levels and set alerts before looking for lower-timeframe entries.'],
  ['OVERPRESENCE IS A LEAK','overpresence','Watching charts all day does not create more valid setups. If no planned setup appears, close the chart and return at the next scheduled check.']
 ],
 39:[
  ['THE ENTRY CHECKLIST','entryGate','Check higher-timeframe bias, location, a closed trigger candle, risk sizing and nearby high-impact news before entering.'],
  ['INVALIDATION BEFORE AMBITION','invalidation','Define the price where the idea is wrong before sizing the position. If the required stop exceeds the risk limit, skip the trade.'],
  ['KNOW THE EXIT BEFORE THE ENTRY','exitPlan','Write partial, break-even, trailing and final-exit conditions before opening the position.'],
  ['THE IMPULSE TAX','impulseTax','Revenge entries, FOMO, widened stops and deleted stops are emotional rule breaks. Use the checklist and circuit breakers to interrupt them.']
 ],
 40:[
  ['MANAGEMENT IS PRE-WRITTEN','management','After entry, follow the management plan already written. Do not invent new rules because price moves quickly.'],
  ['PARTIALS AND BREAK-EVEN','partials','A partial reduces exposure. Move a stop to break-even only when the planned structural condition is met, not simply because you feel nervous.'],
  ['TRAILING AND RUNNERS','trailing','Trail behind meaningful new swing highs or lows. Size the runner so a retracement cannot damage the original risk plan.'],
  ['NEVER FEED A LOSER','loser','Do not average down. Additions to winning positions are allowed only when explicitly planned and risk remains within the defined limit.']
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
 const style=document.createElement('style');style.id='fta-exact-lesson-visual-css-36-40';
 style.textContent='.fta-exact-lesson-visual{margin:14px 0 20px;padding:13px;border:1px solid var(--line,#33415a);border-radius:13px;background:#172638;color:#f2f5f9}.fta-exact-lesson-visual h4{font-size:14px;line-height:1.4;margin:0 0 9px;color:#f4c76b}.fta-exact-lesson-art{background:#101c2b;border-radius:9px;padding:5px}.fta-exact-lesson-art svg{display:block;width:100%;height:auto}.fta-exact-lesson-visual p{font-size:12px;line-height:1.55;color:#dbe4f0;margin:8px 0 0}';
 document.head.appendChild(style);
 if(typeof window.openLesson==='function'&&!window.openLesson.__ftaExact36to40){
  const previous=window.openLesson;const wrapped=function(id){const result=previous.apply(this,arguments);mount(id);return result;};wrapped.__ftaExact36to40=true;window.openLesson=wrapped;
 }
 window.FTALessonVisuals36to40={version:'1.0.0',lessons:plans,mount:mount,renderers:Object.keys(drawings)};
})();