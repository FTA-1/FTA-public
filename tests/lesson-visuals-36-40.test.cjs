const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'lesson-visuals-36-40.js'),'utf8');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
function api(){
 const window={};
 const document={createElement:()=>({}),head:{appendChild(){}},getElementById:()=>null};
 vm.runInNewContext(source,{window,document,Map,Number,String,Array,Object});
 return window.FTALessonVisuals36to40;
}
test('Lessons 36–40 map every real curriculum section to a relevant diagram',()=>{
 const a=api();
 const expected={
 36:['BACKTESTING WITHOUT LYING TO YOURSELF','WHAT A HUNDRED TRADES TELL YOU','FORWARD TESTING: WHERE REALITY MOVES IN'],
 37:['A CONTRACT WITH YOURSELF','THE REQUIRED SECTIONS','A LIVING DOCUMENT'],
 38:['WHY ROUTINE BEATS MOTIVATION','THE SESSION MAP, APPLIED','THE DAILY CHECKLIST','OVERPRESENCE IS A LEAK'],
 39:['THE ENTRY CHECKLIST','INVALIDATION BEFORE AMBITION','KNOW THE EXIT BEFORE THE ENTRY','THE IMPULSE TAX'],
 40:['MANAGEMENT IS PRE-WRITTEN','PARTIALS AND BREAK-EVEN','TRAILING AND RUNNERS','NEVER FEED A LOSER']
 };
 for(const [id,headings] of Object.entries(expected)){
  assert.equal(a.lessons[id].length,headings.length,'Lesson '+id+' section count');
  for(const heading of headings){
   assert.ok(a.lessons[id].some(row=>row[0]===heading),'Missing mapping '+id+' '+heading);
   assert.ok(index.includes(heading),'Heading absent from curriculum: '+heading);
  }
 }
});
test('Every Lesson 36–40 visual uses a registered renderer',()=>{
 const a=api(),known=new Set(a.renderers);
 for(const [id,rows] of Object.entries(a.lessons))for(const row of rows)assert.ok(known.has(row[1]),'Unknown renderer '+row[1]+' for lesson '+id);
});
test('Lesson 36–40 module loads after Lesson 31–35 module',()=>{
 const p=index.indexOf('<script src="./lesson-visuals-31-35.js" defer></script>');
 const n=index.indexOf('<script src="./lesson-visuals-36-40.js" defer></script>');
 assert.ok(p>=0&&n>p);
 assert.match(source,/not live market data/);
});