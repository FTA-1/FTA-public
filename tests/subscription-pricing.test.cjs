const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'subscription-pricing.js'),'utf8');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
function api(){
 const window={};
 const document={createElement:()=>({style:{}}),head:{appendChild(){}},getElementById:()=>null};
 const context={window,document,navigator:{language:'en-ZA'},Map,Number,String,Object,Intl};
 vm.runInNewContext(source,context);
 return window.FTASubscriptionPricing;
}
test('Formats a three-cycle 50% monthly introductory offer and its renewal price',()=>{
 const a=api();
 const text=a.formatItem({
  itemId:'pro_monthly',
  price:{currency:'USD',value:'9.99'},
  subscriptionPeriod:'P1M',
  introductoryPrice:{currency:'USD',value:'4.99'},
  introductoryPricePeriod:'P1M',
  introductoryPriceCycles:3
 },'subscription','en-US');
 assert.match(text,/50% launch offer/);
 assert.match(text,/4\.99/);
 assert.match(text,/3 months/);
 assert.match(text,/Then/);
 assert.match(text,/9\.99/);
});
test('Formats localized ZAR monthly pricing without assuming USD',()=>{
 const a=api();
 const text=a.formatItem({price:{currency:'ZAR',value:'99.99'},subscriptionPeriod:'P1M'},'subscription','en-ZA');
 assert.match(text,/R/);
 assert.match(text,/month/);
});
test('Formats Lifetime as a localized one-time purchase, not a subscription',()=>{
 const a=api();
 const text=a.formatItem({price:{currency:'ZAR',value:'499.99'}},'one-time','en-ZA');
 assert.match(text,/R/);
 assert.match(text,/one-time purchase/);
 assert.doesNotMatch(text,/month/);
});
test('The pricing display loads after lesson visuals and removes hardcoded USD price labels',()=>{
 const p=index.indexOf('<script src="./lesson-visuals-61-65.js" defer></script>');
 const n=index.indexOf('<script src="./subscription-pricing.js" defer></script>');
 assert.ok(p>=0&&n>p);
 assert.doesNotMatch(index,/\$9\.99 \/ Month/);
 assert.doesNotMatch(index,/\$30 \/ Month/);
 assert.doesNotMatch(index,/\$49\.99 One-time/);
 assert.match(index,/data: \{ sku: pid \}/);
});