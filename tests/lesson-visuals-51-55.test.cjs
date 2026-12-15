const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'lesson-visuals-51-55.js'),'utf8');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
function api(){
 const window={};
 const document={createElement:()=>({}),head:{appendChild(){}},getElementById:()=>null};
 vm.runInNewContext(source,{window,document,Map,Number,String,Array,Object});
 return window.FTALessonVisuals51to55;
}
test('Lessons 51–55 map every actual curriculum section to a relevant diagram',()=>{
 const a=api();
 const expected={
 51:['VOLUME AT PRICE VS. VOLUME AT TIME','POINT OF CONTROL AND VALUE AREA','HOW INSTITUTIONS USE THE PROFILE','PROFILE AND YOUR SETUP FORMULA'],
 52:['THE COMPOSITE OPERATOR','THE FOUR MARKET PHASES','SPRINGS AND UPTHRUSTS','VOLUME CONFIRMS THE FOOTPRINT'],
 53:['SUPPLY, DEMAND, AND IMBALANCE','ANATOMY OF A ZONE','FRESH VS. TESTED ZONES','CONFLUENCE WITH MARKET STRUCTURE'],
 54:['THE MACRO WEB','BONDS LEAD EVERYTHING','RISK-ON VS. RISK-OFF','THE COMMODITY CURRENCIES'],
 55:['PORTFOLIO HEAT','THE CORRELATION MATRIX','HEDGING VS. REDUCING','VALUE AT RISK (VAR)']
 };
 for(const [id,headings] of Object.entries(expected)){
  assert.equal(a.lessons[id].length,headings.length,'Lesson '+id+' section count');
  for(const heading of headings){
   assert.ok(a.lessons[id].some(row=>row[0]===heading),'Missing mapping '+id+' '+heading);
   assert.ok(index.includes(heading),'Heading absent from curriculum: '+heading);
  }
 }
});
test('Every Lesson 51–55 mapping references a registered renderer',()=>{
 const a=api(),known=new Set(a.renderers);
 for(const [id,rows] of Object.entries(a.lessons))for(const row of rows)assert.ok(known.has(row[1]),'Unknown renderer '+row[1]+' for lesson '+id);
});
test('Lesson 51–55 module loads after Lesson 46–50 module',()=>{
 const p=index.indexOf('<script src="./lesson-visuals-46-50.js" defer></script>');
 const n=index.indexOf('<script src="./lesson-visuals-51-55.js" defer></script>');
 assert.ok(p>=0&&n>p);
 assert.match(source,/not live market data/);
});