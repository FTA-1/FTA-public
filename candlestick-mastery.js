/* FTA Candlestick Mastery v1 — original offline-first learning module */
(function(){
'use strict';
const patterns={
anatomy:{name:'Candle anatomy',tag:'Open • High • Low • Close',note:'Every candle shows four prices for its selected timeframe. The body spans open to close; the wicks show the highest and lowest traded prices. A candle colour convention depends on the chart platform.',bars:[{o:42,c:68,h:82,l:28}]},
doji:{name:'Doji',tag:'Small or near-zero body',note:'The open and close are very close together, showing indecision for that period. A doji is not automatically a reversal: its location, the surrounding candles and follow-through matter.',bars:[{o:50,c:52,h:82,l:24}]},
hammer:{name:'Hammer',tag:'Small body • long lower wick',note:'A hammer-shaped candle after a decline can signal rejection of lower prices. The pattern is more meaningful near a relevant support area and with bullish confirmation; the shape alone is not an entry signal.',bars:[{o:70,c:78,h:88,l:18}]},
star:{name:'Shooting star',tag:'Small body • long upper wick',note:'A shooting-star shape after an advance can show rejection of higher prices. Wait for context and bearish follow-through; a similar candle elsewhere may not carry the same meaning.',bars:[{o:38,c:30,h:88,l:18}]},
bullEngulf:{name:'Bullish engulfing',tag:'Bull body engulfs prior bear body',note:'A bullish candle body fully covers the previous bearish candle body. Traders study it after a decline or at a meaningful area. Compare bodies, not just wick extremes, and wait for context.',bars:[{o:72,c:48,h:80,l:40},{o:42,c:82,h:88,l:32}]},
bearEngulf:{name:'Bearish engulfing',tag:'Bear body engulfs prior bull body',note:'A bearish candle body fully covers the previous bullish candle body. It may warn of selling pressure after an advance, but it does not guarantee a reversal.',bars:[{o:38,c:62,h:70,l:30},{o:72,c:28,h:82,l:20}]},
morning:{name:'Morning star',tag:'Three-candle bullish formation',note:'A common teaching model: a strong bearish candle, a small-bodied pause candle, then a strong bullish candle closing well into the first body. It is usually studied after a decline. Gaps are less reliable in continuous FX markets.',bars:[{o:82,c:35,h:88,l:28},{o:38,c:42,h:50,l:30},{o:40,c:78,h:85,l:34}]},
evening:{name:'Evening star',tag:'Three-candle bearish formation',note:'A common teaching model: a strong bullish candle, a small-bodied pause candle, then a strong bearish candle closing well into the first body. It is usually studied after an advance. FX gaps are not required for the basic teaching illustration.',bars:[{o:30,c:76,h:84,l:22},{o:72,c:68,h:82,l:60},{o:68,c:32,h:74,l:24}]},
spinning:{name:'Spinning top',tag:'Small body • upper and lower wicks',note:'A small body with visible wicks on both sides suggests neither side dominated that period. It often signals a pause or uncertainty, not a direction by itself.',bars:[{o:50,c:55,h:86,l:18}]},
marubozu:{name:'Bullish marubozu',tag:'Large body • very small wicks',note:'A long bullish body with little or no wick shows strong buying pressure during that candle. Check where it forms and whether later candles confirm or fade the move.',bars:[{o:28,c:82,h:85,l:25}]}
};
const questions=[
{q:'Which parts of a candle show the highest and lowest prices?',a:['The body','The wicks','The candle colour'],k:1,e:'The upper wick reaches the high and the lower wick reaches the low. The body shows the open-to-close range.'},
{q:'A doji usually tells you:',a:['The market is guaranteed to reverse','Open and close were very close','Buyers controlled the whole candle'],k:1,e:'A doji reflects a near-equal open and close. It indicates indecision, not a guaranteed reversal.'},
{q:'Where is a hammer generally studied?',a:['After an advance','After a decline','Only in sideways markets'],k:1,e:'The hammer is traditionally studied after a decline, especially near a meaningful support area. Confirmation is still needed.'},
{q:'A bullish engulfing pattern has:',a:['A bullish body covering the prior bearish body','Two dojis','A long upper wick only'],k:0,e:'The second, bullish candle body fully engulfs the previous bearish candle body.'},
{q:'A shooting star is more meaningful when it appears:',a:['After a strong advance','In the middle of random chop with no context','Only after a bearish candle'],k:0,e:'The classic interpretation is rejection of higher prices after an advance. Context and follow-through matter.'},
{q:'A morning star is usually taught as a:',a:['Two-candle bearish pattern','Three-candle bullish formation','Single-candle continuation pattern'],k:1,e:'The common model has a bearish candle, a small pause candle, then a strong bullish candle.'},
{q:'What should you do after spotting a candlestick pattern?',a:['Enter immediately every time','Ignore market structure','Check location, trend and confirmation'],k:2,e:'Patterns are context clues. Combine them with structure, levels, risk planning and confirmation rather than treating them as automatic signals.'},
{q:'A spinning top most directly suggests:',a:['Uncertainty or a pause','Guaranteed continuation','A confirmed breakout'],k:0,e:'The small body and two-sided wicks suggest neither buyers nor sellers dominated that period.'}
];
let selected='anatomy',qi=0,score=0,locked=false;
const el=id=>document.getElementById(id);
function svgFor(key){
 const p=patterns[key],bars=p.bars,n=bars.length,slot=260/n;
 let out='<svg viewBox="0 0 320 150" role="img" aria-label="'+p.name+' candlestick illustration"><path d="M12 125H308 M12 85H308 M12 45H308" stroke="#52677c" stroke-dasharray="3 4" opacity=".45"/>';
 bars.forEach((b,i)=>{
  const x=160+(i-(n-1)/2)*slot, y=v=>18+(100-v)*1.08,top=y(Math.max(b.o,b.c)),bottom=y(Math.min(b.o,b.c)),wickTop=y(b.h),wickBottom=y(b.l),bull=b.c>=b.o;
  out+='<line x1="'+x+'" y1="'+wickTop+'" x2="'+x+'" y2="'+wickBottom+'" stroke="'+(bull?'#43c59e':'#e28b78')+'" stroke-width="2.5"/>';
  out+='<rect x="'+(x-17)+'" y="'+top+'" width="34" height="'+Math.max(3,bottom-top)+'" rx="2" fill="'+(bull?'#43c59e':'#e28b78')+'" stroke="'+(bull?'#43c59e':'#e28b78')+'"/>';
 });
 if(key==='anatomy'){
  out+='<g fill="#f4c76b" font-size="10"><text x="205" y="24">High</text><text x="205" y="71">Close</text><text x="205" y="93">Open</text><text x="205" y="133">Low</text></g><g stroke="#f4c76b" stroke-dasharray="2 3"><path d="M190 21H230 M190 68H230 M190 94H230 M190 131H230"/></g>';
 }
 out+='<text x="160" y="145" text-anchor="middle" fill="#aab9c5" font-size="9">Illustrative candle pattern • not live price data</text></svg>';
 return out;
}
function draw(){
 const p=patterns[selected];el('fta-candle-name').textContent=p.name;el('fta-candle-tag').textContent=p.tag;el('fta-candle-note').textContent=p.note;el('fta-candle-art').innerHTML=svgFor(selected);
}
function showQuestion(){
 locked=false;const q=questions[qi];el('fta-candle-qcount').textContent='Question '+(qi+1)+' of '+questions.length+' • Score '+score;el('fta-candle-q').textContent=q.q;el('fta-candle-options').replaceChildren();
 q.a.forEach((a,i)=>{const b=document.createElement('button');b.type='button';b.className='fta-candle-option';b.textContent=String.fromCharCode(65+i)+'. '+a;b.addEventListener('click',()=>choose(i));el('fta-candle-options').appendChild(b)});
 el('fta-candle-feedback').textContent='';el('fta-candle-feedback').className='fta-candle-feedback';el('fta-candle-next').textContent=qi===questions.length-1?'Finish and restart':'Next question';
}
function choose(i){
 if(locked)return;locked=true;const q=questions[qi];Array.from(el('fta-candle-options').children).forEach((b,n)=>{b.disabled=true;if(n===q.k)b.classList.add('correct');else if(n===i)b.classList.add('incorrect')});
 if(i===q.k)score++;el('fta-candle-qcount').textContent='Question '+(qi+1)+' of '+questions.length+' • Score '+score;
 el('fta-candle-feedback').textContent=(i===q.k?'Correct! ':'Not quite. ')+q.e;el('fta-candle-feedback').classList.add('visible');
}
function next(){qi++;if(qi>=questions.length){qi=0;score=0;}showQuestion()}
function init(){
 const screen=el('s-practice');if(!screen||el('fta-candle-module'))return;
 const style=document.createElement('style');style.id='fta-candle-style';style.textContent='.fta-candle-module{margin:18px 0 0;padding:0 0 10px}.fta-candle-module .fta-candle-panel{padding:14px;margin:12px 0;background:var(--card);border:1px solid var(--line);border-radius:14px}.fta-candle-module h2{font-size:20px;margin:16px 0 8px}.fta-candle-module h3{font-size:16px;margin:8px 0}.fta-candle-module p{font-size:13px;line-height:1.55;color:#c4d0de}.fta-candle-module select{width:100%;padding:12px;border-radius:9px;background:#172638;color:#fff;border:1px solid var(--line);font-size:15px}.fta-candle-art{margin:12px 0;padding:8px;background:#101c2b;border-radius:10px}.fta-candle-art svg{display:block;width:100%;height:auto}.fta-candle-tag{display:inline-block;color:#f4c76b;font-size:11px;font-weight:700;margin:5px 0}.fta-candle-option{display:block;width:100%;text-align:left;margin:8px 0;padding:12px;border-radius:10px;background:transparent;border:1px solid var(--line);color:var(--txt);font:inherit;font-size:13px}.fta-candle-option:disabled{opacity:1}.fta-candle-option.correct{border-color:#43c59e;background:#173b35}.fta-candle-option.incorrect{border-color:#e28b78;background:#412b2a}.fta-candle-feedback{display:none;padding:11px;border-radius:9px;background:#173b35;font-size:13px;line-height:1.5;margin-top:10px}.fta-candle-feedback.visible{display:block}';
 document.head.appendChild(style);
 const root=document.createElement('div');root.id='fta-candle-module';root.className='fta-candle-module';root.innerHTML='<h2>🕯️ Candlestick Mastery</h2><p>Learn how to read candle anatomy and common single- and multi-candle formations. These are simplified illustrations, not trade signals.</p><div class="fta-candle-panel"><label for="fta-candle-select">Choose a candlestick lesson</label><select id="fta-candle-select"><option value="anatomy">Candle anatomy</option><option value="doji">Doji</option><option value="hammer">Hammer</option><option value="star">Shooting star</option><option value="bullEngulf">Bullish engulfing</option><option value="bearEngulf">Bearish engulfing</option><option value="morning">Morning star</option><option value="evening">Evening star</option><option value="spinning">Spinning top</option><option value="marubozu">Bullish marubozu</option></select><div class="fta-candle-tag" id="fta-candle-tag"></div><h3 id="fta-candle-name"></h3><div class="fta-candle-art" id="fta-candle-art"></div><p id="fta-candle-note"></p></div><h2>🧠 Candlestick Knowledge Check</h2><p>Answer eight questions and read the explanation after each answer.</p><div class="fta-candle-panel"><div class="fta-candle-tag" id="fta-candle-qcount"></div><h3 id="fta-candle-q"></h3><div id="fta-candle-options"></div><div id="fta-candle-feedback" class="fta-candle-feedback" aria-live="polite"></div><button class="btn blue" id="fta-candle-next" type="button">Next question</button></div><p>Remember: candlestick patterns are context-dependent. Combine them with market structure, key levels and a defined risk plan. Educational content only.</p>';
 screen.appendChild(root);el('fta-candle-select').addEventListener('change',e=>{selected=e.target.value;draw()});el('fta-candle-next').addEventListener('click',next);draw();showQuestion();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.FTACandlestickMastery={version:'1.0.0',lessons:Object.keys(patterns).length,questions:questions.length};
})();