'use strict';
// Verify each helper and the published example.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {sample,field,deviation,rhythm,centroid,correction,diffuse}=require('../skills/math-design/scripts/expression.cjs');
const close=(a,b,eps=1e-10)=>assert(Math.abs(a-b)<=eps,a+' vs '+b);
const ids=['row','vase','leaf','ribbon'];
const snapshot=keys=>Object.fromEntries(keys.map(id=>[id,sample('ink',id,'length')]));
const orig=snapshot(ids),edited=snapshot(['another',...ids].reverse());
for (const k of ids) {
  assert.equal(orig[k],edited[k]);
  assert.notEqual(orig[k],sample('ink',k,'opacity'));
  for(let j=0;j<=100;j++) {
    const t=j/100,value=sample('ink',k,j);
    assert(value>=0&&value<1);
    const y=deviation(t,1.5,'ink',k,7);
    assert(Math.abs(y)<=1.5+1e-12);
    close(y,deviation(t,3,'ink',k,7)/2);
    close(deviation(t,0,'ink',k,7),0);
  }
}
assert.deepEqual(orig,snapshot(ids));
for (const t of [0,1]){
  const h=t===0?1e-7:-1e-7;
  close(deviation(t,1,12,5),0);
  close(deviation(t+h,1,12,5)/h,0,2e-6);
}
for(let i=-9;i<=9;i++){
 const f=x=>field('ink','height',x),h=1e-6;
 close(f(i),2*sample('ink','height',i)-1);
 close((f(i)-f(i-h))/h,0,7e-6);
 close((f(i+h)-f(i))/h,0,7e-6);
}
assert.deepEqual(rhythm(4,[1]),[.125,.375,.625,.875]);
assert.deepEqual(rhythm(0,[0,2]),[]);
const uneven=rhythm(40,[0,3,0,1,0]);
assert.equal(uneven.filter(u=>u>=.2&&u<.4).length,30);
assert.equal(uneven.filter(u=>u>=.6&&u<.8).length,10);
assert.deepEqual(uneven,rhythm(40,[0,6,0,2,0]));
for(let n=1;n<125;n++){
 const pts=rhythm(n,[3,4,0,1,8]),rev=rhythm(n,[8,1,0,4,3]).reverse();
 for(let i=0;i<n;i++){
   assert(pts[i]>=0 && pts[i]<1);
   if(i>0)assert(pts[i]>pts[i-1]);
   // A tie on a gap can land at either end of that gap.
   if(Math.abs(pts[i]-.6)>1e-10)close(pts[i],1-rev[i]);
 }
}
const mass=centroid([[0,5,1],[12,5,3],[18,0,0]]);
assert.deepEqual(mass,[9,5]);
assert.deepEqual(correction([5,8],mass,.5,[1,4]),[-1,1.5]);
assert.deepEqual(correction([5,8],mass,0,[1,4]),[0,0]);
assert.deepEqual(correction([5,8],mass,.5,[0,0]),[0,0]);
close(diffuse(.6,.6,.2),1);
close(diffuse(.6,.6+Math.PI,.2),.2);
close(diffuse(0,Math.PI/3,.2),.6);
for(let k=0;k<40;k++)close(diffuse(.7+k,.1+k,.25),diffuse(.7,.1,.25));
for(const fail of [
  ()=>sample([],0),()=>field(2,4,Infinity),()=>deviation(-.1,1,2,3),
  ()=>rhythm(3,[0,0]),()=>rhythm(3,[-1,1]),()=>rhythm(1.5,[3]),()=>rhythm(5,[NaN]),
  ()=>centroid([]),()=>centroid([[1,2,0]]),()=>centroid([[1,2,-1]]),
  ()=>correction([0,0],[0,0],2,[1,1]),()=>diffuse(0,0,-1)
])assert.throws(fail);
const source=fs.readFileSync(path.join(__dirname,'../skills/math-design/references/expression.md'),'utf8').replaceAll('\r\n','\n');
const snippet=source.split('```js\n')[1].split('```')[0];
const demo=vm.runInNewContext(snippet+'\n;({strokes,edgeOffset})',{require:s=>{
  assert.equal(s,'./scripts/expression.cjs');return require('../skills/math-design/scripts/expression.cjs')
}},{timeout:1500});
assert.equal(demo.strokes.length,24);
assert(demo.strokes.every(v=>v.u<.4||v.u>=.6));
close(demo.edgeOffset(1),0);
console.log('Passed expression helpers, documented example, stable identity, continuity, optical corrections, density and lighting.');
