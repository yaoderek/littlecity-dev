var e=.32,t=.035,n=.4,r=.4,i=-.75,a=.95,o=.22,s=1.1;function c(e,t,n){if(n<=0)return;let r=new Float32Array(t),i=new Float32Array(t),a=2*n+1;for(let o=0;o<3;o++)for(let o=0;o<2;o++){let s=o===0?1:t;for(let c=0;c<t;c++){let l=o===0?c*t:c;for(let n=0;n<t;n++)r[n]=e[l+n*s];let u=0;for(let e=-n;e<=n;e++)u+=r[e<0?0:e>=t?t-1:e];for(let e=0;e<t;e++){i[e]=u/a;let o=e+n+1,s=e-n;u+=r[o>=t?t-1:o]-r[s<0?0:s]}for(let n=0;n<t;n++)e[l+n*s]=i[n]}}}function l(e,t){let n=(e,t)=>{let n=e*374761393+t*668265263|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=n(r,i),u=n(r+1,i),d=n(r,i+1),f=n(r+1,i+1);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}var u=1.5,d=2.5;function f(e,t,n){let r=Math.min(t,n,e-t,e-n),i=(l(t*.11,n*.11)-.5)*1.6+(l(t*.31+17,n*.31)-.5)*.8,a=Math.min(1,Math.max(0,(r+i-u)/d));return a*a*(3-2*a)}function p(e,t,n,r,i){let a=0;r[0]=0,i[0]=-1/0,i[1]=1/0;for(let n=1;n<t;n++){if(e[n]===1/0)continue;if(e[r[a]]===1/0){r[a]=n;continue}let t=(e[n]+n*n-(e[r[a]]+r[a]*r[a]))/(2*n-2*r[a]);for(;t<=i[a];)a--,t=(e[n]+n*n-(e[r[a]]+r[a]*r[a]))/(2*n-2*r[a]);a++,r[a]=n,i[a]=t,i[a+1]=1/0}if(e[r[0]]===1/0)for(let e=0;e<t;e++)n[e]=1/0;else{a=0;for(let o=0;o<t;o++){for(;i[a+1]<o;)a++;n[o]=(o-r[a])*(o-r[a])+e[r[a]]}}}function m(e,t){let n=new Float64Array(e*e);for(let r=0;r<e*e;r++)n[r]=t(r)?0:1/0;let r=new Float64Array(e),i=new Float64Array(e),a=new Int32Array(e),o=new Float64Array(e+1);for(let t=0;t<2;t++){let s=t===0?1:e;for(let c=0;c<e;c++){let l=t===0?c*e:c;for(let t=0;t<e;t++)r[t]=n[l+t*s];p(r,e,i,a,o);for(let t=0;t<e;t++)n[l+t*s]=i[t]}}for(let t=0;t<e*e;t++)n[t]=Math.sqrt(n[t]);return n}function h(e,t){let n=m(e,t),r=m(e,e=>!t(e)),i=new Float32Array(e*e);for(let a=0;a<e*e;a++){let e=t(a)?-(Math.min(r[a],8.9375)-.5):Math.min(n[a],8.9375)-.5;i[a]=Math.max(-7.9375,Math.min(7.9375,e))}return i}[0,1,2,3,4,5].map(e=>[Math.cos(e*Math.PI/3)*s,Math.sin(e*Math.PI/3)*s]);function g(e,t){let n=new Uint8Array(e*e),r=new Float32Array(e*e);for(let i=0;i<e;i++)for(let a=0;a<e;a++){let o=i*e+a,s=t[o]??0;s>=1&&(r[o]=1),s>=2&&f(e,a+.5,i+.5)>=.5&&(n[o]=1)}let i=h(e,e=>n[e]===1),a=new Float32Array(e*e);for(let t=0;t<e*e;t++)a[t]=n[t];c(a,e,6),c(r,e,2);let o=new Uint8Array(e*e*4);for(let t=0;t<e*e;t++){let s=t%e,c=(t-s)/e,l=f(e,s+.5,c+.5);o[t*4]=Math.max(0,Math.min(255,Math.round(128+i[t]*16))),o[t*4+1]=Math.round(Math.max(n[t],r[t]*l)*255),o[t*4+2]=Math.round(Math.min(1,a[t]*2)*l*255),o[t*4+3]=n[t]?255:0}return o}function _(e,t,n,r){let i=[r[0]-6,r[1]-6,r[2]+6,r[3]+6],a=Math.max(0,i[0]-7),o=Math.max(0,i[1]-7),s=Math.min(e,i[2]+7),c=Math.min(e,i[3]+7),l=s-a,u=c-o,d=new Float32Array(l*u);for(let n=0;n<u;n++)for(let r=0;r<l;r++)d[n*l+r]=+((t[(n+o)*e+r+a]??0)>=1);for(let e=0;e<3;e++)for(let e=0;e<2;e++){let t=e===0?l:u,n=e===0?u:l,r=new Float32Array(t),i=new Float32Array(t);for(let a=0;a<n;a++){let n=t=>e===0?a*l+t:t*l+a;for(let e=0;e<t;e++)r[e]=d[n(e)];let o=0;for(let e=-2;e<=2;e++)o+=r[e<0?0:e>=t?t-1:e];for(let e=0;e<t;e++){i[e]=o/5;let n=e+2+1,a=e-2;o+=r[n>=t?t-1:n]-r[a<0?0:a]}for(let e=0;e<t;e++)d[n(e)]=i[e]}}let p=Math.max(0,i[0]),m=Math.max(0,i[1]),h=Math.min(e,i[2]),g=Math.min(e,i[3]);for(let t=m;t<g;t++)for(let r=p;r<h;r++){let i=t*e+r,s=+(n[i*4+3]>127);n[i*4+1]=Math.round(Math.max(s,d[(t-o)*l+r-a]*f(e,r+.5,t+.5))*255)}return[p,m,h,g]}function v(e,t){for(let n=1;n<e.length;n+=4)e[n]=t[n]}function y(e,t,n){let r=e,i=e,a=-1,o=-1,s=!1;for(let c=0;c<e*e;c++){if(t[c]===n[c])continue;let l=c%e,u=(c-l)/e;l<r&&(r=l),l>a&&(a=l),u<i&&(i=u),u>o&&(o=u),t[c]===2!=(n[c]===2)&&(s=!0)}return a<0?null:{rect:[r,i,a+1,o+1],clear:s}}function b(e,t,n,r){if(r<=0)return;let i=2*r+1,a=Math.max(t,n),o=new Float32Array(a),s=new Float32Array(a);for(let a=0;a<3;a++)for(let a=0;a<2;a++){let c=a===0?t:n,l=a===0?n:t,u=a===0?1:t;for(let n=0;n<l;n++){let l=a===0?n*t:n;for(let t=0;t<c;t++)o[t]=e[l+t*u];let d=0;for(let e=-r;e<=r;e++)d+=o[e<0?0:e>=c?c-1:e];for(let e=0;e<c;e++){s[e]=d/i;let t=e+r+1,n=e-r;d+=o[t>=c?c-1:t]-o[n<0?0:n]}for(let t=0;t<c;t++)e[l+t*u]=s[t]}}}var x=19;function S(e,t,n,r){let i=e,a=e,o=-1,s=-1;for(let r=0;r<e*e;r++){if(t[r]===n[r])continue;let c=r%e,l=(r-c)/e;c<i&&(i=c),c>o&&(o=c),l<a&&(a=l),l>s&&(s=l)}let c=r.slice();if(o<0)return c;let l=Math.max(0,i-2*x),u=Math.max(0,a-2*x),d=Math.min(e-1,o+2*x),p=Math.min(e-1,s+2*x),m=d-l+1,h=p-u+1,g=new Uint8Array(m*h),_=new Float32Array(m*h),v=new Float32Array(m*h);for(let n=0;n<h;n++)for(let r=0;r<m;r++){let i=r+l,a=n+u,o=t[a*e+i]??0;o>=1&&(v[n*m+r]=1),o>=2&&f(e,i+.5,a+.5)>=.5&&(g[n*m+r]=1,_[n*m+r]=1)}b(_,m,h,6),b(v,m,h,2);let y=Math.max(0,i-x),S=Math.max(0,a-x),C=Math.min(e-1,o+x),w=Math.min(e-1,s+x);for(let t=S;t<=w;t++)for(let n=y;n<=C;n++){let r=(t-u)*m+(n-l),i=t*e+n,a=f(e,n+.5,t+.5),o=g[r],s=8.9375;for(let e=-9;e<=9;e++){let r=t+e-u;if(!(r<0||r>=h))for(let t=-9;t<=9;t++){let i=n+t-l;if(i<0||i>=m||g[r*m+i]===o)continue;let a=Math.hypot(t,e);a<s&&(s=a)}}let d=Math.max(-7.9375,Math.min(7.9375,o?-(s-.5):s-.5));c[i*4]=Math.max(0,Math.min(255,Math.round(128+d*16))),c[i*4+1]=Math.round(Math.max(o,v[r]*a)*255),c[i*4+2]=Math.round(Math.min(1,_[r]*2)*a*255),c[i*4+3]=o?255:0}return c}var C=2.5,w=.5,T=e=>`${e.id??`${e.x},${e.z},${+!!e.great}`}@${e.reach??``}`;function E(e,t,n,r=[],i=[]){let a=0,o=0,s=0,c=0;for(let r=0;r<e*e;r++){let i=t[r]===2,l=n[r]===2;i!==l&&(l?a++:o++,s+=r%e+.5,c+=Math.floor(r/e)+.5)}if(a+o===0)return null;let l=a>=o,u=new Set(r.map(T)),d=new Set(i.map(T)),f=(e,t)=>{let n=e.filter(e=>!t.has(T(e)));return n.find(e=>e.great)??n[0]},p=l?f(i,u):f(r,d),m=p?p.x+.5:s/(a+o),h=p?p.z+.5:c/(a+o),g=0;for(let r=0;r<e*e;r++)t[r]===2!=(n[r]===2)&&(g=Math.max(g,Math.hypot(r%e+.5-m,Math.floor(r/e)+.5-h)));let _=g+6+1,v=p?!!p.great:_>12;return{x:m,z:h,reach:_,grow:l,seconds:p?.spread??(p?.id===`fire`?3:v?2.5:.5)}}function D(e,t){let n=Math.min(1,Math.max(0,t/e.seconds)),r=1-(1-n)**3,i=e.reach+3;return{radius:e.grow?r*i:(1-r)*i,done:n>=1}}function O(e,t,n){let r=Math.min(1,Math.max(0,(n-(t-3))/3)),i=r*r*(3-2*r);return e.grow?1-i:i}function k(e,t,n,r,i){let a=new Uint8Array(n.length);for(let o=0;o<e*e;o++){let s=O(r,i,Math.hypot(o%e+.5-r.x,Math.floor(o/e)+.5-r.z));for(let e=0;e<4;e++)a[o*4+e]=Math.round(t[o*4+e]+(n[o*4+e]-t[o*4+e])*s)}return a}var A=`
uniform sampler2D tMist;     // The Lights: the mist's field (render/mist.ts): r the light's edge, g seen, b lamplight
uniform sampler2D tMistOld;  // ... as it was before the light last changed
uniform vec2 uMistSize;      // the world's size in columns, and one over it
uniform vec4 uMistReveal;    // the light's front: its lamp (x, z, columns), its radius, and 1 growing, -1 closing, 0 still
uniform float uMistTime;     // seconds: the edge's outline drifts, slowly
uniform vec4 uMistLamps[4]; // ships parting the cloud: x, z (columns), reach, 1 if there
uniform vec4 uMistSky;       // the weather on it: the wind's carry of the banks (x, z, columns), fog, rain
uniform vec3 uCloudLit;      // the cloud's sunlit tops, its shaded undersides, its rim (render/cloud.ts)
uniform vec3 uCloudShade;
uniform vec4 uCloudRim;
// Columns from the border of the clear land at the last point mistAt read (negative inside, the drift in it).
float gMistEdge;
float mistH(vec2 p){ p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 19.19); return fract(p.x * p.y); }
float mistN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mistH(i), mistH(i + vec2(1.0, 0.0)), f.x), mix(mistH(i + vec2(0.0, 1.0)), mistH(i + vec2(1.0, 1.0)), f.x), f.y); }
// The edge's distance read between column middles (signed columns, inside negative).
float mistFar(sampler2D t, vec2 xz){ return (texture(t, clamp(xz * uMistSize.y, 0.0, 1.0)).r * 255.0 - 128.0) / ${16 .toFixed(1)}; }
// ... smoothed over a hexagon EDGE_ROUND round the point, so the edge's corners round off like cloud.
float mistRound(sampler2D t, vec2 xz){
  float s = 2.0 * mistFar(t, xz);
${[0,1,2,3,4,5].map(e=>`  s += mistFar(t, xz + vec2(${(Math.cos(e*Math.PI/3)*s).toFixed(4)}, ${(Math.sin(e*Math.PI/3)*s).toFixed(4)}));`).join(`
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
  float veil = mix(mix(${e.toFixed(2)}, ${n.toFixed(2)}, night), ${t.toFixed(2)}, water) + 0.22 * uMistSky.z;
  float cover = mix(1.0, veil, s);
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
  vec3 c = mix(uCloudShade, uCloudLit, lift);
  c = mix(c, uCloudRim.rgb, uCloudRim.a * top * smoothstep(0.45, 0.75, mott + 0.2));
  return c + gMistGlint * 0.06;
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
  gMistEdge = d + mistBillow(xz) * ${o.toFixed(3)};
  // (Fog softens the border further, about its middle, so the half-way stays where it was.)
  float fogW = 0.45 * uMistSky.z;
  m.r = 1.0 - smoothstep(${i.toFixed(2)} - fogW, ${a.toFixed(2)} + fogW, gMistEdge);
  return m;
}
`;function j(e,t,n,r=30){let i=new Uint8Array(e*e);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let s=Math.hypot(o+.5-t,a+.5-n);i[a*e+o]=s<=r?2:+(s<=r+8)}return{size:e,bytes:i,version:1,lights:[{x:t,z:n,great:!0}]}}export{E as C,O as S,j as T,v as _,d as a,g as b,r as c,e as d,n as f,f as g,h,s as i,C as l,k as m,u as n,o,t as p,a as r,A as s,i as t,w as u,D as v,_ as w,S as x,y};