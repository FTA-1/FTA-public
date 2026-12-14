/* FTA Academy-wide lesson visuals v1 — additive, offline-first, preserves lesson content/progress */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rules=[
 ['candles',/candl|doji|hammer|shooting star|engulf|marubozu|wick|morning star|evening star|spinning top/],
 ['smc',/liquidity|sweep|order block|fair value gap|\bfvg\b|\bbos\b|\bchoch\b|displacement|supply|demand|institutional price|smart money/],
 ['structure',/market structure|higher high|lower low|trendline|trend channel|support|resistance|breakout|reversal|continuation|price action/],
 ['risk',/risk|leverage|margin|position siz|lot siz|drawdown|stop loss|money management|capital/],
 ['pip',/pip value|\bpip\b|spread|bid|ask|quote|currency pair|forex trading|exchange rate/],
 ['indicator',/moving average|\bema\b|\bsma\b|rsi|macd|oscillator|fibonacci|supertrend|indicator/],
 ['macro',/central bank|interest rate|carry trade|inflation|nfp|economic|fundamental|macro|yield|news|intermarket|correlation|cot report|sentiment/],
 ['profile',/volume profile|market profile|point of control|\bpoc\b|high volume|low volume|order book|microstructure|order flow|absorption/],
 ['wyckoff',/wyckoff|accumulation|distribution|markup|markdown|spring|upthrust/],
 ['psychology',/psycholog|emotion|discipline|patience|bias|revenge|fomo|cognitive|self-regulation|identity|temperament/],
 ['journal',/journal|weekly review|audit|record keeping|quantitative|performance review|trade statistics|compliance/],
 ['workflow',/routine|session|schedule|checklist|trading plan|execution|trade management|partial|break-even|runner|broker|prop firm|demo to live|environment|mentorship|education|research|tax|legal/],
 ['code',/algorithm|mql4|mql5|python|automated|algorithmic|backtest|forward test/]
];
const examples={
 candles:{name:'Candlestick anatomy and pattern example',caption:'Read the candle body from open to close; the wicks mark the high and low. Pattern meaning depends on location and confirmation.',labels:['HIGH','OPEN','CLOSE','LOW']},
 smc:{name:'Institutional price-action example',caption:'The marked zone or event is a study area. Confirm the surrounding structure and candle close; no single SMC label guarantees a reaction.',labels:['Liquidity','Displacement','Study zone','Return']},
 structure:{name:'Price structure example',caption:'Follow meaningful swing points. A structural break needs context and a decisive close; a single wick is not enough.',labels:['Swing high','Higher low','Break','Trend']},
 risk:{name:'Risk and trade-planning example',caption:'Set the cash risk first, define invalidation, then calculate position size from the stop distance. If the size is not valid, skip the trade.',labels:['Account','Risk limit','Stop distance','Position size']},
 pip:{name:'Forex quote and price-movement example',caption:'Compare the quoted prices carefully. Pip size, spread and pip value depend on the instrument and its contract specifications.',labels:['Bid','Ask','Price move','Pip']},
 indicator:{name:'Indicator and price-context example',caption:'Indicators summarize past price. Use them as context or confirmation, not as guaranteed predictions or standalone instructions.',labels:['Price','Indicator','Context','Confirm']},
 macro:{name:'Macro market relationship example',caption:'Economic data and policy expectations can influence currencies through changing yields, risk appetite and capital flows. Relationships are not guaranteed.',labels:['Data','Expectations','Capital flow','Currency']},
 profile:{name:'Order-flow and volume example',caption:'The diagram illustrates where activity or resting liquidity may cluster. Interpret the evidence with the instrument and data source in mind.',labels:['Liquidity','Activity','Price','Reaction']},
 wyckoff:{name:'Wyckoff market-cycle example',caption:'Accumulation, markup, distribution and markdown are interpretive phases. Real markets can be irregular and do not have to follow a perfect cycle.',labels:['Accumulation','Markup','Distribution','Markdown']},
 psychology:{name:'Decision-discipline example',caption:'Pause, check your written rules and only act when the setup still qualifies. Emotion is information about your state, not a trade signal.',labels:['Pause','Notice','Check plan','Decide']},
 journal:{name:'Trading-journal review example',caption:'Record the setup and execution, then review a meaningful sample. Separate process compliance from the financial outcome of one trade.',labels:['Record','Measure','Review','Improve']},
 workflow:{name:'Trading process example',caption:'Use a repeatable sequence: prepare, wait for the conditions, execute the written plan and review. A checklist does not guarantee a winning trade.',labels:['Prepare','Wait','Execute','Review']},
 code:{name:'Algorithm workflow example',caption:'A trading system receives data, checks explicit rules, applies risk controls and records the result. Backtests do not guarantee live performance.',labels:['Market data','Rules','Risk checks','Log']}
};
function svg(type,id){
 const e=examples[type]||examples.workflow, n=Number(id)||0;
 const colors=['#43c59e','#7ba7ff','#f4c76b','#e28b78'];
 let s='<svg viewBox="0 0 340 170" role="img" aria-label="'+esc(e.name)+'"><path d="M12 142H328" stroke="#8293a8" opacity=".5"/>';
 if(type==='candles'||type==='smc'||type==='structure'||type==='indicator'||type==='profile'||type==='wyckoff'){
  const vals=Array.from({length:10},(_,i)=>54+Math.sin((i+n)*1.17)*17+Math.sin((i+n)*.43)*20+(i*1.2));
  const min=Math.min(...vals)-20,max=Math.max(...vals)+20,y=v=>18+(max-v)/(max-min)*108;
  s+='<path d="M12 48H328M12 92H328M12 132H328" stroke="#65778d" stroke-dasharray="3 5" opacity=".45"/>';
  vals.forEach((v,i)=>{const p=i?vals[i-1]:v-5,x=22+i*32,up=v>=p,top=y(Math.max(v,p)),bot=y(Math.min(v,p));s+='<line x1="'+x+'" y1="'+Math.max(12,top-10)+'" x2="'+x+'" y2="'+Math.min(140,bot+10)+'" stroke="'+(up?colors[0]:colors[3])+'" stroke-width="2"/><rect x="'+(x-7)+'" y="'+top+'" width="14" height="'+Math.max(4,bot-top)+'" rx="2" fill="'+(up?colors[0]:colors[3])+'"/>'});
  if(type==='smc'){s+='<rect x="150" y="66" width="72" height="24" fill="'+colors[2]+'" opacity=".22" stroke="'+colors[2]+'"/><path d="M12 50H328" stroke="'+colors[2]+'" stroke-dasharray="5 4"/><text x="224" y="62" fill="'+colors[2]+'" font-size="10">Key level / zone</text>'}
  if(type==='structure'){s+='<path d="M16 115L74 82L112 98L170 58L211 78L270 34L320 48" fill="none" stroke="'+colors[1]+'" stroke-width="2"/><text x="270" y="24" fill="'+colors[1]+'" font-size="10">Swing high</text>'}
  if(type==='indicator'){s+='<path d="M18 115Q80 102 120 90T220 65T322 43" fill="none" stroke="'+colors[2]+'" stroke-width="2.5"/><text x="18" y="18" fill="'+colors[2]+'" font-size="10">Illustrative indicator line</text>'}
  if(type==='profile'){[24,40,68,94,72,48,28].forEach((w,i)=>{s+='<rect x="'+(170-w/2)+'" y="'+(28+i*15)+'" width="'+w+'" height="10" rx="2" fill="'+colors[1]+'" opacity=".8"/>'})}
  if(type==='wyckoff'){s+='<path d="M18 90H322" stroke="'+colors[2]+'" stroke-dasharray="4 4"/><text x="18" y="22" fill="'+colors[2]+'" font-size="10">Range → expansion → range</text>'}
 } else if(type==='risk'||type==='pip'||type==='macro'||type==='code'||type==='workflow'||type==='psychology'||type==='journal'){
  const labs=type==='risk'?['Account','Risk','Stop','Size']:type==='pip'?['Bid','Ask','Move','Pips']:type==='macro'?['Data','Expectations','Flows','FX']:type==='code'?['Data','Rules','Risk','Log']:type==='journal'?['Record','Measure','Review','Improve']:type==='psychology'?['Pause','Notice','Check','Decide']:['Prepare','Wait','Execute','Review'];
  labs.forEach((t,i)=>{const x=8+i*84;s+='<rect x="'+x+'" y="48" width="72" height="54" rx="8" fill="'+colors[i]+'" fill-opacity=".16" stroke="'+colors[i]+'"/><text x="'+(x+36)+'" y="77" text-anchor="middle" fill="#f2f5f9" font-size="10" font-weight="700">'+t+'</text><text x="'+(x+36)+'" y="91" text-anchor="middle" fill="'+colors[i]+'" font-size="8">'+(i+1)+'</text>';if(i<3)s+='<path d="M'+(x+73)+' 75h10m-4 -4l4 4l-4 4" stroke="#f4c76b" fill="none"/>'})
 } else {
  s+='<path d="M28 120V38H312" stroke="#9fb0c3" fill="none"/><path d="M42 104L104 80L150 92L205 55L288 32" stroke="'+colors[0]+'" stroke-width="3" fill="none"/>';
 }
 s+='<text x="170" y="160" text-anchor="middle" fill="#aab9c5" font-size="9">Original educational illustration • not live market data</text></svg>';
 return s;
}
function lessonInfo(id){
 let title='Lesson '+id,category='Academy';
 try{if(typeof T!=='undefined'){for(const [cat,items] of Object.entries(T)){const hit=items.find(x=>Number(x[0])===Number(id));if(hit){title=hit[1];category=cat;break}}}}catch(_){}
 let content=null;try{if(typeof CONTENT!=='undefined')content=CONTENT[Number(id)]}catch(_){}
 const first=content&&content.body&&content.body[0];
 const heading=first&&first.h?first.h.replace(/<[^>]*>/g,'').replace(/[📘📊🕯️🧠📈🎯⚠️💡🏛️🔍🧭📓📉]/g,'').trim():'';
 const paragraph=first&&first.p&&first.p[0]?String(first.p[0]):'';
 const text=(title+' '+heading+' '+paragraph).toLowerCase();
 let type='workflow';for(const [key,re] of rules){if(re.test(text)){type=key;break}}
 return {title,category,heading:heading||title,paragraph,type};
}
const css='.fta-academy-visual{margin:18px 0 22px;padding:15px;border:1px solid var(--line,#33415a);border-radius:14px;background:var(--card,#1f2b3e);color:var(--txt,#f2f5f9)}.fta-academy-visual .av-kicker{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#43c59e;font-weight:800}.fta-academy-visual h3{font-size:17px;margin:7px 0 4px}.fta-academy-visual .av-sub{font-size:12px;color:var(--mut,#aab9c5);margin:0 0 8px}.fta-academy-visual .av-art{background:#101c2b;border-radius:10px;padding:8px;margin:10px 0}.fta-academy-visual svg{display:block;width:100%;height:auto}.fta-academy-visual .av-caption{font-size:13px;line-height:1.55;color:#dbe4f0;margin:8px 0 0}.fta-academy-visual .av-note{font-size:10px;color:var(--mut,#aab9c5);margin:8px 0 0}';

