const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const batches=[
 ['lesson-visuals-16-20.js','FTALessonVisuals16to20'],
 ['lesson-visuals-21-25.js','FTALessonVisuals21to25'],
 ['lesson-visuals-26-30.js','FTALessonVisuals26to30'],
 ['lesson-visuals-31-35.js','FTALessonVisuals31to35'],
 ['lesson-visuals-36-40.js','FTALessonVisuals36to40'],
 ['lesson-visuals-41-45.js','FTALessonVisuals41to45'],
 ['lesson-visuals-46-50.js','FTALessonVisuals46to50'],
 ['lesson-visuals-51-55.js','FTALessonVisuals51to55'],
 ['lesson-visuals-56-60.js','FTALessonVisuals56to60'],
 ['lesson-visuals-61-65.js','FTALessonVisuals61to65']
];
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
function load(file,exportName){
 const source=fs.readFileSync(path.join(root,file),'utf8');
 const window={};
 const document={createElement:()=>({}),head:{appendChild(){}},getElementById:()=>null};
 vm.runInNewContext(source,{window,document,Map,Number,String,Array,Object,Math});
 return window[exportName];
}
test('Every numbered lesson from 16 through 65 has exactly one visual mapping batch',()=>{
 const seen=new Map();
 for(const [file,name] of batches){
  const api=load(file,name);
  assert.ok(api,'Missing module export: '+file);
  assert.equal(typeof api.mount,'function','Missing mount function: '+file);
  assert.ok(Array.isArray(api.renderers)&&api.renderers.length>0,'Missing renderers: '+file);
  for(const [id,rows] of Object.entries(api.lessons)){
   assert.ok(Array.isArray(rows)&&rows.length>0,'No section mapping for lesson '+id);
   assert.ok(!seen.has(id),'Lesson '+id+' is mapped in more than one batch');
   seen.set(id,file);
   const known=new Set(api.renderers);
   for(const [heading,renderer] of rows){
    assert.ok(index.includes(heading),'Lesson '+id+' heading not in curriculum: '+heading);
    assert.ok(known.has(renderer),'Lesson '+id+' has unknown renderer '+renderer);
   }
  }
 }
 const expected=Array.from({length:50},(_,i)=>String(i+16));
 assert.deepEqual([...seen.keys()].sort((a,b)=>Number(a)-Number(b)),expected);
});
test('All ten visual modules load in numerical order after the legacy renderer',()=>{
 const legacy=index.indexOf('<script src="./academy-visuals.js" defer></script>');
 assert.ok(legacy>=0);
 let previous=legacy;
 for(const [file] of batches){
  const position=index.indexOf('<script src="./'+file+'" defer></script>');
  assert.ok(position>previous,'Script missing or out of order: '+file);
  previous=position;
 }
});
test('The complete curriculum has 155 exact section diagrams and no invented Lesson 65 placeholder',()=>{
 let count=0;
 for(const [file,name] of batches){
  const api=load(file,name);
  for(const rows of Object.values(api.lessons))count+=rows.length;
 }
 assert.equal(count,155);
 const final=load('lesson-visuals-61-65.js','FTALessonVisuals61to65');
 assert.equal(final.lessons[65].length,3);
 assert.ok(!Object.values(final.lessons[65]).some(row=>row[0]==='CONTENT COMING SOON'));
 assert.match(index,/CONTENT COMING SOON/);
});