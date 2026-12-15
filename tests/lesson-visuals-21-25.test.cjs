const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'lesson-visuals-21-25.js'),'utf8');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
function api(){
 const window={};
 const document={createElement:()=>({}),head:{appendChild(){}},getElementById:()=>null};
 vm.runInNewContext(source,{window,document,Map,Number,String,Array,Object});
 return window.FTALessonVisuals21to25;
}
test('Lessons 21–25 map each actual curriculum section to a relevant diagram',()=>{
 const a=api();
 const expected={
 21:['RETRACEMENTS: WHERE PULLBACKS DIE','EXTENSIONS: NAMING THE TARGET','HARMONICS AND THE CAUTION SIGN'],
 22:['THE LADDER AND ITS THREE JOBS','ALIGNMENT IS QUALITY','PARALYSIS IS A LEAK TOO'],
 23:['PRICE IS THE ONLY LEADER','IMPULSE VERSUS CORRECTION','THE ENTRY TRIAD, AGAIN AND ALWAYS'],
 24:['WHO SETS THE WEATHER','DECISIONS, MINUTES AND TONE','TRADING THE AFTERMATH, NOT THE HEADLINE'],
 25:['THE CARRY LOGIC','CARRY UNWINDS VIOLENTLY','SWAP IN YOUR JOURNAL']
 };
 for(const [id,headings] of Object.entries(expected)){
  assert.equal(a.lessons[id].length,headings.length,'Lesson '+id+' section count');
  for(const heading of headings){
   assert.ok(a.lessons[id].some(row=>row[0]===heading),'Missing mapping '+id+' '+heading);
   assert.ok(index.includes(heading),'Heading not present in source '+heading);
  }
 }
});
test('All Lesson 21–25 mappings use registered concept renderers',()=>{
 const a=api(),known=new Set(a.renderers);
 for(const [id,rows] of Object.entries(a.lessons))for(const row of rows)assert.ok(known.has(row[1]),'Unknown renderer '+row[1]+' in lesson '+id);
});
test('Lesson 21–25 module loads after Lesson 16–20 module',()=>{
 const p=index.indexOf('<script src="./lesson-visuals-16-20.js" defer></script>');
 const n=index.indexOf('<script src="./lesson-visuals-21-25.js" defer></script>');
 assert.ok(p>=0&&n>p);
 assert.match(source,/not live market data/);
});