const candleLessonCss='.fta-candle-lesson-visual{margin:14px 0 20px;padding:13px;border:1px solid var(--line,#33415a);border-radius:13px;background:#172638;color:#f2f5f9}.fta-candle-lesson-visual h4{font-size:14px;margin:0 0 5px;color:#f4c76b}.fta-candle-lesson-visual p{font-size:12px;line-height:1.5;color:#dbe4f0;margin:7px 0 0}.fta-candle-lesson-visual svg{display:block;width:100%;height:auto;background:#101c2b;border-radius:9px}.fta-candle-lesson-visual .av-legend{font-size:10px;color:#aab9c5;margin-top:6px}';
function candleLessonArt(kind){
 const green='#43c59e',red='#e28b78',gold='#f4c76b',muted='#aab9c5';
 const shell=(body)=>'<svg viewBox="0 0 360 190" role="img" aria-label="'+kind+' candlestick teaching diagram"><path d="M12 170H348" stroke="#52677c" opacity=".5"/>'+body+'<text x="180" y="185" text-anchor="middle" fill="'+muted+'" font-size="9">Schematic teaching example • not live market data</text></svg>';
 const bar=(x,o,c,h,l,col,w=22)=>'<line x1="'+x+'" y1="'+h+'" x2="'+x+'" y2="'+l+'" stroke="'+col+'" stroke-width="3"/><rect x="'+(x-w/2)+'" y="'+Math.min(o,c)+'" width="'+w+'" height="'+Math.max(3,Math.abs(c-o))+'" rx="2" fill="'+col+'"/>';
 if(kind==='anatomy'){
  return shell(bar(112,112,72,28,158,green,34)+
   '<g stroke="'+gold+'" stroke-dasharray="3 3" fill="none"><path d="M130 28H218M130 72H218M130 112H218M130 158H218"/></g>'+
   '<g fill="#f2f5f9" font-size="12"><text x="226" y="32">HIGH</text><text x="226" y="76">CLOSE</text><text x="226" y="116">OPEN</text><text x="226" y="162">LOW</text></g>'+
   '<text x="42" y="18" fill="'+green+'" font-size="11">Bullish candle</text>');
 }
 if(kind==='single'){
  return shell(bar(88,68,58,42,166,green,24)+bar(270,112,120,24,142,red,24)+
   '<g fill="#f2f5f9" font-size="11"><text x="88" y="20" text-anchor="middle">HAMMER</text><text x="270" y="20" text-anchor="middle">SHOOTING STAR</text><text x="88" y="180" text-anchor="middle">Long lower wick</text></g>'+
   '<path d="M88 72V166M270 24V112" stroke="'+gold+'" stroke-dasharray="3 3"/>');
 }
 if(kind==='indecision'){
  return shell(bar(100,88,91,38,148,gold,18)+bar(260,82,91,35,145,gold,28)+
   '<g fill="#f2f5f9" font-size="11"><text x="100" y="20" text-anchor="middle">DOJI</text><text x="260" y="20" text-anchor="middle">SPINNING TOP</text><text x="100" y="166" text-anchor="middle">Near-equal open/close</text><text x="260" y="166" text-anchor="middle">Small body, two wicks</text></g>');
 }
 if(kind==='marubozu'){
  return shell(bar(180,132,48,42,138,green,38)+
   '<g fill="#f2f5f9" font-size="11"><text x="180" y="20" text-anchor="middle">BULLISH MARUBOZU</text><text x="180" y="160" text-anchor="middle">Large body • very small wicks</text></g>');
 }
 if(kind==='engulf'){
  return shell(bar(112,55,105,35,122,red,34)+bar(245,118,42,30,130,green,42)+
   '<g fill="#f2f5f9" font-size="11"><text x="112" y="20" text-anchor="middle">BEARISH</text><text x="245" y="20" text-anchor="middle">BULLISH ENGULFING</text></g>'+
   '<path d="M218 55V105M218 55H230M218 105H230" stroke="'+gold+'" fill="none"/>');
 }
 if(kind==='stars'){
  return shell(bar(42,42,100,30,112,red,15)+bar(92,98,103,82,118,gold,15)+bar(142,110,42,30,120,green,15)+
   bar(218,110,42,30,120,green,15)+bar(268,48,54,34,70,gold,15)+bar(318,45,112,34,122,red,15)+
   '<g fill="#f2f5f9" font-size="9"><text x="92" y="20" text-anchor="middle">MORNING STAR</text><text x="268" y="20" text-anchor="middle">EVENING STAR</text></g>');
 }
 if(kind==='location'){
  return shell('<path d="M18 116H342" stroke="'+gold+'" stroke-dasharray="5 4" stroke-width="2"/>'+
   '<path d="M28 45L72 68L112 80L150 103L190 91L230 113L270 143L312 105" stroke="#7ba7ff" stroke-width="2" fill="none"/>'+
   bar(270,124,112,100,157,green,20)+
   '<text x="22" y="108" fill="'+gold+'" font-size="10">Support zone</text><text x="270" y="25" text-anchor="middle" fill="'+green+'" font-size="10">Sweep + rejection</text>'+
   '<path d="M270 157V116" stroke="'+green+'" stroke-dasharray="3 3"/>');
 }
 if(kind==='wicks'){
  return shell('<path d="M18 118H342" stroke="'+gold+'" stroke-dasharray="5 4" stroke-width="2"/>'+
   bar(70,78,60,48,145,green,18)+bar(135,72,64,42,151,green,18)+bar(200,76,62,45,147,green,18)+
   '<path d="M265 52V151" stroke="'+red+'" stroke-width="3"/><rect x="255" y="74" width="20" height="24" fill="'+red+'"/>'+
   '<text x="22" y="108" fill="'+gold+'" font-size="10">Repeated reaction area</text><text x="265" y="25" text-anchor="middle" fill="'+red+'" font-size="10">Long wick</text>'+
   '<text x="180" y="162" text-anchor="middle" fill="#f2f5f9" font-size="10">Wicks show traded extremes; they do not prove which orders executed</text>');
 }
 return shell('');
}
function makeCandleLessonCard(title,caption,kind){
 const card=document.createElement('section');card.className='fta-candle-lesson-visual';
 const h=document.createElement('h4');h.textContent=title;
 const art=document.createElement('div');art.innerHTML=candleLessonArt(kind);
 const p=document.createElement('p');p.textContent=caption;
 card.append(h,art,p);return card;
}
function insertCandleLessonVisuals(host){
 if(!document.getElementById('fta-candle-lesson-css')){const st=document.createElement('style');st.id='fta-candle-lesson-css';st.textContent=candleLessonCss;document.head.appendChild(st)}
 let inserted=0;
 const plans=[
  {match:/VOCABULARY OF CANDLES/i,cards:[
   ['Candle anatomy: OHLC','The wick extremes mark High and Low. The body runs between Open and Close. This example is bullish because Close is above Open.','anatomy'],
   ['Hammer and shooting star','A hammer has a small body near the upper end and a long lower wick. A shooting star has a small body near the lower end and a long upper wick. Context is essential.','single'],
   ['Doji and spinning top','A doji has a very small or near-zero body. A spinning top has a small body with visible upper and lower wicks. Neither gives direction alone.','indecision'],
   ['Marubozu','A marubozu has a long body and very small or absent wicks. This bullish example closes near its high.','marubozu']
  ]},
  {match:/THE COMBINATIONS/i,cards:[
   ['Engulfing pattern: compare candle bodies','The second candle body fully covers the prior candle body. The wicks do not need to be engulfed.','engulf'],
   ['Morning and evening star structure','A three-candle teaching model: strong first candle, small pause candle, then a strong opposite candle that closes well into the first body. Reverse the sequence for an evening star.','stars']
  ]},
  {match:/LOCATION IS EVERYTHING/i,cards:[
   ['Location gives the candle context','This schematic shows price testing a support area, briefly sweeping below it, then closing back above. A hammer-like rejection is more meaningful at a planned level than in the middle of a range.','location']
  ]},
  {match:/WICKS ARE FOOTPRINTS OF LIQUIDITY/i,cards:[
   ['Reading wick clusters carefully','Repeated wicks can show rejection around a price area. A wick can be consistent with a liquidity sweep, but a candle alone cannot prove which orders were resting or executed.','wicks']
  ]}
 ];
 const headings=Array.from(host.querySelectorAll('h3'));
 plans.forEach(plan=>{
  const heading=headings.find(h=>plan.match.test(h.textContent||''));
  if(!heading)return;
  let before=heading.nextElementSibling;
  while(before&&before.tagName!=='H3')before=before.nextElementSibling;
  const frag=document.createDocumentFragment();
  plan.cards.forEach(c=>frag.appendChild(makeCandleLessonCard(c[0],c[1],c[2])));
  host.insertBefore(frag,before||null);
  inserted+=plan.cards.length;
 });
 return inserted;
}


