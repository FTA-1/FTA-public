const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'lesson-visuals-46-50.js'),'utf8');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
function api(){
 const window={};
 const document={createElement:()=>({}),head:{appendChild(){}},getElementById:()=>null};
 vm.runInNewContext(source,{window,document,Map,Number,String,Array,Object});
 return window.FTALessonVisuals46to50;
}
test('Lessons 46–50 map every real curriculum section to a relevant diagram',()=>{
 const a=api();
 const expected={
 46:['THE EMOTIONAL SPECTRUM','THE HALT PROTOCOL','PHYSIOLOGICAL REGULATION','THE EMOTIONAL LOG'],
 47:['THE FEEDBACK LOOP','IDENTIFYING BEHAVIORAL LEAKS','THE HONESTY TEST','THE WEEKLY CONFESSION'],
 48:['PATIENCE AS AN ACTIVE STATE','SITTING ON YOUR HANDS IS A POSITION','DISCIPLINE IS BUILT OFF-SCREEN','THE BOREDOM TRAP'],
 49:['THE ANATOMY OF A DRAWDOWN','HOW TO TRADE OUT OF A HOLE','THE CIRCUIT BREAKER IN PRACTICE','REFRAMING THE LOSS'],
 50:['BEYOND THE RETAIL CHART','THE ORDER BOOK AND LIQUIDITY','AGGRESSION VS. PASSIVITY','CONNECTING MICRO TO MACRO']
 };
 for(const [id,headings] of Object.entries(expected)){
  assert.equal(a.lessons[id].length,headings.length,'Lesson '+id+' section count');
  for(const heading of headings){
   assert.ok(a.lessons[id].some(row=>row[0]===heading),'Missing mapping '+id+' '+heading);
   assert.ok(index.includes(heading),'Heading absent from curriculum: '+heading);
  }
 }
});
test('Every Lesson 46–50 mapping references a registered renderer',()=>{
 const a=api(),known=new Set(a.renderers);
 for(const [id,rows] of Object.entries(a.lessons))for(const row of rows)assert.ok(known.has(row[1]),'Unknown renderer '+row[1]+' for lesson '+id);
});
test('Lesson 46–50 module loads after Lesson 41–45 module',()=>{
 const p=index.indexOf('<script src="./lesson-visuals-41-45.js" defer></script>');
 const n=index.indexOf('<script src="./lesson-visuals-46-50.js" defer></script>');
 assert.ok(p>=0&&n>p);
 assert.match(source,/not a trading signal/);
});