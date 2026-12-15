const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'lesson-visuals-26-30.js'),'utf8');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
function api(){
 const window={};
 const document={createElement:()=>({}),head:{appendChild(){}},getElementById:()=>null};
 vm.runInNewContext(source,{window,document,Map,Number,String,Array,Object});
 return window.FTALessonVisuals26to30;
}
test('Lessons 26–30 map all real curriculum sections to relevant diagrams',()=>{
 const a=api();
 const expected={
 26:['THE INDICATORS THAT MOVE MONEY','EXPECTATIONS ARE THE REAL NUMBER','THE CALENDAR AS A MINEFIELD MAP'],
 27:['WHAT NEWS REALLY DOES TO PRICE','WHY NEWS TRADING IS TWO COIN FLIPS','EVENT RISK, MANAGED'],
 28:['THE HIDDEN WIRES OF THE MARKET','THE DOLLAR SMILE AND YIELDS','COMMODITIES AND COMMODITY CURRENCIES','CORRELATION AS A RISK TOOL'],
 29:['THE RETAIL CROWD IS USUALLY WRONG','THE CONTRARIAN EDGE','WHY RETAIL GETS TRAPPED'],
 30:['THE COT REPORT EXPLAINED','FOLLOWING THE SMART MONEY','HOW TO USE COT IN YOUR TRADING']
 };
 for(const [id,headings] of Object.entries(expected)){
  assert.equal(a.lessons[id].length,headings.length,'Lesson '+id+' section count');
  for(const heading of headings){
   assert.ok(a.lessons[id].some(row=>row[0]===heading),'Missing mapping '+id+' '+heading);
   assert.ok(index.includes(heading),'Heading absent from curriculum: '+heading);
  }
 }
});
test('Every Lesson 26–30 diagram type is registered',()=>{
 const a=api(),known=new Set(a.renderers);
 for(const [id,rows] of Object.entries(a.lessons))for(const row of rows)assert.ok(known.has(row[1]),'Missing renderer '+row[1]+' for '+id);
});
test('Lesson 26–30 script loads after earlier exact visual modules',()=>{
 const p=index.indexOf('<script src="./lesson-visuals-21-25.js" defer></script>');
 const n=index.indexOf('<script src="./lesson-visuals-26-30.js" defer></script>');
 assert.ok(p>=0&&n>p);
 assert.match(source,/not live data/);
});