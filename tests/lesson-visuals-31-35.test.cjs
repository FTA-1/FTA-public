const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'lesson-visuals-31-35.js'),'utf8');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
function api(){
 const window={};
 const document={createElement:()=>({}),head:{appendChild(){}},getElementById:()=>null};
 vm.runInNewContext(source,{window,document,Map,Number,String,Array,Object});
 return window.FTALessonVisuals31to35;
}
test('Lessons 31–35 map every real curriculum section to a relevant diagram',()=>{
 const a=api();
 const expected={
 31:['THE MIRROR TEST','TIME, CAPITAL, AND TEMPERAMENT','THE DANGER OF STYLE DRIFT'],
 32:['THE FOUR-PART FORMULA','PILLARS 1 & 2: CONTEXT AND LOCATION','PILLARS 3 & 4: TRIGGER AND EXECUTION','THE CHECKLIST GATE'],
 33:['THE PILLAR THAT HOLDS THE ROOF','ASYMMETRIC RETURNS AND R-MULTIPLES','THE RUIN THRESHOLD','THE NON-NEGOTIABLES'],
 34:['THE GEOMETRY OF SURVIVAL','EXPECTANCY: THE BUSINESS MODEL','CHASE PROCESS, NOT RATIOS'],
 35:['THE LABORATORY, NOT THE CASINO','THE DEMO TRAP','GRADUATION DAY']
 };
 for(const [id,headings] of Object.entries(expected)){
  assert.equal(a.lessons[id].length,headings.length,'Lesson '+id+' section count');
  for(const heading of headings){
   assert.ok(a.lessons[id].some(row=>row[0]===heading),'Missing mapping '+id+' '+heading);
   assert.ok(index.includes(heading),'Heading absent from curriculum: '+heading);
  }
 }
});
test('All Lesson 31–35 mappings use registered diagram renderers',()=>{
 const a=api(),known=new Set(a.renderers);
 for(const [id,rows] of Object.entries(a.lessons))for(const row of rows)assert.ok(known.has(row[1]),'Unknown renderer '+row[1]+' for lesson '+id);
});
test('Lesson 31–35 script loads after Lesson 26–30 script',()=>{
 const p=index.indexOf('<script src="./lesson-visuals-26-30.js" defer></script>');
 const n=index.indexOf('<script src="./lesson-visuals-31-35.js" defer></script>');
 assert.ok(p>=0&&n>p);
 assert.match(source,/not a trading instruction/);
});