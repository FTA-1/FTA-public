/* Exact section visuals for FTA Lessons 56–60. */
(function(){
 'use strict';
 if(window.FTALessonVisuals56to60)return;
 const C={gold:'#f4c76b',blue:'#7ba7ff',green:'#43c59e',red:'#e28b78',white:'#f2f5f9',muted:'#aab9c5',grid:'#52677c'};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tx=(x,y,s,c=C.white,z=10,a='start')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" text-anchor="'+a+'" font-family="Arial,sans-serif">'+esc(s)+'</text>';
 const ln=(x1,y1,x2,y2,c=C.grid,w=1,d='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
 const svg=(body,label)=>'<svg viewBox="0 0 340 176" role="img" aria-label="'+esc(label)+'"><rect width="340" height="176" rx="8" fill="#101c2b"/>'+body+tx(170,166,'Educational schematic • illustrative only',C.muted,8,'middle')+'</svg>';
 const drawings={
  kelly:()=>svg(
   '<rect x="24" y="36" width="292" height="88" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   tx(170,58,'f* = p − [(1 − p) / b]',C.gold,14,'middle')+tx(170,84,'p = win probability • b = reward / risk',C.white,9,'middle')+
   tx(170,108,'Estimation errors can cause excessive sizing',C.red,8,'middle')+
   tx(170,145,'Model output is not a safe-risk guarantee',C.muted,8,'middle'),
   'Kelly criterion formula and estimation risk'
  ),
  compounding:()=>svg(
   '<path d="M24 126 C70 120 94 112 130 96 S198 68 232 52 S286 30 316 20" fill="none" stroke="'+C.green+'" stroke-width="2.5"/>'+
   '<path d="M24 126 L316 126" stroke="'+C.grid+'" stroke-width="1"/>'+
   tx(32,26,'Equity curve',C.green,9)+tx(170,146,'Fixed percentage risk changes in cash value with equity',C.muted,8,'middle'),
   'Illustrative equity curve under fixed fractional sizing'
  ),
  scale:()=>svg(
   '<rect x="24" y="38" width="132" height="76" rx="5" fill="'+C.blue+'" fill-opacity=".14" stroke="'+C.blue+'"/><rect x="184" y="38" width="132" height="76" rx="5" fill="'+C.green+'" fill-opacity=".14" stroke="'+C.green+'"/>'+
   tx(90,60,'SCALE OUT',C.blue,10,'middle')+tx(90,82,'Reduce exposure',C.white,8,'middle')+tx(250,60,'SCALE IN',C.green,10,'middle')+tx(250,82,'Add to winner',C.white,8,'middle')+
   tx(170,142,'Both must follow predefined risk limits',C.muted,8,'middle'),
   'Scaling out versus scaling into a winning position'
  ),
  martingale:()=>svg(
   ['1×','2×','4×','8×','16×'].map((v,i)=>{const x=18+i*64,h=16+i*15;return '<rect x="'+x+'" y="'+(130-h)+'" width="42" height="'+h+'" rx="3" fill="'+C.red+'" fill-opacity=".2" stroke="'+C.red+'"/>'+tx(x+21,145,v,C.white,8,'middle');}).join('')+
   tx(170,22,'Risk requirement doubles after each loss',C.red,9,'middle')+tx(170,155,'A losing streak can exceed margin and account limits',C.muted,8,'middle'),
   'Martingale doubling sequence and escalating exposure'
  ),
  automation:()=>svg(
   '<rect x="24" y="38" width="126" height="72" rx="5" fill="'+C.blue+'" fill-opacity=".14" stroke="'+C.blue+'"/><rect x="190" y="38" width="126" height="72" rx="5" fill="'+C.green+'" fill-opacity=".14" stroke="'+C.green+'"/>'+
   tx(87,60,'MANUAL',C.blue,10,'middle')+tx(87,82,'Human decisions',C.white,8,'middle')+tx(253,60,'ALGORITHM',C.green,10,'middle')+tx(253,82,'Rule execution',C.white,8,'middle')+
   tx(170,138,'Automation changes execution consistency, not strategy quality',C.muted,8,'middle'),
   'Manual trading compared with algorithmic execution'
  ),
  tools:()=>svg(
   '<rect x="24" y="38" width="132" height="72" rx="5" fill="'+C.blue+'" fill-opacity=".14" stroke="'+C.blue+'"/><rect x="184" y="38" width="132" height="72" rx="5" fill="'+C.gold+'" fill-opacity=".14" stroke="'+C.gold+'"/>'+
   tx(90,60,'MQL5',C.blue,12,'middle')+tx(90,82,'MT5 execution',C.white,8,'middle')+tx(250,60,'PYTHON',C.gold,11,'middle')+tx(250,82,'Data / analysis',C.white,8,'middle')+
   tx(170,140,'Use the right tool for the task',C.muted,8,'middle'),
   'MQL5 and Python roles in a trading workflow'
  ),
  curvefit:()=>svg(
   '<path d="M24 110 Q70 90 112 100 T190 56 T264 64 T316 24" fill="none" stroke="'+C.green+'" stroke-width="2.5"/>'+
   '<path d="M24 116 L68 110 L112 106 L156 100 L200 92 L244 84 L288 76 L316 70" fill="none" stroke="'+C.gold+'" stroke-width="2" stroke-dasharray="4 3"/>'+
   tx(88,28,'In-sample fit',C.green,8)+tx(260,58,'Out-of-sample',C.gold,8)+
   tx(170,145,'A perfect historical fit can fail on unseen data',C.muted,8,'middle'),
   'Curve fitting versus out of sample validation'
  ),
  hybrid:()=>svg(
   ['SCAN','ALERT','HUMAN REVIEW','EXECUTE / SKIP'].map((v,i)=>{const x=12+i*82,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="58" width="72" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+36,82,v,c,7,'middle')+(i<3?tx(x+78,82,'→',C.white,12,'middle'):'');}).join('')+
   tx(170,30,'Hybrid: software assists, trader remains accountable',C.white,9,'middle')+tx(170,130,'Validate alerts before acting',C.muted,8,'middle'),
   'Hybrid trading automation workflow'
  ),
  vocabulary:()=>svg(
   [['Order Block','Supply / demand area'],['Liquidity sweep','Stop run / failed break'],['FVG','Price imbalance']].map((r,i)=>{const y=32+i*34;return '<rect x="18" y="'+y+'" width="142" height="24" rx="4" fill="'+C.blue+'" fill-opacity=".13" stroke="'+C.blue+'"/>'+tx(89,y+16,r[0],C.white,8,'middle')+tx(170,y+16,'≈',C.gold,12,'middle')+'<rect x="182" y="'+y+'" width="140" height="24" rx="4" fill="'+C.green+'" fill-opacity=".13" stroke="'+C.green+'"/>'+tx(252,y+16,r[1],C.white,7,'middle');}).join('')+
   tx(170,151,'Different labels can describe related market mechanics',C.muted,7,'middle'),
   'SMC terminology mapped to underlying market mechanics'
  ),
  fvg:()=>svg(
   '<path d="M24 118 L80 102 L130 42 L188 36 L242 112 L316 92" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
   '<rect x="130" y="62" width="58" height="36" fill="'+C.gold+'" fill-opacity=".18" stroke="'+C.gold+'" stroke-dasharray="3 3"/>'+
   tx(159,56,'FVG',C.gold,9,'middle')+tx(170,142,'Three-candle imbalance zone (schematic)',C.muted,8,'middle'),
   'Fair value gap between surrounding candle wicks'
  ),
  sweep:()=>svg(
   '<rect x="24" y="60" width="292" height="58" fill="'+C.blue+'" fill-opacity=".08" stroke="'+C.blue+'"/>'+
   '<path d="M24 92 L70 80 L116 94 L160 44 L198 84 L242 104 L316 74" fill="none" stroke="'+C.red+'" stroke-width="2.5"/>'+
   ln(24,60,316,60,C.gold,1.5,'4 3')+tx(170,30,'Prior swing high / liquidity',C.gold,9,'middle')+
   tx(170,145,'Sweep beyond level → close back inside → confirm',C.muted,8,'middle'),
   'Liquidity sweep above a prior high and return into range'
  ),
  perspective:()=>svg(
   '<rect x="24" y="36" width="292" height="92" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   tx(170,58,'MECHANICS FIRST',C.gold,10,'middle')+tx(170,82,'Supply • Demand • Liquidity',C.white,10,'middle')+tx(170,106,'Labels are secondary',C.green,9,'middle')+
   tx(170,147,'No concept removes uncertainty or replaces risk controls',C.muted,8,'middle'),
   'Underlying SMC mechanics over terminology'
  ),
  thesis:()=>svg(
   ['Central-bank path','Growth / inflation','Capital flows','Technical entry'].map((v,i)=>{const y=28+i*29,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="24" y="'+y+'" width="292" height="22" rx="4" fill="'+c+'" fill-opacity=".13" stroke="'+c+'"/>'+tx(36,y+15,v,C.white,8);}).join('')+
   tx(170,151,'Macro thesis sets context; technicals time execution',C.muted,8,'middle'),
   'Macro thesis inputs and technical entry timing'
  ),
  longStop:()=>svg(
   '<rect x="24" y="46" width="132" height="70" rx="5" fill="'+C.blue+'" fill-opacity=".14" stroke="'+C.blue+'"/><rect x="184" y="46" width="132" height="70" rx="5" fill="'+C.gold+'" fill-opacity=".14" stroke="'+C.gold+'"/>'+
   tx(90,66,'DAY TRADE',C.blue,9,'middle')+tx(90,88,'Narrower stop',C.white,8,'middle')+tx(250,66,'MACRO SWING',C.gold,9,'middle')+tx(250,88,'Wider stop',C.white,8,'middle')+
   tx(170,142,'Wider stop distance generally requires smaller size',C.muted,8,'middle'),
   'Wider macro stop distance and position size relationship'
  ),
  rolling:()=>svg(
   '<path d="M24 112 L74 96 L124 102 L174 64 L224 76 L274 38 L316 46" fill="none" stroke="'+C.green+'" stroke-width="2.5"/>'+
   [74,174,274].map((x,i)=>ln(x,50,x,128,C.gold,1,'3 3')).join('')+
   tx(74,40,'Trim',C.gold,8,'middle')+tx(174,54,'Review',C.gold,8,'middle')+tx(274,28,'Trail',C.gold,8,'middle')+
   tx(170,147,'Reassess thesis and risk at planned landmarks',C.muted,8,'middle'),
   'Macro portfolio rolling and scaling at milestones'
  ),
  patience:()=>svg(
   '<rect x="24" y="36" width="292" height="92" rx="6" fill="'+C.grid+'" fill-opacity=".10" stroke="'+C.grid+'"/>'+
   tx(170,58,'WAIT • WAIT • WAIT',C.gold,11,'middle')+tx(170,84,'ONE VALID SETUP',C.green,11,'middle')+tx(170,108,'MANAGE TO PLAN',C.white,9,'middle')+
   tx(170,147,'Longer horizon requires longer patience',C.muted,8,'middle'),
   'Macro trading patience and selective execution'
  ),
  chasm:()=>svg(
   '<rect x="22" y="40" width="126" height="76" rx="5" fill="'+C.blue+'" fill-opacity=".14" stroke="'+C.blue+'"/><rect x="192" y="40" width="126" height="76" rx="5" fill="'+C.red+'" fill-opacity=".14" stroke="'+C.red+'"/>'+
   tx(85,64,'DEMO',C.blue,11,'middle')+tx(85,86,'Simulated emotion',C.white,8,'middle')+tx(255,64,'LIVE',C.red,11,'middle')+tx(255,86,'Real financial pressure',C.white,8,'middle')+
   tx(170,142,'Execution can change when money becomes real',C.muted,8,'middle'),
   'Psychological transition from demo to live trading'
  ),
  microLive:()=>svg(
   ['Small affordable deposit','Minimum practical size','Same written rules','Journal every trade'].map((v,i)=>{const y=28+i*29;return '<rect x="24" y="'+y+'" width="292" height="22" rx="4" fill="'+[C.blue,C.gold,C.green,C.red][i]+'" fill-opacity=".13" stroke="'+[C.blue,C.gold,C.green,C.red][i]+'"/>'+tx(36,y+15,v,C.white,8);}).join('')+
   tx(170,151,'Test real execution without risking essential funds',C.muted,8,'middle'),
   'Micro live transition protocol checklist'
  ),
  tools:()=>svg(
   ['SCAN SETUP','WAIT FOR CLOSE','CHECK RISK','FOLLOW PLAN'].map((v,i)=>{const x=12+i*82,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="58" width="72" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+36,82,v,c,7,'middle')+(i<3?tx(x+78,82,'→',C.white,12,'middle'):'');}).join('')+
   tx(170,30,'Tools support discipline; they do not guarantee outcomes',C.white,8,'middle')+tx(170,130,'Human oversight remains essential',C.muted,8,'middle'),
   'Automation tools supporting a live trading checklist'
  ),
  ruleThree:()=>svg(
   ['MONTH 1','MONTH 2','MONTH 3'].map((v,i)=>{const x=28+i*102,c=[C.blue,C.gold,C.green][i];return '<rect x="'+x+'" y="50" width="84" height="56" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+42,72,v,c,8,'middle')+tx(x+42,90,'Review',C.white,8,'middle');}).join('')+
   tx(170,28,'Scale only after the stated evidence threshold',C.white,9,'middle')+tx(170,132,'If compliance or drawdown fails, pause the increase',C.red,8,'middle'),
   'Three consecutive monthly reviews before scaling capital'
  )
 };
 const plans={
 56:[
  ['THE KELLY CRITERION','kelly','Kelly sizing depends on a reliable win probability and reward-to-risk estimate. Estimation error can make the theoretical fraction dangerously large.'],
  ['ASYMMETRIC COMPOUNDING','compounding','Fixed-fractional sizing changes the cash amount as equity changes. Growth and drawdown both compound; neither is guaranteed to be smooth.'],
  ['SCALING IN VS. SCALING OUT','scale','Scaling out reduces exposure; scaling in adds exposure. Both require predefined conditions and an aggregate risk limit.'],
  ['THE DANGER OF MARTINGALE','martingale','Doubling risk after losses creates rapidly escalating exposure. A finite account and margin limit make long losing streaks dangerous.']
 ],
 57:[
  ['WHY AUTOMATE?','automation','Automation can improve consistency of rule execution, but it cannot turn a weak strategy into a reliable one.'],
  ['THE TOOLS: MQL5 AND PYTHON','tools','MQL5 is designed for MetaTrader 5 execution and EAs; Python is often used for data handling, research and analysis.'],
  ['THE BACKTESTING TRAP IN ALGOS','curvefit','A curve-fitted strategy can match historical data and fail on unseen data. Reserve out-of-sample periods and forward-test.'],
  ['THE HYBRID APPROACH','hybrid','A hybrid workflow lets software scan or alert while the trader reviews context, risk and whether the setup should be taken.']
 ],
 58:[
  ['SMC, ICT, AND ALTERNATIVE CONCEPTS','vocabulary','Different labels often describe related ideas such as supply and demand, liquidity and imbalance. Focus on the underlying mechanics.'],
  ['FAIR VALUE GAPS (FVG) AND IMBALANCES','fvg','A fair value gap is a three-candle price area where the first and third candle wicks do not overlap. It is a chart pattern, not proof of institutional orders.'],
  ['THE LIQUIDITY SWEEP','sweep','A sweep moves beyond an obvious prior high or low and then returns. Wait for the close and structure confirmation; a wick alone is not enough.'],
  ['KEEPING IT IN PERSPECTIVE','perspective','No terminology is magic. Use concepts only when their mechanics, context and risk rules are understood.']
 ],
 59:[
  ['THE MACRO THESIS','thesis','Macro analysis builds a broader view from central-bank policy, growth, inflation and capital flows. Technical analysis helps plan the entry.'],
  ['POSITION SIZING FOR THE LONG HAUL','longStop','A wider stop requires smaller position size if the planned cash risk is to remain unchanged.'],
  ['ROLLING AND SCALING MACRO PORTFOLIOS','rolling','Review the thesis at planned milestones and manage partials or stops according to written rules.'],
  ['THE PATIENCE OF A SNIPER','patience','Macro trades may take weeks or months. Waiting for the thesis and technical structure to align is part of the process.']
 ],
 60:[
  ['THE PSYCHOLOGICAL CHASM','chasm','Demo results do not fully reproduce the pressure of risking real money. Expect emotions and execution to change.'],
  ['THE MICRO-LIVE PROTOCOL','microLive','Use only money you can afford to lose, keep size minimal and follow the same journal and risk rules used in testing.'],
  ['LEANING ON YOUR AUTOMATION','tools','Use dashboards and alerts as support for patience and consistency, while retaining human oversight and the ability to stand aside.'],
  ['SCALING UP: THE RULE OF 3','ruleThree','The curriculum’s rule requires three consecutive profitable months and high plan compliance before considering an increase. A drawdown means reassess, not rush.']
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
 const style=document.createElement('style');style.id='fta-exact-lesson-visual-css-56-60';
 style.textContent='.fta-exact-lesson-visual{margin:14px 0 20px;padding:13px;border:1px solid var(--line,#33415a);border-radius:13px;background:#172638;color:#f2f5f9}.fta-exact-lesson-visual h4{font-size:14px;line-height:1.4;margin:0 0 9px;color:#f4c76b}.fta-exact-lesson-art{background:#101c2b;border-radius:9px;padding:5px}.fta-exact-lesson-art svg{display:block;width:100%;height:auto}.fta-exact-lesson-visual p{font-size:12px;line-height:1.55;color:#dbe4f0;margin:8px 0 0}';
 document.head.appendChild(style);
 if(typeof window.openLesson==='function'&&!window.openLesson.__ftaExact56to60){
  const previous=window.openLesson;const wrapped=function(id){const result=previous.apply(this,arguments);mount(id);return result;};wrapped.__ftaExact56to60=true;window.openLesson=wrapped;
 }
 window.FTALessonVisuals56to60={version:'1.0.0',lessons:plans,mount:mount,renderers:Object.keys(drawings)};
})();