function supportResistanceLessonArt(kind){
 const g='#43c59e',r='#e28b78',y='#f4c76b',b='#7ba7ff',w='#f2f5f9',m='#aab9c5';
 const base='<svg viewBox="0 0 360 190" role="img" aria-label="Support and resistance educational chart"><path d="M18 166H342" stroke="#52677c"/><path d="M18 24V166" stroke="#52677c"/>';
 const candle=(x,top,bottom,wickTop,wickBottom,color,width=12)=>'<line x1="'+x+'" y1="'+wickTop+'" x2="'+x+'" y2="'+wickBottom+'" stroke="'+color+'" stroke-width="2"/><rect x="'+(x-width/2)+'" y="'+top+'" width="'+width+'" height="'+Math.max(4,bottom-top)+'" rx="1" fill="'+color+'"/>';
 let s=base;
 if(kind==='zones'){
  s+='<rect x="18" y="42" width="324" height="22" fill="'+r+'" opacity=".18" stroke="'+r+'"/><rect x="18" y="122" width="324" height="24" fill="'+g+'" opacity=".18" stroke="'+g+'"/>';
  [[38,82,96,72,108],[70,95,110,84,120],[102,105,118,92,130],[134,78,98,65,112],[166,65,82,52,96],[198,88,105,75,118],[230,110,126,98,140],[262,94,112,82,125],[294,76,96,62,108],[326,98,115,86,130]].forEach((v,i)=>s+=candle(...v,i%3===0?g:r));
  s+='<text x="24" y="36" fill="'+r+'" font-size="10" font-weight="700">RESISTANCE ZONE</text><text x="24" y="116" fill="'+g+'" font-size="10" font-weight="700">SUPPORT ZONE</text><text x="180" y="181" fill="'+m+'" text-anchor="middle" font-size="9">Zones cover the turning wicks and bodies — not single-price lines</text>';
 }else if(kind==='flip'){
  s+='<rect x="18" y="74" width="324" height="22" fill="'+r+'" opacity=".18" stroke="'+y+'" stroke-dasharray="4 3"/>';
  [[35,126,145,116,156],[70,110,130,98,142],[105,82,108,70,120],[140,52,78,42,90],[175,34,58,24,70],[210,42,70,32,82],[245,78,98,66,110],[280,88,108,76,120],[315,58,82,46,94]].forEach((v,i)=>s+=candle(...v,i<5?g:r));
  s+='<path d="M140 120L175 64L210 112L245 118" stroke="'+b+'" stroke-width="2" fill="none" stroke-dasharray="4 3"/><text x="24" y="67" fill="'+y+'" font-size="10">OLD RESISTANCE → NEW SUPPORT</text><text x="178" y="18" fill="'+g+'" font-size="10">Breakout close</text><text x="248" y="139" fill="'+b+'" font-size="10">Retest holds</text><text x="180" y="181" fill="'+m+'" text-anchor="middle" font-size="9">Illustrative role flip: close above, return to test, then hold</text>';
 }else if(kind==='authority'){
  s+='<rect x="20" y="28" width="320" height="28" rx="5" fill="'+y+'" opacity=".18" stroke="'+y+'"/><rect x="20" y="72" width="320" height="28" rx="5" fill="'+b+'" opacity=".18" stroke="'+b+'"/><rect x="20" y="116" width="320" height="28" rx="5" fill="'+g+'" opacity=".18" stroke="'+g+'"/><text x="32" y="46" fill="'+y+'" font-size="12" font-weight="700">WEEKLY • broader context</text><text x="32" y="90" fill="'+b+'" font-size="12" font-weight="700">DAILY • higher than H1</text><text x="32" y="134" fill="'+g+'" font-size="12" font-weight="700">H1 • more local detail</text><text x="180" y="164" fill="'+w+'" text-anchor="middle" font-size="10">Compare freshness and number of prior tests</text><text x="180" y="181" fill="'+m+'" text-anchor="middle" font-size="9">Conceptual hierarchy — not a measured price scale</text>';
 }else if(kind==='plan'){
  s+='<rect x="18" y="105" width="324" height="24" fill="'+g+'" opacity=".18" stroke="'+g+'"/><rect x="18" y="35" width="324" height="22" fill="'+r+'" opacity=".18" stroke="'+r+'"/>';
  [[35,90,106,82,116],[68,84,100,74,110],[101,95,110,86,120],[134,76,96,66,106],[167,65,84,56,96],[200,82,98,72,108],[233,72,90,62,100],[266,61,80,50,90],[299,49,66,40,78],[330,42,58,32,70]].forEach((v,i)=>s+=candle(...v,i<3?r:g));
  s+='<path d="M116 100H244" stroke="'+b+'" stroke-width="2" stroke-dasharray="4 3"/><path d="M116 100V129" stroke="'+b+'" stroke-width="1.5"/><path d="M116 137V151" stroke="'+r+'" stroke-width="2"/><path d="M244 100V57" stroke="'+y+'" stroke-width="2"/><text x="120" y="94" fill="'+b+'" font-size="10">ENTRY AREA</text><text x="120" y="163" fill="'+r+'" font-size="10">STOP / INVALIDATION beyond zone</text><text x="248" y="50" fill="'+y+'" font-size="10">TARGET: next wall</text><text x="24" y="99" fill="'+g+'" font-size="9">SUPPORT</text><text x="24" y="29" fill="'+r+'" font-size="9">OPPOSING RESISTANCE</text>';
 }
 return s+'</svg>';
}
function insertSupportResistanceLessonVisuals(host){
 const plans=[
  {match:/THE CORNERSTONE/i,title:'Support and resistance are zones',caption:'Mark repeated swing turns as areas spanning the relevant wick and body extremes. Support is an area where buying previously overcame selling; resistance is where selling previously overcame buying.',kind:'zones'},
  {match:/FLIPS AND RE-TESTS/i,title:'Resistance flips into support',caption:'A role flip needs a decisive close beyond the old resistance area. Price then returns to test it from above; a hold supports the role-flip idea, while a move back through the whole zone invalidates it.',kind:'flip'},
  {match:/AUTHORITY: NOT ALL LEVELS ARE EQUAL/i,title:'Compare timeframe and freshness',caption:'Use higher timeframes for broader context: weekly levels generally carry more context than daily, and daily more than H1. Freshness and prior tests still matter; hierarchy is not a guarantee.',kind:'authority'},
  {match:/USING WALLS IN YOUR PLAN/i,title:'Entry, invalidation and target',caption:'Plan the entry around the zone, put invalidation beyond the far edge with room for price noise, and assess the next opposing zone as a possible target. Check risk and reward before entry.',kind:'plan'}
 ];
 if(!document.getElementById('fta-sr-lesson-css')){const st=document.createElement('style');st.id='fta-sr-lesson-css';st.textContent='.fta-sr-lesson-visual{margin:14px 0 20px;padding:13px;border:1px solid var(--line,#33415a);border-radius:13px;background:#172638;color:#f2f5f9}.fta-sr-lesson-visual h4{font-size:14px;margin:0 0 8px;color:#f4c76b}.fta-sr-lesson-visual svg{display:block;width:100%;height:auto;background:#101c2b;border-radius:9px}.fta-sr-lesson-visual p{font-size:12px;line-height:1.5;color:#dbe4f0;margin:8px 0 0}';document.head.appendChild(st)}
 let count=0;const headings=Array.from(host.querySelectorAll('h3'));
 plans.forEach(plan=>{const heading=headings.find(h=>plan.match.test(h.textContent||''));if(!heading)return;const card=document.createElement('section');card.className='fta-sr-lesson-visual';const h=document.createElement('h4');h.textContent=plan.title;const art=document.createElement('div');art.innerHTML=supportResistanceLessonArt(plan.kind);const p=document.createElement('p');p.textContent=plan.caption;card.append(h,art,p);let next=heading.nextElementSibling;while(next&&next.tagName!=='H3')next=next.nextElementSibling;host.insertBefore(card,next||null);count++});
 return count;
}

