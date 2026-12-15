/* FTA exact-section lesson visuals — batch 16–20
 * Additive only. Exact lesson ID + exact normalized heading; no keyword fallback.
 * All charts are original schematic teaching aids, never live data or signals.
 */
(function () {
  'use strict';
  if (window.FTALessonVisuals16to20) return;

  const COLORS = { up: '#43c59e', down: '#e28b78', gold: '#f4c76b', blue: '#7ba7ff', text: '#f2f5f9', muted: '#aab9c5', grid: '#52677c' };
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const line = (x1,y1,x2,y2,color,width=2,dash='') => '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+color+'" stroke-width="'+width+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
  const text = (x,y,value,color=COLORS.text,size=10,anchor='start') => '<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" text-anchor="'+anchor+'" font-family="Arial,sans-serif">'+esc(value)+'</text>';
  const candle = (x,open,close,high,low,bull=true) => {
    const color = bull ? COLORS.up : COLORS.down;
    return line(x,high,x,low,color,2) + '<rect x="'+(x-5)+'" y="'+Math.min(open,close)+'" width="10" height="'+Math.max(4,Math.abs(close-open))+'" rx="1" fill="'+color+'"/>';
  };
  const shell = (body,label) => '<svg viewBox="0 0 340 176" role="img" aria-label="'+esc(label)+'"><rect x="1" y="1" width="338" height="174" rx="8" fill="#101c2b"/>'+line(16,145,324,145,COLORS.grid,1)+body+text(170,166,'Schematic teaching aid • not live market data',COLORS.muted,9,'middle')+'</svg>';

  const art = {
    trendline: () => shell(
      line(18,42,322,42,COLORS.grid,1, '3 4')+
      '<path d="M20 126 L72 106 L120 112 L170 82 L218 89 L270 54 L320 60" fill="none" stroke="'+COLORS.up+'" stroke-width="2.5"/>'+
      line(20,126,320,60,COLORS.gold,2,'5 3')+
      [[20,126],[120,104],[218,83]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" fill="'+COLORS.gold+'"/>').join('')+
      text(24,18,'UPTREND: connect higher swing lows',COLORS.text,10)+text(175,136,'2 touches draw • 3rd touch confirms',COLORS.gold,9,'middle'),
      'Uptrend trendline connecting higher lows'
    ),
    channel: () => shell(
      '<path d="M20 126 L320 66 L320 24 L20 84 Z" fill="'+COLORS.blue+'" opacity=".10" stroke="'+COLORS.blue+'" stroke-width="1.5"/>'+
      '<path d="M20 116 L70 94 L112 104 L160 76 L205 86 L252 55 L300 61" fill="none" stroke="'+COLORS.up+'" stroke-width="2.5"/>'+
      text(24,18,'UPPER WALL • possible target',COLORS.gold,9)+text(24,140,'LOWER WALL • support / invalidation',COLORS.up,9)+
      text(170,48,'Price oscillates inside a rising channel',COLORS.text,9,'middle'),
      'Rising price channel with upper and lower walls'
    ),
    trendBreak: () => shell(
      '<path d="M20 55 L90 68 L150 82 L210 94" fill="none" stroke="'+COLORS.gold+'" stroke-width="2" stroke-dasharray="5 3"/>'+
      '<path d="M20 120 L70 100 L112 110 L154 86 L190 104 L226 128 L268 112 L320 78" fill="none" stroke="'+COLORS.blue+'" stroke-width="2.5"/>'+
      line(210,94,210,128,COLORS.down,2,'3 3')+line(210,128,320,128,COLORS.down,1,'4 3')+
      text(26,22,'Trendline break = warning',COLORS.gold,10)+text(230,146,'Check swing structure',COLORS.text,9,'middle'),
      'Trendline break followed by a structure check'
    ),
    doubleTop: () => shell(
      '<path d="M20 122 L65 55 L108 94 L154 52 L202 96 L252 116 L320 126" fill="none" stroke="'+COLORS.blue+'" stroke-width="2.5"/>'+
      line(85,94,205,94,COLORS.gold,1.5,'4 3')+line(65,55,154,52,COLORS.down,1,'3 3')+
      text(65,42,'TOP 1',COLORS.text,9,'middle')+text(154,39,'TOP 2',COLORS.text,9,'middle')+text(146,108,'NECKLINE',COLORS.gold,9,'middle')+
      text(250,84,'Break confirms',COLORS.up,9,'middle'),
      'Double top reversal pattern with neckline'
    ),
    measuredMove: () => shell(
      '<path d="M28 118 L88 48 L145 92 L205 48 L266 94 L320 120" fill="none" stroke="'+COLORS.blue+'" stroke-width="2.5"/>'+
      line(88,48,88,92,COLORS.gold,1,'3 3')+line(205,48,205,92,COLORS.gold,1,'3 3')+
      line(145,92,205,92,COLORS.gold,1.5,'4 3')+line(205,48,320,48,COLORS.up,1.5,'4 3')+
      text(170,18,'Pattern height',COLORS.gold,10,'middle')+text(262,39,'Projected target',COLORS.up,9,'middle')+
      text(170,139,'Invalidation beyond pattern extreme',COLORS.muted,9,'middle'),
      'Reversal pattern height projected from breakout'
    ),
    context: () => shell(
      '<rect x="18" y="28" width="304" height="112" rx="5" fill="'+COLORS.grid+'" opacity=".12" stroke="'+COLORS.grid+'"/>'+
      '<path d="M28 110 L70 82 L108 96 L145 56 L180 84 L218 48 L260 80 L310 52" fill="none" stroke="'+COLORS.blue+'" stroke-width="2.5"/>'+
      '<rect x="18" y="42" width="304" height="18" fill="'+COLORS.down+'" opacity=".18" stroke="'+COLORS.down+'"/>'+
      text(26,37,'Higher-timeframe resistance',COLORS.down,9)+text(170,158,'Pattern + location + prior trend + confirmation',COLORS.text,9,'middle'),
      'Reversal pattern at a higher timeframe resistance zone'
    ),
    flag: () => shell(
      '<path d="M24 126 L112 38" stroke="'+COLORS.up+'" stroke-width="3" fill="none"/>'+
      '<path d="M112 38 L132 58 L151 49 L170 69 L189 60 L208 80" stroke="'+COLORS.blue+'" stroke-width="2" fill="none"/>'+
      '<path d="M112 38 L208 80" stroke="'+COLORS.gold+'" stroke-width="1.5" stroke-dasharray="4 3"/>'+
      '<path d="M208 80 L300 20" stroke="'+COLORS.up+'" stroke-width="2.5" fill="none" stroke-dasharray="5 3"/>'+
      text(65,24,'Impulse / flagpole',COLORS.up,9,'middle')+text(165,100,'Counter-trend pause',COLORS.text,9,'middle')+text(282,18,'Possible measured leg',COLORS.gold,8,'middle'),
      'Bull flag continuation pattern and measured impulse'
    ),
    triangles: () => shell(
      '<path d="M28 40 L310 40" stroke="'+COLORS.down+'" stroke-width="2"/><path d="M28 132 L310 40" stroke="'+COLORS.up+'" stroke-width="2"/>'+
      '<path d="M28 40 L310 132" stroke="'+COLORS.blue+'" stroke-width="1.5" stroke-dasharray="4 3"/>'+
      text(32,28,'Flat resistance',COLORS.down,9)+text(32,145,'Rising lows',COLORS.up,9)+text(240,112,'Converging range',COLORS.text,9,'middle'),
      'Ascending triangle with flat resistance and rising lows'
    ),
    fakeBreak: () => shell(
      '<rect x="18" y="62" width="304" height="58" fill="'+COLORS.blue+'" opacity=".10" stroke="'+COLORS.blue+'"/>'+
      '<path d="M20 104 L60 82 L100 96 L140 70 L180 50 L220 88 L260 108 L320 126" fill="none" stroke="'+COLORS.down+'" stroke-width="2.5"/>'+
      line(18,62,322,62,COLORS.gold,1.5,'4 3')+line(180,50,180,62,COLORS.gold,1,'3 3')+
      text(24,52,'Range ceiling',COLORS.gold,9)+text(205,40,'Breakout fails',COLORS.down,9)+text(265,142,'Back inside range',COLORS.text,9,'middle'),
      'False breakout that returns inside the pattern'
    ),
    averages: () => shell(
      '<path d="M18 112 Q65 90 100 104 T180 72 T260 70 T322 42" fill="none" stroke="'+COLORS.text+'" stroke-width="1.8"/>'+
      '<path d="M18 122 Q80 112 120 100 T220 78 T322 60" fill="none" stroke="'+COLORS.gold+'" stroke-width="2.5"/>'+
      '<path d="M18 132 Q90 126 150 112 T250 96 T322 84" fill="none" stroke="'+COLORS.blue+'" stroke-width="2.5"/>'+
      text(28,20,'Price',COLORS.text,9)+text(272,54,'EMA • faster response',COLORS.gold,9)+text(272,100,'SMA • equal weighting',COLORS.blue,9),
      'Price with faster exponential and smoother simple moving averages'
    ),
    stack: () => shell(
      '<path d="M20 118 Q100 110 160 78 T320 28" fill="none" stroke="'+COLORS.up+'" stroke-width="2.5"/>'+
      '<path d="M20 132 Q100 126 160 104 T320 68" fill="none" stroke="'+COLORS.gold+'" stroke-width="2.5"/>'+
      '<path d="M20 142 Q100 138 160 126 T320 104" fill="none" stroke="'+COLORS.blue+'" stroke-width="2.5"/>'+
      text(28,18,'20 EMA',COLORS.up,9)+text(90,18,'50 EMA',COLORS.gold,9)+text(152,18,'200 EMA',COLORS.blue,9)+
      text(255,142,'Aligned = trend filter',COLORS.text,9,'middle'),
      'Bullish moving average stack 20 above 50 above 200'
    ),
    dynamic: () => shell(
      '<path d="M18 118 Q80 112 130 90 T322 42" fill="none" stroke="'+COLORS.gold+'" stroke-width="2.5"/>'+
      '<path d="M18 136 Q90 130 150 112 T322 82" fill="none" stroke="'+COLORS.blue+'" stroke-width="2"/>'+
      '<path d="M30 42 L70 72 L110 56 L150 90 L190 66 L230 100 L270 78 L320 108" fill="none" stroke="'+COLORS.text+'" stroke-width="2"/>'+
      text(28,20,'Price pullbacks toward averages',COLORS.text,9)+text(250,38,'20 EMA',COLORS.gold,9)+text(250,78,'50 EMA',COLORS.blue,9)+
      text(170,158,'Trend context matters; flat averages whipsaw',COLORS.muted,9,'middle'),
      'Price pullbacks toward moving averages in a trend'
    ),
    oscillator: () => shell(
      '<rect x="18" y="42" width="304" height="84" fill="'+COLORS.grid+'" opacity=".10" stroke="'+COLORS.grid+'"/>'+
      line(18,63,322,63,COLORS.down,1,'4 3')+line(18,105,322,105,COLORS.up,1,'4 3')+
      '<path d="M20 88 L48 76 L76 92 L104 54 L132 62 L160 96 L188 110 L216 86 L244 72 L272 92 L320 66" fill="none" stroke="'+COLORS.gold+'" stroke-width="2.5"/>'+
      text(24,34,'70 • overbought reference',COLORS.down,9)+text(24,139,'30 • oversold reference',COLORS.up,9)+text(300,18,'RSI 0–100',COLORS.text,10,'end'),
      'RSI oscillator with traditional 70 and 30 reference levels'
    ),
    divergence: () => shell(
      '<path d="M20 118 L78 86 L136 104 L194 48 L252 68 L320 28" fill="none" stroke="'+COLORS.text+'" stroke-width="2.5"/>'+
      '<path d="M20 142 L78 116 L136 128 L194 88 L252 102 L320 96" fill="none" stroke="'+COLORS.gold+'" stroke-width="2.5"/>'+
      line(194,42,320,22,COLORS.down,1.5,'4 3')+line(194,84,320,92,COLORS.down,1.5,'4 3')+
      text(260,18,'Price: higher high',COLORS.text,9,'middle')+text(258,116,'RSI: lower high',COLORS.gold,9,'middle')+
      text(170,158,'Warning only • wait for structure confirmation',COLORS.muted,9,'middle'),
      'Bearish divergence: price higher high and RSI lower high'
    ),
    trendStrength: () => shell(
      '<rect x="18" y="30" width="304" height="112" rx="5" fill="'+COLORS.up+'" opacity=".08" stroke="'+COLORS.up+'"/>'+
      '<path d="M24 116 L68 92 L110 78 L154 60 L198 42 L244 30 L316 18" fill="none" stroke="'+COLORS.up+'" stroke-width="2.5"/>'+
      '<path d="M24 122 L68 100 L110 82 L154 66 L198 48 L244 34 L316 22" fill="none" stroke="'+COLORS.gold+'" stroke-width="1.5" stroke-dasharray="3 3"/>'+
      text(170,134,'Strong trend: RSI can remain above 70',COLORS.text,9,'middle')+text(170,18,'Momentum can stay elevated',COLORS.gold,9,'middle'),
      'Strong trend where overbought momentum persists'
    ),
    confluence: () => shell(
      ['STRUCTURE','LEVEL','CANDLE','OSCILLATOR'].map((v,i)=>{
        const x=12+i*82, c=[COLORS.blue,COLORS.gold,COLORS.up,COLORS.down][i];
        return '<rect x="'+x+'" y="54" width="70" height="48" rx="6" fill="'+c+'" fill-opacity=".15" stroke="'+c+'"/>'+text(x+35,82,v,c,8,'middle')+(i<3?text(x+77,82,'+',COLORS.text,14,'middle'):'');
      }).join('')+text(170,32,'All votes aligned?',COLORS.text,11,'middle')+text(170,132,'If they disagree: skip the trade',COLORS.gold,10,'middle'),
      'Confluence sequence combining structure level candle and oscillator'
    )
  };

  const lessons = {
    16: [
      ['DRAWING TRENDLINES THAT MEAN SOMETHING','trendline','Connect higher lows in an uptrend or lower highs in a downtrend. Two points draw the line; a third respectful touch adds confirmation.'],
      ['CHANNELS: THE TREND WITH WALLS','channel','A parallel channel frames the trend: the lower wall can act as support and the upper wall as a possible target. A wall break is information, not an automatic trade.'],
      ['A BROKEN TRENDLINE IS A WARNING, NOT A VERDICT','trendBreak','A trendline break warns that trend pace may have changed. Confirm with swing structure before calling a reversal.']
    ],
    17: [
      ['THE CLASSIC REVERSAL SHAPES','doubleTop','A double top shows two failed highs; the mirror double bottom shows two failed lows. The shape is only a candidate until its confirmation level breaks.'],
      ['NECKLINES, CONFIRMATION AND TARGETS','measuredMove','The neckline is the confirmation line. After a break, the pattern height can be projected as an illustrative measured target; invalidation belongs beyond the pattern extreme.'],
      ["CONTEXT DECIDES THE PATTERN'S WORTH",'context','A reversal pattern needs context: a prior move, a meaningful higher-timeframe level and evidence such as a sweep. A shape in the middle of nowhere is weak evidence.']
    ],
    18: [
      ['FLAGS, PENNANTS AND THE IMPULSE RULE','flag','A flag is a brief counter-trend pause after a strong impulse. The flagpole measures the prior move; the break in the impulse direction is the continuation scenario, not a guarantee.'],
      ['TRIANGLES AND RECTANGLES: THE BILATERAL FAMILY','triangles','An ascending triangle has flat resistance and rising lows. Other bilateral ranges can break either way, so prepare both scenarios rather than predicting direction.'],
      ['TRADING THE BREAK PROPERLY','fakeBreak','A valid break should hold outside the pattern or retest it. A fast return inside is a failed breakout and can trap breakout traders.']
    ],
    19: [
      ['WHAT A MOVING AVERAGE ACTUALLY IS','averages','An SMA weights each close equally; an EMA gives more weight to recent closes and usually reacts faster. Both lag because they summarize past prices.'],
      ['THE STACK AND THE CROSS','stack','A bullish 20/50/200 stack means the shorter average is above the longer averages and they slope upward. A crossover is confirmation, not a standalone entry command.'],
      ['AVERAGES AS DYNAMIC LEVELS','dynamic','In a healthy trend, price may pull back toward the 20 or 50 average. In a range, flat averages are crossed repeatedly and produce whipsaws.']
    ],
    20: [
      ['WHAT OSCILLATORS MEASURE','oscillator','RSI is bounded from 0 to 100; MACD compares moving averages; Stochastic compares the close with a recent range. These describe momentum, not future certainty.'],
      ['DIVERGENCE: THE EARLY WARNING','divergence','Bearish divergence occurs when price makes a higher high while the oscillator makes a lower high. It is a warning to seek structure confirmation, not an entry by itself.'],
      ['OVERBOUGHT IS NOT A SELL SIGNAL','trendStrength','Overbought can mean strong buying. In a powerful trend, RSI may remain elevated; do not fade it without location and confirmation.'],
      ['CONFLUENCE OR NOTHING','confluence','Use the oscillator as one vote alongside structure, location and a candle trigger. If the evidence conflicts, stand aside.']
    ]
  };

  const normalize = value => String(value || '').replace(/[📐🚇⚠️🔁🎯📍🚩🔺🧮〰️🥞🧲📈⚡🔥🧩]/g,'').replace(/\s+/g,' ').trim().toUpperCase();
  const expected = new Map();
  Object.keys(lessons).forEach(id => lessons[id].forEach(item => expected.set(id+'|'+normalize(item[0]),item)));

  function mount(id) {
    const lessonId = Number(id);
    const plans = lessons[lessonId];
    if (!plans) return 0;
    const host = document.getElementById('lbody');
    if (!host) return 0;
    // Replace only generated generic visual cards; lesson copy and quiz remain untouched.
    host.querySelectorAll('.fta-academy-visual,.fta-vl').forEach(node => node.remove());
    const headings = Array.from(host.querySelectorAll('h3'));
    let inserted = 0;
    plans.forEach(([heading,type,caption]) => {
      const target = headings.find(node => normalize(node.textContent) === normalize(heading));
      if (!target) return;
      const card = document.createElement('section');
      card.className = 'fta-exact-lesson-visual';
      card.setAttribute('aria-label','Lesson '+lessonId+' section illustration: '+heading);
      const title = document.createElement('h4');
      title.textContent = heading;
      const graphic = document.createElement('div');
      graphic.className = 'fta-exact-lesson-art';
      graphic.innerHTML = art[type]();
      const note = document.createElement('p');
      note.textContent = caption+' Educational schematic only — not live market data, a trading signal or a promise of results.';
      card.append(title,graphic,note);
      let next = target.nextElementSibling;
      while (next && next.tagName !== 'H3') next = next.nextElementSibling;
      host.insertBefore(card,next || null);
      inserted++;
    });
    return inserted;
  }

  const style = document.createElement('style');
  style.id = 'fta-exact-lesson-visual-css';
  style.textContent = '.fta-exact-lesson-visual{margin:14px 0 20px;padding:13px;border:1px solid var(--line,#33415a);border-radius:13px;background:#172638;color:#f2f5f9}.fta-exact-lesson-visual h4{font-size:14px;line-height:1.4;margin:0 0 9px;color:#f4c76b}.fta-exact-lesson-art{background:#101c2b;border-radius:9px;padding:5px}.fta-exact-lesson-art svg{display:block;width:100%;height:auto}.fta-exact-lesson-visual p{font-size:12px;line-height:1.55;color:#dbe4f0;margin:8px 0 0}';
  document.head.appendChild(style);

  // Run after the existing lesson opener and its legacy visual renderer.
  if (typeof window.openLesson === 'function' && !window.openLesson.__ftaExact16to20) {
    const previous = window.openLesson;
    const wrapped = function (id) {
      const result = previous.apply(this,arguments);
      mount(id);
      return result;
    };
    wrapped.__ftaExact16to20 = true;
    window.openLesson = wrapped;
  }

  window.FTALessonVisuals16to20 = {
    version: '1.0.0',
    lessons: lessons,
    mount: mount,
    hasExactMapping: (id,heading) => expected.has(Number(id)+'|'+normalize(heading)),
    renderers: Object.keys(art)
  };
})();