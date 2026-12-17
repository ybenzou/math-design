'use strict';

// Run with Node.js from the repository root. All dimensions use SVG units.
const fs = require('node:fs');
const { sample, deviation, diffuse, rhythm } = require('../skills/math-design/scripts/expression.cjs');
const { sin, cos, sqrt, PI } = Math;
const turn = PI * (3 - sqrt(5));
const n = x => +x.toFixed(2);
const mix = (a,b,t) => a.map((v,i) => Math.round(v*(1-t)+b[i]*t));
const rgb = c => 'rgb(' + c.join(',') + ')';

function petal(seed, i, count) {
  const rand = channel => sample(seed, i, channel);
  const t = (i + 1) / count;
  const a = i * turn + 0.06 * (rand('angle') - 0.5);
  const r = 41 + 440 * t ** 0.74;
  const length = r * (0.51 + 0.15 * rand('length') + 0.18*(1-t)**6);
  const foot = r - length;
  const width = 7 + 49 * sqrt(t) * (0.8 + 0.3 * rand('width'));
  const lean = width * (0.3 + 0.75 * (1-t) + 0.48 * (rand('curl')-0.5));
  const bend = deviation(0.5, 0.082 * r, seed, i);
  const point = (u,v) => n(foot + u * length + bend * u) + ',' + n(v * width + lean * u*u);
  const tip = point(1, -0.2 + 0.4 * rand('tip'));
  const side = point(0.88, 0.82 + 0.17 * rand('edge'));
  const edge = 'M' + point(0,0) + ' C' + point(.24,-.48) + ' ' + point(.74,-1.45) + ' ' + point(.94,-.59)
    + ' Q' + point(.99,-.34) + ' ' + tip + ' Q' + point(.995,.46) + ' ' + side
    + ' C' + point(.63,1.33) + ' ' + point(.22,.35) + ' ' + point(0,0) + ' Z';
  const ribs = rhythm(15,[1,2,2,1,2,3,1]).map(u => {
    const v = 2*u-1;
    return 'M' + point(.12,.08*v) + ' Q' + point(.62,1.29*v-.06) + ' ' + point(1.06,.6*v);
  });
  const mid = 'M' + point(.04,0) + ' Q' + point(.59,-.2) + ' ' + tip;
  const light = diffuse(a, -2.1, .32);
  const heat = Math.min(1, .14 + .74*(1-t) + .2 * rand('heat'));
  const hue = mix([193,36,52], [255,151,57], heat);
  const base = mix([46,9,32],hue, .18);
  const body = mix([83,7,36],hue, .45 + .54 * light);
  const lit = mix(hue,[255,239,179], .14 + .54 * light);
  return {angle:n(a * 180 / PI % 360), edge, ribs, mid, tip, foot, base, body, lit};
}

function bloom({seed=19, count=164, guides=false}={}) {
  if (!Number.isSafeInteger(seed) || !Number.isInteger(count) || count<24 || count>360)
    throw new Error('Use an integer seed and 24 to 360 petals.');
  const paint=[], lines=[], defs=[];
  for (let i=count-1; i>=0; i--) {
    const p=petal(seed,i,count);
    const {edge,mid,base,body,lit}=p;
    const tr='rotate('+p.angle+')';
    defs.push(`<path id="p${i}" d="${edge}"/>
      <clipPath id="c${i}"><use href="#p${i}"/></clipPath>
      <linearGradient id="g${i}" gradientUnits="userSpaceOnUse" x1="${n(p.foot)}" x2="${p.tip.split(',')[0]}" y1="0" y2="0">
      <stop stop-color="${rgb(base)}"/><stop offset=".48" stop-color="${rgb(base)}"/>
      <stop offset=".8" stop-color="${rgb(body)}"/><stop offset=".96" stop-color="${rgb(lit)}"/>
      <stop offset="1" stop-color="#ffedbe"/></linearGradient>`);
    paint.push(`<g transform="${tr}">
      <use href="#p${i}" fill="url(#g${i})" stroke="#411026" stroke-width="1.2"/>
      <g clip-path="url(#c${i})" fill="none">
        <path d="${p.ribs.join(' ')}" stroke="#ffecd2" opacity=".28" stroke-width=".9"/>
        <path d="${mid}" stroke="#690924" stroke-width="9" opacity=".18"/>
        <path d="${mid}" stroke="#ffeabc" stroke-width="1.4" opacity=".43"/>
        <use href="#p${i}" stroke="#ffefc3" stroke-width="3" opacity=".58"/>
      </g></g>`);
    if (guides) lines.push(`<g transform="${tr}" stroke="#ffd8ad" stroke-width="1.2">
      <use href="#p${i}" fill="#231524" fill-opacity=".85"/>
      <path d="${mid}" fill="none" opacity=".46"/></g>`);
  }
  for (let i=0; i<92; i++) {
    const r=3.6*sqrt(i),a=i*turn;
    const x=n(r*cos(a)),y=n(r*sin(a));
    const dot=`<circle cx="${x}" cy="${y}" r="${n(2.3+sample(seed,i,'pollen')*1.9)}"`;
    paint.push(dot+` fill="${rgb(mix([113,22,20],[255,209,80],r/36))}" stroke="#ffb54b"/>`);
    if (guides) lines.push(dot+' stroke="#f6ac7c" fill="#231524"/>');
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-540 -540 1080 1080" width="1080" height="1080">
    <title>Dahlia, ${count} petals, seed ${seed}</title>
    <defs>${defs.join('\n')}<clipPath id="wire"><rect x="0" y="-540" width="540" height="1080"/></clipPath></defs>
    ${paint.join('\n')}
    ${guides ? '<g clip-path="url(#wire)">'+lines.join('\n')+'</g>' : ''}
  </svg>`;
}

module.exports={bloom};
if (require.main===module) {
  const [dest='bloom.svg',seed='19',count='164',mode='']=process.argv.slice(2);
  if (!dest.endsWith('.svg') || !['','--guides'].includes(mode))
    throw new Error('Usage: node examples/bloom.cjs bloom.svg [seed] [count] [--guides]');
  fs.writeFileSync(dest,bloom({seed:Number(seed),count:Number(count),guides:mode==='--guides'}),{flag:'wx'});
}
