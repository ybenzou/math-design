'use strict';
// Execute the portable examples and known failure cases independently of model trials.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const dir=path.resolve(__dirname,'../skills/math-design');
const {frame,distance,measure,turn}=require('../skills/math-design/scripts/geometry.cjs');
const {plot}=require('../skills/math-design/scripts/plot.cjs');
const doc=f=>fs.readFileSync(path.join(dir,'references',f+'.md'),'utf8');
const plan=JSON.parse(doc('coordinates').split('```json\n')[1].split('```')[0]);
const svg=execFileSync(process.execPath,[path.join(dir,'scripts/plot.cjs')],{encoding:'utf8'});
assert.equal(svg,plot(plan));
assert.match(svg,/points="174,346 482,192 790,346"/);
assert.match(plot({...plan,regions:{'<a&>':[0,0,1,2]}}),/&lt;a&amp;&gt;/);
assert.throws(()=>plot({...plan,step:[0,1]}));
assert.throws(()=>plot({...plan,step:[1e-9,1]}));
assert.throws(()=>plot({...plan,lines:[['A','unknown']]}));
assert.throws(()=>frame([1,1,1,2],[0,0,1,1]));
assert.throws(()=>measure([],[],1));
assert.throws(()=>measure([[0,0]],[],1));
assert.throws(()=>measure([[NaN,1]],[[0,0]],1));
assert.throws(()=>measure([[0,1]],[[0,0]],-1));
assert.equal(turn(359,1),2);
assert.equal(turn(-179,179),-2);
assert.equal(turn(0,180),-180);
assert.throws(()=>turn(0,Infinity));
assert.deepEqual(measure([[0,0],[3,4]],[[0,0],[0,0]],4),
  {pass:false,maximum:5,worst:1,errors:[0,5]});

// Negative extents, letterboxing, noninteger units and off-centre round trips.
for(const box of [[11,17,138,400],[30,21,660,75],[52.5,11.25,211.75,97.5]]) {
  const m=frame([-60,10,20,50],box);
  for(const point of [[-60,10],[20,50],[-29.3,19.4],[0,0]])
    assert(distance(point,m.invert(m.project(point)))<1e-10);
  assert(distance(m.project([-20,30]),[box[0]+box[2]/2,box[1]+box[3]/2])<1e-10);
}
const wide=frame([0,0,80,40],[100,50,240,200]);
const narrow=frame([0,0,80,40],[100,50,160,200]);
assert.deepEqual(wide.invert([160,150]),[20,20]);
assert.deepEqual(wide.project([60,20]),[280,150]);
assert.deepEqual(narrow.project([60,20]),[220,150]);
const misregistered=measure([[220*1.25,150*1.25]],[[220,150]],1);
assert(!misregistered.pass);
const span=w=>{
  const available=w-112;
  if(available<870)return null;
  const first=Math.min(available-450,Math.max(420,available*2/(1+Math.sqrt(5))));
  return [first,available-first];
};
assert.deepEqual(span(1112),[550,450]);
assert(Math.abs(span(1312)[0]-741.64)<0.01);
assert.equal(span(960),null);
const controls=y=>[[3,y],[5,y]];
const direction=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
const kink=([l,r],j)=>Math.abs(turn(direction(l,j),direction(j,r)));
assert.equal(kink(controls(2),[4,3]),90);
assert.equal(kink(controls(3),[4,3]),0);
assert.equal(kink(controls(2),[4,2]),0);

// Exercise the code in the example verbatim with isolated local constants.
const js=doc('construction').split('```js\n')[2].split('```')[0];
const paths=require('node:vm').runInNewContext(js+'\npaths',{}, {timeout:1000});
for(const [t,x] of [[0.5,350],[0.8,500],[0.5,350]]) {
  const a=[100,200],b=[600,300],{left,right}=paths(a,b,t,420);
  assert.equal(left[0],a); assert.equal(right[1],b);
  assert.equal(left[1],right[0]);
  assert.equal(distance(left[1],[x,420]),0);
  assert.equal(distance(right[0],[350,420]),x-350);
}
// Execute the actual example, including the case where a design choice becomes infeasible.
const intent=fs.readFileSync(path.join(dir,'examples/intent.md'),'utf8').replaceAll('\r\n','\n');
const fn=intent.split('```js\n')[1].split('```')[0];
const attach=require('node:vm').runInNewContext(fn+'\nattachment',{}, {timeout:1000});
for(const [l,b,t,i,x,y] of [[100,20,80,124,112,50],[40,10,110,55,49,60],[100,20,80,124,112,50]]){
  const [u,v]=attach({left:l,bottom:b,top:t,inkLeft:i},12,6);
  assert.deepEqual([u,v],[x,y]);
  assert(u>l && i-u>=6);
}
for(const inkLeft of [44,46])assert.equal(attach({left:40,bottom:10,top:110,inkLeft},12,6),null);
console.log('Portable construction, mapping, SVG plot, reflow, join, intentional contact, perturbation and negative controls passed.');
