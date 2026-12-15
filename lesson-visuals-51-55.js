/* Exact section visuals for FTA Lessons 51–55. */
(function(){
 'use strict';
 if(window.FTALessonVisuals51to55)return;
 const C={gold:'#f4c76b',blue:'#7ba7ff',green:'#43c59e',red:'#e28b78',white:'#f2f5f9',muted:'#aab9c5',grid:'#52677c'};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tx=(x,y,s,c=C.white,z=10,a='start')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" text-anchor="'+a+'" font-family="Arial,sans-serif">'+esc(s)+'</text>';
 const ln=(x1,y1,x2,y2,c=C.grid,w=1,d='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
 const svg=(body,label)=>'<svg viewBox="0 0 340 176" role="img" aria-label="'+esc(label)+'"><rect width="340" height="176" rx="8" fill="#101c2b"/>'+body+tx(170,166,'Educational schematic • illustrative only',C.muted,8,'middle')+'</svg>';
 const drawings={
  volumeCompare:()=>svg(
   '<rect x="28" y="34" width="126" height="90" rx="5" fill="'+C.blue+'" fill-opacity=".08" stroke="'+C.blue+'"/><rect x="186" y="34" width="126" height="90" rx="5" fill="'+C.gold+'" fill-opacity=".08" stroke="'+C.gold+'"/>'+
   [0,1,2,3,4].map(i=>'<rect x="'+(42+i*20)+'" y="'+(94-(i%3)*12)+'" width="10" height="'+(20+(i%3)*12)+'" fill="'+C.blue+'"/>').join('')+
   [0,1,2,3,4].map(i=>'<rect x="198" y="'+(42+i*15)+'" width="'+(18+(i%3)*20)+'" height="9" fill="'+C.gold+'"/>').join('')+
   tx(91,22,'VOLUME / TIME',C.blue,8,'middle')+tx(249,22,'VOLUME / PRICE',C.gold,8,'middle')+
   tx(170,145,'Bars by candle vs profile by price level',C.muted,8,'middle'),
   'Volume at time compared with volume at price'
  ),
  pocValue:()=>svg(
   '<rect x="24" y="34" width="292" height="92" rx="5" fill="'+C.blue+'" fill-opacity=".06" stroke="'+C.blue+'"/>'+
   [0,1,2,3,4,5,6].map(i=>{const y=42+i*11,w=[70,110,180,245,150,95,55][i];return '<rect x="170" y="'+y+'" width="'+w+'" height="8" fill="'+(i===3?C.gold:C.blue)+'" fill-opacity=".65"/>';}).join('')+
   ln(170,81,320,81,C.gold,1.5,'3 3')+tx(28,81,'POC',C.gold,8)+
   ln(170,39,320,39,C.green,1,'4 3')+ln(170,116,320,116,C.green,1,'4 3')+
   tx(170,146,'Value area is the selected high-volume range',C.muted,8,'middle'),
   'Volume profile with point of control and value area'
  ),
  nodes:()=>svg(
   '<rect x="28" y="40" width="284" height="86" rx="5" fill="'+C.grid+'" fill-opacity=".08" stroke="'+C.grid+'"/>'+
   '<rect x="42" y="58" width="62" height="52" fill="'+C.blue+'" fill-opacity=".55"/><rect x="112" y="82" width="34" height="28" fill="'+C.blue+'" fill-opacity=".3"/><rect x="154" y="48" width="90" height="62" fill="'+C.gold+'" fill-opacity=".65"/><rect x="252" y="76" width="44" height="34" fill="'+C.blue+'" fill-opacity=".3"/>'+
   tx(74,32,'HVN',C.blue,9,'middle')+tx(129,74,'LVN',C.muted,8,'middle')+tx(199,32,'HVN',C.gold,9,'middle')+tx(275,68,'LVN',C.muted,8,'middle')+
   tx(170,146,'High / low volume nodes are context, not guarantees',C.muted,8,'middle'),
   'High volume nodes and low volume nodes in a profile'
  ),
  setup:()=>svg(
   ['BIAS','PROFILE ZONE','PRICE TRIGGER','RISK PLAN'].map((v,i)=>{const x=12+i*82,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="58" width="72" height="42" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+36,82,v,c,7,'middle')+(i<3?tx(x+78,82,'→',C.white,12,'middle'):'');}).join('')+
   tx(170,30,'Volume Profile as location context',C.white,10,'middle')+tx(170,130,'Use the same four-part setup gate',C.muted,8,'middle'),
   'Volume profile integrated into a four part trade setup'
  ),
  operator:()=>svg(
   '<circle cx="170" cy="78" r="36" fill="'+C.gold+'" fill-opacity=".13" stroke="'+C.gold+'"/>'+tx(170,74,'MODEL',C.gold,10,'middle')+tx(170,90,'only',C.gold,8,'middle')+
   ['Supply','Demand','Liquidity','Crowd'].map((v,i)=>{const a=i*1.57-1.57,x=170+110*Math.cos(a),y=78+50*Math.sin(a);return ln(170,78,x,y,C.blue,1)+tx(x,y,v,C.white,8,'middle');}).join('')+
   tx(170,145,'Composite Operator is a teaching metaphor, not one real actor',C.muted,7,'middle'),
   'Wyckoff composite operator as a market behavior metaphor'
  ),
  phases:()=>svg(
   [['ACCUMULATION',C.blue],['MARKUP',C.green],['DISTRIBUTION',C.gold],['MARKDOWN',C.red]].map((r,i)=>{const a=i*Math.PI/2-Math.PI/2,x=170+92*Math.cos(a),y=84+47*Math.sin(a);return '<rect x="'+(x-48)+'" y="'+(y-13)+'" width="96" height="26" rx="4" fill="'+r[1]+'" fill-opacity=".16" stroke="'+r[1]+'"/>'+tx(x,y+4,r[0],r[1],7,'middle');}).join('')+
   '<path d="M170 20 A64 64 0 0 1 234 84" fill="none" stroke="'+C.white+'" stroke-width="1.2" stroke-dasharray="3 3"/>'+
   tx(170,145,'A conceptual cycle; real markets can overlap or vary',C.muted,8,'middle'),
   'Wyckoff accumulation markup distribution markdown cycle'
  ),
  spring:()=>svg(
   '<rect x="24" y="62" width="292" height="58" fill="'+C.blue+'" fill-opacity=".08" stroke="'+C.blue+'"/>'+
   '<path d="M26 92 L66 80 L106 100 L146 132 L186 84 L226 68 L266 54 L316 38" fill="none" stroke="'+C.green+'" stroke-width="2.5"/>'+
   ln(24,62,316,62,C.gold,1,'4 3')+ln(24,120,316,120,C.gold,1,'4 3')+
   tx(146,148,'Spring: sweep below range, then reclaim',C.green,8,'middle')+tx(272,30,'Upthrust: mirror above range',C.red,7,'middle'),
   'Wyckoff spring below support and upthrust above resistance'
  ),
  volumeConfirm:()=>svg(
   '<path d="M24 88 L74 82 L124 90 L174 42 L224 70 L274 92 L316 96" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
   [18,22,16,65,30,20,14].map((h,i)=>'<rect x="'+(30+i*42)+'" y="'+(138-h)+'" width="18" height="'+h+'" fill="'+(i===3?C.gold:C.green)+'"/>').join('')+
   tx(170,22,'Price break + participation',C.white,9,'middle')+tx(170,151,'Volume supports context; it does not prove intent',C.muted,8,'middle'),
   'Price breakout with an illustrative volume histogram'
  ),
  imbalance:()=>svg(
   '<path d="M24 124 L64 112 L104 116 L144 44 L184 52 L224 38 L264 40 L316 28" fill="none" stroke="'+C.green+'" stroke-width="2.5"/>'+
   '<rect x="90" y="98" width="54" height="24" fill="'+C.gold+'" fill-opacity=".18" stroke="'+C.gold+'"/>'+
   tx(116,92,'Base',C.gold,8,'middle')+tx(210,22,'Displacement',C.green,8,'middle')+
   tx(170,148,'Fast repricing can leave an area of imbalance',C.muted,8,'middle'),
   'Supply demand imbalance created by a strong displacement move'
  ),
  anatomy:()=>svg(
   '<rect x="24" y="82" width="110" height="30" rx="4" fill="'+C.gold+'" fill-opacity=".18" stroke="'+C.gold+'"/>'+
   '<path d="M134 96 L178 96 L226 38 L316 38" fill="none" stroke="'+C.green+'" stroke-width="3"/>'+
   tx(80,72,'BASE',C.gold,9,'middle')+tx(246,28,'ERC / IMPULSE',C.green,9,'middle')+
   tx(170,139,'Zone is anchored around the base before displacement',C.muted,8,'middle'),
   'Supply demand zone base and explosive range candle'
  ),
  fresh:()=>svg(
   '<rect x="24" y="38" width="126" height="70" rx="5" fill="'+C.green+'" fill-opacity=".13" stroke="'+C.green+'"/><rect x="190" y="38" width="126" height="70" rx="5" fill="'+C.red+'" fill-opacity=".13" stroke="'+C.red+'"/>'+
   tx(87,60,'FRESH',C.green,10,'middle')+tx(87,82,'Untested',C.white,9,'middle')+tx(253,60,'TESTED',C.red,10,'middle')+tx(253,82,'Prior reaction',C.white,9,'middle')+
   tx(170,139,'Each revisit may change the available orders',C.muted,8,'middle'),
   'Fresh supply demand zone compared with previously tested zone'
  ),
  confluence:()=>svg(
   '<rect x="22" y="34" width="296" height="28" rx="4" fill="'+C.blue+'" fill-opacity=".14" stroke="'+C.blue+'"/><rect x="22" y="72" width="296" height="28" rx="4" fill="'+C.gold+'" fill-opacity=".14" stroke="'+C.gold+'"/><rect x="22" y="110" width="296" height="28" rx="4" fill="'+C.green+'" fill-opacity=".14" stroke="'+C.green+'"/>'+
   tx(170,52,'DAILY STRUCTURE',C.blue,9,'middle')+tx(170,90,'SUPPLY / DEMAND ZONE',C.gold,9,'middle')+tx(170,128,'LOWER-TF TRIGGER',C.green,9,'middle'),
   'Supply demand zone aligned with higher timeframe structure and trigger'
  ),
  macro:()=>svg(
   ['BONDS','CURRENCIES','COMMODITIES','EQUITIES'].map((v,i)=>{const x=20+(i%2)*158,y=36+Math.floor(i/2)*54,c=[C.blue,C.gold,C.green,C.red][i];return '<rect x="'+x+'" y="'+y+'" width="142" height="34" rx="5" fill="'+c+'" fill-opacity=".14" stroke="'+c+'"/>'+tx(x+71,y+21,v,c,9,'middle');}).join('')+
   tx(170,146,'Capital can rotate across connected asset classes',C.muted,8,'middle'),
   'Intermarket macro web of bonds currencies commodities equities'
  ),
  bonds:()=>svg(
   '<path d="M24 42 L80 54 L136 66 L192 82 L248 100 L316 118" fill="none" stroke="'+C.gold+'" stroke-width="2.5"/>'+
   '<path d="M24 122 L80 108 L136 94 L192 78 L248 62 L316 46" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
   tx(30,24,'Yield rises',C.gold,9)+tx(310,34,'Currency may strengthen',C.blue,8,'end')+
   tx(170,146,'Relationship depends on expectations and macro regime',C.muted,8,'middle'),
   'Illustrative bond yield and currency relationship'
  ),
  riskOnOff:()=>svg(
   '<rect x="20" y="34" width="144" height="90" rx="5" fill="'+C.green+'" fill-opacity=".12" stroke="'+C.green+'"/><rect x="176" y="34" width="144" height="90" rx="5" fill="'+C.red+'" fill-opacity=".12" stroke="'+C.red+'"/>'+
   tx(92,54,'RISK-ON',C.green,10,'middle')+tx(92,78,'Equities / cyclicals',C.white,8,'middle')+tx(92,96,'Higher-yield assets',C.white,8,'middle')+
   tx(248,54,'RISK-OFF',C.red,10,'middle')+tx(248,78,'Safe havens',C.white,8,'middle')+tx(248,96,'Defensive flows',C.white,8,'middle')+
   tx(170,145,'A broad sentiment framework, not a fixed rule',C.muted,8,'middle'),
   'Risk on versus risk off asset flow tendencies'
  ),
  commodities:()=>svg(
   [['OIL','CAD'],['METALS','AUD'],['CHINA GROWTH','AUD / NZD']].map((r,i)=>{const y=34+i*34;return '<rect x="18" y="'+y+'" width="138" height="24" rx="4" fill="'+C.blue+'" fill-opacity=".13" stroke="'+C.blue+'"/>'+tx(87,y+16,r[0],C.white,8,'middle')+tx(170,y+16,'→',C.gold,12,'middle')+'<rect x="184" y="'+y+'" width="138" height="24" rx="4" fill="'+C.green+'" fill-opacity=".13" stroke="'+C.green+'"/>'+tx(253,y+16,r[1],C.white,8,'middle');}).join('')+
   tx(170,151,'Commodity links are tendencies, not guarantees',C.muted,8,'middle'),
   'Commodity currency relationship map'
  ),
  heat:()=>svg(
   ['Trade A • 1%','Trade B • 0.5%','Trade C • 1%','Trade D • 0.5%'].map((v,i)=>{const y=28+i*25;return '<rect x="24" y="'+y+'" width="250" height="18" rx="3" fill="'+[C.blue,C.gold,C.green,C.red][i]+'" fill-opacity=".18" stroke="'+[C.blue,C.gold,C.green,C.red][i]+'"/>'+tx(36,y+13,v,C.white,8);}).join('')+
   tx(294,78,'3%',C.gold,12,'middle')+tx(294,94,'TOTAL',C.muted,7,'middle')+
   tx(170,151,'Portfolio heat = combined open risk',C.muted,8,'middle'),
   'Portfolio heat as the sum of open trade risk'
  ),
  matrix:()=>svg(
   '<rect x="62" y="28" width="216" height="112" rx="4" fill="'+C.grid+'" fill-opacity=".08" stroke="'+C.grid+'"/>'+
   ['EUR','GBP','CHF','AUD'].map((v,i)=>tx(96+i*50,20,v,C.white,7,'middle')).join('')+
   ['EUR','GBP','CHF','AUD'].map((v,i)=>tx(48,47+i*24,v,C.white,7,'middle'))+
   Array.from({length:16},(_,i)=>{const r=Math.floor(i/4),c=i%4;const same=r===c,high=(r+c)%3===0;return '<rect x="'+(76+c*50)+'" y="'+(30+r*24)+'" width="40" height="18" fill="'+(same?C.gold:high?C.red:C.blue)+'" fill-opacity="'+(same?'.4':'.2')+'"/>';}).join('')+
   tx(170,153,'Illustrative correlation matrix • not live measurements',C.muted,7,'middle'),
   'Currency correlation matrix concept'
  ),
  hedgeReduce:()=>svg(
   '<rect x="22" y="36" width="138" height="78" rx="5" fill="'+C.red+'" fill-opacity=".13" stroke="'+C.red+'"/><rect x="180" y="36" width="138" height="78" rx="5" fill="'+C.green+'" fill-opacity=".13" stroke="'+C.green+'"/>'+
   tx(91,58,'HEDGE',C.red,10,'middle')+tx(91,80,'Opposite exposure',C.white,8,'middle')+tx(91,96,'Extra costs',C.white,8,'middle')+
   tx(249,58,'REDUCE',C.green,10,'middle')+tx(249,80,'Close / trim risk',C.white,8,'middle')+tx(249,96,'Simplify exposure',C.white,8,'middle')+
   tx(170,143,'Understand net exposure before adding a position',C.muted,8,'middle'),
   'Hedging versus reducing an existing position'
  ),
  var:()=>svg(
   '<rect x="24" y="36" width="292" height="88" rx="5" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   '<path d="M34 106 Q70 104 92 92 T140 64 T188 72 T236 96 T306 108" fill="none" stroke="'+C.gold+'" stroke-width="2.5"/>'+
   ln(24,82,316,82,C.red,1.5,'4 3')+tx(30,72,'Loss threshold',C.red,8)+tx(170,24,'Confidence interval over a defined horizon',C.white,9,'middle')+
   tx(170,145,'VaR is an estimate, not a maximum possible loss',C.muted,8,'middle'),
   'Value at Risk confidence threshold illustration'
  )
 };
 const plans={
 51:[
  ['VOLUME AT PRICE VS. VOLUME AT TIME','volumeCompare','Volume bars show activity per candle. Volume Profile rearranges volume by price level across a chosen period.'],
  ['POINT OF CONTROL AND VALUE AREA','pocValue',"The POC is the profile price with the greatest recorded volume. The value area is a selected range around the profile's highest activity."],
  ['HOW INSTITUTIONS USE THE PROFILE','nodes','High-volume nodes and low-volume nodes can help describe acceptance and rejection areas. They do not reveal every participant’s intent.'],
  ['PROFILE AND YOUR SETUP FORMULA','setup','Use profile levels as possible location context, then require higher-timeframe bias, a price trigger and a defined risk plan.']
 ],
 52:[
  ['THE COMPOSITE OPERATOR','operator','Wyckoff’s Composite Operator is a teaching metaphor for aggregated market behavior, not a claim that one institution controls the market.'],
  ['THE FOUR MARKET PHASES','phases','The model describes accumulation, markup, distribution and markdown. Real markets can overlap, skip or distort these phases.'],
  ['SPRINGS AND UPTHRUSTS','spring','A spring briefly breaks below range support and reclaims it; an upthrust is the mirror above resistance. Wait for confirmation.'],
  ['VOLUME CONFIRMS THE FOOTPRINT','volumeConfirm','Volume can add context to a breakout or failed break. It does not prove who traded or why.']
 ],
 53:[
  ['SUPPLY, DEMAND, AND IMBALANCE','imbalance','Strong displacement after a pause can leave a price area where buying and selling were temporarily unbalanced.'],
  ['ANATOMY OF A ZONE','anatomy','A base or pause precedes the displacement. Mark the relevant base area and define invalidation beyond the zone.'],
  ['FRESH VS. TESTED ZONES','fresh','A first revisit may differ from later tests because available orders can change. A fresh zone is not guaranteed to hold.'],
  ['CONFLUENCE WITH MARKET STRUCTURE','confluence','A zone gains context when it aligns with higher-timeframe structure and a lower-timeframe trigger.']
 ],
 54:[
  ['THE MACRO WEB','macro','Bonds, currencies, commodities and equities interact as capital responds to growth, yield and risk expectations.'],
  ['BONDS LEAD EVERYTHING','bonds','Bond yields influence financing conditions and currency expectations, but the relationship depends on what markets already priced in.'],
  ['RISK-ON VS. RISK-OFF','riskOnOff','Risk-on and risk-off describe broad shifts in appetite for risk. Asset responses vary by market regime and event.'],
  ['THE COMMODITY CURRENCIES','commodities','CAD, AUD and NZD can be influenced by commodity exposure and trading partners, but the link is not a guaranteed price signal.']
 ],
 55:[
  ['PORTFOLIO HEAT','heat','Portfolio heat is the combined planned loss across all open positions if their stops are reached.'],
  ['THE CORRELATION MATRIX','matrix','Correlated positions can create one concentrated underlying exposure even when several different pairs are traded.'],
  ['HEDGING VS. REDUCING','hedgeReduce','An offsetting position can add spread, swap and complexity. Consider the net exposure and whether reducing the original risk is clearer.'],
  ['VALUE AT RISK (VAR)','var','VaR estimates a loss threshold over a chosen horizon and confidence level. It does not describe the worst possible loss.']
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
   const p=document.createElement('p');p.textContent=caption+' Educational schematic only; not live market data or a trading signal.';
   card.append(title,art,p);let next=h.nextElementSibling;while(next&&next.tagName!=='H3')next=next.nextElementSibling;host.insertBefore(card,next||null);count++;
  });
  return count;
 }
 const style=document.createElement('style');style.id='fta-exact-lesson-visual-css-51-55';
 style.textContent='.fta-exact-lesson-visual{margin:14px 0 20px;padding:13px;border:1px solid var(--line,#33415a);border-radius:13px;background:#172638;color:#f2f5f9}.fta-exact-lesson-visual h4{font-size:14px;line-height:1.4;margin:0 0 9px;color:#f4c76b}.fta-exact-lesson-art{background:#101c2b;border-radius:9px;padding:5px}.fta-exact-lesson-art svg{display:block;width:100%;height:auto}.fta-exact-lesson-visual p{font-size:12px;line-height:1.55;color:#dbe4f0;margin:8px 0 0}';
 document.head.appendChild(style);
 if(typeof window.openLesson==='function'&&!window.openLesson.__ftaExact51to55){
  const previous=window.openLesson;const wrapped=function(id){const result=previous.apply(this,arguments);mount(id);return result;};wrapped.__ftaExact51to55=true;window.openLesson=wrapped;
 }
 window.FTALessonVisuals51to55={version:'1.0.0',lessons:plans,mount:mount,renderers:Object.keys(drawings)};
})();