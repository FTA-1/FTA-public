const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'lesson-visuals-56-60.js'),'utf8');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
function api(){
 const window={};
 const document={createElement:()=>({}),head:{appendChild(){}},getElementById:()=>null};
 vm.runInNewContext(source,{window,document,Map,Number,String,Array,Object});
 return window.FTALessonVisuals56to60;
}
test('Lessons 56–60 map every actual curriculum section to a relevant diagram',()=>{
 const a=api();
 const expected={
 56:['THE KELLY CRITERION','ASYMMETRIC COMPOUNDING','SCALING IN VS. SCALING OUT','THE DANGER OF MARTINGALE'],
 57:['WHY AUTOMATE?','THE TOOLS: MQL5 AND PYTHON','THE BACKTESTING TRAP IN ALGOS','THE HYBRID APPROACH'],
 58:['SMC, ICT, AND ALTERNATIVE CONCEPTS','FAIR VALUE GAPS (FVG) AND IMBALANCES','THE LIQUIDITY SWEEP','KEEPING IT IN PERSPECTIVE'],
 59:['THE MACRO THESIS','POSITION SIZING FOR THE LONG HAUL','ROLLING AND SCALING MACRO PORTFOLIOS','THE PATIENCE OF A SNIPER'],
 60:['THE PSYCHOLOGICAL CHASM','THE MICRO-LIVE PROTOCOL','LEANING ON YOUR AUTOMATION','SCALING UP: THE RULE OF 3']
 };
 for(const [id,headings] of Object.entries(expected)){
  assert.equal(a.lessons[id].length,headings.length,'Lesson '+id+' section count');
  for(const heading of headings){
   assert.ok(a.lessons[id].some(row=>row[0]===heading),'Missing mapping '+id+' '+heading);
   assert.ok(index.includes(heading),'Heading absent from curriculum: '+heading);
  }
 }
});
test('Every Lesson 56–60 mapping uses a registered renderer',()=>{
 const a=api(),known=new Set(a.renderers);
 for(const [id,rows] of Object.entries(a.lessons))for(const row of rows)assert.ok(known.has(row[1]),'Unknown renderer '+row[1]+' for lesson '+id);
});
test('Lesson 56–60 script loads after Lesson 51–55 script',()=>{
 const p=index.indexOf('<script src="./lesson-visuals-51-55.js" defer></script>');
 const n=index.indexOf('<script src="./lesson-visuals-56-60.js" defer></script>');
 assert.ok(p>=0&&n>p);
 assert.match(source,/not live data/);
});