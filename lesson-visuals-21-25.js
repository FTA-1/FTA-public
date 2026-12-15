/* Exact section visuals for FTA Lessons 21–25. */
(function () {
  'use strict';
  if (window.FTALessonVisuals21to25) return;
  const C={gold:'#f4c76b',blue:'#7ba7ff',green:'#43c59e',red:'#e28b78',white:'#f2f5f9',muted:'#aab9c5',grid:'#52677c'};
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tx=(x,y,s,c=C.white,z=10,a='start')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" text-anchor="'+a+'" font-family="Arial,sans-serif">'+esc(s)+'</text>';
  const ln=(x1,y1,x2,y2,c=C.grid,w=1,d='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
  const svg=(body,label)=>'<svg viewBox="0 0 340 176" role="img" aria-label="'+esc(label)+'"><rect width="340" height="176" rx="8" fill="#101c2b"/>'+body+tx(170,166,'Original educational schematic • illustrative only',C.muted,9,'middle')+'</svg>';
  const drawings={
    fibRetrace:()=>svg(
      '<path d="M28 136 L112 30 L306 30" fill="none" stroke="'+C.green+'" stroke-width="2.5"/>'+
      '<path d="M112 30 L244 124" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
      [0.382,0.5,0.618].map((v,i)=>{const y=30+106*v;return ln(112,y,310,y,[C.gold,C.blue,C.red][i],1.5,'4 3')+tx(315,y+3,(v*100).toFixed(1)+'%',C.white,8);}).join('')+
      tx(26,20,'Impulse low → high',C.green,9)+tx(245,145,'Pullback zones',C.blue,9,'middle'),
      'Fibonacci retracement levels measured across an impulse'
    ),
    fibExtension:()=>svg(
      '<path d="M28 130 L108 42 L174 92 L260 28" fill="none" stroke="'+C.blue+'" stroke-width="2.5"/>'+
      ln(174,92,320,92,C.grid,1,'3 3')+ln(260,28,320,28,C.green,1.5,'4 3')+ln(260,48,320,48,C.gold,1.5,'4 3')+
      tx(274,20,'161.8%',C.green,9)+tx(274,43,'127.2%',C.gold,9)+tx(174,110,'Pullback pivot',C.white,9,'middle')+
      tx(170,145,'Extensions project possible target areas',C.muted,9,'middle'),
      'Fibonacci extension target projections'
    ),
    harmonic:()=>svg(
      '<path d="M26 126 L100 38 L160 100 L236 56 L310 116" fill="none" stroke="'+C.gold+'" stroke-width="2.5"/>'+
      ['X','A','B','C','D'].map((v,i)=>tx([26,100,160,236,310][i],[142,28,116,46,132][i],v,C.white,11,'middle')).join('')+
      tx(170,18,'X–A–B–C–D swing structure',C.blue,10,'middle')+
      tx(170,151,'Ratios define a potential zone — confirmation still required',C.muted,8,'middle'),
      'Harmonic pattern swing points X A B C D'
    ),
    ladder:()=>svg(
      ['W1','D1','H4','H1','M15'].map((v,i)=>{const y=28+i*25;return '<rect x="24" y="'+y+'" width="292" height="18" rx="4" fill="'+[C.gold,C.blue,C.green,C.blue,C.muted][i]+'" fill-opacity=".16" stroke="'+[C.gold,C.blue,C.green,C.blue,C.muted][i]+'"/>'+tx(34,y+13,v,C.white,9)+tx(300,y+13,['Macro bias','Key zones','Swing structure','Setup context','Entry trigger'][i],C.white,8,'end');}).join(''),
      'Multi-timeframe analysis ladder from weekly to fifteen minute'
    ),
    alignment:()=>svg(
      '<rect x="20" y="28" width="300" height="28" rx="5" fill="'+C.green+'" fill-opacity=".16" stroke="'+C.green+'"/>'+
      '<rect x="20" y="66" width="300" height="28" rx="5" fill="'+C.green+'" fill-opacity=".16" stroke="'+C.green+'"/>'+
      '<rect x="20" y="104" width="300" height="28" rx="5" fill="'+C.red+'" fill-opacity=".12" stroke="'+C.red+'"/>'+
      tx(32,46,'H4 • bullish structure',C.green,10)+tx(32,84,'H1 • pullback into support',C.green,10)+tx(32,122,'M15 • bearish trigger? wait',C.red,10)+
      tx(170,151,'Conflicting lower-timeframe evidence = patience',C.muted,9,'middle'),
      'Timeframe alignment and conflicting lower timeframe signal'
    ),
    patience:()=>svg(
      '<rect x="22" y="34" width="296" height="96" rx="6" fill="'+C.gold+'" fill-opacity=".08" stroke="'+C.gold+'"/>'+
      tx(170,58,'Higher timeframe bias',C.gold,11,'middle')+ln(170,65,170,83,C.gold,1.5)+
      '<rect x="90" y="84" width="160" height="28" rx="5" fill="'+C.blue+'" fill-opacity=".16" stroke="'+C.blue+'"/>'+
      tx(170,102,'Wait for lower-TF trigger',C.blue,9,'middle')+tx(170,148,'No clear trigger? No trade.',C.red,10,'middle'),
      'Avoiding analysis paralysis by waiting for a defined trigger'
    ),
    priceLeader:()=>svg(
      '<path d="M20 120 L70 88 L112 102 L158 60 L204 82 L250 42 L318 54" fill="none" stroke="'+C.white+'" stroke-width="2.5"/>'+\n      '<path d="M20 132 Q90 118 150 102 T318 82" fill="none" stroke="'+C.gold+'" stroke-width="2"/>'+\n      tx(30,24,'PRICE • leads the move',C.white,9)+tx(246,76,'Indicator • lags',C.gold,9)+tx(170,150,'Read price structure first; indicators are secondary',C.muted,8,'middle'),\n      'Price action compared with a lagging indicator'\n    ),\n    impulseCorrection:()=>svg(
      '<path d="M22 126 L80 46 L112 76 L166 30 L204 68 L260 20 L316 58" fill="none" stroke="'+C.green+'" stroke-width="2.5"/>'+
      '<path d="M80 46 L112 76 M166 30 L204 68 M260 20 L316 58" stroke="'+C.red+'" stroke-width="3"/>'+
      tx(50,22,'Impulse',C.green,9)+tx(124,92,'Correction',C.red,9)+tx(190,17,'Impulse',C.green,9)+tx(240,94,'Correction',C.red,9)+
      tx(170,148,'Trade with the dominant swing, not every candle',C.muted,9,'middle'),
      'Alternating impulse and corrective price legs'
    ),
    entryTriad:()=>svg(
      ['LOCATION','STRUCTURE','TRIGGER'].map((v,i)=>{const x=20+i*108;return '<rect x="'+x+'" y="54" width="92" height="46" rx="6" fill="'+[C.gold,C.blue,C.green][i]+'" fill-opacity=".16" stroke="'+[C.gold,C.blue,C.green][i]+'"/>'+tx(x+46,81,v,[C.gold,C.blue,C.green][i],9,'middle')+(i<2?tx(x+102,81,'+',C.white,15,'middle'):'');}).join('')+
      tx(170,32,'A complete price-action entry needs all three',C.white,10,'middle')+tx(170,130,'Missing one element? Wait.',C.red,10,'middle'),
      'Price action entry triad location structure trigger'
    ),
    mandate:()=>svg(
      '<rect x="24" y="28" width="292" height="112" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
      tx(170,48,'CENTRAL BANK',C.gold,11,'middle')+tx(170,73,'Mandate: price stability',C.white,10,'middle')+tx(170,94,'Policy rate • liquidity • guidance',C.white,9,'middle')+
      tx(170,119,'Influences currency demand and yields',C.muted,9,'middle'),
      'Central bank mandate and monetary policy transmission'
    ),
    policyCycle:()=>svg(
      '<path d="M170 28 L272 76 L170 124 L68 76 Z" fill="none" stroke="'+C.blue+'" stroke-width="2"/>'+
      tx(170,24,'Inflation / growth data',C.gold,9,'middle')+tx(280,80,'Policy decision',C.white,9,'middle')+tx(170,139,'Rates and guidance',C.green,9,'middle')+tx(60,80,'Market reprices',C.white,9,'middle')+
      tx(170,82,'Expectations',C.muted,9,'middle'),
      'Central bank data policy decision and market repricing cycle'
    ),
    aftermath:()=>svg(
      '<path d="M24 92 L66 92 L82 28 L98 122 L120 86 L150 94 L180 90 L210 92 L240 91 L270 92 L316 92" fill="none" stroke="'+C.red+'" stroke-width="2.5"/>'+
      ln(24,92,316,92,C.grid,1,'4 3')+tx(82,18,'Announcement',C.gold,9,'middle')+tx(220,70,'Spread / volatility settle',C.green,9,'middle')+
      tx(170,142,'Wait for liquidity and structure to normalize',C.muted,9,'middle'),
      'Volatility spike around a central bank announcement'
    ),
    carry:()=>svg(
      '<rect x="22" y="38" width="132" height="72" rx="6" fill="'+C.green+'" fill-opacity=".14" stroke="'+C.green+'"/>'+
      '<rect x="186" y="38" width="132" height="72" rx="6" fill="'+C.red+'" fill-opacity=".14" stroke="'+C.red+'"/>'+
      tx(88,58,'Currency A',C.green,10,'middle')+tx(88,79,'Higher yield',C.white,9,'middle')+
      tx(252,58,'Currency B',C.red,10,'middle')+tx(252,79,'Lower yield',C.white,9,'middle')+
      tx(170,28,'Long A / short B',C.gold,10,'middle')+tx(170,132,'Interest differential ≠ guaranteed profit',C.muted,9,'middle'),
      'Carry trade interest rate differential between two currencies'
    ),
    unwind:()=>svg(
      '<path d="M22 38 L74 44 L116 50 L156 64 L192 88 L226 112 L264 130 L318 142" fill="none" stroke="'+C.red+'" stroke-width="2.5"/>'+
      '<path d="M22 118 L74 110 L116 98 L156 86 L192 68 L226 48 L264 30 L318 18" fill="none" stroke="'+C.green+'" stroke-width="2" stroke-dasharray="4 3"/>'+
      tx(170,18,'Risk-off shock',C.gold,10,'middle')+tx(170,157,'Crowded positions unwind; FX moves can overwhelm carry',C.muted,8,'middle'),
      'Carry trade unwind and rapid currency repricing'
    ),
    swap:()=>svg(
      '<rect x="22" y="32" width="296" height="96" rx="6" fill="'+C.blue+'" fill-opacity=".10" stroke="'+C.blue+'"/>'+
      tx(40,55,'Gross interest differential',C.white,9)+tx(300,55,'+',C.green,12,'end')+
      tx(40,78,'Broker swap adjustment',C.white,9)+tx(300,78,'− / +',C.gold,10,'end')+
      ln(36,90,304,90,C.grid,1)+tx(40,112,'Net overnight financing',C.white,9)+tx(300,112,'Recorded',C.green,10,'end')+
      tx(170,149,'Check symbol contract specs and triple-swap day',C.muted,8,'middle'),
      'Swap calculation components for a trading journal'
    )
  };
  const plans={
    21:[
      ['RETRACEMENTS: WHERE PULLBACKS DIE','fibRetrace','Retracement levels measure a pullback of a prior impulse. Treat them as possible reaction zones, especially when they overlap real structure; ratios do not cause price to turn.'],
      ['EXTENSIONS: NAMING THE TARGET','fibExtension','Extensions project possible target areas from swing points. They are planning references, not guaranteed turning points.'],
      ['HARMONICS AND THE CAUTION SIGN','harmonic','Harmonic patterns use swing geometry and Fibonacci ratios. A potential D zone is not confirmation; wait for price behaviour and define invalidation.']
    ],
    22:[
      ['THE LADDER AND ITS THREE JOBS','ladder','Use higher timeframes for directional context, middle timeframes for structure and zones, and lower timeframes for precise execution.'],
      ['ALIGNMENT IS QUALITY','alignment','A trade is stronger when the entry timeframe agrees with higher-timeframe context. Conflicting evidence is a reason to wait, not force a setup.'],
      ['PARALYSIS IS A LEAK TOO','patience','Avoid endless timeframe hopping. Define in advance which timeframe sets bias, which marks the setup, and which triggers the entry.']
    ],
    23:[
      ['PRICE IS THE ONLY LEADER','priceLeader','Indicators are derived from price. Read the actual swing structure and candle behaviour first; use indicators only as supporting context.'],
      ['IMPULSE VERSUS CORRECTION','impulseCorrection','An impulse moves with the dominant swing; a correction retraces against it. Distinguish the two before deciding whether a move is continuation or reversal.'],
      ['THE ENTRY TRIAD, AGAIN AND ALWAYS','entryTriad','A disciplined price-action entry combines meaningful location, structural evidence and a clear trigger candle. All three must fit the plan.']
    ],
    24:[
      ['WHO SETS THE WEATHER','mandate','Central banks influence currency markets through policy rates, liquidity and forward guidance. Their mandates and decisions differ by country.'],
      ['DECISIONS, MINUTES AND TONE','policyCycle','Markets respond not only to the rate decision but also to expectations, voting details, minutes and changes in policy language.'],
      ['TRADING THE AFTERMATH, NOT THE HEADLINE','aftermath','A headline can cause spreads and volatility to jump. Wait for conditions to normalize and a clear structure to form before considering risk.']
    ],
    25:[
      ['THE CARRY LOGIC','carry','A carry trade seeks to earn the yield differential by holding the higher-yielding currency against the lower-yielding one. Exchange-rate moves can erase the interest benefit.'],
      ['CARRY UNWINDS VIOLENTLY','unwind','When risk appetite changes, crowded carry positions can unwind quickly. The exchange-rate loss may exceed accumulated carry.'],
      ['SWAP IN YOUR JOURNAL','swap','Record actual broker swap charges or credits. Contract terms, position direction, holding period and triple-swap rules affect the amount.']
    ]
  };
  const normalize=s=>String(s||'').replace(/^[^A-Za-z0-9]+/,'').replace(/\s+/g,' ').trim().toUpperCase();
  function mount(id){
    const plansFor=plans[Number(id)];if(!plansFor)return 0;
    const host=document.getElementById('lbody');if(!host)return 0;
    host.querySelectorAll('.fta-academy-visual,.fta-vl').forEach(n=>n.remove());
    const headings=Array.from(host.querySelectorAll('h3'));let count=0;
    plansFor.forEach(([heading,type,caption])=>{
      const h=headings.find(n=>normalize(n.textContent)===normalize(heading));if(!h)return;
      const card=document.createElement('section');card.className='fta-exact-lesson-visual';
      const title=document.createElement('h4');title.textContent=heading;
      const graphic=document.createElement('div');graphic.className='fta-exact-lesson-art';graphic.innerHTML=drawings[type]();
      const p=document.createElement('p');p.textContent=caption+' Educational schematic only; not live market data, a signal or a promise of results.';
      card.append(title,graphic,p);let next=h.nextElementSibling;while(next&&next.tagName!=='H3')next=next.nextElementSibling;host.insertBefore(card,next||null);count++;
    });
    return count;
  }
  const style=document.createElement('style');style.id='fta-exact-lesson-visual-css-21-25';
  style.textContent='.fta-exact-lesson-visual{margin:14px 0 20px;padding:13px;border:1px solid var(--line,#33415a);border-radius:13px;background:#172638;color:#f2f5f9}.fta-exact-lesson-visual h4{font-size:14px;line-height:1.4;margin:0 0 9px;color:#f4c76b}.fta-exact-lesson-art{background:#101c2b;border-radius:9px;padding:5px}.fta-exact-lesson-art svg{display:block;width:100%;height:auto}.fta-exact-lesson-visual p{font-size:12px;line-height:1.55;color:#dbe4f0;margin:8px 0 0}';
  document.head.appendChild(style);
  if(typeof window.openLesson==='function'&&!window.openLesson.__ftaExact21to25){
    const prior=window.openLesson;const wrapped=function(id){const result=prior.apply(this,arguments);mount(id);return result;};wrapped.__ftaExact21to25=true;window.openLesson=wrapped;
  }
  window.FTALessonVisuals21to25={version:'1.0.0',lessons:plans,mount:mount,renderers:Object.keys(drawings)};
})();