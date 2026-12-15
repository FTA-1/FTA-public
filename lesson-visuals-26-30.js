/* Exact section visuals for FTA Lessons 26–30. */
(function(){
 'use strict';
 if(window.FTALessonVisuals26to30)return;
 const C={gold:'#f4c76b',blue:'#7ba7ff',green:'#43c59e',red:'#e28b78',white:'#f2f5f9',muted:'#aab9c5',grid:'#52677c'};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tx=(x,y,s,c=C.white,z=10,a='start')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" text-anchor="'+a+'" font-family="Arial,sans-serif">'+esc(s)+'</text>';
 const ln=(x1,y1,x2,y2,c=C.grid,w=1,d='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
 const svg=(body,label)=>'<svg viewBox="0 0 340 176" role="img" aria-label="'+esc(label)+'"><rect width="340" height="176" rx="8" fill="#101c2b"/>'+body+tx(170,166,'Educational schematic • not a live feed or signal',C.muted,8,'middle')+'</svg>';
 const drawings={
  indicators:()=>svg(
   ['CPI / Inflation','Jobs / NFP','GDP / Growth','PMI / Surveys'].map((v,i)=>{const y=30+i*29;return '<rect x="24" y="'+y+'" width="292" height="21" rx="4" fill="'+[C.gold,C.blue,C.green,C.red][i]+'" fill-opacity=".14" stroke="'+[C.gold,C.blue,C.green,C.red][i]+'"/>'+tx(34,y+14,v,C.white,9);}).join('')+
   tx(170,153,'Inputs watched by central banks and markets',C.muted,9,'middle'),
   'Major economic indicators and their categories'
  ),
  surprise:()=>svg(
   '<rect x="24" y="34" width="136" height="82" rx="6" fill="'+C.blue+'" fill-opacity=".12" stroke="'+C.blue+'"/><rect x="180" y="34" width="136" height="82" rx="6" fill="'+C.gold+'" fill-opacity=".12" stroke="'+C.gold+'"/>'+
   tx(92,53,'CONSENSUS',C.blue,9,'middle')+tx(92,78,'Forecast 100',C.white,12,'middle')+tx(248,53,'ACTUAL',C.gold,9,'middle')+tx(248,78,'Actual 96',C.white,12,'middle')+
   tx(170,136,'Surprise = actual compared with expectation',C.red,9,'middle')+tx(170,20,'Illustrative numbers only',C.muted,8,'middle'),
   'Economic data surprise comparing forecast and actual'
  ),
  calendar:()=>svg(
   [0,1,2,3,4].map((v)=>{const x=28+v*70;return ln(x,50,x,120,C.grid,1)+tx(x,40,['08:00','09:30','12:00','14:00','15:30'][v],C.white,8,'middle')+(v===2?'<circle cx="'+x+'" cy="84" r="13" fill="'+C.red+'" fill-opacity=".2" stroke="'+C.red+'"/>'+tx(x,88,'!',C.red,12,'middle'):tx(x,88,'•',C.green,13,'middle'));}).join('')+
   tx(170,144,'Reduce exposure around high-impact releases',C.gold,9,'middle'),
   'Economic calendar timeline with a high-impact event'
  ),
  plumbing:()=>svg(
   '<path d="M28 40 H120 L146 62 L170 92 L194 62 L220 40 H312" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
   '<path d="M28 104 H120 L146 88 L170 118 L194 88 L220 104 H312" fill="none" stroke="'+C.red+'" stroke-width="2.5"/>'+
   tx(170,22,'Before / after a major release',C.gold,9,'middle')+tx(170,143,'Thinner liquidity • wider spreads • slippage risk',C.muted,8,'middle'),
   'Liquidity and spread disruption around news'
  ),
  coinFlips:()=>svg(
   '<rect x="24" y="40" width="132" height="72" rx="7" fill="'+C.blue+'" fill-opacity=".14" stroke="'+C.blue+'"/><rect x="184" y="40" width="132" height="72" rx="7" fill="'+C.gold+'" fill-opacity=".14" stroke="'+C.gold+'"/>'+
   tx(90,60,'1 • DATA',C.blue,10,'middle')+tx(90,82,'Beat / miss?',C.white,9,'middle')+tx(250,60,'2 • REACTION',C.gold,10,'middle')+tx(250,82,'How is it priced?',C.white,9,'middle')+
   tx(170,134,'Two uncertain steps — no guaranteed direction',C.red,9,'middle'),
   'Two-stage uncertainty of news trading'
  ),
  checklist:()=>svg(
   ['Know event time','Decide hold / reduce / close','No last-minute entries','Accept standing aside'].map((v,i)=>{const y=30+i*28;return '<rect x="28" y="'+y+'" width="16" height="16" rx="3" fill="none" stroke="'+[C.gold,C.blue,C.green,C.red][i]+'"/>'+tx(56,y+12,v,C.white,9);}).join('')+
   tx(170,151,'Risk plan before the release',C.muted,9,'middle'),
   'Pre-event risk management checklist'
  ),
  wires:()=>svg(
   '<circle cx="170" cy="86" r="25" fill="'+C.gold+'" fill-opacity=".18" stroke="'+C.gold+'"/>'+tx(170,90,'USD',C.gold,12,'middle')+
   [['EUR',50,42],['GBP',290,42],['GOLD',50,130],['OIL',290,130],['YIELDS',170,24]].map(([v,x,y])=>ln(170,86,x,y,C.blue,1.5)+tx(x,y-5,v,C.white,8,'middle')).join(''),
   'Intermarket network connecting currencies commodities and yields'
  ),
  dollarYield:()=>svg(
   '<path d="M22 46 L74 58 L126 72 L178 84 L230 101 L316 118" fill="none" stroke="'+C.gold+'" stroke-width="2.5"/>'+
   '<path d="M22 118 L74 106 L126 92 L178 80 L230 63 L316 44" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
   tx(30,24,'DXY rising (illustrative)',C.gold,9)+tx(310,32,'Yields',C.blue,9,'end')+
   tx(170,146,'Relationships vary; confirm with current market context',C.muted,8,'middle'),
   'Illustrative dollar index and yields relationship'
  ),
  commodities:()=>svg(
   [['OIL','CAD'],['GOLD / COPPER','AUD'],['CHINA GROWTH','AUD / NZD']].map((r,i)=>{const y=35+i*35;return '<rect x="18" y="'+y+'" width="140" height="23" rx="4" fill="'+C.blue+'" fill-opacity=".13" stroke="'+C.blue+'"/>'+tx(88,y+15,r[0],C.white,8,'middle')+tx(170,y+15,'→',C.gold,13,'middle')+'<rect x="182" y="'+y+'" width="140" height="23" rx="4" fill="'+C.green+'" fill-opacity=".13" stroke="'+C.green+'"/>'+tx(252,y+15,r[1],C.white,8,'middle');}).join('')+
   tx(170,151,'Links are tendencies, not fixed rules',C.muted,9,'middle'),
   'Commodity exposure and related currencies'
  ),
  correlation:()=>svg(
   '<rect x="24" y="32" width="292" height="96" rx="6" fill="'+C.red+'" fill-opacity=".10" stroke="'+C.red+'"/>'+
   ['Long EUR/USD','Long GBP/USD','Short USD/CHF'].map((v,i)=>tx(44,58+i*22,v,C.white,10))+
   tx(278,83,'USD SHORT',C.red,10,'middle')+tx(170,148,'Three pairs can hide one concentrated USD bet',C.gold,9,'middle'),
   'Correlated currency positions and hidden dollar concentration'
  ),
  sentiment:()=>svg(
   '<rect x="26" y="44" width="288" height="28" rx="4" fill="'+C.green+'" fill-opacity=".18" stroke="'+C.green+'"/><rect x="26" y="44" width="216" height="28" rx="4" fill="'+C.red+'" fill-opacity=".32" stroke="'+C.red+'"/>'+
   tx(134,62,'75% LONG',C.white,10,'middle')+tx(278,62,'25%',C.white,9,'middle')+
   tx(170,100,'Broker sample sentiment — not the whole market',C.muted,9,'middle')+tx(170,128,'Extreme crowding is context, not a signal',C.gold,9,'middle'),
   'Retail sentiment distribution with an illustrative 75 percent long crowd'
  ),
  extremes:()=>svg(
   '<rect x="24" y="40" width="292" height="76" rx="6" fill="'+C.grid+'" fill-opacity=".14" stroke="'+C.grid+'"/>'+
   '<rect x="24" y="40" width="73" height="76" fill="'+C.red+'" fill-opacity=".22"/><rect x="243" y="40" width="73" height="76" fill="'+C.green+'" fill-opacity=".18"/>'+
   tx(60,82,'80% SELL',C.red,8,'middle')+tx(170,82,'NEUTRAL',C.white,9,'middle')+tx(280,82,'80% BUY',C.green,8,'middle')+
   tx(170,140,'Look for price confirmation at a meaningful level',C.gold,8,'middle'),
   'Extreme retail sentiment zones at both ends'
  ),
  trapped:()=>svg(
   '<path d="M24 118 L72 96 L116 70 L160 36 L204 70 L248 100 L316 130" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
   '<rect x="136" y="24" width="52" height="28" rx="4" fill="'+C.red+'" fill-opacity=".18" stroke="'+C.red+'"/>'+
   tx(162,42,'FOMO',C.red,8,'middle')+tx(170,148,'Late entries can become forced exits when structure reverses',C.muted,8,'middle'),
   'Retail traders chasing a late price move and becoming trapped'
  ),
  cotGroups:()=>svg(
   [['COMMERCIALS','Hedgers'],['NON-COMMERCIALS','Large speculators'],['NON-REPORTABLES','Smaller traders']].map((r,i)=>{const y=30+i*34;const c=[C.blue,C.gold,C.green][i];return '<rect x="20" y="'+y+'" width="300" height="26" rx="5" fill="'+c+'" fill-opacity=".13" stroke="'+c+'"/>'+tx(30,y+11,r[0],c,8)+tx(310,y+18,r[1],C.white,8,'end');}).join(''),
   'COT report participant categories'
  ),
  positioning:()=>svg(
   '<path d="M24 112 L74 102 L124 84 L174 62 L224 42 L316 24" fill="none" stroke="'+C.gold+'" stroke-width="2.5"/>'+
   '<path d="M24 42 L74 52 L124 68 L174 84 L224 104 L316 124" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
   tx(30,22,'Commercial hedging',C.blue,9)+tx(310,18,'Speculator trend',C.gold,9,'end')+
   tx(170,148,'Different motives — do not label one group infallible',C.muted,8,'middle'),
   'Contrasting commercial and speculative positioning'
  ),
  weekly:()=>svg(
   '<rect x="24" y="34" width="292" height="82" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
   tx(170,54,'FRIDAY COT RELEASE',C.gold,10,'middle')+tx(170,77,'Positioning snapshot',C.white,11,'middle')+tx(170,97,'Use for weekly context',C.green,9,'middle')+
   tx(170,139,'Lagged futures data • not an intraday entry trigger',C.muted,8,'middle'),
   'Weekly COT data used as background context not intraday trigger'
  )
 };
 const plans={
  26:[
   ['THE INDICATORS THAT MOVE MONEY','indicators','CPI, employment, GDP, retail sales and PMI help shape the economic picture watched by central banks. Their impact depends on the full context and expectations.'],
   ['EXPECTATIONS ARE THE REAL NUMBER','surprise','Markets react to the difference between actual data and consensus, not simply whether a number looks good or bad in isolation.'],
   ['THE CALENDAR AS A MINEFIELD MAP','calendar','Use the calendar to identify event times and protect open risk. Avoid impulsive entries immediately around high-impact releases.']
  ],
  27:[
   ['WHAT NEWS REALLY DOES TO PRICE','plumbing','News can thin liquidity, widen spreads and cause slippage. Stops may execute at a worse price than requested during fast markets.'],
   ['WHY NEWS TRADING IS TWO COIN FLIPS','coinFlips','You must anticipate both the data surprise and the market interpretation. Even a correct forecast can produce the opposite price reaction.'],
   ['EVENT RISK, MANAGED','checklist','Decide in advance whether positions stay, shrink or close. Avoid last-minute entries and treat standing aside as a valid risk decision.']
  ],
  28:[
   ['THE HIDDEN WIRES OF THE MARKET','wires','Currencies interact with yields, commodities and other asset classes. These relationships provide context, not certainty.'],
   ['THE DOLLAR SMILE AND YIELDS','dollarYield','DXY and yields can help explain broad dollar conditions, but their relationship with individual pairs changes with the macro regime.'],
   ['COMMODITIES AND COMMODITY CURRENCIES','commodities','Oil can influence CAD; metals and China growth can influence AUD and NZD. These are broad tendencies, not automatic trade rules.'],
   ['CORRELATION AS A RISK TOOL','correlation','Several different pairs can create the same underlying currency exposure. Check combined exposure before calling a portfolio diversified.']
  ],
  29:[
   ['THE RETAIL CROWD IS USUALLY WRONG','sentiment','Broker sentiment samples can reveal positioning concentration, but they do not represent every trader or the entire market.'],
   ['THE CONTRARIAN EDGE','extremes','Extreme sentiment can be a warning to look for a contrarian setup, but it is not a reason to enter against price without confirmation.'],
   ['WHY RETAIL GETS TRAPPED','trapped','FOMO near a move extreme and panic after a reversal can leave late traders trapped. Wait for structure rather than copying crowd emotion.']
  ],
  30:[
   ['THE COT REPORT EXPLAINED','cotGroups','The COT report separates commercial hedgers, non-commercial large speculators and non-reportable participants in futures markets.'],
   ['FOLLOWING THE SMART MONEY','positioning','Commercials hedge business exposure while large speculators often follow trends. Each group has different motives; neither is always right.'],
   ['HOW TO USE COT IN YOUR TRADING','weekly','COT is delayed weekly context. Use it to shape a broad bias alongside price structure, not as a same-day entry signal.']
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
 const style=document.createElement('style');style.id='fta-exact-lesson-visual-css-26-30';
 style.textContent='.fta-exact-lesson-visual{margin:14px 0 20px;padding:13px;border:1px solid var(--line,#33415a);border-radius:13px;background:#172638;color:#f2f5f9}.fta-exact-lesson-visual h4{font-size:14px;line-height:1.4;margin:0 0 9px;color:#f4c76b}.fta-exact-lesson-art{background:#101c2b;border-radius:9px;padding:5px}.fta-exact-lesson-art svg{display:block;width:100%;height:auto}.fta-exact-lesson-visual p{font-size:12px;line-height:1.55;color:#dbe4f0;margin:8px 0 0}';
 document.head.appendChild(style);
 if(typeof window.openLesson==='function'&&!window.openLesson.__ftaExact26to30){
  const previous=window.openLesson;const wrapped=function(id){const result=previous.apply(this,arguments);mount(id);return result;};wrapped.__ftaExact26to30=true;window.openLesson=wrapped;
 }
 window.FTALessonVisuals26to30={version:'1.0.0',lessons:plans,mount:mount,renderers:Object.keys(drawings)};
})();