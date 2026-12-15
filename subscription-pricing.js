/* Localized Google Play pricing and introductory-offer display.
 * Read-only display layer: the existing verified purchase flow is unchanged.
 */
(function(){
 'use strict';
 if(window.FTASubscriptionPricing)return;
 const IDS={pro:'pro_monthly',ult:'ultimate_monthly',life:'lifetime_pro'};
 const FALLBACK='Local price shown by Google Play';
 function money(amount,locale){
  if(!amount||!amount.currency||amount.value===undefined)return 'Price unavailable';
  const value=Number(amount.value);
  if(!Number.isFinite(value))return 'Price unavailable';
  try{return new Intl.NumberFormat(locale||'en-ZA',{style:'currency',currency:amount.currency}).format(value);}
  catch(e){return String(amount.value)+' '+amount.currency;}
 }
 function period(value){
  const match=/^P(\d+)(D|W|M|Y)$/.exec(String(value||''));
  if(!match)return {unit:'billing period',count:1};
  const count=Number(match[1]);
  const units={D:'day',W:'week',M:'month',Y:'year'};
  return {unit:units[match[2]],count:count};
 }
 function plural(value,count){return value+(count===1?'':'s');}
 function formatItem(detail,kind,locale){
  if(!detail||!detail.price)return 'Price unavailable in Google Play';
  const regular=money(detail.price,locale);
  if(kind==='one-time')return regular+' • one-time purchase';
  const basePeriod=period(detail.subscriptionPeriod||'P1M');
  const intro=detail.introductoryPrice;
  const cycles=Number(detail.introductoryPriceCycles||0);
  if(intro&&cycles>0){
   const introPeriod=period(detail.introductoryPricePeriod||detail.subscriptionPeriod||'P1M');
   const introMoney=money(intro,locale);
   const baseValue=Number(detail.price.value),introValue=Number(intro.value);
   const discount=baseValue>0&&Number.isFinite(introValue)?Math.round((1-introValue/baseValue)*100):0;
   const label=discount>0?discount+'% launch offer':'Introductory offer';
   const total=introPeriod.count*cycles;
   const duration=plural(introPeriod.unit,total);
   const per=introPeriod.count===1?introPeriod.unit:introPeriod.count+' '+plural(introPeriod.unit,introPeriod.count);
   const basePer=basePeriod.count===1?basePeriod.unit:basePeriod.count+' '+plural(basePeriod.unit,basePeriod.count);
   return label+'\n'+introMoney+' / '+per+' for '+total+' '+duration+'\nThen '+regular+' / '+basePer;
  }
  const basePer=basePeriod.count===1?basePeriod.unit:basePeriod.count+' '+plural(basePeriod.unit,basePeriod.count);
  return regular+' / '+basePer;
 }
 function nodeFor(plan){
  const card=document.getElementById(plan==='pro'?'p_pro':plan==='ult'?'p_ult':'p_life');
  return card&&card.querySelector('.price');
 }
 function setPrice(plan,value){
  const node=nodeFor(plan);if(!node)return;
  node.textContent=value;
  node.style.whiteSpace='pre-line';
  node.style.lineHeight='1.45';
 }
 function disclosure(message){
  const screen=document.getElementById('s-plans');
  if(!screen)return;
  let note=document.getElementById('fta-play-price-disclosure');
  if(!note){
   note=document.createElement('p');
   note.id='fta-play-price-disclosure';
   note.className='fta-play-price-disclosure';
   const button=screen.querySelector('button.btn.blue');
   if(button)screen.insertBefore(note,button);else screen.appendChild(note);
  }
  note.textContent=message;
 }
 function renderDetails(details,locale){
  const map=new Map((details||[]).map(item=>[item.itemId,item]));
  setPrice('pro',map.has(IDS.pro)?formatItem(map.get(IDS.pro),'subscription',locale):'Price unavailable in Google Play');
  setPrice('ult',map.has(IDS.ult)?formatItem(map.get(IDS.ult),'subscription',locale):'Price unavailable in Google Play');
  setPrice('life',map.has(IDS.life)?formatItem(map.get(IDS.life),'one-time',locale):'Price unavailable in Google Play');
  const eligible=['pro','ult'].map(k=>map.get(IDS[k])).filter(Boolean);
  const active=eligible.filter(d=>d.introductoryPrice&&Number(d.introductoryPriceCycles)>0);
  if(active.length){
   const names=active.map(d=>d.itemId===IDS.pro?'Pro':'Ultimate').join(' and ');
   const allHalf=active.every(d=>{
    const base=Number(d.price&&d.price.value),intro=Number(d.introductoryPrice&&d.introductoryPrice.value);
    return base>0&&Math.round((1-intro/base)*100)===50;
   });
   const cycles=active.every(d=>Number(d.introductoryPriceCycles)===3&&String(d.introductoryPricePeriod||d.subscriptionPeriod)==='P1M');
   const offer=allHalf&&cycles?'50% off for the first three monthly payments':'an introductory price for the displayed billing periods';
   disclosure('Eligible new subscribers: '+names+' has '+offer+'. After the introductory period, the normal monthly price applies and renews automatically until cancelled. Manage or cancel in Google Play → Payments & subscriptions → Subscriptions.');
  }else{
   disclosure('Prices are localized by Google Play. Check the checkout screen for the final price and billing terms. Subscriptions renew automatically until cancelled; manage them in Google Play → Payments & subscriptions → Subscriptions.');
  }
 }
 let pending=null;
 async function refresh(){
  if(pending)return pending;
  pending=(async function(){
   if(typeof window.getDigitalGoodsService!=='function'){
    setPrice('pro',FALLBACK);setPrice('ult',FALLBACK);setPrice('life',FALLBACK);
    disclosure('Open the Android app to see your local Google Play prices and purchase options.');
    return false;
   }
   try{
    const service=await window.getDigitalGoodsService('https://play.google.com/billing');
    const details=await service.getDetails([IDS.pro,IDS.ult,IDS.life]);
    renderDetails(details, navigator.language||'en-ZA');
    return true;
   }catch(error){
    setPrice('pro','Price unavailable — check Google Play checkout');
    setPrice('ult','Price unavailable — check Google Play checkout');
    setPrice('life','Price unavailable — check Google Play checkout');
    disclosure('Google Play pricing could not be loaded. Please try again before purchasing.');
    return false;
   }
  })();
  try{return await pending;}finally{pending=null;}
 }
 if(typeof window.go==='function'&&!window.go.__ftaLocalizedPrices){
  const original=window.go;
  const wrapped=function(screen){
   const result=original.apply(this,arguments);
   if(screen==='plans')refresh();
   return result;
  };
  wrapped.__ftaLocalizedPrices=true;
  window.go=wrapped;
 }
 const style=document.createElement('style');
 style.id='fta-play-price-disclosure-css';
 style.textContent='.fta-play-price-disclosure{margin:10px 16px 14px;padding:12px;border:1px solid var(--line,#33415a);border-radius:10px;background:#172638;color:#dbe4f0;font-size:12px;line-height:1.5}';
 document.head.appendChild(style);
 window.FTASubscriptionPricing={version:'1.0.0',money:money,period:period,formatItem:formatItem,renderDetails:renderDetails,refresh:refresh};
 refresh();
})();