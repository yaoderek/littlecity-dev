import{i as e,u as t}from"./chart-C-HktLGa.js";var n=.32,r=.035,i=.4,a={near:.42,far:.52,round:[24,44],map:.14},o=.4,s=-.75,c=.95,l=.22,u=1.1;function d(e,t,n){if(n<=0)return;let r=new Float32Array(t),i=new Float32Array(t),a=2*n+1;for(let o=0;o<3;o++)for(let o=0;o<2;o++){let s=o===0?1:t;for(let c=0;c<t;c++){let l=o===0?c*t:c;for(let n=0;n<t;n++)r[n]=e[l+n*s];let u=0;for(let e=-n;e<=n;e++)u+=r[e<0?0:e>=t?t-1:e];for(let e=0;e<t;e++){i[e]=u/a;let o=e+n+1,s=e-n;u+=r[o>=t?t-1:o]-r[s<0?0:s]}for(let n=0;n<t;n++)e[l+n*s]=i[n]}}}function f(e,t){let n=(e,t)=>{let n=e*374761393+t*668265263|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=n(r,i),u=n(r+1,i),d=n(r,i+1),f=n(r+1,i+1);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}var p=1.5,m=2.5;function h(e,t,n){let r=Math.min(t,n,e-t,e-n),i=(f(t*.11,n*.11)-.5)*1.6+(f(t*.31+17,n*.31)-.5)*.8,a=Math.min(1,Math.max(0,(r+i-p)/m));return a*a*(3-2*a)}function g(e,t,n,r,i){let a=0;r[0]=0,i[0]=-1/0,i[1]=1/0;for(let n=1;n<t;n++){if(e[n]===1/0)continue;if(e[r[a]]===1/0){r[a]=n;continue}let t=(e[n]+n*n-(e[r[a]]+r[a]*r[a]))/(2*n-2*r[a]);for(;t<=i[a];)a--,t=(e[n]+n*n-(e[r[a]]+r[a]*r[a]))/(2*n-2*r[a]);a++,r[a]=n,i[a]=t,i[a+1]=1/0}if(e[r[0]]===1/0)for(let e=0;e<t;e++)n[e]=1/0;else{a=0;for(let o=0;o<t;o++){for(;i[a+1]<o;)a++;n[o]=(o-r[a])*(o-r[a])+e[r[a]]}}}function _(e,t){let n=new Float64Array(e*e);for(let r=0;r<e*e;r++)n[r]=t(r)?0:1/0;let r=new Float64Array(e),i=new Float64Array(e),a=new Int32Array(e),o=new Float64Array(e+1);for(let t=0;t<2;t++){let s=t===0?1:e;for(let c=0;c<e;c++){let l=t===0?c*e:c;for(let t=0;t<e;t++)r[t]=n[l+t*s];g(r,e,i,a,o);for(let t=0;t<e;t++)n[l+t*s]=i[t]}}for(let t=0;t<e*e;t++)n[t]=Math.sqrt(n[t]);return n}function v(e,t){let n=_(e,t),r=_(e,e=>!t(e)),i=new Float32Array(e*e);for(let a=0;a<e*e;a++){let e=t(a)?-(Math.min(r[a],8.9375)-.5):Math.min(n[a],8.9375)-.5;i[a]=Math.max(-7.9375,Math.min(7.9375,e))}return i}[0,1,2,3,4,5].map(e=>[Math.cos(e*Math.PI/3)*u,Math.sin(e*Math.PI/3)*u]);function y(e,t){let n=new Uint8Array(e*e),r=new Float32Array(e*e);for(let i=0;i<e;i++)for(let a=0;a<e;a++){let o=i*e+a,s=t[o]??0;s>=1&&(r[o]=1),s>=2&&h(e,a+.5,i+.5)>=.5&&(n[o]=1)}let i=v(e,e=>n[e]===1),a=new Float32Array(e*e);for(let t=0;t<e*e;t++)a[t]=n[t];d(a,e,6),d(r,e,2);let o=new Uint8Array(e*e*4);for(let t=0;t<e*e;t++){let s=t%e,c=(t-s)/e,l=h(e,s+.5,c+.5);o[t*4]=Math.max(0,Math.min(255,Math.round(128+i[t]*16))),o[t*4+1]=Math.round(Math.max(n[t],r[t]*l)*255),o[t*4+2]=Math.round(Math.min(1,a[t]*2)*l*255),o[t*4+3]=n[t]?255:0}return o}function b(e,t,n,r){let i=[r[0]-6,r[1]-6,r[2]+6,r[3]+6],a=Math.max(0,i[0]-7),o=Math.max(0,i[1]-7),s=Math.min(e,i[2]+7),c=Math.min(e,i[3]+7),l=s-a,u=c-o,d=new Float32Array(l*u);for(let n=0;n<u;n++)for(let r=0;r<l;r++)d[n*l+r]=+((t[(n+o)*e+r+a]??0)>=1);for(let e=0;e<3;e++)for(let e=0;e<2;e++){let t=e===0?l:u,n=e===0?u:l,r=new Float32Array(t),i=new Float32Array(t);for(let a=0;a<n;a++){let n=t=>e===0?a*l+t:t*l+a;for(let e=0;e<t;e++)r[e]=d[n(e)];let o=0;for(let e=-2;e<=2;e++)o+=r[e<0?0:e>=t?t-1:e];for(let e=0;e<t;e++){i[e]=o/5;let n=e+2+1,a=e-2;o+=r[n>=t?t-1:n]-r[a<0?0:a]}for(let e=0;e<t;e++)d[n(e)]=i[e]}}let f=Math.max(0,i[0]),p=Math.max(0,i[1]),m=Math.min(e,i[2]),g=Math.min(e,i[3]);for(let t=p;t<g;t++)for(let r=f;r<m;r++){let i=t*e+r,s=+(n[i*4+3]>127);n[i*4+1]=Math.round(Math.max(s,d[(t-o)*l+r-a]*h(e,r+.5,t+.5))*255)}return[f,p,m,g]}function x(e,t){for(let n=1;n<e.length;n+=4)e[n]=t[n]}function S(e,t,n){let r=e,i=e,a=-1,o=-1,s=!1;for(let c=0;c<e*e;c++){if(t[c]===n[c])continue;let l=c%e,u=(c-l)/e;l<r&&(r=l),l>a&&(a=l),u<i&&(i=u),u>o&&(o=u),t[c]===2!=(n[c]===2)&&(s=!0)}return a<0?null:{rect:[r,i,a+1,o+1],clear:s}}function C(e,t,n,r){if(r<=0)return;let i=2*r+1,a=Math.max(t,n),o=new Float32Array(a),s=new Float32Array(a);for(let a=0;a<3;a++)for(let a=0;a<2;a++){let c=a===0?t:n,l=a===0?n:t,u=a===0?1:t;for(let n=0;n<l;n++){let l=a===0?n*t:n;for(let t=0;t<c;t++)o[t]=e[l+t*u];let d=0;for(let e=-r;e<=r;e++)d+=o[e<0?0:e>=c?c-1:e];for(let e=0;e<c;e++){s[e]=d/i;let t=e+r+1,n=e-r;d+=o[t>=c?c-1:t]-o[n<0?0:n]}for(let t=0;t<c;t++)e[l+t*u]=s[t]}}}function w(e,t){let n=!1;for(let e=0;e<t.length&&!n;e++)t[e]&&(n=!0);let r=new Uint8Array(e*e*4);return new Uint32Array(r.buffer).fill(new Uint32Array(E(e).slice().buffer)[0]),n?O(e,t,new Uint8Array(e*e),r):r}var T=new Map;function E(e){let t=T.get(e);if(!t){let n=Math.min(e,4*D);T.set(e,t=y(n,new Uint8Array(n*n)).slice((Math.floor(n/2)*n+Math.floor(n/2))*4,(Math.floor(n/2)*n+Math.floor(n/2))*4+4))}return t}var D=19;function O(e,t,n,r){let i=e,a=e,o=-1,s=-1;for(let r=0;r<e*e;r++){if(t[r]===n[r])continue;let c=r%e,l=(r-c)/e;c<i&&(i=c),c>o&&(o=c),l<a&&(a=l),l>s&&(s=l)}let c=r.slice();if(o<0)return c;let l=Math.max(0,i-2*D),u=Math.max(0,a-2*D),d=Math.min(e-1,o+2*D),f=Math.min(e-1,s+2*D),p=d-l+1,m=f-u+1,g=new Uint8Array(p*m),_=new Float32Array(p*m),v=new Float32Array(p*m);for(let n=0;n<m;n++)for(let r=0;r<p;r++){let i=r+l,a=n+u,o=t[a*e+i]??0;o>=1&&(v[n*p+r]=1),o>=2&&h(e,i+.5,a+.5)>=.5&&(g[n*p+r]=1,_[n*p+r]=1)}C(_,p,m,6),C(v,p,m,2);let y=Math.max(0,i-D),b=Math.max(0,a-D),x=Math.min(e-1,o+D),S=Math.min(e-1,s+D);for(let t=b;t<=S;t++)for(let n=y;n<=x;n++){let r=(t-u)*p+(n-l),i=t*e+n,a=h(e,n+.5,t+.5),o=g[r],s=8.9375;for(let e=-9;e<=9;e++){let r=t+e-u;if(!(r<0||r>=m))for(let t=-9;t<=9;t++){let i=n+t-l;if(i<0||i>=p||g[r*p+i]===o)continue;let a=Math.hypot(t,e);a<s&&(s=a)}}let d=Math.max(-7.9375,Math.min(7.9375,o?-(s-.5):s-.5));c[i*4]=Math.max(0,Math.min(255,Math.round(128+d*16))),c[i*4+1]=Math.round(Math.max(o,v[r]*a)*255),c[i*4+2]=Math.round(Math.min(1,_[r]*2)*a*255),c[i*4+3]=o?255:0}return c}var k=2.5,A=16;function j(e){A=e===null?16:M+(16-M)*Math.max(0,Math.min(1,e))}var M=2.2,N=e.map(t),P={reach:300,fade:25,near:.72,far:.5,close:35},F=.5,I=e=>`${e.id??`${e.x},${e.z},${+!!e.great}`}@${e.reach??``}`;function L(e,t,n,r=[],i=[]){let a=0,o=0,s=0,c=0;for(let r=0;r<e*e;r++){let i=t[r]===2,l=n[r]===2;i!==l&&(l?a++:o++,s+=r%e+.5,c+=Math.floor(r/e)+.5)}if(a+o===0)return null;let l=a>=o,u=new Set(r.map(I)),d=new Set(i.map(I)),f=(e,t)=>{let n=e.filter(e=>!t.has(I(e)));return n.find(e=>e.great)??n[0]},p=l?f(i,u):f(r,d),m=p?p.x+.5:s/(a+o),h=p?p.z+.5:c/(a+o),g=0;for(let r=0;r<e*e;r++)t[r]===2!=(n[r]===2)&&(g=Math.max(g,Math.hypot(r%e+.5-m,Math.floor(r/e)+.5-h)));let _=g+6+1,v=p?!!p.great:_>12;return{x:m,z:h,reach:_,grow:l,seconds:p?.spread??(p?.id===`fire`?3:v?2.5:.5)}}function R(e,t){let n=Math.min(1,Math.max(0,t/e.seconds)),r=1-(1-n)**3,i=e.reach+3;return{radius:e.grow?r*i:(1-r)*i,done:n>=1}}function z(e,t,n){let r=Math.min(1,Math.max(0,(n-(t-3))/3)),i=r*r*(3-2*r);return e.grow?1-i:i}function B(e,t,n,r,i){let a=new Uint8Array(n.length);for(let o=0;o<e*e;o++){let s=z(r,i,Math.hypot(o%e+.5-r.x,Math.floor(o/e)+.5-r.z));for(let e=0;e<4;e++)a[o*4+e]=Math.round(t[o*4+e]+(n[o*4+e]-t[o*4+e])*s)}return a}var V=`
uniform sampler2D tMist;     // The Lights: the mist's field (render/mist.ts): r the light's edge, g seen, b lamplight
uniform sampler2D tMistOld;  // ... as it was before the light last changed
uniform vec2 uMistSize;      // the world's size in columns, and one over it
uniform vec4 uMistReveal;    // the light's front: its lamp (x, z, columns), its radius, and 1 growing, -1 closing, 0 still
uniform float uMistTime;     // seconds: the edge's outline drifts, slowly
uniform vec4 uMistLamps[4]; // ships parting the cloud: x, z (columns), reach, 1 if there
uniform vec4 uMistWonders[${N.length}]; // (Slice 01c) the wonders' boxes: x0, z0, x1, z1 (columns)
uniform vec4 uMistSky;       // the weather on it: the wind's carry of the banks (x, z, columns), fog, rain
uniform vec3 uCloudLit;      // the cloud's sunlit tops, its shaded undersides, its rim (render/cloud.ts)
uniform vec3 uCloudShade;
uniform vec4 uCloudRim;
// Sea, orders 03 and 03e: the sea while an Empire's is up (render/index.ts sets them from render/cloud.ts
// seaLook). Each lit light's x, z and reach (columns), w 1 for a light told; how heavy the sea is (x, 0 to 1)
// and whether a sea is told at all (y); her lamp's reach in columns (0: no lamp out). All zero: no sea.
uniform vec4 uSeaLights[4];
uniform vec2 uSeaHeavy;
uniform float uSeaLamp;
// Columns from the border of the clear land at the last point mistAt read (negative inside, the drift in it).
float gMistEdge;
float mistH(vec2 p){ p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 19.19); return fract(p.x * p.y); }
float mistN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mistH(i), mistH(i + vec2(1.0, 0.0)), f.x), mix(mistH(i + vec2(0.0, 1.0)), mistH(i + vec2(1.0, 1.0)), f.x), f.y); }
// The edge's distance read between column middles (signed columns, inside negative).
// 1 while a sea is told. Nothing told: no dark, the picture as it always was.
float seaOn(){ return step(0.5, uSeaHeavy.y); }
// Columns past lit water at the last point mistAt read (negative inside it; 0 when nothing is told), and the
// boat's lamp there (0 to 1: the pool of warm light round her).
float gSeaEdge;
float gSeaPool;
// What has been explored there (the field's g), for the veil's own tone over it.
float gSeaSeen;
float seaEdge(vec2 xz){
  if (uSeaHeavy.y < 0.5) return 0.0;
  float best = 99.0;
  for (int i = 0; i < 4; i++) {
    float reach = uSeaLights[i].z;
    if (reach < 0.5) continue;
    best = min(best, length(xz - uSeaLights[i].xy) - reach);
  }
  // (The line between lit water and the dark wanders a little, like everything of cloud.)
  return best + (mistN(xz * 0.21 + 3.7) - 0.5) * 3.0;
}
// Sea 03e. How much of lit water a look from \`eye\` along \`dir\` passes over (columns on the ground, dir of any
// length), 0 to 1: 1 from inside lit water whichever way she looks, and from the dark toward a lit light across
// the width of its water. The far cloud seen that way is sunlit (mistTone).
float seaAcross(vec2 eye, vec2 dir){
  if (uSeaHeavy.y < 0.5) return 0.0;
  vec2 d = dir / max(length(dir), 1e-4);
  float best = 0.0;
  for (int i = 0; i < 4; i++) {
    float reach = uSeaLights[i].z;
    if (reach < 0.5) continue;
    vec2 v = uSeaLights[i].xy - eye;
    float inside = 1.0 - smoothstep(reach * 0.85, reach * 1.25, length(v));
    float across = smoothstep(-0.1, 0.3, dot(v, d) / max(length(v), 1e-3)) * (1.0 - smoothstep(reach * 0.6, reach * 1.5, abs(v.x * d.y - v.y * d.x)));
    best = max(best, max(inside, across));
  }
  return best;
}
float seaHeavy(){ return uSeaHeavy.x * seaOn(); }
// (Sea 25) How near her boat a point is while her lamp is out (at a helm), 0 to 1: the dark water darkens round her
// there as she sails past her light (the lamp's warning, in plain sight); elsewhere, and once she has left the helm,
// what she explored is the light lane (SEEN_SEA).
// (Her lamp is told only at a helm, src/life/lights/sea/start.ts; untold it is the whole clearing, LAMP_FULL, as it is
// in lit water, where there is no dark to lay: so the dark comes round her as her lamp dims.)
float seaNear(vec2 xz){
  if (uSeaLamp <= 0.0) return 0.0;
  return (1.0 - smoothstep(${14 .toFixed(1)}, ${15.99.toFixed(2)}, uSeaLamp)) * (1.0 - smoothstep(${a.round[0].toFixed(1)}, ${a.round[1].toFixed(1)}, length(xz - uMistLamps[0].xy)));
}
// How far into the dark a point is, 0 to 1 (full at the first lamp's end).
float seaDark(){ return smoothstep(0.0, 42.0, gSeaEdge); }
// Sea, order 03b. The water itself turns sooner than the cloud: lit water ends along a soft line a few columns
// deep, like a bank's edge, and past it the sea is dusk water at once (a wide wash from blue to plum would pass
// through slate). 0 to 1.
float seaDusk(){ return smoothstep(0.0, 7.0, gSeaEdge); }
// ... and the veil that carries that colour closes in the first two columns (a thin warm veil over blue water
// is lilac-grey: the soft line is one of colour, peach to umber, under a veil already whole).
float seaShut(){ return smoothstep(0.0, 2.5, gSeaEdge); }
// The long swells of a heavy sea at a point, -1 (a trough) to 1 (a crest): they roll on a column a second.
float seaSwell(vec2 xz){ return sin(dot(xz, vec2(0.33, 0.21)) - uMistTime * 0.42 + mistN(xz * 0.11) * 2.2); }
// The point mistAt last read (columns), for the tone of the water there.
vec2 gSeaAt;
float seaPool(vec2 xz){
  // (Her lamp is the first of the lamps that part the cloud: where she is.)
  if (uSeaLamp <= 0.0) return 0.0;
  float d = length(xz - uMistLamps[0].xy);
  return (1.0 - smoothstep(uSeaLamp * 0.15, uSeaLamp, d)) * mix(0.55, 1.0, clamp((uSeaLamp - ${M.toFixed(1)}) / ${13.8.toFixed(1)}, 0.0, 1.0));
}
// Sea 03e. How sunlit the far cloud is at the last point mistAt read, 0 to 1. mistAt sets it from her lamp
// (seaCalm: the view from above, and the map); a view with an eye sets it after mistAt from where it looks
// (seaAcross: shaders/composite.ts).
float gSeaCalm;
// (Slice 03d) How much a view with an eye stands in lit water (shaders/composite.ts sets it): from there the dark
// water she has explored is warm light cloud, not umber. 0 for every other view.
float gSeaFair = 0.0;
// How whole her lamp is, 0 to 1: 1 in lit water (and with no boat out), falling as she sails into the dark
// (the lamp's reach is what the view is told of her: setLampReach).
float seaCalm(){
  return uSeaLamp <= 0.0 ? 1.0 : smoothstep(0.45, 0.95, clamp((uSeaLamp - ${M.toFixed(1)}) / ${13.8.toFixed(1)}, 0.0, 1.0));
}
float mistFar(sampler2D t, vec2 xz){ return (texture(t, clamp(xz * uMistSize.y, 0.0, 1.0)).r * 255.0 - 128.0) / ${16 .toFixed(1)}; }
// ... smoothed over a hexagon EDGE_ROUND round the point, so the edge's corners round off like cloud.
float mistRound(sampler2D t, vec2 xz){
  float s = 2.0 * mistFar(t, xz);
${[0,1,2,3,4,5].map(e=>`  s += mistFar(t, xz + vec2(${(Math.cos(e*Math.PI/3)*u).toFixed(4)}, ${(Math.sin(e*Math.PI/3)*u).toFixed(4)}));`).join(`
`)}
  return s / 8.0;
}
// Soft overlapping lobes, drifting very slowly: the outline of cloud resting against the land (about -1 to 1).
float mistBillow(vec2 xz){
  vec2 q = (xz - uMistSky.xy) * 0.42 + vec2(uMistTime * 0.012, -uMistTime * 0.008);
  float n = mistN(q) * 0.6 + mistN(q * 2.1 + 5.3) * 0.3 + mistN(q * 4.3 - 2.1) * 0.1;
  return clamp((n - 0.5) * 2.4, -1.0, 1.0);
}
// Ships part the cloud round them as they go (setLamps): within a ship's reach the ground counts as explored
// now, every frame, its bank billowed like the rest; no border, nothing owned. 0 to 1.
// (Slice 01c) A wonder's piece (a point over the water, \`fogY\` the waterline) within its sight of the eye: how much
// of the cloud over it is let through (0: none).
#define SIL_CLOSE ${P.close.toFixed(1)}
float mistWonder(vec3 wp, vec2 eye, float fogY){
  if (wp.y < fogY + 0.6) return 0.0;
  float inside = 0.0;
  for (int i = 0; i < ${N.length}; i++) {
    vec4 b = uMistWonders[i];
    if (wp.x >= b.x && wp.z >= b.y && wp.x < b.z && wp.z < b.w) inside = 1.0;
  }
  float d = length(wp.xz - eye);
  return inside * mix(${P.near.toFixed(2)}, ${P.far.toFixed(2)}, smoothstep(40.0, ${P.reach.toFixed(1)}, d))
    * (1.0 - smoothstep(${(P.reach-P.fade).toFixed(1)}, ${P.reach.toFixed(1)}, d));
}
float mistLampSeen(vec2 xz){
  float s = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 L = uMistLamps[i];
    if (L.w < 0.5) continue;
    float d = length(xz - L.xy) + mistBillow(xz * 1.3 + 4.0) * 1.3;
    s = max(s, 1.0 - smoothstep(L.z - 3.0, L.z, d));
  }
  return s;
}
// A spreading light's front, where it is now: a faint brightening along the bank as it rolls back.
float gMistGlint;
// How much mist lies over a point (call after mistAt, which sets gMistEdge): 1 over the unexplored, a thin
// veil over explored land, next to nothing over explored open water (water: 0 to 1), a denser lip of veil in
// the first column outside the build border so the border reads at a glance. \`lamps\`: the ships' clearings
// (mistLampSeen, or 0). The light's own clearing is the caller's (1 - lit).
float mistCover(vec2 xz, float seen, float night, float water, float lamps){
  float s = smoothstep(0.1, 0.9, seen + mistBillow(xz * 0.8 + 11.0) * 0.15 * min(1.0, seen * 5.0));
  s = max(s, lamps);
  // (Fog thickens the veil, over land and water.)
  float veil = mix(mix(${n.toFixed(2)}, ${i.toFixed(2)}, night), ${r.toFixed(2)}, water) + 0.22 * uMistSky.z;
  // Sea, order 03. Past lit water the explored sea lies under a deeper veil (the water deepens in tone), but for
  // the pool of her lamp; in a heavy sea long swells roll through it (bands of that veil, a column a second).
  // (03b: the veil there is the dark water's own colour, laid deep: umber by the lit edge, plum far out, never the
  // day's blue greyed. mistTone gives it its colour; the swells are light and shade in it.)
  // (Sea 25: a thin bright haze, SEEN_SEA, no longer the dark water laid deep.)
  float dk = seaDark();
  float here = seaNear(xz);
  float lane = ${(a.near-r).toFixed(3)} * seaShut() + ${(a.far-a.near).toFixed(3)} * dk;
  float deep = 0.78 * seaShut() + 0.14 * dk;
  veil += water * (1.0 - 0.7 * gSeaPool) * (mix(lane, deep, here) + seaHeavy() * 0.04 * seaSwell(xz) * smoothstep(0.0, 6.0, gSeaEdge));
  // (Slice 03d) Seen from lit water (gSeaFair) that veil closes a little more, as the bank does: through it a sixth
  // of the blue showed and dimmed the bank's foot into a dusty band round the lit water. (Sea 25: never whole, or
  // her explored lane is gone from the home harbour.)
  veil = mix(veil, mix(${a.far.toFixed(2)}, 1.0, here), water * gSeaFair * seaShut() * (1.0 - gSeaPool));
  // Inside lit water the cloud stands thin over the sea (it shows through a little); her lamp washes the water warm.
  float thin = (1.0 - smoothstep(-8.0, 0.0, gSeaEdge)) * seaOn() * water;
  // (03e: half as much as it did. A sixth of a deep blue sea through cream cloud greyed it.)
  float cover = mix(1.0 - 0.08 * thin, veil, s);
  cover = max(cover, gSeaPool * (0.22 + 0.3 * dk) * water);
  // (Lit water is warmer: the cloud's own warm cream laid very thinly over it.)
  cover = max(cover, 0.11 * thin);
  // (No denser lip at the border any more, art-3 fix 15: it read as a pale ring lying on the player's grass.
  // The border is where full colour meets the veil, the cloud's rim along it.)
  return cover;
}
// The mist's colour (Derek, 2026-12-09: cosy, "MORE cast"; Sky's clouds): warm luminous cloud, its colours
// following the day (render/cloud.ts, uCloud*): billows from their shaded undersides to their sunlit tops
// (mott, about 0 to 1), near the light's edge the bank lit from above (its top bright with a sun-warmed rim,
// its underside toward the land in the shade colour), a faint brightening along a spreading light's front.
// Call after mistAt.
vec3 mistTone(float mott){
  float d = gMistEdge;
  float under = (1.0 - smoothstep(0.2, 1.3, d)) * smoothstep(-0.6, 0.3, d);
  float top = smoothstep(1.0, 1.9, d) * (1.0 - smoothstep(2.4, 4.0, d));
  float lift = clamp(0.62 + (mott - 0.5) * 1.2 + 0.25 * top - 0.4 * under, 0.0, 1.0);
  vec3 cLit = uCloudLit, cShade = uCloudShade, cRim = uCloudRim.rgb;
  // Sea, order 03. The dark past lit water is dusk, never grey: the cloud's tops go to dusk rose and then to
  // umber, its undersides to plum, its rim to gold, by how far out the point is (and with the hour: at night
  // they keep under the night's own cloud). Inside lit water the cloud is a little warmer.
  // (03b: warm, not pink. The tops are the dusk's gold-peach going to amber and umber, the undersides a dusty
  // rose-brown going to plum: no salmon, no mauve.)
  float dk = seaDark();
  float on = seaOn();
  float mean = dot(cLit, vec3(0.3333));
  float hour = clamp(mean / 0.9, 0.3, 1.0);
  // Sea 03e. While the Empire's sea is up the cloud is warm through and through. By day its undersides are
  // peach, never lavender (lavender laid over the sea's blue was lilac-grey on slate, the first minute of the
  // game): the same lightness, its red and blue changed about. By night it is plum, never blue-violet. (Rain
  // keeps the undersides it was given: a storm may brood.)
  float nightK = on * (1.0 - smoothstep(0.4, 0.75, mean));
  cShade = mix(cShade, vec3(max(cShade.r, cShade.b) * 1.06, cShade.g * 0.98, min(cShade.r, cShade.b) * 0.86), on * (1.0 - uMistSky.w));
  cLit = mix(cLit, vec3(0.37, 0.26, 0.46), nightK);
  cShade = mix(cShade, vec3(0.24, 0.16, 0.32), nightK);
  cRim = mix(cRim, vec3(0.62, 0.45, 0.66), nightK);
  // The far cloud. Seen from lit water, or across it from the dark (gSeaCalm), it is light over a sunny sea,
  // cream going to peach with a soft amber underside: the rust and umber band read as a dust storm over a sunny
  // town. Seen out over the dark it keeps the dusk's amber and umber over plum, as 03b laid it.
  float calm = gSeaCalm;
  vec3 farLit = mix(mix(vec3(0.97, 0.81, 0.62), vec3(0.83, 0.61, 0.44), smoothstep(0.45, 1.0, dk)), mix(vec3(1.0, 0.93, 0.83), vec3(1.0, 0.87, 0.73), dk), calm) * hour;
  vec3 farShade = mix(mix(vec3(0.78, 0.58, 0.55), vec3(0.52, 0.35, 0.41), smoothstep(0.3, 1.0, dk)), mix(vec3(0.96, 0.82, 0.69), vec3(0.93, 0.72, 0.54), dk), calm) * hour;
  cLit = mix(cLit, mix(farLit, vec3(0.34, 0.23, 0.4), nightK), smoothstep(0.0, 0.5, dk));
  cShade = mix(cShade, mix(farShade, vec3(0.21, 0.14, 0.28), nightK), smoothstep(0.0, 0.5, dk));
  cRim = mix(cRim, mix(vec3(0.99, 0.8, 0.5) * mix(hour, 1.0, 0.5), vec3(0.62, 0.45, 0.66), nightK), dk);
  float warm = (1.0 - smoothstep(-8.0, 0.0, gSeaEdge)) * seaOn();
  vec3 c = mix(cShade, cLit, lift) * mix(vec3(1.0), vec3(1.03, 1.0, 0.94), warm);
  c = mix(c, cRim, uCloudRim.a * top * smoothstep(0.45, 0.75, mott + 0.2));
  // Over what she has explored out there the veil is a lane of thin sunlit haze (Sea 25, below). Round her at a helm
  // it is the dark water itself (03b): a warm umber by the lit edge deepening to plum far out, in soft slow patches so
  // it is never one flat tone; in a heavy sea each swell's crest is a shade lighter and warmer and its trough a shade
  // deeper. (Along the lit edge the first columns are peach, the dusk lying on the water, as light as the blue beside
  // them: blue met by a plain umber would pass through lilac-grey.)
  float du = seaDusk();
  vec3 wt = mix(vec3(0.58, 0.38, 0.29), vec3(0.44, 0.25, 0.3), smoothstep(0.1, 1.0, dk));
  wt = mix(vec3(1.0, 0.71, 0.52), wt, smoothstep(0.0, 0.9, du));
  wt *= 0.93 + 0.14 * mistN(gSeaAt * 0.07 + 9.0);
  float sw = seaSwell(gSeaAt) * seaHeavy() * smoothstep(0.0, 6.0, gSeaEdge);
  wt = wt * (1.0 + 0.2 * sw) + vec3(0.05, 0.03, 0.0) * max(sw, 0.0);
  // (Slice 03d) ... but from the helm on lit water that umber was a muddy band arcing round the lit water where it
  // meets the bank, and a brown wedge along her way out. Seen from there it is the sunlit cloud's own tone, a shade
  // more apricot: the blue fades into the bank through light warm tones only, never darker than the cloud. (By the lit
  // edge a touch peachier still, so the blue showing through the closing veil warms instead of greying.)
  vec3 fair = c * mix(vec3(1.0, 0.945, 0.86), vec3(1.0, 0.96, 0.9), smoothstep(0.0, 0.9, du));
  // (Sea 25) Explored water is no longer the dark water's umber and plum: the haze over it is a sunlit cream, even
  // (no shaded undersides: the bank is thinned there), a shade more apricot far out, the swells light and shade in it.
  // By night the night's cloud. So her track is a lighter lane through the bank, never a dark stain.
  vec3 lane = mix(vec3(1.0, 0.95, 0.84) * hour, vec3(0.36, 0.25, 0.42), nightK) * mix(vec3(1.0), vec3(0.99, 0.93, 0.84), smoothstep(0.3, 1.0, dk));
  lane = lane * (1.0 + 0.08 * sw) + vec3(0.02, 0.012, 0.0) * max(sw, 0.0);
  lane = mix(lane, wt * hour, seaNear(gSeaAt));
  c = mix(c, mix(lane, fair, gSeaFair), 0.94 * smoothstep(0.0, 1.5, gSeaEdge) * smoothstep(0.3, 0.9, gSeaSeen) * (1.0 - gSeaPool));
  // Her lamp: warm gold on the water and on the mist round her.
  c = mix(c, vec3(1.0, 0.84, 0.56) * mix(hour, 1.0, 0.6), gSeaPool * 0.7);
  return c + gMistGlint * 0.06;
}
// Sea 03e. The whole bank's tone at another point than the one mistAt read (the bank behind a hill that stands
// in it: shaders/composite.ts), the last point's own numbers left as they were. One read of the field (what is
// explored there, so dark water behind a hill is dark water); the bank is taken as well past the light's border.
vec3 mistToneBehind(vec2 xz, float mott){
  float e = gMistEdge, se = gSeaEdge, sp = gSeaPool, ss = gSeaSeen, gl = gMistGlint;
  vec2 sa = gSeaAt;
  vec2 mu = xz * uMistSize.y;
  vec2 outside = max(-mu, mu - 1.0);
  gMistEdge = 8.0;
  gMistGlint = 0.0;
  gSeaEdge = seaEdge(xz);
  gSeaPool = seaPool(xz);
  gSeaAt = xz;
  gSeaSeen = max(outside.x, outside.y) > 0.0 ? 0.0 : texture(tMist, mu).g;
  vec3 c = mistTone(mott);
  gMistEdge = e; gSeaEdge = se; gSeaPool = sp; gSeaSeen = ss; gMistGlint = gl; gSeaAt = sa;
  return c;
}
vec4 mistAt(vec2 xz){
  vec2 mu = xz * uMistSize.y;
  vec2 cuv = clamp(mu, 0.0, 1.0);
  vec4 m = texture(tMist, cuv);
  float d = mistRound(tMist, xz);
  gMistGlint = 0.0;
  if (uMistReveal.w != 0.0) {
    float r = length(xz - uMistReveal.xy);
    float k = smoothstep(uMistReveal.z - ${3 .toFixed(1)}, uMistReveal.z, r);
    vec4 o = texture(tMistOld, cuv);
    float dOld = mistRound(tMistOld, xz);
    float share = uMistReveal.w > 0.0 ? 1.0 - k : k;
    // (Only the light's edge waits for its front: what is explored is always the newest.)
    float gNow = m.g;
    m = mix(o, m, share);
    m.g = gNow;
    d = mix(dOld, d, share);
    // (The bank rolls back eased; along it a faint brightening while it moves.)
    gMistGlint = step(0.0, uMistReveal.w) * (1.0 - smoothstep(0.0, 3.0, abs(r - uMistReveal.z + 1.0)));
  }
  vec2 outside = max(-mu, mu - 1.0);
  if (max(outside.x, outside.y) > 0.0) { m = vec4(0.0); d = 8.0; }
  gMistEdge = d + mistBillow(xz) * ${l.toFixed(3)};
  gSeaEdge = seaEdge(xz);
  gSeaPool = seaPool(xz);
  gSeaAt = xz;
  gSeaSeen = m.g;
  gSeaCalm = seaCalm();
  // (Fog softens the border further, about its middle, so the half-way stays where it was.)
  float fogW = 0.45 * uMistSky.z;
  m.r = 1.0 - smoothstep(${s.toFixed(2)} - fogW, ${c.toFixed(2)} + fogW, gMistEdge);
  return m;
}
`;function H(e,t,n,r=30){let i=new Uint8Array(e*e);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let s=Math.hypot(o+.5-t,a+.5-n);i[a*e+o]=s<=r?2:+(s<=r+8)}return{size:e,bytes:i,version:1,lights:[{x:t,z:n,great:!0}]}}export{b as A,R as C,y as D,O as E,H as M,z as O,x as S,w as T,N as _,m as a,v as b,A as c,a as d,k as f,r as g,i as h,u as i,j,L as k,V as l,n as m,p as n,l as o,F as p,c as r,M as s,s as t,o as u,P as v,S as w,h as x,B as y};