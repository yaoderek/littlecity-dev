import{$ as e,A as t,B as n,C as r,D as i,H as a,L as o,M as s,T as c,V as l,X as u,Y as d,at as f,d as p,f as m,lt as h,nt as g,ot as _,p as v,w as y}from"./terrain2-BQe66AXN.js";import{F as b}from"./art-TWW7eSsH.js";import{At as x,Fn as S,In as C,Mn as w,Pn as T,a as E,l as D,n as O,r as k,s as A,t as j,u as ee}from"./plan-CApsrwNX.js";import{A as M}from"./land-B4Z9G1w2.js";import{F as te,I as ne,M as re,V as ie,j as ae,z as oe}from"./rig-WHjZ-CDy.js";import{At as se,Et as ce,Tt as le,_t as N,gt as ue,kt as P,mt as de}from"./route-CKWStEuq.js";import{An as fe,B as pe,Bn as me,C as he,Cn as ge,D as _e,Dn as ve,E as ye,Et as be,F as xe,Fn as Se,G as Ce,Gn as we,H as Te,Hn as Ee,I as De,In as Oe,J as ke,Jn as F,K as I,Kn as Ae,L as je,Ln as L,M as Me,Mn as R,N as Ne,Nn as z,O as Pe,On as Fe,P as B,Pn as Ie,Q as Le,R as V,Rn as Re,S as H,Sn as U,T as ze,Tn as Be,Tt as Ve,U as He,Un as Ue,V as We,Vn as Ge,W as Ke,Wn as qe,X as Je,Xn as Ye,Y as Xe,Yn as Ze,Z as Qe,_ as $e,_t as et,an as tt,at as nt,b as rt,bn as it,cn as at,ct as W,d as ot,dt as G,et as st,ft as ct,g as lt,gn as ut,gt as dt,h as ft,ht as pt,i as mt,in as ht,it as gt,j as _t,jn as vt,kn as yt,l as bt,lt as xt,mn as St,mt as Ct,n as wt,nn as Tt,nt as Et,on as Dt,ot as K,p as Ot,pn as kt,pt as At,q as jt,qn as q,rn as Mt,rt as Nt,s as Pt,sn as Ft,st as It,t as Lt,tt as Rt,ut as zt,v as Bt,vn as Vt,vt as Ht,x as Ut,xn as Wt,xt as Gt,y as Kt,yn as qt,yt as Jt,z as Yt,zn as Xt}from"./eyecam-CDd-7J-o.js";import{B as Zt,F as Qt,V as $t}from"./terrain-t4UNwfHX.js";import{l as en}from"./townmaker-DAmbmoIh.js";import{a as tn,c as nn,o as rn,r as an,t as on}from"./terrain.gen-DxSX29sC.js";import{t as sn}from"./dressing-delta-Ch2BmZQU.js";import{a as cn,n as ln,t as un}from"./cloud-C-YfG0-p.js";import{a as dn,i as fn,n as pn}from"./mapmarks-DjtnCpc1.js";import{A as mn,C as hn,E as gn,S as _n,T as vn,_ as yn,c as bn,d as xn,k as Sn,l as Cn,u as wn,w as Tn,y as En}from"./mist-BhVPIwnz.js";import{c as Dn,l as On,n as kn,o as An,s as jn,t as Mn,u as Nn}from"./sea-storm-CUDlcDdo.js";import{a as Pn,c as Fn,d as In,i as Ln,l as Rn,o as zn,p as Bn,r as Vn,s as Hn,t as Un}from"./stream-DuUpJXZO.js";import{a as Wn,c as Gn,i as Kn,n as qn,o as Jn,r as Yn,s as Xn,t as Zn}from"./worldmap-CuLI8V1z.js";import{t as Qn}from"./sea-wild-DDPZ0U62.js";var $n=class{real;m=null;visible=null;params=null;constructor(e){this.real=e}get base(){return this.real.base}setMatrix(e){let t=this.m??=Array(16);for(let n=0;n<16;n++)t[n]=e[n];this.real.setMatrix(e)}setVisible(e){this.visible=e,this.culled||this.real.setVisible(e)}setParams(e,t=0,n=0,r=0){this.params=[e,t,n,r],this.real.setParams(e,t,n,r)}release(){}culled=!1;cull(e){e!==this.culled&&(this.culled=e,this.real.setVisible(e?!1:this.visible??!0))}posedAt(){return this.m?[this.m[12],this.m[14]]:[NaN,NaN]}rebind(e){this.real=e,this.m&&e.setMatrix(this.m),this.visible!==null&&e.setVisible(this.visible),this.params&&e.setParams(...this.params)}},er=e=>e===tr?[NaN,NaN]:[e.base[12],e.base[14]],tr={base:[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],setMatrix(){},setVisible(){},setParams(){},release(){}},nr=t=>(...n)=>e(t,...n);function rr(e,t){let n=t.at;return n&&`socket`in n?`${e}:${t.type}@${n.socket}`:`${e}:${t.id}`}function ir(e,t,n={}){let r=new Map;for(let e of n.behaviours??Ze())r.set(`${e.category}:${e.type}`,e);let i=[...n.systems??Ye()],a=new Map,o=new Map,s=[],c=null,l=null,u=new Set,f=(e,t)=>{u.has(e)||(u.add(e),n.onError?n.onError(e,t):console.error(`life: ${e} failed and was switched off`,t))},p=e=>{try{e.behaviour.hooks.dispose?.(e.state,e.ctx)}catch(t){f(`${e.behaviour.category} '${e.behaviour.type}' (dispose)`,t)}},m=t=>{let n=t.dressing;if(!n)return;let i=new Set,a=(a,s)=>{let c=r.get(`${a}:${s.type}`);if(!c)return;let l=rr(a,s);i.has(l)&&(l=`${a}:${s.id}`),i.add(l);let u=e.instance(s.id)??tr,m=o.get(l);if(m&&m.behaviour===c){if(m.ctx.item=s,m.ctx.shape=t.shape,m.ctx.dressing=n,m.ctx.instance.rebind(u),m.itemId=s.id,[m.x,m.z]=er(u),m.hash!==s.hash){m.hash=s.hash;try{c.hooks.changed?.(m.state,m.ctx)}catch(e){f(`${a} '${s.type}' (changed)`,e),o.delete(l)}}return}m&&p(m);let h=d(t.shape.world.seed,s.id),g={item:s,seed:h,rand:nr(h),shape:t.shape,dressing:n,instance:new $n(u),stage:e};try{let[e,t]=er(u);o.set(l,{behaviour:c,state:c.hooks.create(s,g),ctx:g,hash:s.hash,itemId:s.id,x:e,z:t})}catch(e){o.delete(l),f(`${a} '${s.type}' (create)`,e)}};for(let e of n.props)a(`prop`,e);for(let e of n.actors)a(`actor`,e);for(let[e,t]of o)i.has(e)||(p(t),o.delete(e));s=[...o.values()]};function*h(n){if(!l){l={stage:e,signals:t,seed:n.shape.world.seed};let r=[];for(let e of i)try{a.set(e,e.create(l)),r.push(e)}catch(t){f(`system '${e.id}' (create)`,t)}i=r}for(let e of i){try{e.sync?.(a.get(e),n,c,l)}catch(t){f(`system '${e.id}' (sync)`,t)}yield}m(n),c=n}return{get counts(){return{behaviours:s.length,systems:i.length}},sync(e){let t=h(e);for(;!t.next().done;);},syncSteps:h,update(n){let r=globalThis.__lcCensus;if(l)for(let e=0;e<i.length;e++){let o=i[e];try{if(r){let e=performance.now();o.update(a.get(o),n,t,l),r.sys(o.id,performance.now()-e)}else o.update(a.get(o),n,t,l)}catch(t){f(`system '${o.id}' (update)`,t),i=i.filter(e=>e!==o),e--}}let c=!1,u=S()?new Map:null;for(let r=0;r<s.length;r++){let i=s[r],a=u?w[i.behaviour.type]:void 0;if(a!==void 0&&u){let t=u.get(i.behaviour.type);t===void 0&&u.set(i.behaviour.type,t=C(e,a));let n=t;if(n===null){let t=i.ctx.instance,[r,o]=i.ctx.item.at===null&&t instanceof $n?t.posedAt():[i.x,i.z];n=Number.isFinite(r)&&T(e,a,r,1,o)}if(i.ctx.instance instanceof $n&&i.ctx.instance.cull(n),n)continue}if(i.ctx.item.at===null){let[e,t]=i.ctx.instance.posedAt();if(x(e,t))continue}else if(x(i.x,i.z))continue;try{i.behaviour.hooks.update(i.state,n,t,i.ctx)}catch(e){f(`${i.behaviour.category} '${i.behaviour.type}' (update)`,e);for(let[e,t]of o)t===i&&o.delete(e);c=!0}}c&&(s=[...o.values()])},dispose(){for(let e of o.values())p(e);if(o.clear(),s=[],l)for(let e of i)try{e.dispose?.(a.get(e),l)}catch(t){f(`system '${e.id}' (dispose)`,t)}a.clear(),l=null,c=null}}}function ar(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function or(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Y={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},sr={basic:{uniforms:we([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:we([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:we([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:we([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:we([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new Me(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:we([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:we([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:we([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:we([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:we([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:we([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:we([Y.common,Y.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:we([Y.lights,Y.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};sr.physical={uniforms:we([sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var cr={r:0,b:0,g:0},lr=new It,ur=new K;ur.set(-1,0,0,0,1,0,0,0,1);function dr(e,t,n,r,i,a){let o=new Me(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new ye(1,1,1),new ut({name:`BackgroundCubeMaterial`,uniforms:L(sr.backgroundCube.uniforms),vertexShader:sr.backgroundCube.vertexShader,fragmentShader:sr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lr.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ur),l.material.toneMapped=Ne.getTransfer(i.colorSpace)!==St,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new Ht(2,2),new ut({name:`BackgroundMaterial`,uniforms:L(sr.background.uniforms),vertexShader:sr.background.vertexShader,fragmentShader:sr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ne.getTransfer(i.colorSpace)!==St,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(cr,Ue(e)),n.buffers.color.setClear(cr.r,cr.g,cr.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function fr(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function pr(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function mr(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(q(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&q(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&q(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function hr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new et,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gr=class extends Se{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new De(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ye(5,5,5),i=new ut({name:`CubemapFromEquirect`,uniforms:L(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Rt),new B(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_r=256,vr=3,yr=20,br=256,xr=16,Sr=3,Cr=new R,wr=new Me,Tr=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new B(1,10,null),this._boxMesh=new W(new ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Cr}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(wr));let h=new B(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_r,Ge(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_r:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Er(e,!1,!1),n=Math.log2(e)-vr;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Er(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mr()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jr()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Or(),this._integrationMaterial=kr());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/xr);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Sr)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(br*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ar());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Er(e,t,n){return new gr(e,{minFilter:Et,generateMipmaps:t,type:Le,colorSpace:gt,depthBuffer:n})}function Dr(e,t,n){return new ut({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Or(){return Dr(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${br}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kr(){return Dr(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xr}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ar(){return Dr(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yr}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jr(){return Dr(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mr(){return Dr(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nr(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new gr(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Tr(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Tr(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Pr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&F(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Fr(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Wt:it)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ir(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Lr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:me(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Rr(e,t,n){let r=new WeakMap,i=new z;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new V(h,p,m,u);g.type=jt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new vt(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function zr(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Br={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Vr(e,t,n,r,i,a){let o=new Se(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Pe;u.setAttribute(`position`,new I([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new I([0,2,0,0,2,0],2));let d=new ht({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new pt(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Se(t,n,{type:Le,depthBuffer:!1,stencilBuffer:!1}),c=new Se(t,n,{type:Le,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Te(t,n),a===!0&&(l.format=We,l.type=Be)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ne.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Br[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Hr=new qt,Ur=new Te(1,1),Wr=new xe(1),Gr=new V,Kr=new je,qr=new De,Jr=[],Yr=[],Xr=new Float32Array(16),Zr=new Float32Array(9),Qr=new Float32Array(4);function $r(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Jr[i];if(a===void 0&&(a=new Float32Array(i),Jr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ei(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ti(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ni(e,t){let n=Yr[t];n===void 0&&(n=new Int32Array(t),Yr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ri(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ii(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ei(n,t))return;e.uniform2fv(this.addr,t),ti(n,t)}}function ai(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ei(n,t))return;e.uniform3fv(this.addr,t),ti(n,t)}}function oi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ei(n,t))return;e.uniform4fv(this.addr,t),ti(n,t)}}function si(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ei(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ti(n,t)}else{if(ei(n,r))return;Qr.set(r),e.uniformMatrix2fv(this.addr,!1,Qr),ti(n,r)}}function ci(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ei(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ti(n,t)}else{if(ei(n,r))return;Zr.set(r),e.uniformMatrix3fv(this.addr,!1,Zr),ti(n,r)}}function li(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ei(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ti(n,t)}else{if(ei(n,r))return;Xr.set(r),e.uniformMatrix4fv(this.addr,!1,Xr),ti(n,r)}}function ui(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function di(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ei(n,t))return;e.uniform2iv(this.addr,t),ti(n,t)}}function fi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ei(n,t))return;e.uniform3iv(this.addr,t),ti(n,t)}}function pi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ei(n,t))return;e.uniform4iv(this.addr,t),ti(n,t)}}function mi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ei(n,t))return;e.uniform2uiv(this.addr,t),ti(n,t)}}function gi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ei(n,t))return;e.uniform3uiv(this.addr,t),ti(n,t)}}function _i(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ei(n,t))return;e.uniform4uiv(this.addr,t),ti(n,t)}}function vi(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function X(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?vi(Ur):Hr,n.setTexture2D(t||a,i)}function yi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Kr,i)}function bi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?vi(Wr):qr,n.setTextureCube(t||a,i)}function xi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Gr,i)}function Si(e){switch(e){case 5126:return ri;case 35664:return ii;case 35665:return ai;case 35666:return oi;case 35674:return si;case 35675:return ci;case 35676:return li;case 5124:case 35670:return ui;case 35667:case 35671:return di;case 35668:case 35672:return fi;case 35669:case 35673:return pi;case 5125:return mi;case 36294:return hi;case 36295:return gi;case 36296:return _i;case 35678:case 36198:case 36298:case 36306:case 35682:return X;case 35679:case 36299:case 36307:return yi;case 35680:case 36300:case 36308:case 36293:return bi;case 36289:case 36303:case 36311:case 36292:return xi}}function Ci(e,t){e.uniform1fv(this.addr,t)}function wi(e,t){let n=$r(t,this.size,2);e.uniform2fv(this.addr,n)}function Ti(e,t){let n=$r(t,this.size,3);e.uniform3fv(this.addr,n)}function Ei(e,t){let n=$r(t,this.size,4);e.uniform4fv(this.addr,n)}function Di(e,t){let n=$r(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Oi(e,t){let n=$r(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ki(e,t){let n=$r(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ai(e,t){e.uniform1iv(this.addr,t)}function ji(e,t){e.uniform2iv(this.addr,t)}function Mi(e,t){e.uniform3iv(this.addr,t)}function Ni(e,t){e.uniform4iv(this.addr,t)}function Pi(e,t){e.uniform1uiv(this.addr,t)}function Fi(e,t){e.uniform2uiv(this.addr,t)}function Ii(e,t){e.uniform3uiv(this.addr,t)}function Li(e,t){e.uniform4uiv(this.addr,t)}function Ri(e,t,n){let r=this.cache,i=t.length,a=ni(n,i);ei(r,a)||(e.uniform1iv(this.addr,a),ti(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?vi(Ur):Hr;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function zi(e,t,n){let r=this.cache,i=t.length,a=ni(n,i);ei(r,a)||(e.uniform1iv(this.addr,a),ti(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Kr,a[e])}function Bi(e,t,n){let r=this.cache,i=t.length,a=ni(n,i);ei(r,a)||(e.uniform1iv(this.addr,a),ti(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?vi(Wr):qr;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Vi(e,t,n){let r=this.cache,i=t.length,a=ni(n,i);ei(r,a)||(e.uniform1iv(this.addr,a),ti(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Gr,a[e])}function Hi(e){switch(e){case 5126:return Ci;case 35664:return wi;case 35665:return Ti;case 35666:return Ei;case 35674:return Di;case 35675:return Oi;case 35676:return ki;case 5124:case 35670:return Ai;case 35667:case 35671:return ji;case 35668:case 35672:return Mi;case 35669:case 35673:return Ni;case 5125:return Pi;case 36294:return Fi;case 36295:return Ii;case 36296:return Li;case 35678:case 36198:case 36298:case 36306:case 35682:return Ri;case 35679:case 36299:case 36307:return zi;case 35680:case 36300:case 36308:case 36293:return Bi;case 36289:case 36303:case 36311:case 36292:return Vi}}var Ui=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Si(t.type)}},Wi=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hi(t.type)}},Gi=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ki=/(\w+)(\])?(\[|\.)?/g;function qi(e,t){e.seq.push(t),e.map[t.id]=t}function Ji(e,t,n){let r=e.name,i=r.length;for(Ki.lastIndex=0;;){let a=Ki.exec(r),o=Ki.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){qi(n,l===void 0?new Ui(s,e,t):new Wi(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Gi(s),qi(n,e)),n=e}}}var Yi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ji(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Xi(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Z=37297,Zi=0;function Q(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Qi=new K;function $i(e){Ne._getMatrix(Qi,Ne.workingColorSpace,e);let t=`mat3( ${Qi.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(e)){case nt:return[t,`LinearTransferOETF`];case St:return[t,`sRGBTransferOETF`];default:return q(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ea(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Q(e.getShaderSource(t),r)}return i}function ta(e,t){let n=$i(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var na={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ra(e,t){let n=na[t];return n===void 0?(q(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ia=new R;function aa(){return Ne.getLuminanceCoefficients(ia),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ia.x.toFixed(4)}, ${ia.y.toFixed(4)}, ${ia.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function oa(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(la).join(`
`)}function sa(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ca(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function la(e){return e!==``}function ua(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function da(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fa=/^[ \t]*#include +<([\w\d./]+)>/gm;function pa(e){return e.replace(fa,ma)}function ma(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return pa(n)}var ha=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ga(e){return e.replace(ha,_a)}function _a(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function va(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ya={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ba(e){return ya[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var xa={302:`ENVMAP_MODE_REFRACTION`};function Sa(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:xa[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ca={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function wa(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ca[e.combine]||`ENVMAP_BLENDING_NONE`}function Ta(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ba(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Sa(n),d=wa(n),f=oa(n),p=sa(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(la).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(la).join(`
`),g.length>0&&(g+=`
`)):(h=[va(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(la).join(`
`),g=[va(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:ra(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,ta(`linearToOutputTexel`,n.outputColorSpace),aa(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(la).join(`
`)),o=pa(o),o=ua(o,n),o=da(o,n),s=pa(s),s=ua(s,n),s=da(s,n),o=ga(o),s=ga(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Xi(i,i.VERTEX_SHADER,v),x=Xi(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ea(i,b,`vertex`),n=ea(i,x,`fragment`);me(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):q(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Yi(i,m),w=ca(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Z)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Zi++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ea=0,Da=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oa(e),t.set(e,n)),n}},Oa=class{constructor(e){this.id=Ea++,this.code=e,this.usedTimes=0}};function ka(e){return e===1030||e===37490||e===36285}function Aa(e,t,n,r,i,a){let o=new st,s=new Da,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&q(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=sr[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,N=!!i.emissiveMap,ue=!!i.metalnessMap,P=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,F=!!i.specularIntensityMap,I=ve&&!!i.transmissionMap,Ae=ve&&!!i.thicknessMap,je=!!i.gradientMap,L=!!i.alphaMap,Me=i.alphaTest>0,R=!!i.alphaHash,z=!!i.extensions,Pe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let Fe=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,B={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?Fe.length-1:null,envMapSize:ie?Fe[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:N,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&ka(i.normalMap.format),metalnessMap:ue,roughnessMap:P,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:F,transmission:ve,transmissionMap:I,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:Me,alphaHash:R,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:N&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:P&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:F&&p(i.specularIntensityMap.channel),transmissionMapUv:I&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:L&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||L),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Ne.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:N&&i.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:z&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(z&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=sr[t];n=U.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ta(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ja(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ma(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Na(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Pa(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ma),r.length>1&&r.sort(t||Na),i.length>1&&i.sort(t||Na)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Fa(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Pa,e.set(t,[i])):n>=r.length?(i=new Pa,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ia(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new Me};break;case`SpotLight`:n={position:new R,direction:new R,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new Me,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new Me,groundColor:new Me};break;case`RectAreaLight`:n={color:new Me,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}function La(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ra=0;function za(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ba(e){let t=new Ia,n=La(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new R);let i=new R,a=new It,o=new It;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(za);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ra++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Va(e){let t=new Ba(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ha(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Va(e),t.set(n,[a])):r>=i.length?(a=new Va(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ua=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wa=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ga=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Ka=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],qa=new It,Ja=new R,Ya=new R;function Xa(e,t,n){let r=new ke,i=new vt,a=new vt,o=new z,s=new xt,c=new zt,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Ua,fragmentShader:Wa}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Pe;m.setAttribute(`position`,new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new W(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(q(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){q(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){q(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Se(i.x,i.y,{format:Tt,type:Le,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Te(i.x,i.y,jt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=pe,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ct,d.map.depthTexture.magFilter=ct}else l.isPointLight?(d.map=new gr(i.x),d.map.depthTexture=new xe(i.x,ve)):(d.map=new Se(i.x,i.y),d.map.depthTexture=new Te(i.x,i.y,ve)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=pe,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Rt,d.map.depthTexture.magFilter=Rt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ct,d.map.depthTexture.magFilter=ct);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ja.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ja),Ya.copy(e.position),Ya.add(Ga[t]),e.up.copy(Ka[t]),e.lookAt(Ya),e.updateMatrixWorld(),n.makeTranslation(-Ja.x,-Ja.y,-Ja.z),qa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(qa,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Se(i.x,i.y,{format:Tt,type:Le}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Za(e,t){function n(){let t=!1,n=new z,r=null,i=new z(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):P(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=at[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):P(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Me(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),M=te>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new z().fromArray(ae),ce=new z().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let N={};N[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),N[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),N[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function P(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(P(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:me(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:me(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:me(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:me(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?P(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):P(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?P(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(M&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):P(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):P(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)}function Te(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||N[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function F(){try{e.texSubImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function I(){try{e.compressedTexSubImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function L(){try{e.texStorage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function R(){try{e.texImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Ne(){try{e.texImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function B(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function Ie(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function V(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Me(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:P,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:R,texImage3D:Ne,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:V,texStorage2D:je,texStorage3D:L,texSubImage2D:ke,texSubImage3D:F,compressedTexSubImage2D:I,compressedTexSubImage3D:Ae,scissor:B,viewport:Ie,reset:Re}}function Qa(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Xt(`canvas`)}function v(e,t,n){let r=1,i=L(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),q(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&q(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];q(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||q(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?nt:Ne.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,q(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),ee(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),te(e)}function j(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}function ee(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function te(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ne=0;function re(){ne=0}function ie(){return ne}function ae(e){ne=e}function oe(){let e=ne;return e>=i.maxTextures&&q(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ne+=1,e}function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&Ae(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)q(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)q(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function N(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let P={[Ft]:e.REPEAT,[_t]:e.CLAMP_TO_EDGE,[G]:e.MIRRORED_REPEAT},de={[ct]:e.NEAREST,[Ct]:e.NEAREST_MIPMAP_NEAREST,[At]:e.NEAREST_MIPMAP_LINEAR,[Rt]:e.LINEAR,[Nt]:e.LINEAR_MIPMAP_NEAREST,[Et]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&q(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=se(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Ne.getPrimaries(Ne.workingColorSpace),r=o.colorSpace===``?null:Ne.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=je(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===We,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&_e(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Ee(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Ee(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=L(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=L(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,o,s){if(o.image.length!==6)return;let c=he(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Ne.getPrimaries(Ne.workingColorSpace),r=o.colorSpace===``?null:Ne.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=je(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);pe(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===We,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=L(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,F(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;I(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,F(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,F(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);I(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,F(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,F(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=F(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)}function Te(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&I(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=F(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),be(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)}function De(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}}let Oe=[];function ke(t){if(t.samples>0){if(I(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Oe.length=0,Oe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Oe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Oe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function F(e){return Math.min(i.maxSamples,e.samples)}function I(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ae(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ne.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&q(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):me(`WebGLTextures: Unsupported texture color space:`,n)),t}function L(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=oe,this.resetTextureUnits=re,this.getTextureUnits=ie,this.setTextureUnits=ae,this.setTexture2D=ce,this.setTexture2DArray=le,this.setTexture3D=N,this.setTextureCube=ue,this.rebindTextures=we,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=I,this.dispose=j}function $a(e,t){function n(n,r=``){let i,a=Ne.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var eo=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,to=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,no=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ce(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:eo,fragmentShader:to,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ro=class extends Ke{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new no,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new vt,C=null,w=null,T=new dt;T.viewport=new z;let E=new dt;E.viewport=new z;let D=[T,E],O=new ze,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Oe,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Oe,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Oe,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&q(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&q(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?We:pe,a=_.stencil?Be:ve);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Se(d.textureWidth,d.textureHeight,{format:Ve,type:ge,depthTexture:new Te(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Se(f.framebufferWidth,f.framebufferHeight,{format:Ve,type:ge,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Gt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null;function ie(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new dt,o.layers.enable(n),o.viewport=new z,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ce,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ae=new ar;ae.setAnimationLoop(ie),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},io=new It,ao=new K;ao.set(-1,0,0,0,1,0,0,0,1);function oo(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ue(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(io.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ao),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function so(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?q(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):q(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var co=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),lo=null;function uo(){return lo===null&&(lo=new Yt(co,16,16,Tt,Le),lo.name=`DFG_LUT`,lo.minFilter=Rt,lo.magFilter=Rt,lo.wrapS=_t,lo.wrapT=_t,lo.generateMipmaps=!1,lo.needsUpdate=!0),lo}var fo=class{constructor(e={}){let{canvas:t=Re(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ge}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([be,Mt,Dt]),g=new Set([ge,ve,fe,Be,Fe,yt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=kt;let j=0,ee=0,M=null,te=-1,ne=null,re=new z,ie=new z,ae=null,oe=new Me(0),se=0,ce=t.width,le=t.height,N=1,ue=null,P=null,de=new z(0,0,ce,le),pe=new z(0,0,ce,le),he=!1,_e=new ke,ye=new Xe,xe=!1,Ce=!1,we=new It,Te=new R,Ee=new z,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function F(){return M===null?N:1}let I=n;function je(e,n){return t.getContext(e,n)}let L,Pe,B,V,H,U,ze,Ve,He,Ue,We,Ge,Ke,Je,Ye,Ze,Qe,$e,et,tt,nt,rt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,G,!1),t.addEventListener(`webglcontextcreationerror`,st,!1),I===null){let t=`webgl2`;if(I=je(t,e),I===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,G,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),me(`WebGLRenderer: `+e.message),e}function at(){L=new Pr(I),L.init(),nt=new $a(I,L),Pe=new mr(I,L,e,nt),B=new Za(I,L),Pe.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),V=new Lr(I),H=new ja,U=new Qa(I,L,B,H,Pe,nt,V),ze=new Nr(T),Ve=new or(I),rt=new fr(I,Ve),He=new Fr(I,Ve,V,rt),Ue=new zr(I,He,Ve,rt,V),$e=new Rr(I,Pe,U),Ye=new hr(H),We=new Aa(T,ze,L,Pe,rt,Ye),Ge=new oo(T,H),Ke=new Fa,Je=new Ha(L),Qe=new dr(T,ze,B,Ue,p,s),Ze=new Xa(T,Ue,Pe),it=new so(I,V,Pe,B),et=new pr(I,L,V),tt=new Ir(I,L,V),V.programs=We.programs,T.capabilities=Pe,T.extensions=L,T.properties=H,T.renderLists=Ke,T.shadowMap=Ze,T.state=B,T.info=V}m!==1009&&(w=new Vr(m,t.width,t.height,o,r,i));let W=new ro(T,I);this.xr=W,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=L.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=L.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(e){e!==void 0&&(N=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){W.isPresenting?q(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*N),t.height=Math.floor(n*N),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*N,le*N).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,N=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)me(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){q(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),B.viewport(re.copy(de).multiplyScalar(F()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),B.scissor(ie.copy(pe).multiplyScalar(F()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){B.setScissorTest(he=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){P=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,G,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),Qe.dispose(),Ke.dispose(),Je.dispose(),U.dispose(),H.dispose(),ze.dispose(),Ue.dispose(),He.dispose(),rt.dispose(),it.dispose(),We.dispose(),W.dispose(),W.removeEventListener(`sessionstart`,mt),W.removeEventListener(`sessionend`,ht),gt.stop()};function ot(e){e.preventDefault(),qe(`WebGLRenderer: Context Lost.`),E=!0}function G(){qe(`WebGLRenderer: Context Restored.`),E=!1;let e=V.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;at(),V.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function st(e){me(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ct(e){let t=e.target;t.removeEventListener(`dispose`,ct),lt(t)}function lt(e){ut(e),H.remove(e)}function ut(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=et;if(c!==null&&(h=Ve.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*F()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*F()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(L.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function dt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),xe===!0&&Ye.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Je.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Ce=this.localClippingEnabled,xe=Ye.init(this.clippingPlanes,Ce),xe===!0&&Ye.setGlobalState(this.clippingPlanes,t),D!==null&&Ze.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dt(o,n,t,e),r.add(o)}else dt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}L.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(e){ft&&ft(e)}function mt(){gt.stop()}function ht(){gt.start()}let gt=new ar;gt.setAnimationLoop(pt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){ft=e,W.setAnimationLoop(e),e===null?gt.stop():gt.start()},W.addEventListener(`sessionstart`,mt),W.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){me(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=W.enabled===!0&&W.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(t),t=W.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Je.get(e,C.length),x.init(t),x.state.textureUnits=U.getTextureUnits(),C.push(x),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):_e.setFromProjectionMatrix(we,Ie,t.reversedDepth),Ce=this.localClippingEnabled,xe=Ye.init(this.clippingPlanes,Ce),b=Ke.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,T.sortObjects)}_t(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,P),Oe=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Oe&&Qe.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Ye.beginShadows();let i=x.state.shadowsArray;if(Ze.render(i,e,t),xe===!0&&Ye.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];bt(n,r,e,a)}Oe&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(b,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),Oe&&Qe.render(e),vt(b,e,t)}M!==null&&ee===0&&(U.updateMultisampleRenderTarget(M),U.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),rt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],U.setTextureUnits(x.state.textureUnits),xe===!0&&Ye.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=Ue.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&b.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),xe===!0&&Ye.setGlobalState(T.clippingPlanes,n),r&&B.viewport(re.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=L.has(`EXT_color_buffer_half_float`)||L.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Se(1,1,{generateMipmaps:!0,type:e?Le:ge,minFilter:Et,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),se=T.getClearAlpha(),se<1&&T.setClearColor(16777215,.5),T.clear(),Oe&&Qe.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),xe===!0&&Ye.setGlobalState(T.clippingPlanes,r),xt(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),L.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=De);let r=H.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=We.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ye.uniform),Ot(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function K(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Yi.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function At(e,t,n,r,i){t.isScene!==!0&&(t=De),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ne.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),b=x.state.lights;if(xe===!0&&(Ce===!0||e!==ne)){let t=e===ne&&r.id===te;Ye.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ye.numPlanes||v.numIntersection!==Ye.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Tt(r,t,i,s,h):wt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(B.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,Te.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,U),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,U),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,U),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,U)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,U),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,U),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,U));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&$e.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=uo()),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&jt(j,k),a&&r.fog===!0&&Ge.refreshFogUniforms(j,a),Ge.refreshMaterialUniforms(j,r,N,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Yi.upload(I,K(v),j,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Yi.upload(I,K(v),j,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,w),it.bind(n,w)}}return w}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,B.viewport(re),B.scissor(ie),B.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(de).multiplyScalar(N).floor(),ie.copy(pe).multiplyScalar(N).floor(),ae=he;if(n!==0&&(r=O),B.bindFramebuffer(I.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(re),B.scissor(ie),B.setScissorTest(ae),i){let r=H.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}te=-1};function Pt(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=M===null?null:H.get(M).__webglFramebuffer;B.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=M===null?null:H.get(M).__webglFramebuffer;B.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ae(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=I.TEXTURE_2D),B.activeTexture(I.TEXTURE0),B.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(I.UNPACK_ROW_LENGTH),b=B.getParameter(I.UNPACK_IMAGE_HEIGHT),x=B.getParameter(I.UNPACK_SKIP_PIXELS),S=B.getParameter(I.UNPACK_SKIP_ROWS),C=B.getParameter(I.UNPACK_SKIP_IMAGES);B.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(I.UNPACK_SKIP_PIXELS,l),B.pixelStorei(I.UNPACK_SKIP_ROWS,u),B.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);B.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);B.bindFramebuffer(I.READ_FRAMEBUFFER,null),B.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);B.bindFramebuffer(I.READ_FRAMEBUFFER,k),B.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);B.bindFramebuffer(I.READ_FRAMEBUFFER,null),B.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(I.UNPACK_ROW_LENGTH,y),B.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(I.UNPACK_SKIP_PIXELS,x),B.pixelStorei(I.UNPACK_SKIP_ROWS,S),B.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,B.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ie}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ne._getUnpackColorSpace()}};function po(e){let{shape:t}=e,n=e.anchors instanceof Map?t=>e.anchors.get(t):t=>e.anchors[t],r=new Map;for(let e of t.sockets)r.set(e.id,e);let i=new Map,a=new Map,o=e=>{for(let t of e.sockets)r.set(t.id,t);for(let t of e.props)i.set(t.id,t),a.set(t.id,t);for(let t of e.actors)i.set(t.id,t)};e.dressing&&o(e.dressing);let s=new Map,c=new Map,l=new Set,u=t=>{let i=s.get(t);if(i!==void 0)return i;let o=r.get(t),c=null;if(o&&!l.has(`s:${t}`)){l.add(`s:${t}`);let r=n(t);if(r)c=Array.from(r);else{let t=o.owner===void 0?void 0:a.get(o.owner);if(t){let n=d(t.id),r=n?e.propOutput?.(t,n.span)?.anchors?.[o.name??o.type]:void 0;n&&r&&(c=ie(n.frame,r))}c??=Zt(o)}l.delete(`s:${t}`)}return s.set(t,c),c},d=e=>{let t=c.get(e);if(t!==void 0)return t;let n=i.get(e),r=null;return n&&n.at&&!l.has(`i:${e}`)&&(l.add(`i:${e}`),r=Qt(n.at,u),l.delete(`i:${e}`)),c.set(e,r),r},f=(e,t)=>{for(let t of e)s.delete(t);for(let e of t)c.delete(e)};return{socket:u,item:d,forget:f,change:(e,n)=>{for(let e of n){for(let t of e.sockets)r.delete(t.id),s.delete(t.id);for(let t of e.props)i.delete(t.id),a.delete(t.id),c.delete(t.id);for(let t of e.actors)i.delete(t.id),c.delete(t.id)}if(n.length>0)for(let e of t.sockets)r.has(e.id)||r.set(e.id,e);for(let t of e)o(t),f(t.sockets.map(e=>e.id),[...t.props,...t.actors].map(e=>e.id))}}}function mo(e){let t=Math.max(1,Math.min(3,e||1));if(t<1.5)return[{pixelRatio:t,superSample:2,halfInk:!1},{pixelRatio:t,superSample:1.5,halfInk:!1},{pixelRatio:t,superSample:1,halfInk:!1},{pixelRatio:t,superSample:1,halfInk:!0},{pixelRatio:t*.75,superSample:1,halfInk:!1,rough:!0},{pixelRatio:t*.5,superSample:1,halfInk:!1,rough:!0}];let n=[{pixelRatio:t,superSample:1,halfInk:!1}];for(let e of[2.5,2])e<t-.25&&n.push({pixelRatio:e,superSample:1,halfInk:!1});let r=Math.min(t,2);n.push({pixelRatio:r,superSample:1,halfInk:!0}),r>1.5&&n.push({pixelRatio:1.5,superSample:1,halfInk:!0});for(let e of[1,.7])n.push({pixelRatio:e,superSample:1,halfInk:!1,rough:!0});return n}function ho(e,t,n){let r=e[0],i=e[1];if(!r||!i||r.superSample<=1||i.superSample>=r.superSample)return 0;let a=r.pixelRatio*r.superSample;return+(t*a*n*a>1e7)}var go=/swiftshader|llvmpipe|softpipe|basic render|software/i,_o=/intel.*\bu?hd graphics|intel.*\bgma\b|mali-(4|t|g31|g5[127]\b|g68)|adreno[^0-9]*([2-5]\d\d|6[01]\d)\b|powervr|videocore|radeon.*\br[2-5]\b/i;function vo(e,t){if(go.test(t.gpu))return e.length-1;if(!_o.test(t.gpu)&&!(t.memory!==void 0&&t.memory<=2))return 0;let n=e.findIndex(e=>e.superSample===1&&e.pixelRatio<=2);return Math.max(0,n)}var $={window:2e3,settle:1500,pause:250,slowMedian:21,slowShare:.1,longFrame:34,longRatio:1.6,verySlow:30,crawl:50,stall:100,roughAt:36,worth:.85,worthLong:.5,ownPace:1.2,fewest:5,busySlow:60,fastMedian:17.5,fastP90:20,fastShare:.08,trial:12e3,slowWindows:2,fastWindows:5,backoff:3e4,waitForMotion:3e3};function yo(e){return e!==void 0&&(e.rough===!0||e.halfInk&&e.pixelRatio<1.5)}function bo(e,t=0,n=()=>!1,r={}){let i=Math.max(0,Math.min(e-1,t)),a=0,o=$.settle,s=[],c=[],l=0,u=0,d=0,f=null,p=0,m=$.backoff,h=!1,g=null,_=null,v=null,y=null,b=t>0,x=e=>[...e].sort((e,t)=>e-t)[e.length>>1]??0,S=()=>{let e={verdict:`ok`,median:0,long:0};if(s.length<$.fewest){let t=x(c);return c.length>=$.fewest&&t>$.busySlow?{verdict:`slow`,median:t,long:0}:e}let t=(s.filter(e=>e>$.pause).length*2>=s.length?[...s]:s.filter(e=>e<=$.pause)).sort((e,t)=>e-t);if(t.length<$.fewest)return e;let n=t[t.length>>1],r=t[Math.floor(t.length*.9)];if(v&&n<=v.median*$.ownPace){let e=t.filter(e=>e>v.median*$.longRatio).length/t.length;if(e<=Math.max($.slowShare,v.long*1.5))return{verdict:`fast`,median:n,long:e}}let i=Math.min($.longFrame,n*$.longRatio),a=t.filter(e=>e>i).length/t.length;return n>$.slowMedian||a>=$.slowShare?{verdict:`slow`,median:n,long:a}:{verdict:n<=$.fastMedian&&r<=$.fastP90&&a<=$.fastShare?`fast`:`ok`,median:n,long:a}},C=t=>{let r=t>$.stall?e-1:Math.min(e-1,i+(t>$.crawl?2:1));if(t<=$.roughAt)for(;r>i&&n(r);)r--;return r},w=e=>_?_.median>$.slowMedian?e.median<=_.median*$.worth:e.median<=_.median*1.1&&e.long<=_.long*$.worthLong:!0;return{get level(){return i},frame(e,t,x=!1,T=0){if(a+=Math.min(e,$.window/2),g){if(t||g.now||a-g.since>=$.waitForMotion){let{to:e,up:t}=g;return t&&(f={from:i,until:a+$.settle+$.trial}),h=t,g=null,i=e,o=a+$.settle,s=[],c=[],l=a,e}return null}if(a<o)return l=a,null;if(x?c.push(Math.max(0,e-T)):s.push(e),a-l<$.window||s.length+c.length<$.fewest)return null;let E=S(),{verdict:D,median:O}=E,k=D===`slow`&&O>$.verySlow;if(s=[],c=[],l=a,D===`slow`){if(d=0,u++,f&&a<=f.until)return n(f.from)&&O<=$.roughAt?(f=null,null):(g={to:f.from,since:a,up:!1},f=null,v=null,p=a+m,m*=2,u=0,null);let e=C(O);if(r.roughWindows!==void 0&&u<r.roughWindows)for(;e>i&&n(e);)e--;return(O>$.crawl?u>=2:u>=$.slowWindows||k)&&(e>i?(b=!1,_??={from:i,median:O,long:E.long},g={to:e,since:a,up:!1,now:O>$.crawl},u=0,h&&(p=a+m,m*=2)):_?(w(E)||(v={median:Math.max(O,_.median),long:Math.max(E.long,_.long)},_.from<i&&(g={to:_.from,since:a,up:!0})),_=null,u=0):b&&(b=!1,v={median:O,long:E.long},u=0)),null}v&&O>0&&O<v.median*.7&&(v=null),_&&D!==`ok`&&(O>0&&i>_.from&&_.median>$.crawl&&(y=_.from),_=null),u=0,f&&a>f.until&&(f=null);let A=r.climbFromRough===!0&&n(i)&&D===`ok`;if(D===`fast`||A){d++;let e=n(i)&&r.climbWindows!==void 0?r.climbWindows:$.fastWindows;d>=e&&i>0&&a>=p&&(g={to:y!==null&&y<i?y:i-1,since:a,up:!0},y=null,d=0)}else d=0;return null}}}function xo(e,t){let n=new Set(t);return[...new Set([...e,...t])].filter(e=>n.has(e))}function So(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function Co(e,t){let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let r of n){let n=t[r];if(!n||!So(e[r],n))return!1}return!0}function wo(e,t,n,r=()=>performance.now()){let i=r();for(let a=0;a<e.length;a++)if(t(e[a]),r()-i>=n)return e.slice(a+1);return[]}function To(e,t,n,r=()=>performance.now()){let i=r();for(let a=0;a<e.length;a++){if(!t(e[a],i+n))return e.slice(a);if(r()-i>=n)return e.slice(a+1)}return[]}var Eo=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function Do(e,t){let n=e.weights,r=n.winter*Eo((e.cold-.6)/.3),i=n.winter*P.frostMix*(1-.5*t.cover),a={on:!1,season:[n.spring,n.summer,n.autumn,n.winter],trees:[e.turn,e.bare,e.blossom,e.cold],snow:[t.cover,t.thaw,t.snow,r],wet:[t.wet,t.rain,t.cloud,i],fog:t.fog,flash:t.flash};return a.on=n.summer<1||e.turn>0||e.bare>0||e.blossom>0||[...a.snow,...a.wet,a.fog,a.flash].some(e=>e>0),a}var Oo=(e,t)=>typeof t==`number`?[e[0]*t,e[1]*t,e[2]*t]:[e[0]*t[0],e[1]*t[1],e[2]*t[2]],ko=(e,t,n)=>e+(t-e)*n,Ao=(e,t,n)=>[ko(e[0],t[0],n),ko(e[1],t[1],n),ko(e[2],t[2],n)];function jo(e,t){if(!t.on)return e;let[n,,r,i]=t.season,[a,o,s]=t.wet,c=Oo(e.tint,Ao([1,1,1],[.965,.985,1.03],i));c=Oo(c,Ao([1,1,1],[1.025,1,.945],r)),c=Oo(c,1-.07*s-.06*o);let l=Oo(e.shade,Ao([1,1,1],[.96,.98,1.04],i)),u=e.sat*(1+.05*n-.1*i-.28*s),d=e.chroma*(1+.07*r),f=e.cast*(1-.75*s),p=Ao(e.lift,[e.lift[0]+.035,e.lift[1]+.035,e.lift[2]+.045],s*.6+a*.1),m=t.flash;return{...e,tint:Ao(c,[1.25,1.25,1.32],m*.6),shade:Ao(l,[1.1,1.1,1.2],m*.6),lift:Ao(p,[.12,.12,.16],m),sat:u,chroma:d,cast:f}}function Mo(e){let t=e=>{let[t,n,r]=te(e);return[t/255,n/255,r/255]},n=t(g.paper);if(!e.on)return n;let[,,r,i]=e.season;return n=Ao(n,t(P.paperAutumn),r),n=Ao(n,t(P.paperWinter),i),Ao(n,t(P.paperGrey),Math.min(1,e.wet[2]*.6+e.wet[1]*.4))}var No=NaN;function Po(e=performance.now()){No=e}var Fo=class{ms;need;waitMax;waited=0;constructor(e,t=1,n=2){this.ms=e,this.need=t,this.waitMax=n}budget(e=performance.now()){if(Number.isNaN(No))return this.ms;let t=12-(e-No);return t>=this.need?(this.waited=0,Math.min(this.ms,t)):this.waited>=this.waitMax?(this.waited=0,this.ms):(this.waited++,0)}},Io=65535,Lo=1536,Ro=32,zo=class{capacity=0;count=0;garbage=0;position=new Float32Array;normal=new Int8Array;color=new Uint8Array;ink=new Uint16Array;slot=new Uint16Array;entries=new Map;generation=0;min=[1/0,1/0,1/0];max=[-1/0,-1/0,-1/0];beamEntries=0;solidEntries=0;edits=0;slotted=0;dirty=[];slotDirty=[];cardPlans=!1;plan=[];planned=!1;put(e,t,n,r){let i=this.entries.get(e),a=r??i?.slot??0;this.edits++,i&&(this.retire(i),i.slot!==0&&this.slotted--,this.entries.delete(e));let o=n.position.length/3;this.reserve(o);let s=this.count,c=Uo(this,s,n,a),l=c>0,u=c<o;this.count+=o;let d={key:e,hash:t,offset:s,count:o,slot:a,beams:l,solid:u};return this.entries.set(e,d),a!==0&&this.slotted++,l&&this.beamEntries++,u&&this.solidEntries++,o>0&&(this.mark(this.dirty,s,s+o),this.mark(this.slotDirty,s,s+o),Bo(this,n.position)),d}putPacked(e,t,n,r){let i=this.entries.get(e),a=r??i?.slot??0;this.edits++,i&&(this.retire(i),i.slot!==0&&this.slotted--,this.entries.delete(e));let o=n.count;this.reserve(o);let s=this.count;this.position.set(n.position,s*3),this.normal.set(n.normal,s*4),this.color.set(n.color,s*4),this.ink.set(n.ink,s*2),this.slot.fill(a,s,s+o);let c=n.mist>0,l=n.mist<o;this.count+=o;let u={key:e,hash:t,offset:s,count:o,slot:a,beams:c,solid:l};if(this.entries.set(e,u),a!==0&&this.slotted++,c&&this.beamEntries++,l&&this.solidEntries++,o>0){this.mark(this.dirty,s,s+o),this.mark(this.slotDirty,s,s+o);for(let e=0;e<3;e++)n.min[e]<this.min[e]&&(this.min[e]=n.min[e]),n.max[e]>this.max[e]&&(this.max[e]=n.max[e])}return u}remove(e){let t=this.entries.get(e);return t?(this.edits++,this.retire(t),t.slot!==0&&this.slotted--,this.entries.delete(e),this.maybeCompact(),!0):!1}setSlot(e,t){e.slot!==t&&(this.edits++,this.entries.get(e.key)===e&&(this.slotted+=(t===0?0:1)-(e.slot===0?0:1)),e.slot=t,this.slot.fill(t,e.offset,e.offset+e.count),this.mark(this.slotDirty,e.offset,e.offset+e.count))}hasDirty(){return this.dirty.length>0||this.slotDirty.length>0}takeDirty(){let e={data:this.dirty,slots:this.slotDirty};return this.dirty=[],this.slotDirty=[],this.plan=[],this.planned=!1,e}compact(){if(this.garbage===0)return;let e=[...this.entries.values()].sort((e,t)=>e.offset-t.offset),t=0,n=-1,r=[];for(let i of e){if(i.offset!==t){n<0&&(n=t),this.position.copyWithin(t*3,i.offset*3,(i.offset+i.count)*3),this.normal.copyWithin(t*4,i.offset*4,(i.offset+i.count)*4),this.color.copyWithin(t*4,i.offset*4,(i.offset+i.count)*4),this.ink.copyWithin(t*2,i.offset*2,(i.offset+i.count)*2),this.slot.copyWithin(t,i.offset,i.offset+i.count);let e=r.length;e>0&&r[e-3]+r[e-1]===i.offset&&r[e-2]+r[e-1]===t?r[e-1]+=i.count:i.count>0&&r.push(i.offset,t,i.count),i.offset=t}t+=i.count}let i=this.count;if(this.count=t,this.garbage=0,this.planMoves(r,n,i))return;let a=n>=0?n:t,o=e=>{let r=e.filter(e=>e[0]<a).map(e=>[e[0],Math.min(e[1],a)]);return n>=0&&n<t&&r.push([n,t]),r};this.dirty=o(this.dirty),this.slotDirty=o(this.slotDirty)}planMoves(e,t,n){let r=this.plan,i=r!==null&&(!this.planned||r.length===3&&r[0]===0&&r[1]===0);if(!this.cardPlans||!i||t<0)return!1;let a=this.planned?r[2]:n,o=[0,0,Math.min(t,a)];for(let t=0;t<e.length;t+=3){let n=Math.min(e[t+2],a-e[t]);n>0&&o.push(e[t],e[t+1],n)}this.plan=o,this.planned=!0;let s=n=>{let r=[];for(let i of n){i[0]<t&&r.push([i[0],Math.min(i[1],t)]);for(let t=0;t<e.length;t+=3){let n=Math.max(i[0],e[t]),a=Math.min(i[1],e[t]+e[t+2]);a>n&&r.push([n-e[t]+e[t+1],a-e[t]+e[t+1]])}}let i=[];for(let e of r)this.mark(i,e[0],e[1]);return i};return this.dirty=s(this.dirty),this.slotDirty=s(this.slotDirty),!0}keepPlace(){this.plan&&!this.planned&&(this.plan=[0,0,this.count]),this.planned=!0}clear(){this.entries.clear(),this.slotted=0,this.count=0,this.garbage=0,this.beamEntries=0,this.solidEntries=0,this.dirty=[],this.slotDirty=[],this.min.fill(1/0),this.max.fill(-1/0)}fit(e=.1){this.compact();let t=this.capacity-this.count;if(t<=Lo||t<=this.count*e)return;let n=this.count,r=(e,t)=>e.slice(0,n*t);this.position=r(this.position,3),this.normal=r(this.normal,4),this.color=r(this.color,4),this.ink=r(this.ink,2),this.slot=r(this.slot,1),this.capacity=n,this.generation++,this.keepPlace()}*fitSteps(e=.1,t=131072){let n=this.edits,r=this.generation,i=this.count-this.garbage,a=()=>this.edits!==n||this.generation!==r||this.count-this.garbage!==i,o=this.capacity-i;if(o<=Lo||o<=i*e)return!1;let s=[...this.entries.values()].sort((e,t)=>e.offset-t.offset),c=[],l=0;for(let e of s)c.push(l),l+=e.count;let u=function*(e,n){let r=new e.constructor(i*n),o=0;for(let i=0;i<s.length;i++){let l=s[i];for(let s=0;s<l.count;){let u=Math.min(l.count-s,Math.max(1,t-o));if(r.set(e.subarray((l.offset+s)*n,(l.offset+s+u)*n),(c[i]+s)*n),s+=u,o+=u,o>=t&&(o=0,yield,a()))return r}}return yield,r},d=yield*u(this.position,3);if(a())return!1;let f=yield*u(this.normal,4);if(a())return!1;let p=yield*u(this.color,4);if(a())return!1;let m=yield*u(this.ink,2);if(a())return!1;let h=yield*u(this.slot,1);if(a())return!1;let g=[],_=-1;s.forEach((e,t)=>{let n=c[t],r=g.length;e.offset!==n&&(_<0&&(_=n),r>0&&g[r-3]+g[r-1]===e.offset&&g[r-2]+g[r-1]===n?g[r-1]+=e.count:e.count>0&&g.push(e.offset,n,e.count)),e.offset=n});let v=this.count;return this.position=d,this.normal=f,this.color=p,this.ink=m,this.slot=h,this.count=l,this.garbage=0,this.capacity=l,this.generation++,_<0?this.keepPlace():this.planMoves(g,_,v)||(this.dirty=[],this.slotDirty=[],this.plan=null,this.planned=!0),!0}release(){this.clear(),this.position=new Float32Array,this.normal=new Int8Array,this.color=new Uint8Array,this.ink=new Uint16Array,this.slot=new Uint16Array,this.capacity=0,this.generation++,this.plan=null,this.planned=!0}retire(e){e.count>0&&(this.position.fill(0,e.offset*3,(e.offset+e.count)*3),this.mark(this.dirty,e.offset,e.offset+e.count),this.garbage+=e.count),e.beams&&this.beamEntries--,e.solid&&this.solidEntries--}maybeCompact(){this.garbage>4096&&this.garbage>this.count*.4&&this.compact()}reserve(e){if(this.count+e<=this.capacity){this.maybeCompact();return}if(this.compact(),this.count+e<=this.capacity)return;let t=Math.max(Lo,Math.ceil((this.count+e)*1.5)),n=(e,n)=>{let r=new e.constructor(t*n);return r.set(e.subarray(0,this.count*n)),r};this.position=n(this.position,3),this.normal=n(this.normal,4),this.color=n(this.color,4),this.ink=n(this.ink,2),this.slot=n(this.slot,1),this.capacity=t,this.generation++,this.keepPlace()}mark(e,t,n){for(let r of e)if(t<=r[1]&&n>=r[0]){r[0]=Math.min(r[0],t),r[1]=Math.max(r[1],n);return}if(e.push([t,n]),e.length<=Ro)return;e.sort((e,t)=>e[0]-t[0]);let r=1,i=1/0;for(let t=1;t<e.length;t++){let n=e[t][0]-e[t-1][1];n<i&&(r=t,i=n)}e[r-1][1]=Math.max(e[r-1][1],e[r][1]),e.splice(r,1)}};function Bo(e,t){let{min:n,max:r}=e;for(let e=0;e<t.length;e+=3){let i=t[e],a=t[e+1],o=t[e+2];i<n[0]&&(n[0]=i),i>r[0]&&(r[0]=i),a<n[1]&&(n[1]=a),a>r[1]&&(r[1]=a),o<n[2]&&(n[2]=o),o>r[2]&&(r[2]=o)}}function Vo(e){return e.pattern.some(Ho)}var Ho=e=>(e&127)===re.beam||(e&127)==28;function Uo(e,t,n,r){let i=n.position.length/3;e.position.set(n.position,t*3);let a=Wo(e,t,n,0,i);return e.slot.fill(r,t,t+i),a}function Wo(e,t,n,r,i){let{normal:a,color:o,ink:s}=e,c=n.normal,l=n.color,u=n.pattern,d=n.inkId,f=n.edge,p=n.sway,m=0;for(let e=r;e<i;e++){let n=(t+e)*4;a[n]=Math.round(c[e*3]*127),a[n+1]=Math.round(c[e*3+1]*127),a[n+2]=Math.round(c[e*3+2]*127),a[n+3]=Math.round(p[e]*127),o[n]=l[e*3],o[n+1]=l[e*3+1],o[n+2]=l[e*3+2];let r=u[e];o[n+3]=r,Ho(r)&&m++;let i=(t+e)*2;s[i]=d[e];let h=f[e]*256;s[i+1]=h>=Io?Io:h<=0?0:Math.round(h)}return m}var Go=32768;function*Ko(e,t=Go){let n=e.position.length/3,r={count:n,position:e.position,normal:new Int8Array(n*4),color:new Uint8Array(n*4),ink:new Uint16Array(n*2),mist:0,min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]};for(let i=0;i<n;i+=t){let a=Math.min(n,i+t);r.mist+=Wo(r,0,e,i,a);let o=e.position,{min:s,max:c}=r;for(let e=i*3;e<a*3;e+=3){let t=o[e],n=o[e+1],r=o[e+2];t<s[0]&&(s[0]=t),t>c[0]&&(c[0]=t),n<s[1]&&(s[1]=n),n>c[1]&&(c[1]=n),r<s[2]&&(s[2]=r),r>c[2]&&(c[2]=r)}a<n&&(yield)}return r}var qo=null,Jo=new Map;function Yo(e){return(!qo||qo.count<e)&&(qo=new _e(new Uint16Array(Math.max(e,1536,(qo?.count??0)*2)),1,!1)),Jo.set(qo,(Jo.get(qo)??0)+1),qo}function Xo(e,t){let n=(Jo.get(t)??1)-1;(n>0||t===qo)&&e.deleteAttribute(`slot`),n>0?Jo.set(t,n):Jo.delete(t)}var Zo={position:{size:3,bytes:12,type:5126,normalized:!1},normal:{size:4,bytes:4,type:5120,normalized:!0},color:{size:4,bytes:4,type:5121,normalized:!0},ink:{size:2,bytes:4,type:5123,normalized:!1},slot:{size:1,bytes:2,type:5123,normalized:!1}},Qo=e=>e,$o=[`position`,`normal`,`color`,`ink`],es=new WeakMap;function ts(e){let t=es.get(e);return t||es.set(e,t={now:null,users:new Map}),t}function ns(e,t){let n=ts(e);if(!n.now||n.now.count<t){let r=Math.max(t,1536,(n.now?.count??0)*2);n.now&&!n.users.has(n.now)&&e.deleteBuffer(n.now.buffer);let i=e.createBuffer();e.bindBuffer(e.COPY_WRITE_BUFFER,i),e.bufferData(e.COPY_WRITE_BUFFER,r*Zo.slot.bytes,e.STATIC_DRAW),e.bindBuffer(e.COPY_WRITE_BUFFER,null),n.now=new Je(i,Zo.slot.type,1,Zo.slot.bytes,r,!1)}return n.users.set(n.now,(n.users.get(n.now)??0)+1),n.now}function rs(e,t,n){let r=ts(e);t.deleteAttribute(`slot`);let i=(r.users.get(n)??1)-1;if(i>0)return void r.users.set(n,i);r.users.delete(n),n!==r.now&&e.deleteBuffer(n.buffer)}var is=class{cull;gl;pool=new zo;mesh;overlay;geometry=new Pe;generation=-1;views=[];held=!1;veiled=!1;coarse=!1;zero=null;cardBufs=[null,null,null,null];cardSlot=null;cardRoom=0;cardZero=null;constructor(e,t,n,r=null){this.cull=n,this.gl=r,this.mesh=new W(this.geometry,e),this.overlay=new W(this.geometry,t);for(let e of[this.mesh,this.overlay])e.matrixAutoUpdate=!1,e.frustumCulled=n,e.visible=!1}addView(e){let t=new W(this.geometry,e);return t.matrixAutoUpdate=!1,t.frustumCulled=!1,this.views.push(t),t}sync(){let e=this.pool,t=!0;if(this.gl)t=this.syncCard(this.gl);else if(e.generation!==this.generation){this.generation=e.generation,this.zero&&Xo(this.geometry,this.zero),this.zero=null,this.geometry.dispose();let t=new Pe,n=(e,t,n)=>{let r=new _e(e,t,n);return r.setUsage(He),r};t.setAttribute(`position`,n(e.position,3,!1)),t.setAttribute(`normal`,n(e.normal,4,!0)),t.setAttribute(`color`,n(e.color,4,!0)),t.setAttribute(`ink`,n(e.ink,2,!1)),e.slotted>0?t.setAttribute(`slot`,n(e.slot,1,!1)):t.setAttribute(`slot`,this.zero=Yo(e.capacity)),this.cull||(t.boundingSphere=new Vt(new R(y/2,0,c/2),y)),this.geometry=t,this.mesh.geometry=t,this.overlay.geometry=t;for(let e of this.views)e.geometry=t;e.takeDirty()}else if(!e.hasDirty()&&!(this.zero&&e.slotted>0))t=!1;else{let{data:n,slots:r}=e.takeDirty();if(t=n.length>0||r.length>0,this.mark(`position`,3,n),this.mark(`normal`,4,n),this.mark(`color`,4,n),this.mark(`ink`,2,n),!this.zero)this.mark(`slot`,1,r);else if(e.slotted>0){Xo(this.geometry,this.zero),this.zero=null;let n=new _e(e.slot,1,!1);n.setUsage(He),this.geometry.setAttribute(`slot`,n),t=!0}}this.geometry.setDrawRange(0,e.count);let n=e.count-e.garbage>0;if(this.mesh.visible=n&&!this.held&&!this.veiled&&!this.coarse&&e.solidEntries>0,this.overlay.visible=n&&!this.held&&!this.veiled&&!this.coarse&&e.beamEntries>0,this.cull&&n){let{min:t,max:n}=e,r=this.bounds,i=this.geometry.boundingSphere;i&&i===this.sphereOf&&r[0]===t[0]&&r[1]===t[1]&&r[2]===t[2]&&r[3]===n[0]&&r[4]===n[1]&&r[5]===n[2]||(i??=this.geometry.boundingSphere=new Vt,i.center.set((t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2),i.radius=Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2])/2+2,this.sphereOf=i,r[0]=t[0],r[1]=t[1],r[2]=t[2],r[3]=n[0],r[4]=n[1],r[5]=n[2])}return t}bounds=new Float64Array(6);sphereOf=null;mark(e,t,n){if(n.length===0)return;let r=this.geometry.getAttribute(e);for(let e=0;e<n.length;e++)r.addUpdateRange(n[e][0]*t,(n[e][1]-n[e][0])*t);r.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.overlay.removeFromParent();for(let e of this.views)e.removeFromParent();this.zero&&Xo(this.geometry,this.zero),this.zero=null,this.gl&&this.cardZero&&rs(this.gl,this.geometry,this.cardZero),this.cardZero=null,this.geometry.dispose(),this.gl&&this.dropCard(this.cardBufs.slice(),this.cardSlot),this.cardBufs.fill(null),this.cardSlot=null,this.cardRoom=0}restored(){this.cardBufs.fill(null),this.cardSlot=null,this.cardRoom=0,this.cardZero=null,this.gl&&es.delete(this.gl),this.generation=-1}syncCard(e){let t=this.pool;if(t.cardPlans=!0,t.generation!==this.generation||t.planned){this.generation=t.generation;let n=this.cardRoom>0&&this.cardBufs[0]?t.plan:null,r=n!==null&&n.length>0,{data:i,slots:a}=t.takeDirty(),o=new Pe,s=this.cardBufs.slice(),l=this.cardSlot;for(let a=0;a<$o.length;a++){let c=$o[a],l=Zo[c],u=this.cardBuffer(e,l.bytes,r?s[a]:null,n);r?this.send(e,t[c],l.size,l.bytes,i):this.sendWhole(e,t[c],l.size,t.count),this.cardBufs[a]=u,o.setAttribute(c,Qo(new Je(u,l.type,l.size,l.bytes/l.size,t.capacity,l.normalized)))}if(this.cardSlot=null,t.slotted>0){let i=r&&l!==null;this.cardSlot=this.cardBuffer(e,Zo.slot.bytes,i?l:null,n),i?this.send(e,t.slot,1,Zo.slot.bytes,a):this.sendWhole(e,t.slot,1,t.count),o.setAttribute(`slot`,Qo(new Je(this.cardSlot,Zo.slot.type,1,Zo.slot.bytes,t.capacity,!1)))}else o.setAttribute(`slot`,Qo(ns(e,t.capacity)));e.bindBuffer(e.COPY_READ_BUFFER,null),e.bindBuffer(e.COPY_WRITE_BUFFER,null),this.cardZero&&rs(e,this.geometry,this.cardZero),this.cardZero=t.slotted>0?null:o.getAttribute(`slot`),this.geometry.dispose(),this.dropCard(s,l),this.cardRoom=t.capacity,this.cull||(o.boundingSphere=new Vt(new R(y/2,0,c/2),y)),this.geometry=o,this.mesh.geometry=o,this.overlay.geometry=o;for(let e of this.views)e.geometry=o;return!0}if(!t.hasDirty()&&!(this.cardZero&&t.slotted>0))return!1;let{data:n,slots:r}=t.takeDirty(),i=n.length>0||r.length>0;for(let r=0;r<$o.length&&n.length!==0;r++){let i=$o[r],a=Zo[i];e.bindBuffer(e.COPY_WRITE_BUFFER,this.cardBufs[r]),this.send(e,t[i],a.size,a.bytes,n)}return this.cardZero?t.slotted>0&&(rs(e,this.geometry,this.cardZero),this.cardZero=null,this.cardSlot=this.cardBuffer(e,Zo.slot.bytes,null,null),this.sendWhole(e,t.slot,1,t.count),this.geometry.setAttribute(`slot`,Qo(new Je(this.cardSlot,Zo.slot.type,1,Zo.slot.bytes,t.capacity,!1))),i=!0):r.length>0&&this.cardSlot&&(e.bindBuffer(e.COPY_WRITE_BUFFER,this.cardSlot),this.send(e,t.slot,1,Zo.slot.bytes,r)),e.bindBuffer(e.COPY_WRITE_BUFFER,null),i}cardBuffer(e,t,n,r){let i=e.createBuffer();if(e.bindBuffer(e.COPY_WRITE_BUFFER,i),e.bufferData(e.COPY_WRITE_BUFFER,this.pool.capacity*t,e.DYNAMIC_DRAW),n&&r){e.bindBuffer(e.COPY_READ_BUFFER,n);for(let n=0;n<r.length;n+=3){let i=Math.min(r[n+2],this.cardRoom-r[n],this.pool.capacity-r[n+1]);i>0&&e.copyBufferSubData(e.COPY_READ_BUFFER,e.COPY_WRITE_BUFFER,r[n]*t,r[n+1]*t,i*t)}}return i}send(e,t,n,r,i){for(let a=0;a<i.length;a++){let o=i[a][0],s=Math.min(i[a][1],this.pool.capacity);s>o&&e.bufferSubData(e.COPY_WRITE_BUFFER,o*r,t,o*n,(s-o)*n)}}sendWhole(e,t,n,r){r>0&&e.bufferSubData(e.COPY_WRITE_BUFFER,0,t,0,r*n)}dropCard(e,t){let n=this.gl;for(let t of e)t&&n.deleteBuffer(t);t&&n.deleteBuffer(t)}},as=`
precision highp float;
precision highp int;
precision highp sampler2D;

uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uZOrigin;
uniform vec3 uZAxis;
uniform sampler2D tHeight;
uniform vec4 uMap;
uniform float uMapRange;
uniform vec2 uBase;      // the first tile of the square of tiles drawn
uniform float uTiles;    // tiles a side
uniform float uPer;      // particles a tile
uniform float uTile;     // tile size, world units
uniform float uKeep;     // the share of particles shown (intensity, the cap, the zoom)
uniform float uTime;
uniform float uTop;
uniform float uFloor;
uniform float uSpeed;    // units a second, falling
uniform vec2 uDrift;     // the wind, units a second
uniform float uSnow;     // 0 rain, 1 snow
uniform vec2 uView;      // drawing buffer size, pixels
uniform float uPR;       // device pixels per CSS pixel
uniform float uLen;      // a rain streak's length, world units
uniform float uWorld;    // the world's columns a side (48: the island; the one world is wider)
uniform float uWide;     // strokes and flakes this many times as wide (The Lights: bolder over the cloud; 1 as ever)
in float position;       // the vertex's number (gl_VertexID is not dependable on every GPU)

out vec2 vC;
out float vA;
#ifdef PERSP
// Fly mode: uZOrigin is the eye and uZAxis the unit way it looks; vLin is the distance along it.
uniform float uFocal;    // CSS pixels per world unit at a distance of one
uniform vec2 uClip;      // near, far
out float vLin;
#endif

uvec3 pcg3d(uvec3 v){
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
vec4 rnd(ivec2 tile, int j){
  uvec3 a = pcg3d(uvec3(uint(tile.x + 4096), uint(tile.y + 4096), uint(j)));
  uvec3 b = pcg3d(a ^ uvec3(0x9e3779b9u));
  return vec4(vec3(a & 0xffffu) / 65536.0, float(b.x & 0xffffu) / 65536.0);
}
float heightOver(vec2 xz){ return uMap.w - textureLod(tHeight, (xz - uMap.xy) * uMap.z, 0.0).x * uMapRange; }

void main(){
  int id = int(position + 0.5);
  int slot = id / 6, c = id - slot * 6;
  const vec2 CORNERS[6] = vec2[6](vec2(-1.0, -1.0), vec2(1.0, -1.0), vec2(1.0, 1.0), vec2(-1.0, -1.0), vec2(1.0, 1.0), vec2(-1.0, 1.0));
  vec2 corner = CORNERS[c];
  int per = int(uPer + 0.5), tiles = int(uTiles + 0.5);
  int t = slot / per, j = slot - t * per;
  ivec2 tile = ivec2(uBase + 0.5) + ivec2(t - (t / tiles) * tiles, t / tiles);
  vec4 r = rnd(tile, j);
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vC = corner;
  vA = 0.0;
  if (r.w >= uKeep) return;
  float H = uTop - uFloor;
  float speed = uSpeed * (0.8 + 0.4 * r.z);
  float fall = H / speed;
  float age = fract(uTime / fall + r.y);
  vec2 at = (vec2(tile) + r.xz) * uTile;
  vec3 p = vec3(at.x, uTop - age * H, at.y);
  p.xz += uDrift * age * fall;
  if (uSnow > 0.5) {
    // A flake flutters: a slow swing across its fall.
    float s = sin(uTime * (0.9 + 0.8 * r.x) + r.z * 40.0);
    p.xz += vec2(s, cos(uTime * 0.7 + r.x * 30.0)) * 0.12;
  }
  // Only over the world's square, and only in the open: not under a roof, an arch or a crown, and
  // not below the ground (where it has landed). (The one world is wider than the island: on it the rain
  // was kept to the island's 48 columns in the corner, and fell nowhere the player was looking.)
  if (p.x < -1.0 || p.z < -1.0 || p.x > uWorld + 1.0 || p.z > uWorld + 1.0) return;
  if (p.y < heightOver(p.xz) + 0.02) return;
  vec4 head = projectionMatrix * viewMatrix * vec4(p, 1.0);
  float z = dot(p - uZOrigin, uZAxis);
  vec2 px = 2.0 * uPR / uView;     // one CSS pixel in clip space
#ifdef PERSP
  // Fly mode. Nothing at or behind the eye; nearer than the builder ever comes, a particle grows
  // with its nearness (to a few times its page size), so the near ones read as nearer.
  vLin = z;
  if (z < uClip.x + 0.04) return;
  float grow = clamp(uFocal / z / 40.0, 1.0, 4.0);
  if (uSnow > 0.5) {
    float size = (1.2 + 1.8 * r.x * r.x * r.x) * grow;
    gl_Position = head + vec4(corner * px * size * head.w, 0.0, 0.0);
  } else {
    vec3 vel = vec3(uDrift.x, -speed, uDrift.y);
    vec3 q = p - normalize(vel) * uLen * (0.7 + 0.6 * r.x);
    float zq = dot(q - uZOrigin, uZAxis);
    if (zq < uClip.x + 0.04) return;
    vec4 tail = projectionMatrix * viewMatrix * vec4(q, 1.0);
    // Across the stroke on the page: its direction on the screen (in pixels), turned a quarter.
    vec2 seen = (head.xy / head.w - tail.xy / tail.w) / px;
    vec2 dir = normalize(seen + vec2(1e-5, 0.0));
    vec2 side = vec2(-dir.y, dir.x) * px;
    float k = corner.y * 0.5 + 0.5;
    vec4 mid = mix(tail, head, k);
    gl_Position = mid + vec4(side * corner.x * 0.75 * grow * mid.w, 0.0, 0.0);
    vLin = mix(zq, z, k);
  }
  vA = 0.55 + 0.45 * r.y;
  return;
#endif
  vec2 off;
  if (uSnow > 0.5) {
    float size = (1.2 + 1.8 * r.x * r.x * r.x) * uWide;
    off = corner * px * size;
    gl_Position = vec4(head.xy + off, z, 1.0);
  } else {
    vec3 vel = vec3(uDrift.x, -speed, uDrift.y);
    vec3 q = p - normalize(vel) * uLen * (0.7 + 0.6 * r.x);
    vec4 tail = projectionMatrix * viewMatrix * vec4(q, 1.0);
    // Across the stroke on the page: the fall's direction seen by the camera (orthographic, so the
    // view's x and y are the page's), turned a quarter.
    vec3 seen = mat3(viewMatrix) * vel;
    vec2 dir = normalize(seen.xy + vec2(1e-5, 0.0));
    vec2 side = vec2(-dir.y, dir.x) * px;
    vec2 mid = mix(tail.xy, head.xy, corner.y * 0.5 + 0.5);
    gl_Position = vec4(mid + side * corner.x * 0.75 * uWide, mix(dot(q - uZOrigin, uZAxis), z, corner.y * 0.5 + 0.5), 1.0);
  }
  vA = 0.55 + 0.45 * r.y;
}
`,os=`
precision highp float;
precision highp sampler2D;
in vec2 vC;
in float vA;
out vec4 oColor;
uniform sampler2D tDepth;
uniform vec2 uCanvas;
uniform float uSnow;
uniform vec3 uRainCol;     // sRGB, already graded
uniform vec3 uFlakeCol;
uniform vec3 uRimCol;
uniform float uRainInk;
uniform float uFlakeInk;
uniform float uAmount;
#ifdef PERSP
in float vLin;
uniform vec2 uClip;        // near, far
#endif
void main(){
#ifdef PERSP
  // Fly mode: hidden by the drawing in front, compared as distances along the view (index.ts: a
  // reversed floating-point depth buffer with REVZ, the straight distance written by the surfaces without).
  float dz = texture(tDepth, gl_FragCoord.xy / uCanvas).x;
#ifdef REVZ
  float lz = uClip.x * uClip.y / (dz * (uClip.y - uClip.x) + uClip.x);
#else
  float lz = uClip.x + dz * (uClip.y - uClip.x);
#endif
  if (vLin > lz * 1.002) discard;
#else
  if (gl_FragCoord.z > texture(tDepth, gl_FragCoord.xy / uCanvas).x + 0.00003) discard;
#endif
  if (uSnow > 0.5) {
    float d = length(vC);
    float fill = 1.0 - smoothstep(0.55, 0.85, d);
    float rim = smoothstep(0.45, 0.7, d) * (1.0 - smoothstep(0.8, 1.0, d));
    float a = max(fill, rim * uFlakeInk) * vA * uAmount;
    vec3 c = mix(uFlakeCol, uRimCol, rim * uFlakeInk * (1.0 - fill * 0.6));
    oColor = vec4(c * a, a);
  } else {
    // A pencil stroke: heavier in the middle, lifting at both ends, soft across.
    float across = 1.0 - smoothstep(0.35, 1.0, abs(vC.x));
    float along = smoothstep(-1.0, -0.4, vC.y) * (1.0 - smoothstep(0.5, 1.0, vC.y));
    float a = across * along * uRainInk * vA * uAmount;
    oColor = vec4(uRainCol * a, a);
  }
}
`,ss=3,cs=128,ls=18,us=12,ds=.3,fs=11,ps=e=>{let[t,n,r]=te(e);return[t/255,n/255,r/255]};function ms(e,t,n){let r=t?us:ls,i=r*r*cs,a=new Pe,o=new Float32Array(i*6);for(let e=0;e<o.length;e++)o[e]=e;a.setAttribute(`position`,new _e(o,1)),a.boundingSphere=new Vt(new R,1/0);let s=dn(),c=t=>{let r={...e,uBase:{value:new vt},uTiles:{value:1},uPer:{value:cs},uTile:{value:ss},uKeep:{value:0},uTime:{value:0},uTop:{value:fs},uFloor:{value:ds},uSpeed:{value:t?.85:9},uDrift:{value:new vt},uSnow:{value:+!!t},uView:{value:new vt(1,1)},uPR:{value:n},uLen:{value:.85},uWide:{value:1},uWorld:{value:48},uRainCol:{value:new R},uFlakeCol:{value:new R},uRimCol:{value:new R},uRainInk:{value:.4},uFlakeInk:{value:.3},uAmount:{value:1}},i=new ht({glslVersion:Qe,vertexShader:as,fragmentShader:os,uniforms:r,transparent:!0,side:2,depthTest:!1,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205}),o=new W(a,i);return o.frustumCulled=!1,o.matrixAutoUpdate=!1,s.add(o),{mesh:o,u:r,material:i,twin:null}},l=c(!1),u=c(!0),d={rain:[0,0],snow:[0,0]},f=0;return{scene:s,get shown(){return f},perspective(e){for(let t of[l,u])e?(t.twin||(t.twin=t.material.clone(),t.twin.uniforms=t.u,t.twin.defines={...e}),t.mesh.material=t.twin):t.mesh.material=t.material},update(n){f=0;let{frame:a}=n,o,s,c,p=n.bold??0,m=ss;if(n.eye){let{at:e,forward:t}=n.eye,i=Math.hypot(t[0],t[2])||1,a=t[1]<-.05?e[1]/-t[1]*i:20;c=r,p>0&&(m=ss*2.2);let l=c*m/2,u=n.world??48,d=e=>2*l>=u+2?u/2:Math.min(u+1-l,Math.max(l-1,e));o=d(e[0]+t[0]/i*a),s=d(e[2]+t[2]/i*a)}else{let e=Math.max(.17,-a.forward[1]),t=10.7*Math.sqrt(1-e*e)/e,n=a.forward[0],i=a.forward[2],l=Math.hypot(n,i)||1,u=Math.max(a.halfW,a.halfH/e)+t*.5+ss;o=a.target[0]-n/l*t*.5,s=a.target[2]-i/l*t*.5;let d=Math.ceil(2*u/ss)+1;c=Math.min(r,d),p>0&&d>r&&(m=ss*d/r)}let h=Math.floor(o/m-c/2),_=Math.floor(s/m-c/2),v=t?se.capPhone:se.capDesktop,[y,b,x]=n.grade.tint,[S,C,w]=n.grade.lift,T=e=>[e[0]*y+S,e[1]*b+C,e[2]*x+w],E=ps(g.ink),D=ps(g.white),O=!1;for(let[t,r]of[[`rain`,n.rain],[`snow`,n.snow]]){let a=t===`rain`?l:u,o=r>.01;if(a.mesh.visible=o,!o)continue;O=!0;let s=c*c*cs,g=Math.min(v,s)*Math.min(1,r*1.25)*(t===`snow`?1-.5*p:1),S=Math.min(1,g/s);f+=Math.round(s*S);let C=d[t],w=t===`rain`?2.6:.8,k=[n.wind.dirX*n.wind.strength*w,n.wind.dirZ*n.wind.strength*w],A=1-Math.exp(-n.dt/(t===`rain`?.6:3));C[0]+=(k[0]-C[0])*A,C[1]+=(k[1]-C[1])*A;let j=a.u;j.uBase.value.set(h,_),j.uTile.value=m,j.uTiles.value=c,j.uKeep.value=S,j.uTime.value=n.seconds,j.uDrift.value.set(C[0],C[1]),j.uView.value.copy(e.uCanvas.value),n.pixelRatio!==void 0&&(j.uPR.value=n.pixelRatio),j.uAmount.value=Math.min(1,.6+r*.5+.1*p),j.uRainInk.value=se.rainInk*(1-.35*n.night)*(1-.4*p),j.uFlakeInk.value=se.flakeInk*(1-p),j.uLen.value=.85*(1+.1*p),j.uWide.value=t===`snow`?1-.3*p:1+.2*p,j.uWorld.value=n.world??48;let ee=[y,b,x],M=E.map((e,t)=>e*.55+[.42,.48,.62][t]*.45),te=[.82,.86,.98];j.uRainCol.value.set(...T(M.map((e,t)=>e+(te[t]/Math.max(.2,ee[t])-e)*n.night))),j.uFlakeCol.value.set(...T(D.map(e=>Math.min(1.25,e/Math.max(.35,1-.55*n.night))))),j.uRimCol.value.set(...T(E.map((e,t)=>e+([.5,.55,.7][t]-e)*.35))),a.mesh.geometry.setDrawRange(0,Math.min(i,s)*6)}return O},dispose(){a.dispose();for(let e of[l,u])e.material.dispose(),e.twin?.dispose()}}}var hs=`
#ifdef BARE
out vec3 vRest;
#endif
`,gs=`
#ifdef BARE
in vec3 vRest;
#endif
uniform float uSeasonOn;
uniform vec4 uSeason;       // weights: spring, summer, autumn, winter
uniform vec4 uTrees;        // turn, bare, blossom, cold
uniform vec4 uSnow;         // cover, thaw, falling, ice
uniform vec4 uWet;          // wet, rain, cloud, frost (grass where no snow lies)
uniform vec3 uLeafRef;      // the greens the pieces were built in (linear)
uniform vec3 uGrassRef;
uniform vec3 uSpringGreen;
uniform float uSpringMix;
uniform vec3 uAutumnGrass;
uniform float uAutumnGrassMix;
uniform vec3 uLeafA;
uniform vec3 uLeafB;
uniform vec3 uLeafC;
uniform vec3 uLeafD;
uniform vec3 uFrost;
uniform vec3 uSnowCol;
uniform vec3 uSnowShade;
uniform float uSnowEdge;
uniform vec3 uWetTint;
uniform vec3 uIce;
uniform vec3 uTwig;
uniform vec3 uBlossomA;
uniform vec3 uBlossomB;

float lumOf(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
// The foliage code (0 for anything else).
float foliageOf(){ return (vEdge > 200.5 && vEdge < 206.5) ? floor(vEdge - 199.5) : 0.0; }
// A tree's own numbers, from its crown's ink id.
float treeSeed(float k){ return h1(vId * 255.0 + k); }
// Each tree turns, and drops its leaves, at its own time: the early ones first on both counts.
float treeTurn(){ float o = treeSeed(0.71) * 0.45; return smoothstep(o, o + 0.45, uTrees.x); }
float treeBare(){ float o = treeSeed(0.71) * 0.38; return smoothstep(o, o + 0.6, uTrees.y); }
vec3 ratio(vec3 a, vec3 b){ return a / max(b, vec3(1e-3)); }

#ifdef BARE
// A falling leaf: the crown dissolves in blobs (fixed to the tree at rest, so they do not crawl as it
// sways), the early trees first.
bool bareCut(){
  float fol = foliageOf();
  if (fol < 0.5 || (fol > 1.5 && fol < 2.5) || fol > 3.5) return false;
  float tb = treeBare();
  if (tb <= 0.0) return false;
  float nz = 0.6 * n2(vRest.xy * 6.5 + treeSeed(2.3) * 40.0) + 0.4 * n2(vRest.zy * 11.0 + 5.0);
  return nz < tb * 1.2 - 0.08;
}
#endif

vec3 seasonLeaves(vec3 col, float fol){
  float L = lumOf(col) / max(lumOf(uLeafRef), 1e-3);
  if (fol > 1.5 && fol < 2.5) {
    // Evergreens keep their green, a little darker and bluer in winter.
    return col * mix(vec3(1.0), vec3(0.86, 0.9, 0.98), uSeason.w);
  }
  if (fol > 5.5) return col;                                   // branches
  if (fol > 2.5 && fol < 3.5) {
    // Fruit and blossom: white or pink blossom in spring, the fruit in summer and autumn.
    vec3 bl = treeSeed(6.1) < 0.55 ? uBlossomA : uBlossomB;
    return mix(col, bl, uTrees.z);
  }
  // Spring: a fresher, lighter green.
  col = mix(col, col * ratio(uSpringGreen, uLeafRef), uSeason.x * uSpringMix);
  if (uTrees.z > 0.0 && fol > 0.5 && fol < 1.5 && treeSeed(8.2) < 0.38) {
    // About a third of the broadleaves flower: a pale wash over the crown, thick with blossom.
    vec3 bl = treeSeed(6.1) < 0.5 ? uBlossomA : mix(uBlossomB, uBlossomA, 0.35);
    vec2 bp = vW.xz * 11.0 + vW.y * 7.0; vec2 bc = floor(bp); vec2 bf = fract(bp) - 0.5;
    bf -= (vec2(h1(bc + 1.3), h1(bc + 4.1)) - 0.5) * 0.5;
    float flower = lineAA(length(bf), 0.2) * step(0.35, h1(bc + 2.7)) * fade(0.09);
    col = mix(col, bl * mix(0.82, 1.0, step(0.9, lumOf(col) / max(lumOf(uLeafRef), 1e-3))), uTrees.z * (0.45 + 0.5 * flower));
    return col;
  }
  float turn = treeTurn();
  if (fol > 3.5 && fol < 4.5) {
    // A willow: yellow in autumn, then bare golden whips through winter.
    col = mix(col, uLeafA * L, turn * 0.85);
    return mix(col, uTwig * mix(0.8, 1.15, step(0.9, L)), treeBare());
  }
  if (fol > 0.5 && fol < 1.5) {
    // A broadleaf: one of four colours, mottled with a second, green lingering in flecks.
    float pick = treeSeed(4.13);
    vec3 t = pick < 0.3 ? uLeafA : (pick < 0.55 ? uLeafB : (pick < 0.8 ? uLeafC : uLeafD));
    vec3 t2 = pick < 0.3 ? uLeafB : (pick < 0.55 ? uLeafC : (pick < 0.8 ? uLeafD : uLeafB));
    t = mix(t, t2, smoothstep(0.5, 0.75, n2(vW.xz * 2.1 + vW.y * 1.7 + pick * 20.0)) * 0.55);
    float fleck = n2(vW.xz * 3.3 + vW.y * 2.9 + 11.0);
    float k = clamp(turn * 1.3 - (1.0 - turn) * (fleck - 0.3), 0.0, 1.0);
    return mix(col, t * L, k);
  }
  // Shrubs and hedges: a touch of autumn, duller in winter.
  col = mix(col, uLeafC * L * 0.9, turn * 0.22);
  return mix(col, vec3(lumOf(col)) * vec3(0.95, 1.0, 0.95), uSeason.w * 0.25);
}

vec3 seasonGrass(vec3 g){
  float spots = smoothstep(0.35, 0.65, n2(vW.xz * 0.37 + 21.0));
  g = mix(g, g * ratio(uSpringGreen, uGrassRef), uSeason.x * uSpringMix);
  g = mix(g, g * ratio(uAutumnGrass, uGrassRef), uSeason.z * uAutumnGrassMix * (0.5 + 0.5 * spots));
  g = mix(g, g * ratio(uFrost, uGrassRef), uWet.w * (0.75 + 0.25 * spots));
  if (uSeason.x > 0.0) {
    // Spring meadows: many more flowers, in drifts.
    vec2 fp = vW.xz * 3.1 + 5.7; vec2 fc = floor(fp); vec2 ff = fract(fp) - 0.5;
    float r = h1(fc + 31.0);
    ff -= (vec2(h1(fc + 6.4), h1(fc + 2.2)) - 0.5) * 0.7;
    float drift = smoothstep(0.4, 0.7, n2(vW.xz * 0.27 + 61.0));
    float bloom = lineAA(length(ff), max(0.075, 1.0 / PX)) * step(1.0 - uSeason.x * (0.08 + 0.3 * drift), r);
    g = mix(g, r > 0.97 ? uFlowerB : (r > 0.93 ? uFlowerA : uFlowerC), bloom);
  }
  return g;
}

vec3 seasonWater(vec3 c, float sd, float riv, bool inland, inout float pen){
  // Winter and a grey sky take the summer out of the sea.
  c = mix(c, vec3(lumOf(c)) * vec3(0.9, 0.96, 1.04), uSeason.w * 0.32 + uWet.z * 0.22);
  c *= 1.0 - 0.08 * uSeason.w;
  if (uSnow.w > 0.0) {
    // Ice: ponds and basins freeze over; the sea and the rivers freeze only along a sheltered rim.
    float e = inland ? uSnow.w * 1.6 - 0.6 : uSnow.w * (riv > 0.5 ? 0.32 : 0.36) - sd;
    e += (n2(vW.xz * 2.7) - 0.5) * 0.14 + (n2(vW.xz * 9.0) - 0.5) * 0.04;
    float fw = max(fwidth(e), 1e-4);
    float frozen = smoothstep(-fw, fw, e);
    vec3 ice = uIce * (0.97 + 0.05 * n2(vW.xz * 1.6));
    // Cracks, and settled snow lying on it.
    float cr = abs(fract(vW.x * 0.9 + vW.z * 0.6 + n2(vW.xz * 1.3) * 1.5) - 0.5);
    float crack = lineAA(cr, 0.012) * smoothstep(0.5, 0.7, n2(vW.xz * 0.8 + 3.0)) * fade(0.4);
    ice = mix(ice, uSnowCol, smoothstep(0.35, 0.6, uSnow.x + (n2(vW.xz * 1.9) - 0.5) * 0.5) * 0.85);
    c = mix(c, ice, frozen);
    pen += frozen * crack * 0.25 + (1.0 - smoothstep(0.7, 1.7, abs(e) / fw)) * 0.4;
  }
  if (uWet.y > 0.0) {
    // Rain on the water: little rings that open and fade, each at its own place and moment.
    vec2 p = vW.xz * 2.2; vec2 ci = floor(p); vec2 f = fract(p) - 0.5;
    float r = h1(ci + 7.3);
    f -= (vec2(h1(ci + 1.1), h1(ci + 2.9)) - 0.5) * 0.5;
    float age = fract(uTime * (0.9 + 0.5 * r) + r * 13.0);
    float ring = lineAA(abs(length(f * vec2(1.0, 1.3)) - age * 0.32), 0.022) * (1.0 - age) * step(1.0 - uWet.y * 0.85, h1(ci + floor(uTime * (0.9 + 0.5 * r) + r * 13.0)));
    c = mix(c, uSnowCol, ring * 0.75 * fade(0.3));
  }
  return c;
}

vec3 seasonSurface(vec3 col, vec3 n, float s, int pat, bool top, inout float pen, inout float hatchable, out float snowAmt){
  snowAmt = 0.0;
  float fol = foliageOf();
  bool leafy = fol > 0.5 && fol < 5.5 || pat == 17;
  if (leafy) col = seasonLeaves(col, fol);
  if (pat == 20 && top) {
    // Crops: cut to pale stubble in autumn, the soil showing through in winter.
    col = mix(col, col * vec3(1.12, 1.0, 0.72), uSeason.z * 0.55);
    col = mix(col, col * vec3(0.82, 0.74, 0.66), uSeason.w * 0.6);
  }
  if (pat == 7 || pat == 25 || pat == 24) return col;     // glass, lamps and foam: never wet or snowed on
  vec2 jit = (vec2(n2(vW.xz * 2.3), n2(vW.xz * 2.3 + 9.0)) - 0.5) * 0.09;
  float over = heightOver(vW.xz + jit) - vW.y;
  // Under something (an eave, an arch, an awning, a crown in leaf): no rain and no snow. Crowns and
  // branches are what is over everything else, so they always count as open.
  float open = (leafy || fol > 5.5) ? 1.0 : 1.0 - smoothstep(0.03, 0.16, over);
  if (uWet.x > 0.0) {
    float up = smoothstep(0.2, 0.7, n.y);
    float w = uWet.x * mix(0.3, 1.0, up * open) * (leafy ? 0.45 : 1.0);
    col *= mix(vec3(1.0), uWetTint, w);
    if (top && open > 0.5 && (pat == 5 || pat == 14 || pat == 23 || pat == 0)) {
      // Puddles in the low spots of paving, cobbles and trails: dark, with a pale streak of sky.
      float pd = n2(vW.xz * 0.9 + 17.0) + (n2(vW.xz * 3.7) - 0.5) * 0.18;
      float pfw = max(fwidth(pd), 1e-4);
      float puddle = smoothstep(0.69 - pfw, 0.69 + pfw, pd + uWet.x * 0.06 - 0.06) * smoothstep(0.3, 0.8, uWet.x);
      float sky = smoothstep(0.62, 0.8, fract((vW.x - vW.z) * 1.4 + n2(vW.xz * 2.0) * 0.4));
      col = mix(col, mix(col * vec3(0.62, 0.66, 0.78), uSnowCol * 0.92, sky * 0.45), puddle);
      pen += (1.0 - smoothstep(0.7, 1.7, abs(pd + uWet.x * 0.06 - 0.06 - 0.69) / pfw)) * 0.3 * smoothstep(0.3, 0.8, uWet.x);
      if (uWet.y > 0.0 && puddle > 0.5) {
        vec2 p = vW.xz * 3.0; vec2 ci = floor(p); vec2 f = fract(p) - 0.5;
        float r = h1(ci + 3.3);
        float age = fract(uTime * (1.1 + 0.5 * r) + r * 7.0);
        pen += lineAA(abs(length(f) - age * 0.36), 0.03) * (1.0 - age) * step(0.4, r) * uWet.y * 0.5 * fade(0.3);
      }
    }
  }
  if (uSnow.x > 0.0) {
    // Settled snow. Crowns are lit by tone, not by their true slope: their lit lumps carry it.
    float face = leafy ? smoothstep(0.12, 0.26, n.y) : smoothstep(0.3, 0.72, n.y);
    // Evergreens hold it in clumps on their sunny boughs, green showing between.
    if (fol > 1.5 && fol < 2.5) face *= 0.6;
    if (face > 0.0 && open > 0.0) {
      float corner = smoothstep(0.1, 0.5, texture(tShade, (vW.xz + jit - uMap.xy) * uMap.z).r);
      float eave = 0.0, lip = 0.0;
      if (n.y > 0.3 && n.y < 0.95) {
        vec2 down = normalize(n.xz);
        eave = smoothstep(0.2, 0.5, vW.y - heightOver(vW.xz + down * 0.16));
        // The very edge of a roof keeps a thin strip of its own colour under the snow's lip, so the
        // eave line still draws the house.
        lip = smoothstep(0.25, 0.45, vW.y - heightOver(vW.xz + down * 0.045));
      }
      float drift = n2(vW.xz * 1.1 + vW.y * 0.7) * 0.6 + n2(vW.xz * 4.3 + vW.y * 2.0 + 3.0) * 0.4;
      // Melting: the sunny faces first.
      float sun = uSnow.y * smoothstep(0.85, 1.0, s) * 0.25;
      // Streets and squares are trodden and swept: the paving shows down the middle, the snow banked
      // against the walls and kerbs (the contact shade says where they are) and in a few heaps.
      bool paved = top && (pat == 5 || pat == 14 || pat == 23);
      float swept = paved ? (0.92 + 0.3 * n2(vW.xz * vec2(0.7, 2.3) + 7.0)) * smoothstep(0.15, 0.6, uSnow.x) : 0.0;
      float e = uSnow.x * 1.3 * face * open + (drift - 0.5) * 0.45 + corner * (paved ? 0.62 : 0.22) + eave * 0.18 - sun - swept - lip * 0.7;
      float fw = max(fwidth(e), 1e-4);
      float cov = smoothstep(0.5 - fw, 0.5 + fw, e);
      // Before it lies, a dusting: flecks that thicken.
      vec2 dp = vW.xz * 8.0 + vW.y * 3.0; vec2 dc = floor(dp); vec2 df = fract(dp) - 0.5;
      df -= (vec2(h1(dc + 2.0), h1(dc + 9.0)) - 0.5) * 0.6;
      float dust = lineAA(length(df), 0.16) * step(1.0 - smoothstep(0.0, 0.6, uSnow.x) * 0.8, h1(dc + 5.0)) * face * open * fade(0.12);
      snowAmt = max(cov, dust * 0.85);
      // Swept paving is wet and dark with slush.
      if (paved) col *= mix(vec3(1.0), vec3(0.86, 0.88, 0.94), swept * (1.0 - cov));
      // The paper, toned like any surface but cooler in the shade.
      float st = mix(s, 1.0, 0.55);
      vec3 cool = uSnowShade / max(uSnowCol, vec3(1e-3));
      vec3 sc = uSnowCol * st * mix(vec3(1.0), cool, clamp((1.0 - s) * 2.6, 0.0, 1.0));
      // Form: the drifts rise and fall, their hollows a little cool, and the snow thins to blue at its edge.
      sc *= mix(vec3(1.0), cool, (1.0 - drift) * 0.32 + (1.0 - smoothstep(0.5, 0.75, e)) * 0.35);
      col = mix(col, sc, snowAmt);
      pen *= 1.0 - cov * 0.85;
      // A soft inked edge where the snow ends, and faint drift lines on wide snow.
      pen += (1.0 - smoothstep(0.7, 1.7, abs(e - 0.5) / fw)) * uSnowEdge * face * open;
      pen += lineAA(abs(fract(drift * 4.0 + vW.y) - 0.5), 0.02) * cov * 0.07 * fade(0.25) * step(0.9, n.y);
      hatchable = mix(hatchable, hatchable * 0.7, cov);
    }
  }
  return col;
}
`,_s=1392,vs=`
#ifdef SEA
uniform vec4 uOffset;     // xyz: this drawing's region corner in render space (0: the focus); w: it shows once the sea has run this far (−1: the open sea itself)
uniform vec4 uWindMap;    // the wind texture this drawing reads: its corner (x, z) and 1 / its size
uniform vec4 uSlabInk;    // the slab's three ink ids, and its corner radius
uniform vec4 uReveal;     // x: how much of the slab's sides is left (1 to 0), y: how far the sea has run out past the slab's edge, z: the sea's level
out float vFront;         // columns behind the front of the water running out (the open sea while it is revealed)
float seaHash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float seaNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(seaHash(i), seaHash(i + vec2(1.0, 0.0)), f.x), mix(seaHash(i + vec2(0.0, 1.0)), seaHash(i + vec2(1.0, 1.0)), f.x), f.y); }
#endif
`,ys=`
#ifdef SEA
  vFront = 1e4;
  {
    float id0 = ink.x;
    bool slab = abs(id0 - uSlabInk.x) < 0.5 || abs(id0 - uSlabInk.y) < 0.5 || abs(id0 - uSlabInk.z) < 0.5;
    if (slab) {
      // (Only the focus has a lip to wash away: another region's slab is never drawn.)
      if (uReveal.x <= 0.0 || uOffset.w >= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      // The sides shrink up to the waterline as the sea comes in over them.
      p.y = mix(uReveal.z, p.y, uReveal.x);
    }
    // The water as the sea first opens: the open sea, and a region's own water, are drawn only as far as
    // the front of the water running out; past it every point is drawn back onto the front, a wandering
    // line like the edge of a wash.
    float patv = color.a * 255.0;
    if (patv > 127.5) patv -= 128.0;
    bool wet = (abs(patv - 11.0) < 0.5 || abs(patv - 40.0) < 0.5) && n.y > 0.9;
    if (uReveal.y < 1e5 && (uOffset.w < -0.5 || (uOffset.w >= 0.0 && wet))) {
      vec2 q = p.xz + (uOffset.w >= 0.0 ? uOffset.xz : vec2(0.0));
      float r = uSlabInk.w;
      vec2 c = clamp(q, vec2(r), vec2(48.0 - r));
      vec2 away = q - c;
      vec2 fromMid = q - vec2(24.0);
      // The slab's rounded square at first, rounding out into a wide pool as the water runs on.
      float round = smoothstep(0.0, 60.0, uReveal.y);
      float d = mix(length(away) - r, length(fromMid) - 24.0, round);
      vec2 grad = normalize(mix(normalize(away + 1e-6), normalize(fromMid + 1e-6), round));
      float ang = atan(fromMid.y, fromMid.x + 1e-4);
      float front = uReveal.y + (seaNoise(vec2(ang * 2.6, 3.0)) - 0.5) * min(16.0, uReveal.y * 0.4) + (seaNoise(vec2(ang * 9.0, 7.0)) - 0.5) * min(3.0, uReveal.y * 0.12);
      vFront = max(front - d, 0.0);
      if (d > front) p.xz -= grad * (d - max(front, 0.0));
    } else if (uOffset.w > uReveal.y) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
  }
#endif
`,bs=`
#ifdef SEA
uniform vec4 uOffset;
uniform vec4 uSea4;       // xy: the render-space corner of region 0; zw: the focus region's corner on the sea, modulo 240
uniform float uChart;     // 0 the sea, to 1 the chart over it
uniform sampler2D tChart; // the chart (sRGB): the whole sea and a margin round it (sea/chart.ts CHART_MARGIN)
uniform sampler2D tNames; // the chart's names: r, g the near names' ink and halo; b, a the far names'
uniform float uFar;       // 0 the near names, to 1 the far ones (the view drawn right back)
uniform sampler2D tInked; // the mist on the water (sea/chart.ts mistField): 1 over the inked regions, falling to 0 past them
uniform vec3 uMist;       // the mist's colour (linear): the paper's
in float vFront;
uniform vec4 uReveal;
uniform vec4 uSlabInk;
uniform float uIdSalt;    // added to the ink ids of this drawing's land and buildings (not its water), so the pen draws between neighbouring regions
bool seaPaper = false;    // this fragment is the chart's paper: no ink id of its own
bool seaWet = false;      // this fragment is the sea's surface: its ink id is the sea's everywhere

// Turned lattices for the water's blooms and mist, so nothing of them lines up with the columns.
const mat2 SEA_ROT_A = mat2(0.8, -0.6, 0.6, 0.8);
const mat2 SEA_ROT_B = mat2(0.28, 0.96, -0.96, 0.28);
const mat2 SEA_ROT_C = mat2(-0.71, 0.70, -0.70, -0.71);
float seaChartOn(){ return uChart; }
/** Watercolour blooms at three sizes on the sea's own positions: 0 to 1, soft. */
float bloomAt(vec2 sea){
  vec2 t = vec2(uTime * 0.02, uTime * 0.011);
  return n2(SEA_ROT_A * sea * 0.022 + t) * 0.5 + n2(SEA_ROT_B * sea * 0.061 + 5.3 - t) * 0.32 + n2(SEA_ROT_C * sea * 0.17 + 2.1) * 0.18;
}

// Value noise that repeats every P cells of its lattice: the water's marks repeat every 240 columns of
// the sea, a whole number of regions, so they run on unbroken from region to region whichever region
// is the focus.
float h1p(vec2 i, float P){ return h1(mod(i, P)); }
float n2p(vec2 p, float P){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h1p(i, P), h1p(i + vec2(1.0, 0.0), P), f.x), mix(h1p(i + vec2(0.0, 1.0), P), h1p(i + vec2(1.0, 1.0), P), f.x), f.y); }
// waveMarks (surface.ts) on the periodic lattice: C must divide 240.
float waveMarksP(vec2 p, vec2 r, float C, float j, float seed, float lenA, float lenB, float taper,
                 float wFreq, float wAmp, float wSpeed, float lifeSpeed, float keep, float w, float fw){
  vec2 id = mod(floor(p / C), 240.0 / C);
  vec2 cellAt = floor(p / C);
  float rr = h1(id + seed);
  if (rr < keep) return 0.0;
  vec2 d = p - (cellAt + 0.5) * C - (vec2(h1(id + seed + 1.7), h1(id + seed + 5.3)) - 0.5) * 2.0 * j;
  vec2 lp = vec2(dot(d, r), dot(d, vec2(-r.y, r.x)));
  float len = lenA + rr * lenB;
  float wav = sin(lp.x * wFreq + rr * 6.0 + uTime * wSpeed) * wAmp;
  float life = 0.5 + 0.5 * sin(uTime * lifeSpeed + rr * 40.0);
  return (1.0 - smoothstep(w - fw, w + fw, abs(lp.y - wav))) * smoothstep(len, len - taper, abs(lp.x)) * smoothstep(0.25, 0.7, life);
}

/** The water of the open sea at this fragment (pattern 11 or 40, a top): surface.ts's water, on the sea's own lattice. */
vec3 seaWater(vec3 n, int pat, inout float pen){
  seaWet = true;
  vec2 wxz = vW.xz + uOffset.xz + uSea4.zw;            // the sea position, modulo 240
  vec2 sea = vW.xz + uOffset.xz - uSea4.xy;            // the sea position
  float riv = 0.0;
  vec2 flow = vec2(1.0, 0.0);
  if (pat == 40) {
    vec3 raw = pow(max(vCol, vec3(0.0)), vec3(1.0 / 2.2));
    riv = clamp(raw.r, 0.0, 1.0);
    vec2 fd = raw.gb * 2.0 - 1.0;
    flow = length(fd) > 0.08 ? normalize(fd) : vec2(1.0, 0.0);
  }
  float inRiver = smoothstep(0.55, 0.95, riv);
  float fan = riv * (1.0 - inRiver);
  vec3 c = uSea;
  // Watercolour blooms: three sizes of soft patch, each on its own turned lattice, laid on the sea's own
  // positions (so they neither line up with columns or regions nor move when the focus does).
  float bloom = bloomAt(sea);
  c = mix(c, uSeaDeep, smoothstep(0.38, 0.86, bloom) * 0.42);
  c = mix(c, uShallow, smoothstep(0.62, 0.95, n2(SEA_ROT_B * sea * 0.06 + 11.0 - uTime * vec2(0.004, 0.0))) * 0.16);
  // The channels: the outer three columns of every region, deep water, a shade deeper, the edge wandering.
  vec2 rq = mod(wxz, 48.0);
  vec2 rd = min(rq, 48.0 - rq);
  float dch = min(rd.x, rd.y);
  // The channels: deeper toward the middle of each, over a breadth of some ten columns that wanders, so
  // a player senses deep water between the islands rather than sees a band.
  float chan = 1.0 - smoothstep(0.0, 11.0, dch + (n2(SEA_ROT_A * sea * 0.03) - 0.5) * 9.0);
  // (Fainter drawn back: from far off a deeper band round every region would draw the lattice.)
  c = mix(c, uSeaDeep, chan * chan * 0.2 * (1.0 - inRiver));
  c = mix(c, uSeaDeep * vec3(0.66, 0.9, 0.76), inRiver * 0.85);
  float sd = vEdge + (n2p(wxz * 2.3 + uTime * 0.05, 552.0) - 0.5) * 0.09;
  float sd2 = vEdge + (n2p(wxz * 0.8 + 4.0, 192.0) - 0.5) * 0.6 + (n2p(wxz * 3.1, 744.0) - 0.5) * 0.1;
  float fw2 = max(fwidth(sd2), 1e-4);
  float chartC = 1.0 - inRiver;
  c = mix(c, uShallow, (1.0 - smoothstep(1.3 - fw2, 1.3 + fw2, sd2)) * 0.3 * chartC);
  c = mix(c, uSeaDeep, (1.0 - smoothstep(0.5, 1.5, abs(sd2 - 1.3) / fw2)) * 0.55 * step(vEdge, 3.0) * chartC);
  c = mix(c, uShallow, (1.0 - smoothstep(0.0, mix(0.62, 0.2, inRiver), sd)) * 0.7);
  c = mix(c, uShallow, fan * 0.45 * (0.8 + 0.2 * n2p(wxz * 1.4, 336.0)));
  c *= uSeaKeep;
  vec2 r2 = normalize(uCamRight.xz);
  float fwq = fwidth(dot(wxz, vec2(-r2.y, r2.x))) * 1.2;
  float open = smoothstep(0.25, 0.5, sd) * (1.0 - inRiver);
  float near = fade(0.2) * open;
  if (near > 0.0) c = mix(c, uFoam, waveMarksP(wxz - uTime * 0.07, r2, 0.5, 0.1, 0.0, 0.11, 0.08, 0.05, 26.0, 0.014, 1.5, 0.7, 0.45, 0.011, fwq) * 0.85 * near);
  float far = (1.0 - fade(0.2)) * open;
  if (far > 0.0) c = mix(c, uFoam, waveMarksP(wxz - uTime * 0.155, r2, 2.0, 0.12, 31.0, 0.4, 0.4, 0.2, 5.5, 0.05, 0.9, 0.45, 0.34, max(0.03, 0.75 / PX), fwq) * 0.7 * far);
#ifdef PERSP
  // From the helm: the swell drawn in ink close by, short curved strokes that come and go, thinning
  // with distance (beyond about forty columns the foam marks carry it alone).
  {
    float dist = length(vW + uOffset.xyz - uZOrigin);
    float close = 1.0 - smoothstep(10.0, 42.0, dist);
    if (close > 0.0 && open > 0.0) {
      float ink = waveMarksP(wxz - uTime * vec2(0.11, 0.05), r2, 1.0, 0.25, 17.0, 0.22, 0.3, 0.12, 8.0, 0.035, 1.1, 0.5, 0.5, max(0.012, 0.9 / PX), fwq);
      pen = max(pen, ink * 0.55 * close * open);
    }
  }
#endif
  if (riv > 0.0) {
    float fwf = fwidth(dot(wxz, vec2(-flow.y, flow.x))) * 1.2;
    float wet = smoothstep(0.12, 0.3, sd) * riv;
    float fm = waveMarksP(wxz - flow * uTime * 0.22, flow, 0.5, 0.09, 53.0, 0.12, 0.12, 0.06, 14.0, 0.012, 1.1, 0.8, 0.4, 0.011, fwf) * fade(0.2)
             + waveMarksP(wxz - flow * uTime * 0.3, flow, 1.2, 0.14, 71.0, 0.32, 0.3, 0.14, 4.0, 0.03, 0.8, 0.5, 0.45, max(0.026, 0.8 / PX), fwf) * (1.0 - fade(0.2));
    c = mix(c, uFoam, clamp(fm, 0.0, 1.0) * 0.8 * wet);
    c = mix(c, uShallow, smoothstep(0.35, 0.75, sd) * inRiver * 0.16 * (0.6 + 0.4 * n2p(wxz * 0.9 - flow * uTime * 0.1, 216.0)));
  }
  float rw = max(0.024, 0.9 / PX);
  float ring1 = band(sd - 0.1 - 0.035 * sin(uTime * 1.1), rw);
  float ring2 = band(sd - 0.34 - 0.06 * sin(uTime * 1.1 + 1.4), 0.014) * step(0.42, n2p(wxz * 2.5 + uTime * 0.2, 600.0)) * fade(0.12) * (1.0 - inRiver);
  c = mix(c, uFoam, clamp(ring1 * 0.95 + ring2 * 0.7, 0.0, 1.0));
  // (No pencilled lane down the channels: it ran exactly where two regions meet, a line ruled across
  // the sea at every region's edge.)
  if (uSeasonOn > 0.5) c = seasonWater(c, sd, riv, pat == 11 && vW.y > uSeaY + 0.05, pen);
  // (Nothing stands in a channel; there each region's grounding picture runs out at its own edge, and
  // the two would draw a band where they meet.)
  c *= mix(vec3(1.0), vec3(0.8, 0.84, 0.93), grounding(n) * uGround * smoothstep(0.15, 0.4, sd) * smoothstep(1.5, 2.6, dch));
  // Regions not inked lie under the sea's mist: one soft, still gradient from the water to the paper,
  // thin at its near edge and thickening as it goes. Nothing in it moves and it has no edge: no drifting
  // banks, no pencilled outline (both read as restless clutter on a calm sea).
  {
    float dens = 1.0 - texture(tInked, (sea + 96.0) / ${_s}.0).r;
    c = mix(c, uMist * vec3(0.96, 0.975, 1.0), dens * 0.92);
  }
  // The water running out over the paper as the sea first opens: a dark wet line at its front, a
  // ruffle of foam just behind it.
  if (uReveal.y < 1e5 && uOffset.w != -0.25) {
    // Worked out here, not interpolated: the sea's big far triangles would smear it.
    vec2 q = vW.xz + (uOffset.w >= 0.0 ? uOffset.xz : vec2(0.0));
    float r = uSlabInk.w;
    vec2 away = q - clamp(q, vec2(r), vec2(48.0 - r));
    vec2 fromMid = q - vec2(24.0);
    float round = smoothstep(0.0, 60.0, uReveal.y);
    float d = mix(length(away) - r, length(fromMid) - 24.0, round);
    float ang = atan(fromMid.y, fromMid.x + 1e-4);
    float front = uReveal.y + (n2(vec2(ang * 2.6, 3.0)) - 0.5) * min(16.0, uReveal.y * 0.4) + (n2(vec2(ang * 9.0, 7.0)) - 0.5) * min(3.0, uReveal.y * 0.12);
    float f = front - d + (n2(sea * 0.7) - 0.5) * 0.25;
    if (f < 0.0) {
      // Not reached yet: still the paper.
      seaPaper = true;
      pen = 0.0;
      return uMist;
    }
    c = mix(c, uSeaDeep * vec3(0.78, 0.86, 0.95), 1.0 - smoothstep(0.15, 0.7, f));
    c = mix(c, uFoam, (1.0 - smoothstep(0.0, 0.6, abs(f - 1.2))) * 0.75 * (0.6 + 0.4 * n2(sea * 2.1 + uTime)));
    pen = max(pen, (1.0 - smoothstep(0.0, 0.3, f)) * 0.65);
  }
  // The chart: drawn back far enough, the sea is the sheet of paper it was, inked as a sea chart.
  if (uChart > 0.0) {
    vec2 cuv = (sea + 96.0) / ${_s}.0;
    vec4 ch = texture(tChart, cuv);
    vec3 paperC = mix(uMist, toLinear(ch.rgb), ch.a);
    vec4 nm = texture(tNames, cuv);
    float ink = mix(nm.r, nm.b, uFar), halo = mix(nm.g, nm.a, uFar);
    paperC = mix(paperC, uMist, halo * 0.75);
    paperC = mix(paperC, uInk, ink);
    c = mix(c, paperC, uChart);
    pen *= 1.0 - uChart;
    seaPaper = uChart > 0.5;
  }
  return c;
}
#endif
`,xs=`
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), f.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), f.x), f.y); }
`,Ss=`
vec3 toLinear(vec3 c){ return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c)); }
vec3 toSrgb(vec3 c){ c = max(c, vec3(0.0)); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c)); }
`,Cs=`
precision highp float;
precision highp int;
precision highp sampler2D;

in vec3 position;
in vec4 normal;   // xyz, sway in w
in vec4 color;    // rgb (sRGB), pattern id / 255 in a
in vec2 ink;      // ink id, edge distance * 256
in float slot;    // 0 = fixed; otherwise a row of the slot table

uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2D uSlots;
uniform sampler2D uWind;
uniform float uTime;
uniform float uSway;
uniform float uZStep;     // the coplanar tie-break: one level, in clip-space depth
uniform vec3 uZOrigin;    // depth, worked out near the numbers it works on: the camera's target ...
uniform vec3 uZAxis;      // ... and the way it looks, over half the depth range
uniform float uBulbCss;   // Seasons: CSS pixels per world unit, for the bulbs' least size
#ifdef PERSP
uniform float uFocal;     // fly mode: CSS pixels per world unit at a distance of one
#endif

out vec3 vW;
out vec3 vN;
out vec3 vVN;
out vec3 vCol;
out float vEdge;
flat out vec4 vParams;
flat out float vPat;
flat out vec2 vId;
flat out vec3 vOrigin;   // the slot's origin in the world (a glow centre)
flat out float vCut;     // EDGECUT: 1 if this is cut off at the edge of the map (2: and its cross-section filled)
#ifdef PERSP
// Fly mode: the distance along the view (uZOrigin is the eye, uZAxis the unit forward), interpolated
// exactly (it is affine in the world) and written as the fragment's depth; and the tie-break level.
out float vLin;
flat out float vTie;
#endif

${hs}
${vs}
${Ss}
#if defined(SEA_DEPTH) || defined(SEA_FLOAT)
uniform float uSeaY;   // (Home 14) the waterline, for the storm's sea (./storm.ts)
#endif
#ifdef SEA_FLOAT
flat out vec2 vFloat;  // (Home 14) how far the storm's sea has lifted this floating thing, and 1 if it floats by its own reckoning
#endif
${Dn}

void main(){
  vec3 p = position;
  vec3 n = normal.xyz;
  vec4 params = vec4(1.0, 0.0, 0.0, 0.0);
  vOrigin = vec3(0.0);
  int s = int(slot + 0.5);
  if (s > 0) {
    ivec2 at = ivec2((s & 63) * 4, s >> 6);
    vec4 r0 = texelFetch(uSlots, at, 0);
    vec4 r1 = texelFetch(uSlots, at + ivec2(1, 0), 0);
    vec4 r2 = texelFetch(uSlots, at + ivec2(2, 0), 0);
    params = texelFetch(uSlots, at + ivec2(3, 0), 0);
    vOrigin = vec3(r0.w, r1.w, r2.w);
    p = vec3(dot(r0.xyz, position) + r0.w, dot(r1.xyz, position) + r1.w, dot(r2.xyz, position) + r2.w);
    n = vec3(dot(r0.xyz, n), dot(r1.xyz, n), dot(r2.xyz, n));
  }
${ys}
  float pat = color.a * 255.0;
  // The AIRBORNE bit (src/gen/airborne.ts) only matters to the grounding picture.
  bool aloft = pat > 127.5;
  if (aloft) pat -= 128.0;
  // The edge of the map is a wall things pass through (EDGECUT, the movers): anything that moves on the
  // water is cut off there; things in the air only when their instance asks (params.w < 0: escort gulls),
  // and an instance with params.w < -1.5 (a ship crossing the edge) has its cross-section filled.
  vCut = s > 0 && (!aloft || params.w < -0.5) ? (params.w < -1.5 ? 2.0 : 1.0) : 0.0;
#if defined(CAP)
  if (vCut < 1.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
#endif
  // Three passes share this shader and each draws its own triangles: the page (everything solid),
  // OVERLAY (light beams and mist) and GHOST (the preview: slots whose glow is negative).
  bool beam = abs(pat - 27.0) < 0.5 || abs(pat - 28.0) < 0.5;
  bool ghost = params.x < -0.5;
#if defined(GHOST)
  if (!ghost || beam) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
#elif defined(OVERLAY)
  if (!beam || ghost) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
#else
  if (beam || ghost) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
#endif
${Nn}
  float len = length(n);
  n = len > 0.0 ? n / len : vec3(0.0, 1.0, 0.0);

#ifdef BARE
  vRest = p;   // Seasons: where the point is at rest, for the falling leaves' dissolve
#endif
  // Seasons: a festival bulb (edge 207, src/gen/foliage.ts) never draws smaller than a couple of pixels.
#ifdef PERSP
  // (Fly mode: the scale of the page at the bulb's own distance from the eye.)
#ifdef SEA
  float bulbCss = uFocal / max(dot(p + uOffset.xyz - uZOrigin, uZAxis), 1e-3);
#else
  float bulbCss = uFocal / max(dot(p - uZOrigin, uZAxis), 1e-3);
#endif
#else
  float bulbCss = uBulbCss;
#endif
  if (abs(ink.y / 256.0 - 207.0) < 0.5) p += n * max(0.0, 2.2 / max(bulbCss, 1.0) - 0.04);
  // Wind: the same field every behaviour samples, so a gust crosses baked trees and moving flags together.
  float sway = max(normal.w, 0.0);
  if (sway > 0.0) {
#ifdef SEA
    vec2 w = (textureLod(uWind, (p.xz + uOffset.xz - uWindMap.xy) * uWindMap.z, 0.0).rg * 2.0 - 1.0) * 1.25;
#else
    vec2 w = (textureLod(uWind, (p.xz + 8.0) / 64.0, 0.0).rg * 2.0 - 1.0) * 1.25;
#endif
    float st = length(w);
    // A fixed rate: a rate that followed the strength would spin the phase (uTime is large) and make
    // everything shiver as a gust arrived, instead of leaning into it.
    float ph = uTime * 2.1 + p.x * 0.9 + p.z * 1.3 + params.y;
    vec2 d = w * (0.55 + 0.45 * sin(ph)) + vec2(-w.y, w.x) * 0.25 * sin(ph * 1.7 + 1.3);
    p.xz += d * sway * uSway;
    p.y -= st * sway * uSway * 0.15 * (0.5 + 0.5 * sin(ph));
  }

  vW = p;
  vN = n;
  vVN = mat3(viewMatrix) * n;
  vCol = toLinear(color.rgb);
  vEdge = ink.y / 256.0;
  vParams = params;
  vPat = pat;
  float id = ink.x;
  vId = vec2(floor(id / 256.0), mod(id, 256.0)) / 255.0;
#ifdef SEA
  // (vW stays in the region's own space; the drawing is put at its place on the sea here.)
  p += uOffset.xyz;
#endif
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
#ifdef PERSP
  vLin = dot(p - uZOrigin, uZAxis);
  vTie = floor(fract(id * 0.6180339) * 24.0);
#ifdef REVZ
  // A reversed depth buffer in floating point (index.ts): depth is relatively as fine near as far,
  // and the coplanar tie-break is relative too: each ink id a few float steps nearer the eye.
  gl_Position.z += vTie * uZStep * gl_Position.z;
#endif
  return;
#endif
  // The same depth as the matrices give (the camera is orthographic), but measured from the target
  // rather than from the eye 200 units away, where a float's rounding is a whole step of the depth
  // buffer: two surfaces in one plane then come out equal, not a step apart one way or the other.
  gl_Position.z = dot(p - uZOrigin, uZAxis) * gl_Position.w;
  // Two surfaces in the same plane (a coping flush with a wall top, a floor laid on a terrace) would
  // otherwise trade pixels as the view turns, and where their ink ids differ every traded pixel draws
  // a seam: a scribble that flickers over the face. Each ink id is nudged toward the eye by its own
  // few depth steps (index.ts, Z_STEP), so one of the two always wins, whichever way the camera looks.
  gl_Position.z -= floor(fract(id * 0.6180339) * 24.0) * uZStep * gl_Position.w;
}
`,ws=`
precision highp float;
precision highp int;
precision highp sampler2D;

in vec3 vW;
in vec3 vN;
in vec3 vVN;
in vec3 vCol;
in float vEdge;
flat in vec4 vParams;
flat in float vPat;
flat in vec2 vId;
flat in vec3 vOrigin;
flat in float vCut;
#ifdef SEA_FLOAT
flat in vec2 vFloat;
#endif
#ifdef PERSP
in float vLin;
flat in float vTie;
uniform float uFocal;     // CSS pixels per world unit at a distance of one
uniform vec2 uClip;       // near, far
uniform float uZStep;
uniform vec3 uZOrigin;    // the eye
#endif

uniform vec3 uLight;
uniform float uSlab;      // the slab's corner radius: the map's edge is a rounded square
uniform float uMapHalf;   // half the map's width (24 on the island; one world)
#ifdef LIGHT_MIST
${Cn}
#endif
uniform float uTime;
uniform float uPx;        // device pixels per world unit in the render target
uniform float uCss;       // CSS pixels per world unit
uniform vec3 uCamRight;
uniform vec3 uCamUp;
uniform float uPencil;
uniform float uHatch;
uniform float uHatchSpacing;
uniform float uGlow;      // 0 by day to 1 at night
// Palette colours the patterns need (linear).
uniform vec3 uInk;
uniform vec3 uSand;
uniform vec3 uDirt;
uniform vec3 uSea;
uniform vec3 uSeaDeep;
uniform vec3 uShallow;
uniform vec3 uFoam;
uniform vec3 uSeaKeep;    // multiplies the sea: undoes most of a warm tint's pull toward grey
uniform float uSeaY;      // the waterline
#ifdef SEA_DEPTH
// (World 10) Empire's sea by its depth (index.ts, the chart's shelf): deep water darker, the shelves blue-green, the
// shoals pale, in bands, each region's water its own (cold, mild, warm). Compiled only into the Empire's materials.
uniform sampler2D tSeaDepth;  // r: how shallow (0 the deep, 1 the surface), g: how warm (0 cold, 0.5 mild, 1 warm)
uniform vec2 uSeaDepth;       // x: 1 / the chart's columns, y: 1 once the chart's depths are handed
uniform vec3 uSeaRamp[18];    // the bands, deep to shoal (linear): six cold, six mild, six warm
uniform vec4 uSeaBands;       // where the 2nd to 5th bands begin (the 6th: uSeaBand6)
uniform float uSeaBand6;
vec3 seaRampAt(int o, float band){
  int i = min(int(band), 4);
  return mix(uSeaRamp[o + i], uSeaRamp[o + i + 1], band - float(i));
}
// The sea's own colour at a point of the chart, or c where the chart has no depths.
vec3 seaByDepth(vec3 c, vec2 xz){
  if (uSeaDepth.y < 0.5) return c;
  vec2 dw = texture(tSeaDepth, xz * uSeaDepth.x).rg;
  float s = dw.r, w = dw.g * 2.0 - 1.0;
  // Soft-edged steps, as a chart's soundings: each band a flat wash, a narrow blend between.
  float band = clamp((s - uSeaBands.x) / 0.03 + 0.5, 0.0, 1.0) + clamp((s - uSeaBands.y) / 0.03 + 0.5, 0.0, 1.0)
             + clamp((s - uSeaBands.z) / 0.03 + 0.5, 0.0, 1.0) + clamp((s - uSeaBands.w) / 0.03 + 0.5, 0.0, 1.0)
             + clamp((s - uSeaBand6) / 0.03 + 0.5, 0.0, 1.0);
  vec3 mild = seaRampAt(6, band);
  vec3 other = w < 0.0 ? seaRampAt(0, band) : seaRampAt(12, band);
  return mix(mild, other, min(1.0, abs(w)));
}
#endif
uniform vec3 uWhite;
uniform vec3 uTimber;
uniform vec3 uLamp;
uniform vec3 uFlowerA;
uniform vec3 uFlowerB;
uniform vec3 uFlowerC;
// Grounding (shaders/ground.ts): the town's heights seen from above, and the shade baked from them.
uniform sampler2D tHeight;
uniform sampler2D tShade;
uniform vec4 uMap;        // x0, z0, 1 / size, top
uniform float uMapRange;
uniform float uGround;    // strength of the whole effect
uniform float uSlope;     // how steeply the light falls: lower is a longer cast shadow
uniform float uCast;      // strength of the cast shadow

#if defined(OVERLAY) || defined(GHOST)
uniform sampler2D tDepth;
uniform vec2 uCanvas;
uniform vec3 uStar;
uniform vec3 uMagic;
uniform vec3 uRed;
uniform vec3 uTint;
uniform vec3 uLift;
#endif
#ifdef OVERLAY
out vec4 oColor;
#else
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oId;
#endif

${xs}
${Ss}

// The scale of the page at this fragment. The orbit camera has one for the whole picture; the fly
// camera's falls off with distance, so patterns, hatching and fading follow each surface's own size on screen.
#ifdef PERSP
float cssNow = 1.0;
float pxNow = 1.0;
#define CSS cssNow
#define PX pxNow
#else
#define CSS uCss
#define PX uPx
#endif

float heightOver(vec2 xz){ return uMap.w - texture(tHeight, (xz - uMap.xy) * uMap.z).x * uMapRange; }
#ifdef SEA_DEPTH
// (Home 14) How far the opening's storm has lifted the sea at this fragment (./storm.ts sets it; 0 elsewhere): the
// grounding below reads the sea where it lies at rest, or every trough would be in shade.
float gStormLifted = 0.0;
#endif

// How much this point is grounded: 0 open, toward 1 in the deepest contact shade. The lookups are
// nudged by a slow noise, so the edge of the shade wanders like a pencilled one instead of being ruled.
float grounding(vec3 n){
  if (uGround <= 0.0) return 0.0;
  vec2 xz = vW.xz + (vec2(n2(vW.xz * 2.3), n2(vW.xz * 2.3 + 9.0)) - 0.5) * 0.09;
  if (n.y > 0.5) {
    vec4 sh = texture(tShade, (xz - uMap.xy) * uMap.z);
    float contact = smoothstep(0.06, 0.45, sh.r) * 0.72;
    float thrown = smoothstep(uSlope - 0.1, uSlope + 0.1, sh.g * 3.0) * uCast;
#ifdef SEA_DEPTH
    float cover = smoothstep(0.22, 0.5, heightOver(xz) - (vW.y - gStormLifted)) * 0.8;
#else
    float cover = smoothstep(0.22, 0.5, heightOver(xz) - vW.y) * 0.8;       // under a crown, an arch, a deck
#endif
    return max(max(contact, thrown), cover);
  }
  if (abs(n.y) < 0.5 && length(n.xz) > 0.1) {
    vec2 away = normalize(n.xz);
    float up = vW.y - heightOver(xz + away * 0.27);                          // height above the ground at the wall's foot
    float foot = (1.0 - smoothstep(0.0, 0.26, up)) * step(-0.04, up) * 0.7;
    float under = heightOver(vW.xz + away * 0.05) - vW.y;                    // just under an eave or a ledge
    float eave = (1.0 - smoothstep(0.02, 0.2, under)) * step(0.025, under) * 0.7;
    return max(foot, eave);
  }
  return 0.0;
}

// One layer of pencil strokes on a surface. p is a position in the surface's own plane (world
// units) and dir the direction the strokes run in that plane, so the strokes belong to the surface
// and do not slide over it when the view moves. Their spacing on the page still stays near
// uHatchSpacing at every zoom: each time the zoom doubles the spacing halves, and the new strokes
// fade in between the old ones, which stay exactly where they were.
float hatchLayer(vec2 p, vec2 dir, float seed){
  float lod = log2(max(CSS, 1.0) / 32.0);
  float o = floor(lod), fr = lod - o, scr = exp2(fr);
  vec2 q = p * (32.0 * exp2(o) / uHatchSpacing);          // in stroke spacings
  float hv = dot(q, vec2(-dir.y, dir.x)) + (mix(n2(q * 0.16 + seed), n2(q * 0.32 + seed), fr) - 0.5) * 1.1 / scr;
  float ha = dot(q, dir);
  float d = abs(fract(hv) - 0.5);
  float stroke = 1.0 - smoothstep(0.14 / scr, 0.36 / scr, d);
  float between = (1.0 - smoothstep(0.14 / scr, 0.36 / scr, 0.5 - d)) * smoothstep(0.1, 0.9, fr);
  // The pencil lifts here and there: patches of strokes, not a ruled screen.
  float lifted = mix(n2(vec2(hv * 0.9 + seed, ha * 0.2)), n2(vec2(hv * 1.8 + seed, ha * 0.4)), fr);
  return max(stroke, between) * smoothstep(0.3, 0.62, lifted);
}

// One layer of wave marks on the water: a short dash along r (level on the page) in a cell of the
// water C wide in the world, its centre moved by up to j. Only the cell the point is in is read: a
// dash reaches no more than its taper's length past the cell (one cell is a quarter of the cost of
// four, over the whole sea).
float waveMarks(vec2 p, vec2 r, float C, float j, float seed, float lenA, float lenB, float taper,
                float wFreq, float wAmp, float wSpeed, float lifeSpeed, float keep, float w, float fw){
  vec2 id = floor(p / C);
  float rr = h1(id + seed);
  if (rr < keep) return 0.0;
  vec2 d = p - (id + 0.5) * C - (vec2(h1(id + seed + 1.7), h1(id + seed + 5.3)) - 0.5) * 2.0 * j;
  vec2 lp = vec2(dot(d, r), dot(d, vec2(-r.y, r.x)));
  float len = lenA + rr * lenB;
  float wav = sin(lp.x * wFreq + rr * 6.0 + uTime * wSpeed) * wAmp;
  float life = 0.5 + 0.5 * sin(uTime * lifeSpeed + rr * 40.0);
  return (1.0 - smoothstep(w - fw, w + fw, abs(lp.y - wav))) * smoothstep(len, len - taper, abs(lp.x)) * smoothstep(0.25, 0.7, life);
}

float lineAA(float d, float w){ float fw = fwidth(d) * 1.2; return 1.0 - smoothstep(w - fw, w + fw, d); }
float fadeAt(float period);

// Earth: speckles and strata. Returns the toned colour; the pencil marks come back in pen.
vec3 earthLook(vec3 c, out float pen){
  vec2 p = vec2(vW.x + vW.z, vW.y) * vec2(5.0, 7.0); vec2 ci = floor(p); vec2 f = fract(p) - 0.5;
  float r = h1(ci);
  pen = lineAA(length(f - (vec2(h1(ci + 2.0), h1(ci + 9.0)) - 0.5) * 0.6), 0.07) * step(0.62, r) * 0.35 * fadeAt(0.14);
  pen += lineAA(abs(fract(vW.y * 2.2 + sin((vW.x + vW.z) * 1.3) * 0.08) - 0.5), 0.012) * 0.25;
  return c * (0.97 + 0.06 * n2(vec2(vW.x + vW.z, vW.y * 3.0)));
}

// Rock. Everything is a function of the world position alone (no "along the wall" coordinate), so
// beds and cracks carry on unbroken round the curve of a cliff.
vec3 rockLook(vec3 c, bool top, out float pen){
  if (top) {
    // a flat of bare rock: blotchy, with a few wandering cracks
    vec2 p = vW.xz;
    c *= 0.95 + 0.1 * n2(p * 1.3);
    float v = abs(fract(p.x * 0.7 + p.y * 0.45 + n2(p * 0.9) * 1.4) - 0.5);
    pen = lineAA(v, 0.012) * smoothstep(0.45, 0.7, n2(p * 0.5 + 7.0)) * 0.3 * fadeAt(0.5);
    return c;
  }
  // Beds: tilted a few degrees, sagging a little, each of its own thickness and tone.
  float bed = vW.y * 2.2 + vW.x * 0.15 + vW.z * 0.1 + 0.4 * n2(vec2(vW.x + vW.z * 0.7, vW.y * 0.6) * 0.5);
  bed += 0.5 * n2(vec2(bed * 0.85, 3.7));
  float row = floor(bed), f = fract(bed);
  c *= 0.925 + 0.12 * h1(vec2(row, 5.0));
  c *= 1.0 - 0.06 * smoothstep(0.7, 1.0, f);                       // each bed darkens toward its underside
  c *= 0.97 + 0.06 * n2(vec2(vW.x * 0.8 + vW.z, vW.y * 2.0) * 1.6);
  float ax = vW.x * 0.83 + vW.z * 0.61;                            // runs along any face
  float lifted = smoothstep(0.3, 0.5, n2(vec2(ax * 0.9 + row * 3.1, row * 1.7)));   // the pencil lifts along a bed line
  float line = lineAA(0.5 - abs(f - 0.5), 0.02) * lifted;
  // Cracks: three or four to a face, each wandering down part of it.
  float cx = ax * 0.72;
  float ci = floor(cx), cr = h1(vec2(ci, 9.0));
  float wob = (n2(vec2(vW.y * 1.6 + ci * 5.0, ci)) - 0.5) * 0.34 + (n2(vec2(vW.y * 6.0, ci * 3.0)) - 0.5) * 0.07 + (cr - 0.5) * 0.3;
  float d = abs(fract(cx) - 0.5 - wob) / 0.72;
  float fwc = fwidth(cx) / 0.72 * 1.2 + 1e-4;                      // from the unbroken coordinate: no hairline between cells
  float reach = smoothstep(0.34, 0.52, n2(vec2(ci * 7.0, vW.y * 0.5 + cr * 9.0)));
  float crack = (1.0 - smoothstep(0.017 - fwc, 0.017 + fwc, d)) * step(0.28, cr) * reach;
  // and a short scratch here and there off a bed line
  vec2 sp = vec2(ax * 2.3, bed * 1.0); vec2 si = floor(sp); vec2 sf = fract(sp) - 0.5;
  float scratch = lineAA(abs(sf.x * 0.5 + sf.y * 0.25), 0.02) * step(abs(sf.y), 0.32) * step(0.8, h1(si + 3.0));
  pen = max(max(line * 0.4, crack * 0.5), scratch * 0.26 * fadeAt(0.3)) * fadeAt(0.25);
  return c;
}
float band(float d, float w){ float fw = fwidth(d) * 1.2; return 1.0 - smoothstep(w - fw, w + fw, abs(d)); }
// Marks whose period shrinks to a couple of pixels fade out instead of turning to noise.
float fade(float period){ return clamp((period * PX - 2.5) / 4.0, 0.0, 1.0); }
float fadeAt(float period){ return fade(period); }
${Dn}
${jn}
#ifdef SEA_DEPTH
// (Sea 30) A hostile sea (render/sea-wild.ts): each whirlpool's eye (x, z), reach and way round (w 0: none told), and
// each patch of rough water's middle, radius and strength (w 0: none). Drawn in the sea's own colours: the water of a
// whirlpool turns and sinks to a dark eye, foam arms winding in; rough water heaves in long swells, darker in the
// troughs, whitecaps breaking along the crests. Both lay their own foam, and the sea's usual small marks give way to it.
uniform vec4 uSeaSwirl[4];
uniform vec4 uSeaRough[4];
// What seaWild found at the last point: foam to lay (0 to 1), and how much of the sea's usual marks to keep.
float gWildFoam;
float gWildCalm;
vec3 seaWild(vec3 c, vec2 xz){
  gWildFoam = 0.0;
  gWildCalm = 1.0;
  // Rough water: long swells rolling with the wind's way, whitecaps on their crests.
  float rough = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 p = uSeaRough[i];
    if (p.w <= 0.0) continue;
    rough = max(rough, p.w * (1.0 - smoothstep(p.z * 0.5, p.z, length(xz - p.xy))));
  }
  if (rough > 0.001) {
    vec2 dir = vec2(0.844, 0.537), across = vec2(-dir.y, dir.x);
    float along = dot(xz, dir), aside = dot(xz, across);
    // (The crests bend and wander a little along their length, as swells do.)
    float ph = along * 0.5 - uTime * 1.1 + n2(xz * 0.045) * 3.5 + sin(aside * 0.08) * 1.2;
    float sw = sin(ph);
    float crest = pow(0.5 + 0.5 * sw, 3.0), trough = pow(0.5 - 0.5 * sw, 2.0);
    c = mix(c, c * (uSeaDeep / uSea), rough * 0.6);
    c *= 1.0 - rough * 0.32 * trough;
    c = mix(c, c * 1.32, rough * 0.55 * crest);
    // White water breaking along the face of each crest, in ragged lengths; spindrift streaked along the wind.
    // (Look 03: each a thin crisp line just down the face of its crest, a quarter of a column at its thickest. It
    // was measured on the swell's sine, which is flat at its top: the strokes came out blocks two columns wide.)
    float off = ph - 2.02;
    float wave = floor(off / 6.2831853 + 0.5);
    float from = abs(off - wave * 6.2831853);
    float seg = aside * 0.24 + wave * 3.1, su = fract(seg);
    float on = step(0.62, h1(vec2(floor(seg), wave)));
    float taper = sin(su * 3.14159);
    float wide = 0.02 + 0.1 * taper * taper;
    float brk = on * (1.0 - smoothstep(wide * 0.75, wide, from)) * step(0.1, taper) * 0.85;
    // (Look 03: the spindrift is gone. It was smoothed noise, and lay on the swells as pale blurred blocks.)
    gWildFoam = max(gWildFoam, rough * brk * fade(0.4));
    gWildCalm = 1.0 - rough * 0.6;
  }
  // Whirlpools: the water turning round and in, the bowl darkening to its eye.
  for (int i = 0; i < 4; i++) {
    vec4 p = uSeaSwirl[i];
    if (p.w == 0.0) continue;
    vec2 v = xz - p.xy;
    float d = length(v);
    if (d >= p.z) continue;
    float u = 1.0 - d / p.z;
    float a = atan(v.y, v.x);
    // The bowl: the water sinking toward the eye, darker and deeper blue the further down, its far wall catching the
    // light and its near wall in shade; the eye itself a deep indigo hole.
    float bowl = smoothstep(0.0, 1.0, u);
    float side = dot(normalize(v + vec2(1e-4)), normalize(uLight.xz + vec2(1e-4)));
    vec3 deep = uSeaDeep * vec3(0.5, 0.55, 0.78);
    c = mix(c, c * (uSeaDeep / uSea), smoothstep(0.0, 0.45, u) * 0.8);
    c = mix(c, deep, pow(bowl, 1.3) * 0.85);
    c *= 1.0 - 0.35 * bowl * bowl * side;
    float eyeR = max(1.3, p.z * 0.075);
    float eye = 1.0 - smoothstep(eyeR * 1.1, eyeR * 2.9, d);
    c = mix(c, uSeaDeep * vec3(0.13, 0.15, 0.3), eye);
    // Foam arms winding in (log spirals), turning; a second, finer set turning faster near the eye. They tighten as
    // they near it and fade out at the rim into the sea.
    float turn = p.w * uTime;
    float wind = log(d + 0.8);
    float arm1 = fract((a + turn * 0.5) * 4.0 / 6.2831853 + wind * 1.35 * p.w + n2(xz * 0.3) * 0.16);
    float arm2 = fract((a + turn * 1.2) * 7.0 / 6.2831853 + wind * 2.1 * p.w + n2(xz * 0.6) * 0.1);
    float w1 = 0.06 + 0.16 * u, w2 = 0.05 + 0.1 * u;
    // (Look 03: each arm a painted stroke with an edge, ragged along its length, over a faint wash of itself. They
    // were soft all through, and read as airbrushed haze.)
    float d1 = min(arm1, 1.0 - arm1), d2 = min(arm2, 1.0 - arm2);
    float rag = 0.75 + 0.5 * n2(vec2(a * 5.0 + turn * 1.5, d * 0.5));
    float f1 = max(1.0 - smoothstep(w1 * 0.42 * rag, w1 * 0.5 * rag, d1), 0.3 * (1.0 - smoothstep(0.0, w1 * 1.2, d1)));
    float f2 = 1.0 - smoothstep(w2 * 0.4 * rag, w2 * 0.5 * rag, d2);
    float broken = smoothstep(0.25, 0.55, n2(vec2(a * 2.5 + turn * 0.6, d * 0.7)));
    float arms = max(f1 * (0.6 + 0.4 * broken), f2 * smoothstep(0.3, 0.75, u) * broken * 0.85);
    // Foam thickest in the turning middle; thin at the rim (it fades into the sea), none down the eye.
    float body = smoothstep(0.0, 0.35, u) * (1.0 - eye);
    // The lip of the eye: a ring of white water churning round it.
    float lip = (1.0 - smoothstep(0.0, eyeR * 0.5, abs(d - eyeR * 3.0))) * (0.65 + 0.35 * n2(vec2(a * 4.0 + turn * 2.0, 0.0)));
    // The water between the arms: streaked along the turn, a little paler on the lit wall.
    c = mix(c, c * 1.25, (1.0 - smoothstep(0.0, 0.5, min(arm1, 1.0 - arm1))) * 0.35 * body * max(side, 0.0));
    gWildFoam = max(gWildFoam, max(arms * body, lip) * fade(0.25));
    gWildCalm = min(gWildCalm, smoothstep(0.08, 0.0, u));
  }
  return c;
}
#endif

// The stepped tone for a normal: 1 lit, down to 0.66 facing away.
float toneOf(vec3 n){
  float d = dot(n, uLight);
  return d > 0.75 ? 1.0 : (d > 0.35 ? 0.9 : (d > -0.1 ? 0.79 : (d > -0.42 ? 0.71 : 0.66)));
}
vec3 shade(vec3 c, float s){
  // Shadows drift slightly cool and violet rather than just darker: it reads as paint, not plastic.
  return c * s * mix(vec3(1.0), vec3(0.93, 0.92, 1.06), (1.0 - s) * 3.0);
}
${gs}

/** Signed distance from the map's edge (a rounded square 48 across): negative inside, positive beyond. */
float mapEdge(vec2 p) {
  vec2 q = abs(p - vec2(uMapHalf)) - vec2(uMapHalf - uSlab);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uSlab;
}
${bs}

void main(){
#ifdef PERSP
  cssNow = uFocal / max(vLin, 1e-3);
  pxNow = cssNow * uPx;   // uPx is the target's device pixels per CSS pixel here
#ifndef REVZ
  // Without a reversed float depth buffer (no EXT_clip_control): depth is the distance along the view,
  // straight, written here, so the near plane can sit at arm's length without costing the far town its
  // precision; the coplanar tie-break is the orbit camera's. It costs the early depth test.
  float lin01 = (vLin - uClip.x) / (uClip.y - uClip.x);
  gl_FragDepth = clamp(lin01 - vTie * uZStep * 0.5, 0.0, 1.0);
#endif
#ifdef NEAR_FADE
  // Things that move (people, birds) are gone when within arm's length, so nobody flies through the
  // flyer's face. They go over a few centimetres (a quick stipple as they cross the line, never a
  // standing one). uZOrigin is the eye; vOrigin the thing's own origin.
  {
#ifdef SEA
    vec3 origin = vOrigin + uOffset.xyz;
#else
    vec3 origin = vOrigin;
#endif
    float away = length(origin.xz - uZOrigin.xz);
    float keep = smoothstep(0.27, 0.31, away) + step(0.9, abs(origin.y + 0.25 - uZOrigin.y));
    vec2 q = floor(gl_FragCoord.xy);
    float dither = fract(dot(q, vec2(0.7548777, 0.5698403)));
    if (keep < 1.0 && dither > keep) discard;
  }
#endif
#endif
#if defined(EDGECUT)
  // The edge of the map is a wall: what crosses it is cut off there, bow first, and shown again bow first.
#ifndef SEA
  if (vCut > 0.5 && mapEdge(vW.xz) > 0.0) discard;
#else
  // Empire: past its region's edge a ship sails on over the open sea, but into the mist of the sea not yet
  // known it goes as into a bank of fog (drawn whole, it hung over the mist like a ship in the sky).
  if (vCut > 0.5 && mapEdge(vW.xz) > 0.0 && texture(tInked, (vW.xz + uOffset.xz - uSea4.xy + 96.0) / ${_s}.0).r < 0.4) discard;
#endif
  // And the sea is a floor they pass through: nothing that moves on the water is drawn below its surface
  // (the sea is opaque, so this hides nothing that could be seen; but a ship going down, a capsized boat or a
  // wreck sinking near the slab's edge would otherwise show through it and hang under the map).
#ifdef SEA_FLOAT
  // (Home 14: ... the floor being the sea at rest, wherever the opening's storm has lifted what floats on it.)
  if (vCut > 0.5 && vFloat.y < 0.5 && vW.y - vFloat.x < uSeaY - 0.015) discard;
#else
  if (vCut > 0.5 && vW.y < uSeaY - 0.015) discard;
#endif
#endif
#if defined(CAP)
  // The cut face of a ship crossing the edge: its back faces, seen through the cut, drawn as a flat dark
  // section, with its own ink id so the pen draws a line round the cut.
  oColor = vec4(toSrgb(mix(vCol * 0.32, uInk, 0.35)), 0.0);
  oId = vec4(0.5, 0.5, vId.y, 1.0 - vId.x);
  return;
#endif
${On}
  vec3 n = normalize(vN);
  int pat = int(vPat + 0.5);
  float s = toneOf(n);
  bool top = n.y > 0.9;
  bool side = abs(n.y) < 0.5;
  // The horizontal direction along this face, and the coordinate along it.
  vec2 tang = length(n.xz) > 0.05 ? normalize(vec2(-n.z, n.x)) : vec2(1.0, 0.0);
  float along = abs(n.x) > abs(n.z) ? vW.z : vW.x;
  if (!side && !top) along = dot(vW.xz, tang);
  vec2 wall = vec2(along, vW.y);

  vec3 base = vCol;
  float pen = 0.0;      // pencil mark, drawn toward the ink colour
  float glow = 0.0;     // self-lit amount, kept out of the night grade
  float hatchable = 1.0;
  vec3 col;

#if defined(OVERLAY)
  // A shaft of light, drawn over the finished page: edge runs 0 at the source to 1 at the tip.
#if defined(PERSP) && defined(REVZ)
  // (Relative: a thousandth of the distance, the orbit camera's allowance at about ten units.)
  if (gl_FragCoord.z < texture(tDepth, gl_FragCoord.xy / uCanvas).x * 0.999) discard;
#elif defined(PERSP)
  if (lin01 > texture(tDepth, gl_FragCoord.xy / uCanvas).x + 0.00003) discard;
#else
  if (gl_FragCoord.z > texture(tDepth, gl_FragCoord.xy / uCanvas).x + 0.00003) discard;
  // A soft patch lying flat (a cloud's shadow, param d below) leaves no depth behind. Two clouds' shadows
  // lie in one plane, and where they cross each would otherwise hide the other wherever its own triangles
  // (a fan of twenty) round a hair nearer: a dark star of streaks over the sea that flickers as they drift.
  // Written as the far plane it passes the overlay's depth test wherever nothing nearer has been drawn,
  // as before, and never stops another from drawing. Puffs and beams keep their depth.
  gl_FragDepth = pat == 28 && vParams.w > 0.0 ? 1.0 : gl_FragCoord.z;
#endif
  vec3 vn = normalize(vVN);
  if (pat == 28) {
    // Mist (smoke, cloud): a watercolour wash, thick where the puff faces you and thinning to
    // nothing at its rim, so it has no edge to ink; a slow grain breaks it up like pigment on paper.
    // Graded like the page (it is drawn after the grade). Param a is its opacity.
#ifdef PERSP
    // Fly mode: the page's own pixels (the scale of the page changes across a puff seen in perspective).
    vec2 spx = gl_FragCoord.xy / uPx;
#else
    vec2 spx = vec2(dot(vW, uCamRight), dot(vW, uCamUp)) * CSS;
#endif
    float face = smoothstep(0.0, 0.5, abs(vn.z));
    // Param d > 0: a soft round patch lying flat (a cloud's shadow), d its radius in world units.
    // It has no flat middle: it fades from its centre all the way out, so it reads as a passing shade.
    if (vParams.w > 0.0) face = 1.0 - smoothstep(0.0, 1.0, length(vW.xz - vOrigin.xz) / vParams.w);
#ifdef PERSP
    // In perspective a cloud's shadow is what it is, a sheet hanging in the air (from below a dark
    // shape in the sky, from above a smudge floating over the town): it is not drawn.
    if (vParams.w > 0.0) discard;
#endif
    float grain = 0.8 + 0.2 * n2(spx * 0.09 + vParams.y * 17.0) + 0.1 * (n2(spx * 0.33) - 0.5);
    float a = clamp(max(vParams.x, 0.0) * face * grain, 0.0, 1.0);
    vec3 c = toSrgb(base) * uTint + uLift;
    // A cloud's shadow darkens what it falls on and cools it a little, keeping each surface's own
    // colour (warm stone stays warm stone): nearly black, so the wash scales the page down rather
    // than mixing grey into it.
    if (vParams.w > 0.0) c = toSrgb(base) * uTint * 0.18;
    // Param c > 0.5: a cloud, whose wash is edged with a soft graphite line where it thins.
    if (vParams.z > 0.5 && vParams.w <= 0.0) {
      float rim = smoothstep(0.04, 0.16, face) * (1.0 - smoothstep(0.18, 0.42, face));
      float line = rim * (0.55 + 0.45 * n2(spx * 0.05 + 3.0));
      c = mix(c, toSrgb(uInk) * uTint, line * 0.55);
      a = max(a, line * 0.5 * max(vParams.x, 0.0) * 1.6);
    }
    oColor = vec4(c * a, a);
  } else if (vParams.w < -0.5) {
    // A tractor beam (the UFO, param d = -1): a wash of turquoise light painted over the finished page,
    // ink and all, as the mist is (no pen line of its own, the paper's grain through it). Its vertex colour
    // is not a colour but where the fragment is: param c < 0.5, the beam, a flat shape the UFO turns to
    // face the camera, r across it (0 one edge, 1 the other) and g down it (0 at the hatch, 1 at the
    // ground); param c >= 0.5, the pool of light on the ground, r out from its middle (1 at its outer
    // edge). Param a is how far on it is, b the phase of the bands travelling along it; c 0.25 leaves
    // the sparkles out (a weak device). By day a pale, see-through wash that also lifts what is under
    // it (the town's ink turns a pale turquoise line, not black); at night it glows and lights the page.
#ifdef PERSP
    vec2 spx = gl_FragCoord.xy / uPx;
#else
    vec2 spx = vec2(dot(vW, uCamRight), dot(vW, uCamUp)) * CSS;
#endif
    float grain = 0.8 + 0.2 * n2(spx * 0.09) + 0.12 * (n2(spx * 0.31) - 0.5);
    vec3 tint = vec3(0.13, 0.8, 0.78), pale = vec3(0.78, 1.0, 0.97);
    float m = clamp(vParams.x, 0.0, 1.0);
    float a, lift, add;
    vec3 c;
    if (vParams.z < 0.5) {
      float u = vCol.r * 2.0 - 1.0, g = clamp(vCol.g, 0.0, 1.0);
      // Its edges drawn by hand: they waver a little down their length (and drift slowly).
      float wob = 0.09 * (n2(vec2(spx.y * 0.035, uTime * 0.35)) - 0.5) + 0.05 * (n2(vec2(spx.y * 0.11, 7.0 + u)) - 0.5);
      float x = abs(u) / 0.86 + wob;
      float body = 1.0 - smoothstep(0.7, 1.0, x);
      // Brighter soft walls (you look through more of it there) and a soft core.
      float walls = smoothstep(0.35, 0.85, x) * body;
      float core = exp(-x * x * 5.0);
      // Strong under the hatch, thinning toward the ground; melting into the pool at its foot.
      float along = mix(1.0, 0.52, smoothstep(0.0, 1.0, g)) * (1.0 - 0.6 * smoothstep(0.86, 1.0, g));
      // Bands of slightly deeper turquoise travelling along it, curved like rings seen from above.
      float gg = fract(g * 4.0 + vParams.y + 0.05 * sqrt(max(0.0, 1.0 - u * u)));
      float band = smoothstep(0.0, 0.05, gg) * (1.0 - smoothstep(0.06, 0.2, gg)) * body;
      float wash = body * along * (0.55 + 0.25 * core + 0.35 * walls);
      // A little more body than at first (Derek, 2026-11-25: "slightly more opaque, it's a bit thin").
      a = m * grain * (wash * 0.66 + band * 0.14);
      c = mix(pale, tint, 0.72 + 0.25 * band + 0.03 * walls);
      lift = m * wash * 0.1;
      add = m * wash * (0.04 + 0.5 * uGlow) * grain;
      // Sparkles: small soft glints rising in it (page pixels, so the same size at every zoom).
      if (vParams.z < 0.1) {
        vec2 q = vec2(spx.x, spx.y - uTime * 26.0) / 13.0;
        vec2 cell = floor(q), f = fract(q) - 0.5;
        float h = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
        vec2 at = vec2(fract(h * 7.13), fract(h * 3.71)) - 0.5;
        float d = length(f - at * 0.6) * 13.0;
        float tw = 0.5 + 0.5 * sin(uTime * 6.0 + h * 40.0);
        add += m * body * along * step(0.72, h) * (1.0 - smoothstep(0.4, 1.8, d)) * tw * (0.5 + 0.6 * uGlow);
      }
    } else {
      // The pool: a soft glow fading out from its middle, a pale soft rim (pulsing a little) where the
      // beam's foot meets the ground, the whole edge wavering by hand.
      float r = clamp(vCol.r, 0.0, 1.0) * 1.6 + 0.07 * (n2(spx * 0.045 + 5.0) - 0.5);
      float glow = 1.0 - smoothstep(0.15, 1.35, r);
      float ring = exp(-pow((r - 1.0 - 0.04 * sin(uTime * 7.0)) / 0.09, 2.0));
      a = m * grain * (0.38 * glow + 0.18 * ring);
      c = mix(tint, pale, 0.45 + 0.5 * ring);
      lift = m * (0.12 * glow + 0.12 * ring);
      add = m * (glow * 0.7 + ring * 0.5) * (0.03 + 0.55 * uGlow);
    }
    a = clamp(a, 0.0, 0.7);
    oColor = vec4(c * a + pale * lift + tint * add + vec3(add * 0.35), a);
  } else {
    // A shaft of light. Seen end on (pointing at you) its walls are edge-on: it fades away there,
    // instead of laying a flat sheet of light over the lighthouse it comes out of.
    float side = smoothstep(0.15, 0.55, abs(vn.z));
    {
      // Turned toward you, the shaft runs down over the tower it stands on: there it fades in only
      // well clear of the lantern on the page. Seen across, it starts at the lamp.
      vec3 off = vW - vOrigin;
      float onPage = length(vec2(dot(off, uCamRight), dot(off, uCamUp)));
      float across = onPage / max(length(off), 1e-3);
      side *= mix(smoothstep(0.2, 4.5, onPage), 1.0, smoothstep(0.62, 0.95, across));
    }
    float a = pow(clamp(1.0 - vEdge, 0.0, 1.0), 1.4) * (0.10 + 0.42 * uGlow) * max(vParams.x, 0.0) * side;
    oColor = vec4(uStar * a, 0.0);
  }
#ifdef LIGHT_MIST
  // The Lights: what is drawn over the finished page (smoke, beams, spray) is gone into the mist with the rest,
  // but for a survivor town's smoke told of over the mist (Towns, Stage 3: a mist wash with param c < -0.5).
  if (pat == 28 && vParams.z < -1.5) {
    // (Lighthouses 05b: a mist wash with param c < -1.5) The watch smoke at a contested lighthouse's foot is told
    // of over the mist too, but as it is: its own warm colour, half graded so it shows by night, and thinning from
    // each puff's middle all the way out, so a column of them runs together and no puff has a rim.
    float soft = oColor.a * smoothstep(0.05, 0.95, abs(vn.z));
    oColor = vec4(toSrgb(base) * mix(vec3(1.0), uTint, 0.55) * soft, soft);
  }
  else if (!(pat == 28 && vParams.z < -0.5)) {
    oColor *= max(mistAt(vW.xz).r, mistLampSeen(vW.xz) * 0.9);
  }
  else {
    // ... and drawn so a player sees it from their own shore by day (art-3 fix 8): a warm grey-violet thread
    // (#9a8fa6) at about 45%, over the cloud, rather than the page's pale wash at 6 to 8%.
    float a2 = clamp(oColor.a * 2.4, 0.0, 0.5);
    oColor = vec4(vec3(0.604, 0.561, 0.651) * mix(vec3(1.0), uTint, 0.5) * a2, a2);
  }
#endif
#elif defined(GHOST)
  // The ghost preview, into a buffer of its own (colour with its opacity, and normal + ink id), which
  // the ghost composite then outlines in pencil. Anything hidden behind the finished drawing is left out.
  if (gl_FragCoord.z > texture(tDepth, gl_FragCoord.xy / uCanvas).x + 0.00003) discard;
  vec2 spx = vec2(dot(vW, uCamRight), dot(vW, uCamUp)) * CSS;
  vec4 fill;
  if (vParams.z > 2.5) {            // Empire: a cell the mist refuses, while pressed: a soft tint
    fill = vec4(uRed, 0.3);
  } else if (vParams.z > 1.5) {     // an illegal target
    fill = vec4(uRed, 0.88);
  } else if (vParams.z > 0.5) {     // an Auto neighbour that would change: a travelling glint
    float g = smoothstep(0.7, 1.0, sin((spx.x + spx.y) * 0.07 - uTime * 5.0));
    fill = vec4(mix(uMagic, vec3(1.0), g * 0.6), 0.16 + 0.4 * g);
  } else {
    // The piece itself as a wash of its own colours, thinned with white and laid in loose strokes.
    vec3 g = mix(toSrgb(shade(base, s)), vec3(1.0), 0.42);
    float strokes = smoothstep(0.28, 0.5, abs(fract((spx.x - spx.y) / 6.0 + n2(spx * 0.05) * 0.6) - 0.5));
    fill = vec4(g, 0.3 + 0.24 * strokes);
  }
  oColor = fill;
  oId = vec4(normalize(vVN).xy * 0.5 + 0.5, vId);
#else
#ifdef BARE
  if (bareCut()) discard;   // Seasons: a broadleaf losing its leaves
#endif

  if ((pat == 11 || pat == 40) && top) {
#ifdef SEA
    hatchable = 0.0;
    col = seaWater(n, pat, pen);
    col = mix(col, uInk, clamp(pen * uPencil, 0.0, 1.0));
  } else if (false) {
#endif
    // ── water: flat colour, deeper patches, a pale shallow band, little wave marks, foam at the shore.
    //    Pattern 40 is river water (src/gen/terrain): the vertex colour carries how much river it is (r,
    //    0 out at sea to 1 in the channel) and the way it flows (g, b), not a colour.
    hatchable = 0.0;
    float riv = 0.0;
    vec2 flow = vec2(1.0, 0.0);
    if (pat == 40) {
      vec3 raw = pow(max(vCol, vec3(0.0)), vec3(1.0 / 2.2));
      riv = clamp(raw.r, 0.0, 1.0);
      vec2 fd = raw.gb * 2.0 - 1.0;
      flow = length(fd) > 0.08 ? normalize(fd) : vec2(1.0, 0.0);
    }
    float inRiver = smoothstep(0.55, 0.95, riv);   // the channel itself
    float fan = riv * (1.0 - inRiver);              // the shallows off the mouth
    vec3 c = uSea;
    float m = n2(vW.xz * 0.32 + vec2(uTime * 0.03, 0.0));
#ifdef SEA_DEPTH
    c = seaByDepth(c, vW.xz);
    c = mix(c, c * (uSeaDeep / uSea), smoothstep(0.5, 0.8, m) * 0.45);
    c = seaWild(c, vW.xz);
    c = stormSea(c, vW.xz, vEdge);   // (Home 14) the opening's storm: ./storm.ts
#else
    c = mix(c, uSeaDeep, smoothstep(0.5, 0.8, m) * 0.45);
#endif
    // A river is a touch greener and deeper than the sea, with a darker thread down the middle.
    c = mix(c, uSeaDeep * vec3(0.66, 0.9, 0.76), inRiver * 0.85);
    float sd = vEdge + (n2(vW.xz * 2.3 + uTime * 0.05) - 0.5) * 0.09;
    // Round the island the water pales in two steps, like the contours of a chart: a wide lazy
    // shelf with a pencilled edge, then the pale shallows at the shore itself. Not in a river.
    float sd2 = vEdge + (n2(vW.xz * 0.8 + 4.0) - 0.5) * 0.6 + (n2(vW.xz * 3.1) - 0.5) * 0.1;
    float fw2 = max(fwidth(sd2), 1e-4);
    float chart = 1.0 - inRiver;
    c = mix(c, uShallow, (1.0 - smoothstep(1.3 - fw2, 1.3 + fw2, sd2)) * 0.3 * chart);
    c = mix(c, uSeaDeep, (1.0 - smoothstep(0.5, 1.5, abs(sd2 - 1.3) / fw2)) * 0.55 * step(vEdge, 3.0) * chart);
    // The pale shallows: a narrow band along a river's banks, a fan of them off its mouth.
    c = mix(c, uShallow, (1.0 - smoothstep(0.0, mix(0.62, 0.2, inRiver), sd)) * 0.7);
    c = mix(c, uShallow, fan * 0.45 * (0.8 + 0.2 * n2(vW.xz * 1.4)));
    c *= uSeaKeep;       // the sea keeps its blue through a warm dusk (index.ts)
    // Wave marks lie level on the page whichever way the island is turned, each at its own place on
    // the water (waveMarks), so turning the view turns no mark out of its place.
    vec2 r2 = normalize(uCamRight.xz);
    float fwq = fwidth(dot(vW.xz, vec2(-r2.y, r2.x))) * 1.2;   // from the unbroken coordinate: no hairline between cells
    float open = smoothstep(0.25, 0.5, sd) * (1.0 - inRiver);
    // Each layer is read only where it shows: near the shore neither, and at most zooms only one.
    float near = fade(0.2) * open;
#ifdef SEA_DEPTH
    near *= gWildCalm;
#endif
    if (near > 0.0) c = mix(c, uFoam, waveMarks(vW.xz - uTime * 0.07, r2, 0.55, 0.1, 0.0, 0.11, 0.08, 0.05, 26.0, 0.014, 1.5, 0.7, 0.45, 0.011, fwq) * 0.85 * near);
    // Seen from far off the small marks are too fine to draw, so longer, lazier swells take over.
    float far = (1.0 - fade(0.2)) * open;
#ifdef SEA_DEPTH
    far *= gWildCalm;
#endif
    if (far > 0.0) c = mix(c, uFoam, waveMarks(vW.xz - uTime * 0.155, r2, 1.9, 0.12, 31.0, 0.4, 0.4, 0.2, 5.5, 0.05, 0.9, 0.45, 0.34, max(0.03, 0.75 / PX), fwq) * 0.7 * far);
#ifdef SEA_DEPTH
    c = mix(c, uFoam, clamp(gWildFoam, 0.0, 1.0) * 0.9 * open);
#endif
    if (riv > 0.0) {
      // Flow marks: the same hand as the wave marks, laid along the current and drifting down it, each at
      // its own place on the water. Long and close in the channel; seen from far off, fewer and bolder.
      float fwf = fwidth(dot(vW.xz, vec2(-flow.y, flow.x))) * 1.2;
      float wet = smoothstep(0.12, 0.3, sd) * riv;
      float fm = waveMarks(vW.xz - flow * uTime * 0.22, flow, 0.42, 0.09, 53.0, 0.12, 0.12, 0.06, 14.0, 0.012, 1.1, 0.8, 0.4, 0.011, fwf) * fade(0.2)
               + waveMarks(vW.xz - flow * uTime * 0.3, flow, 1.1, 0.14, 71.0, 0.32, 0.3, 0.14, 4.0, 0.03, 0.8, 0.5, 0.45, max(0.026, 0.8 / PX), fwf) * (1.0 - fade(0.2));
      c = mix(c, uFoam, clamp(fm, 0.0, 1.0) * 0.8 * wet);
      // and the water catches the light down the middle of the channel
      c = mix(c, uShallow, smoothstep(0.35, 0.75, sd) * inRiver * 0.16 * (0.6 + 0.4 * n2(vW.xz * 0.9 - flow * uTime * 0.1)));
    }
    float rw = max(0.024, 0.9 / PX);     // the foam line never thins below a pixel
    float ring1 = band(sd - 0.1 - 0.035 * sin(uTime * 1.1), rw);
    float ring2 = band(sd - 0.34 - 0.06 * sin(uTime * 1.1 + 1.4), 0.014) * step(0.42, n2(vW.xz * 2.5 + uTime * 0.2)) * fade(0.12) * (1.0 - inRiver);
    c = mix(c, uFoam, clamp(ring1 * 0.95 + ring2 * 0.7, 0.0, 1.0));
#ifdef SEA_DEPTH
    // (Home 14) The storm's white water and the pencil along its crests; the sea lifted by a swell is still the sea.
    c = mix(c, uFoam, gStormFoam * 0.97);
    c = mix(c, uInk, gStormInk * uPencil);
    if (uSeasonOn > 0.5) c = seasonWater(c, sd, riv, pat == 11 && vW.y - gStormLifted > uSeaY + 0.05, pen);
#else
    // Seasons: winter's grey sea, ice, rain rings.
    if (uSeasonOn > 0.5) c = seasonWater(c, sd, riv, pat == 11 && vW.y > uSeaY + 0.05, pen);
#endif
    // Things standing in the water (a dock, a hull) darken it a little where they meet it.
    c *= mix(vec3(1.0), vec3(0.8, 0.84, 0.93), grounding(n) * uGround * smoothstep(0.15, 0.4, sd));
    col = c;
  } else {
    col = shade(base, s);

    if (pat == 1) {
      if (top) {
        // ── grass: ticks, the odd tuft and flower, soft uneven tone. Terrain passes "distance from sand"
        //    in edge (0 sand to 1 grass; anything else leaves it at EDGE_FAR), so beaches get a drawn border.
        float sandy = 0.0;
        if (vEdge < 1.5) {
          float e = vEdge + (n2(vW.xz * 1.9) - 0.5) * 0.55 + (n2(vW.xz * 6.3) - 0.5) * 0.14;
          float fw = max(fwidth(e), 1e-4);
          sandy = 1.0 - smoothstep(0.5 - fw, 0.5 + fw, e);
          pen += (1.0 - smoothstep(0.7, 1.6, abs(e - 0.5) / fw)) * 0.32;
        }
        vec3 grass = col * (0.965 + 0.07 * n2(vW.xz * 0.45 + 3.0));
        // Meadow: wide patches of longer, deeper grass with a wandering edge, so open ground is not one flat green.
        float meadow = n2(vW.xz * 0.21 + 13.0) + (n2(vW.xz * 1.7 + 5.0) - 0.5) * 0.16;
        float mfw = max(fwidth(meadow), 1e-4);
        float deep = smoothstep(0.56 - mfw, 0.56 + mfw, meadow);
        grass *= mix(vec3(1.0), vec3(0.93, 0.965, 0.9), deep);
        grass = mix(grass, grass * vec3(0.78, 0.88, 0.74), (1.0 - smoothstep(0.6, 1.6, abs(meadow - 0.56) / mfw)) * 0.5);
        vec2 p = vW.xz * 3.6; vec2 c = floor(p); vec2 f = fract(p) - 0.5;
        float r = h1(c);
        f -= (vec2(h1(c + 3.1), h1(c + 7.7)) - 0.5) * 0.5;
        vec2 dir = normalize(vec2(1.0, -1.0) + (r - 0.5) * 1.1);
        float t = clamp(dot(f, dir), -0.15, 0.15);
        float m = lineAA(length(f - dir * t), 0.042) * step(0.34, r);
        // a second, sparser layer: two-stroke tufts
        vec2 p2 = vW.xz * 1.7 + 5.3; vec2 c2 = floor(p2); vec2 f2 = fract(p2) - 0.5;
        float r2 = h1(c2 + 11.0);
        f2 -= (vec2(h1(c2 + 2.3), h1(c2 + 8.9)) - 0.5) * 0.6;
        vec2 d1 = normalize(vec2(0.55, -1.0)), d2 = normalize(vec2(1.0, -0.4));
        float tuft = max(lineAA(length(f2 - d1 * clamp(dot(f2, d1), 0.0, 0.1)), 0.016), lineAA(length(f2 - d2 * clamp(dot(f2, d2), 0.0, 0.085)), 0.016)) * step(0.5, r2);
        grass = mix(grass, grass * vec3(0.54, 0.73, 0.5), max(m * fade(0.28), tuft * fade(0.5)));
        if (uSeasonOn > 0.5) grass = seasonGrass(grass);   // Seasons
        // flowers: rare specks of palette colour
        vec2 p3 = vW.xz * 2.3 + 1.7; vec2 c3 = floor(p3); vec2 f3 = fract(p3) - 0.5;
        float r3 = h1(c3 + 4.0);
        f3 -= (vec2(h1(c3 + 6.1), h1(c3 + 9.7)) - 0.5) * 0.7;
        float dotm = lineAA(length(f3), 0.085) * step(0.93, r3) * fade(0.2);
        vec3 fl = r3 > 0.977 ? uFlowerA : (r3 > 0.953 ? uFlowerB : uFlowerC);
        grass = mix(grass, fl, dotm);
        // From far off single flowers vanish, so they gather into drifts: looser, bigger specks where a slow noise says so.
        float drift = smoothstep(0.55, 0.75, n2(vW.xz * 0.33 + 41.0));
        vec2 p4 = vW.xz * 1.15 + 7.3; vec2 c4 = floor(p4); vec2 f4 = fract(p4) - 0.5;
        float r4 = h1(c4 + 17.0);
        f4 -= (vec2(h1(c4 + 3.3), h1(c4 + 8.1)) - 0.5) * 0.7;
        float speck = lineAA(length(f4), max(0.07, 1.25 / PX)) * step(1.0 - 0.55 * drift, r4) * (1.0 - fade(0.2)) * (1.0 - sandy);
        grass = mix(grass, r4 > 0.85 ? uFlowerA : (r4 > 0.7 ? uFlowerB : uFlowerC), speck * 0.8);
        // ... and the deeper meadow carries a few darker tussocks.
        vec2 p5 = vW.xz * 0.9 + 3.1; vec2 c5 = floor(p5); vec2 f5 = fract(p5) - 0.5;
        f5 -= (vec2(h1(c5 + 5.3), h1(c5 + 1.1)) - 0.5) * 0.7;
        float tussock = lineAA(length(f5 * vec2(1.0, 1.7)), max(0.09, 1.4 / PX)) * step(0.62, h1(c5 + 23.0)) * deep * (1.0 - fade(0.3));
        grass = mix(grass, grass * vec3(0.8, 0.9, 0.76), tussock * 0.8);
        // sand: stipple
        vec3 sand = shade(uSand, s) * (0.975 + 0.05 * n2(vW.xz * 0.7));
        vec2 ps = vW.xz * 9.0; vec2 cs = floor(ps); vec2 fs = fract(ps) - 0.5;
        float rs = h1(cs);
        float st = lineAA(length(fs - (vec2(h1(cs + 2.0), h1(cs + 9.0)) - 0.5) * 0.6), 0.09) * step(0.74, rs);
        pen += st * 0.3 * fade(0.11) * sandy;
        col = mix(grass, sand, sandy);
      } else {
        col *= 0.97 + 0.05 * n2(wall * 3.0);
      }
    } else if (pat == 2) {
      // ── shingles: rows down the slope, short joints, each shingle a hair different
      if (n.y > 0.15 && n.y < 0.985) {
        float y = vW.y * 11.0;
        float row = floor(y);
        float x = dot(vW.xz, tang) * 6.0 + row * 0.5 + h1(vec2(row, 1.0)) * 0.3;
        col *= 0.955 + 0.09 * h1(vec2(floor(x), row));
        pen = lineAA(abs(fract(y) - 0.5), 0.05) * 0.22;
        pen += lineAA(abs(fract(x) - 0.5), 0.03) * (1.0 - step(0.35, fract(y + 0.5))) * 0.14;
        pen *= fade(0.09);
      }
    } else if (pat == 3) {
      // ── earth: speckles and strata on slab and bank sides
      if (side) col = earthLook(col, pen);
    } else if (pat == 4) {
      // ── stone courses
      float y = vW.y * 6.0; float row = floor(y);
      float a = side ? along : vW.x + vW.z;
      float x = a * 3.2 + row * 0.5;
      float m = lineAA(abs(fract(y) - 0.5), 0.04);
      if (side) {
        m = max(m, lineAA(abs(fract(x) - 0.5), 0.025));
        col *= 0.965 + 0.07 * h1(vec2(floor(x + 0.5), row));
      }
      pen = m * 0.22 * fade(0.16);
    } else if (pat == 5) {
      // ── paving: one tile per grid cell (it shows the build grid), quartered faintly
      if (top) {
        vec2 f = abs(fract(vW.xz) - 0.5);
        pen = lineAA(0.5 - max(f.x, f.y), 0.012) * 0.28 * fade(1.0);
        vec2 g = abs(fract(vW.xz * 2.0) - 0.5);
        pen += lineAA(0.5 - max(g.x, g.y), 0.008) * 0.08 * fade(0.5);
        col *= 0.975 + 0.05 * h1(floor(vW.xz * 2.0));
      }
    } else if (pat == 6 || pat == 26) {
      // ── planks: boards along x (6) or along z (26) on tops, level boards on sides
      float across = top ? (pat == 6 ? vW.z : vW.x) : vW.y;
      float run = top ? (pat == 6 ? vW.x : vW.z) : along;
      float b = across * 9.0;
      float board = floor(b + 0.5);
      col *= 0.955 + 0.09 * h1(vec2(board, 7.0));
      pen = lineAA(abs(fract(b) - 0.5), 0.05) * 0.25;
      float jr = run * 1.6 + h1(vec2(board, 2.0)) * 5.0;
      pen += lineAA(abs(fract(jr) - 0.5), 0.012) * 0.2 * step(abs(fract(b + 0.5) - 0.5), 0.42);
      pen *= fade(0.11);
    } else if (pat == 7) {
      // ── glass: a diagonal glint by day; at dusk the windows come on one by one
      hatchable = 0.0;
      float g = fract((vW.x - vW.z) * 2.2 + vW.y * 2.6);
      float glint = smoothstep(0.02, 0.0, abs(g - 0.35) - 0.06) * 0.45;
      col = mix(col, vec3(1.0), glint);
      float hsh = h1(vId * 255.0 + 0.37);
      // Param c of the slot brings the panes forward (a shop lights before the street: L07).
      float at = hsh * 0.75 - vParams.z;
      // Param d of the slot: panes below this height are dark (downstairs has gone to bed: L07). Every
      // pane of a lit house lights in the end (a silhouette in a window must be in a lit one).
      float upstairs = vParams.w > 0.0 ? step(vParams.w, vW.y) : 1.0;
      float on = smoothstep(at, at + 0.12, uGlow) * upstairs * vParams.x * step(0.001, uGlow);
      vec3 lit = mix(uLamp, uWhite, glint * 0.5) * (0.9 + 0.1 * h1(vId * 91.0));
      col = mix(col, lit, on);
      glow = on;
    } else if (pat == 8) {
      // ── marble: soft tone drift, faint veins, and a bevel under marked top edges
      vec2 p = abs(n.y) > 0.5 ? vW.xz : (abs(n.x) > abs(n.z) ? vec2(vW.z, vW.y) : vec2(vW.x, vW.y));
      col *= 0.955 + 0.08 * n2(p * 0.8 + 7.0);
      float warp = n2(p * 1.3) * 1.8 + n2(p * 3.1) * 0.6;
      float v = abs(fract((p.x * 0.6 + p.y * 0.4) + warp) - 0.5);
      float fd = smoothstep(0.25, 0.7, n2(p * 0.6 + 3.0));
      col = mix(col, col * vec3(0.9, 0.9, 0.96), lineAA(v, 0.05) * fd * 0.5);
      col = mix(col, col * vec3(0.7, 0.72, 0.84), lineAA(v, 0.007) * fd * 0.8);
      if (abs(n.y) < 0.5) {
        col = mix(col, base * 1.02, lineAA(abs(vEdge - 0.032), 0.032));
        pen = lineAA(abs(vEdge - 0.07), 0.006) * 0.5;
      }
    } else if (pat == 9) {
      // ── sand: stipple
      vec2 p = (top ? vW.xz : wall) * 9.0; vec2 c = floor(p); vec2 f = fract(p) - 0.5;
      float r = h1(c);
      pen = lineAA(length(f - (vec2(h1(c + 2.0), h1(c + 9.0)) - 0.5) * 0.6), 0.09) * step(0.74, r) * 0.3 * fade(0.11);
      col *= 0.975 + 0.05 * n2(p * 0.08);
      if (!top) {
        // Wet sand: a darker band where the beach slopes into the water, with an uneven upper edge.
        float wet = 1.0 - smoothstep(0.03, 0.06, vW.y - uSeaY - 0.07 - 0.05 * n2(vW.xz * 2.1));
        col *= mix(vec3(1.0), vec3(0.84, 0.86, 0.9), wet);
      }
    } else if (pat == 10) {
      // ── rock: beds of stone lying a few degrees off level, a few long cracks. The terrain passes
      //    "how rocky" in edge (0 earth to 1 rock; anything else leaves it at EDGE_FAR and gets plain
      //    rock), so earth banks and cliffs interleave along a drawn, wandering border.
      float penR;
      vec3 rc = rockLook(col, top, penR);
      col = rc;
      pen = penR;
      if (side && vEdge < 1.5) {
        float e = vEdge + (n2(vec2(vW.x * 0.9 + vW.z * 0.6, vW.y * 1.5 + vW.z * 0.5 - vW.x * 0.3) * 1.15 + 2.0) - 0.5) * 0.78
                        + (n2(vec2(vW.x * 0.7 - vW.z, vW.y * 1.2) * 4.3) - 0.5) * 0.14;
        float fw = max(fwidth(e), 1e-4);
        float rk = smoothstep(0.5 - fw, 0.5 + fw, e);
        float penE;
        vec3 ec = earthLook(shade(uDirt, s), penE);
        col = mix(ec, rc, rk);
        pen = mix(penE, penR, rk) + (1.0 - smoothstep(0.7, 1.7, abs(e - 0.5) / fw)) * 0.42;
      }
    } else if (pat == 12) {
      // ── plaster: almost flat, a few flecks
      vec2 p = wall * vec2(4.0, 7.0); vec2 c = floor(p); vec2 f = fract(p) - 0.5;
      float r = h1(c);
      f -= (vec2(h1(c + 2.0), h1(c + 9.0)) - 0.5) * 0.6;
      pen = lineAA(abs(f.y), 0.035) * step(abs(f.x), 0.16) * step(0.84, r) * 0.2 * fade(0.14);
      col *= 0.98 + 0.04 * n2(wall * 1.3);
    } else if (pat == 13) {
      // ── brick: running bond
      float y = (top ? vW.z : vW.y) * 10.0; float row = floor(y);
      float x = (top ? vW.x : along) * 4.0 + mod(row, 2.0) * 0.5;
      col *= 0.94 + 0.12 * h1(vec2(floor(x), row));
      pen = max(lineAA(abs(fract(y) - 0.5), 0.05), lineAA(abs(fract(x) - 0.5), 0.02) * step(abs(fract(y + 0.5) - 0.5), 0.4)) * 0.2 * fade(0.1);
    } else if (pat == 14) {
      // ── cobbles: rounded stones
      vec2 p = (top ? vW.xz : wall) * 5.0; vec2 c = floor(p); vec2 f = fract(p);
      float f1 = 9.0, f2 = 9.0; vec2 who = vec2(0.0);
      for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
        vec2 o = vec2(float(i), float(j));
        vec2 pt = o + 0.5 + (vec2(h1(c + o + 1.3), h1(c + o + 7.1)) - 0.5) * 0.7;
        float d = length(pt - f);
        if (d < f1) { f2 = f1; f1 = d; who = c + o; } else if (d < f2) { f2 = d; }
      }
      col *= 0.94 + 0.12 * h1(who + 3.0);
      pen = (1.0 - smoothstep(0.05, 0.13, f2 - f1)) * 0.26 * fade(0.2);
    } else if (pat == 15) {
      // ── thatch: layers of straw strokes with a ragged lower edge
      float u = dot(vW.xz, tang) * 20.0;
      float v = vW.y * 3.4 + 0.22 * n2(vec2(u * 0.35, 0.0));
      float row = floor(v);
      col *= 0.9 + 0.12 * fract(v);
      float stroke = lineAA(abs(fract(u + h1(vec2(row, 2.0)) * 0.7) - 0.5), 0.1) * step(0.4, h1(vec2(floor(u), row)));
      pen = stroke * 0.14 * fade(0.05) + lineAA(abs(fract(v) - 0.5) - 0.48, 0.02) * 0.3 * fade(0.29);
    } else if (pat == 16) {
      // ── half-timber: posts at the cell lines and mid-cell, rails at each storey, a brace here and there
      if (side) {
        vec2 f = vec2(fract(along), fract(vW.y / 0.8));
        vec2 c = vec2(floor(along), floor(vW.y / 0.8));
        float post = max(lineAA(0.5 - abs(f.x - 0.5), 0.05), lineAA(abs(f.x - 0.5), 0.035));
        float rail = lineAA(0.5 - abs(f.y - 0.5), 0.07);
        float half_ = step(0.5, f.x);
        vec2 g = vec2(fract(f.x * 2.0), f.y);
        float lean = h1(c + half_ * 3.0 + 1.0) > 0.5 ? g.x : 1.0 - g.x;
        float brace = lineAA(abs(lean - g.y) * 0.7, 0.04) * step(0.55, h1(c + half_ * 7.0));
        float beam = max(max(post, rail), brace);
        float rim = max(max(lineAA(abs(0.5 - abs(f.x - 0.5) - 0.05), 0.008), lineAA(abs(abs(f.x - 0.5) - 0.035), 0.008)), lineAA(abs(0.5 - abs(f.y - 0.5) - 0.07), 0.01));
        col = mix(col, shade(uTimber, s), beam);
        pen = rim * 0.4 * fade(0.1);
      }
    } else if (pat == 17) {
      // ── leaves: scallops and blotches
      vec2 p = (abs(n.y) > 0.8 ? vW.xz : vec2(vW.x + vW.z * 0.6, vW.y * 1.15)) * 5.5;
      vec2 c = floor(p); vec2 f = fract(p) - 0.5;
      float r = h1(c);
      f -= (vec2(h1(c + 3.1), h1(c + 7.7)) - 0.5) * 0.45;
      float arc = lineAA(abs(length(f) - 0.2), 0.035) * step(f.y, 0.03) * step(0.5, r);
      col = shade(base, mix(s, 1.0, 0.3)) * (0.95 + 0.1 * n2(p * 0.33 + 2.0));
      col = mix(col, col * vec3(0.62, 0.78, 0.6), arc * fade(0.18));
    } else if (pat == 18) {
      // ── bark: broken upright strokes
      float x = along * 18.0 + sin(vW.y * 9.0) * 0.6;
      pen = lineAA(abs(fract(x) - 0.5), 0.12) * step(0.4, h1(vec2(floor(x), floor(vW.y * 3.0)))) * 0.24 * fade(0.055);
    } else if (pat == 19) {
      // ── stripes: awning bands of the surface colour and white
      float a = (top ? vW.x : dot(vW.xz, tang)) * 4.0;
      float bandm = smoothstep(0.5 - fwidth(a), 0.5 + fwidth(a), abs(fract(a) - 0.5) * 2.0);
      col = mix(col, shade(uWhite, s), bandm);
      pen = lineAA(abs(abs(fract(a) - 0.5) - 0.25), 0.012) * 0.22 * fade(0.125);
    } else if (pat == 20) {
      // ── crops: furrows with a row of plants in each
      if (top) {
        float z = vW.z * 5.0; float row = floor(z);
        col *= 0.95 + 0.05 * mod(row, 2.0);
        pen = lineAA(abs(fract(z) - 0.5) - 0.46, 0.03) * 0.22 * fade(0.2);
        vec2 p = vec2(vW.x * 7.0 + h1(vec2(row, 1.0)), z); vec2 f = fract(p) - 0.5;
        float r = h1(floor(p));
        float tick = lineAA(length(vec2(f.x, f.y * 0.55) - vec2(0.0, (r - 0.5) * 0.1)), 0.13) * step(0.25, r) * fade(0.14);
        col = mix(col, col * vec3(0.66, 0.82, 0.6), tick);
      }
    } else if (pat == 21) {
      // ── cloth: soft folds
      float a = top ? vW.x : dot(vW.xz, tang);
      col *= 0.96 + 0.05 * sin(a * 16.0 + vW.y * 3.0 + n2(wall * 2.0) * 3.0);
      pen = lineAA(abs(fract(a * 4.0 + 0.3 * sin(vW.y * 5.0)) - 0.5), 0.015) * step(0.6, h1(vec2(floor(a * 4.0), 1.0))) * 0.14 * fade(0.25);
    } else if (pat == 22) {
      // ── metal: one soft streak of light, no pencil
      hatchable = 0.3;
      float g = fract((vW.x - vW.z) * 1.3 + vW.y * 1.7);
      col = mix(col, col * 1.45 + 0.03, smoothstep(0.09, 0.0, abs(g - 0.3)) * 0.5);
    } else if (pat == 23) {
      // ── dirt: speckles and scuffs
      vec2 p = (top ? vW.xz : wall) * 6.0; vec2 c = floor(p); vec2 f = fract(p) - 0.5;
      float r = h1(c);
      f -= (vec2(h1(c + 2.0), h1(c + 9.0)) - 0.5) * 0.6;
      pen = lineAA(length(f), 0.08) * step(0.66, r) * 0.3 * fade(0.16);
      pen += lineAA(abs(f.y + f.x * 0.3), 0.03) * step(abs(f.x), 0.2) * step(r, 0.16) * 0.22 * fade(0.16);
      col *= 0.95 + 0.09 * n2(p * 0.12);
    } else if (pat == 24) {
      // ── foam: churned white water, little rings
      hatchable = 0.0;
      vec2 p = vW.xz * 7.0 + vec2(uTime * 0.15, uTime * 0.07); vec2 c = floor(p); vec2 f = fract(p) - 0.5;
      float r = h1(c);
      f -= (vec2(h1(c + 2.0), h1(c + 9.0)) - 0.5) * 0.4;
      float ring = lineAA(abs(length(f) - 0.2 - 0.06 * sin(uTime * 2.0 + r * 30.0)), 0.05) * step(0.45, r);
      col = mix(col, shade(uSea, s), ring * 0.55 * fade(0.14));
    } else if (pat == 25) {
      // ── glow: lamp glass, lanterns. Unshaded by day, radiant at night.
      hatchable = 0.0;
      col = shade(base, mix(s, 1.0, 0.7));
      float on = uGlow * vParams.x;
      col = mix(col, base * 1.04, on);
      glow = on;
    } else if (pat == 11) {
      // water on a side face (a fall, a basin wall): falling streaks
      hatchable = 0.0;
      float x = along * 9.0 + sin(vW.y * 6.0 - uTime * 3.0) * 0.25;
      col = mix(col, shade(uFoam, s), lineAA(abs(fract(x) - 0.5), 0.08) * step(0.5, h1(vec2(floor(x), 0.0))) * 0.5 * fade(0.11));
    }

#ifdef SEA_DEPTH
    // (World 10b) The Empire's highest ground wears snow all year: the ground's own tops and cliffs (grass, earth,
    // rock; never a piece) over a snow line that wanders about level 10.5 in the cold north and east and level 12 in
    // mild water; in the warm south none, its towers and hills green to their tops. The tops lie white under a soft
    // inked edge, as the season's snow does; the cliffs between are plastered pale in streaks, so a snowy range reads
    // from the helm, where mostly its faces are seen. (Worked out before any branch: a derivative is only sure in
    // uniform flow.)
    float snowWarm = uSeaDepth.y > 0.5 ? texture(tSeaDepth, vW.xz * uSeaDepth.x).g : 1.0;
    float hs = (vW.y - 7.8 - 3.6 * min(snowWarm, 0.5) - (n2(vW.xz * 0.045) - 0.5) * 1.9 - (n2(vW.xz * 0.19 + 5.0) - 0.5) * 0.55) / 0.7
             + (n2(vW.xz * 1.7) - 0.5) * 0.5 * step(0.6, n.y) - 6.0 * smoothstep(0.55, 0.7, snowWarm);
    float hfw = max(fwidth(hs), 1e-4);
    if ((pat == 1 || pat == 3 || pat == 10) && snowWarm < 0.7 && vW.y > 6.8) {
      float sc0 = smoothstep(0.0, 1.0, s);
      vec3 cool = uSnowShade / max(uSnowCol, vec3(1e-3));
      vec3 white = uSnowCol * mix(s, 1.0, 0.55) * mix(vec3(1.0), cool, clamp((1.0 - sc0) * 2.6, 0.0, 1.0));
      if (n.y > 0.6) {
        float cov = smoothstep(0.5 - hfw, 0.5 + hfw, hs);
        col = mix(col, white, cov);
        pen = pen * (1.0 - cov * 0.85) + (1.0 - smoothstep(0.7, 1.7, abs(hs - 0.5) / hfw)) * uSnowEdge;
        hatchable = mix(hatchable, hatchable * 0.7, cov);
      } else if (side) {
        // Streaks down the cliffs: snow caught on the ledges of the beds, thinning down the face.
        float streak = n2(vec2(along * 1.3, vW.y * 0.35)) * 0.7 + n2(vec2(along * 4.1, vW.y * 1.2)) * 0.3;
        float cov = smoothstep(0.25, 0.6, streak + hs * 0.25) * smoothstep(-0.5, 0.4, hs) * 0.95;
        col = mix(col, white, cov);
        pen *= 1.0 - cov * 0.6;
      }
    }
#endif
#ifdef SEA_DEPTH
    // (Home 14) The opening's white water running up the sand (./storm.ts).
    if (stormOn()) col = stormWash(col, n, pen);
#endif
    // Seasons: autumn leaves, wet ground, settled snow.
    float snowAmt = 0.0;
    if (uSeasonOn > 0.5) col = seasonSurface(col, n, s, pat, top, pen, hatchable, snowAmt);

    // ── pencil hatching in the shade, laid on the surface itself (see hatchLayer): it stays put when
    //    the view pans, orbits or zooms.
    bool flatish = abs(n.y) > 0.7;
    vec2 hp = flatish ? vW.xz : vec2(dot(vW.xz, tang), vW.y);
    float ang = (flatish ? 0.35 : 0.95) + (h1(vId * 91.7) - 0.5) * 0.4;
    vec2 hd = vec2(cos(ang), sin(ang));
    float depth = s > 0.95 ? 0.22 : (s > 0.85 ? 0.5 : (s > 0.75 ? 0.8 : 1.0));
    // Grounding: a cooler, darker tone, and the pencil pressed harder there.
    float gnd = hatchable > 0.5 ? grounding(n) * uGround : 0.0;
    col *= mix(vec3(1.0), vec3(0.76, 0.77, 0.9), gnd);
    depth = max(depth, gnd * 1.15);
    float amount = hatchLayer(hp, hd, 0.0) * depth;
    if (s < 0.75) {
      // the darkest faces get a second, crossing layer
      amount = max(amount, hatchLayer(hp / 1.3, vec2(-hd.y, hd.x), 9.0) * 0.6);
    }
    col *= 1.0 - uHatch * hatchable * amount * 0.17;
    col = mix(col, uInk, clamp(pen * uPencil, 0.0, 1.0));
  }

#ifdef SEA
  // A region the opening sea has just reached inks itself in: pencil first, then its colours.
  if (uOffset.w >= 0.0 && uReveal.y < 1e5 && !seaWet) {
    float k = clamp((uReveal.y - uOffset.w) / 34.0, 0.0, 1.0);
    vec3 pencil = mix(uMist, vec3(dot(col, vec3(0.3, 0.59, 0.11))) * 0.92, 0.22);
    col = mix(pencil, col, smoothstep(0.3, 1.0, k));
  }
#endif
  // Lights (art-1 fix 3): a token flying to the interface (its instance's params.w = 2: a coin, a card, a
  // star) is self-lit, full: it keeps its own colours by night, and the mist never covers it (composite).
  if (vParams.w > 1.5) glow = 1.0;
  oColor = vec4(toSrgb(col), glow);
  oId = vec4(normalize(vVN).xy * 0.5 + 0.5, vId);
#ifdef SEA
  if (seaPaper) oId = vec4(0.5, 0.5, 0.0, 0.0);
  else if (!seaWet) oId.w = fract(oId.w + uIdSalt);
#endif
#endif
}
`,Ts=`
precision highp float;
in vec3 position;
out vec2 vUv;
void main(){
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Es=`
precision highp float;
in vec2 vUv;
uniform vec3 uPaper;        // sRGB
uniform vec3 uInk;          // sRGB
uniform vec3 uEye;          // centre of the camera plane
uniform vec3 uRight;        // camera right * half width
uniform vec3 uUp;           // camera up * half height
uniform vec3 uForward;
uniform vec4 uSlab;         // centre x, centre z, half size x, half size z
uniform float uShadowY;
uniform float uShadow;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oId;
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 p = uEye + uRight * ndc.x + uUp * ndc.y;
  // Where this pixel's ray meets the sheet of paper the island floats above.
  float t = (uShadowY - p.y) / min(uForward.y, -0.01);
  vec3 hit = p + uForward * t;
  float d = sdRound(hit.xz - uSlab.xy - vec2(-0.5, -0.9), uSlab.zw, 3.4);
  float sh = uShadow * (1.0 - smoothstep(-1.4, 2.6, d));
  oColor = vec4(mix(uPaper, uInk, sh), 0.0);
  oId = vec4(0.5, 0.5, 0.0, 0.0);
}
`,Ds=`
precision highp float;
in vec2 vUv;
uniform vec3 uPaper;        // sRGB
uniform vec3 uInk;          // sRGB
uniform vec3 uSeaWash;      // sRGB
uniform vec3 uEye;
uniform vec3 uRight;        // right * tan(half fov across)
uniform vec3 uUp;           // up * tan(half fov up)
uniform vec3 uForward;
uniform vec4 uSlab;         // centre x, centre z, half size x, half size z
uniform float uSeaY;
uniform float uPxAngle;     // the height of a CSS pixel, as a tangent, at the screen's centre
uniform float uFlat;        // 0 the sky, to 1 the builder's paper (a narrow field of view: eyecam.ts)
uniform float uShadowY;     // the builder's paper: the sheet under the slab, and its shadow's strength
uniform float uShadow;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oId;
${xs}
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 dir = normalize(uForward + uRight * ndc.x + uUp * ndc.y);
  float az = atan(dir.x, dir.z);
  vec3 col = uPaper;
  // A wash low in the sky, its upper edge wandering as a brush's does.
  float reach = 0.16 + 0.05 * (n2(vec2(az * 3.0, 1.0)) - 0.5) + 0.03 * (n2(vec2(az * 11.0, 4.0)) - 0.5);
  float sky = 1.0 - smoothstep(0.0, reach, max(dir.y, 0.0));
  col = mix(col, uSeaWash, sky * 0.32 * step(0.0, dir.y));
  if (dir.y < 0.0) {
    // The far sea: where this ray meets the water's level, outside the slab.
    float t = (uSeaY - uEye.y) / dir.y;
    vec2 hit = uEye.xz + dir.xz * max(t, 0.0);
    vec2 q = abs(hit - uSlab.xy) - uSlab.zw;
    float out_ = length(max(q, 0.0));
    float fadeAway = 1.0 - smoothstep(4.0, 70.0 + 30.0 * n2(vec2(az * 2.0, 7.0)), out_);
    float wash = (0.55 + 0.45 * fadeAway) * fadeAway * smoothstep(0.0, 0.004, -dir.y);
    wash *= 0.92 + 0.16 * n2(hit * 0.05);
    col = mix(col, uSeaWash, clamp(wash, 0.0, 1.0) * 0.9);
    // A few long swells in pencil, lying on the water, thinning out with the wash.
    float w = hit.y * 0.35 + 0.6 * n2(hit * 0.04);
    float fw = max(fwidth(w), 1e-4);
    float line = 1.0 - smoothstep(0.0, fw * 1.4, abs(fract(w) - 0.5) - 0.0);
    float broken = smoothstep(0.55, 0.7, n2(vec2(hit.x * 0.08, floor(w) * 3.1)));
    col = mix(col, mix(uSeaWash, uInk, 0.35), line * broken * fadeAway * 0.5 * step(fw, 0.4));
  }
  // The horizon, pencilled lightly where the sea wash has thinned away.
  float hz = abs(dir.y) / max(uPxAngle, 1e-5);
  col = mix(col, uInk, (1.0 - smoothstep(0.3, 1.1, hz)) * 0.18 * (0.6 + 0.4 * n2(vec2(az * 40.0, 2.0))));
  if (uFlat > 0.0) {
    // Seen down a narrow field of view from far off, the picture is the orbit camera's, and so is the
    // page behind it: paper, with the slab's shadow where this ray meets the sheet under it (paperFragment).
    float sh = 0.0;
    if (dir.y < -1e-4) {
      vec3 hit = uEye + dir * ((uShadowY - uEye.y) / dir.y);
      sh = uShadow * (1.0 - smoothstep(-1.4, 2.6, sdRound(hit.xz - uSlab.xy - vec2(-0.5, -0.9), uSlab.zw, 3.4)));
    }
    col = mix(col, mix(uPaper, uInk, sh), uFlat);
  }
  oColor = vec4(col, 0.0);
  oId = vec4(0.5, 0.5, 0.0, 0.0);
}
`,Os=`
precision highp float;
precision highp sampler2D;
precision highp sampler3D;
in vec2 vUv;
out vec4 oColor;

uniform sampler2D tColor;
uniform sampler2D tId;
uniform sampler2D tDepth;
uniform sampler3D tNoise;
#ifdef INK_TEX
uniform sampler2D tInk;
#endif
uniform vec2 uOut;         // this pass's target size, device pixels
uniform float uPR;         // device pixels per CSS pixel in this target
uniform vec2 uOrigin;      // the world origin on screen, CSS pixels from the bottom left
uniform float uTime;
uniform vec3 uEye;         // the camera: centre of its plane, right and up times the half size,
uniform vec3 uRight;       // the way it looks, and the near plane's distance (world units)
uniform vec3 uUp;
uniform vec3 uForward;
uniform float uNear;
uniform float uCss;        // CSS pixels per world unit
uniform float uThick;      // line width of a silhouette, CSS pixels
uniform float uInner;      // width of seams and creases, as a share of it
uniform float uDepthRange; // far - near, world units
uniform float uDepthT;     // depth jump threshold, world units
uniform vec3 uWeights;     // ink strength of a silhouette, a seam, a crease
uniform float uWobble;
uniform float uBoil;
uniform float uPaperAmt;
uniform vec3 uInk;
uniform vec3 uTint;
uniform vec3 uLift;
uniform float uSat;
uniform vec3 uShadeTint;   // the tint of faces turned away from the light
uniform vec3 uLightView;   // the light's direction in view space
uniform float uChroma;
uniform float uContrast;
uniform vec3 uLampWarm;
uniform vec3 uStar;
uniform float uGlow;
uniform float uStars;
uniform float uHalo;
uniform float uFestive;
uniform float uFog;        // Seasons: mist, 0 to 1 (lying low, by the water)
uniform vec3 uFogCol;      // its colour, graded (the paper's)
uniform float uFogY;       // the waterline
#ifdef LIGHT_MIST
// The Lights (one world): the mist over what no light reaches (render/mist.ts): r clear, g seen, soft.
${Cn}
uniform vec3 uMistCol;     // the mist's grey (sRGB, before the grade)
uniform vec3 uLampCol;     // the lamplight at the edge of the light (sRGB)
uniform float uMistSnow;   // settled snow, 0 to 1: the mist a step cooler and darker, so white land stands off it
uniform vec4 uWarmAt[2];   // Home 05b, a flame's light (warmlight.ts): where it burns (world) and its reach, columns
uniform vec4 uWarmCol[2];  // ... its colour by the flame, and its strength (0: none)
uniform vec3 uLeaf;        // Home 05d, the Empire's dusk and dawn: green things' own share of the light (1: none)
uniform vec3 uStormSea;    // Home 14, the opening's storm (sea-storm.ts): the sea's ink id as the id buffer holds it, and 1 while the storm lifts the sea
#endif    // Seasons: festival lights up; halos take each light's own colour
float gInkAway = 0.0;      // (Empire, seen from an eye) how far toward the paper distance lightens the ink
#ifdef PERSP
// Fly mode. uEye is the eye, uRight and uUp are the screen's right and up times the tangent of the
// half field of view, so a pixel's ray is uForward + uRight * ndc.x + uUp * ndc.y. linZ() turns a
// depth sample into the distance along the view: from a reversed floating-point buffer (REVZ, 1 at
// the near plane, 0 at the far one) or from the straight distance the surface wrote itself.
uniform float uFocal;      // CSS pixels per world unit at a distance of one
uniform vec4 uInkW;        // line widths: far, near outline, inner; and the far detail share
uniform vec2 uInkPx;       // the zooms (CSS pixels per unit) called far and near
uniform float uFlat;       // 0 stars on the sky, to 1 stars on the page (a narrow field of view: eyecam.ts)
uniform vec3 uMoon;        // the moon's direction
uniform vec4 uHaze;        // Empire's open sea: the haze at the horizon (rgb, as the sky's colour) and how much (0 or 1)
uniform vec2 uHazeAt;      // ... from this distance along the ray to this one, everything is gone into it
float gInner = 1.0;
vec3 gWeights = vec3(1.0);
#define INNER gInner
#define WEIGHTS gWeights
float linZ(float d){
#ifdef REVZ
  return uNear * (uNear + uDepthRange) / (d * uDepthRange + uNear);
#else
  return uNear + d * uDepthRange;
#endif
}
#else
#define INNER uInner
#define WEIGHTS uWeights
#endif
// Of two depth samples, the nearer.
#if defined(PERSP) && defined(REVZ)
#define NEARER max
#else
#define NEARER min
#endif

${xs}
${Ss}

// Value noise in 3D, four channels at once: a 32-cube of random values (index.ts) read with the
// hardware's filtering at smoothed coordinates, so it is as smooth as computed value noise for one
// texture read instead of eight hashes.
vec4 n3(vec3 p){
  vec3 i = floor(p), f = p - i;
  return texture(tNoise, (i + f * f * (3.0 - 2.0 * f) + 0.5) / 32.0);
}

// The pen at this pixel: x, y the line's wobble (-0.5 to 0.5, CSS pixels), z its weight and w its
// ink density (0 to 1, slow). The noise is read at the world point under the pixel, so it travels
// with the drawing. Across an outline the two sides lie far apart, so it is read at the nearest
// surface within two pixels: both sides of a line, and the line itself, share one point. Its scale
// follows the zoom in powers of two, blended (as the hatching's spacing is), so the wobble stays
// about five pixels long at every zoom and nothing jumps while zooming.
vec4 penAt(vec2 uv, float t){
  vec2 r = 2.0 * uPR / uOut;
  float d = texture(tDepth, uv).x;
#ifndef INK_TEX
  // (Where the lines came from the half-resolution ink pass only the density is read here, and a
  // density that differs either side of an outline does not show.)
  d = NEARER(d, NEARER(texture(tDepth, uv + vec2(r.x, 0.0)).x, texture(tDepth, uv - vec2(r.x, 0.0)).x));
  d = NEARER(d, NEARER(texture(tDepth, uv + vec2(0.0, r.y)).x, texture(tDepth, uv - vec2(0.0, r.y)).x));
#endif
  vec2 ndc = uv * 2.0 - 1.0;
#ifdef PERSP
  float z = linZ(d);
  vec3 p = uEye + (uForward + uRight * ndc.x + uUp * ndc.y) * z + t;
  float lod = log2(max(uFocal / z, 1e-3));
#else
  vec3 p = uEye + uRight * ndc.x + uUp * ndc.y + uForward * (uNear + d * uDepthRange) + t;
  float lod = log2(max(uCss, 1e-3));
#endif
  float o = floor(lod), fr = lod - o, s = exp2(o);
  // Each pair of octaves spans a factor of two on the page around the pen's own scale: about five
  // pixels for the wobble (0.21 a pixel) and a few dozen for weight and density (0.04).
  // The finer octave of one zoom is the coarser of the next, offset and all, so there is no seam.
  vec2 slow = mix(n3(p * s * 0.04 + 41.0).zw, n3(p * s * 0.08 + 41.0).zw, fr);
#ifdef INK_TEX
  return vec4(0.0, 0.0, slow);          // the lines were found in the ink pass; only the density is left
#else
  vec2 wob = mix(n3(p * s * 0.21).xy, n3(p * s * 0.42).xy, fr);
  return vec4(wob - 0.5, slow);
#endif
}

vec3 decN(vec4 s){ vec2 xy = s.xy * 2.0 - 1.0; return vec3(xy, sqrt(max(0.0, 1.0 - dot(xy, xy)))); }

// px is the pen's half-width for silhouettes; seams and creases, the lines inside a shape, are
// drawn with a finer one (uInner of it), so a close-up keeps a delicate interior and a firm outline.
// Seams and creases: the ink id changes or the normal turns between a point and its four neighbours.
float surfaceEdgeAt(vec2 uv, vec2 px){
  vec4 s0 = texture(tId, uv);
  vec3 n0 = decN(s0);
  vec2 ox = vec2(px.x * INNER, 0.0), oy = vec2(0.0, px.y * INNER);
  vec4 sa = texture(tId, uv + ox), sb = texture(tId, uv - ox), sc = texture(tId, uv + oy), sd = texture(tId, uv - oy);
  float eId = step(0.5 / 255.0, abs(sa.z - s0.z) + abs(sa.w - s0.w));
  eId = max(eId, step(0.5 / 255.0, abs(sb.z - s0.z) + abs(sb.w - s0.w)));
  eId = max(eId, step(0.5 / 255.0, abs(sc.z - s0.z) + abs(sc.w - s0.w)));
  eId = max(eId, step(0.5 / 255.0, abs(sd.z - s0.z) + abs(sd.w - s0.w)));
  float turn = min(min(dot(n0, decN(sa)), dot(n0, decN(sb))), min(dot(n0, decN(sc)), dot(n0, decN(sd))));
  float eN = 1.0 - smoothstep(0.8, 0.9, turn);
  return max(eId * WEIGHTS.y, eN * WEIGHTS.z);
}

// Silhouettes: the depth jumps. Depth is read at whole texels, the same distance either side of the
// centre, so that the second difference is exactly zero across a flat surface at any slant and any
// zoom, and large across a jump. At the frame's edge the centre is pulled in until both sides exist: a
// missing side would read as a jump on any sloping surface (the sea running off the top of the
// picture) and draw a row of scribble.
float depthEdgeAt(vec2 uv, vec2 px){
  ivec2 size = textureSize(tDepth, 0);
  ivec2 o = min(max(ivec2(1), ivec2(px * vec2(size) + 0.5)), (size - 1) / 2);
  ivec2 c = clamp(ivec2(floor(uv * vec2(size))), o, size - 1 - o);
  float dm = texelFetch(tDepth, c, 0).x;
  float da = texelFetch(tDepth, c + ivec2(o.x, 0), 0).x, db = texelFetch(tDepth, c - ivec2(o.x, 0), 0).x;
  float dc = texelFetch(tDepth, c + ivec2(0, o.y), 0).x, dd = texelFetch(tDepth, c - ivec2(0, o.y), 0).x;
#ifdef PERSP
  // In perspective a flat surface's depth is not linear across the screen, its reciprocal is: the
  // second difference of 1 / depth is zero on any flat face, and times depth squared it is the jump
  // in world units again, so the threshold means what it means to the orbit camera.
  float zm = linZ(dm);
  float im = 1.0 / zm;
  float ia = 1.0 / linZ(da), ib = 1.0 / linZ(db);
  float ic = 1.0 / linZ(dc), id = 1.0 / linZ(dd);
  float jump = max(abs(ia + ib - 2.0 * im), abs(ic + id - 2.0 * im)) * zm * zm;
#else
  float jump = max(abs(da + db - 2.0 * dm), abs(dc + dd - 2.0 * dm)) * uDepthRange;
#endif
  vec4 s0 = texture(tId, uv);
  float drawn = step(0.5 / 255.0, s0.z + s0.w);   // bare paper has ink id 0 and no depth of its own
  return smoothstep(uDepthT, uDepthT * 2.0, jump) * drawn * WEIGHTS.x;
}

// Four rotated sub-samples, a pixel's width apart: cheap anti-aliasing for the ink. With fewer (there
// used to be two where the picture is not super-sampled: phones, and screens of 1.5x and up) a seam or
// crease a pixel or less wide popped on and off as it crossed pixel centres while the camera moved.
// Where the picture is not super-sampled, silhouettes (the wider outline) keep two: the other two
// would read the same depth texels. Where it is (FINE_DEPTH), each tap has depth texels of its own.
float edge(vec2 uv, float thick){
  vec2 px = thick * uPR * 0.5 / uOut;
  vec2 q = 0.5 / uOut;
  vec2 t1 = vec2(q.x, 0.5 * q.y), t2 = vec2(-0.5 * q.x, q.y), t3 = vec2(-q.x, -0.5 * q.y), t4 = vec2(0.5 * q.x, -q.y);
#ifdef FINE_DEPTH
  return 0.25 * (max(surfaceEdgeAt(uv + t1, px), depthEdgeAt(uv + t1, px)) + max(surfaceEdgeAt(uv + t2, px), depthEdgeAt(uv + t2, px))
               + max(surfaceEdgeAt(uv + t3, px), depthEdgeAt(uv + t3, px)) + max(surfaceEdgeAt(uv + t4, px), depthEdgeAt(uv + t4, px)));
#else
  float surf = 0.25 * (surfaceEdgeAt(uv + t1, px) + surfaceEdgeAt(uv + t2, px) + surfaceEdgeAt(uv + t3, px) + surfaceEdgeAt(uv + t4, px));
  float depth = 0.5 * (depthEdgeAt(uv + t1, px) + depthEdgeAt(uv + t3, px));
  return max(surf, depth);
#endif
}

#if defined(LIGHT_MIST) && defined(PERSP)
// (Slice 03c) The cloud's billows over a point of the sea seen from an eye, 0.5 their mean; cpp is how many
// columns one pixel spans there. Toward the horizon they settle to the mean slowly, over many rows, the small
// billows before the big ones, so the far cloud has no edge.
float mistMottEye(vec2 xz, float cpp, float fine){
  float farA = 1.0 - smoothstep(0.5, 6.0, cpp), farB = 1.0 - smoothstep(1.0, 14.0, cpp);
  return 0.5 + (0.55 * (n2(xz * 0.045) - 0.5) + 0.35 * fine) * farA + 0.45 * (n2(xz * 0.013 + 7.0) - 0.5) * farB;
}
// ... and the columns one pixel spans where a ray from the eye meets the sea, t along it (rayY: its rise).
float mistCppEye(float t, float rayY){
  return t / max(uFocal * uPR, 1e-3) / max(-rayY, 1e-3);
}
#endif

void main(){
  vec2 fc = gl_FragCoord.xy / uPR;     // CSS pixels, so grain and wobble do not depend on the pixel ratio
  vec2 fw = fc - uOrigin;              // ... and these follow the world when the view pans
  float t = uBoil * floor(uTime * 2.0) * 17.31;
  float steady = min(uWobble, 1.0);

  vec4 pen = penAt(vUv, t);
  float thick = uThick;
#ifdef PERSP
  // Line weight by distance, as the orbit camera's is by zoom (index.ts): the scale of the page is
  // read at the nearest surface round this pixel, so both sides of an outline agree.
  {
    vec2 r = 2.0 * uPR / uOut;
    float d = texture(tDepth, vUv).x;
    d = NEARER(d, NEARER(texture(tDepth, vUv + vec2(r.x, 0.0)).x, texture(tDepth, vUv - vec2(r.x, 0.0)).x));
    d = NEARER(d, NEARER(texture(tDepth, vUv + vec2(0.0, r.y)).x, texture(tDepth, vUv - vec2(0.0, r.y)).x));
    float css = uFocal / linZ(d);
    float nearPx = max(uInkPx.x + 1.0, uInkPx.y);
    float closeness = clamp((css - uInkPx.x) / (nearPx - uInkPx.x), 0.0, 1.0);
    float beyond = clamp(css / max(1.0, uInkPx.x), 0.3, 1.0);
    float detail = (uInkW.w + (1.0 - uInkW.w) * closeness) * beyond;
    float outline = (uInkW.x + (uInkW.y - uInkW.x) * closeness) * max(0.7, beyond);
    // Closer than the builder can ever zoom (a door at arm's length), the outline keeps growing a
    // little, as a pen drawing's does round the thing in front: a thin line round a huge shape reads as
    // a rendering, not a drawing.
    outline *= 1.0 + 0.5 * smoothstep(150.0, 600.0, css);
    float ease = clamp((closeness - 0.25) / 0.6, 0.0, 1.0);
    float inner = outline + (min(outline, uInkW.z) - outline) * ease * ease * (3.0 - 2.0 * ease);
    thick = outline;
    gInner = inner / max(1e-3, outline);
    gWeights = vec3(uWeights.x, uWeights.y * detail, uWeights.z * detail);
#if defined(LIGHT_MIST) || defined(INK_AWAY)
    // (INK_AWAY: the Empire's world with no mist over it, the survey.)
    // (2026-12-15, Derek: "line thickness is still a bit too harsh… its constant… faraway things dont look very
    // good".) Aerial perspective for the pen, as a painter keeps it: what is far gives up its detail first (the
    // lines inside a shape go by 160 columns), then its outline thins below the near pen's floor and lightens
    // toward the paper, so a far island is a soft shape and only what is near her stands in firm ink.
    // (Home 15: by how far it looks, not how far it is. Through a narrow lens, a glide's eye on its way out to the
    // builder's picture, the eye stands hundreds of columns back from what it shows as near as ever: the ink there
    // went, and came back at a blow when the builder's camera took over. A lens of 40 degrees or wider is as it was.)
    float away = linZ(d) * min(1.0, 0.5 * uOut.y / (uPR * uFocal) / 0.364);
    gWeights.yz *= 1.0 - smoothstep(25.0, 160.0, away);
    thick *= mix(1.0, 0.55, smoothstep(30.0, 200.0, away));
    gInkAway = smoothstep(30.0, 280.0, away);
#endif
  }
#endif
#ifndef INK_TEX
  float weight = mix(1.0, 0.72 + 0.56 * pen.z, steady);
  float e = edge(vUv + pen.xy * uWobble * uPR / uOut, thick * weight);
#else
  float e = texture(tInk, vUv).r;
#endif
#ifndef INK_ONLY
  e *= 1.0 - 0.7 * gInkAway;   // (the ink pass leaves it to the page that reads it)
#endif

#if defined(INK_ONLY)
  oColor = vec4(e, e, e, 1.0);
#elif defined(GHOST)
  // The ghost preview over the finished page: its wash, graded like the page, outlined in pencil
  // (graphite: lighter than the pen, and the pressure comes and goes along the stroke).
  vec4 c0 = texture(tColor, vUv);
  vec3 wash = c0.rgb * uTint;
  wash = mix(vec3(dot(wash, vec3(0.299, 0.587, 0.114))), wash, uSat) + uLift;
  float pencil = clamp(e * 1.15, 0.0, 1.0) * (0.55 + 0.45 * n2(fw * 0.13 + 5.0 + t));
  vec3 lead = mix(uInk, uTint * 0.7, 0.28);
  oColor = vec4(mix(wash * c0.a, lead, pencil), 1.0 - (1.0 - c0.a) * (1.0 - pencil));
#if defined(LIGHT_MIST) && !defined(PERSP)
  // The Lights: over the unknown there is nothing to hang a ghost on (seen or lit ground keeps it).
  {
    vec2 ndcG = vUv * 2.0 - 1.0;
    vec3 wpG = uEye + uRight * ndcG.x + uUp * ndcG.y + uForward * (uNear + texture(tDepth, vUv).x * uDepthRange);
    vec4 mg = mistAt(wpG.xz);
    oColor *= smoothstep(0.05, 0.6, max(mg.r, mg.g));
  }
#endif
#else
  vec4 c0 = texture(tColor, vUv);
  vec4 sid = texture(tId, vUv);
  float bg = 1.0 - step(0.5 / 255.0, sid.z + sid.w);     // bare paper
  vec3 col = c0.rgb;
  float glow = c0.a;

  // The dusk grade: the whole page is tinted, paper included. Lit glass keeps its own colour.
  // (grade.ts has the same arithmetic as gradeColor(); change both together.)
  //   chroma    materials are pushed apart in hue first, so a strong tint cannot merge them;
  //   contrast  pale things keep their brightness and mid-tones drop;
  //   tint      warm (or moonlit) on faces turned to the light, cool on faces turned away.
  const vec3 LUM = vec3(0.299, 0.587, 0.114);
  vec3 g = mix(vec3(dot(col, LUM)), col, uChroma);
  g *= pow(max(dot(g, LUM), 1e-3), uContrast - 1.0);
  float facing = mix(dot(decN(sid), uLightView), 1.0, bg);
#ifdef LIGHT_MIST
  // Home 05d: at the half of the Empire's dusk and dawn grass stays green under the apricot light
  // (grade.ts, leafy() and gradeColor(): the same arithmetic; change both together).
  g *= mix(vec3(1.0), uLeaf, smoothstep(0.03, 0.12, (col.g - max(col.r, col.b)) / max(col.g, 1e-3)));
#endif
  g *= mix(uShadeTint, uTint, smoothstep(-0.15, 0.35, facing));
  g = mix(vec3(dot(g, LUM)), g, uSat) + uLift;
#ifdef LIGHT_MIST
  // Home 05b: a flame lights what is round it (warmlight.ts has the same arithmetic as warmAt(); change
  // both together). At the world point under the pixel, by how near the flame is and how the surface faces
  // it, the thing's own colours come back out of the night, warmed: amber by the flame, rose where the
  // light gives out into the plum. The falloff ends level, so there is no edge, and it breathes a little.
  if (uWarmCol[0].a + uWarmCol[1].a > 0.0) {
    vec2 ndcW = vUv * 2.0 - 1.0;
    float dW = texture(tDepth, vUv).x;
#ifdef PERSP
    vec3 rayW = uForward + uRight * ndcW.x + uUp * ndcW.y;
    vec3 pW = uEye + rayW * linZ(dW);
    if (bg > 0.5) pW = rayW.y < -1e-4 ? uEye + rayW * ((uFogY - uEye.y) / rayW.y) : vec3(-1e5);
#else
    vec3 oW = uEye + uRight * ndcW.x + uUp * ndcW.y;
    vec3 pW = oW + uForward * (uNear + dW * uDepthRange);
    if (bg > 0.5) pW = oW + uForward * ((uFogY - oW.y) / min(uForward.y, -1e-4));
#endif
    vec3 nV = decN(sid);
    vec3 nW = bg > 0.5 ? vec3(0.0, 1.0, 0.0) : normalize(normalize(uRight) * nV.x + normalize(uUp) * nV.y - normalize(uForward) * nV.z);
    for (int i = 0; i < 2; i++) {
      float a = uWarmCol[i].a;
      if (a <= 0.0) continue;
      float breath = 1.0 + 0.03 * sin(uTime * 7.3 + float(i) * 2.1) + 0.022 * sin(uTime * 12.9 + 1.7 + float(i)) + 0.014 * sin(uTime * 23.1 + float(i) * 0.7);
      vec3 toL = uWarmAt[i].xyz - pW;
      float dL = length(toL);
      float fall = 1.0 - smoothstep(0.0, uWarmAt[i].w * breath, dL);
      float k = a * breath * pow(fall, 1.2) * (0.16 + 0.84 * smoothstep(-0.35, 0.5, dot(nW, toL / max(dL, 1e-3))));
      // (Its own colour in the flame's light, greens and blues drawn toward gold as a fire draws them; a
      // touch brighter than by day close in, as things by a fire are.)
      vec3 warm = mix(vec3(1.08, 0.56, 0.58), uWarmCol[i].rgb, smoothstep(0.05, 0.6, fall));
      vec3 lit = mix(col, vec3(dot(col, LUM)), 0.6) * warm * (1.0 + 0.1 * fall);
      // (Never a level patch by the flame: the share only nears one.)
      g = mix(g, lit, 1.0 - exp(-1.5 * k));
    }
  }
#endif
#ifdef LIGHT_MIST
  // Sea 03e, by night. What the sea lights for itself (a whitecap, a glint, spray: white and self-lit, so the
  // night's grade passes it by) is not a white lamp on a dark sea: down at the water it keeps only a fifth of
  // its own white and takes the night's grade for the rest, as a white sail does, moonlit. Only while a sea is
  // told (uSeaHeavy.y: never in Free build, nor an Empire before its sea is up), only by night (uGlow), only
  // what is white (a fire and a lit window keep their own colour) and lies at the water.
  float seaMark = 0.0;
  if (uGlow > 0.01 && glow > 0.996 && uSeaHeavy.y > 0.5 && min(col.r, min(col.g, col.b)) > 0.85) {
    vec2 ndcS = vUv * 2.0 - 1.0;
    float dS = texture(tDepth, vUv).x;
#ifdef PERSP
    float yS = (uEye + (uForward + uRight * ndcS.x + uUp * ndcS.y) * linZ(dS)).y;
#else
    float yS = (uEye + uRight * ndcS.x + uUp * ndcS.y + uForward * (uNear + dS * uDepthRange)).y;
#endif
    seaMark = clamp(uGlow, 0.0, 1.0) * (1.0 - smoothstep(uFogY + 0.8, uFogY + 1.3, yS));
  }
  g = mix(g, col, glow * (1.0 - 0.8 * seaMark));
#else
  g = mix(g, col, glow);
#endif
  if (uGlow > 0.01 && uHalo > 0.0) {
    // A warm halo round anything lit: two rings of taps on the glow channel.
    float h = 0.0;
    vec3 hc = vec3(0.0);
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.7854;
      vec2 d = vec2(cos(a), sin(a)) * uPR / uOut;
      vec4 t1 = texture(tColor, vUv + d * 4.5), t2 = texture(tColor, vUv + d * 10.0);
      h += t1.a + 0.6 * t2.a;
      hc += t1.rgb * t1.a + 0.6 * t2.rgb * t2.a;
    }
    // Seasons: while the festival's lights are up, a halo takes the colour of what glows.
    vec3 warm = uFestive > 0.0 ? mix(uLampWarm, hc / max(h, 1e-3), uFestive * 0.7) : uLampWarm;
    h = clamp(h / 8.0, 0.0, 1.0);
    g += warm * h * uHalo * uGlow * (1.0 - glow) * 0.55;
  }

#ifdef PERSP
  // Fly mode: the stars and the moon belong to the sky, not to the screen. A pixel's direction is
  // laid flat (seen from straight below, so the sky's every direction has one place) and the same
  // stars are drawn there at the same size in pixels as on the orbit camera's page. Down a narrow
  // field of view (uFlat, a dolly zoom out to the builder's view) they give way to the page's own.
  vec2 ndcS = vUv * 2.0 - 1.0;
  vec3 dirS = normalize(uForward + uRight * ndcS.x + uUp * ndcS.y);
  float skyUp = smoothstep(0.0, 0.08, dirS.y);
  vec3 gSky = g;
  if (uStars > 0.0 && skyUp > 0.0 && uFlat < 1.0) {
    vec2 fs = dirS.xz / (1.0 + dirS.y) * 640.0;
    vec2 sc = fs / 27.0; vec2 ci = floor(sc); vec2 f = fract(sc) - 0.5;
    float r = h1(ci);
    vec2 d = (f - (vec2(h1(ci + 1.7), h1(ci + 5.3)) - 0.5) * 0.7) * 27.0;
    float size = 0.7 + 1.5 * h1(ci + 9.1);
    float twinkle = 0.7 + 0.3 * sin(uTime * (0.8 + r * 2.0) + r * 40.0);
    float star = 1.0 - smoothstep(size * 0.55, size, length(d));
    star = max(star, (1.0 - smoothstep(0.0, 0.5, min(abs(d.x), abs(d.y)))) * (1.0 - smoothstep(size, size * 2.6, length(d))) * step(1.6, size));
    gSky = mix(gSky, uStar, star * step(0.82, r) * twinkle * uStars * bg * skyUp);
    // The moon: the orbit camera's drawing, laid on the sky in the moon's direction.
    vec3 mr = normalize(cross(uMoon, vec3(0.0, 1.0, 0.0)));
    vec3 mu = cross(mr, uMoon);
    float facing = dot(dirS, uMoon);
    vec2 q = vec2(dot(dirS, mr), dot(dirS, mu)) / max(facing, 0.05) * 560.0 * step(0.0, facing);
    q += vec2(1e4) * (1.0 - step(0.0, facing));
    float md = length(q);
    float moon = 1.0 - smoothstep(26.0, 27.5, md);
    float bite = 1.0 - smoothstep(24.0, 25.5, length(q - vec2(11.0, 6.0)));
    float lit = moon * (1.0 - bite * 0.85);
    float mrim = (1.0 - smoothstep(0.0, 1.2, abs(md - 26.5))) * 0.5;
    gSky = mix(gSky, uStar * 1.04, lit * uStars * bg * (0.8 + 0.2 * n2(q * 0.12)));
    gSky = mix(gSky, uInk, mrim * uStars * bg * 0.5);
  }
#define PAGE_STARS (uFlat > 0.0)
#else
#define PAGE_STARS true
#endif
  if (uStars > 0.0 && PAGE_STARS) {
    vec2 sc = fc / 27.0; vec2 ci = floor(sc); vec2 f = fract(sc) - 0.5;
    float r = h1(ci);
    vec2 d = (f - (vec2(h1(ci + 1.7), h1(ci + 5.3)) - 0.5) * 0.7) * 27.0;
    float size = 0.7 + 1.5 * h1(ci + 9.1);
    float twinkle = 0.7 + 0.3 * sin(uTime * (0.8 + r * 2.0) + r * 40.0);
    float star = 1.0 - smoothstep(size * 0.55, size, length(d));
    // the bigger ones are drawn as a little four-point sparkle
    star = max(star, (1.0 - smoothstep(0.0, 0.5, min(abs(d.x), abs(d.y)))) * (1.0 - smoothstep(size, size * 2.6, length(d))) * step(1.6, size));
    g = mix(g, uStar, star * step(0.82, r) * twinkle * uStars * bg);
    // L10: the moon, a pale disc with a pencilled rim, high on the page's right, on bare paper only.
    vec2 mc = vec2(uOut.x / uPR - 120.0, uOut.y / uPR - 110.0);
#ifdef LIGHT_MIST
    mc = vec2(uOut.x / uPR - 160.0, uOut.y / uPR - 175.0);   // (Empire: clear of the people strip under the top bar)
#endif
    float md = length(fc - mc);
    float moon = 1.0 - smoothstep(26.0, 27.5, md);
    float bite = 1.0 - smoothstep(24.0, 25.5, length(fc - mc - vec2(11.0, 6.0)));
    float lit = moon * (1.0 - bite * 0.85);
    float mrim = (1.0 - smoothstep(0.0, 1.2, abs(md - 26.5))) * 0.5;
    g = mix(g, uStar * 1.04, lit * uStars * bg * (0.8 + 0.2 * n2(fc * 0.12)));
    g = mix(g, uInk, mrim * uStars * bg * 0.5);
    // L10: rarely, a shooting star: in one window of ~23 s in four, a short bright streak across the
    // paper that draws itself and is gone in under a second.
    float win = floor(uTime / 23.0);
    float tw = uTime - win * 23.0;
    if (h1(vec2(win, 7.7)) > 0.75 && tw < 0.9) {
      vec2 s0 = vec2(h1(vec2(win, 1.3)), 0.55 + 0.4 * h1(vec2(win, 2.9))) * uOut / uPR;
      vec2 sd = normalize(vec2(-1.0, -0.45 - 0.3 * h1(vec2(win, 4.1))));
      float len = 140.0 * tw / 0.9;
      vec2 rel = fc - s0;
      float along = dot(rel, sd), off = abs(dot(rel, vec2(-sd.y, sd.x)));
      float trail = step(0.0, along) * step(along, len) * (along / max(len, 1.0));
      float fadeOut = 1.0 - smoothstep(0.6, 0.9, tw);
      g = mix(g, uStar, (1.0 - smoothstep(0.4, 1.4, off)) * trail * fadeOut * uStars * bg);
    }
  }
#ifdef PERSP
  g = mix(gSky, g, uFlat);
#endif

  // Seasons: mist. It lies low, thickest at the water and thinning up the hills, in slow banks that
  // drift; it is read at the world point under the pixel, so it stays put when the view turns.
  float mist = 0.0;
  if (uFog > 0.0) {
    float dd = texture(tDepth, vUv).x;
    vec2 ndc = vUv * 2.0 - 1.0;
#ifdef PERSP
    // (Fly mode: along the pixel's ray. Bare sky has no point under it; the far plane stands in.)
    vec3 wp = uEye + (uForward + uRight * ndc.x + uUp * ndc.y) * linZ(dd);
#else
    vec3 wp = uEye + uRight * ndc.x + uUp * ndc.y + uForward * (uNear + dd * uDepthRange);
#endif
    float banks = n2(wp.xz * 0.13 + uTime * vec2(0.025, 0.01)) * 0.65 + n2(wp.xz * 0.41 - uTime * 0.02) * 0.35;
    float low = 1.0 - smoothstep(uFogY + 0.05, uFogY + 2.8, wp.y + (banks - 0.5) * 1.6);
    mist = uFog * mix(low * (0.45 + 0.55 * banks), 0.35, bg) * (1.0 - glow * 0.7);
    g = mix(g, uFogCol, clamp(mist, 0.0, 0.85));
  }
#ifdef PERSP
  // Empire's open sea, seen from an eye: the sea runs into a haze at the horizon and the sky comes down
  // into the same haze, so they meet softly with no ruled line and no gap of bare paper. Far things fade
  // into it with their ink, and below the horizon the bare page is far sea in the haze.
  if (uHaze.w > 0.0) {
    vec2 ndcH = vUv * 2.0 - 1.0;
    vec3 rayH = uForward + uRight * ndcH.x + uUp * ndcH.y;
    float dirY = rayH.y / length(rayH);
    float along = bg > 0.5 ? 1e9 : linZ(texture(tDepth, vUv).x) * length(rayH);
    float away = smoothstep(uHazeAt.x, uHazeAt.y, along);
    float band = 1.0 - smoothstep(0.003, 0.045, abs(dirY));   // a few degrees either side of the horizon, at any height
    float below = bg * (1.0 - smoothstep(-0.004, 0.012, dirY));
    float k = max(away, max(below, band * max(bg, smoothstep(24.0, 90.0, along)))) * uHaze.w * (1.0 - uFlat);
    vec3 hz = mix(vec3(dot(uHaze.rgb, LUM)), uHaze.rgb, uChroma);
    hz *= pow(max(dot(hz, LUM), 1e-3), uContrast - 1.0);
    hz *= uTint;
    hz = mix(vec3(dot(hz, LUM)), hz, uSat) + uLift;
    g = mix(g, hz, k);
    e *= 1.0 - k;
  }
#endif
#ifdef LIGHT_MIST
  // The Lights: everything no light reaches lies under one still, soft grey, over land and sea alike and
  // past the world's edge. Read at the world point under the pixel (where nothing was drawn, where the
  // pixel's ray meets the sea), so it stays put on the world as the view moves. What has been seen shows
  // through it in pencil: its tones as graphite on the grey, its outlines faint. Where the light ends the
  // mist is lit warm, like the edge of lamplight.
  float fogged = 0.0, mistGrain = 0.0;
  {
    vec2 ndcM = vUv * 2.0 - 1.0;
    float dd = texture(tDepth, vUv).x;
#ifdef PERSP
    vec3 rayM = uForward + uRight * ndcM.x + uUp * ndcM.y;
    vec3 wp = uEye + rayM * linZ(dd);
    float upM = rayM.y / length(rayM);
    if (bg > 0.5) wp = rayM.y < -1e-4 ? uEye + rayM * ((uFogY - uEye.y) / rayM.y) : vec3(-1e5);
#else
    vec3 o = uEye + uRight * ndcM.x + uUp * ndcM.y;
    vec3 wp = o + uForward * (uNear + dd * uDepthRange);
    if (bg > 0.5) wp = o + uForward * ((uFogY - o.y) / min(uForward.y, -1e-4));
    float upM = -1.0;
#endif
    // (Past the world's edge, mist as deep as it gets: mistAt gives nothing there, and within a few
    // columns of the edge no light clears it, along a bank that wanders: the edge is never seen.)
    vec4 m = mistAt(wp.xz);
#ifdef PERSP
    // (Sea 03e: from the water the far cloud is sunlit where the look passes over lit water.)
    gSeaCalm = seaAcross(uEye.xz, rayM.xz);
    // (Slice 03d) From an eye in lit water the explored dark water past it is light warm cloud. By where the eye is,
    // not where it looks: from out in the dark the veil round her must not open and close as the view turns.
    gSeaFair = seaOn() * (1.0 - smoothstep(-1.0, 3.0, seaEdge(uEye.xz)));
#endif
    float lit = m.r, seen = m.g;
    vec2 inner = min(wp.xz, uMistSize.x - wp.xz);
    seen *= smoothstep(0.5, 2.5, min(inner.x, inner.y));
    // Warm cloud (Derek, 2026-12-09: cosy, never grey; Sky's clouds), its colours following the day
    // (render/cloud.ts), billows laid on the world (still when the camera is still); the bank at the light's
    // edge lit from above.
    float night = clamp(uGlow, 0.0, 1.0);
    vec3 mc0 = uMistCol * uTint + uLift;
    float dusk = smoothstep(0.015, 0.06, mc0.r - mc0.b) * (1.0 - night);
#ifdef PERSP
    float cpp = wp.x < -1e4 ? 1e4 : length(fwidth(wp.xz));   // (the sky: no world point, no mottle)
    // (Slice 03c) On the water the columns a pixel spans are worked out from the ray, not from fwidth: far out the
    // depth's steps made fwidth jump from row to row, and the mottle stopped along a hard line across the sea.
    float atSea = (1.0 - smoothstep(uFogY + 0.1, uFogY + 0.35, wp.y)) * step(-1e4, wp.x);
    cpp = mix(cpp, mistCppEye(length(wp - uEye), upM), atSea);
#else
    float cpp = 1.0 / max(uCss, 1e-3);
#endif
    float fine = (n2(wp.xz * 0.19 + 3.0) - 0.5) * (1.0 - smoothstep(0.04, 0.12, cpp * 0.19));
    // (Toward an eye's horizon the world's points race away: there the mottle settles to its mean.)
#ifdef PERSP
    vec3 mc = mistTone(mistMottEye(wp.xz, cpp, fine));
#else
    float mott = n2(wp.xz * 0.045) * 0.55 + n2(wp.xz * 0.013 + 7.0) * 0.45;
    float far_ = 1.0 - smoothstep(0.15, 0.45, cpp * 0.045);
    vec3 mc = mistTone(0.5 + (mott - 0.5 + 0.35 * fine) * far_);
#endif
    float lampSeen = mistLampSeen(wp.xz);
    float tall = 0.0;
#ifdef PERSP
    // Sea 03e, the banks. Land nobody has seen, standing in whole cloud, was the cloud's colour read at its own
    // place: near lit water that is pale, the bank behind it deep, so each hill stood as a flat pale cut-out
    // with the terrain's square steps for its outline. It takes the tone of the bank behind it instead (where
    // its ray would have met the sea), by its height over the water: a hill goes into the bank.
    {
      tall = (1.0 - bg) * (1.0 - seen) * (1.0 - lit) * (1.0 - lampSeen) * smoothstep(uFogY + 0.1, uFogY + 0.7, wp.y);
      if (tall > 0.0) {
        float tB = rayM.y < -1e-4 ? (uFogY - uEye.y) / rayM.y : -1.0;
        vec2 behind = tB > 0.0 ? (uEye + rayM * tB).xz : vec2(-1e5);
        // (Slice 03c: with the billows the water behind it has there, so the hill does not stand as a flat block.)
        float mB = tB > 0.0 ? mistMottEye(behind, mistCppEye(tB * length(rayM), upM), 0.0) : 0.5;
        mc = mix(mc, mistToneBehind(behind, mB), tall);
      }
    }
    // (Slice 01c) The wonders stand over the mist: a wonder's pieces within its sight of the eye show through the
    // cloud, softened by distance but plain as a shape, never gone into the bank.
    float wonder = (1.0 - bg) * mistWonder(wp, uEye.xz, uFogY);
    tall *= 1.0 - wonder;
#else
    float wonder = 0.0;
#endif
    // Explored ground (Derek, 2026-12-09: "boats should blaze a path outwards"): the mist lifted to a thin
    // veil, so the sea, the coasts and what stands there show in their own colours, a little paler and
    // cooler; the unexplored under the whole mist; the boat's lamp the clearest spot round her.
    // (Under the whole cloud what lies there is only hinted: its tones as soft variations of the cloud's own
    // colour, pale shapes through cloud; no lines.)
    float rel = smoothstep(0.15, 0.9, dot(g, LUM) / max(dot(mc, LUM), 1e-3));
    // (Sea 03e: ... but for such a hill from the water, which is the bank and nothing else: its hint was the
    // same stepped outline, a shade off the cloud.)
    rel = mix(rel, 1.0, tall);
    vec3 under = mc * mix(0.95, 1.035, rel);
    float low = 1.0 - smoothstep(0.02, 0.3, upM);
    // (Lights, art-1 fix 3: a token flying to the interface, written fully self-lit by the surface shader, is
    // drawn over the mist, never in it.)
    // Open water (the point is at the sea's level): explored, it is all but clear (her track a road of open sea).
    float water = (1.0 - smoothstep(uFogY + 0.1, uFogY + 0.35, wp.y)) * step(-1e4, wp.x);
    // (Home 14) A swell of the opening's storm stands above the sea's level and is the sea still: known by its ink.
    if (uStormSea.z > 0.5 && abs(sid.z - uStormSea.x) + abs(sid.w - uStormSea.y) < 0.002) water = 1.0;
    fogged = (1.0 - lit) * mistCover(wp.xz, seen, night, water, lampSeen) * low * (1.0 - step(0.996, glow));
    fogged *= 1.0 - wonder;
    // (2026-12-15, Derek: the far wonder fading into its silhouette "reminds me of dune", the near one's lines and
    // colours "break immersion".) A wonder's piece standing in whole cloud (nothing has seen it, no light or lamp on
    // it) is drawn as its silhouette: one warm shade of the bank, deeper the nearer it stands, with only a breath of
    // its own light and shade for form, and no ink. Its own colours and lines come through only as she sails in close
    // (from SIL_CLOSE to SIL_CLOSE + 30 columns), and wholly once its water is seen or lit.
    float silK = 0.0;
    vec3 silC = mc;
#ifdef PERSP
    {
      float dW = length(wp.xz - uEye.xz);
      silK = clamp(wonder * 2.0, 0.0, 1.0) * (1.0 - lit) * (1.0 - seen) * (1.0 - lampSeen) * smoothstep(SIL_CLOSE, SIL_CLOSE + 30.0, dW);
      float form = clamp(dot(g, LUM) / max(dot(mc, LUM), 1e-3), 0.5, 1.3);
      silC = mc * mix(0.74, 0.9, smoothstep(40.0, 260.0, dW)) * mix(1.0, form, 0.06);
    }
#endif
    // (By night open water is moonlit: lighter and bluer than the night's cloud.)
    g += night * water * (1.0 - fogged) * (g * 0.35 + vec3(0.02, 0.04, 0.09));
    // The light's rim: the mist just past its edge is lit warm, strongest at the edge and gone within a
    // few columns. By day a faint warm wash; by night the lamp yellow of a house window, thinned, the one
    // warm thing in a dark world.
    // (Read outside the border from its distance, so the clear land inside is never tinted.)
    // (Only at night, as firelight on the bank's near edge: by day the mist is grey through and through.)
    float rim = (1.0 - smoothstep(0.2, 2.6, gMistEdge)) * smoothstep(-0.3, 0.3, gMistEdge) * low;
    vec3 lampNight = uLampCol * vec3(0.8, 0.74, 0.62);
    under = mix(under, lampNight, rim * rim * 0.32 * night);
    // Explored land under the veil: its own colours, muted.
    // Explored land under the veil: its own colours, muted, so it never reads as the player's own (art-3 fix 15).
    g = mix(g, vec3(dot(g, LUM)), 0.28 * (1.0 - water) * smoothstep(0.0, 0.25, fogged) * (1.0 - lit));
    // In snow (art-3 fix 7) a soft blue shadow lies at the bank's foot on the player's side, so white land and
    // pale cloud do not run together.
    float foot = smoothstep(-1.5, -0.3, gMistEdge) * (1.0 - smoothstep(-0.3, 0.5, gMistEdge)) * low;
    g *= mix(vec3(1.0), vec3(0.88, 0.91, 0.99), foot * uMistSnow * (1.0 - night));
    g = mix(g, under, fogged);
    g = mix(g, silC, silK);
#ifdef PERSP
    // By day from the water there is a sky over the mist, as dusk and night have (art-2 fix 2): at 60% at the
    // top, grading down into the cloud at the horizon.
    // (Sea 03e: a warm cream, the cloud's own sunlit top. The day's pale blue laid over an amber bank was lilac.)
    {
      float day = (1.0 - night) * (1.0 - dusk);
      vec3 skyDay = vec3(1.0, 0.95, 0.86) * uTint + uLift;
      g = mix(g, mix(mc, skyDay, 0.6), bg * smoothstep(0.0, 0.03, upM) * smoothstep(-0.02, 0.3, upM) * day * (1.0 - step(0.996, glow)));
    }
#endif
    // Outlines: faint pencil over seen ground, none in the unknown (fading a little ahead of the colour,
    // so nothing stands in ink on ground already gone to pencil).
    e *= mix(1.0, 0.75 * seen, pow(fogged, 0.6));
    e *= 1.0 - silK;
    mistGrain = fogged;
  }
#endif
  float dens = mix(1.0, 0.8 + 0.2 * pen.w, steady);
  dens *= 1.0 - 0.55 * clamp(mist, 0.0, 1.0);
  // Seasons: a small light glowing is not swallowed by its own outline.
  if (uFestive > 0.0) dens *= 1.0 - glow * uFestive * 0.6;
  g = mix(g, uInk, clamp(e * 1.15, 0.0, 1.0) * dens);

  // Paper grain, after everything: per-pixel tooth, short fibres, soft mottling, the odd fleck.
  float speck = h1(floor(fc)) - 0.5;
  float fibre = n2(vec2(fc.x * 0.08 + fc.y * 0.03, fc.y * 0.9 - fc.x * 0.25)) - 0.5;
  float mott = (n2(fc * 0.011) - 0.5) + 0.6 * (n2(fc * 0.032 + 5.0) - 0.5);
#ifdef LIGHT_MIST
  // (In the mist the paper's mottling is the world's: it slides with the ground as the view pans.)
  mott = mix(mott, (n2(fw * 0.011) - 0.5) + 0.6 * (n2(fw * 0.032 + 5.0) - 0.5), mistGrain);
#endif
  float fleck = step(0.9965, h1(floor(fc * 0.5) + 3.1));
  float grain = speck * 0.05 + fibre * 0.04 + mott * 0.05 - fleck * 0.06;
  float page = 0.4 + 0.6 * dot(uTint, vec3(0.3333));     // darker paper shows less tooth
#ifdef LIGHT_MIST
  // (The mist takes the paper's tooth whatever is under it: no edge where the world's sea ends.)
  bg = max(bg, fogged);
#endif
  g += uPaperAmt * grain * mix(0.36, 1.0, bg) * page * (1.0 - glow);
  oColor = vec4(g, 1.0);
#endif
}
`;function ks(e){let t=e.getExtension(`WEBGL_debug_renderer_info`);return[e.getParameter(e.RENDERER),t&&e.getParameter(t.UNMASKED_RENDERER_WEBGL)].some(e=>typeof e==`string`&&e.includes(`Direct3D`))}var As=`layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oId;`,js=`void main(){`,Ms=`
void main(){
  lcMain();
  oPacked = (uvec4(floor(clamp(oColor, 0.0, 1.0) * 255.0 + 0.5)) << 8u) | uvec4(floor(clamp(oId, 0.0, 1.0) * 255.0 + 0.5));
}
`;function Ns(e){if(e.split(As).length!==2||e.split(js).length!==2)throw Error(`packOutputs: not a shader with the two outputs and one main`);return e.replace(As,`vec4 oColor;
vec4 oId;
layout(location = 0) out highp uvec4 oPacked;`).replace(js,`void lcMain(){`)+Ms}var Ps=`
precision highp float;
uniform highp usampler2D tPacked;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oId;
void main(){
  uvec4 p = texelFetch(tPacked, ivec2(gl_FragCoord.xy), 0);
  oColor = vec4(p >> 8u) / 255.0;
  oId = vec4(p & 255u) / 255.0;
}
`,Fs={x0:-2,z0:-2,size:52,top:56,range:58};function Is(){return{...Fs,size:Math.max(y,c)+4}}var Ls=`
precision highp float;
precision highp int;
precision highp sampler2D;
in vec3 position;
in vec4 color;
in float slot;
in vec2 ink;
uniform sampler2D uSlots;
uniform vec4 uMap;        // x0, z0, 1 / size, top
uniform float uMapRange;
uniform float uBare;      // Seasons: how far the broadleaves have lost their leaves (src/render/shaders/season.ts)
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main(){
  // Seasons: a broadleaf that has dropped most of its leaves no longer shelters the ground under it
  // (the same per-tree timing as the surface shader's treeBare).
  if (uBare > 0.0) {
    float e = ink.y / 256.0;
    if ((e > 200.5 && e < 201.5) || (e > 202.5 && e < 203.5)) {
      vec2 id = vec2(floor(ink.x / 256.0), mod(ink.x, 256.0));
      float o = h1(id + 0.71) * 0.38;
      if (smoothstep(o, o + 0.6, uBare) > 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    }
  }
  vec3 p = position;
  float glow = 1.0;
  int s = int(slot + 0.5);
  if (s > 0) {
    ivec2 at = ivec2((s & 63) * 4, s >> 6);
    vec4 r0 = texelFetch(uSlots, at, 0);
    vec4 r1 = texelFetch(uSlots, at + ivec2(1, 0), 0);
    vec4 r2 = texelFetch(uSlots, at + ivec2(2, 0), 0);
    glow = texelFetch(uSlots, at + ivec2(3, 0), 0).x;
    p = vec3(dot(r0.xyz, position) + r0.w, dot(r1.xyz, position) + r1.w, dot(r2.xyz, position) + r2.w);
  }
  // Light beams, mist, things in the air (src/gen/airborne.ts) and ghosts are not there as far as
  // the ground is concerned.
  float pat = color.a * 255.0;
  if (pat > 127.5 || abs(pat - 27.0) < 0.5 || abs(pat - 28.0) < 0.5 || glow < -0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 uv = (p.xz - uMap.xy) * uMap.z;
  gl_Position = vec4(uv * 2.0 - 1.0, (uMap.w - p.y) / uMapRange * 2.0 - 1.0, 1.0);
}
`,Rs=`
precision highp float;
out vec4 oColor;
void main(){ oColor = vec4(0.0); }
`,zs=`
precision highp float;
precision highp sampler2D;
in vec2 vUv;
out vec4 oColor;
uniform sampler2D tHeight;
uniform vec4 uMap;
uniform float uMapRange;
uniform vec2 uToLight;    // unit vector on the ground, toward the light
float heightAt(vec2 xz){ return uMap.w - texture(tHeight, (xz - uMap.xy) * uMap.z).x * uMapRange; }
void main(){
  vec2 p = vUv / uMap.z + uMap.xy;
  float h0 = heightAt(p);
  // Contact: two rings of taps; anything a hand's width taller than here counts.
  float contact = 0.0;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.7854;
    vec2 d = vec2(cos(a), sin(a));
    contact += smoothstep(0.1, 0.45, heightAt(p + d * 0.13) - h0) * 0.6;
    contact += smoothstep(0.1, 0.45, heightAt(p + vec2(d.x * 0.9239 - d.y * 0.3827, d.x * 0.3827 + d.y * 0.9239) * 0.3) - h0) * 0.4;
  }
  contact /= 8.0;
  // Cast: walk toward the light and remember the steepest thing in the way.
  float horizon = 0.0;
  for (int i = 0; i < 32; i++) {
    float t = 0.05 + 2.4 * pow(float(i) / 31.0, 1.3);
    horizon = max(horizon, (heightAt(p + uToLight * t) - h0 - 0.06) / t);
  }
  oColor = vec4(contact, clamp(horizon / 3.0, 0.0, 1.0), 0.0, 1.0);
}
`,Bs=16,Vs=[1,0,0,0],Hs=class{rows=4;data=new Float32Array(this.rows*256*4);generation=0;dirty=!0;rowLo=new Int32Array(this.rows).fill(-1);rowHi=new Int32Array(this.rows).fill(-1);rowsDirty=[];moved=!0;urgent=!0;free=[];next=1;matrix=new Float32Array(this.rows*64*12);hidden=new Uint8Array(this.rows*64);aloof=new Uint8Array(this.rows*64);kind=new Uint8Array(this.rows*64);constructor(){this.reset(0)}get capacity(){return this.rows*64}get used(){return this.next-1-this.free.length}alloc(e=!1){let t=this.free.pop()??this.next++;return t>=this.capacity&&this.grow(),this.aloof[t]=+!!e,this.reset(t),t}release(e){e<=0||(this.reset(e),this.free.push(e))}setMatrix(e,t){let n=e*12,r=this.matrix;(r[n]!==t[0]||r[n+1]!==t[4]||r[n+2]!==t[8]||r[n+3]!==t[12]||r[n+4]!==t[1]||r[n+5]!==t[5]||r[n+6]!==t[9]||r[n+7]!==t[13]||r[n+8]!==t[2]||r[n+9]!==t[6]||r[n+10]!==t[10]||r[n+11]!==t[14])&&(r[n]=t[0],r[n+1]=t[4],r[n+2]=t[8],r[n+3]=t[12],r[n+4]=t[1],r[n+5]=t[5],r[n+6]=t[9],r[n+7]=t[13],r[n+8]=t[2],r[n+9]=t[6],r[n+10]=t[10],r[n+11]=t[14],this.hidden[e]||this.write(e))}setKind(e,t){this.kind[e]=t}setVisible(e,t){!!this.hidden[e]!=!t&&(this.hidden[e]=+!t,t?this.write(e):(this.data.fill(0,e*Bs,e*Bs+12),this.mark(e),this.touch(e)))}isVisible(e){return!this.hidden[e]}setParams(e,t,n=0,r=0,i=0){let a=e*Bs+12,o=this.data;(o[a]!==t||o[a+1]!==n||o[a+2]!==r||o[a+3]!==i)&&(o[a]=t,o[a+1]=n,o[a+2]=r,o[a+3]=i,this.mark(e))}write(e){let t=this.matrix,n=this.data;for(let r=0,i=e*12,a=e*Bs;r<12;r++)n[a+r]=t[i+r];this.mark(e),this.touch(e)}mark(e){this.dirty=!0;let t=e/64|0;t>=this.rowLo.length||(this.rowLo[t]<0?(this.rowLo[t]=this.rowHi[t]=e,this.rowsDirty.push(t)):e<this.rowLo[t]?this.rowLo[t]=e:e>this.rowHi[t]&&(this.rowHi[t]=e))}takeRanges(e){let t=this.rowsDirty,n=t.length*2>this.rows;for(let r of t)n||e(this.rowLo[r]*Bs,(this.rowHi[r]-this.rowLo[r]+1)*Bs),this.rowLo[r]=this.rowHi[r]=-1;return t.length=0,!n}touch(e){if(this.aloof[e])return;let t=this.kind[e];t!==1&&(this.moved=!0,t===2&&(this.urgent=!0))}reset(e){let t=e*12;this.matrix.fill(0,t,t+12),this.matrix[t]=1,this.matrix[t+5]=1,this.matrix[t+10]=1,this.hidden[e]=0,this.kind[e]=0,this.write(e),this.data.set(Vs,e*Bs+12)}grow(){this.rows*=2;let e=new Float32Array(this.rows*256*4);e.set(this.data),this.data=e;let t=new Float32Array(this.capacity*12);t.set(this.matrix),this.matrix=t;let n=new Uint8Array(this.capacity);n.set(this.hidden),this.hidden=n;let r=new Uint8Array(this.capacity);r.set(this.aloof),this.aloof=r;let i=new Uint8Array(this.capacity);i.set(this.kind),this.kind=i;for(let e of this.rowsDirty)this.rowLo[e]=this.rowHi[e]=-1;this.rowsDirty.length=0,this.rowLo=new Int32Array(this.rows).fill(-1),this.rowHi=new Int32Array(this.rows).fill(-1),this.generation++,this.dirty=!0}},Us=.34,Ws=.42,Gs=.045,Ks=160;function qs(e){if(e>=1)return 0;if(e<.35){let t=e/.35;return-.5+.72*(1-(1-t)*(1-t))}let t=(e-.35)/.65;return .22*Math.cos(t*Math.PI*1.5)*(1-t)}function Js(e){return e<=0?0:e>=1?-1:-(e*e*(3-2*e))}function Ys(e,t,n){let r=[],i=0,a=-1/0,l=[],u=new Float32Array(16),d=n=>{e.remove(n.key),t.release(n.slot)},f=()=>{for(let e of r)d(e);r=[]},m=(e,n)=>{let r=Math.max(0,(n-e.start)/e.time),i=e.dy>0?qs(Math.min(1,r)):Js(Math.min(1,r));return u.fill(0),u[0]=u[5]=u[10]=u[15]=1,u[13]=i*p,t.setMatrix(e.slot,u),r<1},h=(a,o,s,c)=>{let l=n(a,o);if(l.position.length===0)return;let u=t.alloc(!0),d={key:`ground:${i++}`,slot:u,dy:s,start:c,time:s>0?Us:Ws};m(d,c),e.put(d.key,0,l,u),r.push(d)};return{changed(e,t,n){if(l=[],!e||e.terrain===t.terrain||n<a)return;let r=e.terrain.height,i=t.terrain.height,u=[],d=[];for(let e=0;e<r.length;e++)if(r[e]!==i[e]&&((i[e]>r[e]?u:d).push(e),u.length+d.length>Ks)){l=[],f();return}if(l=[...u,...d],u.length&&h(u,t,1,n),!d.length)return;let p=new Map,m=[],g=new Set(d);for(let e of d){let t=e%y,n=e/y|0;for(let[a,c]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!o(t+a,n+c))continue;let l=s(t+a,n+c);if(!g.has(l)&&r[l]===0&&i[e]===0){p.set(e,0),m.push(e);break}}}for(let e=0;e<m.length;e++){let t=m[e],n=t%y,r=t/y|0;for(let[e,i]of[[1,0],[-1,0],[0,1],[0,-1]]){if(n+e<0||r+i<0||n+e>=y||r+i>=c)continue;let a=s(n+e,r+i);g.has(a)&&!p.has(a)&&(p.set(a,p.get(t)+1),m.push(a))}}let _=new Map;for(let e of d){let t=p.get(e)??0,n=_.get(t);n?n.push(e):_.set(t,[e])}for(let[t,r]of _)h(r,e,-1,n+t*Gs)},tick(e){let t=e<a;if(a=e,t&&f(),r.length===0)return;let n=[];for(let t of r)m(t,e)?n.push(t):d(t);r=n},get last(){return l},clear:f}}var Xs=new Set([`hanging-sign`]),Zs=new WeakMap;function Qs(e){let t=Zs.get(e);return t===void 0&&Zs.set(e,t=b(e)),t}function $s(e,t){return Xs.has(e)||Qs(t)?1:0}var ec=`
precision highp float;
in vec2 vUv;
out vec4 oColor;
uniform sampler2D tMap;
uniform float uSize;      // the world, columns a side
uniform vec3 uEye;
uniform vec3 uRight;      // camera right × half width
uniform vec3 uUp;         // camera up × half height
uniform vec3 uForward;
uniform float uAlpha;
uniform vec3 uInk;
// The page's grade (the composite's): the land is graded as the 3D world's lit faces are.
uniform vec3 uTint;
uniform vec3 uLift;
uniform float uSat;
uniform float uChroma;
uniform float uContrast;
uniform float uGlow;
uniform float uCss;       // CSS pixels a world unit
uniform float uPaperAmt;
${Cn}
uniform vec3 uMistCol;
uniform vec3 uLampCol;
${xs}
const vec3 LUM = vec3(0.299, 0.587, 0.114);
vec3 grade(vec3 c){
  vec3 g = mix(vec3(dot(c, LUM)), c, uChroma);
  g *= pow(max(dot(g, LUM), 1e-3), uContrast - 1.0);
  g *= uTint;
  return mix(vec3(dot(g, LUM)), g, uSat) + uLift;
}
void main(){
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 p3 = uEye + uRight * ndc.x + uUp * ndc.y;
  vec3 hit = p3 + uForward * ((${r.toFixed(4)} - p3.y) / min(uForward.y, -1e-4));
  vec2 p = hit.xz;
  float px = 1.0 / max(uCss, 1e-3);   // columns a CSS pixel
  vec4 tm = texture(tMap, clamp(p / uSize, 0.0, 1.0));
  vec3 raw = tm.rgb;
  // The coast, inked as the 3D land's outline is: one even line about a pixel and a half wide at any zoom,
  // along the smoothed land's edge (alpha), wavering a little as a pen does.
  {
    float wob = (n2(p * 1.3 + 5.0) - 0.5) * 0.05 + (n2(p * 4.1) - 0.5) * 0.02;
    float cd = abs(tm.a - ${qn.toFixed(2)} - wob) / max(fwidth(tm.a), 1e-4);
    raw = mix(raw, uInk, (1.0 - smoothstep(0.45, 1.25, cd)) * 0.9);
  }
  // By night the land under the light stays readable: graded as the page is, but kept nearer its own colours.
  vec3 land = mix(grade(raw), raw * vec3(0.66, 0.7, 0.86), 0.6 * clamp(uGlow, 0.0, 1.0));

  // The mist, as the 3D view lays it (shaders/composite.ts, LIGHT_MIST): what no light reaches under one still
  // grey, seen land faintly through it, the lamplight warm where the light ends; past the edge, all mist.
  vec4 m = mistAt(p);
  // Sea 16f. The map draws explored sea in its own colours: no dark water (and no plum ring round a town) here.
  // The helm's dark water, wine and plum, lives in shaders/composite.ts and is left as it is.
  // (Sea 25) ... but water explored past lit water lies under a thin warm haze (SEEN_SEA.map), so her voyages are a
  // chart of their own on the map, lighter than the unexplored and plainly not lit water: seen, not hers.
  float hazed = seaShut();
  gSeaEdge = min(gSeaEdge, 0.0);
  gSeaPool = 0.0;
  float lit = m.r, seen = m.g;
  vec2 inner = min(p, uMistSize.x - p);
  seen *= smoothstep(0.5, 2.5, min(inner.x, inner.y));
  float night = clamp(uGlow, 0.0, 1.0);
  vec3 mc0 = uMistCol * uTint + uLift;
  float mott = n2(p * 0.045) * 0.55 + n2(p * 0.013 + 7.0) * 0.45;
  float fine = (n2(p * 0.19 + 3.0) - 0.5) * (1.0 - smoothstep(0.04, 0.12, px * 0.19));
  // The same warm cloud and the same banks as the 3D view's (mist.ts mistTone, mistCover).
  vec3 mc = mistTone(mott + 0.35 * fine);
  // Explored: the land and sea in their own colours, muted, under the same thin veil as the 3D view's, so the
  // map fills in as she sails; the unexplored under the whole mist. (The boat's lamp is not on the map.)
  vec3 under = mc;
  // (Explored water all but clear: her track plain on the map; the ships' live clearings are not drawn here.)
  float water = 1.0 - smoothstep(${qn.toFixed(2)} - 0.08, ${qn.toFixed(2)} + 0.02, tm.a);
  float fogged = (1.0 - lit) * max(mistCover(p, seen, night, water, 0.0), water * smoothstep(0.1, 0.9, seen) * hazed * ${xn.map.toFixed(2)});
  float rim = (1.0 - smoothstep(0.2, 2.6, gMistEdge)) * smoothstep(-0.3, 0.3, gMistEdge);
  under = mix(under, uLampCol * vec3(0.8, 0.74, 0.62), rim * rim * 0.32 * night);
  land = mix(land, vec3(dot(land, LUM)), 0.28 * (1.0 - water) * smoothstep(0.0, 0.25, fogged) * (1.0 - lit));
  vec3 col = mix(land, under, fogged);

  // The paper's tooth (as the page has it), its mottle on the ground in the mist so it slides with the map.
  vec2 fc = gl_FragCoord.xy;
  float speck = h1(floor(fc)) - 0.5;
  float mo = mix((n2(fc * 0.011) - 0.5) + 0.6 * (n2(fc * 0.032 + 5.0) - 0.5), (n2(p / px * 0.011) - 0.5) + 0.6 * (n2(p / px * 0.032 + 5.0) - 0.5), fogged);
  col += uPaperAmt * (speck * 0.05 + mo * 0.05) * mix(0.5, 1.0, fogged) * (0.4 + 0.6 * dot(uTint, vec3(0.3333)));
  oColor = vec4(col, uAlpha);
}
`,tc=16,nc=64;function rc(e,t=()=>{},n){let r=null,i=null,a=null,o=null,s=null,c={...e,tMap:{value:null},uSize:{value:1},uEye:{value:new R},uRight:{value:new R},uUp:{value:new R},uForward:{value:new R(0,-1,0)},uAlpha:{value:0}},l=new ht({glslVersion:Qe,vertexShader:Ts,fragmentShader:ec,uniforms:c,transparent:!0,depthTest:!1,depthWrite:!1}),u=new Pe;u.setAttribute(`position`,new _e(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let d=new W(u,l);d.frustumCulled=!1;let f=dn().add(d),p=new pt(-1,1,1,-1,0,1),m=(e,n,i)=>{let a=n*Xn(n);if(r&&r.image.width===a||(r?.dispose(),r=new Yt(new Uint8Array(e.buffer,e.byteOffset,e.byteLength),a,a,Ve,ge),r.minFilter=Et,r.magFilter=Rt,r.generateMipmaps=!0,r.anisotropy=4,i=null),r.clearUpdateRanges(),i){let e=Xn(n);for(let t=i[1]*e;t<i[3]*e;t++)r.addUpdateRange((t*a+i[0]*e)*4,(i[2]-i[0])*e*4)}r.needsUpdate=!0,t(r),c.tMap.value=r,c.uSize.value=n},h=(e=tc)=>a?!a.painter.step(e)||(m(a.painter.out,a.size,a.full?null:a.painter.rect),o=a.input,a=null,!1):!1,g=null,_=null,v=null,y=0,b=!1,x=null,S=(e,t)=>{let n=new Yt(t,e,e,Ve,ge);return n.minFilter=Et,n.magFilter=Rt,n.generateMipmaps=!0,n.anisotropy=4,n},C=e=>{b=!0,g.postMessage({id:++y,input:e})},w=()=>{let e=x,i=e.size*Xn(e.size);r&&r.image.width===i&&e.next!==0||r&&r.image.width===i||(r?.dispose(),r=S(i,null),r.source.dataReady=!1,r.mipmapsAutoUpdate=!1,r.needsUpdate=!0,t(r),c.tMap.value=null);let a=e.next,o=Math.min(i,a+nc),s=new Yt(new Uint8Array(e.px.buffer,e.px.byteOffset+a*i*4,(o-a)*i*4),i,o-a,Ve,ge);r.mipmapsAutoUpdate=o>=i,n(s,r,0,a),s.dispose(),e.next=o,o>=i&&(x=null,c.tMap.value=r,c.uSize.value=e.size)},T=e=>{if(b=!1,e.px&&e.rect){let t=Xn(e.size),i=e.size*t;if(e.full||!r||r.image.width!==i||x)e.full&&(x={px:e.px,size:e.size,next:0});else{let[i,a,o,s]=e.rect,c=(o-i)*t,l=(s-a)*t,u=new Yt(new Uint8Array(e.px.buffer,e.px.byteOffset,e.px.byteLength),c,l,Ve,ge);n(u,r,i*t,a*t),u.dispose()}}if(v){let e=v;v=null,C(e)}},E=()=>{if(g)return!0;if(!n||typeof Worker!=`function`)return!1;try{g=new Worker(new URL(`/littlecity-dev/assets/worldmap.worker-amCRD3iG.js`,``+import.meta.url),{type:`module`})}catch{return n=void 0,!1}return g.onmessage=e=>T(e.data),g.onerror=()=>{g?.terminate(),g=null,n=void 0,b=!1,x=null;let e=v??_;v=null,e&&D(e)},!0},D=e=>{let t=o&&s&&o.size===e.size?Jn(o,e):null;if(i=Kn(e,i),o&&s&&o.size===e.size&&!t){a=null;return}let n=e.size*Xn(e.size);s&&s.length===n*n*4||(s=new Uint8ClampedArray(n*n*4)),a={painter:Yn(i,s,t??void 0),size:e.size,full:!t,input:e}};return{scene:f,camera:p,uniforms:c,begin(e){E()?(_=e,b?v=e:C(e)):D(e)},step:h,busy(){return a!==null||b||v!==null||x!==null},stepFor(e){if(x)return w(),!0;if(g)return b||v!==null;let t=performance.now()+e,n=h(1);for(;n&&performance.now()<t;)n=h(1);return n},ready(){if(!c.tMap.value){if(x)for(;x;)w();else if(g&&_&&(r?.dispose(),r=null,D(_)),!r)for(;h(1<<20););}},dispose(){g?.terminate(),g=null,r?.dispose(),l.dispose(),u.dispose()}}}var ic=512;function ac(){let e=null,t=null,n=null,i=null,a=null,o=!1,s=0,c=null,l={eye:new R,right:new R,up:new R,forward:new R},u=new z,d=(e,t,n)=>{e.uEye.value.copy(l.eye),e.uRight.value.copy(l.right),e.uUp.value.copy(l.up),e.uForward.value.copy(l.forward),e.uAlpha.value=t,e.uCss.value=n},f=()=>{i&&c&&(i.read&&c.deleteSync(i.read),i.frame&&c.deleteSync(i.frame)),i=null},p=e=>{let t=c.clientWaitSync(e,0,0);return t===c.WAIT_FAILED?null:t!==c.TIMEOUT_EXPIRED};return{ask(e,n){t={a:e,done:n}},begin(t){if(!i)return;if(c??=t.getContext(),!i.frame){i.frame=c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0);return}let r=p(i.read),o=p(i.frame);if(r===null||o===null)return f();if(!r||!o)return;let s=i;if(f(),e!==s.target||!n||!a)return;c.bindBuffer(c.PIXEL_PACK_BUFFER,a),c.getBufferSubData(c.PIXEL_PACK_BUFFER,0,n,0,s.px*s.px*4),c.bindBuffer(c.PIXEL_PACK_BUFFER,null);let l=new ImageData(new Uint8ClampedArray(n.buffer,n.byteOffset,s.px*s.px*4).slice(),s.px,s.px);typeof createImageBitmap==`function`&&createImageBitmap(l).then(e=>s.done({...s.a,px:s.px,bitmap:e,flipped:!1}),()=>void 0)},step(f,p,m=!1){if(!t||i||o)return;let h=p.uniforms;if(!h.tMap?.value)return;let{a:g,done:_}=t;t=null,c??=f.getContext();let v=Math.max(16,Math.min(ic,Math.round(g.px)));e&&e.width===v||(e?.dispose(),e=new Se(v,v,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),n=new Uint8Array(v*v*4));let y=h.uEye.value,b=h.uRight.value,x=h.uUp.value,S=h.uForward.value;l.eye.copy(y),l.right.copy(b),l.up.copy(x),l.forward.copy(S);let C=h.uAlpha.value,w=h.uCss.value,T=g.span/2;y.set(g.x,r+40,g.z),b.set(T,0,0),x.set(0,0,T),S.set(0,-1,0),h.uAlpha.value=1,h.uCss.value=g.css;let E=f.getRenderTarget(),D=f.domElement;if(m&&typeof createImageBitmap==`function`&&D.width>=v&&D.height>=v){let e=f.getPixelRatio();f.getViewport(u),f.setRenderTarget(null),f.setViewport(0,0,v/e,v/e),f.render(p.scene,p.camera),f.setViewport(u),f.setRenderTarget(E),o=!0,createImageBitmap(D,0,D.height-v,v,v).then(e=>{o=!1,_({...g,px:v,bitmap:e,flipped:!0})},()=>{o=!1}),d(h,C,w);return}f.setRenderTarget(e),f.clear(!0,!1,!1),f.render(p.scene,p.camera);let O=v*v*4;a??=c.createBuffer(),c.bindBuffer(c.PIXEL_PACK_BUFFER,a),s!==O&&(c.bufferData(c.PIXEL_PACK_BUFFER,O,c.STREAM_READ),s=O),c.readPixels(0,0,v,v,c.RGBA,c.UNSIGNED_BYTE,0),c.bindBuffer(c.PIXEL_PACK_BUFFER,null),i={a:g,done:_,px:v,target:e,read:c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE,0),frame:null},f.setRenderTarget(E),d(h,C,w)},dispose(){f(),a&&c&&c.deleteBuffer(a),a=null,s=0,e?.dispose(),e=null,t=null}}}var oc=new ae({ink:`terrain`}).inkOf(`sea`),sc=4,cc=.8,lc=4,uc=8,dc=4,fc=2,pc=3e3,mc=.03,hc=2e3,gc=(()=>{let e=[.35,1,.6],t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t]})(),_c=new Set([`look`,`grade`,`wind`,`time`,`season`,`weather`,`season-look`]);function vc(){return JSON.stringify(f().filter(e=>!_c.has(e.name)).map(e=>[e.name,e.values]))}var yc=2/2**24*1.5,bc=8,xc=32,Sc=-3.2,Cc=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function wc(e,t){let[n,r,i]=te(t);e.set(n/255,r/255,i/255)}function Tc(e,t){let[n,r,i]=te(t);e.set(Cc(n/255),Cc(r/255),Cc(i/255))}var Ec=.3;function Dc(){let[e,t,n]=te(g.sea);return Zn.ramps.flatMap(r=>r.map(([r,i,a])=>new R(Cc((r+(e-r)*Ec)/255),Cc((i+(t-i)*Ec)/255),Cc((a+(n-a)*Ec)/255))))}function Oc(){let e=globalThis,t=e.matchMedia?.(`(pointer: coarse)`).matches??!1,n=Math.min(e.screen?.width??4e3,e.screen?.height??4e3)<700;return t&&n}function kc(e,o={}){let s=new fo({canvas:e,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:o.preserveDrawingBuffer??!1}),d=Oc(),f=o.pixelRatio!==void 0||o.ink===`full`||o.ink===`half`?(()=>{let e=o.pixelRatio??Math.min(globalThis.devicePixelRatio??1,2),t=o.ink===`half`;return[{pixelRatio:e,superSample:t||e>=1.5?1:2,halfInk:t}]})():mo(globalThis.devicePixelRatio??1),_=0,b=f[0].pixelRatio,x=f[0].superSample,S=f[0].halfInk;s.setPixelRatio(b),s.autoClear=!1,s.setClearColor(0,0),s.info.autoReset=!1,s.capabilities.getMaxAnisotropy(),globalThis.__lcRenderer=s;let C=Math.max(1,e.clientWidth||e.width||1),w=Math.max(1,e.clientHeight||e.height||1),T=o.packed??ks(s.getContext()),te=(()=>{let e=s.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`);return String((t&&e.getParameter(t.UNMASKED_RENDERER_WEBGL))??``)})(),re=(e,t,n)=>{let r=new Se(e,t,{count:2,type:ge,format:Ve,minFilter:ct,magFilter:ct,generateMipmaps:!1,depthBuffer:!T,stencilBuffer:!1,colorSpace:``}),i=new Te(e,t,n);if(r.textures[0].minFilter=r.textures[0].magFilter=Rt,!T)return r.depthTexture=i,{out:r,draw:r,depth:i};let a=new Se(e,t,{type:fe,format:be,internalFormat:`RGBA16UI`,minFilter:ct,magFilter:ct,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,colorSpace:``});return a.depthTexture=i,{out:r,draw:a,depth:i}},ie=e=>{e.depth.dispose(),e.out.dispose(),e.draw!==e.out&&e.draw.dispose()},se=re(4,4,ve),pe=se.out,me=pe.textures[0],ye=pe.textures[1],xe=e=>T?Ns(e):e,Ce=xe(ws),we=null,Ee=()=>we||(we=new Se(4,4,{type:ge,format:Ve,minFilter:Rt,magFilter:Rt,depthBuffer:!1,generateMipmaps:!1,colorSpace:``}),it.tInk.value=we.texture,we),De=Math.min(d||S?2048:4096,Math.ceil((d||S?512:1024)*Is().size/52/64)*64),Oe=new Se(De,De,{format:tt,type:ge,minFilter:ct,magFilter:ct,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});Oe.depthTexture=new Te(De,De,Math.max(y,c)>48?fe:ve);let ke=new Se(De/2,De/2,{type:ge,format:Ve,minFilter:Rt,magFilter:Rt,depthBuffer:!1,generateMipmaps:!1,colorSpace:``}),F=new Hs,I=-1,Ae=new Yt(F.data,256,F.rows,Ve,jt),L=!0,Ne=()=>{L=!1};Ae.onUpdate=Ne;let Fe=new Uint8Array(4096),B=new Yt(Fe,xc,xc,Ve,ge);B.minFilter=B.magFilter=Rt,B.wrapS=B.wrapT=_t;let Ie=new Uint8Array(131072);for(let e=0,t=625341585;e<Ie.length;e++)t=Math.imul(t^t>>>15,739982445),t=Math.imul(t^t>>>12,695872825),Ie[e]=(t^t>>>15)&255;let Le=new je(Ie,32,32,32);Le.format=Ve,Le.minFilter=Le.magFilter=Rt,Le.wrapS=Le.wrapT=Le.wrapR=Ft,Le.unpackAlignment=1,Le.needsUpdate=!0;let V=()=>({value:new R}),Re={tMist:{value:null},tMistOld:{value:null},uMistSize:{value:new vt(1,1)},uMistReveal:{value:new z},uMistTime:{value:0},uMistLamps:{value:Array.from({length:4},()=>new z)},uMistWonders:{value:yn.map(([e,t,n,r])=>new z(e,t,n,r))},uMistSky:{value:new z},uCloudLit:{value:new R(.98,.95,.89)},uCloudShade:{value:new R(.85,.84,.92)},uCloudRim:{value:new z(1,.96,.88,.55)},uSeaLights:{value:Array.from({length:4},()=>new z)},uSeaHeavy:{value:new vt},uSeaLamp:{value:0}},U={...Re,uSlots:{value:Ae},uWind:{value:B},uTime:{value:0},uSway:{value:0},uZStep:{value:yc},uZOrigin:V(),uZAxis:V(),uLight:{value:new R(...gc)},uPx:{value:1},uCss:{value:1},uCamRight:V(),uCamUp:V(),uPencil:{value:1},uHatch:{value:0},uHatchSpacing:{value:5},uGlow:{value:0},uInk:V(),uSand:V(),uDirt:V(),uSea:V(),uSeaDeep:V(),uShallow:V(),uFoam:V(),uSeaKeep:{value:new R(1,1,1)},uSeaY:{value:r},tSeaDepth:{value:null},uSeaDepth:{value:new vt(0,0)},uSeaRamp:{value:Dc()},uSeaBands:{value:new z(...Zn.bands.slice(1,5))},uSeaBand6:{value:Zn.bands[5]},uSeaSwirl:{value:Array.from({length:4},()=>new z)},uSeaRough:{value:Array.from({length:4},()=>new z)},uStorm:{value:Array.from({length:6},()=>new z)},uSlab:{value:$t.slabRadius},uWhite:V(),uTimber:V(),uLamp:V(),uFlowerA:V(),uFlowerB:V(),uFlowerC:V(),tHeight:{value:Oe.depthTexture},tShade:{value:ke.texture},uMap:{value:new z(Is().x0,Is().z0,1/Is().size,Is().top)},uMapRange:{value:Is().range},uMapHalf:{value:y/2},uGround:{value:0},uSlope:{value:1.25},uCast:{value:.5},uSeasonOn:{value:0},uBulbCss:{value:1},uSeason:{value:new z(0,1,0,0)},uTrees:{value:new z},uSnow:{value:new z},uWet:{value:new z},uLeafRef:V(),uGrassRef:V(),uSpringGreen:V(),uSpringMix:{value:0},uAutumnGrass:V(),uAutumnGrassMix:{value:0},uLeafA:V(),uLeafB:V(),uLeafC:V(),uLeafD:V(),uFrost:V(),uSnowCol:V(),uSnowShade:V(),uSnowEdge:{value:0},uWetTint:V(),uIce:V(),uTwig:V(),uBlossomA:V(),uBlossomB:V(),uFocal:{value:1},uClip:{value:new vt(.01,100)},tDepth:{value:se.depth},uCanvas:{value:new vt(1,1)},uTint:V(),uLift:V(),uStar:V(),uMagic:V(),uRed:V()},ze=Math.max(y,c)>48,Be=new ht({glslVersion:Qe,...ze?{defines:{SEA_DEPTH:1,SEA_STORM:1}}:{},vertexShader:Cs,fragmentShader:Ce,uniforms:U}),He=new ht({glslVersion:Qe,defines:{BARE:1,...ze?{SEA_DEPTH:1,SEA_STORM:1}:{}},vertexShader:Cs,fragmentShader:Ce,uniforms:U}),Ue=new ht({glslVersion:Qe,defines:{EDGECUT:1,...ze?{SEA_FLOAT:1,SEA_STORM:1}:{}},vertexShader:Cs,fragmentShader:Ce,uniforms:U}),We=new ht({glslVersion:Qe,defines:{EDGECUT:1,CAP:1},vertexShader:Cs,fragmentShader:Ce,uniforms:U,side:1}),Ge=!1,Ke=0,qe=new ht({glslVersion:Qe,defines:{OVERLAY:1},vertexShader:Cs,fragmentShader:ws,uniforms:U,transparent:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,depthTest:!0,depthWrite:!0}),Je=new ht({glslVersion:Qe,vertexShader:Ls,fragmentShader:Rs,uniforms:{uSlots:U.uSlots,uMap:U.uMap,uMapRange:U.uMapRange,uBare:{value:0}},side:2,colorWrite:!1}),Ye=Math.hypot(gc[0],gc[2]),Xe=new ht({glslVersion:Qe,vertexShader:Ts,fragmentShader:zs,uniforms:{tHeight:U.tHeight,uMap:U.uMap,uMapRange:U.uMapRange,uToLight:{value:new vt(gc[0]/Ye,gc[2]/Ye)}},depthTest:!1,depthWrite:!1}),Ze=new ht({glslVersion:Qe,defines:{GHOST:1},vertexShader:Cs,fragmentShader:ws,uniforms:U,blending:0}),et={uPaper:V(),uInk:V(),uEye:V(),uRight:V(),uUp:V(),uForward:V(),uSlab:{value:new z(y/2,c/2,y/2,c/2)},uShadowY:{value:Sc},uShadow:{value:0}},nt=new ht({glslVersion:Qe,vertexShader:Ts,fragmentShader:xe(Es),uniforms:et,depthTest:!1,depthWrite:!1}),it={tColor:{value:me},tId:{value:ye},tDepth:{value:se.depth},tNoise:{value:Le},tInk:{value:null},uOut:{value:new vt(1,1)},uPR:{value:1},uOrigin:{value:new vt},uTime:{value:0},uEye:V(),uRight:V(),uUp:V(),uForward:V(),uNear:{value:70},uCss:{value:1},uThick:{value:1.5},uInner:{value:1},uDepthRange:{value:260},uDepthT:{value:.07},uWeights:V(),uWobble:{value:1},uBoil:{value:0},uPaperAmt:{value:1},uInk:V(),uTint:V(),uLift:V(),uSat:{value:1},uShadeTint:V(),uLightView:V(),uChroma:{value:1},uContrast:{value:1},uLampWarm:V(),uStar:V(),uGlow:{value:0},uStars:{value:0},uHalo:{value:0},uFestive:{value:0},uFog:{value:0},uFogCol:V(),uFogY:{value:r},...Re,uMistCol:{value:(e=>(wc(e,g.paper),e.multiply(new R(.88,.895,.915))))(V().value)},uLampCol:{value:new R(1,.86,.6)},uMistSnow:{value:0},uStormSea:{value:new R(Math.floor(oc/256)/255,oc%256/255,0)},uWarmAt:{value:Array.from({length:2},()=>new z)},uWarmCol:{value:Array.from({length:2},()=>new z)},uLeaf:{value:new R(1,1,1)},uFocal:{value:1},uInkW:{value:new z},uInkPx:{value:new vt},uMoon:{value:new R(.45,.42,-.79).normalize()},uFlat:{value:0},uHaze:{value:new z},uHazeAt:{value:new vt(500,1500)}},at=e=>new ht({glslVersion:Qe,defines:e,vertexShader:Ts,fragmentShader:Os,uniforms:it,depthTest:!1,depthWrite:!1}),G=null,st=null,ut=null,gt=e=>{if(!xt||xt.bytes.length!==e.bytes.length)return!1;let t=Tn(e.size,xt.bytes,e.bytes);return t!==null&&!t.clear},yt=e=>{if(!ut||!G||!xt)return;let t=G.image.data,n=xt.field,r=G.image.width,i=Math.max(1,Math.round(255*Math.min(.1,e)/wn)),[a,o,s,c]=ut,l=!1;G.clearUpdateRanges();for(let e=o;e<c;e++){let o=!1;for(let c=a;c<s;c++){let a=(e*r+c)*4+1,s=n[a]-t[a];s!==0&&(t[a]+=Math.max(-i,Math.min(i,s)),o=!0,t[a]!==n[a]&&(l=!0))}o&&G.addUpdateRange((e*r+a)*4,(s-a)*4)}G.needsUpdate=!0,l||(ut=null)},xt=null,St=null,Ct=null,Et=-1,Dt=null,kt={key:[],now:[],drift:[0,0],seconds:0,quiet:0,drawn:!1},At=null,q=null,Mt=[],Nt=null,zt=[0,0],Vt=[],Ht=()=>{let e=Re.uMistLamps.value,t=[...Wt?[{x:Wt.x,z:Wt.z,reach:Math.max(bn,9)}]:[],...Vt];e.forEach((e,n)=>{let r=t[n];r?e.set(r.x,r.z,r.reach,1):e.set(0,0,0,0)})},Wt=null,Gt=Math.max(y,c)>48,Xt=()=>({...S?{INK_TEX:1}:x>1?{FINE_DEPTH:1}:{},...G?{LIGHT_MIST:1}:Gt?{INK_AWAY:1}:{}}),Zt=at(Xt()),Qt={...it,uOut:{value:new vt(1,1)},uPR:{value:1}},xn=new ht({glslVersion:Qe,defines:{INK_ONLY:1},vertexShader:Ts,fragmentShader:Os,uniforms:Qt,depthTest:!1,depthWrite:!1}),Cn=ms({tHeight:U.tHeight,tDepth:U.tDepth,uMap:U.uMap,uMapRange:U.uMapRange,uZOrigin:U.uZOrigin,uZAxis:U.uZAxis,uCanvas:U.uCanvas,uFocal:U.uFocal,uClip:U.uClip},d,b),Dn=null,On={...it,tColor:{value:null},tId:{value:null},tDepth:{value:null}},jn=new ht({glslVersion:Qe,defines:{GHOST:1},vertexShader:Ts,fragmentShader:Os,uniforms:On,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205}),Nn=()=>{let e=Math.max(1,Math.round(C*b)),t=Math.max(1,Math.round(w*b));return Dn?(Dn.width!==e||Dn.height!==t)&&Dn.setSize(e,t):(Dn=new Se(e,t,{count:2,type:ge,format:Ve,minFilter:ct,magFilter:ct,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,colorSpace:``}),Dn.depthTexture=new Te(e,t,ve),Dn.textures[0].minFilter=Dn.textures[0].magFilter=Rt,On.tColor.value=Dn.textures[0],On.tId.value=Dn.textures[1],On.tDepth.value=Dn.depthTexture),Dn},Kn={uPaper:et.uPaper,uInk:et.uInk,uSeaWash:V(),uEye:V(),uRight:V(),uUp:V(),uForward:V(),uSlab:et.uSlab,uSeaY:{value:r},uPxAngle:{value:.001},uFlat:{value:0},uShadowY:et.uShadowY,uShadow:et.uShadow},qn=null,Jn=s.extensions.has(`EXT_clip_control`),Yn=Jn?3*2**-23:yc,Xn=null,$n=()=>Xn??=re(pe.width,pe.height,Jn?jt:ve),er=()=>{if(qn)return qn;let e=(e,t,n={})=>{let r=e.clone();return r.uniforms=t??e.uniforms,r.defines={...e.defines,PERSP:1,...Jn?{REVZ:1}:{},...n},r};return qn={surface:e(Be),bare:e(He),movers:e(Ue,void 0,{NEAR_FADE:1}),cap:e(We,void 0,{NEAR_FADE:1}),overlay:e(qe),sky:new ht({glslVersion:Qe,vertexShader:Ts,fragmentShader:xe(Ds),uniforms:Kn,depthTest:!1,depthWrite:!1}),composite:e(Zt),ink:e(xn,Qt)},qn},tr=null,nr=null,rr=!1,ir=null,ar=`orbit`,or=new dt(60,1,.01,100);or.matrixAutoUpdate=!1;let J=new Pe;J.setAttribute(`position`,new _e(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let Y=e=>{let t=new W(J,e);return t.frustumCulled=!1,t.matrixAutoUpdate=!1,t},sr=dn(),cr=dn(),lr=Y(nt);lr.renderOrder=-1,sr.add(lr);let ur=dn(),dr=Y(Zt);ur.add(dr);let fr=Y(xn),pr=dn().add(fr),mr=dn().add(Y(Xe)),hr={tPacked:{value:se.draw.texture}},gr=T?new ht({glslVersion:Qe,vertexShader:Ts,fragmentShader:Ps,uniforms:hr,depthTest:!1,depthWrite:!1}):null,_r=gr?dn().add(Y(gr)):null,vr=Math.max(40,Math.max(y,c)/2+16),yr=new pt(-vr,vr,vr,-vr,1,120);yr.position.set(y/2,80,c/2),yr.up.set(0,0,-1),yr.lookAt(y/2,0,c/2),yr.updateMatrixWorld(!0);let br=!0,xr=!1,Sr=0,Cr=new pt(-1,1,1,-1,0,1),wr=new pt(-1,1,1,-1,70,330);wr.matrixAutoUpdate=!1;let Tr=new Map,Er=s.getContext(),Dr=(e,t=Be)=>{let n=new is(t,qe,e,typeof Er.copyBufferSubData==`function`?Er:null);return sr.add(n.mesh),cr.add(n.overlay),n};for(let e of i())Tr.set(`${e.cx}:${e.cz}`,Dr(!0));let Or=Dr(!1),kr=Dr(!1,Ue),Ar=Dr(!1,Ue),jr=[kr,Ar],Mr=jr.map(e=>{let t=e.addView(We);return t.renderOrder=1,sr.add(t),t}),Nr=(e,t,n,r)=>{let[i,a]=Vo(n)?[Ar,kr]:[kr,Ar];a.pool.remove(e),i.pool.put(e,t,n,r)},Pr=e=>{for(let t of jr)t.pool.remove(e)},Fr=(e,t)=>{t.mover?Pr(`i:${e}`):Or.pool.remove(`i:${e}`)},Ir=dn().add(Or.addView(Ze)),Lr=dn().add(Y(jn)),Rr=[...Tr.values(),Or,...jr];e.addEventListener(`webglcontextrestored`,()=>{for(let e of Rr)e.restored()});let zr=Math.max(y,c)>48&&globalThis.__lcWhole!==!0,Br=new Set,Vr=i(),Hr=new Map(Vr.map(e=>[Ln(e),e])),Ur=new Set,Wr=null,Gr=new Map,Kr=new Map,qr=new Map,Jr={terrain:null,by:new Map},Yr=new Set,Xr=new Set,Zr=new Map,Qr=null,$r={in:0,back:0,snap:0,jumps:0};if(zr)for(let e of Tr.values())e.held=!0;let ei=e=>{let[t,n]=e.split(`:`).map(Number);return`${Math.floor(t/sc)}:${Math.floor(n/sc)}`},ti=e=>{let t=ei(e),n=Gr.get(t);return n||(n=Dr(!0),Gr.set(t,n),Rr.push(n),sa(n)),n},ni=e=>{let t=Gr.get(ei(e));t&&(t.pool.remove(`f:s:${e}`),t.pool.remove(`f:t:${e}`),t.pool.entries.size===0&&t.pool.release())},ri=new Map,ii=new Set,ai=new Fo(4),oi=new Map,si=!1,ci=mt.map((e,t)=>{let n=Math.ceil(y/e.size),r=Math.ceil(c/e.size),i=[];for(let a=0;a<r;a++)for(let r=0;r<n;r++){let n=r*e.size,o=a*e.size,s=[];for(let t=Math.floor(o/16);t*16<Math.min(c,o+e.size);t++)for(let r=Math.floor(n/16);r*16<Math.min(y,n+e.size);r++)s.push(`${r}:${t}`);i.push({key:`${t}:${r}:${a}`,li:t,x0:n,z0:o,chunks:s})}return i}),li=e=>{let t=u(h(),e.chunks.length);for(let n of e.chunks){if(Ur.has(n)||Xr.has(n))return 0;let e=Kr.get(n);if(e===void 0)return 0;t=u(t,e)}return t||1},ui=(e,t,n)=>{let r=new Set,i=[];for(let t of e.chunks)for(let e of Zr.get(t)??[])r.has(e.id)||(r.add(e.id),i.push(e));let a=Pt(n.terrain,e.x0,e.z0,mt[e.li],i,e.chunks.map(e=>Hr.get(e))),o=ri.get(e.key);if(!o){let t=Dr(!0);Rr.push(t),sa(t),o={pool:t,hash:0},ri.set(e.key,o)}o.pool.pool.put(`t:l:${e.key}`,t,a.land,0),o.pool.pool.put(`t:s:${e.key}`,t,a.pieces,0),o.pool.coarse=!0,o.hash=t},di=e=>{let t=tr&&zr&&e?tr.eye:null;if(!t){if(si){si=!1;for(let e of Gr.values())e.coarse=!1;for(let e of ri.values())e.pool.coarse=!0;ii.clear()}return}si=!0;let n=t[0],i=Math.max(0,t[1]-r),a=t[2],o=(e,t,r)=>{let o=Math.max(e-n,0,n-(e+r)),s=Math.max(t-a,0,a-(t+r));return Math.hypot(o,s,i)},s=new Set,c=[],l=new Set;for(let e=mt.length-1;e>=0;e--){let t=mt[e];for(let n of ci[e]){let e=ri.get(n.key),r=o(n.x0,n.z0,t.size);if(!(r>=t.from*(ii.has(n.key)?.9:1)&&!s.has(`c:${n.chunks[0]}`))){e&&(e.pool.coarse=!0);continue}let i=li(n);if(i===0||e&&e.hash===i||c.push({t:n,hash:i,d:r}),e&&e.hash!==0&&i!==0){e.pool.coarse=!1,l.add(n.key);for(let e of n.chunks)s.add(`c:${e}`)}}}ii.clear();for(let e of l)ii.add(e);for(let[e,t]of Gr){let n=oi.get(e);if(n===void 0){let[t,r]=e.split(`:`).map(Number);oi.set(e,n=`c:${t*sc}:${r*sc}`)}t.coarse=s.has(n)}if(c.length===0||!e)return;let u=ai.budget();if(u<=0)return;let d=performance.now();c.sort((e,t)=>e.d-t.d);for(let{t,hash:n}of c)if(ui(t,n,e),performance.now()-d>=u)break};globalThis.__lcMovers=kr.pool;let fi=(e,t)=>`${Math.floor(e/16)}:${Math.floor(t/16)}`,pi=Ys(Or.pool,F,(e,t)=>on(e,t).build()),mi=new Map,hi=new Map,gi=new Map,_i=new Map,vi=new Map,X=null,yi=null,bi=null,xi=e=>{if(!e||e===yi)return;let t=Math.round(Math.sqrt(e.length));if(t*t!==e.length||t%2)return;yi=e;let n=t/2,r=new Uint8Array(n*n*2);for(let i=0;i<n;i++)for(let a=0;a<n;a++){let o=0;for(let n=0;n<2;n++)for(let r=0;r<2;r++)o+=e[a*2+r+(i*2+n)*t];let s=(a+i*n)*2;r[s]=Math.round(o/4),r[s+1]=Math.round((Gn((a+.5)*2,(i+.5)*2)*.5+.5)*255)}bi?.dispose(),bi=new Yt(r,n,n,Tt,ge),bi.magFilter=bi.minFilter=Rt,bi.wrapS=bi.wrapT=_t,bi.needsUpdate=!0,U.tSeaDepth.value=bi,U.uSeaDepth.value.set(1/t,1)},Si=null,Ci=null,wi=new Map,Ti=null,Ei=h(),Di=vc(),Oi=0,ki={generators:0,layers:0,parts:0,view:0,structures:0,vertices:0},Ai={...ki},ji=()=>(ki.generators=ki.layers=ki.parts=ki.structures=ki.vertices=0,performance.now()),Mi=e=>{Oi=performance.now()-e,ki.view=Math.max(0,Oi-ki.generators-ki.layers-ki.parts),Ai={...ki}},Ni=new Set,Pi=new Fo(10),Fi=new Fo(5),Ii=new Fo(6),Li=new Fo(1),Ri=new Fo(3),zi=new Map,Bi=0,Vi=!1,Hi=new Map,Ui=`waiting`,Wi=!1,Gi=-1,Ki=0,qi=[],Ji=[],Yi=()=>C/w,Xi=()=>null,Z=bt({yaw:45,pitch:35,zoom:1.6,target:[y/2,1,c/2]},Yi()),Zi=Z,Q=Ot(Zi,C,w),Qi=null,$i=0,ea=()=>G!==null&&y>48,ta=j,na=null,ra=.4,ia=e=>ea()&&ta.k>0?k(e,E(ta.k)):e,aa=()=>{Q=Ot(ia(Zi),C,w),wr.left=-Q.halfW,wr.right=Q.halfW,wr.top=Q.halfH,wr.bottom=-Q.halfH,y>48?($i=Ut(ia(Zi),C,w),wr.near=200-$i,wr.far=200+$i):$i!==0&&($i=0,wr.near=70,wr.far=330),wr.updateProjectionMatrix();let{right:e,up:t,forward:n,eye:r}=Q;wr.matrix.set(e[0],t[0],-n[0],r[0],e[1],t[1],-n[1],r[1],e[2],t[2],-n[2],r[2],0,0,0,1),wr.matrixWorldNeedsUpdate=!0,wr.updateMatrixWorld(!0)},oa=()=>{if(!tr){ir=null;return}let e=ir=wt(tr,C,w,Math.max(y,c)>48);or.fov=Math.atan(e.tanY)*2*180/Math.PI,or.aspect=C/w,or.near=e.near,or.far=e.far,or.updateProjectionMatrix();let{right:t,up:n,forward:r,eye:i}=e;or.matrix.set(t[0],n[0],-r[0],i[0],t[1],n[1],-r[1],i[1],t[2],n[2],-r[2],i[2],0,0,0,1),or.matrixWorldNeedsUpdate=!0,or.updateMatrixWorld(!0)},sa=(e,t=ar===`fly`?er():null)=>{e.mesh.material=e===kr||e===Ar?t?.movers??Ue:Ge?t?.bare??He:t?.surface??Be,e.overlay.material=t?.overlay??qe},ca=()=>{let e=ar===`fly`?er():null;for(let t of Rr)sa(t,e);for(let t of Mr)t.material=e?.cap??We;lr.material=e?.sky??nt,dr.material=e?.composite??Zt,fr.material=e?.ink??xn,Cn.perspective(e?{PERSP:1,...Jn?{REVZ:1}:{}}:null)},la=e=>{if(ar===e)return;ar=e,ca();let t=e===`fly`?$n():se;it.tColor.value=t.out.textures[0],it.tId.value=t.out.textures[1],it.tDepth.value=t.depth,U.tDepth.value=t.depth},ua=()=>{let e=Math.max(1,Math.round(C*b)),t=Math.max(1,Math.round(w*b)),n=Math.max(1,Math.round(e*x)),r=Math.max(1,Math.round(t*x));for(let e of Xn?[se,Xn]:[se])e.out.setSize(n,r),e.draw!==e.out&&e.draw.setSize(n,r);S&&Ee().setSize(Math.max(1,e>>1),Math.max(1,t>>1))},da=e=>{let t=e.halfInk!==S||e.superSample>1!=x>1;b=e.pixelRatio,x=e.superSample,S=e.halfInk,s.setPixelRatio(b),s.setSize(C,w,!1),ua(),t&&(Zt.defines=Xt(),Zt.needsUpdate=!0,qn&&(qn.composite.defines={...Zt.defines,PERSP:1,...Jn?{REVZ:1}:{}},qn.composite.needsUpdate=!0))},fa=()=>{pi.clear();for(let e of Tr.values())e.pool.clear(),e.held=zr;for(let e of Gr.values())e.pool.release();for(let e of ri.values())e.pool.pool.release(),e.hash=0,e.pool.coarse=!0;ii.clear(),Ur.clear(),Kr.clear(),qr.clear(),Wr=null,Qr=null;for(let e of mi.values())e.alive=!1,F.release(e.slot);mi.clear(),zi.clear(),hi.clear(),_i.clear(),vi.clear();for(let[e,t]of gi)Fr(e,t),F.release(t.slot);gi.clear(),Hi.clear(),wi.clear(),Ci=null},pa=()=>{for(let e of mi.values())e.hash=NaN;for(let e of hi.values())e.hash=NaN;for(let e of gi.values())e.hash=NaN;zi.clear(),_i.clear(),vi.clear()},ma=()=>{if(h()===Ei)return!1;Ei=h();let e=vc();return e!==Di&&(Di=e,!0)},ha=e=>{let t=e.cells[0]??e.edges[0]>>1;return fi(n(t),a(t))},ga=(e,t)=>{let{generators:n,parts:r}=Ti;zi.delete(e.id);let i=performance.now(),a=n.build(e,t,r);return ki.generators+=performance.now()-i,va(e,a)},_a=(e,t,n)=>{if(!zr)return ga(e,t);let{generators:r,parts:i}=Ti,a=zi.get(e.id);a&&a.hash===e.hash||zi.set(e.id,a={hash:e.hash,it:r.steps(e,t,i),ms:0});let o=performance.now();if(!a.out){let t=a.it.next();for(;!t.done&&performance.now()<n;)t=a.it.next();let r=performance.now()-o;if(ki.generators+=r,a.ms+=r,!t.done)return null;if(t.value.mesh.position.length/3<=32768)return zi.delete(e.id),a.ms>12&&Br.add(e.id),va(e,t.value);if(a.out=t.value,a.packing=Ko(t.value.mesh),performance.now()>=n)return null}let s=a.packing.next();for(;!s.done&&performance.now()<n;)s=a.packing.next();return a.ms+=performance.now()-o,s.done?(zi.delete(e.id),a.ms>12&&Br.add(e.id),va(e,a.out,s.value)):null},va=(e,t,n)=>{let r=mi.get(e.id);ki.structures++,ki.vertices+=t.mesh.position.length/3;let i=ha(e);r&&r.chunk!==i&&Tr.get(r.chunk).pool.remove(`s:${e.id}`);let a=Tr.get(i).pool;n?a.putPacked(`s:${e.id}`,e.hash,n,r?.slot??0):a.put(`s:${e.id}`,e.hash,t.mesh,r?.slot??0);let o=!r||!Co(r.anchors,t.anchors);return so(r?.anchors,t.anchors),r?(r.hash=e.hash,r.chunk=i,r.anchors=t.anchors,r.cells=e.cells,r.edges=e.edges):mi.set(e.id,{hash:e.hash,chunk:i,anchors:t.anchors,cells:e.cells,edges:e.edges,slot:0,lifts:0,alive:!0}),zr&&!Ca(i)&&wa(t),o},ya=(e,t=!1,n=!0)=>{let r=en(e);Ti&&r.generators===Ti.generators&&r.parts===Ti.parts||(fa(),Ti=r),ma()&&(pa(),t=!1);for(let[t,n]of mi)e.structures.has(t)||xa(t,n);if(zr){Zr=new Map,Xr.clear();for(let t of e.structures.values()){let e=ha(t),n=Zr.get(e);n||Zr.set(e,n=[]),n.push(t),t.cells.length>=150&&Xr.add(e)}}let i=new Map;for(let n of e.structures.values()){let r=mi.get(n.id);if(!(r&&r.hash===n.hash)){if(zr){let e=ha(n),t=n.cells.length>=150;if(!Ur.has(e)&&!t){r&&xa(n.id,r);continue}if(!r&&!t&&Wr&&Ln(Wr.chunk)===e)continue}(t===!0||t===`waiting`&&Ni.has(n.id))&&r&&So(r.cells,n.cells)&&So(r.edges,n.edges)||t===!0&&zr&&!r?i.set(n.id,n):ga(n,e)}}let a=xo(Ni,[...i.keys()]),o=t===!0&&n?zr?Ii.budget():6:0;Ni=new Set(o>0?To(a,(t,n)=>_a(i.get(t),e,n)!==null,o):a);for(let t of Vr)(!zr||Ur.has(Ln(t)))&&Sa(t,e);if(zr){let n=Ta!==null&&Kr.size===0&&t!==!0,[r,i]=n?Na():[0,0],a=[];for(let o of Vr){if(Ur.has(Ln(o))&&Wr?.chunk!==o)continue;let s=n?Vn(o,r,i):0;n&&s>Ta?a.push([o,s]):Oa(o,e,t!==!0&&!Ea.has(Ln(o)))}if(a.length){a.sort((e,t)=>e[1]-t[1]);for(let[t]of a)Oa(t,e,!1)}ba()}},ba=()=>{for(let e of Yr)e.pool.fit();Yr.clear()},xa=(e,t)=>{Br.delete(e),Tr.get(t.chunk).pool.remove(`s:${e}`),t.alive=!1,F.release(t.slot),so(t.anchors,{}),mi.delete(e),zi.delete(e),Ni.delete(e)},Sa=(e,t)=>{let{generators:n,parts:r}=Ti,i=Ln(e),a=Wr&&Wr.chunk===e&&Wr.terrain!==null&&!hi.has(`l:terrain:${i}`)?Wr.terrain:null;for(let o of n.layers()){if(a!==null&&o===tn&&o.hash(e,t)===a)continue;let n=`l:${o.layer}:${i}`,s=performance.now(),c=o.hash(e,t),l=hi.get(n),u=l&&l.hash===c?null:o.build(e,t,r);if(ki.layers+=performance.now()-s,!u)continue;ki.vertices+=u.mesh.position.length/3;let d=Tr.get(i).pool;d.put(n,c,u.mesh,0),so(l?.anchors,u.anchors),hi.set(n,{hash:c,anchors:u.anchors});for(let e=0;e<16;e++)hi.delete(`l:${o.layer}#${e}:${i}`)&&d.remove(`l:${o.layer}#${e}:${i}`)}},Ca=e=>Ur.has(e)&&(!Wr||Ln(Wr.chunk)!==e),wa=e=>{for(let t in e.anchors)wi.delete(t)},Ta=null,Ea=new Map,Da=()=>{if(Ea.size===0||!X)return;let e=Ri.budget();if(e<=0)return;let t=performance.now();for(let[n,r]of Ea)if(Ea.delete(n),Ur.has(n)&&Wr?.chunk!==r||Oa(r,X),performance.now()-t>=e)break;ba()},Oa=(e,t,n=!0)=>{let r=Ln(e),i=Zr.get(r)??[];Jr.terrain!==t.terrain&&(Jr.terrain=t.terrain,Jr.by.clear());let a=Jr.by.get(r);a===void 0&&Jr.by.set(r,a=Fn(e,t.terrain));let o=h(),s=Hn(e,i,t.terrain,o,a),c=u(o,a);if(!n)(Kr.get(r)!==s||qr.get(r)!==c)&&Ea.set(r,e);else{if(Ea.delete(r),Kr.get(r)!==s){Kr.set(r,s);let e=ti(r);e.pool.put(`f:s:${r}`,s,In(i,t.terrain),0),Yr.add(e)}if(qr.get(r)!==c){qr.set(r,c);let n=ti(r);n.pool.put(`f:t:${r}`,c,Rn(e,t.terrain),0),Yr.add(n)}}},ka=(e,t)=>{let n=Ln(e),r=Tr.get(n);$r.back++;for(let[e,t]of mi)t.chunk===n&&(Br.has(e)||t.cells.length>=150?wa(t):xa(e,t));let i=`:${n}`;for(let[e,t]of hi)e.endsWith(i)&&(so(t.anchors,{}),hi.delete(e),r.pool.remove(e));r.pool.entries.size===0&&r.pool.release(),r.held=!0,an(e),Ur.delete(n),Wr?.chunk===e&&(Wr=null),Oa(e,t)},Aa=e=>(Zr.get(e)??[]).filter(e=>mi.get(e.id)?.hash!==e.hash).map(e=>e.id),ja=(e,t)=>{let n=Ln(e);Ur.add(n),$r.in++,Tr.get(n).held=!0;let r=[],i=Ti.generators.layers().find(e=>e===tn),a=`l:terrain:${n}`,o=null;if(i&&!hi.has(a)){o=i.hash(e,t);let s=Math.ceil((e.z1-e.z0+1)/16);for(let i=0;i<16;i++){let o=e.z0+i*s,c=Math.min(e.z1,o+s-1);r.push(()=>{if(hi.has(a)||o>c)return;let r=`l:terrain#${i}:${n}`;Tr.get(n).pool.put(r,0,rn(e,t,o,c),0),hi.set(r,{hash:0,anchors:{}})})}let c=o;r.push(()=>{hi.has(a)||hi.set(a,{hash:c,anchors:{}})})}r.push(()=>Sa(e,X??t)),Wr={chunk:e,tasks:r,queue:Aa(n),terrain:o}},Ma=(e,t)=>{let n=Wr,r=Ln(n.chunk),i=performance.now();if(n.tasks.length>0&&(n.tasks=wo(n.tasks,e=>e(),t),n.tasks.length>0||performance.now()-i>=t)||(n.queue=To(n.queue,(t,n)=>{let i=e.structures.get(t);return!i||ha(i)!==r||mi.get(t)?.hash===i.hash||_a(i,e,n)!==null},t-(performance.now()-i)),n.queue.length>0)||(n.queue=Aa(r),n.queue.length>0))return!1;Wr=null;for(let e of mi.values())if(e.chunk===r)for(let t in e.anchors)wi.set(t,e.anchors[t]);return Tr.get(r).held=!1,Tr.get(r).pool.fit(),ni(r),Kr.delete(r),qr.delete(r),Ea.delete(r),!0},Na=()=>{if(tr){let e=tr.stream??zn(tr.eye,tr.yaw);return[e[0],e[1]]}return[Zi.target[0],Zi.target[2]]},Pa=()=>Pn({eye:tr!==null,streaming:zr,zoom:Zi.zoom,sinceMoved:performance.now()-Fa}),Fa=-1/0,Ia=null,La=(e,t)=>{(!Ia||Math.hypot(e-Ia[0],t-Ia[1])>=1)&&(Ia&&(Fa=performance.now()),Ia=[e,t])},Ra=()=>tr?(tr.stream??zn(tr.eye,tr.yaw))[2]:0,za=null,Ba=(e,t)=>{let r=e.sockets.get(t);if(!r)return null;let i=r.structure===void 0?void 0:e.shape.structures.get(r.structure);return i?ha(i):fi(n(r.cell),a(r.cell))},Va=(e,t)=>t?`socket`in t?Ba(e,t.socket):`cell`in t?fi(n(t.cell),a(t.cell)):Ba(e,t.from):null,Ha=(e,t)=>{let n=e.by.get(t);return n||e.by.set(t,n={props:[],actors:[],sockets:[]}),n},Ua=(e,t)=>{for(let n of t.sockets){let t=Ba(e,n.id);t&&Ha(e,t).sockets.push(n.id)}for(let n of t.props){let t=Va(e,n.at);t&&Ha(e,t).props.push(n)}for(let n of t.actors){let t=Va(e,n.at);t&&Ha(e,t).actors.push(n)}},Wa=e=>{if(X&&Si){if(!za||za.shape!==X||za.dressing!==Si){let e=new Map;for(let t of X.sockets)e.set(t.id,t);for(let t of Si.sockets)e.set(t.id,t);za={shape:X,dressing:Si,by:new Map,sockets:e},Ua(za,{sockets:[...e.values()],props:Si.props,actors:Si.actors})}return za.by.get(e)}},Ga=(e,t)=>{let n=za;if(!n||n.shape!==X||n.dressing!==t.from)return;let r=new Set,i=new Set,a=new Set;for(let e of t.dropped){for(let t of e.sockets){let e=Ba(n,t.id);e&&a.add(e),i.add(t.id)}for(let t of[...e.props,...e.actors]){let e=Va(n,t.at);e&&a.add(e),r.add(t)}}for(let e of a){let t=n.by.get(e);t&&(t.props=t.props.filter(e=>!r.has(e)),t.actors=t.actors.filter(e=>!r.has(e)),t.sockets=t.sockets.filter(e=>!i.has(e)))}for(let e of i)n.sockets.delete(e);let o=i.size>0?X.sockets.filter(e=>i.has(e.id)):[];for(let e of o)n.sockets.set(e.id,e);Ua(n,{sockets:o,props:[],actors:[]});for(let e of t.added)for(let t of e.sockets)n.sockets.set(t.id,t);for(let e of t.added)Ua(n,e);n.dressing=e},Ka=new Map,qa=0,Ja=0,Ya=0,Xa=null,Za=e=>{if(Xa){let e=Xa.next();e.done&&(e.value&&qa++,Xa=null)}else if(!(e-Ya<250)){Ya=e,Ja++;for(let t of Tr.values()){let n=t.pool;if(n.capacity===0)continue;let r=Ka.get(t);if(!r||r.edits!==n.edits){Ka.set(t,{edits:n.edits,at:e});continue}let i=n.count-n.garbage;if(!(e-r.at<pc||n.capacity-i<=i*mc)){r.at=e,Xa=n.fitSteps(mc);return}}}},Qa=!1,$a=0,eo=()=>ea()&&!tr&&(ta.on||ta.k>0),to=()=>eo()?ta.on?Qr??Na():[Z.target[0],Z.target[2]]:Na(),no=e=>{let t=eo();if(t&&ta.on){if(Wr){let t=Ln(Wr.chunk);Ma(e,Fi.budget(performance.now()))&&ro([t])}Da();return}let[n,r]=to(),i=!t&&(!Qr||Math.hypot(n-Qr[0],r-Qr[1])>24);t||(Qr=[n,r]);let a=Ra();tr||La(n,r);let o=Bn(Vr,Ur,n,r,a);if(Pa()&&(o.enter.length=0),Ea.size>0)for(let t of o.enter)Ea.has(Ln(t))&&Oa(t,e);let s=[],c=performance.now();for(let t of o.leave){if(s.length>0&&performance.now()-c>3)break;ka(Hr.get(t),e),s.push(t)}if(i){if($r.jumps++,Wr){let t=Ln(Wr.chunk);Ma(e,1/0)&&s.push(t)}for(let t of o.enter){if(Math.hypot(Vn(t,n,r),a)>40)break;ja(t,e),$r.snap++,Ma(e,1/0),s.push(Ln(t))}}let l=performance.now(),u=e=>Math.hypot(Vn(e,n,r),a)<=40;Qa=t&&!Pa()&&(o.enter[0]!==void 0&&u(o.enter[0])||Wr!==null&&u(Wr.chunk));let d=t&&Qa,f=d?Pi.budget(l):Fi.budget(l),p=0;for(;performance.now()-l<f;){if(!Wr){for(;p<o.enter.length&&Ur.has(Ln(o.enter[p]));)p++;if(p>=o.enter.length)break;ja(o.enter[p],e)}let t=Ln(Wr.chunk);if(!Ma(e,(d?f:5)-(performance.now()-l)))break;s.push(t)}Da(),!Wr&&Li.budget()>0&&Za(performance.now()),ro(s)},ro=e=>{if(e.length>0&&Si){if(e.length>8||!Ci)ao(),vo(Si,!0);else for(let t of e){let e=Wa(t);e&&(Ci.forget(e.sockets,[...e.props,...e.actors].map(e=>e.id)),vo(Si,!0,e))}}},io=(e,t,n)=>{let r=`${t}:${e.id}:${e.hash}:${n.toFixed(3)}`,i=_i.get(r);if(!i){let a={plan:X,span:n},o=performance.now();i=t===`prop`?Ti.parts.prop(e,a):Ti.parts.actor(e,a),ki.parts+=performance.now()-o,_i.set(r,i)}return i},ao=()=>{Ci=null},oo=()=>(!Ci&&X&&(Ci=po({shape:X,dressing:Si,anchors:wi,propOutput:(e,t)=>io(e,`prop`,t)})),Ci),so=(e,t)=>{if(e)for(let t in e)wi.delete(t);for(let e in t)wi.set(e,t[e])},co=new Set,lo=(e,t,n)=>({get base(){return t()},setMatrix(t){let n=e();n>0&&F.setMatrix(n,t)},setVisible(t){let n=e();n>0&&F.setVisible(n,t)},setParams(t,n,r,i){let a=e();a>0&&F.setParams(a,t,n,r,i),a>0&&i!==void 0&&i<-1.5?co.add(a):co.delete(a)},release(){co.delete(e()),n()}}),uo=()=>{},ho=(e,t)=>lo(()=>gi.get(e)===t?t.slot:0,()=>t.base,uo),go=(e,t,n)=>{let r=io(t,e.mover?`actor`:`prop`,n).mesh;e.mover?Nr(`i:${t.id}`,e.hash,r,e.slot):Or.pool.put(`i:${t.id}`,e.hash,r,e.slot),F.setKind(e.slot,$s(t.type,r)),e.drawn=!0},_o=()=>{let e=Ui===`building`?performance.now()+uc:y>48?performance.now()+dc:1/0;for(let[t,{item:n,span:r}]of Hi){let i=gi.get(t);if(!i||F.isVisible(i.slot)){if(performance.now()>e)return;Hi.delete(t),i&&go(i,n,r)}}Ui===`building`&&(Ui=`done`)},vo=(e,t=!1,n)=>{let r=new Set,i=new Set,a=oo(),o=(e,n)=>{r.add(e.id);let o=a.item(e.id),s=o?.span??0,c=o?.frame??oe(),l=`${n}:${e.id}:${e.hash}:${s.toFixed(3)}`;i.add(l);let u=gi.get(e.id);if(!u){let t=n===`actor`,r={hash:NaN,drawn:!1,mover:t,slot:F.alloc(t),base:c,handle:null,out:l};r.handle=ho(e.id,r),gi.set(e.id,u=r)}u.out=l;let d=e.hash*31+Math.round(s*1e3),f=u.hash===d&&So(u.base,c);u.hash!==d&&(u.hash=d,u.drawn?go(u,e,s):Hi.set(e.id,{item:e,span:s})),u.base=c,t&&f||(F.setMatrix(u.slot,c),F.setVisible(u.slot,o!==null||e.at===null))};for(let t of n?.props??e.props)o(t,`prop`);for(let t of n?.actors??e.actors)o(t,`actor`);if(!n){for(let[e,t]of gi)r.has(e)||(Fr(e,t),F.release(t.slot),gi.delete(e),Hi.delete(e));for(let e of _i.keys())i.has(e)||_i.delete(e)}},$=(e,t)=>{let n=new Set,r=[],i=[];for(let e of t.added){for(let t of e.props)n.add(t.id),r.push(t);for(let t of e.actors)n.add(t.id),i.push(t)}Ga(e,t),Si=e,Ci?.change(t.added,t.dropped);for(let e of t.dropped)for(let t of[...e.props,...e.actors]){let e=gi.get(t.id);e&&!n.has(t.id)&&(Fr(t.id,e),F.release(e.slot),gi.delete(t.id),Hi.delete(t.id),_i.delete(e.out))}vo(e,!1,{props:r,actors:i})},yo=(e,t)=>{let n=`x:${Ki++}`,r=F.alloc(!0);return Qs(e)&&F.setKind(r,1),F.setMatrix(r,t),Nr(n,0,e,r),lo(()=>r,()=>t,()=>{r!==0&&(Pr(n),F.release(r),r=0)})},bo={instance(e){return gi.get(e)?.handle??null},pixelScale(){return ir||tr?null:$e(Zi,w)},pixelsAt(e,t,n){if(!ir)return $e(Zi,w);let r=Math.hypot(e-ir.eye[0],t-ir.eye[1],n-ir.eye[2]);return ir.focal/Math.max(.5,r)},spawn(e,t){if(!X||!Ti)throw Error(`stage.spawn: no town yet`);let n=JSON.stringify(e),r=vi.get(n);if(!r){let t={id:`spawn:${n}`,at:null,rule:`spawn`,hash:0,variant:e.variant,params:e.params};r=`prop`in e?Ti.parts.prop({...t,type:e.prop,at:{cell:0,pos:`c`}},{plan:X}):Ti.parts.actor({...t,type:e.actor},{plan:X}),vi.set(n,r)}return yo(r.mesh,t)},spawnMesh:yo,liftStructure(e){let t=mi.get(e);if(!t)return null;let n=()=>Tr.get(t.chunk).pool.entries.get(`s:${e}`);if(t.slot===0){t.slot=F.alloc(),F.setKind(t.slot,2);let e=n();e&&Tr.get(t.chunk).pool.setSlot(e,t.slot)}t.lifts++;let r=!0,i=oe();return lo(()=>r&&t.alive?t.slot:0,()=>i,()=>{if(!r||(r=!1,!t.alive||--t.lifts>0))return;let e=n();e&&Tr.get(t.chunk).pool.setSlot(e,0),F.release(t.slot),t.slot=0})},socket(e){return oo()?.socket(e)??null}},Eo=(e,t,n,r)=>{let i=[];for(let a of t.sockets){if(a.structure!==e.id||a.type!==`mill-hub`)continue;let o=n[a.id];if(!o)continue;let s=Math.min(M.sailMax,M.sail+(e.cells.length-1)*M.sailPerCell);for(let[n,c]of[[`mill-cap`,void 0],[`windmill-sails`,{size:Math.round(s*100)/100}]]){if(!r.parts.has(`actor`,n))continue;let s={id:`ghost:${a.id}:${n}`,type:n,at:{socket:a.id},home:e.id,rule:`ghost`,hash:0,...c?{params:c}:{}};i.push([r.parts.actor(s,{plan:t}).mesh,o])}}return i},Oo=()=>{for(let e of qi)Or.pool.remove(e);for(let e of Ji)F.release(e);qi=[],Ji=[]},ko=e=>{let t=F.alloc(!0);return F.setParams(t,-1,0,e,0),Ji.push(t),t},Ao=(e,t,r)=>{let i=n(t),o=l(t)*p,s=a(t);e.box([i-r,o-r,s-r],[i+1+r,o+p+r,s+1+r])},No=()=>{let e=U;Tc(e.uInk.value,g.ink),Tc(e.uSand.value,g.sand),Tc(e.uDirt.value,g.dirt),Tc(e.uSea.value,g.sea),Tc(e.uSeaDeep.value,g.seaDeep),Tc(e.uShallow.value,g.shallow),Tc(e.uFoam.value,g.foam),Tc(e.uWhite.value,g.white),Tc(e.uTimber.value,g.trunk),Tc(e.uLamp.value,ue.lamp),Tc(e.uFlowerA.value,g.white),Tc(e.uFlowerB.value,g.yellow),Tc(e.uFlowerC.value,g.pink),wc(e.uStar.value,ue.star),wc(e.uMagic.value,g.magic),wc(e.uRed.value,g.red),wc(et.uPaper.value,g.paper),Tc(e.uLeafRef.value,g.leaf),Tc(e.uGrassRef.value,g.grass),Tc(e.uSpringGreen.value,P.springGreen),Tc(e.uAutumnGrass.value,P.autumnGrass),Tc(e.uLeafA.value,P.leafYellow),Tc(e.uLeafB.value,P.leafOrange),Tc(e.uLeafC.value,P.leafRusset),Tc(e.uLeafD.value,P.leafBrown),Tc(e.uFrost.value,P.frost),Tc(e.uSnowCol.value,P.snow),Tc(e.uSnowShade.value,P.snowShade),Tc(e.uWetTint.value,P.wet),Tc(e.uIce.value,P.ice),Tc(e.uTwig.value,P.twig),Tc(e.uBlossomA.value,g.white),Tc(e.uBlossomB.value,g.pink),e.uSpringMix.value=P.springMix,e.uAutumnGrassMix.value=P.autumnGrassMix,e.uSnowEdge.value=P.snowEdge,wc(it.uLampWarm.value,ue.lampWarm),wc(it.uStar.value,ue.star)},Po=-1,Io=e=>{let t=y+16;for(let n=0;n<xc;n++)for(let r=0;r<xc;r++){let i=e.wind((r+.5)/xc*t-bc,(n+.5)/xc*t-bc),a=(n*xc+r)*4;Fe[a]=Math.round(Math.min(1,Math.max(0,i.dirX*i.strength/2.5+.5))*255),Fe[a+1]=Math.round(Math.min(1,Math.max(0,i.dirZ*i.strength/2.5+.5))*255),Fe[a+3]=255}B.needsUpdate=!0};aa(),ua(),s.setSize(C,w,!1);let Lo=T?new Set:null,Ro=!T||s.extensions.has(`KHR_parallel_shader_compile`),zo=null,Bo=(...e)=>{let t=dn();for(let n of e)t.add(Y(n));if(s.compile(t,wr),Lo)for(let t of e)Lo.add(t)};Bo(Be,Ue,qe,Xe,Je,nt,...gr?[gr]:[]),queueMicrotask(()=>Bo(Zt,...S?[xn]:[]));let Ho=()=>{if(!Lo)return!0;let e=s.getContext(),t=s.properties;for(let e of Lo){let n=t.get(e).currentProgram;if(n&&!n.isReady())return!1}if(!s.extensions.has(`KHR_parallel_shader_compile`)){if(zo||(zo=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()),zo&&e.clientWaitSync(zo,0,0)===e.TIMEOUT_EXPIRED)return!1;zo&&e.deleteSync(zo),zo=null}return Lo=null,Ro&&queueMicrotask(()=>void $o.prepareEye?.()),!0},Uo=ze,Wo=new Map,Go=()=>[Be,He,Ue,...qn?[qn.surface,qn.bare,qn.movers]:[]],qo=(e,t)=>{let n={...e};return t?n.SEA_STORM=1:delete n.SEA_STORM,n},Jo=e=>{let t=Wo.get(e);if(!t){let n=t=>{let n=e.clone();return n.uniforms=e.uniforms,n.defines=qo(e.defines,t),n};t={calm:n(!1),stormy:n(!0)},Wo.set(e,t),s.compileAsync(dn().add(Y(t.calm),Y(t.stormy)),wr).catch(()=>void 0)}return t},Yo=e=>{let t=s.properties.get(e).currentProgram;return!!t&&t.isReady()};function Xo(e){if(!ze||e===Uo||Lo||!e&&!Ro)return;let t=Go(),n=t.map(Jo);if(e||n.every(e=>Yo(e.calm))){Uo=e;for(let n of t)n.defines=qo(n.defines,e),n.needsUpdate=!0}}let Zo=0,Qo=0,$o={canvas:e,stage:bo,setTown(e,t,n){let r=!Vi;Vi=!0;let i=ji();pi.changed(X,e,Qi??0),X=e,ze&&xi(e.terrain.shelf),ya(e,n?.spread,r),t&&(Si=t),ao(),t&&vo(t),Mi(i)},setDressing(e){if(!X)throw Error(`setDressing before setTown`);Vi=!0,Ui===`waiting`&&(Ui=y>48&&!Wi?`building`:`done`);let t=ji(),n=sn(e);n&&Si&&n.from===Si?$(e,n):(Si=e,ao(),vo(e)),Mi(t)},drawSeen(){if(Hi.size===0)return;let e=performance.now();_o(),Oi+=performance.now()-e,Ai={...ki}},setGhost(e){if(Oo(),!e)return;let t=en(e.plan),i=0,o=(e,t)=>{if(e.position.length===0)return;let n=`g:${i++}`;Or.pool.put(n,0,e,t),qi.push(n)};if(e.show.length>0){let n=ko(0);for(let r of e.show){let i=e.plan.structures.get(r);if(!i)continue;let a=t.generators.build(i,e.plan,t.parts);if(o(a.mesh,n),e.dress)for(let[r,s]of Eo(i,e.plan,a.anchors??{},t))o(ne(r,s),n)}}if(X&&e.plan.terrain!==X.terrain){let t=X.terrain.height,n=e.plan.terrain.height,i=[],a=new ae({ink:`ghost`}).setColor(g.sea);for(let e=0;e<t.length;e++)if(t[e]!==n[e]&&(i.push(e),n[e]===0)){let t=e%y,n=e/y|0;a.box([t+.04,r-.06,n+.04],[t+.96,r,n+.96])}if(i.length>0&&i.length<=64){let t=ko(0);o(on(i,e.plan,`ghost`).build(),t),o(a.build(),t)}}if(e.shimmer&&e.shimmer.length>0){let t=new ae({ink:`ghost`});for(let n of e.shimmer)Ao(t,n,.03);o(t.build(),ko(1))}if(e.refuse!==void 0){let t=new ae({ink:`ghost`}),r=e.refuse,i=n(r),s=l(r)*p,c=a(r),u=.035;if(e.refuseSoft)t.box([i+.04,s,c+.04],[i+.96,s+.03,c+.96]);else{for(let[e,n]of[[0,0],[1,0],[0,1],[1,1]])t.box([i+e-u,s,c+n-u],[i+e+u,s+p,c+n+u]);for(let e of[0,p])for(let n of[0,1])t.box([i,s+e-u,c+n-u],[i+1,s+e+u,c+n+u]),t.box([i+n-u,s+e-u,c],[i+n+u,s+e+u,c+1])}o(t.build(),ko(e.refuseSoft?3:2))}},getCamera:()=>({...Z,target:[...Z.target]}),setCamera(e){Z=bt({yaw:e.yaw??Z.yaw,pitch:e.pitch??Z.pitch,zoom:e.zoom??Z.zoom,target:e.target?[e.target[0],e.target[1],e.target[2]]:Z.target},Yi(),Xi()),Zi=Z,ea()&&(ta=D(ta,Z.zoom,Yi())),aa()},orbit(e,t){ea()&&(ta.on||ta.k>0)||(Z=bt({...Z,yaw:Z.yaw+e,pitch:Z.pitch+t},Yi(),Xi()))},pan(e,t){Z=lt(Z,e,t,C,w,Xi())},zoomBy(e,t,n){Z=he(Z,e,C,w,t,n,Xi())},nav:{shown:()=>({...Zi,target:[...Zi.target]}),drawn:e=>ia(e),aim(e){Z=bt({...e,target:[e.target[0],e.target[1],e.target[2]]},Yi(),Xi())},put(e){Z=Zi=bt({...e,target:[e.target[0],e.target[1],e.target[2]]},Yi(),Xi()),aa()},map:()=>({on:ta.on,k:ta.k,moving:A(ta)}),hold(e,t){if(e===null||t===void 0){na=null;return}let n=Ot(ia(Z),C,w),r=ft(n,e,t,C,w,n.target[1]);na=r?{x:e,y:t,p:r,at:Qi??0,live:na?.live===!0&&A(ta)}:null},move(e,t,n){let r=r=>bt({...r,target:[r.target[0]+e,r.target[1]+t,r.target[2]+n]},Yi(),Xi());Z=r(Z),Zi=r(Zi),aa()},size:()=>({width:C,height:w})},screenToRay(e,t){return Kt(Q,e,t,C,w)},worldToScreen(e){return Bt(Q,e,C,w)},resize(e,t){C=Math.max(1,e),w=Math.max(1,t),s.setSize(C,w,!1),ua(),Z=bt(Z,Yi(),Xi()),Zi=bt(Zi,Yi(),Xi()),aa(),oa()},setEyeCamera(e){tr=e?{eye:[e.eye[0],e.eye[1],e.eye[2]],yaw:e.yaw,pitch:e.pitch,fov:e.fov,...e.stream?{stream:[e.stream[0],e.stream[1],e.stream[2]]}:{}}:null,oa()},prepareEye(){if(nr||ir)return nr??Promise.resolve();$n(),ar=`fly`,ca();let e=s.getRenderTarget();s.setRenderTarget($n().draw);let t=[s.compileAsync(sr,or)],n=er();return t.push(s.compileAsync(dn().add(Y(n.cap),...Ro?[Y(n.bare)]:[]),or)),s.setRenderTarget(null),t.push(s.compileAsync(ur,Cr),s.compileAsync(cr,or)),S&&(s.setRenderTarget(Ee()),t.push(s.compileAsync(pr,Cr))),nr=Promise.allSettled(t).then(()=>void 0),s.setRenderTarget(e),ar=`orbit`,ca(),s.setRenderTarget($n().draw),s.clear(!0,!0,!1),T&&(s.setRenderTarget($n().out),s.clear(!0,!1,!1)),s.setRenderTarget(e),nr},prepareGhost(){if(rr)return;rr=!0;let e=new W(new Pe,Ze);if(e.frustumCulled=!1,s.compileAsync(dn().add(e),wr).then(()=>e.geometry.dispose(),()=>e.geometry.dispose()),s.compileAsync(Lr,Cr).catch(()=>void 0),s.compileAsync(Cn.scene,wr).catch(()=>void 0),s.compileAsync(dn().add(Y(We),...Ro?[Y(He)]:[]),wr).catch(()=>void 0),ea()){let e=q??=pn(),t=s.getRenderTarget();s.setRenderTarget(null),s.compileAsync(e.scene,e.camera).catch(()=>void 0),s.setRenderTarget(t)}if(zr&&X){let[e,n]=Na();nn(t(Math.max(0,Math.min(y-1,Math.floor(e))),Math.max(0,Math.min(c-1,Math.floor(n)))),X)}},gpu(){return te},tiled(){return Pa()},farFirst(e){Ta=e},streamFocus(){return to()},quality(){return{level:_,levels:f.map(e=>({...e}))}},setLamp(e){Wt=e?{x:e.x,z:e.z,heading:e.heading??0}:null,Ht()},setLamps(e){Vt=e.slice(0,3).map(e=>({x:e.x,z:e.z,reach:e.reach??8})),Ht()},chart(e,t){return ea()?((Nt??=ac()).ask(e,t),!0):!1},chartMarks(){return Mt},markAt(e,t){return!q||!ea()||O(ta.k)<.5?null:q.at(e,t)},setMist(e){let t=G!==null;if(Dt=e,!e)G?.dispose(),st?.dispose(),G=st=null,xt=St=null,Ct=null,Et=-1,Re.tMist.value=Re.tMistOld.value=null,Re.uMistReveal.value.set(0,0,0,0);else if(G&&xt&&G.image.width===e.size&&e.version!==Et&&gt(e)){let t=Tn(e.size,xt.bytes,e.bytes),n=xt.field,r=mn(e.size,e.bytes,n,t.rect);St&&St!==n&&mn(e.size,e.bytes,St,t.rect),St&&St!==n&&st&&(st.image.data.set(St),st.needsUpdate=!0),xt={field:n,bytes:e.bytes.slice(),lights:(e.lights??[]).map(e=>({...e}))},ut=ut?[Math.min(ut[0],r[0]),Math.min(ut[1],r[1]),Math.max(ut[2],r[2]),Math.max(ut[3],r[3])]:r,Et=e.version}else if(!G||G.image.width!==e.size||e.version!==Et){ut=null;let t=xt&&xt.bytes.length===e.bytes.length&&xt.field.length===e.size*e.size*4?gn(e.size,e.bytes,xt.bytes,xt.field):vn(e.size,e.bytes),n=e.lights??[],r=t=>{let n=new Yt(t,e.size,e.size,Ve,ge);return n.minFilter=n.magFilter=Rt,n.wrapS=n.wrapT=_t,n.needsUpdate=!0,n},i=xt&&xt.field.length===t.length?xt:null,a=i?Sn(e.size,i.bytes,e.bytes,i.lights,n):null;if(i&&a){let t=Qi??0;St=Ct?En(e.size,St??i.field,i.field,Ct.r,hn(Ct.r,t-Ct.from).radius):i.field,Ct={r:a,from:t}}else Ct&&i||(Ct=null,St=t);St??=t,St!==t&&_n(St,t),xt={field:t,bytes:e.bytes.slice(),lights:n.map(e=>({...e}))},!G||G.image.width!==e.size?(G?.dispose(),st?.dispose(),G=r(t.slice()),st=r(St.slice())):(G.image.data.set(t),G.clearUpdateRanges(),G.needsUpdate=!0,st.image.data.set(St),st.needsUpdate=!0),Et=e.version,Re.tMist.value=G,Re.tMistOld.value=st,Re.uMistSize.value.set(e.size,1/e.size)}if(t!==(G!==null)){Zt.defines=Xt(),Zt.needsUpdate=!0;let e={...qe.defines};G?e.LIGHT_MIST=1:delete e.LIGHT_MIST,qe.defines=e,qe.needsUpdate=!0,jn.defines=G?{GHOST:1,LIGHT_MIST:1}:{GHOST:1},jn.needsUpdate=!0,qn&&(qn.overlay.defines={...e,PERSP:1,...Jn?{REVZ:1}:{}},qn.overlay.needsUpdate=!0),qn&&(qn.composite.defines={...Zt.defines,PERSP:1,...Jn?{REVZ:1}:{}},qn.composite.needsUpdate=!0)}},setQuality(e){let t=Math.max(0,Math.min(f.length-1,Math.round(e)));t!==_&&(_=t,da(f[t]))},getEyeCamera(){return tr?{...tr,eye:[tr.eye[0],tr.eye[1],tr.eye[2]]}:null},buildsAhead(){return Ro},started(){let e=performance.now();if(Gi<0&&(Gi=e),Ui===`waiting`&&y>48&&!Wi&&e-Gi<hc)return!1;Ui===`building`&&e-Gi>=2*hc&&(Ui=`done`);let t=Lo===null&&Ui!==`building`;return t&&(Wi=!0),t},render(e){if(!Ho())return;if(Nt?.begin(s),X&&h()!==Ei){let e=ji();ya(X),ao(),Si&&vo(Si),Mi(e)}Bi=0;let t=!Vi&&Ni.size>0&&X?zr?Ii.budget():6:0;if(t>0&&X){let e=performance.now(),n=X,r=!1;Ni=new Set(To([...Ni],(e,t)=>{let i=n.structures.get(e),a=mi.get(e);if(!i||!(a?a.hash!==i.hash:zr&&(i.cells.length>=150||Ur.has(ha(i)))))return!0;let o=_a(i,n,t);return o!==null&&(r=o||r,!0)},t)),ao(),r&&Si&&vo(Si,!0),Bi=performance.now()-e}if(zr&&X){let e=performance.now();no(X),Bi+=performance.now()-e}Vi=!1;let n=e.time.seconds,i=Qi===null?0:Math.max(0,n-Qi);if(Qi=n,pi.tick(n),Re.uMistTime.value=n,yt(i),Ct){let e=hn(Ct.r,n-Ct.from);Re.uMistReveal.value.set(Ct.r.x,Ct.r.z,e.radius,Ct.r.grow?1:-1),e.done&&(Ct=null,Re.uMistReveal.value.set(0,0,0,0))}let a=ea()?ee(ta,Z.zoom,Yi(),i):j;zr&&!a.on&&ta.k>=.8&&a.k<.8&&Qa&&$a<1.5?(a=ta.k===.8&&!ta.on?ta:{on:!1,k:Un},$a+=i):(a.on||a.k===0)&&($a=0);let o=a!==ta,c=A(a)&&(!A(ta)||a.on!==ta.on);if(ta=a,rt(Zi,Z)?o&&aa():(Zi=ot(Zi,Z,i),aa()),na){if(c&&n-na.at<=ra&&(na.live=!0),na.live){let[e,t]=Bt(Ot(ia(Zi),C,w),na.p,C,w),n=H(Zi,na.x-e,na.y-t,C,w,ia),r=n.target[0]-Zi.target[0],i=n.target[2]-Zi.target[2];if(Math.abs(r)+Math.abs(i)>1e-6){let e=e=>bt({...e,target:[e.target[0]+r,e.target[1],e.target[2]+i]},Yi(),Xi());Z=e(Z),Zi=e(Zi),aa()}A(ta)||(na=null)}else n-na.at>ra&&(na=null)}Po!==h()&&(Po=h(),No());let l=Do(le(e),ce(e)),u=jo(de(e.time),l);la(ir?`fly`:`orbit`);let d=$e(Zi,w),f=b*x,p=U;p.uTime.value=n,p.uSway.value=N.sway,p.uPx.value=d*f,p.uCss.value=d,p.uCamRight.value.set(...Q.right),p.uCamUp.value.set(...Q.up),p.uZOrigin.value.set(...Q.target),$i>0?p.uZAxis.value.set(...Q.forward).multiplyScalar(1/$i):p.uZAxis.value.set(...Q.forward).multiplyScalar(2/260),p.uPencil.value=N.pencil,p.uHatch.value=N.hatch,p.uHatchSpacing.value=N.hatchSpacing,p.uGlow.value=u.glow,p.uCanvas.value.set(Math.round(C*b),Math.round(w*b)),p.uTint.value.set(...u.tint),p.uLift.value.set(...u.lift),p.uSeasonOn.value=+!!l.on,p.uBulbCss.value=d,p.uSeason.value.set(...l.season),p.uTrees.value.set(...l.trees),p.uSnow.value.set(...l.snow),p.uWet.value.set(...l.wet);let m=l.on&&l.trees[1]>0;m!==Ge&&(Ge=m,ca());let _=m?l.trees[1]:0;(Math.abs(_-Ke)>.02||_===0!=(Ke===0))&&(Ke=_,Je.uniforms.uBare.value=_,br=!0);let v=et;v.uPaper.value.set(...Mo(l)),v.uInk.value.set(...u.ink),v.uEye.value.set(...Q.eye),v.uRight.value.set(Q.right[0]*Q.halfW,Q.right[1]*Q.halfW,Q.right[2]*Q.halfW),v.uUp.value.set(Q.up[0]*Q.halfH,Q.up[1]*Q.halfH,Q.up[2]*Q.halfH),v.uForward.value.set(...Q.forward),v.uShadow.value=N.slabShadow,Kn.uSlab=et.uSlab;let T=Math.max(N.inkFarPx+1,N.inkNearPx),E=Math.min(1,Math.max(0,(d-N.inkFarPx)/(T-N.inkFarPx))),D=Math.min(1,Math.max(.3,d/Math.max(1,N.inkFarPx))),k=(N.inkDetailFar+(1-N.inkDetailFar)*E)*D,M=it;M.uOut.value.set(Math.round(C*b),Math.round(w*b)),M.uPR.value=b;let te=Bt(Q,[0,0,0],C,w);M.uOrigin.value.set(te[0],w-te[1]),M.uTime.value=n,M.uEye.value.copy(v.uEye.value),M.uRight.value.copy(v.uRight.value),M.uUp.value.copy(v.uUp.value),M.uForward.value.copy(v.uForward.value),M.uCss.value=d;let ne=(N.inkWidthFar+(N.inkWidth-N.inkWidthFar)*E)*Math.max(.7,D),re=Math.min(1,Math.max(0,(E-.25)/.6)),ie=ne+(Math.min(ne,N.inkWidthInner)-ne)*re*re*(3-2*re),ae=1,oe=1;zr&&ne<cc&&(ae=ne/cc,ne=cc),zr&&ie<cc&&(oe=Math.max(0,ie/cc)**2,ie=cc),M.uThick.value=ne,M.uInner.value=ie/Math.max(.001,ne),M.uDepthT.value=N.inkDepth,M.uWeights.value.set(N.inkSilhouette*ae,N.inkSeam*k*oe,N.inkCrease*k*oe),M.uWobble.value=N.wobble,M.uBoil.value=N.boil,M.uPaperAmt.value=N.paper,M.uInk.value.set(...u.ink),M.uTint.value.set(...u.tint),M.uLift.value.set(...u.lift),M.uSat.value=u.sat,M.uShadeTint.value.set(...u.shade),M.uChroma.value=u.chroma,M.uContrast.value=u.contrast;let ue=e=>e[0]*gc[0]+e[1]*gc[1]+e[2]*gc[2];M.uLightView.value.set(ue(Q.right),ue(Q.up),-ue(Q.forward)),M.uGlow.value=u.glow,M.uStars.value=u.stars*(1-Math.min(1,2*(kn()?.swell??0)));let P=le(e).festival;if(M.uHalo.value=N.halo*(1+.7*l.snow[0]+P*(.6+1.6*(1-E))),M.uFestive.value=P,M.uFog.value=l.fog,M.uMistSnow.value=G?Math.min(1,Math.max(0,l.snow[0]??0)):0,G){let e=cn();for(let t=0;t<2;t++){let n=e[t];M.uWarmAt.value[t].set(n?.x??0,n?.y??0,n?.z??0,n?.reach??0),t===0?M.uWarmCol.value[t].set(1.3,.74,.36,n?.strength??0):M.uWarmCol.value[t].set(1.3,.86,.46,n?.strength??0)}M.uLeaf.value.set(...u.leaf??[1,1,1])}if(G){let t=ce(e),[n,,r,a]=l.season,o=un(e.time,{snow:l.snow[0]??0,storm:Math.min(1,Math.max(0,(t.rain*t.cloud-.72)/.25)),rain:t.rain,flash:l.flash,spring:n,autumn:r,winter:a,festival:le(e).festival});Re.uCloudLit.value.set(...o.lit),Re.uCloudShade.value.set(...o.shade),Re.uCloudRim.value.set(...o.rim);let s=ln();Re.uSeaLights.value.forEach((e,t)=>{let n=s?.lights[t];n?e.set(n.x,n.z,Math.max(0,n.reach),1):e.set(0,0,0,0)}),Re.uSeaHeavy.value.set(s?Math.min(1,Math.max(0,s.heavy)):0,+!!s),Re.uSeaLamp.value=s&&Wt?bn:0;let[c,,u]=Q.target,d=e.wind(c,u),f=Math.max(0,i)*(.06+.5*d.strength*(1+t.rain+t.gust));zt[0]+=d.dirX*f,zt[1]+=d.dirZ*f,Re.uMistSky.value.set(zt[0],zt[1],Math.min(1,t.fog),Math.min(1,t.rain))}if(l.fog>0){let e=Mo(l);M.uFogCol.value.set(e[0]*u.tint[0]+u.lift[0],e[1]*u.tint[1]+u.lift[1],e[2]*u.tint[2]+u.lift[2])}if(ir){let e=ir;p.uPx.value=f,p.uCss.value=1,p.uFocal.value=e.focal,p.uClip.value.set(e.near,e.far),p.uZStep.value=Yn,p.uZOrigin.value.set(...e.eye),p.uZAxis.value.set(...e.forward),p.uCamRight.value.set(...e.right),p.uCamUp.value.set(...e.up);let t=Kn;t.uEye.value.set(...e.eye),t.uRight.value.set(e.right[0]*e.tanX,e.right[1]*e.tanX,e.right[2]*e.tanX),t.uUp.value.set(e.up[0]*e.tanY,e.up[1]*e.tanY,e.up[2]*e.tanY),t.uForward.value.set(...e.forward),t.uPxAngle.value=1/e.focal,t.uFlat.value=e.flat,M.uFlat.value=e.flat,wc(t.uSeaWash.value,g.sea);let n=t.uPaper.value,r=t.uSeaWash.value;M.uHaze.value.set(n.x+(r.x-n.x)*.32,n.y+(r.y-n.y)*.32,n.z+(r.z-n.z)*.32,0),M.uHazeAt.value.set(Lt*.3,Lt*.92),M.uEye.value.copy(t.uEye.value),M.uRight.value.copy(t.uRight.value),M.uUp.value.copy(t.uUp.value),M.uForward.value.copy(t.uForward.value),M.uNear.value=e.near,M.uDepthRange.value=e.far-e.near,M.uCss.value=1,M.uFocal.value=e.focal,M.uInkW.value.set(N.inkWidthFar,N.inkWidth,N.inkWidthInner,N.inkDetailFar),M.uInkPx.value.set(N.inkFarPx,N.inkNearPx),M.uWeights.value.set(N.inkSilhouette,N.inkSeam,N.inkCrease),M.uLightView.value.set(ue(e.right),ue(e.up),-ue(e.forward))}else p.uZStep.value=yc,M.uNear.value=70,M.uDepthRange.value=260,$i>0&&(M.uNear.value=200-$i,M.uDepthRange.value=2*$i);S&&we&&(Qt.uOut.value.set(we.width,we.height),Qt.uPR.value=b/2),_o(),Io(e),F.generation!==I&&(I=F.generation,Ae.dispose(),Ae=new Yt(F.data,256,F.rows,Ve,jt),U.uSlots.value=Ae,Ae.onUpdate=Ne,F.takeRanges(()=>{}),L=!0,F.dirty=!0),F.dirty&&(F.dirty=!1,(!F.takeRanges((e,t)=>{L||Ae.addUpdateRange(e,t)})||Ae.updateRanges.length>F.rows*2)&&(L=!0),L&&Ae.clearUpdateRanges(),Ae.needsUpdate=!0),us(),di(X);let fe=!1,pe=!1;for(let e of Rr){let t=e.sync();e!==kr&&e!==Ar&&(pe||=t),fe||=e.overlay.visible}p.uGround.value=N.ground;let me=Math.min(1,Math.max(0,(u.tint[0]-u.tint[2])*4)),he=Math.min(u.tint[0],u.tint[1],u.tint[2]),ge=e=>1+me*((he/Math.max(.001,u.tint[e]))**(N.seaKeep*2.2)-1);if(p.uSeaKeep.value.set(ge(0)*u.sea,ge(1)*u.sea,ge(2)*u.sea),p.uSlope.value=u.slope,p.uCast.value=u.cast,ze){let e=Qn();p.uSeaSwirl.value.forEach((t,n)=>{let r=e?.swirls[n];r?t.set(r.x,r.z,r.r,r.turn):t.set(0,0,0,0)}),p.uSeaRough.value.forEach((t,n)=>{let r=e?.rough[n];r?t.set(r.x,r.z,r.r,r.k):t.set(0,0,0,0)}),An(kn(),p.uStorm.value),M.uStormSea.value.z=+!!kn(),Xo(kn()!==null)}s.info.reset(),ps(null),Sr++,pe&&(xr=!0),(xr&&(!ir||Sr>=lc)||F.urgent&&Sr>=2||F.moved&&Sr>=lc)&&(br=!0);let _e=null;if(Dt&&X&&ea()){let e=At??={pass:rc({...Re,uMistCol:it.uMistCol,uLampCol:it.uLampCol,uTint:it.uTint,uLift:it.uLift,uSat:it.uSat,uChroma:it.uChroma,uContrast:it.uContrast,uGlow:it.uGlow,uCss:it.uCss,uInk:it.uInk,uPaperAmt:it.uPaperAmt},e=>s.initTexture(e),(e,t,n,r)=>s.copyTextureToTexture(e,t,null,new vt(n,r))),painted:-1,shape:null};e.shape!==X&&e.due!==X&&(e.due=X,e.dueAt=performance.now());let t=e.shape===null?Wi:performance.now()-(e.dueAt??0)>700&&!e.pass.busy();if(e.shape!==X&&(t||O(ta.k)>0)){e.shape=X;let{cover:t,tone:n}=Wn(Dt.size,X.kinds,X.world.floors,X.structureAt);if(e.pass.begin({size:Dt.size,height:X.terrain.height,material:X.terrain.material,cover:t,tone:n,shelf:X.terrain.shelf}),!e.compiled){e.compiled=!0;let t=s.getRenderTarget();s.setRenderTarget(null),s.compileAsync(e.pass.scene,e.pass.camera).catch(()=>void 0),s.setRenderTarget(t)}}(e.painted!==Et||e.marked!==Dt)&&(e.painted=Et,e.marked=Dt,Mt=fn(Dt)),e.pass.stepFor(fc),Nt?.step(s,e.pass,_e===null&&(ir!==null||O(ta.k)<=0))}if(!_e&&ea()&&!ir){let e=O(ta.k);if(e>0&&At){let t=At;t.pass.ready();let n=t.pass.uniforms;n.uEye.value.set(...Q.eye),n.uRight.value.set(Q.right[0]*Q.halfW,Q.right[1]*Q.halfW,Q.right[2]*Q.halfW),n.uUp.value.set(Q.up[0]*Q.halfH,Q.up[1]*Q.halfH,Q.up[2]*Q.halfH),n.uForward.value.set(...Q.forward),n.uAlpha.value=e,_e={scene:t.pass.scene,camera:t.pass.camera,fade:e};let i=q??=pn(),a=Wt?[...Mt,{id:`boat`,x:Wt.x,z:Wt.z,art:`boat`,heading:Wt.heading??0}]:Mt,o=Q;i.update(a,(e,t)=>Bt(o,[e,r,t],C,w),C,w,e)}}let ve=_e!==null&&_e.fade>=.999;if(ve&&At!==null&&fs(At.pass,n))Zo=0,Qo=0;else{if(!ve){if(br&&N.ground>0){br=!1,xr=!1,F.moved=!1,F.urgent=!1,Sr=0;let e=jr.map(e=>e.mesh.visible);lr.visible=!1;for(let e of jr)e.mesh.visible=!1;for(let e of Mr)e.visible=!1;sr.overrideMaterial=Je,s.setRenderTarget(Oe),s.clear(!0,!0,!1),s.render(sr,yr),sr.overrideMaterial=null,lr.visible=!0,jr.forEach((t,n)=>t.mesh.visible=e[n]),s.setRenderTarget(ke),s.render(mr,Cr),ps(`ground`)}Mr.forEach((e,t)=>e.visible=jr[t].mesh.visible&&co.size>0),U.uSlab.value=$t.slabRadius;let t=ir?or:wr,r=s.state.buffers.depth,a=ir!==null&&Jn,o=ir?$n():se;s.setRenderTarget(o.draw),a&&r.setReversed(!0),s.clear(!0,!0,!1),s.render(sr,t),a&&r.setReversed(!1),_r&&(hr.tPacked.value=o.draw.texture,s.setRenderTarget(o.out),s.render(_r,Cr)),ps(`town`),S&&(s.setRenderTarget(Ee()),s.render(pr,Cr),ps(`ink`)),s.setRenderTarget(null),s.render(ur,Cr),ps(`composite`);let c=ce(e);if(c.rain>.01||c.snow>.01){let o=ir?ir.eye:Q.target,l=e.wind(o[0],o[2]),d=ir?{eye:{at:ir.eye,forward:ir.forward}}:{};Cn.update({pixelRatio:b,frame:Q,rain:c.rain,snow:c.snow,wind:l,grade:u,night:u.glow,seconds:n,dt:Math.max(0,i),...d,...G?{bold:1}:{},...y>48?{world:y}:{}})&&(a&&r.setReversed(!0),s.render(Cn.scene,t),a&&r.setReversed(!1),ps(`precip`))}fe&&(a&&r.setReversed(!0),s.clear(!1,!0,!1),s.render(cr,t),a&&r.setReversed(!1),ps(`overlay`)),qi.length>0&&!ir&&(s.setRenderTarget(Nn()),s.clear(!0,!0,!1),s.render(Ir,wr),s.setRenderTarget(null),s.render(Lr,Cr))}_e&&(s.setRenderTarget(null),s.render(_e.scene,_e.camera),q&&s.render(q.scene,q.camera),ps(`flat`)),Zo=s.info.render.calls,Qo=s.info.render.triangles}},stats(){let e=0,t=0,n={},r=new Map([[Or,`dynamic`],[kr,`movers`],[Ar,`haze`]]);for(let e of Tr.values())r.set(e,`chunk`);for(let e of Gr.values())r.set(e,`far`);for(let e of ri.values())r.set(e.pool,`tile`);n[`pool:chunk:fits`]=qa,n[`stream:in`]=$r.in,n[`stream:back`]=$r.back,n[`stream:snap`]=$r.snap,n[`stream:jumps`]=$r.jumps,n[`pool:chunk:runs`]=Ja,n[`pool:veiled`]=Rr.filter(e=>e.veiled).length,n[`pool:shown`]=Rr.filter(e=>e.mesh.visible).length,n[`pool:chunk:still`]=[...Ka.values()].filter(e=>performance.now()-e.at>pc).length;for(let i of Rr){e+=i.pool.capacity,t+=i.pool.count;let a=`pool:${r.get(i)??`other`}`;n[`${a}:cap`]=(n[`${a}:cap`]??0)+i.pool.capacity,n[`${a}:used`]=(n[`${a}:used`]??0)+i.pool.count,n[`${a}:garbage`]=(n[`${a}:garbage`]??0)+i.pool.garbage,i.pool.capacity>0&&(n[`${a}:n`]=(n[`${a}:n`]??0)+1),i.mesh.visible&&(n[`${a}:drawn`]=(n[`${a}:drawn`]??0)+i.pool.count);for(let e of i.pool.entries.values()){let t=e.key.startsWith(`l:`)?e.key.slice(0,e.key.indexOf(`:`,2)):e.key.slice(0,2);n[t]=(n[t]??0)+e.count}}return{drawCalls:Zo,triangles:Qo,rebuildMs:Oi,rebuild:{...Ai},pending:Ni.size,gpu:{vertices:t,bytes:e*26,by:n}}},pending:()=>Ni.size,spreadMs:()=>Bi,dispose(){Oo();for(let e of Rr)e.dispose();for(let e of mi.values())e.alive=!1;mi.clear(),hi.clear(),gi.clear(),Cn.dispose(),Nt?.dispose(),Dn?.depthTexture?.dispose(),Dn?.dispose(),Oe.depthTexture?.dispose(),Oe.dispose(),ke.dispose(),ie(se),Xn&&ie(Xn),gr?.dispose(),we?.dispose(),Ae.dispose(),B.dispose(),Le.dispose(),J.dispose(),bi?.dispose();for(let e of[Be,He,Ue,We,qe,nt,Zt,xn,Je,Xe,Ze,jn])e.dispose();if(qn)for(let e of Object.values(qn))e?.dispose();s.dispose()}},es=null,ts=0,ns=new Uint8Array(4),rs={version:NaN,old:null,at:-1/0},as=null;function os(){if(!xt||!G)return null;let e=G.image.width;if(e!==y||e!==c)return null;let t=performance.now();if(as&&rs.version===Et&&rs.old===St||as&&t-rs.at<500)return as;rs={version:Et,old:St,at:t};let n=m,r=v,i=new Uint8Array(n*r);for(let t of St&&St!==xt.field?[xt.field,St]:[xt.field])for(let r=0;r<e;r++){let a=(r>>4)*n;for(let n=0;n<e;n++){let o=(r*e+n)*4;(t[o+1]>0||t[o+3]>0||t[o]<255)&&(i[a+(n>>4)]=1)}}let a=new Uint8Array(n*r);for(let e=0;e<r;e++)for(let t=0;t<n;t++)if(i[e*n+t])for(let i=-1;i<=1;i++)for(let o=-1;o<=1;o++){let s=t+o,c=e+i;s>=0&&c>=0&&s<n&&c<r&&(a[c*n+s]=1)}for(let[e,t,n,r]of yn)ss(a,e-16,t-16,n+16,r+16);return as=a}function ss(e,t,n,r,i){let a=Math.max(0,Math.floor(t/16)),o=Math.min(m-1,Math.floor(r/16)),s=Math.max(0,Math.floor(n/16)),c=Math.min(v-1,Math.floor(i/16));for(let t=s;t<=c;t++)for(let n=a;n<=o;n++)e[t*m+n]=1}let cs=[...Tr.values()],ls=new Uint8Array(m*v);function us(){let e=zr&&(!ir&&!tr||Mn())?os():null;if(!e){for(let e of Rr)e.veiled=!1;return}ls.set(e);let t=Math.max(bn,9)+16;Wt&&ss(ls,Wt.x-t,Wt.z-t,Wt.x+t,Wt.z+t);for(let e of Vt)ss(ls,e.x-e.reach-16,e.z-e.reach-16,e.x+e.reach+16,e.z+e.reach+16);for(let e=0;e<cs.length;e++)cs[e].veiled=ls[e]===0;for(let[e,t]of Gr){let[n,r]=e.split(`:`).map(Number),i=!1;for(let e=r*sc;e<(r+1)*sc&&e<v&&!i;e++)for(let t=n*sc;t<(n+1)*sc&&t<m;t++)ls[e*m+t]&&(i=!0);t.veiled=!i}}function ds(e,t){if(typeof t==`number`)e.push(t);else if(typeof t==`boolean`)e.push(+!!t);else if(t==null)e.push(-1);else if(t instanceof vt)e.push(t.x,t.y);else if(t instanceof R)e.push(t.x,t.y,t.z);else if(t instanceof z||t instanceof Jt)e.push(t.x,t.y,t.z,t.w);else if(t instanceof Me)e.push(t.r,t.g,t.b);else if(t instanceof qt)e.push(t.id,t.version);else if(t instanceof K||t instanceof It)for(let n of t.elements)e.push(n);else if(Array.isArray(t)||ArrayBuffer.isView(t)){let n=t;for(let t=0;t<n.length;t++)ds(e,n[t])}else e.push(NaN)}function fs(e,t){let n=kt.now;n.length=0;for(let t in e.uniforms){if(t===`uMistTime`)continue;let r=e.uniforms[t].value;t===`uMistSky`?n.push(r.z,r.w):ds(n,r)}n.push(C,w,b,x);for(let e of q?.laid()??[])n.push(e.x,e.y,e.heading??0,e.count);e.busy()?kt.quiet=0:kt.quiet++;let r=kt.key,i=kt.drawn&&kt.quiet>2&&r.length===n.length;for(let e=0;i&&e<n.length;e++)i=r[e]===n[e];if(i){let e=Math.max(0,t-kt.seconds);if((Math.hypot(zt[0]-kt.drift[0],zt[1]-kt.drift[1])+e*(.03+(Re.uSeaHeavy.value.x>0?1.2:0)))*it.uCss.value*b*x<.25)return!0}return kt.key=n,kt.now=r,kt.drift[0]=zt[0],kt.drift[1]=zt[1],kt.seconds=t,kt.drawn=!0,!1}function ps(e){if(!es)return;let t=s.getContext();t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,ns);let n=performance.now();e?(es[e]=(es[e]??0)+(n-ts),es[`${e}#`]=(es[`${e}#`]??0)+1):es[`frames#`]=(es[`frames#`]??0)+1,ts=n}return $o.mapMarks=()=>q?.laid()??[],$o.glPrograms=()=>s.info.programs?.length??0,$o.precipShown=()=>Cn.shown,$o.mistDebug=(e,t)=>{let n=(Math.floor(t)*(G?.image.width??1)+Math.floor(e))*4+1;return{spread:Ct!==null,version:Et,ease:ut,field:xt?.field[n],shown:G?.image.data?.[n],old:St?.[n],mask:xt?.bytes[Math.floor(t)*(G?.image.width??1)+Math.floor(e)]}},$o.profileLive=e=>{let t=es;return es=e?{}:null,t},$o.profilePasses=(e,t)=>{es={};for(let n=0;n<e;n++)$o.render(t);let n={};for(let[t,r]of Object.entries(es))t.endsWith(`#`)||(n[t]=+(r/e).toFixed(2));return es=null,n},$o}var Ac=_(`input`,{clickSlop:5,tapSlop:10,tapMs:250,longPressMs:450,edgeStrip:.25,orbitYaw:.4,orbitPitch:.3,wheelZoom:.0015,pinchZoom:.01,mapNotch:.12,lengthScroll:40,wheelNotch:50,maxMarkers:240},{clickSlop:[1,20,1],tapSlop:[2,30,1],tapMs:[100,600,10],longPressMs:[200,1e3,10],edgeStrip:[.05,.45,.01],orbitYaw:[.1,1,.05],orbitPitch:[.1,1,.05],wheelZoom:[2e-4,.006,1e-4],pinchZoom:[.002,.03,.001],mapNotch:[.04,.3,.01],lengthScroll:[10,120,1],wheelNotch:[20,200,1],maxMarkers:[20,600,10]}),jc={set:(e,t)=>setTimeout(e,t),clear:e=>clearTimeout(e)},Mc=10,Nc=15,Pc=12,Fc=60,Ic=120,Lc=90,Rc=500;function zc(e,t=jc){let n=`idle`,r=0,i=0,a=0,o=0,s=0,c=`idle`,l=new Map,u=0,d=null,f=0,p=0,m=0,h=!1,g=0,_=!1,v=`wait`,y=0,b=!1,x={cx:0,cy:0,spread:0,angle:0,at:new Map},S=[],C=(e,t,n)=>{for(S.push({t:e,x:t,y:n});S.length>2&&e-S[0].t>Lc;)S.shift()},w=t=>{let n=S[0],r=S.at(-1);if(S=[],!n||!r||r.t-n.t<8||t-r.t>Fc)return;let i=(r.x-n.x)*1e3/(r.t-n.t),a=(r.y-n.y)*1e3/(r.t-n.t);Math.hypot(i,a)>=Ic&&e.fling?.(i,a)},T=()=>{let[e,t]=[...l.values()];return Math.atan2(t.y-e.y,t.x-e.x)*180/Math.PI},E=(e,t)=>((t-e+180)%360+360)%360-180,D=t=>e.dragging?.(t),O=()=>{d!==null&&t.clear(d),d=null},k=()=>{let[e,t]=[...l.values()];return{cx:(e.x+t.x)/2,cy:(e.y+t.y)/2,spread:Math.hypot(e.x-t.x,e.y-t.y)}},A=n=>{if(l.set(n.id,{x:n.x,y:n.y}),l.size===1&&c===`idle`&&(_=e.scheme?.()===`map`),l.size===1&&c===`idle`&&e.grab?.(n.x,n.y))i=o=n.x,a=s=n.y,c=`run`;else if(l.size===1&&c===`idle`){if(c=`press`,i=o=n.x,a=s=n.y,u=n.t,O(),_)return;d=t.set(()=>{d=null,c===`press`&&(c=`spent`,e.erase(i,a))},Ac.longPressMs)}else if(O(),c===`run`&&e.runEnd(),l.size===2&&(c!==`spent`||_)){(c===`orbit`||c===`pan`)&&D(!1),c=`two`;let e=k();f=e.cx,p=e.cy,m=e.spread,v=`wait`,y=T(),x={cx:e.cx,cy:e.cy,spread:e.spread,angle:y,at:new Map([...l].map(([e,t])=>[e,{...t}]))},b=!1,S=[],D(!0)}else(c===`two`||c===`orbit`||c===`pan`)&&D(!1),c=`spent`},j=t=>{let n=l.get(t.id);if(n){if(n.x=t.x,n.y=t.y,c===`run`)e.runMove(t.x,t.y);else if(c===`press`){if(Math.hypot(t.x-i,t.y-a)<=Ac.tapSlop)return;if(O(),e.dragPaints?.(i,a)&&e.runStart(i,a)){c=`run`,e.runMove(t.x,t.y);return}c=_?`pan`:`orbit`,D(!0),_&&(e.pan(t.x-i,t.y-a),S=[],C(t.t,t.x,t.y)),o=t.x,s=t.y}else if(c===`orbit`)e.orbit(t.x-o,t.y-s),o=t.x,s=t.y;else if(c===`pan`)e.pan(t.x-o,t.y-s),C(t.t,t.x,t.y),o=t.x,s=t.y;else if(c===`two`&&l.size===2&&_){let t=k(),n=T();if(v===`wait`){let e=t.cx-x.cx,r=t.cy-x.cy,i=t.spread-x.spread,a=E(x.angle,n);if(Math.hypot(e,r)+Math.abs(i)<Mc&&Math.abs(a)<Nc)return;v=[...l].every(([e,t])=>{let n=x.at.get(e);return!!n&&Math.sign(t.y-n.y)===Math.sign(r)&&Math.abs(t.y-n.y)>=2*Math.abs(t.x-n.x)})&&Math.abs(a)<Nc&&Math.abs(i)<Mc/2&&Math.abs(r)>2*Math.abs(e)?`tilt`:`free`,f=x.cx,p=x.cy,m=x.spread,y=x.angle}let r=t.cx-f,i=t.cy-p;if(v===`tilt`)e.orbit(0,i);else{(r!==0||i!==0)&&e.pan(r,i),m>0&&t.spread>0&&t.spread!==m&&e.zoom(t.spread/m,t.cx,t.cy);let a=E(x.angle,n);!b&&Math.abs(a)>=Pc?(b=!0,e.twist?.(a,t.cx,t.cy)):b&&n!==y&&e.twist?.(E(y,n),t.cx,t.cy)}f=t.cx,p=t.cy,m=t.spread,y=n}else if(c===`two`&&l.size===2){let t=k();(t.cx!==f||t.cy!==p)&&e.pan(t.cx-f,t.cy-p),m>0&&t.spread>0&&t.spread!==m&&e.zoom(t.spread/m,t.cx,t.cy),f=t.cx,p=t.cy,m=t.spread}}},ee=(t,n)=>{if(l.delete(t.id)){if(O(),c===`press`){c=`idle`;let r=t.t-u<=(_?Rc:Ac.tapMs),o=Math.hypot(t.x-i,t.y-a)<=Ac.tapSlop;!n&&r&&o&&e.use(i,a)}else if(c===`pan`)D(!1),c=`idle`,n||w(t.t);else if(c===`two`&&_&&l.size===1){let[e]=[...l.values()];c=`pan`,o=e.x,s=e.y,S=[]}else c===`run`&&e.runEnd(),(c===`orbit`||c===`two`)&&D(!1),c=l.size===0?`idle`:`spent`}},M=()=>{S=[],(n===`orbit`||n===`pan`)&&D(!1),n===`run`&&e.runEnd(),n=`idle`};return{down(t){if(t.type===`touch`)return A(t);n===`idle`&&(e.hoverEnd(),r=t.button,h=e.scheme?.()===`map`,g=t.t,i=o=t.x,a=s=t.y,n=t.button===0&&(t.shift&&e.runStart(t.x,t.y)||!t.shift&&e.grab?.(t.x,t.y))?`run`:`press`)},move(t){if(t.type===`touch`)return j(t);if(n===`idle`)return e.hover(t.x,t.y);if(n===`run`)return e.runMove(t.x,t.y);if(n===`press`){if(Math.hypot(t.x-i,t.y-a)<=Ac.clickSlop)return;if(r===0&&e.dragPaints?.(i,a)&&e.runStart(i,a)){n=`run`,e.runMove(t.x,t.y);return}n=h?r===2?`orbit`:`pan`:r===0?`orbit`:`pan`,D(!0),h&&n===`pan`&&(o=i,s=a,C(g,i,a))}let c=t.x-o,l=t.y-s;o=t.x,s=t.y,n===`orbit`?e.orbit(c,l):(e.pan(c,l),h&&C(t.t,t.x,t.y))},up(t){if(t.type===`touch`)return ee(t,!1);if(n===`idle`||t.button!==r)return;let o=n===`press`;h&&n===`pan`&&w(t.t),M(),o&&(r===0?e.use(i,a):r===2&&e.erase(i,a)),e.hover(t.x,t.y)},cancel(e){if(e.type===`touch`)return ee(e,!0);M()},leave(){n===`idle`&&e.hoverEnd()},reset(){O(),c===`run`&&e.runEnd(),(c===`orbit`||c===`two`||c===`pan`)&&D(!1),S=[],l.clear(),c=`idle`,M(),e.hoverEnd()}}}function Bc(e,t){let n=zc(t),r=[],i=(e,t,n,i)=>{e.addEventListener(t,n,i),r.push(()=>e.removeEventListener(t,n,i))},a=t=>{let n=e.getBoundingClientRect();return{id:t.pointerId,type:t.pointerType===`mouse`?`mouse`:`touch`,x:t.clientX-n.left,y:t.clientY-n.top,button:t.button===0&&t.ctrlKey&&t.pointerType===`mouse`?2:t.button,shift:t.shiftKey,t:t.timeStamp}},o=new Map,s=!1;i(e,`pointerdown`,r=>{o.set(r.pointerId,{x:r.clientX,y:r.clientY,map:t.scheme?.()===`map`,far:0}),o.size>1&&(s=!0),r.pointerType===`mouse`&&r.preventDefault();try{e.setPointerCapture(r.pointerId)}catch{}n.down(a(r))}),i(e,`pointermove`,e=>{let t=o.get(e.pointerId);t&&(t.far=Math.max(t.far,Math.hypot(e.clientX-t.x,e.clientY-t.y))),n.move(a(e))}),i(e,`pointerup`,e=>{n.up(a(e));let t=o.get(e.pointerId);o.delete(e.pointerId);let r=s;if(o.size===0&&(s=!1),!t?.map)return;let i=e.pointerType===`mouse`?Ac.clickSlop:Ac.tapSlop;(r||Math.max(t.far,Math.hypot(e.clientX-t.x,e.clientY-t.y))>i)&&e.stopImmediatePropagation()}),i(e,`pointercancel`,e=>{o.delete(e.pointerId),o.size===0&&(s=!1),n.cancel(a(e))}),i(e,`pointerleave`,e=>{e.pointerType===`mouse`&&n.leave()}),i(e,`contextmenu`,e=>e.preventDefault()),i(window,`blur`,()=>n.reset()),i(e,`wheel`,n=>{n.preventDefault();let r=e.getBoundingClientRect(),i=n.deltaMode===1?n.deltaY*16:n.deltaMode===2?n.deltaY*r.height:n.deltaY,a=n.clientX-r.left,o=n.clientY-r.top;if(t.scheme?.()===`map`)return c(n,i,a,o);if(!n.ctrlKey&&!n.metaKey&&t.scroll?.(i,n.deltaMode!==0,a,o))return;let s=n.ctrlKey?Ac.pinchZoom:Ac.wheelZoom;t.zoom(Math.exp(-i*s),a,o)},{passive:!1});let c=(n,r,i,a)=>{if(n.shiftKey&&!n.ctrlKey){let o=n.deltaMode===1?n.deltaX*16:n.deltaMode===2?n.deltaX*e.getBoundingClientRect().width:n.deltaX;t.scroll?.(r===0?o:r,n.deltaMode!==0,i,a);return}if(r===0)return;let o=n.ctrlKey?Math.exp(-r*Ac.pinchZoom):n.deltaMode===0?Math.exp(-r*Math.log(1+Ac.mapNotch)/100):r<0?1+Ac.mapNotch:1/(1+Ac.mapNotch);t.zoom(o,i,a)},l=1;return i(e,`gesturestart`,e=>{e.preventDefault(),l=e.scale}),i(e,`gesturechange`,n=>{if(n.preventDefault(),!(n.scale>0)||!(l>0))return;let r=e.getBoundingClientRect();`ontouchstart`in window||t.zoom(n.scale/l,n.clientX-r.left,n.clientY-r.top),l=n.scale}),i(e,`gestureend`,e=>e.preventDefault()),()=>{n.reset();for(let e of r)e()}}export{Po as a,yo as c,Fo as i,ho as l,Ac as n,bo as o,kc as r,vo as s,Bc as t,ir as u};