const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'lesson-visuals-41-45.js'),'utf8');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
function api(){
 const window={};
 const document={createElement:()=>({}),head:{appendChild(){}},getElementById:()=>null};
 vm.runInNewContext(source,{window,document,Map,Number,String,Array,Object});
 return window.FTALessonVisuals41to45;
}
test('Lessons 41–45 map every actual curriculum section to a relevant diagram',()=>{
 const a=api();
 const expected={
 41:['THE JOURNAL IS YOUR BOSS','THE WEEKLY AUDIT ROUTINE','COMPLIANCE OVER CASH','FIX ONE THING'],
 42:['CHOOSING A BROKER','ACCOUNT MATH AND LEVERAGE','PROP FIRMS, HONESTLY','READ THE RULEBOOK TWICE'],
 43:['THE 90-DAY ROADMAP','MASTERY IS VIOLATING LESS','GRADUATION CRITERIA','NEXT STOP: THE MIND'],
 44:['THE MONEY SCRIPTS YOU CARRY','LOSS AVERSION: THE BUILT-IN DISTORTION','SIZE IS A PSYCHOLOGICAL INSTRUMENT','THINK IN SERIES, NOT IN SINGLE TRADES'],
 45:['THE USUAL SUSPECTS','HOW EACH ONE SHOWS UP IN YOUR TRADING','YOU CANNOT DELETE BIASES, ONLY OUT-SYSTEM THEM']
 };
 for(const [id,headings] of Object.entries(expected)){
  assert.equal(a.lessons[id].length,headings.length,'Lesson '+id+' section count');
  for(const heading of headings){
   assert.ok(a.lessons[id].some(row=>row[0]===heading),'Missing mapping '+id+' '+heading);
   assert.ok(index.includes(heading),'Heading absent from curriculum: '+heading);
  }
 }
});
test('Every Lesson 41–45 mapping references a registered renderer',()=>{
 const a=api(),known=new Set(a.renderers);
 for(const [id,rows] of Object.entries(a.lessons))for(const row of rows)assert.ok(known.has(row[1]),'Unknown renderer '+row[1]+' for lesson '+id);
});
test('Lesson 41–45 script loads after Lesson 36–40 script',()=>{
 const p=index.indexOf('<script src="./lesson-visuals-36-40.js" defer></script>');
 const n=index.indexOf('<script src="./lesson-visuals-41-45.js" defer></script>');
 assert.ok(p>=0&&n>p);
 assert.match(source,/not live market data/);
});