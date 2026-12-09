/* FTA SMC Visual Examples + Practice Chart Lab v1 — offline, educational only */
(function(){
'use strict';
const concepts={
structure:{name:'Market structure',desc:'A trend is a sequence of meaningful swing highs and lows. In this bullish example, higher highs (HH) and higher lows (HL) show upward structure. One candle alone does not define a trend.',tag:'HH / HL',bars:[48,42,50,38,56,44,63,49,70,55,77,61]},
bos:{name:'Break of Structure (BOS)',desc:'A bullish BOS is a decisive break above a prior meaningful swing high in the context of an existing bullish structure. Look for a candle close and context; a wick alone can be a false break.',tag:'Close beyond swing',bars:[62,54,67,48,61,52,69,57,82,70,88,74]},
choch:{name:'Change of Character (CHoCH)',desc:'A CHoCH is an early warning that the previous sequence may be changing. This bearish illustration breaks a prior higher low. It is not proof of a full reversal; wait for context and confirmation.',tag:'First structural warning',bars:[34,42,30,49,38,57,45,62,50,37,44,25]},
sweep:{name:'Liquidity sweep',desc:'Price trades beyond an obvious prior high or low, then returns back inside. This can trap breakout traders, but not every wick is a meaningful sweep. Location and the close matter.',tag:'Run → reject → return',bars:[57,49,63,50,66,54,69,88,62,51,59,47]},
ob:{name:'Order block',desc:'An order block is commonly taught as the last opposing candle before a strong displacement that breaks structure. The highlighted candle is a study area, not an automatic entry zone.',tag:'Origin of displacement',bars:[67,59,64,54,61,43,76,84,72,91,80,96]},
fvg:{name:'Fair Value Gap (FVG)',desc:'A bullish three-candle FVG is the gap between candle 1 high and candle 3 low when candle 3 low is above candle 1 high. Price may revisit the area, but filling an FVG is not guaranteed.',tag:'Three-candle imbalance',bars:[65,57,61,52,70,83,78,92,84,98,88,104]}
};
const challenges=[
{q:'Price makes higher highs and higher lows. What is the simplest structural reading?',a:['Bullish structure','Bearish structure','Confirmed reversal'],correct:0,why:'Higher highs and higher lows describe bullish swing structure. It does not guarantee the next move.'},
{q:'In an established uptrend, price closes above a meaningful prior swing high. This is most commonly called:',a:['Bearish CHoCH','Bullish BOS','Liquidity sweep'],correct:1,why:'A close beyond the prior swing high supports a bullish BOS interpretation. Context and candle quality still matter.'},
{q:'Price wicks above equal highs but closes back below them. What should you investigate?',a:['Possible buy-side liquidity sweep','Guaranteed bullish breakout','A confirmed order block'],correct:0,why:'A run above obvious highs followed by rejection can be a liquidity sweep. Wait for follow-through; the wick alone is not a trade signal.'},
{q:'A strong bullish displacement follows the final bearish candle. That prior candle may be studied as:',a:['An order block','A guaranteed support level','A session gap'],correct:0,why:'The last opposing candle before displacement is often labelled an order block. It is an area for analysis, not an automatic entry.'},
{q:'Candle 3 low is above candle 1 high in a bullish three-candle sequence. What may be present?',a:['A bullish FVG','A bearish BOS','A confirmed market bottom'],correct:0,why:'That non-overlap between candle 1 high and candle 3 low forms the common bullish FVG definition.'}
];
let current='structure',round=0,score=0,answered=false;
const $=id=>document.getElementById(id);
function chart(type){
 const d=concepts[type],vals=d.bars,min=Math.min(...vals)-10,max=Math.max(...vals)+10;
 const y=v=>18+(max-v)/(max-min)*112;
 let out='<svg viewBox="0 0 340 160" role="img" aria-label="'+d.name+' educational candlestick diagram"><path d="M10 130H330 M10 90H330 M10 50H330" stroke="#53647a" stroke-dasharray="3 4" opacity=".5"/>';
 vals.forEach((v,i)=>{const prev=i?vals[i-1]:v-4,up=v>=prev,x=18+i*26,top=y(Math.max(v,prev)),bottom=y(Math.min(v,prev)),wickTop=Math.max(8,top-9),wickBottom=Math.min(140,bottom+9);out+='<line x1="'+(x+7)+'" y1="'+wickTop+'" x2="'+(x+7)+'" y2="'+wickBottom+'" stroke="'+(up?'#43c59e':'#e28b78')+'" stroke-width="2"/><rect x="'+x+'" y="'+top+'" width="14" height="'+Math.max(5,bottom-top)+'" rx="1" fill="'+(up?'#43c59e':'#e28b78')+'"/>'});
 if(type==='bos')out+='<path d="M12 72H326" stroke="#f4c76b" stroke-dasharray="5 4"/><text x="318" y="66" text-anchor="end" fill="#f4c76b" font-size="10">Prior swing high</text>';
 if(type==='sweep')out+='<path d="M12 36H326" stroke="#f4c76b" stroke-dasharray="5 4"/><text x="318" y="29" text-anchor="end" fill="#f4c76b" font-size="10">Equal highs / liquidity</text>';
 if(type==='ob')out+='<rect x="105" y="72" width="24" height="35" rx="3" fill="#f4c76b" opacity=".22" stroke="#f4c76b"/><text x="139" y="101" fill="#f4c76b" font-size="10">Study area</text>';
 if(type==='fvg')out+='<rect x="146" y="57" width="28" height="25" fill="#7ba7ff" opacity=".22" stroke="#7ba7ff"/><text x="180" y="72" fill="#a9c7ff" font-size="10">Gap</text>';
 if(type==='choch')out+='<path d="M12 74H326" stroke="#f4c76b" stroke-dasharray="5 4"/><text x="318" y="68" text-anchor="end" fill="#f4c76b" font-size="10">Prior higher low</text>';
 if(type==='structure')out+='<g fill="#a9c7ff" font-size="10"><text x="54" y="25">HL</text><text x="105" y="17">HH</text><text x="157" y="33">HL</text><text x="210" y="11">HH</text></g>';
 return out+'<text x="326" y="153" text-anchor="end" fill="#aab9c5" font-size="9">Illustrative price path →</text></svg>';
}
function renderConcept(){
 const d=concepts[current];$('fta-svctitle').textContent=d.name;$('fta-svctag').textContent=d.tag;$('fta-svcdesc').textContent=d.desc;$('fta-svcart').innerHTML=chart(current);
}
function renderChallenge(){
 const c=challenges[round%challenges.length];answered=false;$('fta-labcount').textContent='Challenge '+(round+1)+' of '+challenges.length+' • Score '+score;
 $('fta-labq').textContent=c.q;$('fta-labopts').innerHTML='';
 c.a.forEach((a,i)=>{const b=document.createElement('button');b.type='button';b.className='fta-labopt';b.textContent=String.fromCharCode(65+i)+'. '+a;b.addEventListener('click',()=>answer(i));$('fta-labopts').appendChild(b)});
 $('fta-labfeedback').textContent='';$('fta-labfeedback').className='fta-labfeedback';$('fta-labnext').textContent=round===challenges.length-1?'Restart practice':'Next challenge';
}
function answer(i){
 if(answered)return;answered=true;const c=challenges[round%challenges.length],buttons=$('fta-labopts').children;
 Array.from(buttons).forEach((b,n)=>{b.disabled=true;if(n===c.correct)b.classList.add('good');else if(n===i)b.classList.add('bad')});
 if(i===c.correct)score++;
 $('fta-labcount').textContent='Challenge '+(round+1)+' of '+challenges.length+' • Score '+score;
 $('fta-labfeedback').textContent=(i===c.correct?'Correct. ':'Not quite. ')+c.why;$('fta-labfeedback').classList.add('show');
}
function next(){round++;if(round>=challenges.length){round=0;score=0;}renderChallenge()}
function openLab(){
 const screen=$('s-practice');if(!screen)return;
 document.querySelectorAll('.screen').forEach(x=>x.classList.remove('on'));screen.classList.add('on');
 document.querySelectorAll('.nitem').forEach(x=>x.classList.remove('on'));$('n-academy').classList.add('on');window.scrollTo(0,0);
}
function init(){
 if(!$('s-academy')||$('fta-practice-launch'))return;
 const style=document.createElement('style');style.id='fta-practice-css';style.textContent='.fta-launch{margin:12px 16px;padding:15px;border:1px solid #49658a;border-radius:14px;background:linear-gradient(120deg,#1b3550,#202c40);display:flex;align-items:center;gap:12px;cursor:pointer}.fta-launch strong{display:block;font-size:15px}.fta-launch small{display:block;color:#b9c9da;margin-top:4px;line-height:1.4}.fta-practice{padding:14px 16px 100px}.fta-panel{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;margin:12px 0}.fta-practice h2{font-size:20px;margin:10px 0}.fta-practice h3{font-size:16px;margin:6px 0}.fta-practice p{font-size:13px;line-height:1.55;color:#c4d0de}.fta-practice select{width:100%;padding:12px;border-radius:9px;background:#172638;color:#fff;border:1px solid var(--line);font-size:15px}.fta-svcart{margin:12px 0;padding:8px;background:#101c2b;border-radius:10px}.fta-svcart svg{display:block;width:100%;height:auto}.fta-svctag{display:inline-block;color:#f4c76b;font-size:11px;font-weight:700;margin:5px 0}.fta-labopt{display:block;width:100%;text-align:left;margin:8px 0;padding:12px;border-radius:10px;background:transparent;border:1px solid var(--line);color:var(--txt);font:inherit;font-size:13px}.fta-labopt:disabled{opacity:1}.fta-labopt.good{border-color:#43c59e;background:#173b35}.fta-labopt.bad{border-color:#e28b78;background:#412b2a}.fta-labfeedback{display:none;padding:11px;border-radius:9px;background:#173b35;font-size:13px;line-height:1.5;margin-top:10px}.fta-labfeedback.show{display:block}.fta-practice .fta-back{width:100%;padding:12px;border:1px solid var(--line);border-radius:25px;background:transparent;color:#a9c7ff;font-weight:700}';document.head.appendChild(style);
 const launch=document.createElement('button');launch.type='button';launch.id='fta-practice-launch';launch.className='fta-launch';launch.innerHTML='<span style="font-size:27px">📈</span><span><strong>SMC Visual Studio + Practice Chart Lab</strong><small>Explore 6 SMC concepts and test your chart-reading knowledge</small></span><span>→</span>';launch.addEventListener('click',openLab);$('s-academy').insertBefore(launch,$('tabs'));
 const screen=document.createElement('section');screen.id='s-practice';screen.className='screen fta-practice';screen.innerHTML='<button class="fta-back" type="button">← Back to Academy</button><h2>📈 SMC Visual Studio</h2><p>Explore simplified examples of common Smart Money Concepts. Diagrams are illustrative, not live market data.</p><div class="fta-panel"><label for="fta-svcselect">Choose a concept</label><select id="fta-svcselect"><option value="structure">Market structure</option><option value="bos">Break of Structure (BOS)</option><option value="choch">Change of Character (CHoCH)</option><option value="sweep">Liquidity sweep</option><option value="ob">Order block</option><option value="fvg">Fair Value Gap (FVG)</option></select><div class="fta-svctag" id="fta-svctag"></div><h3 id="fta-svctitle"></h3><div class="fta-svcart" id="fta-svcart"></div><p id="fta-svcdesc"></p></div><h2>🧠 Practice Chart Lab</h2><p>Read each scenario and choose the best educational interpretation. No account, live feed or trading execution is connected.</p><div class="fta-panel"><div id="fta-labcount" class="fta-svctag"></div><h3 id="fta-labq"></h3><div id="fta-labopts"></div><div id="fta-labfeedback" class="fta-labfeedback" aria-live="polite"></div><button class="btn blue" id="fta-labnext" type="button">Next challenge</button></div><p>Educational practice only. SMC terminology is interpreted differently by traders; these examples are simplified and are not trading signals or financial advice.</p>';
 $('s-academy').parentNode.insertBefore(screen,$('s-academy').nextSibling);
 screen.querySelector('.fta-back').addEventListener('click',()=>go('academy'));
 $('fta-svcselect').addEventListener('change',e=>{current=e.target.value;renderConcept()});
 $('fta-labnext').addEventListener('click',next);
 renderConcept();renderChallenge();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.FTASMCPractice={version:'1.0.0',concepts:Object.keys(concepts).length,challenges:challenges.length};
})();