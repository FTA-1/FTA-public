const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'lesson-visuals-61-65.js'),'utf8');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
function api(){
 const window={};
 const document={createElement:()=>({}),head:{appendChild(){}},getElementById:()=>null};
 vm.runInNewContext(source,{window,document,Map,Number,String,Array,Object});
 return window.FTALessonVisuals61to65;
}
test('Lessons 61–65 map all published curriculum sections to relevant diagrams',()=>{
 const a=api();
 const expected={
 61:['BEYOND WIN RATE: MAE AND MFE','TAGGING FOR DEEP ANALYSIS','THE EQUITY CURVE AUDIT'],
 62:['TRADING IS A BUSINESS, NOT A HOBBY','THE AUDIT TRAIL AS LEGAL SHIELD','WRITE-OFFS AND EXPENSES'],
 63:['THE GURU TRAP','BUILDING A RESEARCH LAB','STAYING HUMBLE IN THE FACE OF THE MARKET'],
 64:['THE PHYSICAL ENVIRONMENT','REDUNDANCY IS SURVIVAL','THE MOBILE FALLACY'],
 65:['THE LONELINESS OF THE JOB','PROP FIRMS AND OUTSIDE CAPITAL','BECOMING THE MENTOR']
 };
 for(const [id,headings] of Object.entries(expected)){
  assert.equal(a.lessons[id].length,headings.length,'Lesson '+id+' section count');
  for(const heading of headings){
   assert.ok(a.lessons[id].some(row=>row[0]===heading),'Missing mapping '+id+' '+heading);
   assert.ok(index.includes(heading),'Heading absent from curriculum: '+heading);
  }
 }
});
test('Lesson 65 Content Coming Soon placeholder deliberately has no diagram',()=>{
 const a=api();
 assert.equal(a.lessons[65].length,3);
 assert.ok(!a.lessons[65].some(row=>row[0].includes('CONTENT COMING SOON')));
 assert.match(index,/CONTENT COMING SOON/);
});
test('Every Lesson 61–65 mapping uses a registered renderer',()=>{
 const a=api(),known=new Set(a.renderers);
 for(const [id,rows] of Object.entries(a.lessons))for(const row of rows)assert.ok(known.has(row[1]),'Unknown renderer '+row[1]+' for lesson '+id);
});
test('Lesson 61–65 module loads after Lesson 56–60 module',()=>{
 const p=index.indexOf('<script src="./lesson-visuals-56-60.js" defer></script>');
 const n=index.indexOf('<script src="./lesson-visuals-61-65.js" defer></script>');
 assert.ok(p>=0&&n>p);
 assert.match(source,/not live data/);
});