function sectionType(text){
 const value=String(text||'').toLowerCase();
 for(const [key,re] of rules){if(re.test(value))return key}
 return null;
}
function mount(id){
 const host=$('lbody');if(!host)return;
 const info=lessonInfo(id);
 // Remove only generated teaching visuals; preserve lesson text, quizzes and progress.
 host.querySelectorAll('.fta-vl,.fta-academy-visual,.fta-candle-lesson-visual').forEach(n=>n.remove());
 if(!document.getElementById('fta-academy-visual-css')){
  const st=document.createElement('style');st.id='fta-academy-visual-css';st.textContent=css;document.head.appendChild(st);
 }
 if(Number(id)===14 && insertCandleLessonVisuals(host)>0)return;
 if(Number(id)===15 && insertSupportResistanceLessonVisuals(host)>0)return;

 // Build real lesson sections from the rendered H3 + following content.
 const children=Array.from(host.children);
 const headings=children.filter(node=>node.tagName==='H3');
 const sections=[];
 if(headings.length){
  headings.forEach((heading,index)=>{
   const start=children.indexOf(heading);
   const next=index+1<headings.length?children.indexOf(headings[index+1]):children.length;
   const nodes=children.slice(start,next);
   const bodyText=nodes.map(node=>node.textContent||'').join(' ');
   sections.push({heading:heading.textContent||info.title,nodes:nodes,text:bodyText});
  });
 }else{
  sections.push({heading:info.heading||info.title,nodes:children,text:host.textContent||''});
 }

 // Add up to three distinct, topic-matched visuals per lesson, directly after
 // the section they explain. Never append every visual to the lesson footer.
 const used=new Set();
 let inserted=0;
 const candidates=sections.map((section,index)=>({
  section,index,type:sectionType(section.heading+' '+section.text)||info.type
 }));
 for(const item of candidates){
  if(inserted>=3)break;
  if(used.has(item.type))continue;
  used.add(item.type);
  const example=examples[item.type]||examples.workflow;
  const card=document.createElement('section');
  card.className='fta-academy-visual';
  card.setAttribute('aria-label','Illustrated example for '+info.title);
  const k=document.createElement('div');k.className='av-kicker';k.textContent='Academy 2.0 • '+info.category+' visual example';
  const h=document.createElement('h3');h.textContent='📘 '+String(item.section.heading).trim().slice(0,100);
  const sub=document.createElement('p');sub.className='av-sub';sub.textContent=info.title+' • Visual '+(inserted+1);
  const art=document.createElement('div');art.className='av-art';art.innerHTML=svg(item.type,Number(id)+item.index);
  const cap=document.createElement('p');cap.className='av-caption';cap.textContent=example.caption;
  const note=document.createElement('p');note.className='av-note';note.textContent='Study aid only. Original schematic — not live market data, a trading signal or a promise of results.';
  card.append(k,h,sub,art,cap,note);
  const last=item.section.nodes[item.section.nodes.length-1];
  if(last&&last.parentNode===host)host.insertBefore(card,last.nextSibling);
  else host.appendChild(card);
  inserted++;
 }
 if(!inserted){
  const card=document.createElement('section');card.className='fta-academy-visual';
  card.setAttribute('aria-label','Illustrated example for '+info.title);
  const k=document.createElement('div');k.className='av-kicker';k.textContent='Academy 2.0 • '+info.category+' visual example';
  const h=document.createElement('h3');h.textContent='📘 '+info.heading;
  const sub=document.createElement('p');sub.className='av-sub';sub.textContent=info.title;
  const art=document.createElement('div');art.className='av-art';art.innerHTML=svg(info.type,id);
  const cap=document.createElement('p');cap.className='av-caption';cap.textContent=examples[info.type].caption;
  const note=document.createElement('p');note.className='av-note';note.textContent='Study aid only. Original schematic — not live market data, a trading signal or a promise of results.';
  card.append(k,h,sub,art,cap,note);host.appendChild(card);
 }
}
function init(){
 if(typeof window.openLesson!=='function'||window.openLesson.__ftaAcademyVisuals)return;
 const original=window.openLesson;
 const wrapped=function(id){const result=original.apply(this,arguments);mount(id);return result};
 wrapped.__ftaAcademyVisuals=true;window.openLesson=wrapped;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.FTAAcademyVisuals={version:'1.0.0',mount:mount,lessonInfo:lessonInfo};
})();