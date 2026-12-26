import{$ as e,$r as t,$t as n,Ar as r,At as i,B as a,Br as o,Bt as s,C as c,Ct as l,D as u,Dr as d,Dt as f,E as p,Er as m,Et as h,F as g,Fr as _,Ft as v,G as y,Gr as b,Gt as x,H as S,Hn as C,Hr as w,Ht as T,I as ee,Ir as E,It as D,J as O,Jn as k,Jr as A,Jt as te,K as j,Kn as ne,Kr as M,Kt as re,L as N,Lr as ie,Lt as P,M as ae,Mr as oe,Mt as se,N as ce,Nr as F,Nt as I,O as L,Or as R,Ot as le,P as z,Pr as ue,Pt as B,Q as de,Qr as fe,Qt as pe,R as me,Rr as V,Rt as H,S as he,Sr as ge,St as _e,T as et,Tr as tt,Tt as nt,U as rt,Un as it,Ur as at,Ut as ot,V as st,Vr as ct,Vt as lt,W as ut,Wn as dt,Wr as ft,Wt as pt,X as mt,Xr as ht,Xt as U,Y as gt,Yn as _t,Yr as en,Yt as W,Z as tn,Zr as G,Zt as K,_ as nn,_r as rn,_t as an,a as on,ai as sn,ar as cn,at as ln,b as un,br as dn,bt as fn,c as pn,ci as mn,cr as hn,ct as gn,d as _n,di as er,dn as tr,dr as nr,dt as rr,ei as ir,en as ar,er as or,et as sr,f as cr,fi as lr,fn as ur,fr as dr,ft as fr,g as pr,gr as mr,gt as hr,h as gr,hr as _r,ht as ei,i as ti,ii as ni,in as ri,ir as ii,it as ai,j as oi,jr as si,jt as ci,k as li,kr as q,kt as ui,l as di,li as fi,lr as pi,lt as mi,m as hi,mi as gi,mr as _i,n as ea,ni as ta,nn as na,nr as ra,nt as ia,o as aa,oi as oa,on as sa,or as ca,p as J,pr as la,pt as ua,q as da,qn as fa,qr as pa,qt as ma,r as ha,ri as ga,rn as _a,rr as eo,rt as to,s as no,si as ro,st as io,t as ao,ti as oo,tn as so,tr as co,tt as lo,u as uo,ui as fo,un as po,ur as mo,ut as ho,v as go,vr as _o,vt as es,w as ts,wr as ns,wt as rs,xt as is,y as as,yr as os,yt as ss,z as cs,zr as ls,zt as us}from"./index-DVyckGhY.js";var Y=gi();function ds(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`},ps=class extends F{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new u(5,5,5),i=new eo({name:`CubemapFromEquirect`,uniforms:_(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new P(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new N(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ms=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new N(1,10,null),this._boxMesh=new P(new u(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ec(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_s(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ec(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_s(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hs(e,t,n){return new ps(e,{minFilter:f,generateMipmaps:t,type:gn,colorSpace:ui,depthBuffer:n})}function gs(e,t,n){return new eo({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _s(e){return gs(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ec(e){return gs(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tc=256,nc=256,rc=512,ic=class{constructor(e){this._cubeMapGenerator=new ms(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ls(6/i),16),tc),o=Math.min(2*a,nc),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hs(a,!1,!1),n.texture.minFilter=h);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ac());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ls(n),nc),rc);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hs(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ac(){return gs(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Z={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new v},alphaMap:{value:null},alphaMapTransform:{value:new v},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new v}},envmap:{envMap:{value:null},envMapRotation:{value:new v},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new v}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new v}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new v},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new v},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new v},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new v}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new v}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new v}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new v},alphaTest:{value:0},uvTransform:{value:new v}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new v},alphaMap:{value:null},alphaMapTransform:{value:new v},alphaTest:{value:0}}},oc={basic:{uniforms:at([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:at([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:at([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:at([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:at([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new z(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:at([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:at([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:at([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:at([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:at([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:at([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new v},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new v}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:at([Z.common,Z.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:at([Z.lights,Z.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};oc.physical={uniforms:at([oc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new v},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new v},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new v},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new v},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new v},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new v},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new v},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new v},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new v},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new v},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new v},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new v},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new v}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var sc={r:0,b:0,g:0},cc=new D,lc=new v;lc.set(-1,0,0,0,1,0,0,0,1);function uc(e,t,n,r,i,a){let o=new z(0),s=i===!0?0:1,c,l,d=null,f=0,p=null,m=new WeakMap,h=null;function v(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?y(e):t.get(n)}return n}function y(t){let n=t.background,r=m.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},m.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;h===null&&(h=new ic(e)),r.renderTarget=h.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function b(t,r){t.getRGB(sc,ct(e)),n.buffers.color.setClear(sc.r,sc.g,sc.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,b(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,b(o,s)},render:function(t){let r=!1,i=v(t);i===null?b(o,s):i&&i.isColor&&(b(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=v(n);i&&i.isCubeTexture?(l===void 0&&(l=new P(new u(1,1,1),new eo({name:`BackgroundCubeMaterial`,uniforms:_(oc.backgroundCube.uniforms),vertexShader:oc.backgroundCube.vertexShader,fragmentShader:oc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lc),l.material.toneMapped=g.getTransfer(i.colorSpace)!==co,(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new P(new pe(2,2),new eo({name:`BackgroundMaterial`,uniforms:_(oc.background.uniforms),vertexShader:oc.background.vertexShader,fragmentShader:oc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=g.getTransfer(i.colorSpace)!==co,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,h!==null&&(h.dispose(),h=null)}}}function dc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function fc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pc(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(b(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&b(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&b(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function mc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new K,s=new v,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hc=256,gc=3,_c=20,el=256,tl=16,nl=3,rl=new q,il=new z,al=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ms(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=rl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(il));let h=new N(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hc,ls(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?hc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hs(e,!1,!1),n=Math.log2(e)-gc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hs(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ol(),this._integrationMaterial=sl());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/tl);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-nl)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(el*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cl());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ol(){return gs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${el}u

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
	`)}function sl(){return gs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tl}},`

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
	`)}function cl(){return gs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_c}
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
	`)}function ll(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ps(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new al(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new al(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ul(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&M(`WebGLRenderer: `+e+` extension not supported.`),t}}}function dl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?_o:rn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function fl(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function pl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function ml(e,t,n){let i=new WeakMap,a=new r;return{update:function(r,o,s){let c=r.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=i.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,r=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),r===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new S(h,p,m,u);g.type=ia,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let i=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<i.count;t++){let s=t*_;e===!0&&(a.fromBufferAttribute(i,t),h[d+s+0]=a.x,h[d+s+1]=a.y,h[d+s+2]=a.z,h[d+s+3]=0),n===!0&&(a.fromBufferAttribute(o,t),h[d+s+4]=a.x,h[d+s+5]=a.y,h[d+s+6]=a.z,h[d+s+7]=0),r===!0&&(a.fromBufferAttribute(u,t),h[d+s+8]=a.x,h[d+s+9]=a.y,h[d+s+10]=a.z,h[d+s+11]=u.itemSize===4?a.w:1)}}d={count:u,texture:g,size:new R(p,m)},i.set(o,d);function v(){g.dispose(),i.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,r.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hl(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _l(e,t,n,r,i,a){let o=new F(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new li;u.setAttribute(`position`,new lo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lo([0,2,0,0,2,0],2));let d=new dt({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new P(u,d),p=new W(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,y=null,b=[],x=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new F(t,n,{type:gn,depthBuffer:!1,stencilBuffer:!1}),c=new F(t,n,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new da(t,n),a===!0&&(l.format=j,l.type=ge)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},g.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=gl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var eu=new la,tu=new da(1,1),nu=new me(1),ru=new S,iu=new st,au=new cs,ou=[],su=[],cu=new Float32Array(16),lu=new Float32Array(9),uu=new Float32Array(4);function du(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ou[i];if(a===void 0&&(a=new Float32Array(i),ou[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fu(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pu(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mu(e,t){let n=su[t];n===void 0&&(n=new Int32Array(t),su[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fu(n,t))return;e.uniform2fv(this.addr,t),pu(n,t)}}function _u(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fu(n,t))return;e.uniform3fv(this.addr,t),pu(n,t)}}function ed(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fu(n,t))return;e.uniform4fv(this.addr,t),pu(n,t)}}function td(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fu(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pu(n,t)}else{if(fu(n,r))return;uu.set(r),e.uniformMatrix2fv(this.addr,!1,uu),pu(n,r)}}function nd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fu(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pu(n,t)}else{if(fu(n,r))return;lu.set(r),e.uniformMatrix3fv(this.addr,!1,lu),pu(n,r)}}function rd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fu(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pu(n,t)}else{if(fu(n,r))return;cu.set(r),e.uniformMatrix4fv(this.addr,!1,cu),pu(n,r)}}function id(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ad(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fu(n,t))return;e.uniform2iv(this.addr,t),pu(n,t)}}function od(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fu(n,t))return;e.uniform3iv(this.addr,t),pu(n,t)}}function sd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fu(n,t))return;e.uniform4iv(this.addr,t),pu(n,t)}}function cd(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ld(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fu(n,t))return;e.uniform2uiv(this.addr,t),pu(n,t)}}function ud(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fu(n,t))return;e.uniform3uiv(this.addr,t),pu(n,t)}}function dd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fu(n,t))return;e.uniform4uiv(this.addr,t),pu(n,t)}}function fd(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function pd(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?fd(tu):eu,n.setTexture2D(t||a,i)}function md(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||iu,i)}function hd(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?fd(nu):au,n.setTextureCube(t||a,i)}function gd(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ru,i)}function _d(e){switch(e){case 5126:return hu;case 35664:return gu;case 35665:return _u;case 35666:return ed;case 35674:return td;case 35675:return nd;case 35676:return rd;case 5124:case 35670:return id;case 35667:case 35671:return ad;case 35668:case 35672:return od;case 35669:case 35673:return sd;case 5125:return cd;case 36294:return ld;case 36295:return ud;case 36296:return dd;case 35678:case 36198:case 36298:case 36306:case 35682:return pd;case 35679:case 36299:case 36307:return md;case 35680:case 36300:case 36308:case 36293:return hd;case 36289:case 36303:case 36311:case 36292:return gd}}function ef(e,t){e.uniform1fv(this.addr,t)}function tf(e,t){let n=du(t,this.size,2);e.uniform2fv(this.addr,n)}function nf(e,t){let n=du(t,this.size,3);e.uniform3fv(this.addr,n)}function rf(e,t){let n=du(t,this.size,4);e.uniform4fv(this.addr,n)}function af(e,t){let n=du(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function of(e,t){let n=du(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sf(e,t){let n=du(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function cf(e,t){e.uniform1iv(this.addr,t)}function lf(e,t){e.uniform2iv(this.addr,t)}function uf(e,t){e.uniform3iv(this.addr,t)}function df(e,t){e.uniform4iv(this.addr,t)}function ff(e,t){e.uniform1uiv(this.addr,t)}function pf(e,t){e.uniform2uiv(this.addr,t)}function mf(e,t){e.uniform3uiv(this.addr,t)}function hf(e,t){e.uniform4uiv(this.addr,t)}function gf(e,t,n){let r=this.cache,i=t.length,a=mu(n,i),o;fu(r,a)||(e.uniform1iv(this.addr,a),pu(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?fd(tu):eu;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _f(e,t,n){let r=this.cache,i=t.length,a=mu(n,i);fu(r,a)||(e.uniform1iv(this.addr,a),pu(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||iu,a[e])}function ep(e,t,n){let r=this.cache,i=t.length,a=mu(n,i),o;fu(r,a)||(e.uniform1iv(this.addr,a),pu(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?fd(nu):au;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function tp(e,t,n){let r=this.cache,i=t.length,a=mu(n,i);fu(r,a)||(e.uniform1iv(this.addr,a),pu(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ru,a[e])}function np(e){switch(e){case 5126:return ef;case 35664:return tf;case 35665:return nf;case 35666:return rf;case 35674:return af;case 35675:return of;case 35676:return sf;case 5124:case 35670:return cf;case 35667:case 35671:return lf;case 35668:case 35672:return uf;case 35669:case 35673:return df;case 5125:return ff;case 36294:return pf;case 36295:return mf;case 36296:return hf;case 35678:case 36198:case 36298:case 36306:case 35682:return gf;case 35679:case 36299:case 36307:return _f;case 35680:case 36300:case 36308:case 36293:return ep;case 36289:case 36303:case 36311:case 36292:return tp}}var rp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_d(t.type)}},ip=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=np(t.type)}},ap=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},op=/(\w+)(\])?(\[|\.)?/g;function sp(e,t){e.seq.push(t),e.map[t.id]=t}function cp(e,t,n){let r=e.name,i=r.length;for(op.lastIndex=0;;){let a=op.exec(r),o=op.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){sp(n,l===void 0?new rp(s,e,t):new ip(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ap(s),sp(n,e)),n=e}}}var lp=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);cp(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function up(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var dp=37297,fp=0;function pp(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var mp=new v;function hp(e){g._getMatrix(mp,g.workingColorSpace,e);let t=`mat3( ${mp.elements.map(e=>e.toFixed(4))} )`;switch(g.getTransfer(e)){case i:return[t,`LinearTransferOETF`];case co:return[t,`sRGBTransferOETF`];default:return b(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function gp(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+pp(e.getShaderSource(t),r)}return i}var _p={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},em=new q;function tm(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function nm(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function rm(e){return e!==``}function im(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function am(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var om=/^[ \t]*#include +<([\w\d./]+)>/gm;function sm(e){return e.replace(om,cm)}function cm(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return sm(n)}var lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function um(e){return e.replace(lm,dm)}function dm(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function fm(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var pm={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},mm={302:`ENVMAP_MODE_REFRACTION`},hm={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gm(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return pm[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:mm[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:hm[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(rm).join(`
`),p=tm(a),m=i.createProgram(),h,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(rm).join(`
`)).length>0&&(h+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(rm).join(`
`)).length>0&&(_+=`
`)):(h=[fm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(rm).join(`
`),_=[fm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=_p[t];return n===void 0?(b(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=hp(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(g.getLuminanceCoefficients(em),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${em.x.toFixed(4)}, ${em.y.toFixed(4)}, ${em.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(rm).join(`
`)),o=sm(o),o=im(o,n),o=am(o,n),s=sm(s),s=im(s,n),s=am(s,n),o=um(o),s=um(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+h+o,x=v+_+s,S=up(i,i.VERTEX_SHADER,y),C=up(i,i.FRAGMENT_SHADER,x);i.attachShader(m,S),i.attachShader(m,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(S)||``,a=i.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,S,C);else{let e=gp(i,S,`vertex`),n=gp(i,C,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):b(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:_}})}i.deleteShader(S),i.deleteShader(C),T=new lp(i,m),ee=nm(i,m)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let ee;this.getAttributes=function(){return ee===void 0&&w(this),ee};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,dp)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fp++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=C,this}var _m=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new th(e),t.set(e,n)),n}},th=class{constructor(e){this.id=_m++,this.code=e,this.usedTimes=0}};function nh(e,t,n,r,i,a){let o=new is,s=new eh,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var _;let v=u.fog,y=m.geometry,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,S=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,C=t.get(i.envMap||x,S),w=f[i.type],T=r.precision;i.precision!==null&&(T=r.getMaxPrecision(i.precision))!==i.precision&&b(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,T,`instead.`);let ee=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=ee===void 0?0:ee.length,D=0,O,k,A,te;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=oc[w];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,te=t.id}let j=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,re=m.isBatchedMesh===!0,N=!!i.map,ie=!!i.matcap,P=!!C,ae=P&&C.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,I=!!i.displacementMap,L=!!i.emissiveMap,R=!!i.metalnessMap,le=!!i.roughnessMap,z=i.anisotropy>0,ue=i.clearcoat>0,B=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,V=i.transmission>0,H=z&&!!i.anisotropyMap,he=ue&&!!i.clearcoatMap,ge=ue&&!!i.clearcoatNormalMap,_e=ue&&!!i.clearcoatRoughnessMap,et=B&&!!i.diffuseRoughnessMap,tt=pe&&!!i.iridescenceMap,nt=pe&&!!i.iridescenceThicknessMap,rt=me&&!!i.sheenColorMap,it=me&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=V&&!!i.transmissionMap,lt=V&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,pt=!!i.alphaHash,mt=!!i.extensions,ht=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ht=e.toneMapping);let U=ae?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,gt={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:te,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:T,batching:re,batchingColor:re&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:g.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ie,envMap:P,envMapMode:P&&C.mapping,envMapPMREM:ae,envMapMaxLod:ae?U.length-1:null,envMapSize:ae?U[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:F,displacementMap:I,emissiveMap:L,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:R,roughnessMap:le,anisotropy:z,anisotropyMap:H,clearcoat:ue,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:B,diffuseRoughnessMap:et,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:me,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:V,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:pt,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:L&&p(i.emissiveMap.channel),metalnessMapUv:R&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:H&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(F||z),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!y.attributes.uv&&(N||dt),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&g.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&g.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:mt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=oc[t];n=os.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new gm(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function rh(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ih(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ah(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function oh(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ih),r.length>1&&r.sort(t||ah),i.length>1&&i.sort(t||ah)}}}function sh(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new oh,e.set(t,[i])):n>=r.length?(i=new oh,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ch(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new z};break;case`SpotLight`:n={position:new q,direction:new q,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function lh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var uh=0;function dh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fh(e){let t=new ch,n=lh(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,a=new D,o=new D;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(dh);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=uh++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ph(e){let t=new fh(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function mh(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ph(e),t.set(n,[a])):r>=i.length?(a=new ph(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var hh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gh=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_h=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],eg=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],tg=new D,ng=new q,rg=new q;function ig(e,t,n){let i=new ai,a=new R,o=new R,c=new r,l=new us,u=new s,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new eo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:hh,fragmentShader:gh}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let _=new li;_.setAttribute(`position`,new L(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new P(_,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,r){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(b(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let s=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),d=e.state;d.setBlending(0),d.buffers.depth.getReversed()===!0?d.buffers.color.setClear(0,0,0,0):d.buffers.color.setClear(1,1,1,1),d.buffers.depth.setTest(!0),d.setScissorTest(!1);let p=S!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let s=0,l=t.length;s<l;s++){let l=t[s],u=l.shadow;if(u===void 0){b(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;a.copy(u.mapSize);let m=u.getFrameExtents();a.multiply(m),o.copy(u.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/m.x),a.x=o.x*m.x,u.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/m.y),a.y=o.y*m.y,u.mapSize.y=o.y));let g=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=g,u.map===null||p===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){b(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new F(a.x,a.y,{format:C,type:gn,minFilter:h,magFilter:h,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new da(a.x,a.y,ia),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=y,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=pt,u.map.depthTexture.magFilter=pt}else l.isPointLight?(u.map=new ps(a.x),u.map.depthTexture=new me(a.x,ns)):(u.map=new F(a.x,a.y),u.map.depthTexture=new da(a.x,a.y,ns)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=y,this.type===1?(u.map.depthTexture.compareFunction=g?518:515,u.map.depthTexture.minFilter=h,u.map.depthTexture.magFilter=h):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=pt,u.map.depthTexture.magFilter=pt);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==a.x||u.map.height!==a.y)&&u.map.setSize(a.x,a.y);let _=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,r);let v=u.camera.layers.mask&0xfffffffe?u.camera.layers:r.layers;for(let t=0;t<_;t++){let a=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ng.setFromMatrixPosition(l.matrixWorld),e.position.copy(ng),rg.copy(e.position),rg.add(_h[t]),e.up.copy(eg[t]),e.lookAt(rg),e.updateMatrixWorld(),n.makeTranslation(-ng.x,-ng.y,-ng.z),tg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(tg,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),d.viewport(c)}i=u.getFrustum(t),ee(n,r,a,l,v,this.type)}u.isPointLightShadow!==!0&&this.type===3&&w(u,r),u.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(s,l,u)};function w(n,r){let i=t.update(v);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new F(a.x,a.y,{format:C,type:gn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,v,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,g,v,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function ee(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=T(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=T(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)ee(l[e],r,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ag(e,t){let n=new function(){let t=!1,n=new r,i=null,a=new r(0,0,0,0);return{setMask:function(n){i!==n&&!t&&(e.colorMask(n,n,n,n),i=n)},setLocked:function(e){t=e},setClear:function(t,r,i,o,s){s===!0&&(t*=o,r*=o,i*=o),n.set(t,r,i,o),a.equals(n)===!1&&(e.clearColor(t,r,i,o),a.copy(n))},reset:function(){t=!1,i=null,a.set(-1,0,0,0)}}},i=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=k[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},a=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},o={},s=new WeakMap,c={},l={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new z(0,0,0),C=0,w=!1,T=null,ee=null,E=null,D=null,O=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,j=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=j>=1);let M=null,re={},N=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),P=new r().fromArray(N),ae=new r().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),i.setClear(1),a.setClear(0),ce(e.DEPTH_TEST),i.setFunc(3),le(!1),ue(1),ce(e.CULL_FACE),R(0);function ce(t){c[t]!==!0&&(e.enable(t),c[t]=!0)}function F(t){c[t]!==!1&&(e.disable(t),c[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let L={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function R(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(F(e.BLEND),m=!1);else if(m===!1&&(ce(e.BLEND),m=!0),t!==5){if(t!==h||u!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(I[n],I[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(L[r],L[i],L[o],L[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function le(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function ue(t){t===0?F(e.CULL_FACE):(ce(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function B(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==r)&&(D=n,O=r,i.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:i,stencil:a},enable:ce,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===n&&u[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),u[e.DRAW_FRAMEBUFFER]=n,u[e.READ_FRAMEBUFFER]=n,!0):u[t]!==n&&(e.bindFramebuffer(t,n),u[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),u[t]||null},drawBuffers:function(t,n){let r=f,i=!1;if(t){(r=d.get(n))===void 0&&(r=[],d.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:R,setMaterial:function(t,r){t.side===2?F(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;r&&(o=!o),le(o),t.blending===1&&t.transparent===!1?R(0):R(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),i.setFunc(t.depthFunc),i.setTest(t.depthTest),i.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;a.setTest(s),s&&(a.setMask(t.stencilWriteMask),a.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),a.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),B(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(te&&e.lineWidth(t),E=t)},setPolygonOffset:B,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+A-1:M);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=re[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){l[t]!==n&&(e.pixelStorei(t,n),l[t]=n)},getParameter:function(t){return l[t]===void 0?e.getParameter(t):l[t]},updateUBOMapping:function(t,n){let r=s.get(n);r===void 0&&(r=new WeakMap,s.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=s.get(n).get(t);o[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),o[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),i.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},l={},M=null,re={},u={},o={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new z(0,0,0),C=0,w=!1,T=null,ee=null,E=null,D=null,O=null,P.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),i.reset(),a.reset()}}}function og(e,t,n,r,a,s,c){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new R,p=new WeakMap,m=new Set,_,v=new WeakMap,y=new Set,S=new FinalizationRegistry(e=>y.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):ie(`canvas`)}function T(e,t,n){let r=1,i=ut(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=w(n,a));let o=t?w(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),b(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&b(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ee(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,a,o,s,c=!1){if(n!==null){if(e[n]!==void 0)return e[n];b(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;o&&((l=t.get(`EXT_texture_norm16`))||b(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(a===e.FLOAT&&(u=e.R32F),a===e.HALF_FLOAT&&(u=e.R16F),a===e.UNSIGNED_BYTE&&(u=e.R8),a===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.R8UI),a===e.UNSIGNED_SHORT&&(u=e.R16UI),a===e.UNSIGNED_INT&&(u=e.R32UI),a===e.BYTE&&(u=e.R8I),a===e.SHORT&&(u=e.R16I),a===e.INT&&(u=e.R32I)),r===e.RG&&(a===e.FLOAT&&(u=e.RG32F),a===e.HALF_FLOAT&&(u=e.RG16F),a===e.UNSIGNED_BYTE&&(u=e.RG8),a===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RG8UI),a===e.UNSIGNED_SHORT&&(u=e.RG16UI),a===e.UNSIGNED_INT&&(u=e.RG32UI),a===e.BYTE&&(u=e.RG8I),a===e.SHORT&&(u=e.RG16I),a===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGB8UI),a===e.UNSIGNED_SHORT&&(u=e.RGB16UI),a===e.UNSIGNED_INT&&(u=e.RGB32UI),a===e.BYTE&&(u=e.RGB8I),a===e.SHORT&&(u=e.RGB16I),a===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),a===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),a===e.UNSIGNED_INT&&(u=e.RGBA32UI),a===e.BYTE&&(u=e.RGBA8I),a===e.SHORT&&(u=e.RGBA16I),a===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(a===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),a===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=c?i:g.getTransfer(s);a===e.FLOAT&&(u=e.RGBA32F),a===e.HALF_FLOAT&&(u=e.RGBA16F),a===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),a===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),a===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,b(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return ee(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),S.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),S.unregister(t))}function N(e){ae(e.target)}function P(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,N),ne(e),se(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function oe(e){e.removeEventListener(`dispose`,P),ne(e),I(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],c.memory.textures--}function I(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),r.remove(a[t])}r.remove(t)}let L=0;function z(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=c.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)b(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)b(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function B(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?et(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[fa]:e.REPEAT,[ce]:e.CLAMP_TO_EDGE,[ot]:e.MIRRORED_REPEAT},fe={[pt]:e.NEAREST,[re]:e.NEAREST_MIPMAP_NEAREST,[x]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[le]:e.LINEAR_MIPMAP_NEAREST,[f]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,i){let o=i.magFilter,s=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&M(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=pt,s=s!==1003&&s!==1006&&i.mipmaps.length>0?re:pt),e.texParameteri(n,e.TEXTURE_WRAP_S,de[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[s]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,a.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function H(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=z(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,i,c){let l=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(l=e.TEXTURE_3D);let u=H(t,i),d=i.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=g.getPrimaries(g.workingColorSpace),r=i.colorSpace===``?null:g.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=T(i.image,!1,a.maxTextureSize);r=lt(i,r);let p=s.convert(i.format,i.colorSpace),h=s.convert(i.type),_=O(i.internalFormat,p,h,i.normalized,i.colorSpace,i.isVideoTexture);me(l,i);let v,y=i.mipmaps,x=i.isVideoTexture!==!0,S=f.__version===void 0||u===!0,C=d.dataReady,w=A(i,r);if(i.isDepthTexture)_=k(i.format===j,i.type),S&&(x?n.texStorage2D(e.TEXTURE_2D,1,_,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,_,r.width,r.height,0,p,h,null));else if(i.isDataTexture){if(y.length>0){x&&S&&n.texStorage2D(e.TEXTURE_2D,w,_,y[0].width,y[0].height);for(let t=0,r=y.length;t<r;t++)v=y[t],x?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,p,h,v.data):n.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,p,h,v.data);i.generateMipmaps=!1}else x?(S&&n.texStorage2D(e.TEXTURE_2D,w,_,r.width,r.height),C&&ge(i,r,p,h)):n.texImage2D(e.TEXTURE_2D,0,_,r.width,r.height,0,p,h,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){x&&S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,_,y[0].width,y[0].height,r.depth);for(let t=0,a=y.length;t<a;t++)if(v=y[t],i.format!==1023){if(p!==null){if(x){if(C){if(i.layerUpdates.size>0){let r=o(v.width,v.height,i.format,i.type);for(let a of i.layerUpdates){let i=v.data.subarray(a*r/v.data.BYTES_PER_ELEMENT,(a+1)*r/v.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,v.width,v.height,1,p,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,v.width,v.height,r.depth,p,v.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,_,v.width,v.height,r.depth,0,v.data,0,0)}else b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,v.width,v.height,r.depth,p,h,v.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,_,v.width,v.height,r.depth,0,p,h,v.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{x&&S&&n.texStorage2D(e.TEXTURE_2D,w,_,y[0].width,y[0].height);for(let t=0,r=y.length;t<r;t++)v=y[t],i.format===1023?x?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,p,h,v.data):n.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,p,h,v.data):p===null?b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,p,v.data):n.compressedTexImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,v.data)}}else if(i.isDataArrayTexture){if(x){if(S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,_,r.width,r.height,r.depth),C){if(i.layerUpdates.size>0){let t=o(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,p,h,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,h,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,_,r.width,r.height,r.depth,0,p,h,r.data)}else if(i.isData3DTexture)x?(S&&n.texStorage3D(e.TEXTURE_3D,w,_,r.width,r.height,r.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,h,r.data)):n.texImage3D(e.TEXTURE_3D,0,_,r.width,r.height,r.depth,0,p,h,r.data);else if(i.isFramebufferTexture){if(S){if(x)n.texStorage2D(e.TEXTURE_2D,w,_,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<w;r++)n.texImage2D(e.TEXTURE_2D,r,_,t,i,0,p,h,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),m.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(S||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(x&&S){let t=ut(y[0]);n.texStorage2D(e.TEXTURE_2D,w,_,t.width,t.height)}for(let t=0,r=y.length;t<r;t++)v=y[t],x?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,h,v):n.texImage2D(e.TEXTURE_2D,t,_,p,h,v);i.generateMipmaps=!1}else if(x){if(S){let t=ut(r);n.texStorage2D(e.TEXTURE_2D,w,_,t.width,t.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,h,r)}else n.texImage2D(e.TEXTURE_2D,0,_,p,h,r);ee(i)&&i.mipmapsAutoUpdate===!0&&E(l),f.__version=d.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function et(t,i,o){if(i.image.length!==6)return;let c=H(t,i),l=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+o);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+o);let t=g.getPrimaries(g.workingColorSpace),r=i.colorSpace===``?null:g.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(i.image[e],!0,a.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=lt(i,m[e]);let h=m[0],_=s.convert(i.format,i.colorSpace),v=s.convert(i.type),y=O(i.internalFormat,_,v,i.normalized,i.colorSpace),x=i.isVideoTexture!==!0,S=u.__version===void 0||c===!0,C=l.dataReady,w=A(i,h),D;if(me(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(y=k(i.format===j,i.type),S){if(x)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h.width,h.height,0,_,v,null)}}else if(f){x&&S&&n.texStorage2D(e.TEXTURE_CUBE_MAP,w,y,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,v,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,_,v,a.data):_===null?b(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):x?C&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,_,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,x&&S){D.length>0&&w++;let t=ut(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,w,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,_,v,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,_,v,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,m[t]);for(let r=0;r<D.length;r++){let i=D[r];x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}ee(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),u.__version=l.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function tt(t,i,a,o,c,u){let d=s.convert(a.format,a.colorSpace),f=s.convert(a.type),p=O(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(c,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ct(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,c,h.__webglTexture,0,st(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function nt(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ct(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,st(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,st(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),u=O(a.internalFormat,o,c,a.normalized,a.colorSpace);ct(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,st(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,st(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function rt(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?B(i.depthTexture,0):ue(i.depthTexture,0);let u=s.__webglTexture,d=st(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ct(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ct(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function it(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)rt(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?rt(i.__webglFramebuffer[0],t,0):rt(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),nt(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),nt(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let at=[];function st(e){return Math.min(a.maxSamples,e.samples)}function ct(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function lt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(g.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&b(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function ut(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=L;return e>=a.maxTextures&&b(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=B,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&tt(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&it(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,P),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,c.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&ct(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=s.convert(r.format,r.colorSpace),o=s.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=st(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),nt(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)tt(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else tt(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);ee(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),me(c,o),tt(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),ee(o)&&E(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)tt(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else tt(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);ee(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&it(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(ee(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ct(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(at.length=0,at.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&at.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,at))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=ct,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}y.clear(),m.clear()}}function sg(e,t){return{convert:function(n,r=``){let i,a=g.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`,ug=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new de(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new eo({vertexShader:cg,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dg=class extends tn{constructor(e,t){super();let n=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new ug,_={},v=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new R,ee=null,E=null,D=new U;D.viewport=new r;let O=new U;O.viewport=new r;let k=[D,O],A=new ts,te=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ue,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ue,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ue,C[e]=t),t.getHandSpace()};function M(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){i.removeEventListener(`select`,M),i.removeEventListener(`selectstart`,M),i.removeEventListener(`selectend`,M),i.removeEventListener(`squeeze`,M),i.removeEventListener(`squeezestart`,M),i.removeEventListener(`squeezeend`,M),i.removeEventListener(`end`,re),i.removeEventListener(`inputsourceschange`,N);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}te=null,ne=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(x),p=null,f=null,d=null,i=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(T.width,T.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&b(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&b(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(r){if((i=r)!==null){if(x=e.getRenderTarget(),i.addEventListener(`select`,M),i.addEventListener(`selectstart`,M),i.addEventListener(`selectend`,M),i.addEventListener(`squeeze`,M),i.addEventListener(`squeezestart`,M),i.addEventListener(`squeezeend`,M),i.addEventListener(`end`,re),i.addEventListener(`inputsourceschange`,N),v.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,r=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?j:y,r=v.stencil?ge:ns);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(s),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new F(f.textureWidth,f.textureHeight,{format:tr,type:dn,depthTexture:new da(f.textureWidth,f.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new F(p.framebufferWidth,p.framebufferHeight,{format:tr,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(te!==A.near||ne!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),te=A.near,ne=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let r=e.parent,a=A.cameras;ie(A,r);for(let e=0;e<a.length;e++)ie(a[e],r);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),P(e,A,r)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=sa*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(e){return _[e]};let ae=null,oe=new ds;oe.setAnimationLoop(function(t,a){if(u=a.getViewerPose(l||o),m=a,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let a=!1;t.length!==A.cameras.length&&(A.cameras.length=0,a=!0);for(let n=0;n<t.length;n++){let i=t[n],o=null;if(p!==null)o=p.getViewport(i);else{let t=d.getViewSubImage(f,i);o=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let s=k[n];s===void 0&&(s=new U,s.layers.enable(n),s.viewport=new r,k[n]=s),s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(i.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(o.x,o.y,o.width,o.height),n===0&&(A.matrix.copy(s.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),a===!0&&A.cameras.push(s)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,i.renderState)}if(o&&o.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new de,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,a,l||o)}ae&&ae(t,a),a.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:a}),m=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},fg=new D,pg=new v;pg.set(-1,0,0,0,1,0,0,0,1);function mg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(pg),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ct(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function hg(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?b(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):b(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var gg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_g=null;function e_(){return _g===null&&(_g=new rt(gg,16,16,C,gn),_g.name=`DFG_LUT`,_g.minFilter=h,_g.magFilter=h,_g.wrapS=ce,_g.wrapT=ce,_g.generateMipmaps=!1,_g.needsUpdate=!0),_g}var t_=class{constructor(e={}){let{canvas:t=E(),context:n=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:_=dn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=o;let y=_,x=new Set([ur,it,ne]),S=new Set([dn,ns,d,ge,tt,m]),C=new Uint32Array(4),T=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],te=[],j=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,re=!1,N=null,ie=null,P=null,ae=null;this._outputColorSpace=or;let se=0,ce=0,I=null,L=-1,R=null,le=new r,ue=new r,B=null,de=new z(0),fe=0,pe=t.width,me=t.height,H=1,he=null,_e=null,et=new r(0,0,pe,me),nt=new r(0,0,pe,me),rt=!1,at=new ai,ot=new ln,st=!1,ct=!1,lt=new D,ut=new q,dt=new r,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function ht(){return I===null?H:1}let U=n;function gt(e,n){return t.getContext(e,n)}let _t,en,W,tn,G,K,nn,rn,an,on,sn,cn,un,fn,pn,mn,hn,_n,er,tr,nr,rr,ir;try{let e={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cr,!1),t.addEventListener(`webglcontextrestored`,lr,!1),t.addEventListener(`webglcontextcreationerror`,dr,!1),U===null){let t=`webgl2`;if((U=gt(t,e))===null)throw gt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ar()}catch(e){throw t.removeEventListener(`webglcontextlost`,cr,!1),t.removeEventListener(`webglcontextrestored`,lr,!1),t.removeEventListener(`webglcontextcreationerror`,dr,!1),V(`WebGLRenderer: `+e.message),e}function ar(){_t=new ul(U),_t.init(),nr=new sg(U,_t),en=new pc(U,_t,e,nr),W=new ag(U,_t),en.reversedDepthBuffer&&h&&W.buffers.depth.setReversed(!0),ie=U.createFramebuffer(),P=U.createFramebuffer(),ae=U.createFramebuffer(),tn=new pl(U),G=new rh,K=new og(U,_t,W,G,en,nr,tn),nn=new ll(M),rn=new fs(U),rr=new dc(U,rn),an=new dl(U,rn,tn,rr),on=new hl(U,an,rn,rr,tn),_n=new ml(U,en,K),pn=new mc(G),sn=new nh(M,nn,_t,en,rr,pn),cn=new mg(M,G),un=new sh,fn=new mh(_t),hn=new uc(M,nn,W,on,v,c),mn=new ig(M,on,en),ir=new hg(U,tn,en,W),er=new fc(U,_t,tn),tr=new fl(U,_t,tn),tn.programs=sn.programs,M.capabilities=en,M.extensions=_t,M.properties=G,M.renderLists=un,M.shadowMap=mn,M.state=W,M.info=tn}y!==1009&&(j=new _l(y,t.width,t.height,s,i,a));let sr=new dg(M,U);this.xr=sr,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(e){e!==void 0&&e!==H&&(H=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){sr.isPresenting?b(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=n,t.width=Math.floor(e*H),t.height=Math.floor(n*H),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*H,me*H).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,H=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){b(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}j.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),W.viewport(le.copy(et).multiplyScalar(ht()).round())},this.getScissor=function(e){return e.copy(nt)},this.setScissor=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),W.scissor(ue.copy(nt).multiplyScalar(ht()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(e){W.setScissorTest(rt=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(hn.getClearColor())},this.setClearColor=function(){hn.setClearColor(...arguments)},this.getClearAlpha=function(){return hn.getClearAlpha()},this.setClearAlpha=function(){hn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=x.has(t)}if(e){let e=I.texture.type,t=S.has(e),n=hn.getClearColor(),r=hn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(C[0]=i,C[1]=a,C[2]=o,C[3]=r,U.clearBufferuiv(U.COLOR,0,C)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,U.clearBufferiv(U.COLOR,0,T))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cr,!1),t.removeEventListener(`webglcontextrestored`,lr,!1),t.removeEventListener(`webglcontextcreationerror`,dr,!1),j!==null&&j.dispose(),hn.dispose(),un.dispose(),fn.dispose(),K.dispose(),G.dispose(),nn.dispose(),on.dispose(),an.dispose(),rr.dispose(),ir.dispose(),sn.dispose(),sr.dispose(),sr.removeEventListener(`sessionstart`,hr),sr.removeEventListener(`sessionend`,gr),_r.stop()};function cr(e){e.preventDefault(),w(`WebGLRenderer: Context Lost.`),re=!0}function lr(){w(`WebGLRenderer: Context Restored.`),re=!1;let e=tn.autoReset,t=mn.enabled,n=mn.autoUpdate,r=mn.needsUpdate,i=mn.type;ar(),tn.autoReset=e,mn.enabled=t,mn.autoUpdate=n,mn.needsUpdate=r,mn.type=i}function dr(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fr(e){let t=e.target;t.removeEventListener(`dispose`,fr),function(e){(function(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){sn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&sn.releaseShaderCache(e)})(e),G.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=pt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=di(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=an.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rr.setup(i,r,s,n,c);let h,g=er;if(c!==null&&(h=rn.get(c),(g=tr).setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*ht()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*ht()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(_t.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rn.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pr(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),st===!0&&pn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,si(e,t,r),e.side=0,e.needsUpdate=!0,si(e,t,r),e.side=2):si(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),k=fn.get(n),k.init(t),te.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),N!==null&&N.updateLights(k.state.lightsArray),ct=this.localClippingEnabled,(st=pn.init(this.clippingPlanes,ct))===!0&&pn.setGlobalState(this.clippingPlanes,t),N!==null&&mn.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pr(o,n,t,e),r.add(o)}else pr(i,n,t,e),r.add(i)}}),k=te.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}_t.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mr=null;function hr(){_r.stop()}function gr(){_r.start()}let _r=new ds;_r.setAnimationLoop(function(e){mr&&mr(e)}),typeof self<`u`&&_r.setContext(self),this.setAnimationLoop=function(e){mr=e,sr.setAnimationLoop(e),e===null?_r.stop():_r.start()},sr.addEventListener(`sessionstart`,hr),sr.addEventListener(`sessionend`,gr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;N!==null&&N.renderStart(e,t);let n=sr.enabled===!0&&sr.isPresenting===!0,r=j!==null&&(I===null||n)&&j.begin(M,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sr.enabled===!0&&sr.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(sr.cameraAutoUpdate===!0&&sr.updateCamera(t),t=sr.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,I),k=fn.get(e,te.length),k.init(t),k.state.textureUnits=K.getTextureUnits(),te.push(k),lt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ot.setFromArrayCamera(t):at.setFromProjectionMatrix(lt,oe,t.reversedDepth),ct=this.localClippingEnabled,st=pn.init(this.clippingPlanes,ct),O=un.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,sr.enabled===!0&&sr.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&ei(e,t,-1/0,M.sortObjects)}ei(e,t,0,M.sortObjects),O.finish(),N!==null&&N.updateLights(k.state.lightsArray),M.sortObjects===!0&&O.sort(he,_e),(mt=sr.enabled===!1||sr.isPresenting===!1||sr.hasDepthSensing()===!1)&&hn.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),st===!0&&pn.beginShadows();let i=k.state.shadowsArray;if(mn.render(i,e,t),st===!0&&pn.endShadows(),(r&&j.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ni(n,r,e,i[t]);mt&&hn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ti(O,e,n,n.viewport)}}else r.length>0&&ni(n,r,e,t),mt&&hn.render(e),ti(O,e,t)}I!==null&&ce===0&&(K.updateMultisampleRenderTarget(I),K.updateRenderTargetMipmap(I)),r&&j.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),rr.resetDefaultState(),L=-1,R=null,te.pop(),te.length>0?(k=te[te.length-1],K.setTextureUnits(k.state.textureUnits),st===!0&&pn.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,N!==null&&N.renderEnd()};function ei(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&dt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(lt);let i=on.update(e),a=e.material;a.visible&&O.push(e,i,a,n,dt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=on.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),dt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),dt.copy(e.boundingSphere.center)),dt.applyMatrix4(e.matrixWorld).applyMatrix4(lt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,dt.z,s,t)}}else a.visible&&O.push(e,i,a,n,dt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ei(i[e],t,n,r)}function ti(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),st===!0&&pn.setGlobalState(M.clippingPlanes,n),r&&W.viewport(le.copy(r)),i.length>0&&ri(i,t,n),a.length>0&&ri(a,t,n),o.length>0&&ri(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function ni(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=_t.has(`EXT_color_buffer_half_float`)||_t.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new F(1,1,{generateMipmaps:!0,type:e?gn:dn,minFilter:f,samples:Math.max(4,en.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:g.workingColorSpace})}let i=k.state.transmissionRenderTarget[r.id],o=r.viewport||le;i.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(i),M.getClearColor(de),(fe=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),mt&&hn.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),st===!0&&pn.setGlobalState(M.clippingPlanes,r),ri(e,n,r),K.updateMultisampleRenderTarget(i),K.updateRenderTargetMipmap(i),_t.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ii(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(K.updateMultisampleRenderTarget(i),K.updateRenderTargetMipmap(i))}M.setRenderTarget(s,c,l),M.setClearColor(de,fe),d!==void 0&&(r.viewport=d),M.toneMapping=u}function ri(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ii(o,t,n,s,l,c)}}function ii(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function oi(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function si(e,t,n){t.isScene!==!0&&(t=pt);let r=G.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=sn.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=sn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ui(e,s),d}else s.uniforms=sn.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=sn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=pn.uniform),ui(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=oi(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ci(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=si(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function li(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=lp.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ui(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function di(e,t,n,r,i){t.isScene!==!0&&(t=pt),K.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:g.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=M.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=_===void 0?0:_.length,y=G.get(r),b=k.state.lights;if(st===!0&&(ct===!0||e!==R)){let t=e===R&&r.id===L;pn.setState(r,e,t)}let x=!1,S=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version||i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?x=!0:y.envMap===l?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==pn.numPlanes||y.numIntersection!==pn.numIntersection)?x=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===f&&y.morphNormals===p&&y.morphColors===m&&y.morphTargetsCount===v&&y.numLightProbeGrids===oi(k.state.lightProbeGridArray)?(y.outputColorSpace!==s||y.toneMapping!==h)&&(S=!0):x=!0:x=!0:(x=!0,y.__version=r.version);let C=y.currentProgram;(x===!0||S===!0)&&(C=S===!0?ci(r,t,i,s,h):si(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,C,y));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=y.uniforms;if(W.useProgram(C.program)&&(E=T=w=!0),r.id!==L&&(L=r.id,T=!0),w||R!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(U,`projectionMatrix`,e.projectionMatrix),D.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(U,ut.setFromMatrixPosition(e.matrixWorld)),en.logarithmicDepthBuffer&&D.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),R!==e&&(R=e,E=T=!0)}if(y.needsLights&&(b.state.sunShadowMap.length>0&&D.setValue(U,`sunShadowMap`,b.state.sunShadowMap,K),b.state.directionalShadowMap.length>0&&D.setValue(U,`directionalShadowMap`,b.state.directionalShadowMap,K),b.state.spotShadowMap.length>0&&D.setValue(U,`spotShadowMap`,b.state.spotShadowMap,K),b.state.pointShadowMap.length>0&&D.setValue(U,`pointShadowMap`,b.state.pointShadowMap,K)),i.isSkinnedMesh){D.setOptional(U,i,`bindMatrix`),D.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(U,`boneTexture`,e.boneTexture,K))}i.isBatchedMesh&&(D.setOptional(U,i,`batchingTexture`),D.setValue(U,`batchingTexture`,i._matricesTexture,K),D.setOptional(U,i,`batchingIdTexture`),D.setValue(U,`batchingIdTexture`,i._indirectTexture,K),D.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(U,`batchingColorTexture`,i._colorsTexture,K));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&_n.update(i,n,C),(T||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,D.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=e_()),T){if(D.setValue(U,`toneMappingExposure`,M.toneMappingExposure),y.needsLights&&fi(O,E),a&&r.fog===!0&&cn.refreshFogUniforms(O,a),cn.refreshMaterialUniforms(O,r,H,me,k.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=ee,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}lp.upload(U,li(y),O,K)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(lp.upload(U,li(y),O,K),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(U,`center`,i.center),D.setValue(U,`modelViewMatrix`,i.modelViewMatrix),D.setValue(U,`normalMatrix`,i.normalMatrix),D.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ir.update(n,C),ir.bind(n,C)}}return C}function fi(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),B=e.scissorTest,W.viewport(le),W.scissor(ue),W.setScissorTest(B),L=-1;return}if(o.__webglFramebuffer===void 0)K.setupRenderTarget(e);else if(o.__hasExternalTextures)K.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);K.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&K.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),B=e.scissorTest}else le.copy(et).multiplyScalar(H).round(),ue.copy(nt).multiplyScalar(H).round(),B=rt;if(n!==0&&(r=ie),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(le),W.scissor(ue),W.setScissorTest(B),i){let r=G.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}L=-1};function pi(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=en.textureFormatReadable(e.format),t.__typeReadable=en.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=pi(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,nr.convert(c),nr.convert(l),a)}finally{W.bindFramebuffer(U.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let f=pi(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,nr.convert(u),nr.convert(d),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),W.bindFramebuffer(U.READ_FRAMEBUFFER,o);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ft(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(p),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;K.setTexture2D(e,0),W.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nr.convert(t.format),_=nr.convert(t.type),v;t.isData3DTexture?(K.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(K.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(K.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,P),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&K.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?K.setTextureCube(e,0):e.isData3DTexture?K.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?K.setTexture2DArray(e,0):K.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){se=0,ce=0,I=null,W.reset(),rr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return oe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=g._getDrawingBufferColorSpace(e),t.unpackColorSpace=g._getUnpackColorSpace()}};async function n_(e){let t=await e.arrayBuffer(),n=new Uint8Array(t,0,2);n[0]===31&&n[1]===139&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer());let r=new DataView(t).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,r))),a={};for(let[e,[n,o,s]]of Object.entries(i.arrays))a[e]=new(n===`<f4`?Float32Array:n===`<u4`?Uint32Array:Int32Array)(t,4+r+o,s);return{meta:i,arrays:a}}function r_(e){let t=new li;return t.setAttribute(`position`,new L(e.pos,3)),t.setAttribute(`normal`,new L(e.nor,3)),t.setAttribute(`aUv`,new L(e.uv,2)),t.setAttribute(`aTint`,new L(e.tint,3)),t.setAttribute(`aLay`,new L(e.lay,2)),t.setIndex(new L(e.idx,1)),t}var i_=(e,t)=>new P(r_(e),t.facade),a_=class{p=[];n=[];u=[];c=[];i=[];quad(e,t,n,r){let i=this.p.length/3;e.forEach((e,i)=>{this.p.push(...e),this.n.push(...t[i]),this.u.push(n[i*2],n[i*2+1]),this.c.push(...r[i])}),this.i.push(i,i+1,i+2,i,i+2,i+3)}tube(e,t,n,r){for(let i=0;i<e.length-1;i++)for(let a=0;a<n;a++){let o=[],s=[];for(let[r,c]of[[i,a],[i,a+1],[i+1,a+1],[i+1,a]]){let i=-c/n*Math.PI*2,a=Math.cos(i),l=Math.sin(i);o.push([e[r][0]+a*t[r],e[r][1],e[r][2]+l*t[r]]),s.push([a,0,l])}this.quad(o,s,[.52,.54,.98,.54,.98,.98,.52,.98],[r,r,r,r])}}geo(){let e=new li;return e.setAttribute(`position`,new lo(this.p,3)),e.setAttribute(`normal`,new lo(this.n,3)),e.setAttribute(`uv`,new lo(this.u,2)),e.setAttribute(`color`,new lo(this.c,3)),e.setIndex(this.i),e}},o_=e=>()=>(e=e*1664525+0x3c6ef35f>>>0)/4294967296,s_=[.01,.01,.49,.01,.49,.49,.01,.49],c_=[.505,.02,.505,.48,.985,.48,.985,.02],l_=[.02,.55,.02,.95,.48,.95,.48,.55];function u_(e,t,n,r,i,a,o,s){i=Math.round(i);for(let c=0;c<i;c++){let l=1-2*(c+.5)/i,u=c*2.39996+t()*.5,d=Math.sqrt(1-l*l),f=.72+t()*.3,p=[Math.cos(u)*d,l,Math.sin(u)*d],m=new q(n[0]+p[0]*r[0]*f,n[1]+p[1]*r[1]*f,n[2]+p[2]*r[2]*f),h=new mt(t()*6,t()*6,t()*6),g=a*(.75+t()*.5),_=new q(1,0,0).applyEuler(h).multiplyScalar(g),v=new q(0,1,0).applyEuler(h).multiplyScalar(g),y=.5+.5*((l+1)/2),b=o.map((e,n)=>e+(s[n]-e)*y*(.8+t()*.35)),x=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>m.clone().addScaledVector(_,e).addScaledVector(v,t).toArray()),S=x.map(e=>new q(e[0]-n[0],(e[1]-n[1])*1.3+r[1]*.35,e[2]-n[2]).normalize().toArray());e.quad(x,S,s_,[b,b,b,b])}}function d_(e,t,n,r,i,a,o,s,c,l){for(let u=0;u<r;u++){let d=u*2.39996,f=.75-u/r*1.25+t()*.2,p=i*(.85+t()*.25),m=Math.cos(d),h=Math.sin(d),g=-h*a,_=m*a,v=0,y=0,b=f,x=[[0,0,0]];for(let e=1;e<=c;e++)v+=Math.cos(b)*p/c,y+=Math.sin(b)*p/c,b-=s/c*(1+e*.25),x.push([v,y,e/c]);let S=.72+t()*.4,C=l.map(e=>e*S);for(let t=0;t<c;t++){let[r,i,s]=x[t],[c,l,u]=x[t+1],d=(e,t,r)=>[n[0]+m*e+g*r,n[1]+t-Math.abs(r)*a*.3,n[2]+h*e+_*r],f=(e,t)=>[o[0]+(o[4]-o[0])*e,t?o[3]:o[1]],p=[m*.35,.9,h*.35];e.quad([d(r,i,-1),d(c,l,-1),d(c,l,1),d(r,i,1)],[p,p,p,p],[...f(s,0),...f(u,0),...f(u,1),...f(s,1)],[C,C,C,C])}}}var f_=[.62,.56,.48],p_=[.78,.72,.62];function m_(e,t){let n=new a_,r=o_(e*31+7),i=t?.45:1,a=t?1.45:1,o=t?4:7;if(e===0){if(n.tube([[0,-.3,0],[.12,1.2,0],[.45,5,.1],[.95,9.6,.2]],[.3,.19,.15,.13],o,p_),d_(n,r,[.95,9.6,.2],t?9:19,4.6,t?1.5:1.05,c_,1.75,t?2:4,[.52,.72,.34]),!t)for(let e=0;e<6;e++){let t=e*1.05,r=.95+Math.cos(t)*.3,i=.2+Math.sin(t)*.3;n.tube([[r,9,i],[r,9.2,i],[r,9.42,i]],[.05,.16,.05],5,[.62,.78,.3])}}else if(e===1){n.tube([[0,-.3,0],[0,2,0],[.2,4,.1]],[.62,.42,.36],o,f_);for(let e=0;e<(t?3:6);e++){let r=e/(t?3:6)*6.28;n.tube([[.2,3.6,.1],[Math.cos(r)*2.6,6,Math.sin(r)*2.6],[Math.cos(r)*5,7.6,Math.sin(r)*5]],[.26,.17,.07],4,f_)}u_(n,r,[0,8.2,0],[6.8,1.9,6.8],74*i,1.75*a,[.2,.33,.14],[.5,.68,.3])}else if(e===2)n.tube([[0,-.3,0],[0,1.6,0],[.15,3.6,0]],[.36,.25,.18],o,f_),u_(n,r,[0,5.3,0],[3,2.7,3],52*i,1.35*a,[.14,.28,.12],[.4,.6,.24]);else if(e===3){for(let e=0;e<4;e++){let t=e*1.57+.4;n.tube([[0,-.2,0],[Math.cos(t)*.5,1.2,Math.sin(t)*.5],[Math.cos(t)*1.2,2.5,Math.sin(t)*1.2]],[.15,.1,.06],4,[.7,.68,.62])}u_(n,r,[0,3,0],[1.8,1,1.8],26*i,.75*a,[.3,.46,.2],[.62,.78,.4]),u_(n,r,[0,3.35,0],[1.7,.8,1.7],9*i,.26,[1.4,1.2,.95],[1.9,1.6,1.5])}else if(e===4)for(let[e,i,o]of[[0,0,2.4],[.7,.4,1.8],[-.5,.6,1.5]])n.tube([[e,-.1,i],[e,o,i]],[.14,.09],5,[.62,.74,.42]),d_(n,r,[e,o,i],t?4:7,1.9,.34*a,l_,1.5,t?2:3,[.62,.82,.42]);else n.tube([[0,-.2,0],[0,2,0]],[.14,.1],5,f_),u_(n,r,[0,5,0],[.95,3.9,.95],34*i,.8*a,[.12,.26,.12],[.32,.52,.22]);return n.geo()}function h_(){let e=new a_,t=o_(3),n=[0,1,0];for(let r=0;r<10;r++){let r=t()*6.28,i=(t()-.5)*.5,a=(t()-.5)*.5,o=.07+t()*.1,s=Math.cos(r)*.012,c=Math.sin(r)*.012,l=(t()-.5)*.09,u=.8+t()*.5,d=[.13*u,.23*u,.05*u],f=[.27*u,.4*u,.1*u];e.quad([[i-s,0,a-c],[i+s,0,a+c],[i+l+s*.2,o,a+l],[i+l-s*.2,o,a+l]],[n,n,n,n],[.6,.6,.6,.6,.6,.6,.6,.6],[d,d,f,f])}return e.geo()}function g_(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new li;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=__(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=__(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function __(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ia:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new L(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function e1(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var t1=class{parts=[];add(e,t,n=[0,0,0],r=[0,0,0],i=1){e=e.index?e.toNonIndexed():e.clone();for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&e.deleteAttribute(t);let a=typeof i==`number`?[i,i,i]:i;e.applyMatrix4(new D().compose(new q(...n),new _a().setFromEuler(new mt(r[0],r[1],r[2])),new q(...a)));let o=e.attributes.position,s=new Float32Array(o.count*3),c=typeof t==`function`?null:new z(t);for(let e=0;e<o.count;e++)(c??t(o.getX(e),o.getY(e),o.getZ(e))).toArray(s,e*3);return e.setAttribute(`color`,new L(s,3)),this.parts.push(e),this}box(e,t,n,r,i=0,a=0,o=0,s=0){return this.add(new u(e,t,n),r,[i,a+t/2,o],[0,s,0])}cyl(e,t,n,r,i=0,o=0,s=0,c=10){return this.add(new a(t,e,n,c),r,[i,o+n/2,s])}lathe(e,t,n=0,r=0,i=0,a=32){return this.add(new fn(e.map(e=>new R(e[0],e[1])),a),t,[n,r,i])}geo(){let e=g_(this.parts);return this.parts.forEach(e=>e.dispose()),this.parts=[],e}};function n1(e,t,n,r,i,a,o=2){let s=(t,n,r,i,o,s)=>{let c=[[-t,o,-n],[t,o,-n],[t,o,n],[-t,o,n]],l=[[-r,s,-i],[r,s,-i],[r,s,i],[-r,s,i]],u=[];for(let e=0;e<4;e++){let t=(e+1)%4;u.push(...c[e],...l[t],...c[t],...c[e],...l[e],...l[t],...c[e],...c[t],...l[t],...c[e],...l[t],...l[e])}u.push(...l[0],...l[2],...l[1],...l[0],...l[3],...l[2]);let d=new li;d.setAttribute(`position`,new lo(u,3)),d.computeVertexNormals(),e.add(d,a)};if(o===1)return s(t,n,Math.max(.2,t-n*.92),.12,r,r+i);s(t,n,t-n*.36,n*.64,r,r+i*.24),s(t-n*.36,n*.64,Math.max(.3,t-n*.85),.14,r+i*.24,r+i)}function r1(e){let t=new t1;switch(e){case`stop`:t.box(3.6,.12,1.5,`#b8b2a4`,0,0,0).box(3.9,.1,1.9,`#1f5f8f`,0,2.5,0).box(3.9,.28,.06,`#e8c33a`,0,2.42,.95).box(3.3,1.3,.05,`#d9e2e2`,0,.85,-.65).box(2.8,.08,.4,`#8a5a36`,0,.55,-.38);for(let e of[-1.6,1.6])for(let n of[-.65,.6])t.box(.09,2.45,.09,`#55585a`,e,.1,n);return t.box(.06,2.7,.06,`#55585a`,2.3,0,.6).box(.5,.5,.05,`#1f5f8f`,2.3,2.5,.6).box(.3,.22,.06,`#f5f3ea`,2.3,2.64,.61).geo();case`signal`:return t.cyl(.08,.06,4.2,`#d8b62c`,0,0,0,8).box(.3,.95,.3,`#1b1b1b`,0,3.4,0).add(new nr(.09,8,6),`#e23a2e`,[-.13,4.15,0]).add(new nr(.09,8,6),`#6a5315`,[-.13,3.87,0]).add(new nr(.09,8,6),`#174d28`,[-.13,3.6,0]).geo()}}var i1=[[/bank|atm|financ|insur/,`#0f4c81`,`#fff`],[/restaurant|cafe|food|bakery|coffee|bar|tea/,`#b3271e`,`#fff2d0`],[/pharm|health|hospital|clinic|dent|medic/,`#0b7a4b`,`#fff`],[/hotel|resort|accom|hostel/,`#2b2a28`,`#ecc779`],[/school|college|educ|univers|train/,`#17467e`,`#ffe28a`],[/jewel|cloth|fashion|textile|shoe/,`#7a1f4d`,`#ffe9c9`],[/super|grocer|market|conven/,`#e08a12`,`#201a10`],[/temple|church|mosque|relig/,`#f3ecd8`,`#6c2a1a`]],a1=[[`#f4c51c`,`#1c1a17`],[`#1a6a8c`,`#fff`],[`#c8361f`,`#fff`],[`#f6f2e6`,`#1a3f78`],[`#1e7a4c`,`#fff6d6`],[`#33302c`,`#ffd35a`],[`#e9e4d6`,`#a3261b`]];function o1(e,t){let n=e.slice(0,64);if(!n.length)return null;let r=Math.ceil(n.length/2),i=t?1024:512,a=i/16,o=Math.max(a,r*a),s=document.createElement(`canvas`);s.width=i,s.height=o;let c=s.getContext(`2d`),l=[],u=[],d=[],f=[];n.forEach((e,t)=>{let[n,r,s,p,m,h,g,_,v]=e,y=i/2,b=t%2*y,x=Math.floor(t/2)*a,S=i1.find(e=>e[0].test(_)),C=a1[(g.length*7+g.charCodeAt(0))%a1.length],[w,T]=S?[S[1],S[2]]:C;c.fillStyle=w,c.fillRect(b,x,y,a),c.strokeStyle=T,c.globalAlpha=.5,c.lineWidth=2,c.strokeRect(b+4,x+4,y-8,a-8),c.globalAlpha=1,c.fillStyle=T,c.textAlign=`center`,c.textBaseline=`middle`;let ee=a*.56;c.font=`600 ${ee}px "Gemunu Libre", sans-serif`;let E=c.measureText(g).width;E>y-26&&(ee*=(y-26)/E,c.font=`600 ${ee}px "Gemunu Libre", sans-serif`),c.fillText(g,b+y/2,x+a/2+2);let D=Math.min(.95,h/5),O=r+Math.min(2.72,Math.max(2.1,v-D-.2)),k=m,A=-p,te=.72,j=l.length/3;for(let[e,t]of[[-1,0],[1,0],[1,1],[-1,1]])l.push(n+p*te+k*e*h/2,O+t*D,s+m*te+A*e*h/2),d.push(p,0,m),u.push((b+(e+1)/2*y)/i,1-(x+(1-t)*a)/o);f.push(j,j+1,j+2,j,j+2,j+3,j,j+2,j+1,j,j+3,j+2)});let p=new li;p.setAttribute(`position`,new lo(l,3)),p.setAttribute(`normal`,new lo(d,3)),p.setAttribute(`uv`,new lo(u,2)),p.setIndex(f);let m=new oi(s);m.colorSpace=or,m.anisotropy=4;let h=new T({map:m,roughness:.5,emissiveMap:m,emissive:`#ffffff`,emissiveIntensity:0});return new P(p,h)}var s1=12,c1=(e,t)=>(e+4096)*8192+(t+4096),l1=class{e=new Map;d=new Map;put(e,t,n,r,i,a){for(let o=Math.floor(n/s1);o<=Math.floor(i/s1);o++)for(let n=Math.floor(r/s1);n<=Math.floor(a/s1);n++){let r=c1(o,n),i=e.get(r);i?i.push(t):e.set(r,[t])}}edge(e,t,n,r,i,a){this.put(this.e,{ax:e,az:t,bx:n,bz:r,y0:i,y1:a},Math.min(e,n),Math.min(t,r),Math.max(e,n),Math.max(t,r))}disc(e,t,n,r){this.put(this.d,{x:e,z:t,r:n,y1:r},e-n,t-n,e+n,t+n)}ring(e,t,n){e.forEach((r,i)=>{let a=e[(i+1)%e.length];this.edge(r[0],r[1],a[0],a[1],t,n)})}resolve(e,t,n,r){let i=!1;for(let a=0;a<4;a++){let a=!1;for(let o=Math.floor((e.x-t)/s1);o<=Math.floor((e.x+t)/s1);o++)for(let s=Math.floor((e.z-t)/s1);s<=Math.floor((e.z+t)/s1);s++){let c=c1(o,s);for(let o of this.e.get(c)??[]){if(o.y1<n+.35||o.y0>r)continue;let s=o.bx-o.ax,c=o.bz-o.az,l=Math.max(0,Math.min(1,((e.x-o.ax)*s+(e.z-o.az)*c)/(s*s+c*c||1))),u=e.x-o.ax-s*l,d=e.z-o.az-c*l,f=Math.hypot(u,d);f<t-1e-4&&(f<1e-5?(e.x+=c*.01,e.z-=s*.01):(e.x+=u/f*(t-f),e.z+=d/f*(t-f)),a=i=!0)}for(let r of this.d.get(c)??[]){if(r.y1<n+.35)continue;let o=e.x-r.x,s=e.z-r.z,c=Math.hypot(o,s),l=t+r.r;if(c<l-1e-4){let t=c||1;e.x+=o/t*(l-c),e.z+=s/t*(l-c),a=i=!0}}}if(!a)break}return i}cast(e,t,n,r,i,a){let o=1,s=r-e,c=a-n,l=new Set,u=Math.max(1,Math.ceil(Math.hypot(s,c)/(s1*.5)));for(let r=0;r<=u;r++)for(let a of this.e.get(c1(Math.floor((e+s*r/u)/s1),Math.floor((n+c*r/u)/s1)))??[]){if(l.has(a))continue;l.add(a);let r=a.bx-a.ax,u=a.bz-a.az,d=s*u-c*r;if(Math.abs(d)<1e-9)continue;let f=((a.ax-e)*u-(a.az-n)*r)/d,p=((a.ax-e)*c-(a.az-n)*s)/d,m=t+(i-t)*f;f>=0&&f<o&&p>=0&&p<=1&&m<a.y1&&m>a.y0&&(o=f)}return o}},u1=class{pos=[];nor=[];uv=[];tint=[];lay=[];idx=[];n=0;v(e,t,n,r,i,a,o,s,c,l,u){return this.pos.push(e,t,n),this.nor.push(r,i,a),this.uv.push(o,s),this.tint.push(c[0],c[1],c[2]),this.lay.push(l,u),this.n++}quad(e,t,n,r,i,a,o,s,c,l,u,d=0){let f=this.v(e[0],e[1],e[2],i[0],i[1],i[2],a,o,l,u,d);this.v(t[0],t[1],t[2],i[0],i[1],i[2],s,o,l,u,d),this.v(n[0],n[1],n[2],i[0],i[1],i[2],s,c,l,u,d),this.v(r[0],r[1],r[2],i[0],i[1],i[2],a,c,l,u,d);let p=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],m=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],h=[p[1]*m[2]-p[2]*m[1],p[2]*m[0]-p[0]*m[2],p[0]*m[1]-p[1]*m[0]];h[0]*i[0]+h[1]*i[1]+h[2]*i[2]>=0?this.idx.push(f,f+1,f+2,f,f+2,f+3):this.idx.push(f,f+2,f+1,f,f+3,f+2)}box(e,t,n,r,i,a,o,s,c,l=.3){let u=Math.cos(o),d=Math.sin(o),f=(i,a,o)=>[e+u*i*n-d*a*r,o,t+d*i*n+u*a*r];for(let[e,t,o,p,m,h]of[[-1,-1,1,-1,0,-1],[1,-1,1,1,1,0],[1,1,-1,1,0,1],[-1,1,-1,-1,-1,0]]){let g=2*(m?r:n);this.quad(f(e,t,i),f(o,p,i),f(o,p,a),f(e,t,a),[u*m-d*h,0,d*m+u*h],0,0,g*l,(a-i)*l,s,c)}this.quad(f(-1,-1,a),f(1,-1,a),f(1,1,a),f(-1,1,a),[0,1,0],0,0,2*n*l,2*r*l,s,c),this.quad(f(-1,-1,i),f(1,-1,i),f(1,1,i),f(-1,1,i),[0,-1,0],0,0,2*n*l,2*r*l,s,c)}lathe(e,t,n,r,i,a){for(let o=0;o<n.length-1;o++)for(let s=0;s<r;s++){let c=s/r*Math.PI*2,l=(s+1)/r*Math.PI*2,[u,d]=n[o],[f,p]=n[o+1],m=(c+l)/2,h=Math.hypot(f-u,p-d)||1,g=(u-f)/h,_=(p-d)/h;this.quad([e+u*Math.cos(c),d,t+u*Math.sin(c)],[e+u*Math.cos(l),d,t+u*Math.sin(l)],[e+f*Math.cos(l),p,t+f*Math.sin(l)],[e+f*Math.cos(c),p,t+f*Math.sin(c)],[Math.cos(m)*_,g,Math.sin(m)*_],0,0,1,1,i,a)}}data(){return{pos:new Float32Array(this.pos),nor:new Float32Array(this.nor),uv:new Float32Array(this.uv),tint:new Float32Array(this.tint),lay:new Float32Array(this.lay),idx:new Uint32Array(this.idx)}}},d1=e=>[1,3,5].map(t=>{let n=parseInt(e.slice(t,t+2),16)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}),f1=(...e)=>e.map(d1);f1(`#efe9dc`,`#ebe4d4`,`#f1ede4`,`#e6e0d3`,`#e9e6de`),f1(`#b9bfc0`,`#b4b8b6`),f1(`#b5583a`,`#a34a32`,`#c0684a`,`#94452f`,`#8a5a48`),f1(`#9a9c98`,`#b3b2aa`,`#7d6a5c`,`#8c9aa0`,`#a4553c`),f1(`#a8a59c`,`#bcb8ae`,`#96948c`),d1(`#f6f3ea`),d1(`#8b8a84`),d1(`#d9a73a`),d1(`#2f8f6b`),f1(`#e2574c`,`#f0b429`,`#3aa6a0`,`#e88bb0`,`#5a8ed0`);var p1=e=>new z(e),m1=e=>p1(e).toArray(),h1=(e={})=>new T({vertexColors:!0,roughness:.7,...e}),g1=e=>(e.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)}),e),_1=([e,t,n,r,i],a=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([o,s])=>{let c=o*(n+a),l=s*(r+a);return[e+Math.cos(i)*c-Math.sin(i)*l,t+Math.sin(i)*c+Math.cos(i)*l]}),e0=(e,t)=>{let n=new io;return n.position.set(e.obb[0],t,e.obb[1]),n.rotation.y=-e.obb[4],n};function t0(e,t,n,r,i,a,o,s,c,l,u,d=.8){let f=[t.ring,...t.holes],p=(r-n)/i;f.forEach(l=>{let u=ca.area(l.map(e=>new R(...e))),f=l===t.ring?u>0:u<0;l.forEach((t,u)=>{let m=l[(u+1)%l.length],h=Math.hypot(m[0]-t[0],m[1]-t[1]);if(h<.05)return;let g=f?1:-1,_=[(m[1]-t[1])/h*g,0,-(m[0]-t[0])/h*g],v=Math.max(1,Math.round(h/a)),y=(n,r,i,a,s)=>e.quad([t[0],n,t[1]],[m[0],n,m[1]],[m[0],r,m[1]],[t[0],r,t[1]],_,0,i,v,a,o,s,u*.01);y(n-1.5,n,0,.3,hi.trim),y(n,n+p,0,1,h<1.5?hi.plain:s),i>1&&y(n+p,r,1,i,h<1.5?hi.plain:c),y(r,r+d,0,d/3,hi.trim)})});let m=f.flat(),h=m.map(t=>e.v(t[0],r,t[1],0,1,0,t[0]*.3,t[1]*.3,u,l,0)),g=f.map(e=>e.map(e=>new R(...e)));for(let t of ca.triangulateShape(g[0],g.slice(1))){let[n,r,i]=t.map(e=>m[e]),a=(r[0]-n[0])*(i[1]-n[1])-(r[1]-n[1])*(i[0]-n[0]);e.idx.push(h[t[0]],h[t[a>0?2:1]],h[t[a>0?1:2]])}}function n0(e,t,n,r){let i=`#a9a294`,o=Math.cos(r),s=Math.sin(r),c=(e,r,i)=>[t+o*e-s*i,r,n+s*e+o*i];e.box(1.5,.9,1,`#8f897c`,t,0,n,-r),e.add(new nr(.42,10,8),i,c(-.2,1.3,0),[0,-r,0],[1.25,1,.85]).add(new a(.24,.36,.95,9),i,c(.18,1.6,0),[0,-r,0]).add(new nr(.38,10,8),`#978f80`,c(.2,2.18,0)).add(new nr(.25,9,7),i,c(.46,2.2,0));for(let t of[-.2,.2])e.add(new a(.09,.11,.8,6),i,c(.45,1.28,t))}function r0(e,t,n,r,i,o,s){let c=(e,a,s)=>[t+i*(Math.cos(o)*e-Math.sin(o)*s),n+i*a,r+i*(Math.sin(o)*e+Math.cos(o)*s)],l=new nr(1,10,8);e.add(l,s,c(.12,.2,0),[0,-o,0],[.5*i,.2*i,.72*i]).add(new a(.34,.3,.8,10),s,c(0,.66,0),[0,-o,0],[.72*i,i,i]).add(l,s,c(0,1.02,0),[0,-o,0],[.24*i,.16*i,.42*i]).add(l,s,c(.02,1.36,0),[0,0,0],.2*i).add(l,s,c(0,1.57,0),[0,0,0],[.09*i,.1*i,.09*i])}var i0={"lotus-tower":e=>{let t=Object.values(e.footprints)[0],n=new io,r=e.y;n.position.set(e.x,0,e.z);let i=new t1,o=e=>6.6+9.5*Math.exp(-e/26);i.lathe([[0,r],[41,r],[41,r+.5],[39.5,r+.5],[39.5,r+6],[40.6,r+6.4],[40.6,r+7.4],[36,r+7.6],[35,r+12.4],[36,r+12.8],[36,r+13.6],[30,r+13.8],[25,r+18.5],[21,r+19.4],[15,r+25]],(e,t)=>p1(t>r+13.5?`#dfe6dc`:`#ece9df`),0,0,0,64);for(let e=0;e<48;e++){let t=e/48*Math.PI*2;i.box(.5,5.4,1.1,`#c9d2c8`,Math.cos(t)*39.6,r+.5,Math.sin(t)*39.6,-t)}let s=new a(1,1,198,72,60,!0),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=c.getY(e)+99+14,n=Math.atan2(c.getZ(e),c.getX(e)),i=o(t)*(1+.13*Math.abs(Math.cos(n*4))**3);c.setXYZ(e,Math.cos(n)*i,t+r,Math.sin(n)*i)}s.computeVertexNormals(),i.add(s,(e,t,n)=>{let r=Math.abs(Math.cos(Math.atan2(n,e)*4))**3;return p1(`#7fa98a`).lerp(p1(`#d6e3d2`),r*.85).multiplyScalar(.86+t/215*.16)}),i.lathe([[7.4,205],[12,212],[15.5,219],[17.5,224]].map(e=>[e[0],e[1]+r]),`#5d8f6c`,0,0,0,48),i.lathe([[16.6,244],[15,249],[10.5,253],[6,255.5],[4.4,262],[3.6,264]].map(e=>[e[0],e[1]+r]),`#cfc9d6`,0,0,0,48);for(let e=0;e<9;e++){let t=262+94/9*e,n=2.3*.79**e;i.cyl(n,n*.82,94/9,e%2?`#f2f0ea`:`#c9392f`,0,r+t,0,12)}let l=new P(i.geo(),h1({roughness:.55}));l.name=`lotus-body`;let u=new P(new a(18.6,17.4,20,48,5,!0).translate(0,r+234,0),new T({color:`#35505c`,roughness:.08,metalness:.55,emissive:`#ffb45a`,emissiveIntensity:0})),d=new t1;for(let e=0;e<6;e++)d.cyl(18.3+e*.24,18.35+e*.24,.5,`#e9e6ee`,0,r+224+e*4,0,48);let f=new P(new a(39.75,39.75,3.4,64,1,!0).translate(0,r+2.6,0),new T({color:`#4c6a70`,roughness:.1,metalness:.4,emissive:`#ffcf8a`,emissiveIntensity:0})),p=[],m=[],h=[],g=(e,t,n,i,a,o,s,c,l,u)=>{for(let d=0;d<e;d++){let f=(d+t)/e*Math.PI*2,g=p.length/3,_=p1(l),v=p1(u);for(let e=0;e<=14;e++)for(let t=0;t<=8;t++){let l=e/14,u=t/8*2-1,d=c*Math.sin(Math.PI*Math.min(1,.13+l*.87))**.62,h=a+(o-a)*Math.sin(Math.min(1,l*1.45)*Math.PI/2)+(s-o)*Math.max(0,(l-.55)/.45)**2-u*u*.9,g=f+u*d/Math.max(h,8),y=_.clone().lerp(v,l*l*.9+.1*(1-u*u));p.push(Math.cos(g)*h,r+n+l*i,Math.sin(g)*h),m.push(y.r,y.g,y.b)}for(let e=0;e<14;e++)for(let t=0;t<8;t++){let n=g+e*9+t;h.push(n,n+8+1,n+1,n+1,n+8+1,n+8+2)}}};g(8,0,209,40,9,22.5,18,8.2,`#4b2a86`,`#e2659f`),g(8,.5,207,33,8.5,23.6,22.6,8.4,`#3c2478`,`#c94f9c`),g(8,0,206,20,8,21.4,25,7.4,`#3f6f58`,`#8d5fb4`);let _=new li;_.setAttribute(`position`,new lo(p,3)),_.setAttribute(`color`,new lo(m,3)),_.setIndex(h),_.computeVertexNormals();let v=h1({side:2,roughness:.38,emissive:`#c23c9a`,emissiveIntensity:0}),y=new P(_,v);return n.add(l,u,new P(d.geo(),h1()),f,y),g1(n),{group:n,walls:[{ring:t.ring,y0:r-2,y1:r+14}],discs:[],platforms:[],glow:[v,u.material,f.material]}},wtc:(e,t)=>{let n=Object.values(e.footprints)[0],r=new u1,i=new io,a=e.y,[o,s,c,,l]=n.obb,u=m1(`#dfe2e0`);t0(r,n,a,a+19,5,3.8,m1(`#dcd8cc`),hi.lobby,hi.ribbon,hi.slab,m1(`#b5b1a6`));for(let t of[-1,1]){let i=o+Math.cos(l)*t*c*.5,d=s+Math.sin(l)*t*c*.5,f=16.5,p=[[-11.3,-16.5],[11.3,-16.5],[f,-11.3],[f,11.3],[11.3,f],[-11.3,f],[-16.5,11.3],[-16.5,-11.3]].map(([e,t])=>[i+Math.cos(l)*e-Math.sin(l)*t,d+Math.sin(l)*e+Math.cos(l)*t]),m=a+e.height_m-9;t0(r,{ring:p,holes:[],obb:n.obb},a+19,m,35,3.4,u,hi.ribbon,hi.ribbon,hi.slab,m1(`#a8a59c`),1.5),t0(r,{ring:p.map(([e,t])=>[i+(e-i)*.72,d+(t-d)*.72]),holes:[],obb:n.obb},m,m+6,1,3.4,u,hi.curtain,hi.curtain,hi.slab,m1(`#8f8d86`),.6),r.box(i,d,.25,.25,m+6,a+e.height_m,l,m1(`#c8cac8`),hi.trim);for(let e=1;e<6;e++)r.box(i,d,16.75,11.4,a+19+e*20.6,a+19+e*20.6+.7,l,u,hi.trim)}return i.add(i_(r.data(),t)),{group:g1(i),walls:[{ring:n.ring,y0:a-2,y1:a+19}],discs:[],platforms:[]}},museum:(e,t)=>{let n=Object.values(e.footprints)[0],r=new u1,i=new io,o=e.y,s=m1(`#f7f4ea`),c=12.4;t0(r,n,o,o+c,2,4.1,s,hi.arcade,hi.colonialUp,hi.slab,m1(`#b9b2a2`),1.1),n.ring.forEach((e,t)=>{let i=n.ring[(t+1)%n.ring.length],a=Math.hypot(i[0]-e[0],i[1]-e[1]);if(a<3)return;let l=Math.atan2(i[1]-e[1],i[0]-e[0]),u=(e[0]+i[0])/2,d=(e[1]+i[1])/2;r.box(u,d,a/2+.35,.42,o+c/2-.2,o+c/2+.15,l,s,hi.trim),r.box(u,d,a/2+.5,.62,o+c-.2,o+c+.22,l,s,hi.trim);for(let t=1;t<a;t+=2.2){let n=t/a;r.box(e[0]+(i[0]-e[0])*n,e[1]+(i[1]-e[1])*n,.2,.2,o+c+1.1,o+c+1.75,l,s,hi.trim)}});let l=n.ring[2],u=n.ring[5],d=Math.atan2(u[1]-l[1],u[0]-l[0]),f=(l[0]+u[0])/2,p=(l[1]+u[1])/2,m=new io;m.position.set(f,o,p),m.rotation.y=-d;let h=new t1;for(let e of[-5.2,-1.8,1.8,5.2])h.cyl(.42,.34,5.2,`#f7f4ea`,e,.3,7.2,14).box(1.1,.35,1.1,`#f7f4ea`,e,5.4,7.2);h.box(13,.3,9,`#cfc8b8`,0,0,3).box(13.2,.7,9,`#f7f4ea`,0,5.75,3).box(13.2,1,.25,`#f7f4ea`,0,6.4,7.4),h.add(new a(0,6.4,2.5,3),`#f7f4ea`,[0,o*0+c+2.2,.3],[0,Math.PI/6+Math.PI,0],[1.35,1,.16]),m.add(new P(h.geo(),h1())),i.add(i_(r.data(),t),m);let g=Math.cos(d),_=Math.sin(d),v=(e,t)=>[f+g*e-_*t,p+_*e+g*t];return{group:g1(i),walls:[{ring:n.ring,y0:o-2,y1:o+c},...n.holes.map(e=>({ring:e,y0:o-2,y1:o+c}))],discs:[-5.2,-1.8,1.8,5.2].map(e=>({x:v(e,7.2)[0],z:v(e,7.2)[1],r:.45,y1:o+6})),platforms:[{ring:[v(-6.5,-1.5),v(6.5,-1.5),v(6.5,7.5),v(-6.5,7.5)],y:o+.3}]}},"independence-hall":e=>{let t=Object.values(e.footprints)[0],n=e0(t,e.y),[r,i,o,s,c]=t.obb,l=new t1,u=`#c9c1b0`,d=[];l.box(o*2,.32,s*2,`#b5ad9c`,0,0,0).box(o*2-1.2,.3,s*2-1.2,`#c6beac`,0,.3,0);let f=o-1.8,p=[-s+1.6,-s*.42,s*.42,s-1.6];for(let t=0;t<12;t++)for(let n of p){let o=-f+t*2*f/11;l.box(.95,.7,.95,u,o,.6,n).cyl(.36,.33,1.5,u,o,1.3,n,8).box(.74,.55,.74,`#d6cfbe`,o,2.6,n).cyl(.33,.31,2.2,u,o,3.15,n,8).box(.7,.3,.7,`#d6cfbe`,o,5.3,n).add(new a(.85,.36,.9,4),`#d6cfbe`,[o,6.05,n],[0,Math.PI/4,0]).box(1.5,.3,1.1,u,o,6.5,n),d.push({x:r+Math.cos(c)*o-Math.sin(c)*n,z:i+Math.sin(c)*o+Math.cos(c)*n,r:.5,y1:e.y+7.2})}l.box(o*2-1.4,.55,s*2-1.4,`#bdb5a3`,0,6.75,0),n1(l,o+.9,s+.9,7.3,6.4,`#7c5a48`);for(let t=0;t<9;t++)for(let n of[-1,1]){let a=-f+(t+.5)*2*f/9,o=n*(s+1.5);n0(l,a,o,n>0?Math.PI/2:-Math.PI/2),d.push({x:r+Math.cos(c)*a-Math.sin(c)*o,z:i+Math.sin(c)*a+Math.cos(c)*o,r:.75,y1:e.y+2.4})}return n.add(new P(l.geo(),h1({roughness:.85}))),{group:g1(n),walls:[],discs:d,platforms:[{ring:_1(t.obb),y:e.y+.32},{ring:_1(t.obb,-.6),y:e.y+.6}]}},gangaramaya:e=>{let t=new io,n=e.y,r=[],i=Object.keys(e.footprints),a=e.footprints[i[0]];return Object.values(e.footprints).forEach((e,i)=>{let[,,o,s]=e.obb,c=new t1,l=e0(e,n);if(r.push({ring:e.ring,y0:n-2,y1:n+(i?6:2)}),e===a){for(let e=0;e<4;e++)c.box(o*2-1-e*4.4,.95,s*2-1-e*4.4,e%2?`#bcb4a2`:`#c8c0ae`,0,e*.95,0);for(let e=0;e<3;e++){let t=o-1.7-e*2.2,n=s-1.7-e*2.2,r=Math.floor(t*2/3.1);for(let i=0;i<=r;i++)for(let a of[-1,1]){let o=-t+i*2*t/r;i%2?r0(c,o,.95*(e+1),a*n,1.05,a*Math.PI/2,`#c2ae7c`):c.lathe([[.72,0],[.72,.15],[.62,.2],[.66,.55],[.5,1],[.2,1.2],[.15,1.4],[.02,2]],`#b0a896`,o,.95*(e+1),a*n,12)}}c.lathe([[3,0],[3,.4],[2.6,.5],[2.75,1.6],[2.2,3],[1,3.8],[.8,4],[.8,4.6],[.4,4.9],[.04,8]],`#f5f2e8`,0,3.8,0,28)}else{let e=o-1.6,t=s-1.6,n=5.2;c.box(o*2,.5,s*2,`#b9ae98`,0,0,0).box(e*2-1.6,n,t*2-1.6,`#f6f1e2`,0,.5,0);for(let r of[-1,1]){let i=Math.max(3,Math.round(e*2/2.7));for(let a=0;a<=i;a++)c.cyl(.2,.17,4.8,`#efe6cd`,-e+a*2*e/i,.5,r*t,8).box(.5,.25,.5,`#c9973e`,-e+a*2*e/i,n,r*t);let a=Math.max(2,Math.round(t*2/2.7));for(let n=1;n<a;n++)c.cyl(.2,.17,4.8,`#efe6cd`,r*e,.5,-t+n*2*t/a,8);c.box(1.8,3,.12,`#6e2f1c`,0,.5,r*(t-.78));for(let n of[-.55,.55])c.box(.9,1.5,.1,`#54705c`,n*e,1.7,r*(t-.78))}n1(c,o+.4,s+.4,5.7,Math.min(6,s*.62),`#a4502f`),c.cyl(.12,.02,1.6,`#e0ae3c`,0,5.7+Math.min(6,s*.62),0,8)}l.add(new P(c.geo(),h1())),t.add(l)}),{group:g1(t),walls:r,discs:[],platforms:[]}},"clock-tower":e=>{let t=Object.values(e.footprints)[0],n=e0(t,e.y),r=t.obb[2],i=new t1,o=`#efe9da`,s=`#cbbfa6`;i.box(r*2,5,r*2,s).box(r*2+.5,.4,r*2+.5,o,0,5,0).box(r*1.72,12,r*1.72,o,0,5.4,0).box(r*2,.5,r*2,s,0,17.4,0).box(r*1.62,4.4,r*1.62,o,0,17.9,0).box(r*2.05,.5,r*2.05,s,0,22.3,0).cyl(1.5,1.5,1.1,o,0,22.8,0,16).cyl(1.15,1.15,2,`#6d8b92`,0,23.9,0,12).lathe([[1.6,0],[1.4,.5],[.8,1.2],[.1,1.6],[.05,3.1]],`#5d6b62`,0,25.9,0,16);for(let e=0;e<4;e++){let t=e*Math.PI/2,n=Math.cos(t),o=Math.sin(t),s=r*.81;i.add(new a(1.35,1.35,.14,28),`#3a3228`,[n*s,20.1,o*s],[0,-t,Math.PI/2]).add(new a(1.2,1.2,.16,28),`#fbf8ee`,[n*(s+.02),20.1,o*(s+.02)],[0,-t,Math.PI/2]).add(new u(.06,.95,.09),`#1d1a16`,[n*(s+.13),20.45,o*(s+.13)],[0,-t,0]).add(new u(.06,.09,.7),`#1d1a16`,[n*(s+.13)-o*.28,20.1,o*(s+.13)+n*.28],[0,-t,0]);for(let e=0;e<3;e++)i.box(.12,1.7,.8,`#4c5b4e`,n*r*.87,7+e*3.4,o*r*.87,-t)}return n.add(new P(i.geo(),h1())),{group:g1(n),walls:[{ring:t.ring,y0:e.y-2,y1:e.y+22}],discs:[],platforms:[]}}},a0=new q(0,1,0),o0=new D,s0=new _a,c0=new q,l0=new q,u0={house:`#d8c8ac`,shop:`#d9cdb8`,apartment:`#ddd5c6`,office:`#c4cdd2`,colonial:`#e0d3ba`,industrial:`#a9adaa`,public:`#dcd5c6`,temple:`#efeadb`,kovil:`#d9a08a`,mosque:`#e9e8dd`,church:`#ebe6d8`},d0=class{q;sky;root=new io;mats;manifest;base;worker;jobs=new Map;seq=0;tiles=new Map;pending=new Set;failed=new Map;ready=[];farBoxes=new Map;global=new l1;platforms=[];leafGeo=new Map;propGeo=new Map;glow=[];built=new Map;sea;errors=0;constructor(e,t,n){this.q=e,this.sky=t,this.base=n,this.mats=cr(e.tex,e.aniso),this.worker=new Worker(new URL(new URL(`tile.worker-DNYmVXzD.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.worker.onmessage=e=>{let t=this.jobs.get(e.data.id);this.jobs.delete(e.data.id),t?.(e.data)},this.worker.onerror=e=>{this.errors++,console.error(`tile worker`,e.message)}}url=e=>new URL(`${this.base}world/${this.manifest?.id??``}/${e}`,document.baseURI).href;async load(e,t){t(.05,`Reading the city plan`);let n=await fetch(new URL(`${this.base}world/${e}/city.json`,document.baseURI));if(!n.ok)throw Error(`City data could not be loaded (HTTP ${n.status})`);this.manifest=await n.json(),t(.15,`Laying out the skyline`);let r=await fetch(this.url(`far.bin`));if(!r.ok)throw Error(`Skyline data could not be loaded (HTTP ${r.status})`);this.buildFar(await n_(r)),t(.3,`Raising the landmarks`);for(let e of this.manifest.landmarks)e.model&&i0[e.model]&&this.addLandmark(e);this.buildDecks(),this.sea=new P(new pe(24e3,24e3,1,1).rotateX(-Math.PI/2),this.sky.water),this.sea.renderOrder=-1,this.root.add(this.sea)}addLandmark(e){let t=i0[e.model](e,this.mats);this.built.set(e.id,t),this.root.add(t.group),t.glow&&this.glow.push(...t.glow);for(let e of t.walls)this.global.ring(e.ring,e.y0,e.y1);for(let e of t.discs)this.global.disc(e.x,e.z,e.r,e.y1);for(let e of t.platforms)this.platforms.push({...e,x0:Math.min(...e.ring.map(e=>e[0])),x1:Math.max(...e.ring.map(e=>e[0])),z0:Math.min(...e.ring.map(e=>e[1])),z1:Math.max(...e.ring.map(e=>e[1]))})}buildFar({meta:e,arrays:t}){let n=new Float32Array(t.pos),r=new Float32Array(n.length),i=new Float32Array(n.length);for(let e=1;e<i.length;e+=3)i[e]=1;let a={road:new z(`#85827a`),grass:new z(`#6f8a45`),urban:new z(`#8f8d68`)},o=[];for(let[n,i,s]of e.groups)if(n!==`lake`){for(let e=i;e<i+s;e++)a[n].toArray(r,t.idx[e]*3);o.push(i,s)}let s=new li;s.setAttribute(`position`,new L(n,3)),s.setAttribute(`normal`,new L(i,3)),s.setAttribute(`color`,new L(r,3));let c=new Uint32Array(t.idx),l=e.groups.find(e=>e[0]===`lake`),d=s.clone();s.setIndex(new L(c.slice(0,l[1]),1)),d.setIndex(new L(c.slice(l[1],l[1]+l[2]),1));let f=d.attributes.position;for(let e=l[1];e<l[1]+l[2];e++)f.setY(c[e],.4);let p=new P(s,this.mats.farGround);p.receiveShadow=!1,this.root.add(p,new P(d,this.sky.lake));let m=t.boxes,h=new Map;for(let e=0;e<m.length;e+=11){let t=Math.round(m[e+8]),n=`${Math.floor(t/100)}_${t%100}`,r=h.get(n);r?r.push(e):h.set(n,[e])}let g=new u(1,1,1).translate(0,.5,0),_=new z;for(let[t,n]of h){let r=new ua(g,this.mats.far,n.length);n.forEach((t,n)=>{let i=Math.sqrt(Math.min(1,m[t+9]));o0.compose(c0.set(m[t],0,m[t+1]),s0.setFromAxisAngle(a0,-m[t+4]),l0.set(m[t+2]*2*i,m[t+5],m[t+3]*2*i)),r.setMatrixAt(n,o0);let a=.86+m[t+7]%97/97*.24;r.setColorAt(n,(m[t+10]>=0?_.setHex(m[t+10]):_.set(u0[e.kinds[m[t+6]]])).multiplyScalar(a))}),r.computeBoundingSphere(),this.farBoxes.set(t,r),this.root.add(r)}}buildDecks(){let e=[],t=[],n=[],r=(r,i,a,o,s)=>{let c=e.length/3;e.push(...r,...i,...a,...o);for(let e=0;e<4;e++)t.push(...s);n.push(c,c+1,c+2,c,c+2,c+3)},i=new z(`#5b5a56`).toArray(),a=new z(`#b9b5a9`).toArray(),o=new z(`#8d8a80`).toArray();for(let e of this.manifest.decks){let t=e.p.map((t,n)=>{let r=e.p[Math.max(0,n-1)],i=e.p[Math.min(e.p.length-1,n+1)],a=Math.hypot(i[0]-r[0],i[1]-r[1])||1;return{x:t[0],z:t[1],y:Math.max(t[2],1.8)+.06,c:t[3],pier:t[4],nx:-(i[1]-r[1])/a,nz:(i[0]-r[0])/a}}),n=e.w/2+.6,s=(e,t,n)=>[e.x+e.nx*t,e.y+n,e.z+e.nz*t];for(let e=0;e<t.length-1;e++){let c=t[e],l=t[e+1];r(s(c,-n,0),s(c,n,0),s(l,n,0),s(l,-n,0),i),r(s(c,-n,-1.5),s(l,-n,-1.5),s(l,n,-1.5),s(c,n,-1.5),o);for(let e of[-1,1])r(s(c,e*n,-1.5),s(c,e*n,.95),s(l,e*n,.95),s(l,e*n,-1.5),a),r(s(c,e*(n-.25),0),s(c,e*(n-.25),.95),s(l,e*(n-.25),.95),s(l,e*(n-.25),0),a),r(s(c,e*n,.95),s(c,e*(n-.25),.95),s(l,e*(n-.25),.95),s(l,e*n,.95),a);if(c.c<4.2)for(let e of[-1,1]){let t=s(c,e*n,0),r=s(l,e*n,0);this.global.edge(t[0],t[2],r[0],r[2],-5,c.y+1)}if(c.c>3&&c.pier&&e%5==2){let e=c.y-c.c-1.5,t=c.y-1.4,i=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>[c.x+e,c.z+t]);i.forEach((n,o)=>{let s=i[(o+1)%4];r([n[0],e,n[1]],[s[0],e,s[1]],[s[0],t,s[1]],[n[0],t,n[1]],a)});let o=[s(c,-n*.8,-1.45),s(c,n*.8,-1.45),s(c,n*.8,-2.6),s(c,-n*.8,-2.6)];r(o[0],o[1],o[2],o[3],a),this.global.ring(i,e,t)}}}if(!e.length)return;let s=new li;s.setAttribute(`position`,new lo(e,3)),s.setAttribute(`color`,new lo(t,3)),s.setIndex(n),s.computeVertexNormals();let c=new P(s,new T({vertexColors:!0,roughness:.9,side:2}));c.castShadow=c.receiveShadow=!0,this.root.add(c)}leaf(e,t){let n=`${e}_${t}`,r=this.leafGeo.get(n);return r||this.leafGeo.set(n,r=m_(e,t)),r}prop(e){let t=this.propGeo.get(e);return t||this.propGeo.set(e,t=r1(e)),t}update(e,t){let n=this.manifest,r=n.tile,i=this.q.radius,a=[],o=(i,a)=>{let o=n.x0+i*r,s=n.z0+a*r;return Math.hypot(Math.max(o-e,0,e-o-r),Math.max(s-t,0,t-s-r))},s=Math.ceil(i/r)+1,c=Math.floor((e-n.x0)/r),l=Math.floor((t-n.z0)/r);for(let e=Math.max(0,c-s);e<=Math.min(n.nx-1,c+s);e++)for(let t=Math.max(0,l-s);t<=Math.min(n.nz-1,l+s);t++){let n=o(e,t);n<i&&a.push({k:`${e}_${t}`,i:e,j:t,d:n})}a.sort((e,t)=>e.d-t.d);let u=0;for(let e of a){if(this.tiles.has(e.k)||(u++,this.pending.has(e.k)||this.pending.size>=3||(this.failed.get(e.k)??0)>performance.now()))continue;this.pending.add(e.k);let t=++this.seq;this.jobs.set(t,t=>{t.data?this.ready.push({k:e.k,d:t.data,i:e.i,j:e.j}):(this.errors++,console.warn(`tile`,e.k,t.error),this.pending.delete(e.k),this.failed.set(e.k,performance.now()+4e3))}),this.worker.postMessage({id:t,url:this.url(`t_${e.i}_${e.j}.bin`),ox:n.x0+e.i*r,oz:n.z0+e.j*r})}let d=this.ready.shift();d&&(this.pending.delete(d.k),o(d.i,d.j)<i+120&&this.addTile(d.k,d.i,d.j,d.d));for(let[e,t]of this.tiles){let n=o(t.i,t.j);if(n>i+160){this.dropTile(e,t);continue}let r=n<this.q.leafNear;if(r!==t.near){t.near=r;for(let e of t.trees)e.mesh.geometry=this.leaf(e.id,+!r)}for(let e of t.trees)e.mesh.castShadow=n<90}return this.sea.position.set(Math.round(e/50)*50,0,Math.round(t/50)*50),u}instanced(e,t,n,r,i,a=!0){if(!n)return null;let o=new ua(e,t,n);for(let e=0;e<n;e++)r(e),o.setMatrixAt(e,o0);return o.castShadow=a,o.receiveShadow=!0,o.computeBoundingSphere(),i.add(o),o}addTile(e,t,n,r){let i=this.manifest,a=i.x0+t*i.tile,o=i.z0+n*i.tile,s=new io,c=new l1,l=this.mats;s.position.set(a,0,o);let u={i:t,j:n,ox:a,oz:o,data:r,group:s,col:c,trees:[],sign:null,near:!1};if(r.ground.idx.length){let e=new P(r_(r.ground),l.ground);e.receiveShadow=!0,s.add(e)}if(r.skirt.idx.length){let e=new P(r_(r.skirt),l.ground);e.receiveShadow=!0,s.add(e),e.material.side=2}if(r.wear.idx.length){let e=new li;e.setAttribute(`position`,new L(r.wear.pos,3)),e.setAttribute(`aAt`,new L(r.wear.at,3)),e.setIndex(new L(r.wear.idx,1));let t=new P(e,l.wear);t.renderOrder=-1,s.add(t)}if(r.quads.idx.length){let e=new li;e.setAttribute(`position`,new L(r.quads.pos,3)),e.setAttribute(`color`,new L(r.quads.col,3)),e.setAttribute(`normal`,new L(new Float32Array(r.quads.pos.length).map((e,t)=>+(t%3==1)),3)),e.setIndex(new L(r.quads.idx,1));let t=new P(e,l.quads);t.receiveShadow=!0,s.add(t)}if(r.buildings.idx.length){let e=i_(r.buildings,l);e.castShadow=e.receiveShadow=!0,s.add(e)}let d=(e,t,n,r,i=1)=>o0.compose(c0.set(e,t,n),s0.setFromAxisAngle(a0,-r),l0.set(i,i,i)),f=r.trees,p=[[],[],[],[],[],[]];for(let e=0;e<f.length;e+=6)p[f[e+3]]?.push(e),c.disc(a+f[e],o+f[e+2],f[e+3]===1?.5:.28,f[e+1]+5);p.forEach((e,t)=>{let n=this.instanced(this.leaf(t,1),l.leaves,e.length,t=>{let n=e[t],r=f[n+4];d(f[n],f[n+1],f[n+2],f[n]*7.7+f[n+2]*3.1,r)},s,!1);n&&u.trees.push({mesh:n,id:t})});let m=r.signals;this.instanced(this.prop(`signal`),l.flat,m.length/4,e=>d(m[e*4],m[e*4+1],m[e*4+2],m[e*4+3]),s);let h=r.meta.stops;this.instanced(this.prop(`stop`),l.flat,h.length,e=>d(h[e][0],h[e][1],h[e][2],h[e][3]),s);for(let e of h){let t=Math.cos(e[3]),n=Math.sin(e[3]),r=(r,i)=>[a+e[0]+t*r-n*i,o+e[2]+n*r+t*i],i=r(-1.65,-.65),s=r(1.65,-.65);c.edge(i[0],i[1],s[0],s[1],e[1],e[1]+2.4)}u.sign=o1(r.meta.signs,this.q.tex>256),u.sign&&s.add(u.sign);let g=0;for(let e of r.meta.buildings)for(let t of e[8]){if(!e[10]&&e[2]<2.2)for(let n=0;n<t;n++){let i=(g+n)*2,s=(g+(n+1)%t)*2;c.edge(a+r.rings[i]/100,o+r.rings[i+1]/100,a+r.rings[s]/100,o+r.rings[s+1]/100,e[9]-3,e[9]+e[1])}g+=t}let _=[];for(let e of r.meta.walls)for(let t=0;t+3<e.length;t+=2){let n=this.tileGround(u,a+e[t],o+e[t+1])?.y??2;c.edge(a+e[t],o+e[t+1],a+e[t+2],o+e[t+3],n-2,n+2),_.push(e[t],n,e[t+1],e[t+2],n,e[t+3])}if(_.length){let e=[];for(let t=0;t<_.length;t+=6){let[n,r,i,a,o,s]=_.slice(t,t+6);e.push(n,r-.5,i,a,o-.5,s,a,o+1.9,s,n,r-.5,i,a,o+1.9,s,n,r+1.9,i)}let t=new li;t.setAttribute(`position`,new lo(e,3)),t.computeVertexNormals();let n=new P(t,new T({color:`#d9d2c1`,side:2}));n.castShadow=!0,s.add(n)}s.traverse(e=>{e.matrixAutoUpdate=!1,e.updateMatrix()}),this.lines.delete(e),this.tiles.set(e,u),this.root.add(s);let v=this.farBoxes.get(e);v&&(v.visible=!1)}dropTile(e,t){let n=new Set([...this.leafGeo.values(),...this.propGeo.values()]);if(t.group.traverse(e=>{let t=e;e.isInstancedMesh&&e.dispose(),t.geometry&&!n.has(t.geometry)&&t.geometry.dispose()}),t.sign){let e=t.sign.material;e.map?.dispose(),e.dispose()}this.root.remove(t.group),this.tiles.delete(e);let r=this.farBoxes.get(e);r&&(r.visible=!0)}tileAt(e,t){let n=this.manifest;return this.tiles.get(`${Math.floor((e-n.x0)/n.tile)}_${Math.floor((t-n.z0)/n.tile)}`)}tileGround(e,t,n){let r=t-e.ox,i=n-e.oz,a=this.manifest.tile/this.manifest.cell,o=Math.floor(i/this.manifest.cell)*a+Math.floor(r/this.manifest.cell),s=e.data,c=s.ground.pos,l=s.ground.idx;for(let e=s.cellStart[o];e<s.cellStart[o+1];e++){let t=s.cellTris[e]*3,n=l[t]*3,a=l[t+1]*3,o=l[t+2]*3,u=c[n],d=c[n+2],f=c[a]-u,p=c[a+2]-d,m=c[o]-u,h=c[o+2]-d,g=r-u,_=i-d,v=f*h-p*m;if(Math.abs(v)<1e-9)continue;let y=(g*h-_*m)/v,b=(f*_-p*g)/v;if(y>=-.001&&b>=-.001&&y+b<=1.002)return{y:c[n+1]+y*(c[a+1]-c[n+1])+b*(c[o+1]-c[n+1]),cls:gr[s.triClass[s.cellTris[e]]]}}return null}groundAt(e,t){let n=this.tileAt(e,t);if(!n)return null;let r=this.tileGround(n,e,t);for(let n of this.platforms)if(e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1){let i=!1;for(let r=0,a=n.ring.length-1;r<n.ring.length;a=r++){let[o,s]=n.ring[r],[c,l]=n.ring[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(i=!i)}i&&(!r||n.y>r.y)&&(r={y:n.y,cls:`paved`})}return r}sets(e,t){let n=this.manifest.tile,r=[this.global];for(let i of this.tiles.values())e>i.ox-80&&e<i.ox+n+80&&t>i.oz-80&&t<i.oz+n+80&&r.push(i.col);return r}resolve(e,t,n,r){let i=!1;for(let a of this.sets(e.x,e.z))i=a.resolve(e,t,n,r)||i;return i}cast(e,t,n,r,i,a){return Math.min(...this.sets(e,n).map(o=>o.cast(e,t,n,r,i,a)))}castFrom(e,t,n,r,i,a){return Math.min(this.global.cast(e,t,n,r,i,a),...[...this.tiles.values()].map(o=>o.col.cast(e,t,n,r,i,a)))}loadedAt(e,t){return!!this.tileAt(e,t)}get tileCount(){return this.tiles.size}streetAt(e,t){let n=this.tileAt(e,t);if(!n)return null;let r=e-n.ox,i=t-n.oz,a=28,o=null;for(let[e,t]of n.data.meta.streets)for(let n=0;n+3<t.length;n+=2){let s=t[n+2]-t[n],c=t[n+3]-t[n+1],l=Math.max(0,Math.min(1,((r-t[n])*s+(i-t[n+1])*c)/(s*s+c*c||1))),u=Math.hypot(r-t[n]-s*l,i-t[n+1]-c*l);u<a&&(a=u,o=e)}return o}lines=new Map;streetsNear(e,t,n){let r=[];for(let[i,a]of this.tiles){if(e<a.ox-n||t<a.oz-n||e>a.ox+this.manifest.tile+n||t>a.oz+this.manifest.tile+n)continue;let o=this.lines.get(i);o||this.lines.set(i,o=a.data.meta.streets.map(([,e])=>{let t=e.map((e,t)=>e+(t%2?a.oz:a.ox)),n=[0];for(let e=2;e<t.length;e+=2)n.push(n.at(-1)+Math.hypot(t[e]-t[e-2],t[e+1]-t[e-1]));return{p:t,len:n,total:n.at(-1)}}).filter(e=>e.total>4));for(let i of o)for(let a=0;a+3<i.p.length;a+=2){let o=i.p[a+2]-i.p[a],s=i.p[a+3]-i.p[a+1],c=Math.max(0,Math.min(1,((e-i.p[a])*o+(t-i.p[a+1])*s)/(o*o+s*s||1)));if(Math.hypot(e-i.p[a]-o*c,t-i.p[a+1]-s*c)<n){r.push(i);break}}}return r}indoors(e,t){for(let n of this.manifest.landmarks)for(let r of Object.values(n.footprints)){let[n,i,a,o,s]=r.obb,c=e-n,l=t-i;if(Math.abs(c*Math.cos(s)+l*Math.sin(s))<a&&Math.abs(l*Math.cos(s)-c*Math.sin(s))<o)return!0}for(let n of this.tiles.values()){let r=e-n.ox,i=t-n.oz;if(r<-150||i<-150||r>this.manifest.tile+150||i>this.manifest.tile+150)continue;let a=n.data.rings,o=0;for(let e of n.data.meta.buildings){let t=e[8].reduce((e,t)=>e+t,0),n=e[7],s=Math.hypot(n[2],n[3])+1;if(e[2]>2.5||e[10]||Math.hypot(r-n[0],i-n[1])>s){o+=t;continue}let c=!1;for(let t of e[8]){for(let e=0;e<t;e++){let n=(o+e)*2,s=(o+(e+1)%t)*2,l=a[n+1]/100,u=a[s+1]/100;l>i!=u>i&&r<(a[s]-a[n])/100*(i-l)/(u-l)+a[n]/100&&(c=!c)}o+=t}if(c)return!0}}return!1}freeSpot(e,t,n,r=0,i){for(let a=n;a<(i?.max??n+160);a+=3)for(let n=0;n<20;n++){let o=r+(n%2?1:-1)*Math.ceil(n/2)*Math.PI/10,s={x:e+Math.cos(o)*a,z:t+Math.sin(o)*a},c=this.groundAt(s.x,s.z);if(!c||c.cls===`road`||c.cls===`rail`||c.cls===`pool`)continue;let l={...s};if(!this.resolve(l,1.2,c.y,c.y+1.8)&&this.cast(s.x,c.y+1.6,s.z,s.x-Math.cos(o)*9,c.y+2,s.z-Math.sin(o)*9)>.98&&!this.indoors(s.x,s.z)&&(!i||this.cast(s.x,c.y+1.6,s.z,s.x+Math.cos(o)*5,c.y+2,s.z+Math.sin(o)*5)>.98&&this.castFrom(s.x+Math.cos(o)*4,c.y+2.2,s.z+Math.sin(o)*4,e,i.y,t)>1-i.r/a))return{...s,y:c.y}}return null}eavesNear(e,t,n){let r=[];for(let i of this.tiles.values()){let a=i.data.rings,o=0;for(let s of i.data.meta.buildings){let c=s[8].reduce((e,t)=>e+t,0),l=Math.hypot(i.ox+s[7][0]-e,i.oz+s[7][1]-t);if(l<n+Math.hypot(s[7][2],s[7][3])&&s[1]>2.4&&s[1]<34&&s[2]<1&&!s[10]){let e=[];for(let t=0;t<s[8][0];t++)e.push(i.ox+a[(o+t)*2]/100,i.oz+a[(o+t)*2+1]/100);r.push({p:e,y:s[9]+s[1],seed:s[6],d:l})}o+=c}}return r.sort((e,t)=>e.d-t.d)}treesNear(e,t,n){let r=[];for(let i of this.tiles.values()){let a=i.data.trees;for(let o=0;o<a.length;o+=6){let s=i.ox+a[o],c=i.oz+a[o+2];Math.hypot(s-e,c-t)<n&&r.push([s,a[o+1],c,a[o+3],a[o+4],a[o]*7.7+a[o+2]*3.1])}}return r.sort((n,r)=>Math.hypot(n[0]-e,n[2]-t)-Math.hypot(r[0]-e,r[2]-t))}setNight(e){this.glow[0]&&(this.glow[0].emissiveIntensity=e*.16),this.glow.slice(1).forEach(t=>t.emissiveIntensity=e*.9);for(let t of this.tiles.values())t.sign&&(t.sign.material.emissiveIntensity=e*.75)}dispose(){this.worker.terminate();for(let[e,t]of[...this.tiles])this.dropTile(e,t);this.root.traverse(e=>{e.geometry?.dispose()});for(let e of Object.values(this.mats))e.dispose()}},f0=`
uniform vec3 uSun,uZen,uHor,uGlow; uniform float uCloud,uTime,uNight;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+17.1;a*=.5;}return s;}
vec3 skyBase(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uZen,pow(smoothstep(0.,.62,h),.62));float s=max(dot(d,uSun),0.);c+=uGlow*(pow(s,5.)*.32+pow(s,40.)*.5)*(1.-h*.5);return c;}
vec3 sky(vec3 d){vec3 cl0=vec3(0.);vec3 c=skyBase(d);
  if(d.y>.015){vec2 p=d.xz/(d.y+.12)*1.15+vec2(uTime*.004,uTime*.002);float q=fbm(p),e=fbm(p+uSun.xz*.22);float a=smoothstep(.72-uCloud*.55,1.02-uCloud*.42,q+.25*fbm(p*3.1))*smoothstep(.015,.2,d.y);
    float lit=clamp(.6+(q-e)*3.4,0.,1.);float edge=1.-smoothstep(.0,.55,a);cl0=uGlow*edge*a*pow(max(dot(d,uSun),0.),7.)*1.6*(1.-uNight*.7);vec3 cl=mix(uZen*.42+uHor*.32,uHor*.5+uGlow*.36+vec3(.36)*(1.-uNight),lit)*mix(1.,.62,uCloud*uCloud);c=mix(c,cl,a*.92)+cl0;}
  return c;}`,p0={uSun:{value:new q(0,1,0)},uZen:J.uZen,uHor:J.uHor,uGlow:{value:new z},uCloud:{value:.3},uTime:J.uTime,uNight:J.uNight,uMoon:{value:0}},m0=(e,t,n,r,i,a,o,s)=>({h:e,zen:new z(t),hor:new z(n),glow:new z(r),sun:new z(i),p:a,hemi:o,night:s}),h0=[m0(0,`#0a1430`,`#24345a`,`#0a1020`,`#a9bdf0`,1.1,1.9,1),m0(5.2,`#0c1836`,`#33344f`,`#40303a`,`#a9bdf0`,1,1.8,1),m0(6.2,`#3a5c94`,`#f0a878`,`#ff9a50`,`#ffb070`,1.5,.6,.35),m0(7.6,`#3f82c4`,`#d3e0e4`,`#ffd9a0`,`#ffe2b4`,3,.9,0),m0(12,`#2a72c0`,`#bcdcea`,`#fff0cc`,`#fff3dc`,3.7,1.05,0),m0(16,`#3078c0`,`#cfe0e2`,`#ffe2ac`,`#ffe6ba`,3.4,1,0),m0(17.5,`#46709f`,`#f4bd84`,`#ffa04a`,`#ffb468`,2.7,1,.08),m0(18.3,`#36456f`,`#ee8052`,`#ff6a2a`,`#ff8648`,1.5,1.25,.55),m0(19.1,`#131c40`,`#4c3a56`,`#5a2c30`,`#a9b8ea`,.9,1.8,1),m0(24,`#0a1430`,`#24345a`,`#0a1020`,`#a9bdf0`,1.1,1.9,1)],g0=class{mesh;water;lake;light={sun:new q,sunColor:new z,sunPower:3,hemiSky:new z,hemiGround:new z,hemiPower:1,horizon:new z,night:0,env:1};fog={uFog:{value:new z},uDens:{value:2e-4}};constructor(){this.mesh=new P(new nr(1,48,24),new eo({uniforms:p0,side:1,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:`varying vec3 vD; void main(){vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww;}`,fragmentShader:f0+`varying vec3 vD; uniform float uMoon; void main(){vec3 d=normalize(vD);vec3 c=sky(d);float s=dot(d,uSun);c+=uGlow*smoothstep(.99955,.9998,s)*7.*(1.-uCloud*.8);
        if(uNight>.3){vec3 g=d*150.,q=floor(g);float st=fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);float r=length(fract(g)-.5);c+=step(.9965,st)*smoothstep(.34,.0,r)*(uNight-.3)*smoothstep(.02,.4,d.y)*(1.-uCloud)*mix(vec3(1.,.86,.7),vec3(.75,.86,1.),fract(st*991.))*(1.2+2.6*fract(st*7919.))*(.8+.2*sin(uTime*2.+st*9e3));}
        if(uMoon>.5&&uNight>.4){vec3 X=normalize(cross(vec3(0.,1.,0.),uSun)),Y=cross(uSun,X);vec2 m=vec2(dot(d,X),dot(d,Y))/.034;float r=length(m);float k=(uNight-.4)/.6*step(0.,s);c+=vec3(.5,.55,.68)*k*(.34*exp(-r*.42)+.12*exp(-r*.09));
          float disc=1.-smoothstep(.96,1.02,r);float sea=smoothstep(.42,.68,fbm(m*1.35+3.7));float cr=smoothstep(.55,.8,ns(m*7.));vec3 mc=mix(vec3(1.55,1.5,1.34),vec3(.86,.87,.86),sea*.75)*(1.-.1*cr)*(.86+.14*sqrt(max(0.,1.-r*r)));c=mix(c,mc*1.35,disc*k);}
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10;let e=(e,t,n)=>new eo({uniforms:{...p0,...this.fog,uDeep:{value:new z(e)},uShal:{value:new z(t)},uAmp:{value:n},uLight:{value:1}},vertexShader:`varying vec3 vP; void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:f0+`varying vec3 vP; uniform vec3 uDeep,uShal,uFog; uniform float uDens,uAmp,uLight;
        float wv(vec2 p){float t=uTime;return ns(p*.09+t*.12)*1.1+ns(p*.31+vec2(t*.4,-t*.25))*.5+ns(p*1.1-vec2(t*.7,t*.5))*.2+ns(p*3.3+t*1.1)*.07;}
        void main(){vec3 V=cameraPosition-vP;float D=length(V);V/=D;vec2 p=vP.xz;float f=uAmp/(1.+D*.012);float e=.35+D*.004;float a=wv(p);vec3 N=normalize(vec3((a-wv(p+vec2(e,0)))*f/e,1.,(a-wv(p+vec2(0,e)))*f/e));
        vec3 Rr=reflect(-V,N);Rr.y=abs(Rr.y);float F=.03+.97*pow(1.-max(dot(V,N),0.),5.);vec3 body=mix(uDeep,uShal,clamp(a*.75-.25+.35*pow(max(dot(V,N),0.),2.),0.,1.))*uLight;
        vec3 c=mix(body,skyBase(normalize(Rr+vec3(0,.03,0))),clamp(F,0.,.85));float g=max(dot(Rr,uSun),0.);c+=uGlow*(pow(g,260.)*3.+pow(g,40.)*.16)*(1.-uCloud*.7);
        float cr=smoothstep(1.27,1.5,a)*uAmp*exp(-D*.004);c=mix(c,vec3(.9)*uLight,cr*.5);
        c=mix(uFog,c,exp(-pow(D*uDens,2.)));gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});this.water=e(`#0a4a5e`,`#1f8c94`,1),this.lake=e(`#2c4a3c`,`#5b7a56`,.42)}glow=p0.uGlow.value;moon(e){p0.uMoon.value=e}set(e,t,n){let r=0;for(;r<h0.length-2&&h0[r+1].h<=e;)r++;let i=h0[r],a=h0[r+1],o=B.smoothstep(e,i.h,a.h),s=this.light,c=(e,t)=>e.copy(i[t]).lerp(a[t],o);c(p0.uZen.value,`zen`),c(p0.uHor.value,`hor`),c(p0.uGlow.value,`glow`),c(s.sunColor,`sun`);let l=new z,u=p0.uHor.value.r*.3+p0.uHor.value.g*.5+p0.uHor.value.b*.2,d=B.smoothstep(t,.55,1)*.8;l.setRGB(u*.82,u*.87,u*.92),p0.uHor.value.lerp(l,d),p0.uZen.value.lerp(l.clone().multiplyScalar(.62),d),p0.uGlow.value.multiplyScalar(1-d*.9),s.night=i.night+(a.night-i.night)*o;let f=e>5.6&&e<18.9?(e-5.9)/12.5*Math.PI:((e<12?e+24:e)-18.9)/10.7*Math.PI;p0.uSun.value.set(Math.cos(f),Math.max(.05,Math.sin(f))*.96,.34).normalize(),s.sun.copy(p0.uSun.value),s.sunPower=(i.p+(a.p-i.p)*o)*(1-d*.86),s.hemiPower=(i.hemi+(a.hemi-i.hemi)*o)*(1+d*.3);let p=new z(`#fff4e2`),m=1-s.night;s.hemiSky.copy(p0.uZen.value).lerp(p0.uHor.value,.55).lerp(p,.42*m*(1-d)).lerp(new z(`#5f76a8`),.5*s.night),s.hemiGround.set(`#b99a6c`).lerp(new z(`#5a4a52`),s.night).multiplyScalar(.5+.5*m),s.horizon.copy(p0.uHor.value),s.env=1-s.night*.5,p0.uCloud.value=t,J.uNight.value=s.night,this.fog.uFog.value.copy(s.horizon),this.fog.uDens.value=n;for(let e of[this.water,this.lake])e.uniforms.uLight.value=.12+.88*(1-s.night)*(1-d*.35)}},_0=`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,ev=`
precision highp float; varying vec2 v; uniform sampler2D tDepth; uniform mat4 uInv; uniform vec2 uPx; uniform float uFar,uNear;
float raw(vec2 p){ return textureLod(tDepth,p,0.).x; }
vec3 at(vec2 p,float d){ vec4 q=uInv*vec4(vec3(p,d)*2.-1.,1.); return q.xyz/q.w; }
vec3 pos(vec2 p){ return at(p,raw(p)); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
/* surface direction from the nearer of the two neighbours on each side, so edges stay clean */
vec3 nor(vec2 p,vec3 c){ vec3 l=c-pos(p-vec2(uPx.x,0.)),r=pos(p+vec2(uPx.x,0.))-c,d=c-pos(p-vec2(0.,uPx.y)),u=pos(p+vec2(0.,uPx.y))-c; vec3 x=abs(l.z)<abs(r.z)?l:r,y=abs(d.z)<abs(u.z)?d:u; return normalize(cross(x,y)); }`,tv=ev+`
uniform float uProj; void main(){ float d=raw(v); if(d>=.99999){ gl_FragColor=vec4(1.,1.,0.,1.); return; } vec3 P=at(v,d); float z=-P.z; float fade=1.-smoothstep(70.,150.,z); if(fade<=0.){ gl_FragColor=vec4(1.,1.,0.,1.); return; }
  vec3 N=nor(v,P); float a0=ign(gl_FragCoord.xy)*6.2832,occ=0.,j=ign(gl_FragCoord.yx+17.); const int K=12; for(int i=0;i<K;i++){ float t=(float(i)+j)/float(K); float R=mix(.12,2.6,t*t); float a=a0+float(i)*2.39996; vec2 q=v+vec2(cos(a),sin(a))*min(R*uProj/z,.22)*vec2(uPx.x/uPx.y,1.); if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) continue; vec3 D=pos(q)-P; float l=dot(D,D); float w=max(0.,dot(D,N)-.02-.0012*z)/(l+.02*R+.001); occ+=w*mix(.32,1.5,t)*smoothstep(R*R*5.,R*R,l); }
  gl_FragColor=vec4(mix(1.,clamp(1.-occ/float(K)*1.75,0.,1.),fade),1.,0.,1.); }`,nv=ev+`
uniform sampler2D tA; uniform vec2 uDir; float lz(vec2 p){ float d=raw(p); return uNear*uFar/(uFar-d*(uFar-uNear)); }
void main(){ float z=lz(v),s=0.,w=0.; for(int i=-3;i<=3;i++){ vec2 q=v+uDir*float(i); float k=exp(-float(i*i)*.16)*max(0.,1.-abs(lz(q)-z)/(.05*z+.05)); s+=textureLod(tA,q,0.).x*k; w+=k; } gl_FragColor=vec4(s/max(w,1e-4),1.,0.,1.); }`,rv=ev+`
uniform sampler2D tC,tB; uniform mat4 uProjM; uniform vec3 uUp; uniform float uWetness; void main(){ gl_FragColor=vec4(0.); float g=clamp((1.-textureLod(tC,v,0.).a)*2.,0.,1.); if(g<.02) return; float d=raw(v); vec3 P=at(v,d); if(-P.z>140.) return; vec3 V=normalize(P),N=normalize(uUp),R=reflect(V,N); float F=.05+.95*pow(1.-max(0.,-dot(V,N)),4.); float j=ign(gl_FragCoord.xy); float s=.12+.02*-P.z,s0=0.; vec3 Q=P; float hit=0.; vec2 uvh=v; 
  R=normalize(R+(j-.5)*mix(.05,.012,uWetness)*vec3(1.,0.,0.)); for(int i=0;i<26;i++){ Q=P+R*s*(.6+.4*j); vec4 c=uProjM*vec4(Q,1.); if(c.w<=0.) break; vec2 q=c.xy/c.w*.5+.5; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) break; float dz=pos(q).z-Q.z; if(dz>0.&&dz<s*.5+.6){ hit=1.; float a=s0,b=s; for(int k=0;k<5;k++){ float m=(a+b)*.5; Q=P+R*m; vec4 e=uProjM*vec4(Q,1.); q=e.xy/e.w*.5+.5; if(pos(q).z>Q.z) b=m; else a=m; } uvh=q; break; } s0=s*(.6+.4*j); s*=1.22; }
  if(hit>0.){ vec2 e=smoothstep(vec2(0.),vec2(.08),uvh)*smoothstep(vec2(0.),vec2(.08),1.-uvh); vec3 c=min(mix(textureLod(tC,uvh,0.).rgb,textureLod(tB,uvh,0.).rgb*2.,.45),vec3(6.)); float k=g*F*e.x*e.y*smoothstep(140.,70.,-P.z); gl_FragColor=vec4(c*k,k); } }`,iv=ev+`uniform sampler2D tA; void main(){ vec4 c=vec4(0.); float w=0.; vec2 p=uPx*2.; for(int i=-1;i<=1;i++) for(int j=-2;j<=2;j++){ float k=(i==0?2.:1.)*(3.-abs(float(j))); c+=textureLod(tA,v+p*vec2(float(i),float(j)*1.4),0.)*k; w+=k; } gl_FragColor=c/w; }`,av=`varying vec2 v; uniform sampler2D tC; uniform vec2 uPx; uniform float uT; vec3 f(vec2 o){ vec3 c=min(texture2D(tC,v+o*uPx).rgb,vec3(14.)); float l=max(c.r,max(c.g,c.b)); float s=clamp(l-uT+.35,0.,.7); s=s*s/1.4; return c*max(s,l-uT)/max(l,1e-4)/(1.+l*.25); } void main(){ gl_FragColor=vec4((f(vec2(-1.,-1.))+f(vec2(1.,-1.))+f(vec2(-1.,1.))+f(vec2(1.,1.)))*.25*1.5,1.); }`,ov=`varying vec2 v; uniform sampler2D tC; uniform vec2 uPx; void main(){ vec3 c=texture2D(tC,v).rgb*4.; c+=texture2D(tC,v+uPx*vec2(1.,1.)).rgb+texture2D(tC,v+uPx*vec2(-1.,1.)).rgb+texture2D(tC,v+uPx*vec2(1.,-1.)).rgb+texture2D(tC,v+uPx*vec2(-1.,-1.)).rgb; gl_FragColor=vec4(c/8.,1.); }`,sv=`varying vec2 v; uniform sampler2D tC,tN; uniform vec2 uPx; uniform float uK; void main(){ vec3 c=vec3(0.); for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) c+=texture2D(tC,v+uPx*vec2(float(i),float(j))).rgb*(i==0?2.:1.)*(j==0?2.:1.); gl_FragColor=vec4(c/16.*uK+texture2D(tN,v).rgb,1.); }`,cv=ev+`uniform sampler2D tC; uniform vec2 uSunP; void main(){ vec2 s=(uSunP-v)/20.*.85; vec2 p=v+s*ign(gl_FragCoord.xy); vec3 c=vec3(0.); float w=1.; for(int i=0;i<20;i++){ float o=step(.99999,raw(p)); vec3 q=min(textureLod(tC,p,0.).rgb,vec3(5.)); c+=q*o*w*smoothstep(.65,0.,distance(p,uSunP)); w*=.95; p+=s; } gl_FragColor=vec4(c/20.,1.); }`,lv=ev+`
uniform sampler2D tC,tAO,tB,tR,tM; uniform float uExp,uAO,uBloom,uRay,uNight,uMir,uTime,uDens; uniform vec3 uSunV,uGlow,uTint;
vec3 aces(vec3 c){ const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); c=A*c; c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081); return clamp(B*c,0.,1.); }
void main(){ vec3 c=textureLod(tC,v,0.).rgb; float d=raw(v); float sky=step(.99999,d); vec3 P=at(v,d); float D=length(P); vec3 V=P/max(D,1e-3);
  float l=dot(c,vec3(.3,.6,.1)); if(uAO>0.){ float a=textureLod(tAO,v,0.).x; a=mix(a,1.,max(sky,smoothstep(.9,2.4,l))); c*=mix(vec3(1.),mix(vec3(a),vec3(a,pow(a,1.06),pow(a,1.1)),.6),uAO); }
  if(uMir>0.){ vec4 m=textureLod(tM,v,0.); c=c*(1.-m.a*.5)+m.rgb*uMir; }
  /* sunlight caught in humid air, only over distance */ float s=max(dot(V,uSunV),0.); c+=(1.-sky)*uGlow*(1.-exp(-D*uDens))*(.05+.5*pow(s,6.));
  if(uRay>0.) c+=textureLod(tR,v,0.).rgb*uGlow*uRay; c+=textureLod(tB,v,0.).rgb*uBloom;
  vec2 q=v-.5; c*=1.-dot(q,q)*mix(.42,.6,uNight); c=aces(c*uExp*uTint/.6);
  c=pow(c,vec3(1./2.2)); float y=dot(c,vec3(.3,.59,.11)); c=mix(vec3(y),c,mix(1.16,1.12,uNight)*(1.-.12*smoothstep(.75,1.,y))); c=mix(c,c*c*(3.-2.*c),mix(.26,.2,uNight)); c+=vec3(-.006,.0,.012)*(1.-y)*(1.-y);
  c+=(ign(gl_FragCoord.xy+fract(uTime)*61.)-.5)/200.; gl_FragColor=vec4(c,1.); }`,uv=class{r;fx;ok;hdr;half=[];mips=[];ups=[];ray;w=0;h=0;size=new R;cam=new W(-1,1,1,-1,0,1);scene=new ra;tri;black=new rt(new Uint8Array([0,0,0,255]),1,1);T=new q;M;base;constructor(e,t){this.r=e,this.fx=t,this.ok=!!(e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`)),this.black.needsUpdate=!0;let n=new li;n.setAttribute(`position`,new lo([-1,-1,0,3,-1,0,-1,3,0],3)),n.setAttribute(`uv`,new lo([0,0,2,0,0,2],2)),this.tri=new P(n),this.tri.frustumCulled=!1,this.scene.add(this.tri);let r=this.base={tDepth:{value:null},uInv:{value:new D},uPx:{value:new R},uFar:{value:1},uNear:{value:1}},i=(e,t,n=!0)=>new eo({vertexShader:_0,fragmentShader:e,uniforms:n?{...r,...t}:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),a=()=>({value:null}),o=()=>({value:new R});this.M={ao:i(tv,{uProj:{value:1}}),blur:i(nv,{tA:a(),uDir:o()}),mirror:i(rv,{tC:a(),tB:a(),uProjM:{value:new D},uUp:{value:new q},uWetness:{value:0}}),soft:i(iv,{tA:a()}),pre:i(av,{tC:a(),uPx:o(),uT:{value:1}},!1),down:i(ov,{tC:a(),uPx:o()},!1),up:i(sv,{tC:a(),tN:a(),uPx:o(),uK:{value:1}},!1),rays:i(cv,{tC:a(),uSunP:o()}),final:i(lv,{tC:a(),tAO:a(),tB:a(),tR:a(),tM:a(),uExp:{value:1},uAO:{value:0},uBloom:{value:0},uRay:{value:0},uNight:{value:0},uMir:{value:0},uTime:{value:0},uDens:{value:0},uSunV:{value:new q},uGlow:{value:new z},uTint:{value:new z}})}}fit(){this.r.getDrawingBufferSize(this.size);let e=this.size.x,t=this.size.y;if(e===this.w&&t===this.h)return;this.free(),this.w=e,this.h=t;let n={type:gn,depthBuffer:!1,minFilter:h,magFilter:h},r=r=>new F(Math.max(1,e>>r),Math.max(1,t>>r),n);this.hdr=new F(e,t,{type:gn,samples:this.fx.samples,depthTexture:new da(e,t,ns)}),this.half=[r(1),r(1),r(1)],this.ray=r(2),this.mips=Array.from({length:this.fx.mips},(e,t)=>r(t+1)),this.ups=this.mips.slice(0,-1).map((e,t)=>r(t+1))}free(){if(this.w){this.hdr.depthTexture?.dispose();for(let e of[this.hdr,this.ray,...this.half,...this.mips,...this.ups])e.dispose()}}pass(e,t,n){let r=this.M[e],i=r.uniforms;for(let e in n){let t=n[e],r=i[e].value;r?.copy&&!t?.isTexture?r.copy(t):i[e].value=t}this.tri.material=r,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}render(e,t,n,r){let i=this.r;if(!this.ok){i.render(e,t);return}this.fit();let a=this.fx,o=this.base,s=n.light,c=1-s.night,l=i.shadowMap.autoUpdate;i.setRenderTarget(this.hdr),i.render(e,t),i.shadowMap.autoUpdate=!1;let u=this.hdr.texture,d=e=>new R(1/e.width,1/e.height);o.tDepth.value=this.hdr.depthTexture,o.uInv.value.copy(t.projectionMatrixInverse),o.uPx.value.set(1/this.w,1/this.h),o.uFar.value=t.far,o.uNear.value=t.near,this.pass(`pre`,this.mips[0],{tC:u,uPx:o.uPx.value,uT:1.15+.75*c});for(let e=1;e<a.mips;e++)this.pass(`down`,this.mips[e],{tC:this.mips[e-1].texture,uPx:d(this.mips[e-1])});let f=this.mips[a.mips-1];for(let e=a.mips-2;e>=0;e--)this.pass(`up`,this.ups[e],{tC:f.texture,tN:this.mips[e].texture,uPx:d(f),uK:.92}),f=this.ups[e];if(a.ao){this.pass(`ao`,this.half[0],{uProj:t.projectionMatrix.elements[5]*.5});let e=d(this.half[0]);this.pass(`blur`,this.half[1],{tA:this.half[0].texture,uDir:new R(e.x,0)}),this.pass(`blur`,this.half[0],{tA:this.half[1].texture,uDir:new R(0,e.y)})}let p=a.mirror?Math.max(s.night*.9,n.wet):0;p>.02&&this.pass(`mirror`,this.half[2],{tC:u,tB:this.mips[Math.min(1,a.mips-1)].texture,uProjM:t.projectionMatrix,uUp:this.T.set(0,1,0).transformDirection(t.matrixWorldInverse),uWetness:n.wet}),p>.02&&this.pass(`soft`,this.half[1],{tA:this.half[2].texture});let m=this.T.copy(s.sun).transformDirection(t.matrixWorldInverse).clone(),h=-m.z,g=0,_=new R;if(a.rays&&h>.15&&c>.1&&n.wet<.5){let e=s.sun.clone().multiplyScalar(1e3).add(t.position).project(t);_=new R(e.x*.5+.5,e.y*.5+.5);let n=Math.max(Math.abs(e.x),Math.abs(e.y));(g=B.smoothstep(h,.15,.5)*(1-B.smoothstep(n,1.1,1.9))*c*.55)>.01&&this.pass(`rays`,this.ray,{tC:u,uSunP:_})}this.pass(`final`,null,{tC:u,tAO:a.ao?this.half[0].texture:this.black,tB:f.texture,tR:g>.01?this.ray.texture:this.black,tM:p>.02?this.half[1].texture:this.black,uExp:n.exposure,uAO:a.ao?.95:0,uBloom:(a.mips>4?.2:.26)*(.5+1*s.night),uRay:g,uNight:s.night,uMir:+(p>.02),uTime:r,uDens:n.dens,uSunV:m,uGlow:n.glow,uTint:new z(1.03,1,.96).lerp(new z(1,.985,1.02),s.night)}),i.shadowMap.autoUpdate=l}dispose(){this.free(),this.w=0,this.black.dispose(),this.tri.geometry.dispose();for(let e of Object.values(this.M))e.dispose()}},dv=[`look`,`fidget`,`fidget2`],fv=class{lib;root=new io;rig=null;id=null;want=null;still=0;next=7;since=9;was=!0;v0=4;last=0;stepped=!1;constructor(e){this.lib=e}async wear(e){if(this.want=e,this.id===e)return;let t=await this.lib.rig(e);this.want===e?(this.rig?.dispose(),this.rig=t,this.id=e,this.root.add(t.root)):t.dispose()}emote(e){this.rig&&this.was&&(this.rig.gesture===e?this.rig.stop():this.rig.play(e,e===`dance`||e===`phone`))}get emoting(){return this.rig?.gesture&&!dv.includes(this.rig.gesture)?this.rig.gesture:null}update({speed:e,grounded:t,vy:n,dt:r,turn:i,pitch:a,heading:o,ground:s}){let c=this.rig;if(this.stepped=!1,!c||r<=0)return;this.was&&!t&&(this.v0=Math.max(1,n)),!this.was&&t?this.since=0:this.since+=r,this.was=t,e>.25||!t?(this.still=0,this.next=6+Math.random()*6,c.gesture&&c.stop()):!c.gesture&&(this.still+=r)>this.next&&(this.still=0,this.next=9+Math.random()*9,c.play(dv[Math.floor(Math.random()*3)])),c.pose(r,e,{air:!t,vy:n,v0:this.v0,since:this.since}),this.stepped=c.stepped&&t;let l=Math.atan2(Math.sin(o-this.last),Math.cos(o-this.last))/r;this.last=o,c.look(r,o,c.gesture?0:i,c.gesture?0:a,B.clamp(-l*e*.012,-.2,.2)),c.ground(r,s),c.contact(s)}get body(){return this.rig}hand(e){let t=this.rig?.bone.Bip01_R_Hand;return t?(t.getWorldPosition(e),!0):!1}dispose(){this.want=null,this.rig?.dispose()}};function pv(e){let t=new Map,n=new Map,r=e.clone();return mv(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function mv(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)mv(e.children[r],t.children[r],n)}var hv=class extends ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ry(e)}),this.register(function(e){return new iy(e)}),this.register(function(e){return new ay(e)}),this.register(function(e){return new my(e)}),this.register(function(e){return new hy(e)}),this.register(function(e){return new gy(e)}),this.register(function(e){return new sy(e)}),this.register(function(e){return new cy(e)}),this.register(function(e){return new ly(e)}),this.register(function(e){return new uy(e)}),this.register(function(e){return new ny(e)}),this.register(function(e){return new dy(e)}),this.register(function(e){return new oy(e)}),this.register(function(e){return new py(e)}),this.register(function(e){return new fy(e)}),this.register(function(e){return new ey(e)}),this.register(function(e){return new _y(e,Q.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new _y(e,Q.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new e2(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=se.extractUrlBase(e);a=se.resolveURL(t,this.path)}else a=se.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new sr(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===t2){try{a[Q.KHR_BINARY_GLTF]=new i2(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Q.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new f4(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Q.KHR_MATERIALS_UNLIT:a[t]=new ty;break;case Q.KHR_DRACO_MESH_COMPRESSION:a[t]=new a2(i,this.dracoLoader);break;case Q.KHR_TEXTURE_TRANSFORM:a[t]=new o2;break;case Q.KHR_MESH_QUANTIZATION:a[t]=new s2;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function gv(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function _v(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Q={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},ey=class{constructor(e){this.parser=e,this.name=Q.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,r=`light:`+e,i=t.cache.get(r);if(i)return i;let a=t.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],s,c=new z(0xffffff);o.color!==void 0&&c.setRGB(o.color[0],o.color[1],o.color[2],ui);let l=o.range===void 0?0:o.range;switch(o.type){case`directional`:(s=new O(c)).target.position.set(0,0,-1),s.add(s.target);break;case`point`:s=new n(c),s.distance=l;break;case`spot`:s=new dr(c),s.distance=l,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle===void 0?0:o.spot.innerConeAngle,o.spot.outerConeAngle=o.spot.outerConeAngle===void 0?Math.PI/4:o.spot.outerConeAngle,s.angle=o.spot.outerConeAngle,s.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,s.target.position.set(0,0,-1),s.add(s.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+o.type)}return s.position.set(0,0,0),i4(s,o),o.intensity!==void 0&&(s.intensity=o.intensity),s.name=t.createUniqueName(o.name||`light_`+e),i=Promise.resolve(s),t.cache.add(r,i),i}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},ty=class{constructor(){this.name=Q.KHR_MATERIALS_UNLIT}getMaterialType(){return H}extendParams(e,t,n){let r=[];e.color=new z(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],ui),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,or))}return Promise.all(r)}},ny=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=_v(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ry=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return _v(this.parser,e,this.name)===null?null:lt}extendMaterialParams(e,t){let n=_v(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new R(e,e)}return Promise.all(r)}},iy=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return _v(this.parser,e,this.name)===null?null:lt}extendMaterialParams(e,t){let n=_v(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},ay=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_DISPERSION}getMaterialType(e){return _v(this.parser,e,this.name)===null?null:lt}extendMaterialParams(e,t){let n=_v(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},oy=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return _v(this.parser,e,this.name)===null?null:lt}extendMaterialParams(e,t){let n=_v(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},sy=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SHEEN}getMaterialType(e){return _v(this.parser,e,this.name)===null?null:lt}extendMaterialParams(e,t){let n=_v(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new z(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],ui)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,or)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},cy=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return _v(this.parser,e,this.name)===null?null:lt}extendMaterialParams(e,t){let n=_v(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},ly=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_VOLUME}getMaterialType(e){return _v(this.parser,e,this.name)===null?null:lt}extendMaterialParams(e,t){let n=_v(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new z().setRGB(i[0],i[1],i[2],ui),Promise.all(r)}},uy=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IOR}getMaterialType(e){return _v(this.parser,e,this.name)===null?null:lt}extendMaterialParams(e,t){let n=_v(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},dy=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SPECULAR}getMaterialType(e){return _v(this.parser,e,this.name)===null?null:lt}extendMaterialParams(e,t){let n=_v(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new z().setRGB(i[0],i[1],i[2],ui),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,or)),Promise.all(r)}},fy=class{constructor(e){this.parser=e,this.name=Q.EXT_MATERIALS_BUMP}getMaterialType(e){return _v(this.parser,e,this.name)===null?null:lt}extendMaterialParams(e,t){let n=_v(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},py=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return _v(this.parser,e,this.name)===null?null:lt}extendMaterialParams(e,t){let n=_v(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},my=class{constructor(e){this.parser=e,this.name=Q.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},hy=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},gy=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},_y=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},e2=class{constructor(e){this.name=Q.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==d2.TRIANGLES&&e.mode!==d2.TRIANGLE_STRIP&&e.mode!==d2.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new D,n=new q,a=new _a,s=new q(1,1,1),c=new ua(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new fr(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new li,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new fr(t.array,t.itemSize,t.normalized))}te.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},t2=`glTF`,n2=12,r2={JSON:0x4e4f534a,BIN:5130562},i2=class{constructor(e){this.name=Q.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,n2),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==t2)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-n2,i=new DataView(e,n2),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===r2.JSON){let r=new Uint8Array(e,n2+a,t);this.content=n.decode(r)}else if(r===r2.BIN){let n=n2+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},a2=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Q.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=g2[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=g2[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=f2[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,ui,n)})})}},o2=class{constructor(){this.name=Q.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},s2=class{constructor(){this.name=Q.KHR_MESH_QUANTIZATION}},c2=class extends an{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},l2=new _a,u2=class extends c2{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return l2.fromArray(i).normalize().toArray(i),i}},d2={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},f2={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},p2={9728:pt,9729:h,9984:re,9985:le,9986:x,9987:f},m2={33071:ce,33648:ot,10497:fa},h2={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},g2={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},_2={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},e4={CUBICSPLINE:void 0,LINEAR:ss,STEP:es},t4={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function n4(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new T({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function r4(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function i4(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function a4(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function o4(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function s4(e){let t,n=e.extensions&&e.extensions[Q.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+c4(n.attributes):e.indices+`:`+c4(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+c4(e.targets[n]);return t}function c4(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function l4(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function u4(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var d4=new D,f4=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new _i(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new rr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new sr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return r4(i,a,r),i4(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Q.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(se.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=h2[r.type],t=f2[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new L(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=h2[r.type],o=f2[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new ei(f,u/s),t.cache.add(n,c)),p=new hr(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new L(f,a,d);if(r.sparse!==void 0){let t=h2.SCALAR,n=f2[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new L(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=p2[n.magFilter]||1006,t.minFilter=p2[n.minFilter]||1008,t.wrapS=m2[n.wrapS]||1e3,t.wrapT=m2[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new la(e);t.needsUpdate=!0,n(t)}),t.load(se.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),i4(e,a),e.userData.mimeType=a.mimeType||u4(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Q.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Q.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Q.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new so,I.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new l,I.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return T}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Q.KHR_MATERIALS_UNLIT]){let e=r[Q.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new z(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],ui),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,or)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||t4.OPAQUE;if(l===t4.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===t4.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==H&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new R(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==H&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==H){let e=i.emissiveFactor;o.emissive=new z().setRGB(e[0],e[1],e[2],ui)}return i.emissiveTexture!==void 0&&a!==H&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,or)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),i4(n,i),t.associations.set(n,{materials:e}),i.extensions&&r4(r,n,i),n})}createUniqueName(e){let t=na.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Q.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return m4(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=s4(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Q.KHR_DRACO_MESH_COMPRESSION]?i(o):m4(new li,o,t),o.mode===d2.TRIANGLE_STRIP?e=e.then(e=>e1(e,1)):o.mode===d2.TRIANGLE_FAN&&(e=e.then(e=>e1(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?n4(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===d2.TRIANGLES||u.mode===d2.TRIANGLE_STRIP||u.mode===d2.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new pi(l,f):new P(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===d2.LINES)d=new nt(l,f);else if(u.mode===d2.LINE_STRIP)d=new _e(l,f);else if(u.mode===d2.LINE_LOOP)d=new rs(l,f);else if(u.mode===d2.POINTS)d=new ar(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&o4(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),i4(d,i),u.extensions&&r4(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&r4(r,c[0],i),c[0];let l=new io;i.extensions&&r4(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new U(B.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new W(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),i4(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new D;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new hn(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new he(i,void 0,l);return i4(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,d4)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new q().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new et:t.length>1?new io:t.length===1?t[0]:new te)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),i4(o,i),i.extensions&&r4(n,o,i),i.matrix!==void 0){let e=new D;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new io;n.name&&(i.name=r.createUniqueName(n.name)),i4(i,n),n.extensions&&r4(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(pv(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof I||e instanceof la)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(_2[i.path]===_2.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),_2[i.path]){case _2.weights:c=ma;break;case _2.rotation:c=ri;break;case _2.translation:case _2.scale:c=si;break;default:c=n.itemSize===1?ma:si}let u=r.interpolation===void 0?ss:e4[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+_2[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=l4(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof ri?u2:c2)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function p4(e,t,n){let r=t.attributes,i=new p;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new q(t[0],t[1],t[2]),new q(a[0],a[1],a[2])),e.normalized){let t=l4(f2[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new q,t=new q;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=l4(f2[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new mo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function m4(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=g2[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return g.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${g.workingColorSpace}" not supported.`),i4(e,t),p4(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:a4(e,t.targets,n)})}var h4=class{max;mesh;n=0;g=new li;p;c;a;u={uTime:J.uTime,uNight:J.uNight,uH:{value:600}};constructor(e){this.max=e,this.p=new Float32Array(e*3),this.c=new Float32Array(e*3),this.a=new Float32Array(e*3),this.g.setAttribute(`position`,new L(this.p,3)),this.g.setAttribute(`aC`,new L(this.c,3)),this.g.setAttribute(`aA`,new L(this.a,3)),this.mesh=new ar(this.g,new eo({uniforms:this.u,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`attribute vec3 aC; attribute vec3 aA; uniform float uTime,uNight,uH; varying vec3 vC; varying float vK,vR; void main(){ float t=aA.y*6.283; float tw=.72+.28*sin(uTime*(1.3+aA.y)+t*7.); vK=aA.z*tw; vC=aC; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float s=aA.x*(1.+6.*uNight*aA.z); vR=1.+6.*uNight*aA.z; gl_PointSize=clamp(s*uH/max(.1,-m.z),uNight*aA.z>.2?2.2:0.,uH*.35); }`,fragmentShader:`uniform float uNight; varying vec3 vC; varying float vK,vR; void main(){ float d=length(gl_PointCoord-.5)*2.; float core=1.-smoothstep(.75,1.,d*vR*.8); float h=max(0.,1.-d); vec3 c=mix(vC*.62,mix(vC,vec3(1.),.22)*3.4,vK*uNight); vec3 o=c*core+vC*(h*h*h*.55+pow(h,9.)*.5)*vK*uNight; if(max(core,h*vK*uNight)<.01) discard; gl_FragColor=vec4(o,core); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4}clear(){this.n=0}add(e,t,n,r,i=.09,a=1){if(this.n>=this.max)return;let o=this.n++*3;this.p[o]=e,this.p[o+1]=t,this.p[o+2]=n,this.c[o]=r.r,this.c[o+1]=r.g,this.c[o+2]=r.b,this.a[o]=i,this.a[o+1]=o*.618034%1,this.a[o+2]=a}power(e){for(let t=0;t<this.n*3;t+=3)this.a[t+2]=e(this.p[t],this.p[t+2]);this.g.attributes.aA.needsUpdate=!0}flush(){this.g.setDrawRange(0,this.n);for(let e of[`position`,`aC`,`aA`])this.g.attributes[e].needsUpdate=!0}},g4=e=>()=>(e=e*1664525+0x3c6ef35f>>>0)/4294967296,_4=[`#ff3b3b`,`#ffc23d`,`#3ddc6a`,`#4aa8ff`,`#ff6fb1`].map(e=>new z(e)),e3=new z(`#ffc069`);function t3(e=1,t=.42,n=.22){let r=[];for(let i=0;i<10;i++){let a=n=>{let r=n/10*Math.PI*2+Math.PI/2,i=n%2?t:e;return[Math.cos(r)*i,Math.sin(r)*i,0]},o=a(i),s=a((i+1)%10);r.push(...o,...s,0,0,n,...s,...o,0,0,-n)}let i=new li;i.setAttribute(`position`,new lo(r,3)),i.computeVertexNormals();let a=[],o=i.attributes.normal;for(let e=0;e<o.count;e++){let t=.78+.22*Math.abs(o.getX(e))+(o.getY(e)>0?.12:0);a.push(t,t,t)}return i.setAttribute(`color`,new lo(a,3)),i}function n3(){let e=g4(11),t=[],n=[],r=new z,i=(e,r,i,a,o)=>{t.push(...e,...r,...i);for(let e of[a,o,o])n.push(e.r,e.g,e.b)};for(let t=0;t<26;t++){let n=t/25,a=1.5+n*10.4,o=3.9*(1-n)**.86+.28,s=Math.max(9,Math.round(34*(1-n)+9)),c=e()*6;for(let t=0;t<s;t++){let n=c+t/s*6.283+(e()-.5)*.16,l=o*(.84+e()*.26),u=.28*l+e()*.16,d=.2+.13*l,f=-Math.sin(n),p=Math.cos(n),m=Math.cos(n),h=Math.sin(n),g=r.set(`#0d3a22`).clone().multiplyScalar(.8+e()*.5),_=new z(`#2f7d45`).multiplyScalar(.75+e()*.55),v=[m*.1,a+.5,h*.1];for(let e=0;e<3;e++){let t=.3+e*.27,n=Math.min(1,t+.43),r=m*l*t,o=a+.34*(1-t)-u*t*t,s=h*l*t,c=m*l*n,v=a+.34*(1-n)-u*n*n-.05,y=h*l*n,b=d*(1.25-t*.55);i([r*.72,o+.16,s*.72],[c+f*b,v-.1,y+p*b],[c,v+.06,y],g,_),i([r*.72,o+.16,s*.72],[c,v+.06,y],[c-f*b,v-.1,y-p*b],g,_)}i(v,[m*l*.5+f*d*.6,a-u*.2,h*l*.5+p*d*.6],[m*l*.5-f*d*.6,a-u*.2,h*l*.5-p*d*.6],g,g)}}let a=new li;a.setAttribute(`position`,new lo(t,3)),a.setAttribute(`color`,new lo(n,3)),a.computeVertexNormals();let o=a.attributes.normal,s=a.attributes.position,c=new q;for(let e=0;e<o.count;e++)c.set(s.getX(e),.9,s.getZ(e)).normalize(),c.x+=o.getX(e)*.45,c.y+=Math.abs(o.getY(e))*.45,c.z+=o.getZ(e)*.45,c.normalize(),o.setXYZ(e,c.x,c.y,c.z);let l=new t1;l.cyl(.34,.2,3,`#4a3423`,0,-.2,0,10),l.add(new ee(2.4,10.4,12),`#082615`,[0,6.9,0]),l.cyl(1.5,1.6,.55,`#8e1f2b`,0,0,0,24),l.cyl(1.66,1.66,.1,`#e8c46a`,0,.52,0,24);let u=[`#c8283c`,`#1f8f5a`,`#e8b84a`,`#2f6fc4`,`#efe6d2`,`#8a3fa0`],d=g4(5);for(let e=0;e<13;e++){let t=e/13*6.283+d()*.2,n=2.45+d()*.75,r=.5+d()*.45,i=r*(.6+d()*.6),a=Math.cos(t)*n,o=Math.sin(t)*n,s=d()*3,c=u[e%6],f=u[(e+2)%6];l.box(r,i,r,c,a,0,o,s),l.box(r*1.02,i*1.01,r*.16,f,a,0,o,s),l.box(r*.16,i*1.01,r*1.02,f,a,0,o,s),l.add(new _r(r*.13,r*.04,5,10),f,[a+.07,i+r*.1,o],[0,s,.5]),l.add(new _r(r*.13,r*.04,5,10),f,[a-.07,i+r*.1,o],[0,s,-.5])}let f=[],p=[],m=g4(21),h=[`#d92b3f`,`#e9b63f`,`#f2ead8`,`#2c78c9`,`#c23b8a`];for(let e=0;e<120;e++){let t=((e+.5)/120)**1.25,n=1.55+t*10,r=e*2.39996,i=(3.9*(1-t)**.86+.28)*.93,a=.1+m()*.08,o=new nr(a,12,8).translate(Math.cos(r)*i,n-.28*i,Math.sin(r)*i),s=new z(h[e%5]),c=new Float32Array(o.attributes.position.count*3);for(let e=0;e<c.length;e+=3)s.toArray(c,e);o.setAttribute(`color`,new L(c,3)),f.push(o)}for(let e=0;e<330;e++){let t=(e/330)**1.1,n=t*6.283*10,r=(3.9*(1-t)**.86+.28)*(.95+m()*.08),i=1.5+t*10.3-.24*r+.18;p.push({x:Math.cos(n)*r,y:i,z:Math.sin(n)*r,k:e})}return{fir:a,core:l.geo(),balls:g_(f),star:t3(.85,.36,.26).translate(0,13.25,0),lights:p}}function r3(){let e=12.5,t=new t1,n=new ii;n.moveTo(-5.5,0),n.lineTo(-5.5,e*.55),n.quadraticCurveTo(-5.5,e*.78,-11*.26,e*.8),n.quadraticCurveTo(-11*.12,e*.84,0,e),n.quadraticCurveTo(11*.12,e*.84,11*.26,e*.8),n.quadraticCurveTo(5.5,e*.78,5.5,e*.55),n.lineTo(5.5,0),n.closePath();let r=new cn(n,16).translate(0,1.4,0);for(let n of[-5.5,-2.75,2.75,5.5])t.cyl(.09,.07,n%5.5?e*.8:e*.62,`#a98a52`,n,0,-.25,7),t.add(new a(.06,.06,7,6),`#a98a52`,[n,3,-1.7],[.48,0,0]);for(let n=1.2;n<e*.8;n+=2.1)t.add(new a(.05,.05,11,6),`#96794a`,[0,n,-.25],[0,0,Math.PI/2]);let i=new eo({side:2,uniforms:{uTime:J.uTime,uNight:J.uNight,uOn:{value:1}},vertexShader:`varying vec2 v; void main(){ v=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform float uTime,uNight,uOn; vec3 pal(float k){ k=mod(floor(k),6.); return k<1.?vec3(1.,.16,.14):k<2.?vec3(1.,.78,.16):k<3.?vec3(.12,.85,.34):k<4.?vec3(.16,.45,1.):k<5.?vec3(1.,.42,.1):vec3(.95,.25,.75); }
      vec4 rose(vec2 p,float R,float dir){ float r=length(p),a=atan(p.y,p.x); if(r>R) return vec4(0.); float st=.24; float ring=floor(r/st); float n=max(6.,floor(6.283*(ring+.5)*st/.25)); n=floor(n/6.)*6.; float id=floor((a/6.283+.5)*n); float ca=(id+.5)/n*6.283-3.1416; vec2 c=vec2(cos(ca),sin(ca))*(ring+.5)*st; float petal=.5+.5*cos(a*(R>2.?12.:8.)+ring*.5); float b=smoothstep(.1,.055,length(p-c)); float ph=ring*.8+dir*uTime*2.2+floor(petal*2.); float on=.35+.65*step(.45,fract(id/6.*1.+ring*.17-dir*uTime*.45)); return vec4(pal(ph)*on,b); }
      void main(){ vec2 p=v-vec2(0.,1.4); vec3 base=mix(vec3(.2,.05,.13),vec3(.09,.05,.2),clamp(p.y/12.,0.,1.)); vec4 q=rose(p-vec2(0.,5.6),3.3,1.); vec3 paint=vec3(0.); float m=0.; if(q.a>0.||length(p-vec2(0.,5.6))<3.3){ m=q.a; paint=q.rgb; base=mix(base,vec3(.36,.1,.12),.6); }
        for(int i=0;i<4;i++){ vec2 c=vec2(i<2?-3.9:3.9,(i==0||i==2)?2.1:7.2); float R=1.35; if(length(p-c)<R){ vec4 s=rose(p-c,R,i<2?-1.:1.); m=s.a; paint=s.rgb; base=mix(base,vec3(.1,.12,.36),.7); } }
        vec2 g=vec2(p.x,p.y); float ed=min(5.5-abs(p.x),min(p.y,20.)); float t=.27; vec2 gi=floor(g/t); if(ed<.8||(p.y>9.4)){ float b=smoothstep(.1,.06,length(fract(g/t)-.5)*t); float k=gi.x+gi.y; m=b; paint=pal(k*.25-uTime*2.5)*(.4+.6*step(.5,fract(k*.125-uTime*.8))); base=vec3(.3,.13,.05); }
        vec3 day=mix(base*1.5,paint*.75+.1,m); vec3 nite=base*.16+paint*m*3.6*uOn*uOn; vec3 c=mix(day,nite,uNight); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`});return{face:r,frame:t.geo(),mat:i}}function i3(){let e=[],t=[],n=[`#0b3fae`,`#ffd200`,`#d8182c`,`#ffffff`,`#ff7a1a`].map(e=>new z(e)),r=(n,r,i,a,o)=>{e.push(n,r,0,i,r,0,i,a,0,n,r,0,i,a,0,n,a,0);for(let e=0;e<6;e++)t.push(o.r,o.g,o.b)};for(let e=0;e<5;e++)r(-.45+e*.15,-.62,-.3+e*.15,-.02,n[e]),r(.3,-.14-e*.12,.45,-.02-e*.12,n[e]);let i=new li;return i.setAttribute(`position`,new lo(e,3)),i.setAttribute(`color`,new lo(t,3)),i.computeVertexNormals(),i}function a3(){return new t1().lathe([[0,0],[.09,0],[.13,.04],[.15,.075],[.12,.07],[0,.045]],`#a4532f`,0,0,0,14).geo()}function o3(){let e=new t1;for(let t=0;t<9;t++){let n=t/9*6.283;e.add(new ee(.17,.62,4),t%2?`#ffb3cc`:`#ff86ad`,[Math.cos(n)*.36,.17,Math.sin(n)*.36],[Math.sin(n)*.8,0,-Math.cos(n)*.8],[1,1,1])}return e.cyl(.17,.15,.34,`#fff0c4`,0,.02,0,10),e.geo()}function s3(){let e=new t1,t=[[0,0,.98],[.02,.55,.86],[.1,1.05,.66],[.32,1.45,.46],[.68,1.62,.3],[1.02,1.48,.18],[1.2,1.18,.1]],n=[],r=(e,n)=>{let[r,i,a]=t[e],o=t[Math.min(t.length-1,e+1)],s=t[Math.max(0,e-1)],c=Math.atan2(o[1]-s[1],o[0]-s[0])-Math.PI/2,l=1+.045*Math.sin(n*5+e*1.7);return[r+Math.cos(n)*a*Math.cos(c)*l,i+Math.cos(n)*a*Math.sin(c)*l,Math.sin(n)*a*l]};for(let e=0;e<t.length-1;e++)for(let t=0;t<18;t++){let i=t/18*6.283,a=(t+1)/18*6.283,o=r(e,i),s=r(e,a),c=r(e+1,a),l=r(e+1,i);n.push(...o,...c,...s,...o,...l,...c)}let i=new li;i.setAttribute(`position`,new lo(n,3)),i.computeVertexNormals(),e.add(i,`#c3172b`);let a=new _r(1,.24,10,28).rotateX(Math.PI/2),o=a.attributes.position,s=g4(4);for(let e=0;e<o.count;e++)o.setXYZ(e,o.getX(e)+(s()-.5)*.05,o.getY(e)+(s()-.5)*.05,o.getZ(e)+(s()-.5)*.05);return e.add(a,`#f6f1e8`),e.add(new ho(.27,2),`#f6f1e8`,[1.22,.95,0]),e.geo()}var c3=oa,l3=Object.keys(oa).filter(e=>c3[e].play),u3=e=>({name:`EXT_texture_webp`,async loadTexture(t){let n=e.json,r=n.textures[t],i=r.extensions?.EXT_texture_webp?.source??r.source,a=n.images[i],o=await e.getDependency(`bufferView`,a.bufferView),s=new la(await createImageBitmap(new Blob([o],{type:a.mimeType}),{colorSpaceConversion:`none`}));return s.flipY=!1,s.wrapS=s.wrapT=fa,s.generateMipmaps=!0,s.minFilter=f,s.anisotropy=4,s.needsUpdate=!0,s}}),d3=class{base;loader=new hv().register(e=>u3(e));models=new Map;motion=new Map;dead=!1;constructor(e){this.base=e}get(e){return this.loader.loadAsync(new URL(`${this.base}people/${e}.glb`,document.baseURI).href)}model(e){let t=this.models.get(e);return t||this.models.set(e,t=this.get(e).then(e=>{let t=e.scene;return t.traverse(e=>{let t=e;if(t.isMesh){t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1;let e=t.material;e.envMapIntensity=.8,e.normalScale&&e.normalScale.set(.9,.9),e.alphaTest&&(e.alphaToCoverage=!0)}}),this.dead&&f3(t),t})),t}motions(e){let t=this.motion.get(e);return t||this.motion.set(e,t=this.get(`motions_${e}`).then(e=>({clips:new Map(e.animations.map(e=>[e.name,e])),info:e.scene.userData.info??{}}))),t}worn=!1;rigs=new Set;hats(e){this.worn=e;for(let t of this.rigs)t.hat(e)}async rig(e){let t=c3[e],[n,r]=await Promise.all([this.model(e),this.motions(t.sex)]),i=new d6(pv(n),r,t.sex);return this.rigs.add(i),i.gone=()=>this.rigs.delete(i),p3.includes(e)||(i.fits=!0),i.hat(this.worn),i}dispose(){this.dead=!0;for(let e of this.models.values())e.then(f3,()=>{})}};function f3(e){e.traverse(e=>{let t=e;if(t.isMesh){t.geometry.dispose();let e=t.material;e.map?.dispose(),e.normalMap?.dispose(),e.dispose(),t.skeleton?.dispose()}})}var p3=[`tunic`,`officer`],m3=null,h3=null,g3=[`stroll`,`walk`,`jog`,`run`],_3=B.damp,e6=new _a,t6=new _a,n6=new _a,r6=new q,i6=new q,a6=new q,o6=new q,s6=new q,c6=new q(0,1,0),l6=null;function u6(){if(!l6){let e=new Uint8Array(4096);for(let t=0;t<32;t++)for(let n=0;n<32;n++){let r=Math.min(1,Math.hypot(n-15.5,t-15.5)/15.5);e[(t*32+n)*4+3]=150*(1-r)*(1-r)*(1+2*r)}let t=new rt(e,32,32);t.minFilter=t.magFilter=h,t.needsUpdate=!0,l6={geo:new pe(.3,.52).rotateX(-Math.PI/2),mat:new H({map:t,color:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}}return new P(l6.geo,l6.mat)}var d6=class{root;m;sex;mixer;act=new Map;w=new Map;bone={};phase=Math.random();base=`idle`;over=null;ow=0;move=0;blink=1+Math.random()*4;lids=[];jaw;jawQ=new _a;t=Math.random()*10;yaw=0;pitch=0;lean=0;drop=0;foot={L:0,R:0};air=0;stepped=!1;constructor(e,t,n){this.root=e,this.m=t,this.sex=n,e.traverse(e=>{this.bone[e.name]=e}),this.mixer=new c(e),this.jaw=this.bone.Bip01_MJaw,this.jaw&&this.jawQ.copy(this.jaw.quaternion);for(let e of[`L`,`R`]){let t=this.bone[`Bip01_${e}EyeBlinkTop`],n=this.bone[`Bip01_${e}EyeBlinkBottom`];t&&n&&this.lids.push({b:t,open:t.position.clone(),shut:t.position.clone().lerp(n.position,.82)})}}fits=!1;gone=()=>{};cap=null;hat(e){if(!this.fits||!e&&!this.cap)return;if(this.cap){this.cap.visible=e;return}let t=-1e9,n=[],r=this.bone.Bip01_Head;if(!r)return;let i=new q,a=new D;if(this.root.traverse(e=>{let t=e;if(!t.isSkinnedMesh)return;let o=t.skeleton.bones.findIndex(e=>e===r||e.name===`Bip01_Head`),s=t.geometry,c=s.attributes.skinIndex,l=s.attributes.skinWeight,u=s.attributes.position;if(!(o<0))for(let e=0;e<u.count;e+=2)c.getX(e)===o&&l.getX(e)>.6&&(n.push(i.fromBufferAttribute(u,e).applyMatrix4(t.bindMatrix).clone()),a.copy(t.skeleton.boneInverses[o]))}),n.length<20)return;for(let e of n)t=Math.max(t,e.y);let o=Math.min(...n.map(e=>e.y)),s=Math.min(.3,t-o),c=n.filter(e=>e.y>t-s*.42&&e.y<t-s*.24),l=Math.min(...c.map(e=>e.x)),u=Math.max(...c.map(e=>e.x)),d=Math.min(...c.map(e=>e.z)),f=Math.max(...c.map(e=>e.z));if(!c.length)return;m3??=s3(),h3??=new T({vertexColors:!0,roughness:.95,side:2});let p=this.cap=new P(m3,h3);p.castShadow=!0;let m=+Math.max(.085,(u-l)/2),h=Math.max(.09,Math.min(.118,(f-d)/2)),g=new D().compose(new q((l+u)/2,t-s*.4,f-h*1.02),new _a().setFromEuler(new mt(-.1,.5,.04)),new q(Math.min(.12,m*1.06),.155,h*1.04));g.premultiply(a),p.matrixAutoUpdate=!1,p.matrix.copy(g),r.add(p)}patches=[u6(),u6()];contact(e){this.patches.forEach((t,n)=>{let r=n?`R`:`L`,i=this.bone[`Bip01_${r}_Foot`],a=this.bone[`Bip01_${r}_Toe0`];if(!i||!a)return;t.parent||this.root.add(t),i.getWorldPosition(r6),a.getWorldPosition(i6);let o=e?.((r6.x+i6.x)/2,(r6.z+i6.z)/2)??this.root.matrixWorld.elements[13],s=1-Math.max(0,Math.min(r6.y-.1,i6.y)-o)/.3;t.visible=s>.05,t.visible&&(a6.set((r6.x+i6.x)/2,o+.012,(r6.z+i6.z)/2),this.root.worldToLocal(a6),this.root.worldToLocal(r6),this.root.worldToLocal(i6),t.position.copy(a6),t.rotation.y=Math.atan2(i6.x-r6.x,i6.z-r6.z),t.scale.setScalar(.5+.5*s))})}action(e){let t=this.act.get(e);if(!t){let n=this.m.clips.get(e)??this.m.clips.get(`idle`);(t=this.mixer.clipAction(n)).play(),t.setEffectiveWeight(0),t.timeScale=0,this.act.set(e,t)}return t}has(e){return this.m.clips.has(e)}info(e){return this.m.info[e]??{len:1}}speedOf(e){let t=this.info(e);return(t.stride??1.4)/t.len}stance(e){this.base!==e&&(this.base=e)}get gesture(){return this.over&&!this.over.out?this.over.name:null}play(e,t=!1){this.has(e)&&(this.over={name:e,loop:t,t:0,out:!1},this.action(e).time=0)}stop(){this.over&&(this.over.out=!0)}times=new Map;pose(e,t,n=null){this.t+=e;let r=new Map,i=(e,t)=>{t>.001&&r.set(e,(r.get(e)??0)+t)};this.move=_3(this.move,+(t>.12),9,e);let a=g3.map(e=>this.speedOf(e)),o=0;for(;o<2&&t>a[o+1];)o++;let s=B.clamp((t-a[o])/(a[o+1]-a[o]),0,1),c=this.info(g3[o]).stride*(1-s)+this.info(g3[o+1]).stride*s,l=this.phase,u=Math.min(1,.55+.45*t/a[0]);this.phase=(this.phase+t/(c*u)*e)%1,this.stepped=t>.4&&this.air<.3&&Math.floor(l*2)!==Math.floor(this.phase*2);let d=1,f=this.info(`jump`);if(n&&this.has(`jump`)){let r=n.air,a=!r&&n.since<f.len-f.on;if(this.air=_3(this.air,r?1:a&&t<3?Math.max(0,1-n.since/.5):0,r?22:12,e),this.air>.002){let e=r?f.off+(f.on-f.off)*B.clamp((1-n.vy/n.v0)/2,0,1):Math.min(f.len,f.on+n.since);this.times.set(`jump`,e),i(`jump`,this.air),d-=this.air}}if(this.over){let t=this.over,n=this.info(t.name).len;t.t+=e,!t.loop&&t.t>n-.35&&(t.out=!0),this.ow=_3(this.ow,+!t.out,7,e),this.times.set(t.name,t.loop?t.t%n:Math.min(t.t,n)),i(t.name,d*this.ow),d*=1-this.ow,t.out&&this.ow<.01&&(this.over=null,this.ow=0)}let p=this.info(this.base).len;this.times.set(this.base,this.over?.name===this.base?this.times.get(this.base):this.t%p),i(this.base,d*(1-this.move)),i(g3[o],d*this.move*(1-s)),i(g3[o+1],d*this.move*s);for(let e of r.keys())this.action(e);let m=0;for(let[t]of this.act){let n=_3(this.w.get(t)??0,r.get(t)??0,16,e),i=n<.004?0:n;this.w.set(t,i),m+=i}m||=(this.w.set(`idle`,1),this.action(`idle`),1);for(let[e,t]of this.act){let n=this.w.get(e)/m;t.enabled=n>0,t.setEffectiveWeight(n),n>0&&(t.time=g3.includes(e)?this.phase*this.info(e).len:this.times.get(e)??0)}this.mixer.update(0),this.blink-=e,this.blink<-.16&&(this.blink=1.6+Math.random()*4.5);let h=this.blink<0?Math.sin(-this.blink/.16*Math.PI):0;for(let e of this.lids)e.b.position.lerpVectors(e.open,e.shut,h);if(this.jaw){let e=/^(talk|phone|laugh)/.test(this.gesture??(this.move<.3?this.base:``))?Math.max(0,Math.sin(this.t*11)*.5+Math.sin(this.t*6.3)*.5)*Math.max(0,Math.sin(this.t*.9)+.5):0;this.jaw.quaternion.copy(this.jawQ).multiply(e6.setFromAxisAngle(s6.set(0,0,1),-e*.09))}}twist(e,t,n){let r=this.bone[e];!r?.parent||Math.abs(n)<1e-4||(r.parent.getWorldQuaternion(t6),n6.setFromAxisAngle(t,n),r.quaternion.premultiply(e6.copy(t6).invert().multiply(n6).multiply(t6)))}hold(e,t=1){let n=new q(Math.sin(e),0,Math.cos(e)),r=new q(Math.cos(e),0,-Math.sin(e)),i=new q;this.root.getWorldPosition(i);for(let e of[`L`,`R`]){let a=`Bip01_${e}_UpperArm`,o=`Bip01_${e}_Forearm`,s=`Bip01_${e}_Hand`,c=this.bone[a];if(!c)continue;let l=Math.sign(c.getWorldPosition(o6).sub(i).dot(r))||1;this.aim(a,o,n.clone().multiplyScalar(.42*t).addScaledVector(r,l*.16).setY(-1)),this.aim(o,s,n.clone().addScaledVector(r,-l*.32).setY(-.1+(t-1)*1.4))}}aim(e,t,n){let r=this.bone[e],i=this.bone[t];if(!r?.parent||!i)return;let a=i.getWorldPosition(new q).sub(r.getWorldPosition(new q)).normalize(),o=new _a().setFromUnitVectors(a,n.normalize()),s=r.parent.getWorldQuaternion(new _a);r.quaternion.premultiply(s.clone().invert().multiply(o).multiply(s)),r.updateMatrixWorld(!0)}sit(e,t=!1){let n=new q(Math.sin(e),0,Math.cos(e)),r=new q(Math.cos(e),0,-Math.sin(e));for(let[e,t]of[[`L`,1],[`R`,-1]])this.aim(`Bip01_${e}_Thigh`,`Bip01_${e}_Calf`,n.clone().addScaledVector(r,t*.12).setY(-.14)),this.aim(`Bip01_${e}_Calf`,`Bip01_${e}_Foot`,n.clone().multiplyScalar(.12).setY(-1));this.hold(e,t?.95:.55);for(let e of this.patches)e.visible=!1}look(e,t,n,r,i){let a=Math.abs(n)>1.9;this.yaw=_3(this.yaw,a?0:B.clamp(n,-1.05,1.05),6,e),this.pitch=_3(this.pitch,a?0:B.clamp(r,-.5,.45),6,e),this.lean=_3(this.lean,i,7,e);let o=s6.set(Math.sin(t),0,Math.cos(t)).clone(),s=new q(Math.cos(t),0,-Math.sin(t));this.root.updateMatrixWorld(!0),this.twist(`Bip01_Spine`,o,this.lean),this.root.updateMatrixWorld(!0);for(let[e,t]of[[`Bip01_Spine2`,.18],[`Bip01_Neck`,.32],[`Bip01_Head`,.5]])this.twist(e,c6,this.yaw*t),e!==`Bip01_Spine2`&&this.twist(e,s,-this.pitch*t),this.bone[e]?.updateMatrixWorld(!0)}ground(e,t){let n=this.root.getWorldPosition(o6).y,r=this.bone.Bip01;if(!r)return;this.root.updateMatrixWorld(!0);let i=1-Math.min(1,this.air*1.5);for(let r of[`L`,`R`]){this.bone[`Bip01_${r}_Foot`].getWorldPosition(r6);let a=t(r6.x,r6.z),o=a===null?0:B.clamp(a-n,-.34,.34);this.foot[r]=_3(this.foot[r],o*i,18,e)}let a=Math.min(0,this.foot.L,this.foot.R);if(this.drop=_3(this.drop,a,14,e),!(Math.max(Math.abs(this.foot.L),Math.abs(this.foot.R),-this.drop)<.004)){r.position.y+=this.drop,r.updateMatrixWorld(!0);for(let e of[`L`,`R`]){let t=this.foot[e]-this.drop;Math.abs(t)>.003&&this.reach(this.bone[`Bip01_${e}_Thigh`],this.bone[`Bip01_${e}_Calf`],this.bone[`Bip01_${e}_Foot`],t)}}}reach(e,t,n,r){e.getWorldPosition(r6),t.getWorldPosition(i6),n.getWorldPosition(a6);let i=n.getWorldQuaternion(new _a),a=a6.clone();a.y+=r;let o=r6.distanceTo(i6),s=i6.distanceTo(a6),c=B.clamp(r6.distanceTo(a),Math.abs(o-s)+.01,o+s-.002),l=i6.clone().sub(r6).cross(a6.clone().sub(i6));l.lengthSq()<1e-7&&l.crossVectors(i6.clone().sub(r6),new q(0,0,1).applyQuaternion(this.root.getWorldQuaternion(new _a))),l.normalize();let u=Math.PI-r6.clone().sub(i6).angleTo(a6.clone().sub(i6)),d=Math.PI-Math.acos(B.clamp((o*o+s*s-c*c)/(2*o*s),-1,1));this.spin(t,l,d-u),t.updateMatrixWorld(!0),n.getWorldPosition(a6),n6.setFromUnitVectors(a6.sub(r6).normalize(),a.sub(r6).normalize()),e.parent.getWorldQuaternion(t6),e.quaternion.premultiply(e6.copy(t6).invert().multiply(n6).multiply(t6)),e.updateMatrixWorld(!0),n.parent.getWorldQuaternion(t6),n.quaternion.copy(t6.invert().multiply(i)),n.updateMatrixWorld(!0)}spin(e,t,n){e.parent.getWorldQuaternion(t6),n6.setFromAxisAngle(t,n),e.quaternion.premultiply(e6.copy(t6).invert().multiply(n6).multiply(t6))}dispose(){this.gone(),this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.root),this.root.removeFromParent(),this.root.traverse(e=>e.skeleton?.dispose())}},f6=[`denim`,`knit`,`track`,`office`,`kurta`,`purple`,`jacket`,`tunic`,`suit`,`tourist`,`officer`,`bluejacket`],p6=e=>Math.atan2(Math.sin(e),Math.cos(e)),m6=(e,t,n)=>{let r=0;for(;r<e.len.length-2&&e.len[r+1]<t;)r++;let i=e.len[r+1]-e.len[r]||1,a=(t-e.len[r])/i,o=e.p[r*2],s=e.p[r*2+1],c=e.p[r*2+2],l=e.p[r*2+3];return n.x=o+(c-o)*a,n.z=s+(l-s)*a,n.dx=(c-o)/i,n.dz=(l-s)/i,n},h6=class{lib;w;max;root=new io;all=[];want=0;busy=0;dead=!1;tick=0;fr=new ai;M=new D;S=new mo(new q,1.4);o={x:0,z:0,dx:0,dz:1};n=0;settled=!1;constructor(e,t,n){this.lib=e,this.w=t,this.max=n}setTime(e,t){this.want=Math.round(this.max*(1-e*.5)*(1-t*.45))}clear(){for(let e of this.all)e.far=1e9;this.settled=!1}spot(e,t,n,r){let i=this.w.streetsNear(e,t,r);if(!i.length)return null;for(let a=0;a<14;a++){let a=i[Math.floor(Math.random()*i.length)];if(a.total<12)continue;let o=Math.random()*a.total,s=Math.random()<.5?1:-1,c=m6(a,o,this.o),l=this.footway(c.x,c.z,c.dx,c.dz,s),u=c.x-c.dz*s*l,d=c.z+c.dx*s*l,f=Math.hypot(u-e,d-t);if(f<n||f>r)continue;let p=this.w.groundAt(u,d);if(!p||p.cls===`rail`||p.cls===`pool`||this.w.indoors(u,d))continue;let m={x:u,z:d};if(!(this.w.resolve(m,.3,p.y,p.y+1.7)&&Math.hypot(m.x-u,m.z-d)>.3)&&!(f<45&&this.settled&&this.visible(m.x,p.y,m.z))&&!this.all.some(e=>e.far<1e8&&Math.hypot(e.x-u,e.z-d)<1.6))return{x:m.x,y:p.y,z:m.z,line:a,at:o,side:s,off:l}}return null}footway(e,t,n,r,i){let a=0;for(let o=1;o<13;o+=.5){let s=this.w.groundAt(e-r*i*o,t+n*i*o);if(!s)break;if(s.cls===`walk`||s.cls===`paved`)return o+.8;if(s.cls===`road`)a=o;else if(o-a>1.5)break}return Math.max(1.2,a+.25)}visible(e,t,n){return this.S.center.set(e,t+.9,n),this.fr.intersectsSphere(this.S)}async spawn(e,t){let n=this.spot(e,t,this.settled?20:6,62);if(n){this.busy++;try{let e=Math.random()<.3,t=e?[this.pick(),this.pick()]:[this.pick()],r=await Promise.all(t.map(e=>this.lib.rig(e)));if(this.dead){r.forEach(e=>e.dispose());return}let i=r.map((t,r)=>{let i=!e&&Math.random()<.78,a=.96+Math.random()*.07;return t.root.scale.setScalar(a),{rig:t,x:n.x,y:n.y,z:n.z,head:0,speed:0,pace:t.speedOf(`walk`)*(.86+Math.random()*.24),line:i?n.line:null,at:n.at,dir:Math.random()<.5?1:-1,side:n.side,off:n.off+(Math.random()-.5)*.7,scan:0,mate:null,stay:i?25+Math.random()*60:20+Math.random()*40,act:i?`walk`:e?r?`listen`:`talk`:[`phone`,`text`,`photo`,`idle`][Math.floor(Math.random()*4)],greet:0,acc:0,far:0,seen:!1}}),a=Math.random()*6.28;if(e){let[e,t]=i;e.mate=t,t.mate=e,t.x=e.x+Math.sin(a)*1.15,t.z=e.z+Math.cos(a)*1.15;let n={x:t.x,z:t.z},r=this.w.groundAt(t.x,t.z);!r||Math.abs(r.y-e.y)>.3||this.w.indoors(t.x,t.z)||this.w.resolve(n,.3,e.y,e.y+1.7)?(i[1].rig.dispose(),i.length=1,e.mate=null,e.act=`text`):t.y=r.y,e.head=a,t.head=a+Math.PI}else{let e=m6(n.line,n.at,this.o),t=Math.atan2(e.dx,e.dz);i[0].head=i[0].line?i[0].dir>0?t:t+Math.PI:Math.atan2(e.x-n.x,e.z-n.z)}for(let e of i)e.rig.stance(e.act===`walk`?`idle`:e.act),e.line&&(e.speed=e.pace),this.place(e),this.root.add(e.rig.root),this.all.push(e)}finally{this.busy--}}}pick(){let e=new Map;for(let t of this.all){let n=t.rig.root.name;e.set(n,(e.get(n)??0)+1)}return f6.map(t=>[(e.get(t)??0)+Math.random()*1.6+(t===`officer`?.8:0),t]).sort((e,t)=>e[0]-t[0])[0][1]}place(e){e.rig.root.position.set(e.x,e.y,e.z),e.rig.root.rotation.y=e.head}update(e,t,n,r,i,a){if(this.fr.setFromProjectionMatrix(this.M.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),this.tick+=e,this.n++,this.tick>.25){this.tick=0;let e=this.all.length+this.busy;e<this.want&&this.busy<3?this.spawn(t,n).catch(()=>{}):e>=this.want*.8&&(this.settled=!0)}for(let e=this.all.length-1;e>=0;e--){let r=this.all[e];r.far<1e8&&(r.far=Math.hypot(r.x-t,r.z-n)),(r.far>105||this.all.length>this.want+2&&r.far>40&&!r.seen)&&(r.mate&&(r.mate.mate=null),r.rig.dispose(),this.all.splice(e,1))}this.all.forEach((i,o)=>{let s=i.seen=this.visible(i.x,i.y,i.z);this.think(i,e,t,n,r,a),i.acc+=e,i.rig.root.visible=s||i.far<16;let c=s?i.far<22?1:i.far<45?2:3:8;if((this.n+o)%c)this.place(i);else{if(this.place(i),i.rig.pose(i.acc,i.speed),s&&i.far<40){let e=i.far<5.5&&!i.mate,r=i.mate??(e?{x:t,z:n}:null);i.rig.look(i.acc,i.head,r?p6(Math.atan2(r.x-i.x,r.z-i.z)-i.head):0,0,0),i.far<14&&i.rig.ground(i.acc,(e,t)=>this.w.groundAt(e,t)?.y??null),i.rig.contact((e,t)=>this.w.groundAt(e,t)?.y??null)}i.acc=0}})}think(e,t,n,r,i,a){let o=0,s=e.x-n,c=e.z-r,l=Math.hypot(s,c)||.001;if(e.greet-=t,a&&l<11&&e.greet<0&&this.w.cast(e.x,e.y+1.5,e.z,n,i+1.5,r)>.97&&(e.greet=9+Math.random()*4,setTimeout(()=>{this.dead||e.rig.play(`wave`)},350+Math.random()*700)),e.greet>6||e.rig.gesture===`wave`)e.head+=p6(Math.atan2(-s,-c)-e.head)*(1-Math.exp(-5*t));else if(e.line){e.stay-=t;let n=m6(e.line,e.at,this.o);(e.at<=.5&&e.dir<0||e.at>=e.line.total-.5&&e.dir>0)&&this.join(e,n.x,n.z),e.scan-=t,e.scan<0&&(e.scan=1.6,e.off+=(this.footway(n.x,n.z,n.dx,n.dz,e.side)-e.off)*.6);let r=m6(e.line,B.clamp(e.at+e.dir*2.6,0,e.line.total),this.o),i=r.x-r.dz*e.side*e.off,a=r.z+r.dx*e.side*e.off,u=Math.atan2(i-e.x,a-e.z);o=e.pace;for(let t of this.all)if(t!==e){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r);i<1.8&&i>.01&&Math.cos(Math.atan2(n,r)-u)>.3&&(u+=.55,i<.75&&(o*=.5))}l<2.2&&Math.cos(Math.atan2(-s,-c)-u)>.2&&(u+=(Math.sin(Math.atan2(-s,-c)-u)>0?-1:1)*.7,l<1&&(o=0)),e.head+=p6(u-e.head)*(1-Math.exp(-4.5*t)),e.at=B.clamp(e.at+e.dir*e.speed*t,0,e.line.total),e.stay<0&&(e.stay=7+Math.random()*12,e.line=null,e.act=Math.random()<.5?`text`:`look`,e.rig.stance(e.act===`text`?`text`:`idle`),e.act===`look`&&e.rig.play(`look`))}else if(!e.mate&&(e.stay-=t)<0){let t=this.w.streetsNear(e.x,e.z,25);t.length&&this.take(e,t[Math.floor(Math.random()*t.length)]),e.stay=30+Math.random()*60,e.rig.stance(`idle`)}else if(e.mate&&(e.stay-=t)<0){e.stay=9+Math.random()*10,e.act={talk:`listen`,listen:Math.random()<.5?`talk`:`talk2`,talk2:`listen`}[e.act]??`listen`,e.mate.act=e.act===`listen`?`talk`:`listen`,e.mate.stay=e.stay+1;for(let t of[e,e.mate])t.rig.stance(t.act)}e.speed+=(o-e.speed)*(1-Math.exp(-6*t)),e.speed<.03&&(e.speed=0);let u={x:e.x+Math.sin(e.head)*e.speed*t,z:e.z+Math.cos(e.head)*e.speed*t};if(l<.55&&(u.x+=s/l*t*1.4,u.z+=c/l*t*1.4),e.speed||l<.55){this.w.resolve(u,.28,e.y,e.y+1.7)&&e.line&&(e.off=Math.max(.6,e.off-t*.8));let n=this.w.groundAt(u.x,u.z);n&&Math.abs(n.y-e.y)<1?(e.x=u.x,e.z=u.z,e.y+=(n.y-e.y)*(1-Math.exp(-14*t))):e.line&&(e.dir=-e.dir,e.side=-e.side)}}take(e,t){let n=1e9,r=0;for(let i=0;i<=t.total;i+=2){let a=m6(t,i,this.o),o=Math.hypot(a.x-e.x,a.z-e.z);o<n&&(n=o,r=i)}let i=m6(t,r,this.o);e.line=t,e.at=r,e.side=(e.x-i.x)*-i.dz+(e.z-i.z)*i.dx>0?1:-1,e.dir=r<3?1:r>t.total-3?-1:Math.cos(Math.atan2(i.dx,i.dz)-e.head)>0?1:-1,e.off=this.footway(i.x,i.z,i.dx,i.dz,e.side),e.scan=1}join(e,t,n){let r=this.w.streetsNear(t,n,14).filter(t=>t!==e.line&&t.total>10);r.length?this.take(e,r[Math.floor(Math.random()*r.length)]):(e.dir=-e.dir,e.at+=e.dir)}dispose(){this.dead=!0;for(let e of this.all)e.rig.dispose();this.all.length=0}},g6=[`kurta`,`office`,`denim`,`purple`,`suit`,`knit`,`jacket`,`tourist`,`tunic`,`track`,`bluejacket`],_6=20,eb=1024,tb=e=>Math.atan2(Math.sin(e),Math.cos(e)),nb=26,rb=()=>new Promise(e=>setTimeout(e,0));function ib(e,t,n,r){return e.onBeforeCompile=e=>{e.uniforms.tPos={value:t},n&&(e.uniforms.tNor={value:n}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
 attribute float aPh; uniform highp sampler2D tPos,tNor; ivec2 cell(float f){ int i=int(mod(f,${_6}.))*${r}+gl_VertexID; return ivec2(i%${eb},i/${eb}); }`).replace(`#include <beginnormal_vertex>`,`float fa=floor(aPh*${_6}.),fk=fract(aPh*${_6}.); vec3 objectNormal=normalize(mix(texelFetch(tNor,cell(fa),0).xyz,texelFetch(tNor,cell(fa+1.),0).xyz,fk)*2.-1.);`).replace(`#include <begin_vertex>`,`float ga=floor(aPh*${_6}.); vec3 transformed=mix(texelFetch(tPos,cell(ga),0).xyz,texelFetch(tPos,cell(ga+1.),0).xyz,fract(aPh*${_6}.));`)},e.customProgramCacheKey=()=>`walk${r}`,e}function ab(e,t){let n=e.index,r=new Map,i=e=>{let n=`${Math.round(t[e*3]/.055)}_${Math.round(t[e*3+1]/.055)}_${Math.round(t[e*3+2]/.055)}`,i=r.get(n);return i===void 0&&r.set(n,i=e),i},a=[];for(let e=0;e<n.count;e+=3){let t=i(n.getX(e)),r=i(n.getX(e+1)),o=i(n.getX(e+2));t!==r&&r!==o&&o!==t&&a.push(t,r,o)}let o=new li;for(let t in e.attributes)o.setAttribute(t,e.attributes[t]);return o.setIndex(a),o}var ob=class{lib;w;max;reach;kindsMax;root=new io;kinds=[];all=[];dead=!1;begun=!1;fresh=!0;share=1;o={x:0,z:0,dx:0,dz:1};M=new D;Q=new _a;P=new q;S=new q;Y=new q(0,1,0);fr=new ai;B=new mo(new q,1.5);n=0;clear=null;constructor(e,t,n,r,i){this.lib=e,this.w=t,this.max=n,this.reach=r,this.kindsMax=i}get count(){return this.all.length}setTime(e,t){this.share=(1-e*.25)*(1-t*.55)}reset(){this.all.length=0,this.fresh=!0}async load(){for(let e of g6.slice(0,this.kindsMax))try{let t=await this.bake(e);if(this.dead){t?.dispose();return}t&&(this.kinds.push(t),this.root.add(...t.near,...t.far))}catch{}}async bake(e){let[t,n]=await Promise.all([this.lib.model(e),this.lib.motions(c3[e].sex)]),r=n.clips.get(`walk`),i=n.info.walk;if(!r||!i)return null;let a=pv(t),o=new c(a),s=[];o.clipAction(r).play(),a.traverse(e=>{e.isSkinnedMesh&&s.push(e)});let l=this.max,u={stride:i.stride??1.4,pace:(i.stride??1.4)/i.len,near:[],far:[],dispose:()=>{for(let e of d)e()}},d=[],f=s.map(e=>{let t=e.geometry.attributes.position.count,n=Math.ceil(t*_6/eb);return{m:e,n:t,h:n,p:new Uint16Array(eb*n*4),q:new Uint8Array(eb*n*4),at:new Float32Array(t*3)}}),p=new q,m=ut.toHalfFloat;for(let e=0;e<_6;e++){o.setTime(e/_6*r.duration),a.updateMatrixWorld(!0);for(let{m:t,n,p:r,q:i,at:a}of f){t.skeleton.update();let o=new li,s=new Float32Array(n*3);for(let i=0;i<n;i++){t.getVertexPosition(i,p).applyMatrix4(t.matrixWorld),s[i*3]=p.x,s[i*3+1]=p.y,s[i*3+2]=p.z;let a=(e*n+i)*4;r[a]=m(p.x),r[a+1]=m(p.y),r[a+2]=m(p.z),r[a+3]=m(1)}e||a.set(s),o.setAttribute(`position`,new L(s,3)),o.setIndex(t.geometry.index),o.computeVertexNormals();let c=o.attributes.normal;cb(a,c,t);for(let t=0;t<n;t++){let r=(e*n+t)*4;i[r]=c.getX(t)*127.5+127.5,i[r+1]=c.getY(t)*127.5+127.5,i[r+2]=c.getZ(t)*127.5+127.5,i[r+3]=255}}if(e&1&&await rb(),this.dead)return null}for(let{m:e,n:t,h:n,p:r,q:i,at:a}of f){let o=new rt(r,eb,n,tr,gn),s=new rt(i,eb,n);o.needsUpdate=s.needsUpdate=!0;let c=new li;for(let t of[`position`,`normal`,`uv`])c.setAttribute(t,e.geometry.attributes[t]);c.setIndex(e.geometry.index);let f=ib(e.material.clone(),o,s,t),p=ib(new us({depthPacking:po}),o,null,t),m=ab(c,a);for(let[e,t]of[[c,u.near],[m,u.far]]){let n=t===u.near?e.clone():e;n.setAttribute(`aPh`,new fr(new Float32Array(l),1).setUsage(gt));let r=new ua(n,f,l);r.instanceMatrix.setUsage(gt),r.customDepthMaterial=p,r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=!0,t.push(r),d.push(()=>{n.dispose(),r.dispose()})}d.push(()=>{o.dispose(),s.dispose(),f.dispose(),p.dispose()})}return u}footway(e,t,n,r,i){let a=0;for(let o=1;o<13;o+=.6){let s=this.w.groundAt(e-r*i*o,t+n*i*o);if(!s)break;if(s.cls===`walk`||s.cls===`paved`)return o+.7;if(s.cls===`road`)a=o;else if(o-a>1.5)break}return Math.max(1.3,a+.55)}rare(){let e=this.kinds.map(()=>Math.random()*2.5);for(let t of this.all)t.k<e.length&&e[t.k]++;return e.indexOf(Math.min(...e))}ok(e,t){let n=this.w.groundAt(e,t);return!n||n.cls===`rail`||n.cls===`pool`||this.w.indoors(e,t)||this.w.resolve({x:e,z:t},.25,n.y,n.y+1.7)?null:n}spawn(e,t){let n=this.reach,r=this.w.streetsNear(e,t,n);if(r.length)for(let i=0;i<10;i++){let i=r[Math.floor(Math.random()*r.length)],a=Math.random()*i.total,o=m6(i,a,this.o),s=Math.hypot(o.x-e,o.z-t);if(i.total<12||s>n||s<(this.fresh?5:32)||this.clear&&Math.hypot(o.x-this.clear.x,o.z-this.clear.z)<this.clear.r+6)continue;let c=Math.random()<.5?1:-1,l=this.footway(o.x,o.z,o.dx,o.dz,c)+Math.random()*1.1-.2,u=o.x-o.dz*c*l,d=o.z+o.dx*c*l;if(this.B.center.set(u,3,d),!this.fresh&&s<70&&this.fr.intersectsSphere(this.B))continue;let f=this.ok(u,d);if(!f)continue;let p=this.rare(),m=Math.random()<.5?1:-1,h={k:p,x:u,y:f.y,z:d,head:Math.atan2(o.dx,o.dz)+(m<0?Math.PI:0),pace:this.kinds[p].pace*(.84+Math.random()*.26),v:0,ph:Math.random(),size:.95+Math.random()*.08,line:i,at:a,dir:m,side:c,off:l,want:l,scan:Math.random()*1.5,dodge:0};if(h.v=h.pace,this.all.push(h),Math.random()<.35&&this.all.length<this.max){let e=l+.75,t=o.x-o.dz*c*e,n=o.z+o.dx*c*e,r=this.ok(t,n);r&&this.all.push({...h,k:this.rare(),x:t,z:n,y:r.y,off:e,want:e,ph:Math.random(),size:.95+Math.random()*.08,scan:1.5})}return}}update(e,t,n,r,i){if(this.begun||(this.begun=!0,this.load()),!this.kinds.length||!this.root.visible)return;this.n++,this.fr.setFromProjectionMatrix(this.M.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse));let a=Math.round(this.max*this.share*this.kinds.length/this.kindsMax);for(let e=this.fresh?12:1;e--&&this.all.length<a;)this.spawn(t,n);this.all.length>=a*.9&&(this.fresh=!1);for(let e of this.kinds)for(let t of[...e.near,...e.far])t.count=0;for(let i=this.all.length-1;i>=0;i--){let o=this.all[i],s=o.x-t,c=o.z-n,l=Math.hypot(s,c)||.01;if(l>this.reach+25||o.k>=this.kinds.length||this.all.length>a+4&&l>45){this.all.splice(i,1);continue}this.B.center.set(o.x,o.y+.9,o.z);let u=this.fr.intersectsSphere(this.B),d=m6(o.line,o.at,this.o);if((o.at<=.5&&o.dir<0||o.at>=o.line.total-.5&&o.dir>0)&&this.join(o,d.x,d.z),o.scan-=e,o.scan<0){o.scan=1.2+Math.random()*.8;let e=m6(o.line,o.at,this.o),t=this.footway(e.x,e.z,e.dx,e.dz,o.side);Math.abs(t-o.want)>1.4&&(o.want=t+Math.random()*.6)}o.off+=(o.want-o.off)*(1-Math.exp(-1.2*e));let f=l<3+r*.55,p=m6(o.line,B.clamp(o.at+o.dir*2.4,0,o.line.total),this.o);o.dodge+=(+!!f-o.dodge)*(1-Math.exp(-(f?8:1.5)*e));let m=o.off+o.dodge*(r>4?1.5:.5),h=Math.atan2(p.x-p.dz*o.side*m-o.x,p.z+p.dx*o.side*m-o.z),g=o.pace;r<=4&&l<2&&Math.cos(Math.atan2(-s,-c)-h)>.2&&(h+=Math.sin(Math.atan2(-s,-c)-h)>0?-.8:.8),o.head+=tb(h-o.head)*(1-Math.exp(-5*e)),g*=.35+.65*Math.max(0,Math.cos(tb(h-o.head))),o.v+=(g-o.v)*(1-Math.exp(-6*e));let _=Math.sin(o.head)*o.v*e,v=Math.cos(o.head)*o.v*e;if(l<(r>4?1.6:.55)&&(_+=s/l*e*(r>4?6:1.4),v+=c/l*e*(r>4?6:1.4)),o.at=B.clamp(o.at+o.dir*o.v*e,0,o.line.total),o.ph=(o.ph+o.v*e/this.kinds[o.k].stride/o.size)%1,l<45||(this.n+i)%5==0){let t={x:o.x+_,z:o.z+v};this.w.resolve(t,.26,o.y,o.y+1.7)&&(o.want=o.off=Math.max(.8,o.off-e));let n=this.w.groundAt(t.x,t.z);n&&Math.abs(n.y-o.y)<1?(o.x=t.x,o.z=t.z,o.y+=(n.y-o.y)*(1-Math.exp(-14*e*(l<45?1:5)))):(o.dir=-o.dir,o.side=-o.side)}else o.x+=_,o.z+=v;if(this.clear&&Math.hypot(o.x-this.clear.x,o.z-this.clear.z)<this.clear.r){if(u)o.dir=-o.dir,o.head+=Math.PI,o.x-=_*2,o.z-=v*2;else{this.all.splice(i,1);continue}}if(!(!u&&l>14)){this.M.compose(this.P.set(o.x,o.y,o.z),this.Q.setFromAxisAngle(this.Y,o.head),this.S.setScalar(o.size));for(let e of l<nb?this.kinds[o.k].near:this.kinds[o.k].far)e.setMatrixAt(e.count,this.M),e.geometry.attributes.aPh.setX(e.count++,o.ph)}}for(let e of this.kinds)for(let t of[...e.near,...e.far])t.visible=t.count>0,t.count&&(t.instanceMatrix.needsUpdate=!0,t.geometry.attributes.aPh.needsUpdate=!0)}join(e,t,n){let r=this.w.streetsNear(t,n,14).filter(t=>t!==e.line&&t.total>10);if(!r.length){e.dir=-e.dir,e.at+=e.dir;return}let i=r[Math.floor(Math.random()*r.length)],a=1e9,o=0;for(let t=0;t<=i.total;t+=2){let n=m6(i,t,this.o),r=Math.hypot(n.x-e.x,n.z-e.z);r<a&&(a=r,o=t)}let s=m6(i,o,this.o);e.line=i,e.at=o,e.side=(e.x-s.x)*-s.dz+(e.z-s.z)*s.dx>0?1:-1,e.dir=o<3?1:o>i.total-3?-1:Math.cos(Math.atan2(s.dx,s.dz)-e.head)>0?1:-1,e.want=this.footway(s.x,s.z,s.dx,s.dz,e.side),e.scan=1}dispose(){this.dead=!0;for(let e of this.kinds)e.dispose()}},sb=new WeakMap;function cb(e,t,n){let r=sb.get(n),i=t.count;if(!r){r=new Int32Array(i);let t=new Map;for(let n=0;n<i;n++){let i=`${e[n*3].toFixed(4)}_${e[n*3+1].toFixed(4)}_${e[n*3+2].toFixed(4)}`,a=t.get(i);a===void 0&&t.set(i,n),r[n]=a??n}sb.set(n,r)}let a=t.array;for(let e=0;e<i;e++)if(r[e]!==e)for(let t=0;t<3;t++)a[r[e]*3+t]+=a[e*3+t];for(let e=0;e<i;e++){let t=r[e]*3,n=r[e]===e&&Math.hypot(a[t],a[t+1],a[t+2])||1;for(let r=0;r<3;r++)a[e*3+r]=a[t+r]/n}}var lb=1.5,ub=5.4,db=4.6,fb=.34,pb=class{w;x=0;y=0;z=0;vx=0;vy=0;vz=0;heading=0;grounded=!0;surface=`walk`;bumped=!1;boost=1;constructor(e){this.w=e}place(e,t,n){this.x=e,this.z=t,this.y=n??this.w.groundAt(e,t)?.y??this.y,this.vx=this.vy=this.vz=0,this.grounded=!0}get speed(){return Math.hypot(this.vx,this.vz)}step(e,t,n){let r=Math.sin(n),i=Math.cos(n),a=t.run?ub*this.boost:lb,o=(i*t.x+r*t.y)*a,s=(-r*t.x+i*t.y)*a*1,c=1-Math.exp(-(this.grounded?11:2.2)*e);this.vx+=(o-this.vx)*c,this.vz+=(s-this.vz)*c,t.jump&&this.grounded&&(this.vy=db,this.grounded=!1);let l=Math.max(1,Math.ceil(this.speed*e/(fb*.5))),u=e/l;this.bumped=!1;for(let e=0;e<l;e++)this.slide(this.vx*u,this.vz*u);let d=this.w.groundAt(this.x,this.z);if(d){if(this.surface=d.cls,this.grounded){let t=d.y-this.y;t<-.55?this.grounded=!1:this.y+=t*(1-Math.exp(-18*e))}if(this.grounded||(this.vy-=13*e,this.y+=this.vy*e,this.vy<=0&&this.y<=d.y&&(this.y=d.y,this.vy=0,this.grounded=!0)),Math.hypot(o,s)>.1){let t=Math.atan2(o,s)-this.heading;t=Math.atan2(Math.sin(t),Math.cos(t)),this.heading+=t*(1-Math.exp(-12*e))}}}roll(e,t,n,r){this.vx=t,this.vz=n,this.vy=0,this.grounded=!0;let i=Math.max(1,Math.ceil(this.speed*e/.25)),a=e/i;this.bumped=!1;for(let e=0;e<i;e++)this.slide(this.vx*a,this.vz*a,r);let o=this.w.groundAt(this.x,this.z);o&&(this.surface=o.cls,this.y+=(o.y-this.y)*(1-Math.exp(-14*e)))}ok(e,t){let n=this.w.groundAt(e,t);return!!n&&n.y-this.y<.65}slide(e,t,n=fb){let r={x:this.x+e,z:this.z+t};this.w.resolve(r,n,this.y,this.y+1.75)&&(this.bumped=!0),this.ok(r.x,r.z)?(this.x=r.x,this.z=r.z):this.ok(r.x,this.z)?(this.x=r.x,this.vz*=.5,this.bumped=!0):this.ok(this.x,r.z)?(this.z=r.z,this.vx*=.5,this.bumped=!0):(this.vx=this.vz=0,this.bumped=!0)}},mb=class{cam;w;yaw=0;pitch=-.08;first=!1;dist=4.4;cur=4.4;t=new q;init=!1;bob=0;constructor(e,t){this.cam=e,this.w=t}look(e,t,n,r){this.yaw-=e*.0024*n,this.pitch=B.clamp(this.pitch-t*.0021*n*(r?-1:1),-1.15,1.25)}zoom(e){this.dist=B.clamp(this.dist*(1+e*.12),2,14)}snap(){this.init=!1}update(e,t,n,r){let i=Math.cos(this.pitch),a=[Math.sin(this.yaw)*i,Math.sin(this.pitch),Math.cos(this.yaw)*i],o=this.t,s=this.init?1-Math.exp(-16*t):1;if(this.init=!0,this.first){this.bob+=n*t*4.4;let r=Math.sin(this.bob)*.018*Math.min(1,n/2);o.set(e.x+Math.sin(this.yaw)*.1,o.y+(e.y+1.62-o.y)*Math.min(1,s*1.6),e.z+Math.cos(this.yaw)*.1),this.cam.position.set(o.x,o.y+r,o.z),this.cam.lookAt(o.x+a[0],o.y+r+a[1],o.z+a[2])}else{let n=-Math.cos(this.yaw)*.32,r=Math.sin(this.yaw)*.32;o.x+=(e.x+n-o.x)*s,o.z+=(e.z+r-o.z)*s,o.y+=(e.y+1.5-o.y)*(1-Math.exp(-(s===1?1e3:9)*t));let i=this.dist,c=this.w.cast(o.x,o.y,o.z,o.x-a[0]*i,o.y-a[1]*i,o.z-a[2]*i),l=Math.max(.6,c<1?c*i-.3:i);this.cur=l<this.cur?l:this.cur+(l-this.cur)*(1-Math.exp(-5*t));let u=this.cam.position.set(o.x-a[0]*this.cur,o.y-a[1]*this.cur,o.z-a[2]*this.cur),d=this.w.groundAt(u.x,u.z),f=(d?d.y:.2)+.28;u.y<f&&(u.y=f),this.cam.lookAt(o.x+a[0]*3,o.y+a[1]*3+.1,o.z+a[2]*3)}let c=r+(this.first?8:0)+Math.min(6,Math.max(0,n-2)*1.4);Math.abs(this.cam.fov-c)>.05&&(this.cam.fov+=(c-this.cam.fov)*Math.min(1,t*6),this.cam.updateProjectionMatrix())}},hb=class{el;move={x:0,y:0};stick={x:0,y:0};lookX=0;lookY=0;zoom=0;run=!1;touchRun=!1;held=!1;enabled=!1;locked=!1;keys=new Set;jumpQ=!1;drag=null;off=[];onAction=()=>{};constructor(e){this.el=e;let t=(e,t,n,r)=>{e.addEventListener(t,n,r),this.off.push(()=>e.removeEventListener(t,n,r))};t(window,`keydown`,e=>{if(e.target?.closest?.(`input,select,textarea`))return;if(e.code===`Escape`){this.locked||this.onAction(`menu`);return}if(!this.enabled||([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault(),e.repeat))return;this.keys.add(e.code),e.code===`Space`&&(this.jumpQ=!0),e.code===`KeyE`&&this.onAction(`interact`),e.code===`KeyF`&&this.onAction(`camera`),e.code===`KeyQ`&&this.onAction(`call`),e.code===`KeyM`&&this.onAction(`map`);let t={Digit1:`wave`,Digit2:`photo`,Digit3:`phone`,Digit4:`dance`}[e.code];t&&this.onAction(t)}),t(window,`keyup`,e=>{this.keys.delete(e.code)}),t(window,`blur`,()=>this.clear()),t(e,`pointerdown`,t=>{if(this.enabled){if(t.pointerType===`mouse`&&!this.locked)try{(e.requestPointerLock?.())?.catch?.(()=>{})}catch{}if(this.drag===null){this.drag=t.pointerId;try{e.setPointerCapture(t.pointerId)}catch{}}}}),t(e,`pointermove`,e=>{if(this.enabled&&(this.locked||this.drag===e.pointerId)){let t=e.pointerType===`touch`?2.1:1;this.lookX+=Math.max(-200,Math.min(200,e.movementX||0))*t,this.lookY+=Math.max(-200,Math.min(200,e.movementY||0))*t}});let n=e=>{this.drag===e.pointerId&&(this.drag=null)};t(e,`pointerup`,n),t(e,`pointercancel`,n),t(e,`wheel`,e=>{this.enabled&&(this.zoom+=Math.sign(e.deltaY),e.preventDefault())},{passive:!1}),t(e,`contextmenu`,e=>e.preventDefault());let r=()=>{let t=this.locked;this.locked=document.pointerLockElement===e,t&&!this.locked&&this.enabled&&this.onAction(`menu`)};document.addEventListener(`pointerlockchange`,r),this.off.push(()=>document.removeEventListener(`pointerlockchange`,r))}setEnabled(e){this.enabled=e,e||(this.clear(),document.pointerLockElement===this.el&&document.exitPointerLock())}jump(){this.jumpQ=!0}takeJump(){let e=this.jumpQ;return this.jumpQ=!1,e}clear(){this.keys.clear(),this.stick.x=this.stick.y=0,this.drag=null,this.jumpQ=!1,this.touchRun=this.touchHold=this.held=!1}poll(){let e=(...e)=>+!!e.some(e=>this.keys.has(e)),t=e(`KeyD`,`ArrowRight`)-e(`KeyA`,`ArrowLeft`)+this.stick.x,n=e(`KeyW`,`ArrowUp`)-e(`KeyS`,`ArrowDown`)+this.stick.y,r=Math.hypot(t,n);r>1&&(t/=r,n/=r),this.move.x=t,this.move.y=n,this.run=!!e(`ShiftLeft`,`ShiftRight`)||this.touchRun,this.keys.has(`KeyE`)?this.held=!0:this.touchHold||(this.held=!1)}touchHold=!1;press(e){this.touchHold=e,this.held=e}dispose(){this.off.forEach(e=>e())}},gb=e=>e.trim().split(/\s+/).map(e=>{let[t,n]=e.split(`:`),r=/^([A-G])(#|b)?(\d)$/.exec(t);return[r?12*(+r[3]+1)+{C:0,D:2,E:4,F:5,G:7,A:9,B:11}[r[1]]+(r[2]===`#`?1:r[2]===`b`?-1:0):0,+n]}),_b=gb(`E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 G4:1 G4:1 F4:1 D4:1 C4:4`),e8=[{beat:.36,notes:_b},{beat:.62,notes:gb(`G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:5`)},{beat:.34,notes:gb(`C5:1.5 Bb4:.5 A4:1 G4:1 F4:1 G4:1 A4:1 F4:1 G4:.5 A4:.5 Bb4:.5 G4:.5 A4:1.5 G4:.5 F4:1 E4:1 F4:2 C5:1.5 Bb4:.5 A4:1 G4:1 F4:1 G4:1 A4:1 F4:1 G4:.5 A4:.5 Bb4:.5 G4:.5 A4:1.5 G4:.5 F4:1 E4:1 F4:2`)},{beat:.36,notes:gb(`D4:1 G4:1 G4:.5 A4:.5 G4:.5 F#4:.5 E4:1 E4:1 E4:1 A4:1 A4:.5 B4:.5 A4:.5 G4:.5 F#4:1 D4:1 D4:1 B4:1 B4:.5 C5:.5 B4:.5 A4:.5 G4:1 E4:1 D4:.5 D4:.5 E4:1 A4:1 F#4:1 G4:3`)}],t8=(()=>{let e=new Map,t=0;for(let[n,r]of _b)e.set(Math.round(Math.floor(t)*3+(t%1?2:0)),440*2**((n-57)/12)),t+=r;return{m:e,len:t*3}})(),n8=e=>{let t=t8.m.get(e%t8.len);return t?{[e%24]:t}:{}},r8=class{c=null;m;g={};bird=0;noise;start(){if(this.c){this.c.resume();return}try{this.c=new AudioContext}catch{return}let e=this.c;this.m=e.createGain(),this.m.gain.value=0,this.m.connect(e.destination);let t=this.noise=e.createBuffer(1,e.sampleRate*4,e.sampleRate),n=t.getChannelData(0),r=0;for(let e=0;e<n.length;e++)r=r*.97+(Math.random()*2-1)*.03,n[e]=r*6+(Math.random()*2-1)*.12;let i=(n,r,i,a,o=0)=>{let s=e.createBufferSource();s.buffer=t,s.loop=!0;let c=e.createBiquadFilter();c.type=r,c.frequency.value=i,c.Q.value=a;let l=this.g[n]=e.createGain();l.gain.value=0;let u=c;if(o){let t=e.createGain();t.gain.value=.6;let n=e.createOscillator();n.frequency.value=o;let r=e.createGain();r.gain.value=.4,n.connect(r).connect(t.gain),n.start(),c.connect(t),u=t}s.connect(c),u.connect(l).connect(this.m),s.start(0,Math.random()*3)};i(`sea`,`lowpass`,620,.3,.11),i(`city`,`lowpass`,190,.6),i(`wind`,`bandpass`,420,.5,.07),i(`rain`,`highpass`,1500,.2)}set(e,t){this.c&&this.g[e]&&this.g[e].gain.setTargetAtTime(t,this.c.currentTime,.6)}volume(e){this.c&&this.m.gain.setTargetAtTime(e,this.c.currentTime,.15)}step(e,t){let n=this.c;if(!n)return;let r=n.createBufferSource();r.buffer=this.noise;let i=n.createBiquadFilter();i.type=`bandpass`,i.frequency.value=e===`grass`||e===`pitch`?700:e===`sand`?420:1300+Math.random()*500,i.Q.value=.8;let a=n.createGain(),o=n.currentTime,s=(t?.3:.16)*(e===`sand`?.7:1);a.gain.setValueAtTime(s,o),a.gain.exponentialRampToValueAtTime(.001,o+.11),r.connect(i).connect(a).connect(this.m),r.start(o,Math.random()*3,.13)}birds(e,t){let n=this.c;if(!n||t<=0||(this.bird-=e,this.bird>0))return;this.bird=1.5+Math.random()*6/t;let r=2+Math.floor(Math.random()*4),i=1900+Math.random()*1900,a=n.createStereoPanner();a.pan.value=Math.random()*1.6-.8,a.connect(this.m);for(let e=0;e<r;e++){let r=n.createOscillator(),o=n.createGain(),s=n.currentTime+e*.15;r.frequency.setValueAtTime(i,s),r.frequency.exponentialRampToValueAtTime(i*(1.15+Math.random()*.35),s+.07),o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(.022*t,s+.02),o.gain.linearRampToValueAtTime(0,s+.11),r.connect(o).connect(a),r.start(s),r.stop(s+.13)}}tone(e,t,n,r,i=`sine`,a=0){let o=this.c;if(!o)return;let s=o.createOscillator(),c=o.createGain(),l=o.currentTime+a;s.type=i,s.frequency.setValueAtTime(e,l),s.frequency.exponentialRampToValueAtTime(Math.max(20,t),l+n),c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(r,l+Math.min(.012,n/4)),c.gain.exponentialRampToValueAtTime(1e-4,l+n),s.connect(c).connect(this.m),s.start(l),s.stop(l+n+.02)}hiss(e,t,n,r,i=0,a=e){let o=this.c;if(!o)return;let s=o.createBufferSource(),c=o.createBiquadFilter(),l=o.createGain(),u=o.currentTime+i;s.buffer=this.noise,c.type=`bandpass`,c.Q.value=t,c.frequency.setValueAtTime(e,u),c.frequency.exponentialRampToValueAtTime(a,u+n),l.gain.setValueAtTime(r,u),l.gain.exponentialRampToValueAtTime(1e-4,u+n),s.connect(c).connect(l).connect(this.m),s.start(u,Math.random()*3,n+.05)}chime(e){let t=[523,587,659,784,880],n=Math.max(0,e-1),r=t[n%5]*2**Math.min(2,Math.floor(n/5));this.tone(r,r,.7,.16),this.tone(r*2.01,r*2.01,.4,.06,`sine`,.02),this.tone(r*1.5,r*1.5,.6,.08,`sine`,.09)}call(){this.tone(620,990,.16,.14,`triangle`),this.tone(990,780,.28,.14,`triangle`,.17)}whoosh(){this.hiss(500,.8,.5,.9,0,4200),this.tone(180,60,.4,.3)}puff(){this.hiss(2400,1.2,.3,.5,0,500),this.tone(900,1700,.2,.06,`triangle`)}dread(){this.tone(92,58,1.1,.2,`sawtooth`),this.tone(98,61,1.1,.14,`sawtooth`)}fail(){for(let e=0;e<4;e++)this.tone([440,392,330,262][e],[430,380,320,250][e],.5,.14,`triangle`,e*.22)}boom(){this.tone(120,32,1.4,.7),this.hiss(300,.5,1.3,.8,0,90),[523,659,784,1047,1319].forEach((e,t)=>this.tone(e,e,1.6,.12,`triangle`,.1+t*.11))}pop(e=1){this.tone(150,50,.5,.22*e),this.hiss(1600,.6,.7,.3*e,.03,400)}templeBell(e){[220,440.5,607,880,1190].forEach((t,n)=>this.tone(t,t*.998,5-n*.7,.09*e/(1+n*.7)))}gust(){this.hiss(260,.5,3.4,1.1,0,760)}pour(){this.hiss(1400,1.6,.8,.35,0,2600)}horn(){this.tone(392,392,.22,.16,`square`),this.tone(494,494,.22,.1,`square`)}motor=null;engine(e){let t=this.c;if(!t)return;if(e===null){if(this.motor){let e=this.motor;this.motor=null,e.g.gain.setTargetAtTime(0,t.currentTime,.1),e.o.stop(t.currentTime+.6),e.p.stop(t.currentTime+.6)}return}if(!this.motor){let e=t.createOscillator(),n=t.createOscillator(),r=t.createBiquadFilter(),i=t.createGain();e.type=`sawtooth`,n.type=`square`,r.type=`lowpass`,r.frequency.value=420,i.gain.value=0,e.connect(r),n.connect(r),r.connect(i).connect(this.m),e.start(),n.start(),this.motor={o:e,p:n,g:i}}let n=t.currentTime,r=this.motor;r.o.frequency.setTargetAtTime(38+e*5.4,n,.12),r.p.frequency.setTargetAtTime(19+e*2.7,n,.12),r.g.gain.setTargetAtTime(.045+Math.min(.05,e*.004),n,.15)}carols=!1;song=0;noteI=0;noteT=2;carol(e,t=1){if(this.c&&this.carols)for(this.noteT-=e;this.noteT<=0;){let e=e8[this.song],n=e.notes[this.noteI];if(!n){this.song=(this.song+1)%e8.length,this.noteI=0,this.noteT=3.5;return}let[r,i]=n,a=440*2**((r-69)/12),o=Math.max(0,this.noteT);r&&(this.tone(a*2,a*2,1.5,.05*t,`sine`,o),this.tone(a*4,a*4,.5,.016*t,`sine`,o),this.noteI%2==0&&this.tone(a/2,a/2,1.1,.022*t,`triangle`,o)),this.noteT+=i*e.beat,this.noteI++}}beatT=0;beatN=0;rhythm(e,t){if(!this.c||e<=0){this.beatT=0;return}if(this.beatT-=t,this.beatT>0)return;this.beatT=Math.max(-.159375,this.beatT)+.159375;let n=this.beatN++%24,r=Math.min(1,e),i=(e,t)=>this.tone(e,e*.5,.2,t*r);if(n%12==0&&i(105,.42),n%12==7&&i(88,.3),n===21&&i(120,.28),e>.5&&[3,5,9,11,15,17,20,22,23].includes(n)&&(e=>{this.hiss(1900,2.5,.06,e*r),this.tone(420,260,.06,e*.3*r,`triangle`)})(.32),e>.8&&n%6==3&&this.hiss(6800,1.4,.13,.2),e>(this.carols?.3:1)){let e=(this.carols?n8(this.beatN-1):{0:659,3:784,5:880,6:784,9:659,12:587,15:659,17:784,18:659,21:523})[n];e&&(this.tone(e/2,e/2,.24,.05,`sawtooth`),this.tone(e,e,.2,.025,`square`))}}pause(){this.c?.suspend()}dispose(){this.c?.close(),this.c=null}},i8=(e,t,n)=>({lon:e.lon+t/e.mPerLon,lat:e.lat-n/e.mPerLat}),a8=(e,t)=>`${Math.abs(e).toFixed(5)}° ${e>=0?`N`:`S`}, ${Math.abs(t).toFixed(5)}° ${t>=0?`E`:`W`}`,o8=[`#ffb347`,`#ff6f5e`,`#ffe08a`,`#6fd9bd`,`#ff8fc0`,`#8fb8ff`].map(e=>new z(e)),s8=220,c8=900,l8=class{g;root=new io;season=`everyday`;big=[];bulbs;poles;stars;lanterns;flags;lamps;floats;pools;wire;tree=new io;treeLights=[];starMat=new H({color:`#ffd76b`,vertexColors:!0,toneMapped:!1,fog:!1});pan=null;models=new io;sites=new Map;seen={x:1e9,z:1e9,t:0};ends=[];tried=new Set;motif=[];onT=0;lit=1;M=new D;Q=new _a;E=new mt;P=new q;S=new q;C=new z;lamp=new n(`#ffb566`,0,34,1.4);fill=new n(`#ffd9ae`,0,6,1.2);sparks=new pr(300);sp=[];boom=5;bell=6;R;constructor(e,t,n){this.g=e,this.R={low:80,medium:125,high:170}[n],this.bulbs=new h4({low:3200,medium:9e3,high:15e3}[n]);let r=(e,t,n)=>{let r=new ua(e,t,n);return r.count=0,r.frustumCulled=!1,r},i=()=>new T({vertexColors:!0,roughness:.8}),o=()=>new H({vertexColors:!0,toneMapped:!1,fog:!1,side:2});this.poles=r(new a(.045,.07,6.3,8).translate(0,3.15,0),new T({color:`#4b5250`,roughness:.6,metalness:.4}),880),this.poles.castShadow=!0,this.stars=r(t3(.5,.21,.13),o(),880),this.lanterns=r(go(),o(),1320),this.flags=r(i3(),new T({vertexColors:!0,side:2,roughness:.85}),c8),this.lamps=r(a3(),i(),1400),this.floats=r(o3(),new T({vertexColors:!0,emissive:`#ff9a6a`,emissiveIntensity:0,roughness:.7}),260),this.pools=r(new pe(2,2).rotateX(-Math.PI/2),as(),s8);for(let e of[this.stars,this.lanterns,this.pools])e.setColorAt(0,this.C.set(`#fff`));this.wire=new nt(new li,new l({color:`#1b1f1e`})),this.wire.frustumCulled=!1,this.root.add(this.bulbs.mesh,this.poles,this.stars,this.lanterns,this.flags,this.lamps,this.floats,this.pools,this.wire,this.models,this.lamp,this.fill,this.sparks.mesh),this.root.visible=!1,fetch(`${t}world/colombo/lantern.json`).then(e=>e.json()).then(e=>{this.ends=[...this.ends,{id:`spawn`,x:922,z:-612},...e.map(e=>({id:e.id,x:e.route.at(-1)[0],z:e.route.at(-1)[1]}))],this.seen.x=1e9}).catch(()=>{})}set(e){if(e!==this.season){this.season=e,this.big.length=0,this.tried.clear(),this.seen.x=1e9,this.root.visible=e!==`everyday`;for(let e of[...this.models.children])this.models.remove(e);e===`christmas`&&this.makeTree(),e===`vesak`&&(this.pan??=r3()),this.g.lib.hats(e===`christmas`)}}free=null;host(e,t=null){this.ends=this.ends.filter(e=>e.id!==`host`),e&&this.ends.unshift({id:`host`,...e}),this.free=t,this.big.length=0,this.tried.clear(),this.seen.x=1e9,this.seen.t=9;for(let e of[...this.models.children])this.models.remove(e)}open(e,t){return!!this.free&&Math.hypot(e-this.free.x,t-this.free.z)<this.free.r}makeTree(){if(this.treeLights.length)return;let e=n3(),t=new P(e.fir,new T({vertexColors:!0,roughness:.95,side:2})),n=new P(e.core,new T({vertexColors:!0,roughness:.55})),r=new P(e.balls,new T({vertexColors:!0,roughness:.16,metalness:.55})),i=new P(e.star,this.starMat);t.castShadow=n.castShadow=!0,n.receiveShadow=!0,this.tree.add(t,n,r,i),this.treeLights=e.lights}clear(e,t){let n=this.g.world,r=(e,t,r)=>{let i=n.groundAt(e,t);return!i||i.cls===`road`||i.cls===`rail`||i.cls===`pool`||Math.abs(i.y-r)>.55||n.indoors(e,t)||n.resolve({x:e,z:t},.3,r,r+5)};for(let i=t+(e.id===`host`?5:2);i<46;i+=2)for(let a=0;a<20;a++){let o=a*.314+1.2,s=e.x+Math.cos(o)*i,c=e.z+Math.sin(o)*i,l=n.groundAt(s,c);if(!l||r(s,c,l.y))continue;let u=!0;for(let e=0;e<12&&u;e++)for(let n of[1,.55])if(r(s+Math.cos(e*.524)*t*n,c+Math.sin(e*.524)*t*n,l.y)){u=!1;break}if(u)return{id:e.id,x:s,z:c,y:l.y,r:t,turn:Math.atan2(e.x-s,e.z-c)}}return null}site(e,t,n,r,i){let a=this.g.world,o=a.groundAt(e,t);if(!o||o.cls!==`road`)return null;let s=[];for(let i of[-1,1]){let o=null;for(let s=1.5;s<10;s+=.5){let c=e-r*i*s,l=t+n*i*s,u=a.groundAt(c,l);if(!u)return null;if(u.cls!==`road`){let e=c-r*i*.35,t=l+n*i*.35,s=a.groundAt(e,t);if(!s||s.cls===`road`||a.indoors(e,t)||a.resolve({x:e,z:t},.2,s.y,s.y+5.5))return null;o=[e,s.y,t];break}}if(!o)return null;s.push(o)}return a.castFrom(s[0][0],s[0][1]+5.6,s[0][2],s[1][0],s[1][1]+5.6,s[1][2])<.99?null:{x:e,z:t,ax:s[0][0],ay:s[0][1],az:s[0][2],bx:s[1][0],by:s[1][1],bz:s[1][2],n:i}}near(e,t){let n=[],r={x:0,z:0,dx:0,dz:1},i=60;for(let a of this.g.world.streetsNear(e,t,this.R))for(let o=11;o<a.total-6;o+=17){if(m6(a,o,r),Math.hypot(r.x-e,r.z-t)>this.R)continue;let s=`${Math.round(r.x)}_${Math.round(r.z)}`,c=this.sites.get(s);if(c===void 0){if(!i||!this.g.world.loadedAt(r.x,r.z)){this.seen.t=-.25;continue}i--,this.sites.set(s,c=this.site(r.x,r.z,r.dx,r.dz,this.sites.size))}c&&!n.some(e=>Math.hypot(e.x-c.x,e.z-c.z)<11)&&n.push(c)}return n.sort((n,r)=>Math.hypot(n.x-e,n.z-t)-Math.hypot(r.x-e,r.z-t)).slice(0,s8)}put(e,t,n,r,i=0,a=1,o){if(e.count>=e.instanceMatrix.count)return;let s=e.count++;e.setMatrixAt(s,this.M.compose(this.P.set(t,n,r),this.Q.setFromEuler(this.E.set(0,i,0)),this.S.setScalar(a))),o&&e.setColorAt(s,o)}rebuild(e,t){let n=this.season,r=this.g.world,i=[],a=this.bulbs;a.clear(),this.motif=[];for(let e of[this.poles,this.stars,this.lanterns,this.flags,this.lamps,this.floats,this.pools])e.count=0;let o=n===`christmas`?3.9:4.4;for(let i of this.ends)if(n===`christmas`&&i.id!==`gangaramaya`||n===`vesak`&&[`spawn`,`gangaramaya`,`beira-lake`,`independence-square`,`galle-face-green`,`lotus-tower`].includes(i.id)){if(this.tried.has(i.id)||Math.hypot(i.x-e,i.z-t)>this.R+60||!r.loadedAt(i.x,i.z)||!r.loadedAt(e,t))continue;this.tried.add(i.id);let a=this.clear(i,o)??this.clear(i,3)??this.clear(i,2.2);if(!a||this.open(a.x,a.z))continue;if(this.big.push(a),n===`christmas`){let e=this.tree.clone();e.position.set(a.x,a.y,a.z),e.scale.setScalar(a.r/3.9),this.models.add(e)}else{let e=new io,t=new P(this.pan.frame,this.lamps.material);t.castShadow=!0,e.add(new P(this.pan.face,this.pan.mat),t),e.position.set(a.x,a.y,a.z),e.rotation.y=a.turn,e.scale.setScalar(a.r/4.6),this.models.add(e)}}if(n===`christmas`){for(let n of this.big)if(Math.hypot(n.x-e,n.z-t)<260)for(let e of this.treeLights){let t=n.r/3.9;a.add(n.x+e.x*t,n.y+e.y*t,n.z+e.z*t,e.k%3?_4[e.k%5]:e3,.085)}}let s=n===`poya`?[]:this.near(e,t).filter(e=>!this.open(e.x,e.z)&&!this.open(e.ax,e.az)&&!this.open(e.bx,e.bz));if(s.forEach(e=>{let t=Math.hypot(e.bx-e.ax,e.bz-e.az),r=Math.max(8,Math.round(t/.62)),o=.45+t*.035,s=t=>[e.ax+(e.bx-e.ax)*t,e.ay+(e.by-e.ay)*t+6.05-o*4*t*(1-t),e.az+(e.bz-e.az)*t],c=Math.atan2(e.bx-e.ax,e.bz-e.az)+Math.PI/2,l=s(0);this.put(this.poles,e.ax,e.ay,e.az),this.put(this.poles,e.bx,e.by,e.bz);for(let e=1;e<=r;e++){let t=s(e/r);i.push(...l,...t),l=t}let u=s(.5),d=(e,t,n,r,a)=>{let o=s(e);i.push(...o,o[0],o[1]-t+n*.3,o[2]),this.motif.push({x:o[0],y:o[1]-t,z:o[2],c:r,s:n,kind:a,ry:c})};if(n===`christmas`){let n=e.n%3;for(let e=1;e<r;e++){let t=s(e/r),i=n===0?_4[e%5]:n===1?e3:e%2?_4[0]:_4[2];if(a.add(t[0],t[1]-.08,t[2],i,.1),n===1){let n=2+e*7%4;for(let e=1;e<=n;e++)a.add(t[0],t[1]-.08-e*.27,t[2],e3,.055)}}n!==1&&(d(.5,.75,1.7,o8[2],1),t>8&&(d(.25,.5,.95,_4[0],1),d(.75,.5,.95,_4[0],1))),this.motif.push({x:e.ax,y:e.ay+6.6,z:e.az,c:o8[2],s:.8,kind:1,ry:c},{x:e.bx,y:e.by+6.6,z:e.bz,c:o8[2],s:.8,kind:1,ry:c})}else if(e.n%3==0)for(let e=1;e<r;e+=2){let t=s(e/r);this.put(this.flags,t[0],t[1],t[2],c)}else{let n=Math.max(3,Math.round(t/1.9));for(let t=1;t<n;t++)d(t/n,.75+t%2*.3,t*2===n||n%2&&t===(n+1)/2?2.3:1.35,o8[(t+e.n)%6],0);for(let e=1;e<r;e++){let t=s(e/r);a.add(t[0],t[1]-.05,t[2],o8[(e>>2)%6],.05)}}this.pools.count<s8&&this.put(this.pools,u[0],(e.ay+e.by)/2+.02,u[2],0,Math.min(6.5,t*.62),this.C.set(`#fff`))}),n!==`poya`){let o={x:0,z:0,dx:0,dz:1},c=s.flatMap(e=>[[e.ax,e.az],[e.bx,e.bz]]),l=Math.min(this.R,95);for(let s of r.streetsNear(e,t,l))for(let u of[-1,1]){let d=null;for(let f=4;f<s.total-2;f+=9){if(m6(s,f,o),Math.hypot(o.x-e,o.z-t)>l){d=null;continue}let p=this.kerb(o.x,o.z,o.dx,o.dz,u);if(!p||this.open(p[0],p[2])||Math.hypot(p[0]-922,p[2]+643)<9)d=null;else{if(d&&Math.hypot(p[0]-d[0],p[2]-d[2])<13&&r.castFrom(d[0],d[1]+3.2,d[2],p[0],p[1]+3.2,p[2])>.99&&!c.some(e=>e.length===3&&Math.hypot(e[0]-(p[0]+d[0])/2,e[1]-(p[2]+d[2])/2)<5)){for(let e of[d,p])c.some(t=>t.length===2&&Math.hypot(t[0]-e[0],t[1]-e[2])<1)||(c.push([e[0],e[2]]),this.put(this.poles,e[0],e[1]-2.75,e[2]),this.motif.push({x:e[0],y:e[1]+3.7,z:e[2],c:n===`christmas`?o8[2]:o8[Math.abs(Math.round(e[0]))%6],s:n===`christmas`?.42:.95,kind:+(n===`christmas`),ry:Math.atan2(p[0]-d[0],p[2]-d[2])+Math.PI/2}));c.push([(p[0]+d[0])/2,(p[2]+d[2])/2,0]);let e=[d[0],d[1]+3.5,d[2]];for(let t=1;t<=15;t++){let r=t/15,o=[d[0]+(p[0]-d[0])*r,d[1]+(p[1]-d[1])*r+3.5-3.4*r*(1-r),d[2]+(p[2]-d[2])*r];i.push(...e,...o),e=o,t<15&&a.add(o[0],o[1]-.06,o[2],n===`christmas`?_4[t%5]:o8[(t>>1)%6],.08)}}d=p}}}}if(n!==`poya`)for(let i of r.eavesNear(e,t,this.R*.7)){if(a.n>a.max*.82)break;let e=i.seed*7919%100;if(e>55)continue;let t=n===`christmas`?.85:2.6,r=0,o=0;for(let s=0;s<i.p.length;s+=2){let c=i.p[s],l=i.p[s+1],u=i.p[(s+2)%i.p.length],d=i.p[(s+3)%i.p.length],f=Math.hypot(u-c,d-l);if(f<.3)continue;let p=(d-l)/f*.32,m=-(u-c)/f*.32;for(let s=r;s<f;s+=t,o++){let t=c+(u-c)*s/f,r=l+(d-l)*s/f;{let s=n===`vesak`?o8[o%6]:e<26?e3:e<42?_4[o%5]:[_4[0],_4[2],e3][o%3];a.add(t+p,i.y-.22,r+m,s,n===`vesak`?.2:.085),a.add(t-p,i.y-.22,r-m,s,n===`vesak`?.2:.085)}}r=(t-(f-r)%t)%t}}if(n===`christmas`)for(let n of r.treesNear(e,t,this.R*.62)){let[e,t,r,i,o]=n;if(i===0)for(let i=0;i<46;i++){let s=i/46,c=.5+s*8.6,l=s*6.283*11,u=.95*(c/9.6)**1.7+Math.cos(l)*.23,d=.1*s+Math.sin(l)*.23,f=n[5];a.add(e+(u*Math.cos(f)-d*Math.sin(f))*o,t+c*o,r+(u*Math.sin(f)+d*Math.cos(f))*o,e3,.06)}else if(i!==4){let n=[0,6.8,3,1.9,0,1][i],s=[0,8.2,5.3,3,0,5][i],c=[0,1.9,2.7,1.1,0,3.9][i],l=i===1?90:46,u=_4[Math.abs(Math.round(e+r))%5];for(let i=0;i<l;i++){let d=1-2*(i+.5)/l,f=i*2.39996,p=Math.sqrt(1-d*d);a.add(e+Math.cos(f)*p*n*1.06*o,t+(s+d*c*1.08)*o,r+Math.sin(f)*p*n*1.06*o,i%4?e3:u,.07)}}}if(n===`vesak`||n===`poya`){let i=r.manifest.landmarks.find(e=>e.id===`gangaramaya`),o={x:0,z:0,dx:0,dz:1};for(let s of r.streetsNear(e,t,48))for(let r=1;r<s.total;r+=1.5)if(m6(s,r,o),!(Math.hypot(o.x-e,o.z-t)>48||n===`poya`&&Math.hypot(o.x-i.x,o.z-i.z)>170&&Math.floor(r/12)%3))for(let e of[-1,1]){let t=this.kerb(o.x,o.z,o.dx,o.dz,e);t&&!this.open(t[0],t[2])&&(this.put(this.lamps,t[0],t[1],t[2],r),a.add(t[0],t[1]+.13,t[2],o8[0],.055))}}if(n===`vesak`)for(let n=Math.floor((e-110)/8);n<(e+110)/8;n++)for(let e=Math.floor((t-110)/8);e<(t+110)/8;e++){let t=Math.abs(Math.sin(n*12.9+e*78.2)*43758.5)%1;if(t>.5)continue;let i=(n+t)*8,o=(e+t*7%1)*8;i<-700||!r.loadedAt(i,o)||r.groundAt(i,o)||r.indoors(i,o)||(this.put(this.floats,i,.42,o,t*6,1.5),a.add(i,1.1,o,o8[0],.3))}this.motif.forEach(e=>this.put(e.kind?this.stars:this.lanterns,e.x,e.y,e.z,e.ry,e.s,e.c)),this.wire.geometry.dispose(),this.wire.geometry=new li,this.wire.geometry.setAttribute(`position`,new lo(i.length?i:[0,0,0,0,0,0],3));for(let e of[this.poles,this.stars,this.lanterns,this.flags,this.lamps,this.floats,this.pools])e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0);a.flush(),this.lit=-1}kerbs=new Map;kerb(e,t,n,r,i){let a=`${e.toFixed(1)}_${t.toFixed(1)}_${i}`,o=this.kerbs.get(a);if(o!==void 0)return o;o=null;let s=this.g.world;if(s.groundAt(e,t)?.cls===`road`)for(let a=1.5;a<10;a+=.5){let c=e-r*i*a,l=t+n*i*a,u=s.groundAt(c,l);if(!u)break;if(u.cls!==`road`){let e=c-r*i*.3,t=l+n*i*.3,a=s.groundAt(e,t);a&&a.cls!==`road`&&!s.indoors(e,t)&&(o=[e,a.y,t]);break}}return this.kerbs.size>12e3&&this.kerbs.clear(),this.kerbs.set(a,o),o}power=(e,t)=>{if(J.uBlack.value<.5)return 1;let n=0;for(let r of J.uZones.value)r.z>.5&&(n=Math.max(n,1-B.smoothstep(Math.hypot(e-r.x,t-r.y),r.z*.82,r.z)));return n};update(e){if(this.season===`everyday`)return;let t=this.g.player,n=J.uNight.value,r=J.uBlack.value>.5;if(this.seen.t+=e,this.onT+=e,(this.seen.t>.5&&Math.hypot(t.x-this.seen.x,t.z-this.seen.z)>24||this.seen.t>4||this.seen.t<0&&(this.seen.t=0)==0)&&(this.seen={x:t.x,z:t.z,t:0},this.rebuild(t.x,t.z)),this.onT>.12){this.onT=0;let e=r?-2:n;if(r||this.lit!==e){this.lit=e,this.bulbs.power(this.power);let t=0,r=0;for(let e of this.motif){let i=this.power(e.x,e.z)*n,a=this.C.copy(e.c).multiplyScalar(.16+.84*Math.max(i,(1-n)*.8)+1.3*i);e.kind?t<this.stars.count&&this.stars.setColorAt(t++,a):r<this.lanterns.count&&this.lanterns.setColorAt(r++,a)}let i=this.season===`christmas`?`#ffb765`:`#ff9a4a`;for(let e=0;e<this.pools.count;e++)this.pools.getMatrixAt(e,this.M),this.pools.setColorAt(e,this.C.set(i).multiplyScalar(.24*n*this.power(this.M.elements[12],this.M.elements[14])));for(let e of[this.stars,this.lanterns,this.pools])e.instanceColor&&(e.instanceColor.needsUpdate=!0);let a=this.floats.material;a.emissiveIntensity=n*.55}let i=this.big.map(e=>({q:e,d:Math.hypot(e.x-t.x,e.z-t.z)})).sort((e,t)=>e.d-t.d)[0];if(this.lamp.intensity=i?60*n*this.power(i.q.x,i.q.z):0,i){let e=i.q.r+2.2;this.lamp.position.set(i.q.x+Math.sin(i.q.turn)*e,i.q.y+3.4,i.q.z+Math.cos(i.q.turn)*e),this.starMat.color.set(`#ffd76b`).multiplyScalar(.35+.65*Math.max(1-n,this.power(i.q.x,i.q.z))+1.6*n*this.power(i.q.x,i.q.z)),this.pan&&(this.pan.mat.uniforms.uOn.value=this.power(i.q.x,i.q.z))}}let i=this.g.rig.yaw;this.fill.intensity=r?0:n*2.6,this.fill.position.set(t.x-Math.sin(i)*1.5+Math.cos(i)*.8,t.y+2.6,t.z-Math.cos(i)*1.5-Math.sin(i)*.8);for(let e of this.big){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r)||1,a=this.season===`christmas`?e.r*.92:0;i<a&&(t.x=e.x+n/i*a,t.z=e.z+r/i*a)}if(this.season===`christmas`&&n>.8&&!r&&(this.boom-=e)<0){this.boom=4+Math.random()*9;let e=this.g.rig.yaw+(Math.random()-.5)*1.5,n=170+Math.random()*130,r=t.x+Math.sin(e)*n,i=t.z+Math.cos(e)*n,a=85+Math.random()*45,o=_4[Math.floor(Math.random()*5)];for(let e=0;e<80&&this.sp.length<300;e++){let t=1-2*(e+.5)/80,n=e*2.39996,s=Math.sqrt(1-t*t),c=19+Math.random()*3;this.sp.push({p:new q(r,a,i),v:new q(Math.cos(n)*s*c,t*c,Math.sin(n)*s*c),t:1,c:e%5?o:e3})}this.g.audio.pop(.25)}for(let t=this.sp.length-1;t>=0;t--){let n=this.sp[t];n.t-=e*.45,n.t<=0?this.sp.splice(t,1):(n.v.multiplyScalar(Math.exp(-1.2*e)),n.v.y-=3*e,n.p.addScaledVector(n.v,e))}for(let e=0;e<300;e++){let t=this.sp[e];t?this.sparks.set(e,t.p.x,t.p.y,t.p.z,3.4,t.c.r*t.t*1.5,t.c.g*t.t*1.5,t.c.b*t.t*1.5):this.sparks.set(e,0,-90,0,0,0,0,0)}let a=this.g.renderer.domElement.height;if(this.sparks.flush(a),this.bulbs.u.uH.value=a,(!this.g.round||this.g.round.id!==`lantern`)&&(this.season===`vesak`||this.season===`poya`)&&(this.bell-=e)<0){this.bell=9+Math.random()*10;let e=this.g.world.manifest.landmarks.find(e=>e.id===`gangaramaya`);this.g.audio.templeBell(B.clamp(1.1-Math.hypot(e.x-t.x,e.z-t.z)/1400,.25,1))}}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{let t=e;t.geometry?.dispose();let n=t.material;n?.map?.dispose(),n?.dispose?.()}),this.pan?.mat.dispose()}},u8=[`knit`,`kurta`,`track`,`office`,`purple`,`jacket`,`tunic`,`bluejacket`,`tourist`,`suit`,`officer`,`denim`],d8=[`#ffb347`,`#ff7d6b`,`#ffd86b`,`#7fe0c3`,`#ff8fc0`,`#9fc4ff`].map(e=>new z(e)),f8=new z(`#fff`),p8=e=>Math.atan2(Math.sin(e),Math.cos(e)),m8=B.clamp,h8=class{g;level;cap;rich;id=`lantern`;drives=!1;pace=1.15;act1(){this.call()}act2(){this.flash()}get band(){return .35+Math.min(1,this.parade/8)}root=new io;phase=`run`;flame=100;time=0;kills=0;lamps;folk;shades=[];trail=[];line=[];bodies;poles;pools;glow;sparks=new pr(420);sp=[];lights=[];beam;ring;ringT=9;ringR=0;spawnT=0;callCd=0;flashCd=0;flashV=0;hurt=0;toastS=``;toastN=0;told=new Set;endT=0;wave=0;len=[0];rocket=0;dead=!1;camFrom=new q;M=new D;Q=new _a;S=new q;P=new q;C=new z;frame=0;sky=[];nag=0;constructor(e,t,r,i){this.g=e,this.level=t,this.cap=r,this.rich=i;let o=t;this.lamps=o.lanterns.map(([e,t])=>({x:e,z:t,y:0,lit:0,on:!1,placed:!1})),this.folk=o.people.map(([e,t],n)=>({id:u8[(n+o.need)%u8.length],x:e,z:t,y:0,head:Math.random()*6,speed:0,follow:!1,rig:null,busy:!1,acc:0,scared:0,far:1e9,hue:n%d8.length,placed:!1,hx:e,hy:-50,hz:t}));for(let e=1;e<o.route.length;e++)this.len.push(this.len[e-1]+Math.hypot(o.route[e][0]-o.route[e-1][0],o.route[e][1]-o.route[e-1][1]));let s=this.lamps.length+this.folk.length+1,c=go();this.bodies=new ua(c,new H({color:new z(2.2,2,1.8),vertexColors:!0,fog:!1,toneMapped:!1}),s+70);for(let e=0;e<s+70;e++)this.bodies.setColorAt(e,this.C.set(`#000`));this.poles=new ua(new a(.035,.05,2.75,7).translate(0,1.375,0),new T({color:`#8d7448`,roughness:.8}),this.lamps.length),this.pools=new ua(new pe(2,2).rotateX(-Math.PI/2),as(),s);for(let e=0;e<s;e++)this.pools.setColorAt(e,this.C.set(`#000`));this.pools.renderOrder=2,this.glow=new pr(s+70);for(let e of[this.bodies,this.poles,this.pools])e.frustumCulled=!1;let l=o.route.at(-1);this.beam=new P(new a(1.6,2.6,90,20,1,!0).translate(0,45,0),nn(`#ff6f91`)),this.beam.position.set(l[0],0,l[1]),this.ring=new P(new _t(.86,1,48).rotateX(-Math.PI/2),new H({color:`#ffd59a`,transparent:!0,blending:2,depthWrite:!1,side:2,fog:!1})),this.ring.visible=!1;for(let e=0;e<(i?4:2);e++){let e=new n(`#ffb468`,0,30,1.5);this.lights.push(e),this.root.add(e)}this.root.add(this.bodies,this.poles,this.pools,this.glow.mesh,this.sparks.mesh,this.beam,this.ring),J.uBlack.value=1;for(let e of J.uZones.value)e.set(0,0,0,0);this.toast(o.need>3?`Bring ${o.need} people to ${o.name}`:`The power is out. Run to the glowing lanterns and light them.`)}toast(e,t){if(t){if(this.told.has(t))return;this.told.add(t)}this.toastS=e,this.toastN++}get parade(){return this.line.length}call(){if(this.phase!==`run`||this.callCd>0)return;this.callCd=.9;let e=this.g.player;this.ringT=0,this.ringR=18,this.ring.material.color.set(`#8fe3d0`),this.g.audio.call(),this.g.emote(`wave`);let t=0;for(let n of this.folk)!n.follow&&n.placed&&Math.hypot(n.x-e.x,n.z-e.z)<18&&(this.join(n),t++);t||this.toast(`Nobody close enough to hear you`)}join(e){e.follow=!0,e.scared=0,this.line.push(e),this.g.rig.dist=Math.min(11,this.g.rig.dist+.45),e.rig?.play(`wave`),this.g.audio.chime(this.line.length),this.burst(e.x,e.y+1.4,e.z,d8[e.hue],10,2.2);let t=this.level.need-this.line.length;this.toast(t>0?`${t} more to go`:t===0?`That is enough. Lead them to ${this.level.name}!`:`Your parade grows`)}flash(){if(this.phase!==`run`||this.flashCd>0)return;if(this.flame<=12){this.toast(`Your flame is too low to flash`);return}this.flashCd=.7,this.flame-=10,this.flashV=1,this.ringT=0,this.ringR=13,this.ring.material.color.set(`#ffd59a`),this.g.audio.whoosh();let e=this.g.player;for(let t of this.shades)!t.dying&&Math.hypot(t.x-e.x,t.z-e.z)<13&&this.kill(t)}kill(e){e.dying=!0,this.kills++,this.flame=Math.min(100,this.flame+4),this.burst(e.x,e.y+1.2,e.z,this.C.set(`#9b8cff`).clone(),14,3),this.g.audio.puff()}burst(e,t,n,r,i,a,o=.35){for(let s=0;s<i&&this.sp.length<420;s++){let i=Math.random()*6.283,s=Math.random()*2-1,c=Math.sqrt(1-s*s),l=a*(.75+Math.random()*.35);this.sp.push({p:new q(e,t,n),v:new q(Math.cos(i)*c*l,s*l,Math.sin(i)*c*l),t:1,c:r,s:o})}}place(e,t){let n=this.g.world;if(!n.loadedAt(e.x,e.z))return;for(let r=0;r<9;r+=.8)for(let i=0;i<(r?12:1);i++){let a={x:e.x+Math.cos(i*.524)*r,z:e.z+Math.sin(i*.524)*r},o=n.groundAt(a.x,a.z);if(!(!o||o.cls===`rail`||n.indoors(a.x,a.z)||n.resolve({...a},t,o.y,o.y+1.8))){e.x=a.x,e.z=a.z,e.y=o.y,e.placed=!0;return}}let r=n.groundAt(e.x,e.z);r&&(e.y=r.y,e.placed=!0)}guide(e,t){let n=this.level.route,r=1e9,i=0;for(let a=0;a+1<n.length;a++){let o=n[a+1][0]-n[a][0],s=n[a+1][1]-n[a][1],c=this.len[a+1]-this.len[a]||1,l=m8(((e-n[a][0])*o+(t-n[a][1])*s)/(c*c),0,1),u=Math.hypot(e-n[a][0]-o*l,t-n[a][1]-s*l);u<r-.01&&(r=u,i=this.len[a]+l*c)}let a=this.len.at(-1),o=Math.min(a,i+14),s=0;for(;s<n.length-2&&this.len[s+1]<o;)s++;let c=(o-this.len[s])/(this.len[s+1]-this.len[s]||1);return{x:n[s][0]+(n[s+1][0]-n[s][0])*c,z:n[s][1]+(n[s+1][1]-n[s][1])*c,left:a-i+r}}update(e){let t=this.g.player,n=this.g.world,r=this.level;this.frame++,this.callCd-=e,this.flashCd-=e,this.flashV=Math.max(0,this.flashV-e*1.8),this.hurt=Math.max(0,this.hurt-e*1.4);let i=this.trail[0];(!i||Math.hypot(t.x-i.x,t.z-i.z)>.35)&&(this.trail.unshift({x:t.x,y:t.y,z:t.z}),this.trail.length>120&&this.trail.pop()),this.phase===`run`&&(this.time+=e,this.flame-=r.drain*e*(1-Math.min(.35,this.line.length*.03)),this.flame<=0?(this.flame=0,this.phase=`lost`,this.g.input.setEnabled(!1),this.g.audio.fail()):this.flame<25&&this.toast(`Your flame is dying. Find a lantern!`,`low${Math.floor(this.time/25)}`));for(let n of this.lamps)if(!n.placed)this.place(n,.3);else{if(!n.on&&this.phase===`run`&&Math.hypot(n.x-t.x,n.z-t.z)<3.4){n.on=!0,this.flame=Math.min(100,this.flame+17),this.burst(n.x,n.y+2.6,n.z,d8[0],16,2.6);let e=this.lamps.filter(e=>e.on).length;this.g.audio.chime(e+2),e===1&&this.toast(`Lit! Lanterns feed your flame and keep shadows away.`,`lit1`)}n.lit+=(+!!n.on-n.lit)*(1-Math.exp(-2.4*e))}this.people(e),this.dark(e);let a=this.guide(t.x,t.z),o=r.route.at(-1);return this.phase===`run`&&Math.hypot(t.x-o[0],t.z-o[1])<15&&(this.line.length>=r.need?this.win():(this.nag-=e)<0&&(this.nag=5,this.toast(`The way in needs ${r.need} lanterns. Find ${r.need-this.line.length} more.`))),(this.phase===`ending`||this.phase===`won`)&&this.finale(e),this.draw(e,n.groundAt(o[0],o[1])?.y??r.y),a}people(e){let t=this.g.player,n=this.g.world,r=this.g.cam.position,i=this.folk.filter(e=>e.rig||e.busy).length,a=this.phase===`ending`||this.phase===`won`;for(let o of this.folk){if(o.far=Math.hypot(o.x-t.x,o.z-t.z),!o.placed){this.place(o,.35);continue}!o.rig&&!o.busy&&(o.follow||o.far<75)&&i<this.cap&&(i++,o.busy=!0,this.g.lib.rig(o.id).then(e=>{o.busy=!1,this.dead?e.dispose():(o.rig=e,e.root.scale.setScalar(.97+o.hue*.012),this.root.add(e.root))}).catch(()=>{o.busy=!1})),o.rig&&!o.follow&&o.far>105&&(o.rig.dispose(),o.rig=null),o.scared=Math.max(0,o.scared-e);let s=0,c=o.x,l=o.z;if(o.follow){let e=this.line.indexOf(o),n=1.3+Math.floor(e/2)*1.3,r=this.trail[Math.min(this.trail.length-1,Math.round(n/.35))]??t,i=this.trail[Math.min(this.trail.length-1,Math.round(n/.35)+2)]??r,a=Math.hypot(r.x-i.x,r.z-i.z)||1,u=(e%2?.6:-.6)*(this.line.length===1?0:1);c=r.x+(r.z-i.z)/a*u,l=r.z-(r.x-i.x)/a*u;let d=Math.hypot(c-o.x,l-o.z);s=d<.3?0:Math.min(8,d*2.4),d>45&&(o.x=c,o.z=l)}else this.phase===`run`&&o.far<4&&o.scared<=0&&this.join(o);o.speed+=(s-o.speed)*(1-Math.exp(-7*e)),o.speed<.12&&!s&&(o.speed=0);let u=Math.hypot(c-o.x,l-o.z)||1,d=o.head;if(s>0){let t=Math.min(u,o.speed*e),r={x:o.x+(c-o.x)/u*t,z:o.z+(l-o.z)/u*t};n.resolve(r,.24,o.y,o.y+1.7);let i=n.groundAt(r.x,r.z);i&&(o.x=r.x,o.z=r.z,o.y+=(i.y-o.y)*(1-Math.exp(-14*e))),o.speed>.4&&(d=Math.atan2(c-o.x,l-o.z))}else o.far<22&&(d=a?Math.atan2(this.level.x-o.x,this.level.z-o.z):o.follow?t.heading:Math.atan2(t.x-o.x,t.z-o.z));o.head+=p8(d-o.head)*(1-Math.exp(-8*e));let f=o.rig;if(!f){o.hx=o.x,o.hy=o.y+1.1,o.hz=o.z;continue}f.root.position.set(o.x,o.y,o.z),f.root.rotation.y=o.head,f.root.visible=!0,o.acc+=e;let p=Math.hypot(o.x-r.x,o.z-r.z);if(p>16&&(this.frame+o.hue)%(p>40?4:2))continue;a&&o.speed<.3&&f.gesture!==`dance`?f.play(`dance`,!0):o.speed>.5&&f.gesture&&f.stop(),f.pose(o.acc,o.speed),p<14&&this.rich&&f.ground(o.acc,(e,t)=>n.groundAt(e,t)?.y??null),f.contact((e,t)=>n.groundAt(e,t)?.y??null),o.acc=0;let m=f.bone.Bip01_R_Hand;m&&(m.getWorldPosition(this.P),o.hx=this.P.x,o.hy=this.P.y-.3,o.hz=this.P.z)}}dark(e){let t=this.level,n=this.g.player,r=this.g.world;if(this.phase===`run`&&t.shadows&&this.time>7&&(this.spawnT-=e)<0&&this.shades.filter(e=>!e.dying).length<t.shadows){this.spawnT=t.every*(.75+Math.random()*.5);let e=n.heading+(Math.random()-.5)*3.4,i=24+Math.random()*8,a=n.x+Math.sin(e)*i,o=n.z+Math.cos(e)*i;if(!this.lamps.some(e=>e.on&&Math.hypot(e.x-a,e.z-o)<13)){let e=new P(new pe(2.3,2.9),un(J.uTime));e.material.uniforms.uSeed.value=Math.random(),this.root.add(e),this.shades.push({x:a,z:o,y:r.groundAt(a,o)?.y??n.y,life:1,born:0,mesh:e,seed:Math.random()*9,dying:!1}),this.g.audio.dread(),this.toast(matchMedia(`(pointer: coarse)`).matches?`A shadow! Tap Flash when it is close.`:`A shadow! Press E to flash when it is close.`,`shadow`)}}let i=4+this.level.need*.13;for(let t=this.shades.length-1;t>=0;t--){let a=this.shades[t];a.born+=e,this.phase!==`run`&&!a.dying&&(a.dying=!0);let o=n,s=Math.hypot(n.x-a.x,n.z-a.z)+(this.line.length?5:0),c=null;for(let e of this.line){let t=Math.hypot(e.x-a.x,e.z-a.z);t<s&&(s=t,o=e,c=e)}if(a.dying)a.life-=e*2.2;else{let t=Math.hypot(o.x-a.x,o.z-a.z)||1,n=Math.sin(a.born*2.3+a.seed)*1.3,r=i*e*Math.min(1,a.born);a.x+=(o.x-a.x)/t*r+(o.z-a.z)/t*n*e,a.z+=(o.z-a.z)/t*r-(o.x-a.x)/t*n*e,this.lamps.some(e=>e.on&&Math.hypot(e.x-a.x,e.z-a.z)<9)?this.kill(a):t<1.25?(a.dying=!0,this.hurt=1,this.g.audio.dread(),c?(c.follow=!1,c.scared=2.5,this.line.splice(this.line.indexOf(c),1),this.g.rig.dist=Math.max(5,this.g.rig.dist-.45),this.toast(`A shadow put out a lantern. Call them back!`)):(this.flame-=16,this.toast(`The shadow bit into your flame`))):t>75&&(a.dying=!0)}if(a.life<=0){this.root.remove(a.mesh),a.mesh.geometry.dispose(),a.mesh.material.dispose(),this.shades.splice(t,1);continue}let l=r.groundAt(a.x,a.z)?.y;l!==void 0&&(a.y+=(l-a.y)*(1-Math.exp(-6*e)));let u=a.mesh.material.uniforms;u.uLife.value=Math.min(1,a.born*1.2)*a.life,a.mesh.position.set(a.x,a.y+1.45+Math.sin(a.born*3)*.12,a.z),a.mesh.rotation.y=Math.atan2(this.g.cam.position.x-a.x,this.g.cam.position.z-a.z)}}win(){this.phase=`ending`,this.g.input.setEnabled(!1),this.endT=0,this.camFrom.copy(this.g.cam.position),this.beam.visible=!1,this.g.audio.boom(),this.toast(`${this.level.name} is lit!`),this.g.avatar.emote(`dance`);for(let e=0;e<70;e++){let t=Math.random()*6.28,n=8+Math.random()*70;this.sky.push({x:this.level.x+Math.cos(t)*n,z:this.level.z+Math.sin(t)*n,y:this.level.y-2-Math.random()*26,v:2+Math.random()*2.4,h:e%d8.length})}}finale(e){this.endT+=e;let t=this.level;this.wave=Math.min(3200,this.wave+e*(25+this.endT*75)),J.uZones.value[0].set(t.x,t.z,this.wave,1),this.g.power=Math.min(1,this.endT/3);for(let t of this.sky)t.y+=t.v*e;if((this.rocket-=e)<0&&this.endT<40){this.rocket=.45+Math.random()*.5;let e=Math.random()*6.28,n=12+Math.random()*30;this.burst(t.x+Math.cos(e)*n,t.y+Math.max(38,Math.min(170,t.h*.75))+Math.random()*30,t.z+Math.sin(e)*n,d8[Math.floor(Math.random()*d8.length)],54,15,2.6),this.g.audio.pop()}this.endT>9&&this.phase===`ending`&&(this.phase=`won`)}camera(){if(this.phase!==`ending`&&this.phase!==`won`)return;let e=this.level,t=this.g.player,n=B.smootherstep(this.endT,0,6.5),r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i)||1,o=16+Math.min(60,e.h*.22),s=26+Math.min(150,e.h*.5),c=this.g.cam,l=Math.atan2(i,r)+this.endT*.012,u=e.x+Math.cos(l)*(a+s),d=e.z+Math.sin(l)*(a+s);c.position.set(this.camFrom.x+(u-this.camFrom.x)*n,this.camFrom.y+(t.y+o-this.camFrom.y)*Math.sqrt(n),this.camFrom.z+(d-this.camFrom.z)*n),c.lookAt(this.P.set(t.x+(e.x-t.x)*n,t.y+1.4+(e.y+e.h*.42-t.y)*n,t.z+(e.z-t.z)*n))}draw(e,t){let n=this.g.player,r=J.uTime.value,i=this.M,a=this.Q,o=this.S,s=this.P,c=this.C,l=0,u=(e,t,n,u,d,f,p,m,h,g=0)=>{let _=.9+.1*Math.sin(r*9+l*2.7)*Math.sin(r*5.3+l),v=.16+f*.84*_;this.bodies.setMatrixAt(l,i.compose(s.set(e,t,n),a.setFromEuler(new mt(Math.sin(r*1.7+l)*.07,h,Math.cos(r*1.4+l)*.07)),o.setScalar(u))),this.bodies.setColorAt(l,c.copy(d).lerp(f8,.12).multiplyScalar(v)),this.pools.setMatrixAt(l,i.compose(s.set(e,m+.07,n),a.identity(),o.set(p*_,1,p*_))),this.pools.setColorAt(l,c.copy(d).multiplyScalar(.34*f));let y=Math.max(f*_,g);this.glow.set(l,e,t,n,u*(1+f*1.6+g*1.3),d.r*y*.75,d.g*y*.62,d.b*y*.5),l++};this.lamps.forEach((e,t)=>{let n=e.placed?e.y:-60;this.poles.setMatrixAt(t,i.makeTranslation(e.x,n,e.z)),u(e.x,n+2.62,e.z,1.5,d8[+(t%3==1)],e.lit,1+e.lit*8,n,t+r*.25,e.on?0:.42+.3*Math.sin(r*3.2+t))});for(let e of this.folk)u(e.hx,e.placed?e.hy:-60,e.hz,.8,d8[e.hue],+!!e.follow,1.6,e.y,e.head);let d=this.g.avatar.hand(s),f=.35+.65*this.flame/100;u(d?s.x:n.x,d?s.y-.32:n.y+1,d?s.z:n.z,.95,d8[0],this.phase===`lost`?0:f,2.5+4.5*f,n.y,n.heading);let p=this.lamps.length+this.folk.length+1;for(let e=0;e<70;e++){let t=this.sky[e],n=t&&t.y>this.level.y?1:0;if(this.bodies.setMatrixAt(p+e,i.compose(s.set(t?.x??0,n?t.y:-90,t?.z??0),a.identity(),o.setScalar(3))),n){let n=d8[t.h];this.bodies.setColorAt(p+e,c.copy(n).multiplyScalar(1)),this.glow.set(p+e,t.x+Math.sin(r*.4+e)*2,t.y,t.z,6,n.r*.5,n.g*.42,n.b*.35)}else this.glow.set(p+e,0,-90,0,0,0,0,0)}for(let e of[this.bodies,this.poles,this.pools])e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0);for(let t=this.sp.length-1;t>=0;t--){let n=this.sp[t];n.t-=e*(n.s>1?.5:1.5),n.t<=0?this.sp.splice(t,1):(n.v.multiplyScalar(Math.exp(-1.1*e)),n.v.y-=(n.s>1?3.2:4)*e,n.p.addScaledVector(n.v,e))}for(let e=0;e<420;e++){let t=this.sp[e];t?this.sparks.set(e,t.p.x,t.p.y,t.p.z,t.s*(.5+t.t),t.c.r*t.t*1.5,t.c.g*t.t*1.5,t.c.b*t.t*1.5):this.sparks.set(e,0,-90,0,0,0,0,0)}let m=this.g.renderer.domElement.height;this.glow.flush(m),this.sparks.flush(m);let h=1+Math.min(4.5,this.line.length*.5),g=.92+.08*Math.sin(r*11)*Math.sin(r*7.3),_=this.phase===`lost`?0:(7+20*this.flame/100+Math.min(12,this.line.length))*g+this.flashV*90;this.lights[0].position.set(n.x-Math.sin(this.g.rig.yaw)*h,n.y+2.7,n.z-Math.cos(this.g.rig.yaw)*h),this.lights[0].intensity=_,this.lights[0].distance=22+this.flashV*18;let v=this.lamps.filter(e=>e.lit>.05).sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z));if(this.lights.slice(1).forEach((e,t)=>{let n=v[t];e.intensity=n?26*n.lit:0,n&&e.position.set(n.x,n.y+2.9,n.z)}),this.phase!==`ending`&&this.phase!==`won`&&this.lamps.slice(0,15).forEach((e,t)=>J.uZones.value[t+1].set(e.x,e.z,e.lit*48,1)),this.beam.position.y=t,this.beam.material.uniforms.uA.value=this.line.length>=this.level.need?.6+.2*Math.sin(r*4):.22,this.ringT+=e,this.ring.visible=this.ringT<.6,this.ring.visible){let e=this.ringT/.6,t=this.ringR*(1-(1-e)*(1-e));this.ring.position.set(n.x,n.y+.25,n.z),this.ring.scale.set(t,1,t),this.ring.material.opacity=(1-e)*.8}}get goals(){return{reach:this.phase===`ending`||this.phase===`won`,lamps:this.lamps.filter(e=>e.on).length>=Math.ceil(this.lamps.length*.8),crowd:this.line.length>=Math.ceil(this.folk.length*.75)}}state(e){let t=this.g.player,n=this.guide(t.x,t.z),r=this.goals,i=this.lamps.filter(e=>e.on).length,a=this.level.route.at(-1);return{phase:this.phase,flame:Math.max(0,this.flame),parade:this.line.length,need:this.level.need,folk:this.folk.length,lit:i,lamps:this.lamps.length,dist:n.left,bearing:p8(e-Math.atan2(n.x-t.x,n.z-t.z)),time:this.time,toast:this.toastS,toastN:this.toastN,flash:this.flashV,hurt:this.hurt,goals:[[`Reached the landmark`,r.reach],[`Lit 8 in 10 lanterns`,r.lamps],[`Gathered 3 in 4 people`,r.crowd]],meter:{name:`Flame`,v:Math.max(0,this.flame),text:`${Math.max(0,Math.ceil(this.flame))}`},have:this.line.length,what:`in your parade`,note:`${i}/${this.lamps.length} lanterns lit, ${uo(this.time)}`,goal:this.level.name,stars:r.reach?1+ +r.lamps+ +r.crowd:0,score:Math.round(this.line.length*200+i*100+this.kills*50+this.flame*5+Math.max(0,this.level.length/3-this.time)*8),marks:[...this.lamps.map(e=>({x:e.x,z:e.z,k:e.on?`lit`:`lamp`})),...this.folk.filter(e=>!e.follow).map(e=>({x:e.x,z:e.z,k:`folk`})),...this.shades.filter(e=>!e.dying).map(e=>({x:e.x,z:e.z,k:`shadow`})),{x:a[0],z:a[1],k:`goal`}]}}dispose(){this.dead=!0;for(let e of this.folk)e.rig?.dispose();this.root.traverse(e=>{let t=e;if(t.geometry&&!e.isSkinnedMesh){t.geometry.dispose();let e=t.material;e?.map?.dispose(),e?.dispose?.()}}),this.root.removeFromParent(),J.uBlack.value=0}},g8=11.5,_8=17,ex=(t,n,r=.05)=>{let i=new ii(t.map(e=>new R(e[0],e[1])));return new e(i,{depth:n-r*2,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:3,curveSegments:8}).translate(0,0,-(n-r*2)/2).rotateY(-Math.PI/2)};function tx(e,t){let n=new t1;n.box(.42,.34,.42,e).box(.435,.345,.09,t).box(.09,.345,.435,t);for(let e of[-1,1])n.add(new _r(.075,.025,6,12),t,[e*.07,.4,0],[0,0,e*.6]);return n.geo()}var nx=class{root=new io;v=0;turbo=0;skid=0;body=new io;wheels=[];lean=0;dip=0;t=0;lamp=new dr(`#ffe2b0`,0,46,.62,.7,1.2);bulbs=null;tail;head;constructor(e){let t=e?`#c01f2e`:`#1f8a4c`,n=e?`#f3ead6`:`#f2c230`,r=new t1,i=`#17191b`,o=`#aeb4b6`;r.add(ex([[-1.36,.42],[-1.42,.74],[-1.36,1.06],[-.52,1.06],[-.44,.52],[.5,.5],[.7,1.04],[.92,1.08],[1.12,.92],[1.24,.66],[1.2,.5],[1,.4],[-1.2,.36]],1.26,.07),t),r.add(ex([[-1.43,.66],[-1.44,.76],[-.47,.76],[-.46,.66]],1.275,.01),n).add(ex([[.6,.66],[.65,.76],[1.2,.76],[1.235,.66]],1.275,.01),n),r.add(ex([[.74,1.72],[.34,1.86],[-.92,1.85],[-1.34,1.66],[-1.45,1.04],[-1.37,1.04],[-1.27,1.6],[-.9,1.77],[.34,1.78],[.72,1.64]],1.3,.02),i),r.box(.74,.3,.02,`#8fa6ad`,0,1.24,-1.415).box(1.3,.05,.05,o,0,.42,1.2).box(1.24,.06,.06,o,0,.38,-1.44),r.box(1.02,.13,.5,`#3a2622`,0,.58,-.86).add(new u(1.02,.52,.12),`#3a2622`,[0,.92,-1.18],[-.16,0,0]).box(.62,.12,.38,`#3a2622`,0,.6,.12);for(let e of[-.56,.56])r.add(new a(.025,.025,.68,8),o,[e,1.36,.76],[-.1,0,0]).add(new a(.022,.022,.8,8),o,[e*1.04,1.42,-.5]),r.add(new u(.05,.13,.1),i,[e*1.28,1.3,.8]).add(new a(.012,.012,.2,5),o,[e*1.16,1.24,.8],[0,0,1.2]);r.add(new a(.03,.04,.62,8),i,[0,.92,.6],[.42,0,0]).add(new a(.02,.02,.66,8),i,[0,1.17,.49],[0,0,Math.PI/2]).add(new _r(.32,.07,8,16,Math.PI),t,[0,.27,1.02],[0,Math.PI/2,0],[1,1,1.6]).box(.5,.13,.02,`#f4f0e4`,0,.46,1.265);let s=new lt({vertexColors:!0,roughness:.5,metalness:.1,clearcoat:.85,clearcoatRoughness:.12,envMapIntensity:1.8,side:2}),c=new P(r.geo(),s);c.castShadow=c.receiveShadow=!0,this.body.add(c);let l=new P(new pe(1.1,.62),new T({color:`#bfe0e6`,transparent:!0,opacity:.16,roughness:.05,side:2,depthWrite:!1}));l.position.set(0,1.37,.76),l.rotation.x=-.1,this.body.add(l),this.head=new H({color:`#fff3cf`,toneMapped:!1}),this.tail=new H({color:`#7a1010`,toneMapped:!1});let d=(e,t,n,r,i)=>{let a=new P(new nr(t,14,10),e);return a.position.set(n,r,i),a.scale.z=.5,this.body.add(a),a};if(!e)d(this.head,.13,0,.86,1.2);else for(let e of[-.3,.3])d(this.head,.09,e,.9,1.17);for(let e of[-.5,.5])d(this.tail,.065,e,.92,-1.45);if(e){let e=d(new H({color:`#ff2a2a`,toneMapped:!1}),.15,0,.84,1.26);e.scale.z=1;let t=new t1,n=(e,n)=>t.add(new mr(new ae(e.map(e=>new q(...e))),12,n,7),`#8a5a34`);for(let e of[-1,1])n([[e*.34,1.8,.55],[e*.46,2.05,.52],[e*.74,2.24,.5],[e*.86,2.56,.5]],.042),n([[e*.5,2.1,.52],[e*.44,2.3,.54],[e*.47,2.5,.55]],.033),n([[e*.72,2.22,.5],[e*.98,2.28,.5],[e*1.08,2.44,.5]],.032);let r=new nr(.56,20,14),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getY(e),n=1+.06*Math.sin(Math.atan2(i.getZ(e),i.getX(e))*7);i.setXYZ(e,i.getX(e)*n,t*(t<0?.72:.92),i.getZ(e)*n)}r.computeVertexNormals(),t.add(r,`#a41a28`,[0,2.2,-.62]).add(new _r(.3,.075,8,20).rotateX(Math.PI/2),`#f6f1e8`,[0,2.62,-.62]),t.add(tx(`#2f9e58`,`#ffd35a`),`#2f9e58`,[.1,2.58,-.7],[.2,.5,.25],.7).add(tx(`#f3ead6`,`#c01f2e`),`#f3ead6`,[-.16,2.6,-.52],[-.2,.1,-.3],.62).add(tx(`#e8b43c`,`#c01f2e`),`#e8b43c`,[.05,2.64,-.44],[.3,.9,.1],.5);let a=new P(t.geo(),new T({vertexColors:!0,roughness:.85}));a.castShadow=!0,this.body.add(a);let o=new t1,s=[`#ff4040`,`#ffc83c`,`#43e277`,`#4fb0ff`],c=0;for(let e of[-.67,.67])for(let t=-1.3;t<.75;t+=.2)o.add(new nr(.035,8,6),s[c++%4],[e,1.78-(t<-.95?(-.95-t)*.5:0)-(t>.35?(t-.35)*.25:0)-c%2*.03,t]);for(let e=-.55;e<.6;e+=.2)o.add(new nr(.035,8,6),s[c++%4],[e,1.7,.8]);this.bulbs=new P(o.geo(),new H({vertexColors:!0,toneMapped:!1})),this.body.add(this.bulbs)}let f=new t1;f.add(new _r(.2,.075,10,22),`#141516`).add(new a(.15,.15,.1,16).rotateX(Math.PI/2),`#c9ced0`).add(new u(.24,.04,.112),`#6a7072`).add(new u(.04,.24,.112),`#6a7072`);let p=f.geo().rotateY(Math.PI/2),m=new T({vertexColors:!0,roughness:.7});for(let[e,t]of[[0,1.02],[-.52,-.86],[.52,-.86]]){let n=new io,r=new P(p,m);r.castShadow=!0,n.add(r),n.position.set(e,.275,t),this.wheels.push(n),this.root.add(n)}this.lamp.position.set(0,1,1.2),this.lamp.target.position.set(0,-.3,11),this.root.add(this.body,this.lamp,this.lamp.target)}step(e,t,n){let r=n.y<-.35,i=r?0:Math.min(1,Math.hypot(n.x,n.y)),a=this.turbo>0?_8:g8,o=(r?this.v>.3?0:-3.4:i*a)-this.v;this.v+=di(o,-(r?17:6.5)*e,(this.turbo>0?15:7)*e);let s=2.35*Math.min(1,Math.abs(this.v)/3.5)*(1-.4*Math.min(1,Math.abs(this.v)/_8))*Math.sign(this.v);t.heading=aa(t.heading-n.x*s*e);let c=t.x,l=t.z;t.roll(e,Math.sin(t.heading)*this.v,Math.cos(t.heading)*this.v,.66);let u=Math.hypot(t.x-c,t.z-l)/(e||1);t.bumped&&u<Math.abs(this.v)*.8&&(this.dip=Math.min(1,this.dip+Math.abs(this.v)*.02),this.v=Math.sign(this.v)*Math.max(Math.min(1.2,Math.abs(this.v)),u)),this.lean+=(n.x*Math.abs(this.v)/g8*.085-this.lean)*_n(7,e),this.skid=Math.abs(n.x)*Math.abs(this.v)/g8,this.wheels[0].rotation.y=-n.x*.42}draw(e,t,n,r){this.t+=e,this.turbo=Math.max(0,this.turbo-e),this.dip*=Math.exp(-6*e);let i=Math.sin(this.t*62)*.0035+Math.sin(this.t*9)*.006*Math.min(1,Math.abs(this.v)/5);this.root.position.set(t.x,t.y,t.z),this.root.rotation.set(r,t.heading,0,`YXZ`),this.body.position.y=i-this.dip*.05,this.body.rotation.z=this.lean,this.body.rotation.x=-this.dip*.06,this.wheels.forEach(t=>{t.children[0].rotation.x+=this.v*e/.275}),this.lamp.intensity=n*210,this.head.color.set(`#fff3cf`).multiplyScalar(.75+n*2.4),this.tail.color.set(`#ff2020`).multiplyScalar(.45+n*1.8),this.bulbs&&this.bulbs.material.color.setScalar((.8+.35*Math.sin(this.t*6))*(1+2*n))}},rx=[`office`,`kurta`,`knit`,`tourist`,`purple`,`suit`,`tunic`,`jacket`,`track`,`denim`],ix=9,ax=new q(0,1,0),ox=class extends pn{drives=!0;band=.95;tuk;path;charge=1;arrows;seat=0;M=new D;Q=new _a;P=new q;S=new q;trail=0;last=0;constructor(e,t,n,r){super(e,t,n),this.tuk=new nx(r),this.root.add(this.tuk.root);let i=new ii([[0,1.7],[1.15,-.5],[1.15,-1.6],[0,.5],[-1.15,-1.6],[-1.15,-.5]].map(e=>new R(e[0],e[1])));this.arrows=new ua(new cn(i).rotateX(-Math.PI/2).rotateY(Math.PI),new H({color:r?`#ffd257`:`#8ff0c0`,transparent:!0,opacity:.92,side:2,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),ix),this.arrows.frustumCulled=!1,this.arrows.renderOrder=2,this.root.add(this.arrows)}steer(e,t){let n=this.phase===`run`;this.tuk.step(e,this.g.player,n?t:{x:0,y:-1}),!n&&Math.abs(this.tuk.v)<.4&&(this.tuk.v=0);let r=this.g.rig;Math.abs(this.tuk.v)>.6&&(r.yaw+=aa(this.g.player.heading+(this.tuk.v,0)-r.yaw)*_n(3.2,e))}act1(){this.phase!==`run`||this.tuk.turbo>0||(this.charge<1?this.toast(this.empty):(this.charge=0,this.tuk.turbo=3.6,this.g.audio.whoosh()))}empty=``;drive(e){let t=this.g.player,n=Math.sin(t.heading),r=Math.cos(t.heading),i=this.g.world,a=i.groundAt(t.x+n,t.z+r)?.y??t.y,o=i.groundAt(t.x-n,t.z-r)?.y??t.y;this.seat+=(Math.max(-.2,Math.min(.2,Math.atan2(o-a,2)))-this.seat)*_n(6,e),this.tuk.draw(e,t,this.night,this.seat);let s=this.g.avatar,c=s.body;s.root.position.set(t.x+n*.06,t.y-.3+.01,t.z+r*.06),c&&(s.root.updateMatrixWorld(!0),c.sit(t.heading,!0)),this.g.audio.engine(this.phase===`run`?Math.abs(this.tuk.v):null),this.tuk.turbo>0&&(this.trail-=e)<0&&(this.trail=.04,this.burst(t.x-n*1.5,t.y+.5,t.z-r*1.5,this.colours[this.last++%5],3,1.4,.3));let l=this.path.project(t.x,t.z),u=J.uTime.value;for(let e=0;e<ix;e++){let t=(Math.floor((l.s+5)/7)+1+e)*7,n=this.path.at(t),r=i.groundAt(n.x,n.z),a=t<this.path.total-2&&r&&this.phase===`run`?.75+.2*Math.sin(u*6-e*.9):0;this.arrows.setMatrixAt(e,this.M.compose(this.P.set(n.x,(r?.y??0)+.09,n.z),this.Q.setFromAxisAngle(ax,Math.atan2(n.dx,n.dz)),this.S.setScalar(a)))}return this.arrows.instanceMatrix.needsUpdate=!0,l}ahead(e){let t=this.g.player,n=this.path.project(t.x,t.z),r=this.path.at(n.s+16);return{left:this.path.total-n.s+n.d,bearing:this.bearing(r.x,r.z,e)}}dispose(){this.g.audio.engine(null),super.dispose()}};function sx(){let e=new t1,t=`#e02638`,n=`#fff6ea`,r=.82;for(let i of[-1,1])for(let o=0;o<9;o++)e.add(new a(.075,.075,.19,10),o%2?n:t,[i*r,.095+o*.185,0]);for(let i=0;i<14;i++){let o=(i+.5)/14*Math.PI;e.add(new a(.075,.075,.2,10),i%2?t:n,[Math.cos(o)*r,1.7+Math.sin(o)*r,0],[0,0,o])}e.add(new _r(.27,.09,8,22),`#23894a`,[0,2.12,0]);for(let t=0;t<8;t++){let n=t/8*6.283;e.add(new nr(.045,8,6),`#ff4848`,[Math.cos(n)*.27,2.12+Math.sin(n)*.27,.085])}return e.box(.2,.1,.1,`#ffcf4a`,0,1.8,.07),e.geo()}var cx=[[`#d92b3f`,`#ffd35a`],[`#2b9a55`,`#fff2da`],[`#2f6fd0`,`#ffd35a`],[`#f0b429`,`#c01f2e`],[`#a63fae`,`#fff2da`]],lx=class extends ox{level;id=`santa`;homes;stars;left;streak=0;best=0;late=0;since=0;fly=[];gifts=cx.map(e=>tx(e[0],e[1]));mat=new T({vertexColors:!0,roughness:.5,emissive:`#ffffff`,emissiveIntensity:0});starM;glow;cool=0;arch=sx();archMat=new H({vertexColors:!0,toneMapped:!1});pool;dark;m=new D;score=0;hand=new q;empty=`Catch four gold stars to fill the turbo`;constructor(e,t,n,r){super(e,t,n,!0),this.level=t,this.dark=r,this.left=t.limit,this.path=new no(t.route);let i=r?t.doors:t.kerbs,a=[`#ff5d6c`,`#ffd257`,`#74e79a`];this.homes=i.map(([e,t],n)=>({x:e,z:t,y:0,placed:!1,done:!1,hue:n%5,beam:this.beam(a[n%3],.8,r?24:16),arch:null,rig:null,busy:!1,who:rx[n%rx.length],turn:0})),this.stars=t.stars.map(([e,t])=>({x:e,z:t,y:0,placed:!1,got:!1})),this.starM=new ua(t3(.42,.18,.14),new H({color:`#ffd23e`,vertexColors:!0,toneMapped:!1}),this.stars.length),this.starM.frustumCulled=!1,this.glow=new pr(this.stars.length+this.homes.length),this.pool=new ua(new pe(2,2).rotateX(-Math.PI/2),as(),this.homes.length),this.pool.frustumCulled=!1,this.pool.setColorAt(0,new z(0)),this.root.add(this.starM,this.glow.mesh,this.pool),e.festive.host({x:t.route.at(-1)[0],z:t.route.at(-1)[1]}),this.toast(r?`Throw a present to every glowing door!`:`Throw a present to everyone who waves!`)}get given(){return this.homes.filter(e=>e.done).length}next(){let e=this.g.player,t=null,n=1e9;for(let r of this.homes)if(!r.done&&r.placed){let i=Math.hypot(r.x-e.x,r.z-e.z);i<n&&(n=i,t=r)}return t?{h:t,d:n}:null}act2(){if(this.phase!==`run`||this.cool>0)return;this.cool=.35;let e=this.next(),t=this.g.player;if(!e||e.d>21){this.streak=0,this.toast(this.dark?`Too far. Get closer to a glowing door.`:`Too far. Get closer to someone who waves.`);return}e.h.done=!0;let n=new P(this.gifts[e.h.hue],this.mat);n.castShadow=!0,this.root.add(n),this.fly.push({m:n,from:new q(t.x,t.y+1.7,t.z),to:e.h,t:0}),this.g.audio.puff(),this.streak=this.since<13?this.streak+1:1,this.since=0,this.best=Math.max(this.best,this.streak),this.score+=100+Math.min(5,this.streak)*30+(e.d<9?50:0),this.left+=1.5;let r=this.given,i=this.level.need;this.toast(r===i?`That is enough! Hurry to ${this.level.name}`:this.streak>2?`${this.streak} in a row!`:e.d<9?`Perfect throw!`:`Merry Christmas!`)}tick(e){let t=this.g.player,n=this.g.world,r=J.uTime.value,i=this.g.cam.position;this.cool-=e,this.since+=e,this.drive(e),this.phase===`run`&&(this.left-=e,this.left<=0?(this.left=0,this.lose()):this.left<20&&this.toast(this.dark?`Twenty seconds to midnight!`:`Twenty seconds left!`,`late`));let a=this.homes.filter(e=>e.rig||e.busy).length;this.homes.forEach((n,o)=>{let s=Math.hypot(n.x-t.x,n.z-t.z);if(!n.placed&&(this.place(n,.3),n.placed)){let e=this.path.at(this.path.project(n.x,n.z).s);n.turn=Math.atan2(e.x-n.x,e.z-n.z)}let c=n.beam.material.uniforms.uA;if(n.beam.visible=n.placed&&!n.done&&s<240,n.beam.position.set(n.x,n.y,n.z),c.value=(this.dark?.42:.75)*(s<21?1.5+.4*Math.sin(r*9):1),this.dark)n.placed&&!n.arch&&(n.arch=new P(this.arch,this.archMat),n.arch.position.set(n.x,n.y,n.z),n.arch.rotation.y=n.turn,this.root.add(n.arch));else if(n.placed&&!n.rig&&!n.busy&&s<85&&a<(this.rich?9:5)&&(a++,n.busy=!0,this.g.lib.rig(n.who).then(e=>{n.busy=!1,this.dead?e.dispose():(n.rig=e,this.root.add(e.root),e.play(`wave`,!0))}).catch(()=>{n.busy=!1})),n.rig&&s>110&&(n.rig.dispose(),n.rig=null),n.rig){let r=n.rig;n.turn+=aa(Math.atan2(t.x-n.x,t.z-n.z)-n.turn)*_n(4,e),r.root.position.set(n.x,n.y,n.z),r.root.rotation.y=n.turn,Math.hypot(n.x-i.x,n.z-i.z)<70&&(r.pose(e,0),r.contact(()=>n.y))}this.pool.setMatrixAt(o,this.m.makeScale(3.2,1,3.2).setPosition(n.x,n.y+.08,n.z)),this.pool.setColorAt(o,new z(n.done?`#ffb45e`:`#ff7a5e`).multiplyScalar(n.placed?this.night*(n.done?.4:.3):0)),this.glow.set(this.stars.length+o,n.x,n.placed&&this.dark?n.y+2.1:-90,n.z,2.6,.5,n.done?.4:.16,.12)}),this.pool.instanceMatrix.needsUpdate=this.pool.instanceColor.needsUpdate=!0,this.stars.forEach((e,i)=>{if(!e.placed){let t=n.groundAt(e.x,e.z);t&&(e.y=t.y,e.placed=!0)}if(e.placed&&!e.got&&this.phase===`run`&&Math.hypot(e.x-t.x,e.z-t.z)<1.9){e.got=!0,this.score+=20;let t=this.charge;this.charge=Math.min(1,this.charge+.25),this.g.audio.chime(3+i%5),this.burst(e.x,e.y+1,e.z,this.colours[1],8,2),t<1&&this.charge>=1&&this.toast(`Turbo is ready`)}let a=e.placed&&!e.got?1:0,o=e.y+.95+Math.sin(r*3+i)*.1;this.starM.setMatrixAt(i,this.m.makeRotationY(r*2.4+i).scale(new q(a,a,a)).setPosition(e.x,o,e.z)),this.glow.set(i,e.x,a?o:-90,e.z,1.5,.5*this.night,.36*this.night,.06)}),this.starM.instanceMatrix.needsUpdate=!0,this.glow.flush(this.g.renderer.domElement.height);for(let t=this.fly.length-1;t>=0;t--){let n=this.fly[t],r=n.to;n.t+=e/.7;let i=Math.min(1,n.t),a=r.y+(this.dark?.02:1);n.m.position.lerpVectors(n.from,this.hand.set(r.x,a,r.z),i),n.m.position.y+=Math.sin(i*Math.PI)*2.3,n.m.rotation.set(i<1?i*7:0,r.turn+i*5,0),n.m.scale.setScalar(1.15),i===1&&(this.fly.splice(t,1),this.g.audio.chime(this.streak+2),this.burst(r.x,r.y+1,r.z,this.colours[r.hue],22,3.4,.45),r.rig?.play(`dance`,!0),this.dark||(n.m.position.y=r.y+.02))}this.mat.emissiveIntensity=.06*this.night,this.archMat.color.setScalar(.55+.45*this.night);let o=this.level.route.at(-1);if(this.phase===`run`&&Math.hypot(t.x-o[0],t.z-o[1])<13){if(this.given>=this.level.need){this.late=this.left;let e=this.g.festive.big.find(e=>e.id===`host`);e&&(this.focus={x:e.x,y:e.y,z:e.z,h:13*e.r/3.9}),this.fireworks=!0,this.win(`Every present is on time. Merry Christmas from ${this.level.name}!`)}else(this.nag-=e)<0&&(this.nag=5,this.toast(`${this.level.need-this.given} more presents to give. Turn back to the lights.`))}}state(e){let t=this.level,n=this.given,r=this.phase===`ending`||this.phase===`won`,i=this.ahead(e),a=n<t.need&&i.left<25?this.next():null,o=[[`Reached the church in time`,r],[`Gave 9 in 10 presents`,n>=Math.ceil(this.homes.length*.9)],[`Four in a row or more`,this.best>=4]],s=t.route.at(-1);return{phase:this.phase,...this.said,meter:{name:this.dark?`Time to midnight`:`Time to lunch`,v:Math.min(100,this.left/t.limit*100),text:uo(this.left)},have:n,need:t.need,what:`presents`,note:this.charge>=1?`Turbo ready`:`Turbo ${Math.round(this.charge*4)}/4 stars`,goal:a?`Next present`:t.name,dist:a?a.d:i.left,bearing:a?this.bearing(a.h.x,a.h.z,e):i.bearing,goals:o,stars:r?o.filter(e=>e[1]).length:0,score:Math.round(this.score+(r?this.late*10:0)),marks:[...this.homes.map(e=>({x:e.x,z:e.z,k:e.done?`lit`:`folk`})),{x:s[0],z:s[1],k:`goal`}]}}dispose(){for(let e of this.homes)e.rig?.dispose();for(let e of this.gifts)e.dispose();this.g.festive.host(null),super.dispose()}},ux=class extends ox{level;id=`taxi`;band=1.35;leg=0;left=0;fares=0;money=0;quick=0;spots;hoop;pillar;rider=null;want=-1;where=`kerb`;hop=0;legT=0;bye=[];empty=`Deliver a passenger to fill the turbo`;constructor(e,t,n){super(e,t,n,!1),this.level=t,this.fireworks=!1,this.path=new no(t.legs[0].path),this.spots=t.legs.map(e=>{let t=new no(e.path),n=t.at(t.total);return{x:n.x+n.dz*3.6,z:n.z-n.dx*3.6,y:0,placed:!1}}),this.hoop=this.ring(`#8ff0c0`,6),this.pillar=this.beam(`#6ff0b0`,1.4,60),this.left=20+this.path.total/6,this.toast(`A passenger is waving. Follow the arrows and stop in the ring.`)}get seated(){return this.leg%2==1}act2(){this.phase===`run`&&(this.g.audio.horn(),!this.seated&&this.rider&&this.rider.play(`wave`))}load(e){this.want=e,this.where=`kerb`,this.g.lib.rig(rx[(e/2+this.level.need)%rx.length]).then(t=>{this.dead||this.want!==e?t.dispose():(this.rider=t,this.root.add(t.root),t.play(`wave`,!0))}).catch(()=>{})}tick(e){let t=this.g.player,n=this.g.world,r=this.level,i=this.path.at(this.path.total),a=n.groundAt(i.x,i.z)?.y??t.y,o=Math.hypot(i.x-t.x,i.z-t.z),s=this.spots[this.leg],c=J.uTime.value;this.drive(e),this.legT+=e,this.hoop.position.set(i.x,a+.1,i.z),this.hoop.scale.setScalar(1+.05*Math.sin(c*5)),this.pillar.position.set(i.x,a,i.z),this.pillar.material.uniforms.uA.value=(.35+.4*(1-this.night))*(o<14?.1:1),this.hoop.visible=this.pillar.visible=this.phase===`run`,s&&!s.placed&&this.place(s,.35);let l=this.leg-this.leg%2;this.want!==l&&this.phase===`run`&&l<r.legs.length&&(o<130||this.seated)&&this.load(l);let u=Math.sin(t.heading),d=Math.cos(t.heading),f=this.rider;if(f){if(this.where===`kerb`){let n=Math.atan2(t.x-s.x,t.z-s.z);f.root.position.set(s.x,s.y,s.z),f.root.rotation.y=n,f.pose(e,0),f.contact(()=>s.y)}else{this.hop=Math.min(1,this.hop+e*2.4);let n=this.spots[this.leg-1]??s,r=this.hop,i=t.x-u*.92-d*.24,a=t.z-d*.92+u*.24;f.root.position.set(n.x+(i-n.x)*r,n.y+(t.y-.3-n.y)*r+Math.sin(r*3.14)*.5,n.z+(a-n.z)*r),f.root.rotation.y=t.heading,f.pose(e,0),r>.5&&(f.root.updateMatrixWorld(!0),f.sit(t.heading))}}for(let n=this.bye.length-1;n>=0;n--){let r=this.bye[n];r.t+=e,r.r.root.position.set(r.x,r.y,r.z),r.h+=aa(Math.atan2(t.x-r.x,t.z-r.z)-r.h)*_n(5,e),r.r.root.rotation.y=r.h,r.r.pose(e,0),r.r.contact(()=>r.y),r.t>14&&Math.hypot(r.x-t.x,r.z-t.z)>40&&(r.r.dispose(),this.bye.splice(n,1))}if(this.phase!==`run`)return;if(this.left-=e,this.left<=0){this.left=0,this.lose();return}if(this.left<15&&this.toast(`Fifteen seconds left!`,`late${this.leg}`),o>6.5)return;if(Math.abs(this.tuk.v)>2.2){this.toast(`Brake! Stop in the ring.`,`stop${this.leg}`);return}let p=r.legs[this.leg];if(this.seated){let e=this.legT<this.path.total/9,n=Math.round((120+this.path.total*.14)/10)*10+(e?100:0);if(this.money+=n,this.fares++,e&&this.quick++,this.charge=1,this.g.audio.chime(6),this.burst(t.x,t.y+1.8,t.z,this.colours[1],26,3.2,.4),f){let e=s.placed?s:{x:t.x+d*1.6,y:t.y,z:t.z-u*1.6};f.play(`wave`,!0),this.bye.push({r:f,x:e.x,y:e.y,z:e.z,h:t.heading,t:0}),this.rider=null}if(this.leg+1>=r.legs.length){this.focus={x:t.x,y:t.y,z:t.z,h:9},this.win(`${p.to}. Thank you! That was the last fare.`);return}this.leg++,this.legT=0,this.path=new no(r.legs[this.leg].path),this.left+=this.path.total/7.6+10,this.toast(`${e?`Fast ride! `:``}Rs ${n} earned. The next passenger is waving.`)}else{if(!f)return;this.leg++,this.where=`seat`,this.hop=0,f.stop(),f.stance(`idle`);let e=r.legs[this.leg];this.path=new no(e.path),this.legT=0,this.left+=this.path.total/7.6+8,this.g.audio.chime(3),this.toast(`To ${e.to}, please!`)}}state(e){let t=this.level,n=this.phase===`ending`||this.phase===`won`,r=this.ahead(e),i=this.path.at(this.path.total),a=[[`Delivered every passenger`,n],[`Half the rides were fast`,this.quick>=Math.ceil(t.need/2)],[`Every ride was fast`,this.quick>=t.need]],o=[{x:i.x,z:i.z,k:this.seated?`goal`:`folk`}];return{phase:this.phase,...this.said,meter:{name:`Time left`,v:Math.min(100,this.left/90*100),text:uo(this.left)},have:this.fares,need:t.need,what:`fares`,note:`Rs ${this.money.toLocaleString(`en`)} earned${this.charge>=1?`, turbo ready`:``}`,goal:this.seated?t.legs[this.leg].to:`Passenger`,dist:r.left,bearing:r.bearing,goals:a,stars:n?a.filter(e=>e[1]).length:0,score:Math.round(this.money+(n?this.left*5:0)),marks:o}}dispose(){this.want=-1,this.rider?.dispose();for(let e of this.bye)e.r.dispose();super.dispose()}},dx=[`kurta`,`knit`,`tunic`,`jacket`,`purple`,`office`,`track`,`suit`,`tourist`,`denim`,`bluejacket`],fx=[[-1.5,2],[1.5,2],[-4.3,1.4],[4.3,1.4],[-3,4.6],[3,4.6],[0,5]],px=-4.5,mx=[`Rice`,`Tea`,`Ice cream`,`Sherbet`];function hx(e){let t=new t1;if(e===0){t.lathe([[0,0],[.1,0],[.19,.035],[.185,.04],[.1,.012],[0,.012]],`#f4f4f0`).add(new nr(.105,16,10),`#fbf6e6`,[0,.03,0],[0,0,0],[1,.72,1]);for(let[e,n]of[[0,`#d9791c`],[1.6,`#3f8a34`],[3.1,`#a8321c`],[4.6,`#e6c14a`]])t.add(new nr(.05,10,8),n,[Math.cos(e)*.115,.035,Math.sin(e)*.115],[0,0,0],[1,.6,1])}else e===1?t.lathe([[0,0],[.055,0],[.075,.05],[.082,.13],[.074,.13],[.066,.05],[0,.02]],`#ffffff`).cyl(.074,.074,.006,`#8a4516`,0,.108,0,18).add(new _r(.038,.011,8,14),`#ffffff`,[.1,.07,0]).lathe([[0,0],[.13,.012],[.13,.02],[0,.01]],`#e8e4da`,0,-.012,0):e===2?t.add(new ee(.066,.2,14).rotateX(Math.PI),`#d79a4a`,[0,.1,0]).add(new nr(.075,14,10),`#ff9fc2`,[-.028,.23,0]).add(new nr(.07,14,10),`#fff3d8`,[.036,.245,.02]).add(new nr(.066,14,10),`#7a4a2c`,[0,.32,0]):t.lathe([[0,0],[.05,0],[.068,.24],[.06,.24],[.046,.015],[0,.015]],`#ffe6ee`).cyl(.045,.058,.16,`#ff5f93`,0,.015,0,16).cyl(.058,.06,.04,`#fff4ea`,0,.175,0,16).add(new a(.008,.008,.3,6),`#36b37e`,[.025,.22,0],[0,0,-.18]);return t.geo()}var gx=()=>new eo({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uP:{value:1}},vertexShader:`varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform float uP; void main(){ float r=length(v); if(r>1.) discard; vec3 c=vec3(1.,.97,.9); float a=.95; if(r>.8){ float t=fract(atan(v.x,v.y)/6.2832+1.); c=t<uP?mix(vec3(1.,.2,.2),vec3(.16,.75,.42),smoothstep(.25,.6,uP)):vec3(.16,.22,.24); } gl_FragColor=vec4(c,a*smoothstep(1.,.96,r));
#include <colorspace_fragment>
}`});async function _x(e,t,n,r,i){await Promise.allSettled([document.fonts.load(`600 80px "Gemunu Sinhala"`,`දන්සල`),document.fonts.load(`600 80px "Gemunu Libre"`)]);let a=document.createElement(`canvas`);a.width=1024,a.height=Math.round(1024*n/t);let o=a.getContext(`2d`);o.fillStyle=r,o.fillRect(0,0,1024,a.height),o.fillStyle=i,o.textAlign=`center`,o.textBaseline=`middle`,e.forEach((t,n)=>{let r=a.height*.72,i=()=>{o.font=`600 ${r}px "Gemunu Libre","Gemunu Sinhala",sans-serif`};for(i();o.measureText(t).width>1024/e.length*.88;)r*=.94,i();o.fillText(t,1024*(n+.5)/e.length,a.height*.54)});let s=new oi(a);return s.colorSpace=or,s.anisotropy=4,new P(new pe(t,n),new H({map:s,side:2}))}var e5=class extends pn{level;id=`dansala`;pace=.72;band=.42;guests=[];tray=[];served=0;missed=0;mood=100;quick=0;yaw;ox;oz;y=0;set=!1;stall=new io;pan=r3();lit=0;dish;mat=new T({vertexColors:!0,roughness:.55,side:2,emissive:`#fff`,emissiveIntensity:.05});flat=new H({vertexColors:!0,transparent:!0,toneMapped:!1});spawn=1.2;n=0;held=[];plate;at=-1;stay=0;lamp=new n(`#ffc27a`,0,26,1.3);invite=0;lan;bubGeo=new pe(1.05,1.05);V=new q;score=0;rise=[];hall=[];constructor(e,t,n){super(e,t,n),this.level=t,this.fireworks=!1,[this.ox,this.oz,this.yaw]=t.site,this.dish=mx.map((e,t)=>hx(t));let r=t.foods,i=Math.max(6.4,r*2.5+.6),o=new t1;o.box(i,.86,.9,`#f6efe0`,0,0,-5).box(i+.1,.05,1,`#b8283a`,0,.86,-5).box(i+.02,.16,.92,`#e8b43c`,0,.66,-5);for(let e of[-i/2-.2,i/2+.2])for(let t of[-4.35,-6.2])o.cyl(.05,.045,t>px?3:2.6,`#a98a52`,e,0,t,8);let s=[`#f4c531`,`#fff3dc`,`#d8323c`,`#fff3dc`,`#2f63c0`,`#fff3dc`,`#f0822e`,`#fff3dc`];for(let e=0;e<16;e++){let t=(i+.8)/16,n=-(i+.8)/2+t*(e+.5);o.add(new u(t,.03,2.5),s[e%8],[n,2.88,-5.28],[-.17,0,0]).add(new a(t/2,t/2,.03,12,1,!1,0,Math.PI).rotateX(Math.PI/2).rotateZ(-Math.PI/2),s[e%8],[n,3.02,-4.04])}for(let e=0;e<r;e++)o.lathe([[0,0],[.3,0],[.42,.16],[.4,.3],[.33,.34],[.3,.3],[0,.24]],e%2?`#a4532f`:`#b9bfc2`,this.bar(e),.91,-5,22);let c=new P(o.geo(),new T({vertexColors:!0,roughness:.8,side:2}));c.castShadow=c.receiveShadow=!0,this.stall.add(c);for(let e=0;e<r;e++){let t=new P(this.dish[e],this.mat);t.position.set(this.bar(e),1.2,-5),t.scale.setScalar(3),t.castShadow=!0,this.stall.add(t),this.hall.push(t),_x([mx[e]],1.5,.34,`#7c1626`,`#ffe9b8`).then(t=>{this.dead||(t.position.set(this.bar(e),.4,-4.5),this.stall.add(t))})}_x([`දන්සල`,`Dansala`],Math.min(6,i),.66,`#7c1626`,`#ffd76b`).then(e=>{this.dead||(e.position.set(0,3.5,-4),this.stall.add(e))});let l=new io,d=new P(this.pan.frame,this.mat);d.castShadow=!0,l.add(new P(this.pan.face,this.pan.mat),d),l.position.set(0,0,-7.5),l.scale.setScalar(.92),this.stall.add(l),this.lan=new ua(go(),new H({vertexColors:!0,toneMapped:!1,side:2}),15);let f=new D,p=[`#ffb347`,`#ff6f5e`,`#ffe08a`,`#6fd9bd`,`#ff8fc0`],m=new ua(i3(),new T({vertexColors:!0,side:2,roughness:.85}),26);for(let e=0;e<15;e++){let t=e<5?0:e<10?-1:1,n=t?(e-(t<0?5:10))/4:e/4-.5;this.lan.setMatrixAt(e,f.makeScale(1.5,1.5,1.5).setPosition(t?t*7:n*(i-.6),t?3.7-Math.sin(n*3.14)*.5:2.45,t?px+n*9.6:-4.15)),this.lan.setColorAt(e,new z(p[e%5]))}let h=new t1;for(let e of[-1,1])for(let t of[px,5.1])h.cyl(.055,.045,4.2,`#a98a52`,e*7,0,t,8);let g=new _a().setFromAxisAngle(new q(0,1,0),Math.PI/2);for(let e=0;e<26;e++){let t=e<13?-1:1,n=e%13/12;m.setMatrixAt(e,f.compose(new q(t*7,4.15-Math.sin(n*3.14)*.35,-4.2+n*9),g,new q(.8,.8,.8)))}for(let e of[this.lan,m])e.frustumCulled=!1;this.stall.add(this.lan,m,new P(h.geo(),this.mat)),this.plate=new P(new t1().lathe([[0,0],[.27,0],[.29,.03],[.27,.03],[0,.012]],`#d2d8da`).geo(),new T({vertexColors:!0,metalness:.75,roughness:.3}));for(let e=0;e<t.tray;e++){let e=new P(this.dish[0],this.mat);e.visible=!1,this.held.push(e),this.root.add(e)}this.lamp.position.set(0,3.4,1),this.stall.add(this.lamp),this.root.add(this.stall,this.plate),this.stall.visible=!1,e.festive.host(null,{x:this.ox,z:this.oz,r:13}),this.toast(`Guests are coming. Walk to the food, then to the guest who asked for it.`)}bar(e){return(e-(this.level.foods-1)/2)*2.5}world(e,t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw);return{x:this.ox+r*e+n*t,z:this.oz-n*e+r*t}}local(e,t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw),i=e-this.ox,a=t-this.oz;return{a:r*i-n*a,f:n*i+r*a}}act1(){this.phase!==`run`||this.invite>0||(this.invite=7,this.spawn=0,this.g.audio.call(),this.g.emote(`wave`),this.score+=20,this.toast(`Come, everyone! The food is free.`))}act2(){this.tray.length&&(this.tray.length=0,this.g.audio.puff(),this.toast(`You put the food back`))}arrive(){let e=fx.map((e,t)=>t).filter(e=>!this.guests.some(t=>t.seat===e&&t.st!==`out`));if(!e.length||this.guests.length>=(this.rich?9:7))return;let t=e[Math.floor(Math.random()*Math.min(3,e.length))],n=this.g.world,r=this.world(0,10);for(let e=0;e<14;e++){let e=this.world((Math.random()-.5)*18,9+Math.random()*3),i=n.groundAt(e.x,e.z),a=this.world(fx[t][0],fx[t][1]);if(i&&Math.abs(i.y-this.y)<.5&&n.castFrom(e.x,i.y+1,e.z,a.x,this.y+1,a.z)>.99){r=e;break}}let i=gx(),a=new io,o=new P(this.bubGeo,i),s=this.served+this.guests.length<2?this.n%2:Math.floor(Math.random()*this.level.foods),c=new P(this.dish[s],this.flat);o.renderOrder=10,c.renderOrder=11,c.scale.setScalar(2.1),c.position.set(0,[-.05,-.12,-.36,-.27][s],.02),c.rotation.x=s?.15:.7,a.add(o,c),a.visible=!1,this.root.add(a);let l=this.level.patience*(.9+Math.random()*.25),u={rig:null,who:dx[this.n++%dx.length],...r,y:n.groundAt(r.x,r.z)?.y??this.y,head:this.yaw+Math.PI,speed:0,seat:t,food:s,st:`in`,t:l,max:l,bub:a,ring:i,dish:c,fed:!1,path:[r.x,r.z]};this.guests.push(u),this.g.lib.rig(u.who).then(e=>{this.dead||!this.guests.includes(u)?e.dispose():(u.rig=e,this.root.add(e.root))}).catch(()=>{})}leave(e,t){e.st=`out`,e.t=1.3,e.fed=t,e.bub.visible=!1,e.rig?.play(t?`wave`:`look`)}tick(e){let t=this.g.player,n=this.g.world,r=this.level,i=J.uTime.value;if(!this.set){let e=n.groundAt(this.ox,this.oz);if(!e)return;this.y=e.y,this.set=!0,this.stall.visible=!0,this.stall.position.set(this.ox,e.y,this.oz),this.stall.rotation.y=this.yaw}let a=this.local(t.x,t.z),o=this.bar(r.foods-1)+1.9;if(a.f<-3.88&&a.f>-8.1&&Math.abs(a.a)<Math.max(o,5.4)+.3){let e=this.world(a.a,-3.88);t.x=e.x,t.z=e.z,a.f=-3.88}this.invite-=e,this.phase===`run`&&(this.spawn-=e)<0&&this.time>.8&&(this.spawn=r.every*(.8+Math.random()*.4),this.arrive(),this.invite>6&&this.arrive()),this.phase===`run`&&this.time>2&&!this.guests.some(e=>e.st!==`out`)&&(this.spawn=Math.min(this.spawn,.7));let s=-1;if(a.f<-2.6)for(let e=0;e<r.foods;e++)Math.abs(a.a-this.bar(e))<1&&(s=e);if(s!==this.at&&(this.at=s,this.stay=0),s>=0&&this.phase===`run`){let t=this.stay;this.stay+=e,(!t||this.stay>.9)&&this.tray.length<r.tray?(this.stay=.001,this.tray.push(s),this.g.audio.chime(this.tray.length),this.tray.length===1&&this.toast(`Now take it to a guest who asks for it`,`carry`)):t||this.toast(`Your tray is full. Serve a guest, or press Put back.`,`full`)}this.hall.forEach((e,t)=>{e.position.y=1.2+(t===s?.12*Math.abs(Math.sin(i*6)):0),e.rotation.y=i*.5});for(let a=this.guests.length-1;a>=0;a--){let o=this.guests[a],s=this.world(fx[o.seat][0],fx[o.seat][1]),c=Math.hypot(t.x-o.x,t.z-o.z),l=o.st===`in`?[s.x,s.z]:o.st===`out`?o.path:[o.x,o.z],u=l[0]-o.x,d=l[1]-o.z,f=Math.hypot(u,d),p=o.st===`out`&&o.t>0;if(o.speed+=((f>.15&&!p?1.75:0)-o.speed)*_n(6,e),o.st===`out`&&(o.t-=e),f>.1&&o.speed>.05){let t=Math.min(f,o.speed*e);o.x+=u/f*t,o.z+=d/f*t;let r=n.groundAt(o.x,o.z)?.y;r!==void 0&&(o.y+=(r-o.y)*_n(12,e))}else o.st===`in`&&(o.st=`wait`,o.bub.visible=!0,this.g.audio.puff());let m=o.speed>.3?Math.atan2(u,d):Math.atan2(t.x-o.x,t.z-o.z);if(o.head+=aa(m-o.head)*_n(6,e),o.st===`wait`&&this.phase===`run`){o.t-=e;let t=Math.max(0,o.t/o.max);o.ring.uniforms.uP.value=t,t<.3&&this.toast(`A guest has waited long. Look for the red ring.`,`red`);let n=this.tray.indexOf(o.food);if(c<1.9&&n>=0){this.tray.splice(n,1),this.served++,t>.5&&this.quick++,this.score+=100+Math.round(t*100),this.mood=Math.min(100,this.mood+6),this.g.audio.chime(this.served%8+2),this.burst(o.x,o.y+1.7,o.z,this.colours[this.served%5],16,2.6),this.leave(o,!0);let e=r.need-this.served;this.toast(e<=0?`Everyone has eaten!`:t>.5?`So quick! ${e} more to serve`:`Thank you! ${e} more to serve`),e<=0&&this.finish()}else o.t<=0&&(this.missed++,this.mood-=26,this.hurt=.8,this.g.audio.puff(),this.leave(o,!1),this.toast(`A guest left hungry`),this.mood<=0&&(this.mood=0,this.lose()))}let h=o.rig;h&&(h.root.position.set(o.x,o.y,o.z),h.root.rotation.y=o.head,o.speed>.5&&h.gesture===`look`&&h.stop(),h.pose(e,o.speed),h.contact((e,t)=>n.groundAt(e,t)?.y??null)),o.bub.position.set(o.x,o.y+2.35+Math.sin(i*2.4+a)*.04,o.z),o.bub.quaternion.copy(this.g.cam.quaternion),o.bub.scale.setScalar(o.st===`wait`&&o.t/o.max<.3?1+.1*Math.sin(i*12):1),o.st===`out`&&f<.3&&this.phase===`run`&&(h?.dispose(),o.bub.removeFromParent(),o.ring.dispose(),this.guests.splice(a,1))}let c=this.g.avatar.body,l=t.heading,u=this.tray.length>0;this.plate.visible=u,u&&c&&!c.gesture&&(this.g.avatar.root.updateMatrixWorld(!0),c.hold(l));let d=Math.sin(l),f=Math.cos(l);this.plate.position.set(t.x+d*.42,t.y+1.06,t.z+f*.42),this.held.forEach((e,n)=>{let r=this.tray[n];if(e.visible=r!==void 0,r===void 0)return;e.geometry=this.dish[r];let i=(n-(this.tray.length-1)/2)*.22;e.scale.setScalar(1.15),e.position.set(t.x+d*.42+f*i,t.y+1.09,t.z+f*.42-d*i)}),this.lit+=(Math.min(1,this.served/r.need)-this.lit)*_n(2.5,e),this.pan.mat.uniforms.uOn.value=.06+this.lit*1.05+(this.phase!==`run`&&this.phase!==`lost`?.25:0),this.lamp.intensity=this.night*46,this.lan.material.color.setScalar(1+1.5*this.night),this.mat.emissiveIntensity=.02+.1*this.night;for(let t of this.rise)t.m.position.y+=t.v*e,t.m.position.x+=Math.sin(i+t.v*9)*e*.3}finish(){let e=this.world(0,-7.5);this.focus={x:e.x,y:this.y,z:e.z,h:12.5};for(let e of this.guests)e.st!==`out`&&this.leave(e,!0);for(let e=0;e<34;e++){let e=this.world((Math.random()-.5)*24,-9.5-Math.random()*12),t=new P(this.lan.geometry,this.lan.material);t.position.set(e.x,this.y-3-Math.random()*20,e.z),t.scale.setScalar(2.2),this.root.add(t),this.rise.push({m:t,v:1.2+Math.random()*1.6})}this.tray.length=0,this.win(`The pandal is shining. Happy Vesak!`)}camera(){if(this.phase===`run`||this.phase===`lost`){if(!this.set)return;let e=this.g.player,t=this.local(e.x,e.z),n=this.g.cam.aspect<1,r=this.world(t.a*.55,(n?11.5:8.8)+t.f*.3),i=this.world(t.a*.55,-1.6+t.f*.25),a=this.g.cam;this.g.rig.yaw=this.yaw+Math.PI,a.position.set(r.x,this.y+(n?7.2:5.6),r.z),a.lookAt(this.V.set(i.x,this.y+(n?2.9:.9),i.z));return}let e=this.world(Math.sin(this.endT*.22)*5,13),t=B.smootherstep(this.endT,0,4),n=this.g.cam,r=this.from??=n.position.clone();n.position.set(r.x+(e.x-r.x)*t,r.y+(this.y+4.2-r.y)*t,r.z+(e.z-r.z)*t),n.lookAt(this.V.set(this.focus.x,this.y+1.5+t*4.2,this.focus.z))}from=null;state(e){let t=this.level,n=this.phase===`ending`||this.phase===`won`,r=this.guests.filter(e=>e.st===`wait`).sort((e,t)=>e.t-t.t),i=r.find(e=>this.tray.includes(e.food)),a=r[0],o=i??null,s=!i&&a?a.food:-1,c=s>=0?this.world(this.bar(s),-3.6):null,l=o??c,u=[[`Served every guest`,n],[`Nobody left hungry`,n&&this.missed===0],[`Most guests served quickly`,this.quick>=t.need*.7]];return{phase:this.phase,...this.said,meter:{name:`Welcome`,v:this.mood,text:`${Math.round(this.mood)}`},have:Math.min(this.served,t.need),need:t.need,what:`guests served`,note:this.tray.length?`Tray: ${this.tray.map(e=>mx[e]).join(`, `)}`:`Your tray is empty`,goal:o?`Serve ${mx[o.food].toLowerCase()}`:s>=0?`Fetch ${mx[s].toLowerCase()}`:`Guests are coming`,dist:null,bearing:l?this.bearing(l.x,l.z,e):0,goals:u,stars:n?u.filter(e=>e[1]).length:0,score:Math.round(this.score+(n?this.mood*5:0)),marks:[...r.map(e=>({x:e.x,z:e.z,k:`folk`})),{...this.world(0,px),k:`goal`}]}}dispose(){for(let e of this.guests)e.rig?.dispose();this.pan.mat.dispose();for(let e of this.dish)e.dispose();this.g.festive.host(null),super.dispose()}},t5=.5,n5=.92,r5=.2,i5=4.7,a5=new z(`#ffb04a`),o5=()=>{let e=new t1;for(let t=0;t<2;t++)for(let n=0;n<8;n++){let r=(n+t*.5)/8*6.283,i=t?.1:.17;e.add(new nr(.1,8,6),t?`#ffc3d8`:`#ff8db4`,[Math.cos(r)*i,.1+t*.05,Math.sin(r)*i],[0,-r,.75+t*.35],[1.25,.3,.62])}return e.add(new nr(.065,10,8),`#ffd24a`,[0,.15,0]).add(new a(.27,.24,.02,16),`#3f8a4a`,[0,.03,0]),e.geo()},s5=()=>new t1().cyl(.2,.17,.12,`#cfc6b2`,0,0,0,14).cyl(.07,.06,.72,`#d8d0bd`,0,.1,0,12).lathe([[0,0],[.1,.02],[.2,.08],[.22,.12],[.18,.12],[0,.06]],`#a4532f`,0,.8,0,18).geo(),c5=()=>{let e=new t1;for(let t of[-.32,.32])for(let n of[-.22,.22])e.box(.07,1.75,.07,`#7a4a2a`,t,0,n);return e.box(.8,.06,.6,`#8d5a34`,0,.72,0),e.add(new u(1.05,.05,.55),`#a8482e`,[0,1.86,.2],[.5,0,0]).add(new u(1.05,.05,.55),`#a8482e`,[0,1.86,-.2],[-.5,0,0]),e.lathe([[0,0],[.14,0],[.27,.16],[.25,.32],[.12,.42],[.15,.48],[.11,.48],[0,.4]],`#b5623a`,0,.78,0,22).geo()},l5=()=>new t1().lathe([[0,0],[.09,0],[.175,.1],[.165,.2],[.08,.27],[.1,.31],[.085,.31],[.065,.27],[0,.25]],`#b5623a`,0,0,0,24).cyl(.075,.075,.005,`#7fc4dc`,0,.27,0,18).geo(),u5=()=>new t1().lathe([[0,0],[.05,0],[.1,.035],[.12,.07],[.1,.068],[0,.035]],`#a4532f`,0,0,0,18).geo(),d5=class extends pn{level;id=`poya`;band=0;pace=t5;care=100;low=100;hurry=!1;flowers;rests;lamps;gust=0;wait;stage=`walk`;path;tree;bo=new io;built=!1;carry;fl;rs;ls;glow;pools;light=new n(`#ffb468`,0,17,1.4);pillar;leaves;lv=[];M=new D;Q=new _a;E=new mt;S=new q;P=new q;C=new z;dir=0;safe=0;guide;dark;constructor(e,t,n,r){super(e,t,n),this.level=t,this.dark=r,this.fireworks=!1,this.wait=t.every*.7,this.path=new no([...t.route,t.tree]);let i=([e,t])=>({x:e,z:t,y:0,placed:!1,on:!1,k:0});this.flowers=t.flowers.map(i),this.rests=t.rests.map(i),this.tree={x:t.tree[0],y:0,z:t.tree[1]};let a=t.route.at(-1),o=Math.atan2(a[1]-t.tree[1],a[0]-t.tree[0]);this.lamps=Array.from({length:t.lamps},(e,n)=>{let r=o+(n+.5)/t.lamps*6.283;return i([t.tree[0]+Math.cos(r)*i5,t.tree[1]+Math.sin(r)*i5])});let s=new T({vertexColors:!0,roughness:.75,side:2}),c=(e,t,n=s)=>{let r=new ua(e,n,t);return r.frustumCulled=!1,r.castShadow=n===s,this.root.add(r),r};this.fl=c(o5(),this.flowers.length,new T({vertexColors:!0,roughness:.6,emissive:`#ff7fae`,emissiveIntensity:.16,side:2})),this.rs=c(r?s5():c5(),this.rests.length),this.ls=c(s5(),this.lamps.length),this.leaves=c(new pe(.16,.09),70,new H({color:r?`#b9c7a0`:`#7d9a4a`,side:2,transparent:!0,opacity:.85}));for(let e=0;e<70;e++)this.lv.push({p:new q(0,-90,0),s:Math.random()});let l=this.flowers.length+this.rests.length+this.lamps.length+1;this.glow=new pr(l),this.pools=new ua(new pe(2,2).rotateX(-Math.PI/2),as(),l),this.pools.frustumCulled=!1,this.pools.setColorAt(0,this.C.set(0)),this.pools.renderOrder=2,this.root.add(this.glow.mesh,this.pools,this.light),this.carry=new P(r?u5():l5(),s),this.carry.castShadow=!0,this.root.add(this.carry,this.bo),this.pillar=this.beam(`#ffe9b8`,1.3,44),this.guide=this.ring(`#ffe2a0`,.75),this.guide.visible=!1,this.bo.visible=!1,e.festive.host(null,{x:this.tree.x,z:this.tree.z,r:8}),this.toast(r?`Carry the flame to the temple. Walk gently and gather flowers.`:`Carry the water to the Bo tree. Walk gently and gather flowers.`)}reach(e){let t=this.g.world,n=this.path.at(this.path.project(e.x,e.z).s),r=(t.groundAt(n.x,n.z)?.y??e.y)+.8,i=Math.hypot(e.x-n.x,e.z-n.z);if(i<.5)return;let a=t.castFrom(n.x,r,n.z,e.x,r,e.z);if(a>.97&&i<5)return;let o=Math.min(3,Math.max(.6,i*Math.min(a,1)-.9))/i;e.x=n.x+(e.x-n.x)*o,e.z=n.z+(e.z-n.z)*o,e.y=t.groundAt(e.x,e.z)?.y??e.y}build(e){this.built=!0,this.tree.y=e,this.focus={x:this.tree.x,y:e,z:this.tree.z,h:9};let t=new t1,n=`#efe9da`;t.add(new a(3.05,3.2,.34,40,1),`#d9d0bb`,[0,.17,0]).add(new a(2.3,2.3,1,40,1,!0),n,[0,.84,0]).add(new _r(2.3,.07,8,44).rotateX(Math.PI/2),`#e0b640`,[0,1.36,0]).add(new a(2.26,2.26,.9,32),`#6b5236`,[0,.72,0]);for(let e=0;e<18;e++){let n=e/18*6.283;t.box(.13,.95,.1,`#ffffff`,Math.cos(n)*2.34,.36,Math.sin(n)*2.34,-n)}let r=Math.atan2(this.level.route.at(-1)[1]-this.tree.z,this.level.route.at(-1)[0]-this.tree.x);t.box(.7,.75,1.7,n,Math.cos(r)*2.95,.3,Math.sin(r)*2.95,-r).box(.8,.06,1.8,`#e0b640`,Math.cos(r)*2.95,1.05,Math.sin(r)*2.95,-r),this.altar={x:Math.cos(r)*2.95,z:Math.sin(r)*2.95,a:r};let i=new P(t.geo(),this.carry.material);i.castShadow=i.receiveShadow=!0;let o=new ua(m_(2,0).scale(1.5,1.42,1.5),this.g.world.mats.leaves,1);o.setMatrixAt(0,new D().makeTranslation(0,.9,0)),o.castShadow=!0,o.frustumCulled=!1,this.bo.add(i,o);let s=new ua(i3(),new T({vertexColors:!0,side:2,roughness:.85}),40);for(let e=0;e<40;e++){let t=e/40*6.283,n=Math.abs(Math.sin(t*4));s.setMatrixAt(e,this.M.compose(this.P.set(Math.cos(t)*4,3.15+n*.3,Math.sin(t)*4),this.Q.setFromEuler(this.E.set(0,-t+Math.PI/2,0)),this.S.setScalar(.62)))}s.frustumCulled=!1;let c=new t1;for(let e=0;e<8;e++){let t=(e+0)/8*6.283;c.cyl(.035,.03,3.35,`#a98a52`,Math.cos(t)*4,0,Math.sin(t)*4,7)}this.bo.add(s,new P(c.geo(),this.carry.material)),this.bo.position.set(this.tree.x,e,this.tree.z),this.bo.visible=!0}altar={x:0,z:0,a:0};get picked(){return this.flowers.filter(e=>e.on).length}get lit(){return this.lamps.filter(e=>e.on).length}act1(){this.phase===`run`&&(this.hurry=!this.hurry,this.toast(this.hurry?this.dark?`Hurrying. The flame grows weak.`:`Hurrying. The water is spilling.`:`Walking gently`))}tick(e){let t=this.g.player,n=this.g.world,r=this.level,i=J.uTime.value,a=this.phase===`run`,o=this.g.input.held&&a,s=t.speed;this.pace=o?r5:this.hurry?n5:t5;for(let e of[...this.flowers,...this.rests,...this.lamps])if(!e.placed){if(this.lamps.includes(e)){let t=n.groundAt(e.x,e.z);t&&(e.y=t.y,e.placed=!0)}else this.place(e,.3),e.placed&&this.reach(e)}if(!this.built){let e=n.groundAt(this.tree.x,this.tree.z);e&&this.build(e.y)}{let e=t.x-this.tree.x,n=t.z-this.tree.z,r=Math.hypot(e,n)||1;r<3.55&&(t.x=this.tree.x+e/r*3.55,t.z=this.tree.z+n/r*3.55)}if(a){if(this.gust-=e,this.gust<-1&&this.stage===`walk`&&(this.wait-=e)<0){this.wait=r.every*(.75+Math.random()*.5),this.gust=3.3,this.dir=Math.random()*6.28,this.g.audio.gust(),this.toast(this.dark?`The wind is coming. Hold to shield the flame!`:`The pot is swaying. Hold it steady!`);for(let e of this.lv)e.p.set(t.x-Math.sin(this.dir)*(7+e.s*14)+(Math.random()-.5)*16,t.y+.3+Math.random()*3.2,t.z-Math.cos(this.dir)*(7+e.s*14)+(Math.random()-.5)*16)}let n=this.gust>0&&this.gust<2.1;this.care-=e*(.35+(s>3.6?4.2:0)+(n?o?.6:17:o?.5:0)),n&&!o?this.hurt=Math.max(this.hurt,.35):n&&this.gust<.1&&this.safe!==this.wait&&(this.safe=this.wait,this.toast(this.dark?`The flame is safe`:`Not a drop lost`)),this.low=Math.min(this.low,this.care),this.care<=0?(this.care=0,this.lose()):this.care<28&&this.toast(this.dark?`The flame is weak. Find a lamp by the road.`:`Little water is left. Find a pot by the road.`,`low${Math.floor(this.time/30)}`);for(let e of this.flowers)if(e.placed&&!e.on&&Math.hypot(e.x-t.x,e.z-t.z)<1.9){e.on=!0;let t=this.picked;this.g.audio.chime(t),this.burst(e.x,e.y+.4,e.z,this.colours[4],9,1.5),this.toast(t===r.need?`Enough flowers for the altar`:t<r.need?`${r.need-t} more flowers`:`Another flower`)}for(let e of this.rests)e.placed&&!e.on&&Math.hypot(e.x-t.x,e.z-t.z)<2.3&&(e.on=!0,this.care=Math.min(100,this.care+45),this.dark?this.g.audio.chime(2):this.g.audio.pour(),this.toast(this.dark?`You light the lamp, and your flame grows strong`:`You fill the pot from a pin thaliya`));let i=Math.hypot(t.x-this.tree.x,t.z-this.tree.z);if(this.stage===`walk`&&this.built&&i<8&&(this.picked>=r.need?(this.stage=`round`,this.g.audio.templeBell(.8),this.toast(this.dark?`You offer the flowers. Now walk round the tree and light each lamp.`:`You offer the flowers. Now walk round the tree and water it.`)):(this.nag-=e)<0&&(this.nag=6,this.toast(`The altar needs ${r.need-this.picked} more flowers`))),this.stage===`round`){let e=this.lamps.find(e=>!e.on);e&&Math.hypot(e.x-t.x,e.z-t.z)<1.5&&(e.on=!0,this.dark?this.g.audio.chime(this.lit):(this.g.audio.pour(),this.burst(e.x+(this.tree.x-e.x)*.4,e.y+1.2,e.z+(this.tree.z-e.z)*.4,this.colours[3],14,1.6)),this.lit===this.lamps.length&&this.win(this.dark?`The temple is bright. A peaceful Poya to you.`:`The Bo tree is watered. A peaceful Poya to you.`))}}this.draw(e,i,o)}draw(e,t,n){let r=this.g.player,i=this.M,a=this.C,o=this.night,s=r.heading,c=this.g.avatar.body,l=Math.sin(s),u=Math.cos(s),d=0,f=(e,t,n,r,o,s,c,l=1)=>{this.glow.set(d,e,t,n,l,o.r*r,o.g*r*.8,o.b*r*.6),this.pools.setMatrixAt(d,i.makeScale(s,1,s).setPosition(e,c+.06,n)),this.pools.setColorAt(d,a.copy(o).multiplyScalar(r*.33)),d++};c&&(!c.gesture||this.phase===`run`)&&(this.g.avatar.root.updateMatrixWorld(!0),c.hold(s,n?1.25:1));let p=this.phase===`ending`||this.phase===`won`,m=this.dark?0:Math.max(0,this.gust)*(n?.03:.16)*Math.sin(t*9);this.carry.visible=!p,this.carry.position.set(r.x+l*.36,r.y+(this.dark?1.13:.98),r.z+u*.36),this.carry.rotation.set(m,s,m*.7),this.flowers.forEach((e,n)=>{let r=e.placed&&!e.on?1.35:0;if(this.fl.setMatrixAt(n,i.compose(this.P.set(e.x,e.y+.05+Math.sin(t*2+n)*.02,e.z),this.Q.setFromEuler(this.E.set(0,t*.4+n,0)),this.S.setScalar(r))),e.on&&this.stage===`round`){let e=n%6,t=Math.floor(n/6),r=this.altar,a=(e-2.5)*.27,o=(t-.5)*.3;this.fl.setMatrixAt(n,i.compose(this.P.set(this.tree.x+r.x-Math.sin(r.a)*a+Math.cos(r.a)*o,this.tree.y+1.1,this.tree.z+r.z+Math.cos(r.a)*a+Math.sin(r.a)*o),this.Q.identity(),this.S.setScalar(.75)))}f(e.x,r?e.y+.3:-90,e.z,.22+.3*o,this.colours[4],r?1.7:0,e.y,1.1)}),this.fl.instanceMatrix.needsUpdate=!0;let h=(n,r,a,o,s)=>{r.k+=(+!!r.on-r.k)*_n(4,e),n.setMatrixAt(a,i.compose(this.P.set(r.x,r.placed?r.y:-90,r.z),this.Q.setFromEuler(this.E.set(0,o,0)),this.S.setScalar(1)));let c=.88+.12*Math.sin(t*11+a*3)*Math.sin(t*6.1+a);f(r.x,r.placed?r.y+1:-90,r.z,s?(.12+r.k)*c:0,a5,s?.8+r.k*3:0,r.y,1.1+r.k)};this.rests.forEach((e,t)=>{let n=this.path.at(this.path.project(e.x,e.z).s);h(this.rs,e,t,Math.atan2(n.x-e.x,n.z-e.z),this.dark)}),this.lamps.forEach((e,t)=>h(this.ls,e,t,0,this.dark)),this.rs.instanceMatrix.needsUpdate=this.ls.instanceMatrix.needsUpdate=!0;let g=this.dark&&!p&&this.phase!==`lost`?(.35+.65*this.care/100)*(.9+.1*Math.sin(t*13)*Math.sin(t*7))*(this.gust>0&&this.gust<2.1&&!n?.55+.3*Math.sin(t*31):1):0;f(r.x+l*.36,r.y+1.27,r.z+u*.36,g*1.15,a5,3.4*g,r.y,.5+.5*g),this.light.position.set(r.x-l*.9+u*.4,r.y+2.3,r.z-u*.9-l*.4),this.light.intensity=g*15,p&&this.dark&&(this.light.position.set(this.tree.x+Math.cos(this.altar.a)*4,this.tree.y+3,this.tree.z+Math.sin(this.altar.a)*4),this.light.intensity=45,this.light.distance=24),this.pools.instanceMatrix.needsUpdate=this.pools.instanceColor.needsUpdate=!0,this.glow.flush(this.g.renderer.domElement.height);let _=this.gust>0;this.leaves.visible=_,_&&(this.lv.forEach((n,r)=>{n.p.x+=Math.sin(this.dir)*e*(8+n.s*4),n.p.z+=Math.cos(this.dir)*e*(8+n.s*4),n.p.y+=Math.sin(t*4+r)*e*.9,this.leaves.setMatrixAt(r,i.compose(n.p,this.Q.setFromEuler(this.E.set(t*5+r,t*3+r*2,r)),this.S.setScalar(1)))}),this.leaves.instanceMatrix.needsUpdate=!0);let v=this.lamps.find(e=>!e.on);this.guide.visible=this.phase===`run`&&this.stage===`round`&&!!v,v&&(this.guide.position.set(v.x,v.y+.1,v.z),this.guide.scale.setScalar(1+.12*Math.sin(t*5))),this.pillar.visible=this.phase===`run`&&this.stage===`walk`,this.pillar.position.set(this.tree.x,this.tree.y,this.tree.z),this.pillar.material.uniforms.uA.value=this.dark?.16:.34}state(e){let t=this.level,n=this.g.player,r=this.phase===`ending`||this.phase===`won`,i=this.path.project(n.x,n.z),a=this.path.total-i.s+i.d,o=this.stage===`round`,s=o?this.lamps.find(e=>!e.on):null,c=!o&&this.picked<t.need&&a<14?this.flowers.filter(e=>!e.on).sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z))[0]:null,l=s??c??this.path.at(i.s+9),u=this.picked,d=[[this.dark?`Lit the temple lamps`:`Watered the Bo tree`,r],[this.dark?`Kept the flame above 40`:`Kept the pot above 40`,this.low>=40],[`Gathered every flower`,u===this.flowers.length]];return{phase:this.phase,...this.said,meter:{name:this.dark?`Flame`:`Water`,v:Math.max(0,this.care),text:`${Math.ceil(this.care)}`},have:o?this.lit:u,need:o?this.lamps.length:t.need,what:o?this.dark?`lamps lit`:`places watered`:`flowers`,note:this.hurry?`Hurrying`:`Walking gently, ${uo(this.time)}`,goal:c?`Next flower`:o?`Round the tree`:t.name,dist:o?null:c?Math.hypot(c.x-n.x,c.z-n.z):a,bearing:this.bearing(l.x,l.z,e),goals:d,stars:r?d.filter(e=>e[1]).length:0,score:Math.round(u*100+this.lit*80+this.care*6+this.low*4),marks:[...this.flowers.filter(e=>!e.on).map(e=>({x:e.x,z:e.z,k:`folk`})),...this.rests.map(e=>({x:e.x,z:e.z,k:e.on?`lit`:`lamp`})),{x:this.tree.x,z:this.tree.z,k:`goal`}]}}dispose(){this.g.festive.host(null),super.dispose()}},f5={clear:{cloud:.34,fog:16e-5,rain:0},cloudy:{cloud:.8,fog:26e-5,rain:0},rain:{cloud:1,fog:.0011,rain:1},haze:{cloud:.5,fog:8e-4,rain:0}},p5=class{host;settings;ev;renderer;scene=new ra;cam=new U(62,1,.2,16e3);sky=new g0;world;player;rig;input;avatar;crowd;walkers;lib;festive;round=null;power=1;audio=new r8;sun=new O(`#fff`,3);hemi=new mi(`#fff`,`#888`,1);q;raf=0;last=0;acc=0;hudT=0;fps=60;slow=0;dpr=1;pmrem;env=null;envKey=``;post=null;rain;wx={...f5.clear};hour;grass=null;missing=1;slowT=0;paused=!0;lost=!1;constructor(e,t,n,r){this.host=e,this.settings=t,this.ev=n;let i=this.q=sn[t.quality];this.hour=t.hour,this.wx={...f5[t.weather]};let a=this.renderer=new t_({antialias:i.antialias&&!i.fx,powerPreference:`high-performance`});if(a.toneMapping=4,a.toneMappingExposure=.82,a.shadowMap.enabled=i.shadow>0,a.shadowMap.type=1,this.post=i.fx?new uv(a,{...i.fx}):null,this.dpr=Math.min(i.dpr,devicePixelRatio||1),a.setPixelRatio(this.dpr),e.appendChild(a.domElement),a.domElement.tabIndex=0,a.domElement.setAttribute(`aria-label`,`3D view`),a.domElement.style.cssText=`display:block;width:100%;height:100%;touch-action:none;outline:none`,a.domElement.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost||(this.lost=!0,this.ev.error(`The graphics device was reset. Reload the page to continue.`))}),this.pmrem=new al(a),this.world=new d0(i,this.sky,r),this.scene.add(this.sky.mesh,this.world.root,this.sun,this.sun.target,this.hemi),i.shadow){let e=this.sun.shadow;this.sun.castShadow=!0,e.mapSize.set(i.shadow,i.shadow),e.bias=-7e-5,e.normalBias=.07;let t=e.camera,n=i.shadow>2048?120:i.shadow>1024?75:38;t.left=t.bottom=-n,t.right=t.top=n,t.near=1,t.far=900}this.scene.fog=new to(`#fff`,2e-4),this.player=new pb(this.world),this.rig=new mb(this.cam,this.world),this.input=new hb(a.domElement),this.input.onAction=e=>{this.round&&(e===`call`||e===`wave`)?this.round.act1():this.round&&e===`interact`?this.round.act2():this.round&&e!==`menu`&&e!==`map`||(e===`call`?this.emote(`wave`):e===`camera`?this.toggleCamera():e===`wave`||e===`photo`||e===`dance`||e===`phone`?this.emote(e):this.ev.action(e))},this.lib=new d3(r),this.avatar=new fv(this.lib),this.crowd=new h6(this.lib,this.world,i.people),this.walkers=new ob(this.lib,this.world,...i.walkers),this.festive=new l8(this,r,t.quality),this.scene.add(this.avatar.root,this.crowd.root,this.walkers.root,this.festive.root),this.makeRain(),addEventListener(`resize`,this.resize),this.resize()}draw(e,t){let n=this.sky.light;t.updateMatrixWorld(),J.uSunC.value.copy(n.sunColor).multiplyScalar(n.sunPower*(1-.85*n.night)),J.uSunV.value.copy(n.sun).transformDirection(t.matrixWorldInverse),this.post?this.post.render(e,t,{light:n,exposure:this.renderer.toneMappingExposure,wet:this.wx.rain,glow:this.sky.glow,dens:this.wx.fog*1.6+35e-5},J.uTime.value%100):this.renderer.render(e,t)}ease(){let e=this.post?.fx;e?.mirror?e.mirror=!1:e?.ao?e.ao=!1:e?.rays?e.rays=!1:this.q.fx&&this.sun.castShadow&&this.settings.quality===`low`?this.sun.castShadow=!1:this.dpr>.6&&(this.dpr=Math.max(.6,this.dpr*.82),this.renderer.setPixelRatio(this.dpr),this.resize())}resize=()=>{let e=this.host.clientWidth||innerWidth,t=this.host.clientHeight||innerHeight;this.renderer.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()};makeRain(){let e=2600,t=new Float32Array(e*6),n=new Float32Array(e*2);for(let r=0;r<e;r++){let e=Math.random()*40,i=Math.random()*24,a=Math.random()*40;t.set([e,i,a,e,i,a],r*6),n[r*2+1]=1}let r=new li;r.setAttribute(`position`,new L(t,3)),r.setAttribute(`e`,new L(n,1)),this.rain=new nt(r,new eo({transparent:!0,depthWrite:!1,uniforms:{uTime:J.uTime,uC:{value:new q},uCol:{value:new z}},vertexShader:`attribute float e; uniform float uTime; uniform vec3 uC; void main(){ vec3 b=vec3(40.,24.,40.); vec3 q=position-vec3(uTime*2.,uTime*17.,0.); q=mod(q-uC,b)-b*.5+uC; q+=e*vec3(.06,.62,0.); gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`,fragmentShader:`uniform vec3 uCol; void main(){ gl_FragColor=vec4(uCol,.33); }`})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.scene.add(this.rain)}async load(e,t,n){let r=this.avatar.wear(this.settings.person);await this.world.load(e,n),await r,this.q.grass&&(this.grass=new h5(this.q.grass,this.world),this.scene.add(this.grass.mesh)),t&&await this.goTo(t.x,t.z,t.yaw,n),t?.pitch&&(this.rig.pitch=t.pitch),this.season(),this.applyTime(!0)}season(){let e=er(this.settings.season);this.festive.set(e),this.audio.carols=e===`christmas`,this.sky.moon(e===`everyday`?0:1)}bound=null;async goTo(e,t,n,r=()=>{},i=0,a){let o=this.bound={x:e,z:t};try{await this.jump(e,t,n,r,i,a)}finally{this.bound===o&&(this.bound=null)}}async jump(e,t,n,r,i,a){this.jumpId++;let o=this.jumpId,s=performance.now(),c=-1;for(;this.missing=this.world.update(e,t),c<0&&(c=Math.max(1,this.missing)),r(.35+.63*(1-this.missing/c),`Building the streets around you`),!(!this.missing||this.world.loadedAt(e,t)&&performance.now()-s>25e3);){if(performance.now()-s>45e3)throw Error(`The map tiles did not arrive. Check your connection and try again.`);if(await new Promise(e=>setTimeout(e,12)),o!==this.jumpId)return}let l=this.world.groundAt(e,t),u={x:e,z:t},d=!l||this.world.indoors(e,t)||this.world.resolve(u,.5,l.y,l.y+1.8),f=(i||d?a&&this.world.freeSpot(e,t,i,-Math.PI/2,a)||this.world.freeSpot(e,t,i,-Math.PI/2):{x:e,z:t,y:l.y})??{x:u.x,z:u.z,y:l?.y??2};this.player.place(f.x,f.z,f.y);let p=n??Math.atan2(e-f.x,t-f.z);this.player.heading=this.rig.yaw=p,this.rig.pitch=.04,this.rig.snap(),this.grass?.reset(),this.crowd.clear(),this.walkers.reset()}jumpId=0;travel(e,t){let n=Object.values(e.footprints)[0],r=n?Math.hypot(n.obb[2],n.obb[3])+(e.height_m??8)*((e.height_m??0)>20?.5:.18)+6:2;return this.goTo(e.x,e.z,n?null:0,t,r,n&&{y:e.y+(e.height_m??10)*((e.height_m??0)>60?.4:.8),r:Math.min(r*.55,Math.hypot(n.obb[2],n.obb[3])*1.1),max:Math.max(r+40,m5(e))}).then(()=>{e.height_m&&e.height_m>60&&(this.rig.pitch=.5)})}emote(e){this.player.grounded&&this.player.speed<.3&&(this.rig.first&&this.toggleCamera(),this.avatar.emote(e))}plain=null;staged(e,t,n){return{...e,season:n.season,hour:t.game===`lantern`?21.2:n.hour,cycle:!1,weather:t.weather,people:!1}}make(e){let t=this.settings,n=t.quality!==`low`,r=fo(t.hour),i=e.game??pa(er(t.season),t.hour);return i===`santa`?new lx(this,e,n,r):i===`dansala`?new e5(this,e,n):i===`poya`?new d5(this,e,n,r):i===`taxi`?new ux(this,e,n):new h8(this,e,{low:11,medium:16,high:20}[t.quality],n)}async begin(e,t){this.finish(),this.plain=this.settings;let n=e.site,r=e.game===`lantern`,i=e.game===`santa`||e.game===`taxi`,[a,o]=e.route;if(n){let[e,t,r]=n;a=[e,t],o=[e-Math.sin(r),t-Math.cos(r)]}await this.goTo(a[0],a[1],Math.atan2(o[0]-a[0],o[1]-a[1]),t),this.settings=this.staged(this.plain,e,this.plain),this.season(),this.crowd.root.visible=!1,this.rig.first&&this.toggleCamera(),this.rig.pitch=n?-.42:i?this.cam.aspect<1?-.36:-.24:r?-.27:-.2,this.rig.dist=n?9:i?this.cam.aspect<1?9.5:6.4:r?6:5,this.rig.snap(),this.hour=this.settings.hour,this.wx={...f5[e.weather]},this.power=+!r,this.round=this.make(e),this.scene.add(this.round.root),this.applyTime(!0),this.ev.play?.(this.round.state(this.rig.yaw))}finish(){this.round&&(this.round.dispose(),this.round=null,this.power=1,this.player.boost=1,this.rig.dist=4.4,this.plain&&=(this.settings=this.plain,null),this.season(),this.hour=this.settings.hour,this.crowd.root.visible=this.settings.people,this.audio.rhythm(0,0),this.input.setEnabled(!this.paused),this.applyTime(!0))}toggleCamera(){this.rig.first=!this.rig.first,this.avatar.root.visible=!this.rig.first,this.rig.snap()}start(){if(this.raf)return;this.last=performance.now();let e=t=>{this.raf=requestAnimationFrame(e),this.frame(t)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf),this.raf=0}setPaused(e){this.paused=e,this.input.setEnabled(!e),e?this.audio.volume(this.settings.sound?this.settings.volume*.25:0):(this.settings.sound&&this.audio.start(),this.audio.volume(this.settings.sound?this.settings.volume:0),this.renderer.domElement.focus({preventScroll:!0}))}apply(e){let t=this.settings;this.round&&(this.plain=e,e=this.staged(e,this.round.level,t)),this.settings=e,e.season!==t.season&&(this.season(),this.applyTime(!0)),e.hour!==t.hour&&(this.hour=e.hour,this.applyTime(!0)),e.person!==t.person&&this.avatar.wear(e.person).catch(()=>this.ev.error(`That character did not load. Check your connection and try again.`)),this.crowd.root.visible=e.people&&!this.round,e.sound&&!t.sound&&this.audio.start(),this.audio.volume(e.sound?e.volume:0)}applyTime(e=!1){let t=this.sky.light,n=this.scene.fog;this.sky.set(this.hour,this.wx.cloud,this.wx.fog),n.color.copy(t.horizon),n.density=this.wx.fog,this.sun.color.copy(t.sunColor),this.sun.intensity=t.sunPower,this.hemi.color.copy(t.hemiSky),this.hemi.groundColor.copy(t.hemiGround),this.festive.season===`poya`&&(this.sun.intensity*=1+.9*t.night),this.hemi.intensity=t.hemiPower*(.8+.75*t.night)*(.5+.5*this.power)*(this.festive.season===`everyday`?1:1+.15*t.night*this.power),J.uWet.value=this.wx.rain,this.world.setNight(t.night*this.power),this.rain.visible=this.wx.rain>.05,this.rain.material.uniforms.uCol.value.copy(t.horizon).lerp(new z(`#dfe8ee`),.4*(1-t.night)),this.scene.environmentIntensity=.42-.12*t.night;let r=`${Math.round(this.hour*5)}_${Math.round(this.wx.cloud*6)}`;if(e||r!==this.envKey){this.envKey=r;let e=new ra,t=this.sky.mesh.clone();e.add(t);let n=this.pmrem.fromScene(e,0,.1,10);this.scene.environment=n.texture,this.env?.dispose(),this.env=n}}frame(e){if(this.lost)return;let t=Math.min(.1,(e-this.last)/1e3);if(this.last=e,t<=0)return;this.fps+=(1/t-this.fps)*.05,J.uTime.value+=t;let n=this.settings,r=this.input,i=this.player;if(r.poll(),!this.paused){this.rig.look(r.lookX,r.lookY,n.sensitivity,n.invertY),r.zoom&&this.rig.zoom(r.zoom),this.round&&(i.boost=this.round.pace,r.run=!0,this.round.id!==`lantern`&&r.takeJump()&&this.round.drives&&this.round.act2(),this.round.phase!==`run`&&(r.move.x=r.move.y=0,r.takeJump()));let e=r.takeJump();this.acc=Math.min(.12,this.acc+t);let a=1/60;for(;this.acc>=a;){let t=this.round;t?.steer?t.steer(a,r.move):i.step(a,{x:-r.move.x,y:r.move.y,run:r.run,jump:e},this.rig.yaw),e=!1,this.acc-=a}}r.lookX=r.lookY=r.zoom=0;let a=this.paused?0:i.speed,o=Math.atan2(Math.sin(this.rig.yaw-i.heading),Math.cos(this.rig.yaw-i.heading));if(this.avatar.root.position.set(i.x,i.y,i.z),this.avatar.root.rotation.y=i.heading,this.avatar.update({speed:this.round?.drives?0:a,grounded:i.grounded,vy:i.vy,dt:t,turn:o,pitch:this.rig.pitch,heading:i.heading,ground:(e,t)=>this.world.groundAt(e,t)?.y??null}),this.avatar.stepped&&!this.round?.drives&&this.audio.step(i.surface,a>3),this.rig.update(i,t,a,n.fov),this.round){if(!this.paused){let e=this.power;this.round.update(t),e!==this.power&&this.applyTime()}this.round.camera(),this.audio.rhythm(this.paused||this.round.phase===`lost`?0:this.round.band,t),this.paused&&this.round.drives&&this.audio.engine(null)}!this.paused&&n.people&&this.crowd.update(t,i.x,i.z,i.y,this.cam,this.avatar.emoting===`wave`);let s=(this.plain??n).people;if(!this.paused&&s){this.walkers.root.visible=this.round?.id!==`lantern`;let e=this.round&&this.round.level.site;this.walkers.clear=e?{x:e[0],z:e[1],r:13}:null,this.walkers.update(t,i.x,i.z,this.round?.drives?a:Math.min(a,3),this.cam)}else s||(this.walkers.root.visible=!1);this.paused||(this.festive.update(t),this.round||this.audio.carol(t,.75));let c=f5[n.weather],l=1-Math.exp(-.7*t),u=Math.abs(c.cloud-this.wx.cloud)+Math.abs(c.rain-this.wx.rain)>.004;u&&(this.wx.cloud+=(c.cloud-this.wx.cloud)*l,this.wx.fog+=(c.fog-this.wx.fog)*l,this.wx.rain+=(c.rain-this.wx.rain)*l),n.cycle&&!this.paused&&(this.hour=(this.hour+t/60)%24),(u||n.cycle&&!this.paused)&&this.applyTime();let d=this.sky.light;if(this.sun.target.position.set(Math.round(i.x/2)*2,i.y,Math.round(i.z/2)*2),this.sun.position.copy(this.sun.target.position).addScaledVector(d.sun,420),this.rain.material.uniforms.uC.value.copy(this.cam.position),(this.slowT+=t)>.22){this.slowT=0,this.missing=this.world.update(this.bound?.x??i.x,this.bound?.z??i.z),this.world.setNight(d.night*this.power),this.crowd.setTime(d.night,this.wx.rain),this.walkers.setTime(d.night,this.wx.rain),this.grass?.update(i.x,i.z);let e=i.x<0?.5:.06,t=i.surface===`grass`||i.surface===`path`,n=0;for(let e of[15,45,100,190])for(let t=0;t<6;t++){let r=i.x+Math.cos(t*1.05)*e,a=i.z+Math.sin(t*1.05)*e;this.world.loadedAt(r,a)&&!this.world.groundAt(r,a)&&(n=Math.max(n,1-e/220))}this.audio.set(`sea`,n*e),this.audio.set(`city`,.3*(1-d.night*.6)),this.audio.set(`wind`,.12+n*.1),this.audio.set(`rain`,this.wx.rain*.5),this.audio.birds(.22,(1-d.night)*(1-this.wx.rain)*(t?1.2:.45)),!document.hidden&&!this.paused&&(this.fps<26?(this.slow+=this.fps<17?2.5:1)>14&&(this.ease(),this.slow=0):this.slow=0)}(this.hudT+=t)>.1&&(this.hudT=0,this.emit()),this.draw(this.scene,this.cam)}emit(){this.round&&this.ev.play?.(this.round.state(this.rig.yaw));let e=this.player,t=i8(this.world.manifest.origin,e.x,e.z),n=null,r=1/0;for(let t of this.world.manifest.landmarks){let i=Math.hypot(t.x-e.x,t.z-e.z);i<m5(t)&&i<r&&(r=i,n=t)}this.ev.hud({x:e.x,z:e.z,yaw:this.rig.yaw,heading:e.heading,...t,street:this.world.streetAt(e.x,e.z),near:n,dist:r,first:this.rig.first,fps:this.fps,hour:this.hour,streaming:this.missing>0})}snapshot(e,t=640,n=360){let r=new U(42,t/n,.5,16e3),i=e.height_m??10,a=Object.values(e.footprints)[0],o=Math.max(a?Math.max(a.obb[2],a.obb[3])*2.6:90,i*1.35),s=Math.atan2(this.player.z-e.z,this.player.x-e.x),c=e.y+i*.46,l=e.y+Math.max(9,i*.42),u=1-(a?Math.max(a.obb[2],a.obb[3])*1.5:5)/o,d=s;for(let t=0;t<16;t++){let n=s+(t%2?1:-1)*Math.ceil(t/2)*Math.PI/8,r=e.x+Math.cos(n)*o,i=e.z+Math.sin(n)*o;if(this.world.castFrom(r,l,i,e.x,c,e.z)>u){d=n;break}}r.position.set(e.x+Math.cos(d)*o,l,e.z+Math.sin(d)*o),r.lookAt(e.x,c,e.z);let f=this.renderer.getPixelRatio(),p=this.avatar.root.visible;this.renderer.setPixelRatio(1),this.renderer.setSize(t,n,!1),this.avatar.root.visible=!1;let m=this.crowd.root.visible,h=this.walkers.root.visible;this.crowd.root.visible=this.walkers.root.visible=!1,this.draw(this.scene,r),this.crowd.root.visible=m,this.walkers.root.visible=h;let g=this.renderer.domElement.toDataURL(`image/jpeg`,.86);return this.avatar.root.visible=p,this.renderer.setPixelRatio(f),this.resize(),this.draw(this.scene,this.cam),g}still(e,t){let n=this.cam,r=n.aspect,i=n.fov,a=this.renderer.getPixelRatio();this.renderer.setPixelRatio(1),this.renderer.setSize(e,t,!1),n.aspect=e/t,e<t&&(n.fov=Math.min(82,i*1.18)),n.updateProjectionMatrix(),this.festive.update(0),this.draw(this.scene,n);let o=document.createElement(`canvas`);return o.width=e,o.height=t,o.getContext(`2d`).drawImage(this.renderer.domElement,0,0),n.aspect=r,n.fov=i,this.renderer.setPixelRatio(a),this.resize(),this.draw(this.scene,n),o}dispose(){this.jumpId++,this.round?.dispose(),this.round=null,this.festive.dispose(),cancelAnimationFrame(this.raf),removeEventListener(`resize`,this.resize),this.input.dispose(),this.audio.dispose(),this.crowd.dispose(),this.walkers.dispose(),this.avatar.dispose(),this.lib.dispose(),this.world.dispose(),this.env?.dispose(),this.pmrem.dispose(),this.post?.dispose(),this.lost=!0,this.renderer.dispose(),this.renderer.domElement.remove(),this.renderer.forceContextLoss()}},m5=e=>e.radius+25+((e.height_m??0)>60?e.height_m*.6:0),h5=class{per;w;mesh;n=22;s=2.2;cells;M=new D;constructor(e,t){this.per=e,this.w=t;let n=new T({vertexColors:!0,side:2,roughness:.9});this.mesh=new ua(h_(),n,this.n*this.n*e),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.cells=Array(this.n*this.n).fill(``)}reset(){this.cells.fill(``)}update(e,t){let{n,s:r,per:i}=this,a=Math.floor(e/r),o=Math.floor(t/r),s=!1;for(let e=0;e<n;e++)for(let t=0;t<n;t++){let c=a-n/2+e,l=o-n/2+t,u=(c%n+n)%n*n+(l%n+n)%n,d=`${c},${l}`;if(this.cells[u]!==d){this.cells[u]=d,s=!0;for(let e=0;e<i;e++){let t=Math.sin(c*127.1+l*311.7+e*74.7)*43758.5453,n=t-Math.floor(t),a=t*7.13%1,o=(c+n)*r,s=(l+Math.abs(a))*r,d=this.w.groundAt(o,s),f=d&&d.cls===`grass`,p=f?.8+n*.6:0;this.M.makeRotationY(n*6.28).scale(new q(p,p,p)).setPosition(o,f?d.y:-50,s),this.mesh.setMatrixAt(u*i+e,this.M)}}}s&&(this.mesh.instanceMatrix.needsUpdate=!0)}},$=fe(),g5={lamp:[`#ffb020`,7],lit:[`#fff3c4`,5],folk:[`#19b89a`,7],shadow:[`#5a35d6`,9],goal:[`#e63e6d`,12]},_5=new Map;function e7(e){let[t,n]=Y.useState(_5.get(e)??null);return Y.useEffect(()=>{if(t)return;let r=new Image;r.src=`./world/${e}/minimap.webp`,r.onload=()=>{_5.set(e,r),n(r)}},[e,t]),t}function t7({m:e,hud:t,onOpen:n,size:r,marks:i}){let a=Y.useRef(null),o=e7(e.id);return Y.useEffect(()=>{let n=a.current;if(!n||!o)return;let s=Math.min(2,devicePixelRatio||1),c=r*s;n.width!==c&&(n.width=n.height=c);let l=n.getContext(`2d`),u=e.nx*e.tile,d=o.width/u,f=c/2/190,p=t.yaw+Math.PI;l.save(),l.fillStyle=`#5fa8b8`,l.fillRect(0,0,c,c),l.translate(c/2,c/2),l.rotate(p),l.scale(f,f);let m=275.5,h=t.x-e.x0-m,g=t.z-e.z0-m;l.drawImage(o,h*d,g*d,2*m*d,2*m*d,-275.5,-275.5,2*m,2*m);for(let e of i??[]){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);if(i>177){if(e.k!==`goal`)continue;n*=177/i,r*=177/i}l.fillStyle=g5[e.k][0],l.strokeStyle=e.k===`shadow`?`#fff`:`#10262b`,l.lineWidth=2,l.beginPath(),l.arc(n,r,g5[e.k][1],0,7),l.fill(),l.stroke()}if(!i)for(let n of e.landmarks){let e=n.x-t.x,r=n.z-t.z,i=Math.hypot(e,r);if(i>1500)continue;let a=i>177;a&&(e*=177/i,r*=177/i),l.fillStyle=`#e63e6d`,l.strokeStyle=`#fff`,l.lineWidth=2.5,l.beginPath(),l.arc(e,r,a?7:10,0,7),l.fill(),l.stroke()}l.restore(),l.save(),l.translate(c/2,c/2);let _=Math.sin(p)*(c/2-11*s),v=-Math.cos(p)*(c/2-11*s);l.fillStyle=`#10262b`,l.beginPath(),l.arc(_,v,9*s,0,7),l.fill(),l.fillStyle=`#fbf1dc`,l.font=`700 ${12*s}px "Anek Latin Variable",sans-serif`,l.textAlign=`center`,l.textBaseline=`middle`,l.fillText(`N`,_,v+s*.6),l.rotate(t.yaw-t.heading),l.fillStyle=`#10262b`,l.strokeStyle=`#fff`,l.lineWidth=2*s,l.beginPath(),l.moveTo(0,-10*s),l.lineTo(7*s,8*s),l.lineTo(0,4*s),l.lineTo(-7*s,8*s),l.closePath(),l.fill(),l.stroke(),l.restore()},[t,o,e,r,i]),$.jsx(`button`,{onClick:n,"aria-label":`Open the map`,className:`pointer-events-auto block overflow-hidden rounded-full border-[3px] border-sand/90 shadow-lg`,style:{width:r,height:r},children:$.jsx(`canvas`,{ref:a,style:{width:`100%`,height:`100%`}})})}function n7({m:e,hud:t,onTravel:n}){let r=e.nx*e.tile,i=e.nz*e.tile,a=(t,n)=>({left:`${(t-e.x0)/r*100}%`,top:`${(n-e.z0)/i*100}%`});return $.jsxs(`div`,{children:[$.jsx(`h2`,{className:`font-display text-3xl`,children:`Map and travel`}),$.jsx(`p`,{className:`mt-1 mb-4 text-sand/80`,children:`Pick a landmark to go straight there.`}),$.jsxs(`div`,{className:`grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]`,children:[$.jsxs(`div`,{className:`relative self-start overflow-hidden rounded-xl`,children:[$.jsx(`img`,{src:`./world/${e.id}/minimap.webp`,alt:`Map of the playable area of ${e.id}`,className:`block w-full`,draggable:!1}),e.landmarks.map((e,t)=>$.jsx(`button`,{title:e.name,"aria-label":`Travel to ${e.name}`,onClick:()=>n(e),className:`absolute grid h-7 w-7 -translate-1/2 place-items-center rounded-full border-2 border-white bg-[#c72655] text-[13px] font-bold text-white hover:z-10 hover:scale-125`,style:a(e.x,e.z),children:t+1},e.id)),t&&$.jsx(`span`,{className:`pointer-events-none absolute h-4 w-4 -translate-1/2 rounded-full border-[3px] border-white bg-ink`,style:a(t.x,t.z)})]}),$.jsx(`ol`,{className:`space-y-1.5`,children:e.landmarks.map((e,r)=>$.jsx(`li`,{children:$.jsxs(`button`,{className:`flex min-h-11 w-full items-center gap-3 rounded-lg bg-sand/8 px-3 py-1.5 text-left hover:bg-sand/18`,onClick:()=>n(e),children:[$.jsx(`span`,{className:`grid h-6 w-6 flex-none place-items-center rounded-full bg-[#c72655] text-[13px] font-bold`,children:r+1}),$.jsx(`span`,{className:`flex-1 leading-tight`,children:e.name}),$.jsx(`span`,{className:`text-[14px] text-dune tabular-nums`,children:t?`${(Math.hypot(e.x-t.x,e.z-t.z)/1e3).toFixed(1)} km`:``})]})},e.id))})]})]})}var r7=e=>`${String(Math.floor(e)).padStart(2,`0`)}:${String(Math.floor(e%1*60)).padStart(2,`0`)}`;function i7({label:e,v:t,opts:n,on:r}){return $.jsxs(`fieldset`,{children:[$.jsx(`legend`,{className:`mb-1.5 font-semibold`,children:e}),$.jsx(`div`,{className:`flex flex-wrap gap-2`,children:n.map(([e,n])=>$.jsx(`button`,{className:`pick`,"aria-pressed":t===e,onClick:()=>r(e),children:n},e))})]})}function a7(e){let{settings:t,onSettings:n}=e,[r,i]=Y.useState(!1);return $.jsxs(`div`,{className:`pointer-events-auto absolute inset-0 z-20 flex flex-col bg-deep/60 sm:flex-row`,role:`dialog`,"aria-modal":`true`,"aria-label":`Pause menu`,children:[$.jsxs(`nav`,{className:`flex flex-none flex-col gap-1.5 bg-sea p-4 sm:w-64 sm:p-6`,children:[$.jsx(`p`,{className:`hidden font-display text-4xl leading-none font-semibold sm:mb-4 sm:block`,children:e.city}),$.jsx(`button`,{autoFocus:!0,className:`btn btn-main text-left`,onClick:e.onResume,children:`Resume`}),$.jsx(`div`,{className:`rail flex gap-1.5 overflow-x-auto sm:mt-3 sm:flex-col`,children:[[`map`,`Map and travel`],[`saved`,`Saved places`],[`settings`,`Settings`],[`character`,`Character`],[`controls`,`Controls`],[`about`,`What is real here`]].map(([t,n])=>$.jsx(`button`,{"aria-current":e.tab===t,className:`min-h-11 flex-none rounded-lg px-3.5 text-left ${e.tab===t?`bg-sand font-semibold text-ink`:`hover:bg-sand/12`}`,onClick:()=>e.setTab(t),children:n},t))}),$.jsx(`button`,{className:`btn btn-soft mt-1 text-left sm:mt-auto`,onClick:e.onExit,children:`Leave for city selection`})]}),$.jsx(`section`,{className:`scroll min-h-0 flex-1 bg-sea/92 p-5 sm:p-8 sm:pl-9`,children:$.jsxs(`div`,{className:`mx-auto max-w-4xl`,children:[e.tab===`map`&&$.jsx(n7,{m:e.m,hud:e.hud,onTravel:e.onTravel}),e.tab===`saved`&&$.jsxs(`div`,{children:[$.jsx(`h2`,{className:`font-display text-3xl`,children:`Saved places`}),$.jsx(`p`,{className:`mt-1 mb-4 text-sand/80`,children:`Kept in this browser.`}),$.jsx(`button`,{className:`btn btn-main`,disabled:r,onClick:()=>{e.onSave(),i(!0)},children:r?`Saved`:`Save where I am standing`}),$.jsx(`ul`,{className:`mt-5 max-w-xl space-y-2`,children:e.progress.saved_locations.map(t=>$.jsxs(`li`,{className:`flex items-center gap-2 rounded-lg bg-sand/8 py-1 pr-1 pl-4`,children:[$.jsx(`span`,{className:`flex-1`,children:t.label}),$.jsx(`button`,{className:`btn btn-soft`,onClick:()=>e.onSpot(t),children:`Go there`}),$.jsx(`button`,{className:`btn hover:bg-sand/12`,"aria-label":`Remove ${t.label}`,onClick:()=>e.onForget(t.id),children:`Remove`})]},t.id))})]}),e.tab===`settings`&&$.jsxs(`div`,{className:`space-y-6`,children:[$.jsx(`h2`,{className:`font-display text-3xl`,children:`Settings`}),$.jsx(i7,{label:`Graphics`,v:t.quality,opts:[[`low`,`Low`],[`medium`,`Medium`],[`high`,`High`]],on:e=>n({...t,quality:e})}),$.jsx(i7,{label:`Time of day`,v:t.cycle?null:t.hour,opts:[[8.5,`Morning`],[12.5,`Midday`],[17.75,`Sunset`],[21,`Night`]],on:e=>n({...t,hour:e,cycle:!1})}),$.jsxs(`label`,{className:`block max-w-md`,children:[`Set the clock: `,r7(t.hour),$.jsx(`input`,{type:`range`,min:0,max:23.9,step:.1,value:t.hour,onChange:e=>n({...t,hour:+e.target.value})})]}),$.jsxs(`label`,{className:`flex min-h-11 items-center gap-3`,children:[$.jsx(`input`,{type:`checkbox`,className:`h-5 w-5 accent-[var(--color-lotus)]`,checked:t.cycle,onChange:r=>n({...t,cycle:r.target.checked,hour:e.hud?.hour??t.hour})}),`Let time pass, one hour each minute`]}),$.jsx(i7,{label:`Weather (simulated)`,v:t.weather,opts:[[`clear`,`Clear`],[`cloudy`,`Cloudy`],[`rain`,`Rain`],[`haze`,`Haze`]],on:e=>n({...t,weather:e})}),$.jsxs(`div`,{className:`grid max-w-2xl gap-5 sm:grid-cols-2`,children:[$.jsxs(`label`,{children:[`Field of view: `,t.fov,`°`,$.jsx(`input`,{type:`range`,min:50,max:85,value:t.fov,onChange:e=>n({...t,fov:+e.target.value})})]}),$.jsxs(`label`,{children:[`Look speed: `,t.sensitivity.toFixed(1),$.jsx(`input`,{type:`range`,min:.3,max:2.5,step:.1,value:t.sensitivity,onChange:e=>n({...t,sensitivity:+e.target.value})})]}),$.jsxs(`label`,{children:[`Sound: `,Math.round(t.volume*100),`%`,$.jsx(`input`,{type:`range`,min:0,max:1,step:.05,value:t.volume,onChange:e=>n({...t,volume:+e.target.value,sound:+e.target.value>0})})]}),$.jsxs(`label`,{className:`flex min-h-11 items-center gap-3`,children:[$.jsx(`input`,{type:`checkbox`,className:`h-5 w-5 accent-[var(--color-lotus)]`,checked:t.invertY,onChange:e=>n({...t,invertY:e.target.checked})}),`Invert up and down`]})]}),$.jsxs(`label`,{className:`flex min-h-11 items-center gap-3`,children:[$.jsx(`input`,{type:`checkbox`,className:`h-5 w-5 accent-[var(--color-lotus)]`,checked:t.people,onChange:e=>n({...t,people:e.target.checked})}),`Show people in the streets (simulated, not live)`]})]}),e.tab===`character`&&$.jsxs(`div`,{children:[$.jsx(`h2`,{className:`font-display text-3xl`,children:`Character`}),$.jsx(`p`,{className:`mt-1 mb-4 text-sand/80`,children:`Each person moves with real motion capture.`}),$.jsx(`div`,{className:`grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4`,children:l3.map(e=>$.jsxs(`button`,{"aria-pressed":t.person===e,className:`overflow-hidden rounded-xl bg-dune/90 text-left text-ink ring-inset ${t.person===e?`outline-4 outline-lotus`:`hover:bg-sand`}`,onClick:()=>n({...t,person:e}),children:[$.jsx(`img`,{src:`./people/${e}.webp`,alt:``,className:`mx-auto aspect-[3/4] w-full object-cover object-top`}),$.jsx(`span`,{className:`block px-3 pt-1.5 pb-2.5 text-[15px] font-semibold`,children:c3[e].label})]},e))})]}),e.tab===`controls`&&$.jsxs(`div`,{children:[$.jsx(`h2`,{className:`mb-4 font-display text-3xl`,children:`Controls`}),$.jsx(`dl`,{className:`grid max-w-xl grid-cols-[auto_1fr] gap-x-6 gap-y-3`,children:[[`W A S D`,`Walk`],[`Shift`,`Run`],[`Space`,`Jump`],[`Mouse`,`Look around. Click the view to capture the mouse, or just drag.`],[`Wheel`,`Move the camera closer or further`],[`E`,`Read about a landmark`],[`F`,`Switch between third and first person`],[`1 2 3 4`,`Wave, take a photo, phone, dance. People nearby wave back.`],[`M`,`Open the map`],[`Esc`,`Pause`]].map(([e,t])=>$.jsxs(`div`,{className:`contents`,children:[$.jsx(`dt`,{className:`font-display text-xl font-semibold text-lotus`,children:e}),$.jsx(`dd`,{className:`self-center`,children:t})]},e))}),$.jsx(`p`,{className:`mt-5 text-sand/80`,children:`On a touch screen, use the left stick to walk and drag anywhere else to look.`})]}),e.tab===`about`&&$.jsx(G,{m:e.m})]})},e.tab)]})}function o7({input:e,canInteract:t,onInteract:n,onCamera:r,onWave:i,round:a}){let[o,s]=Y.useState({x:0,y:0}),[c,l]=Y.useState(!1),u=Y.useRef(null),d=t=>{if(u.current!==t.pointerId)return;let n=t.currentTarget.getBoundingClientRect(),r=t.clientX-n.left-n.width/2,i=t.clientY-n.top-n.height/2,a=Math.hypot(r,i);a>50&&(r*=50/a,i*=50/a),s({x:r,y:i}),e.stick.x=r/50,e.stick.y=-i/50},f=t=>{u.current===t.pointerId&&(u.current=null,s({x:0,y:0}),e.stick.x=e.stick.y=0)},p=`pointer-events-auto grid place-items-center rounded-full bg-deep/55 text-[15px] font-semibold backdrop-blur-sm active:bg-lotus active:text-ink`,m=()=>$.jsx(`div`,{role:`group`,"aria-label":`Move`,className:`pointer-events-auto absolute bottom-6 left-5 h-34 w-34 touch-none rounded-full bg-deep/35 ring-2 ring-sand/45`,onPointerDown:e=>{u.current=e.pointerId,e.currentTarget.setPointerCapture(e.pointerId),d(e)},onPointerMove:d,onPointerUp:f,onPointerCancel:f,children:$.jsx(`div`,{className:`absolute top-1/2 left-1/2 h-15 w-15 rounded-full bg-sand/85 shadow`,style:{transform:`translate(calc(-50% + ${o.x}px), calc(-50% + ${o.y}px))`}})}),h=`h-19 min-w-19 px-3`;return a?$.jsxs($.Fragment,{children:[m(),$.jsxs(`div`,{className:`absolute right-4 bottom-6 flex items-end gap-3`,children:[a.id===`lantern`&&$.jsx(`button`,{className:`${p} h-16 w-16`,onPointerDown:()=>e.jump(),children:`Jump`}),$.jsxs(`div`,{className:`grid justify-items-end gap-3`,children:[$.jsx(`button`,{className:`${p} ${h}`,onPointerDown:a.act1,children:a.info.act1}),$.jsx(`button`,{className:`${p} ${h} !bg-[#ffc255]/85 !text-ink`,onPointerDown:t=>{t.currentTarget.setPointerCapture(t.pointerId),e.press(!0),a?.act2()},onPointerUp:()=>e.press(!1),onPointerCancel:()=>e.press(!1),children:a.info.act2})]})]})]}):$.jsxs($.Fragment,{children:[m(),$.jsxs(`div`,{className:`absolute right-4 bottom-6 grid grid-cols-2 place-items-center gap-3`,children:[$.jsx(`button`,{className:`${p} h-14 w-14`,onClick:r,children:`View`}),$.jsx(`button`,{className:`${p} h-16 w-16`,disabled:!t,style:{opacity:t?1:.4},onClick:n,children:`Info`}),$.jsx(`button`,{className:`${p} absolute -top-19 right-0 h-16 w-16`,onClick:i,children:`Wave`}),`      `,$.jsx(`button`,{"aria-pressed":c,className:`${p} h-16 w-16 ${c?`!bg-lotus !text-ink`:``}`,onClick:()=>{e.touchRun=!c,l(!c)},children:`Run`}),$.jsx(`button`,{className:`${p} h-19 w-19`,onPointerDown:()=>e.jump(),children:`Jump`})]})]})}var s7=matchMedia(`(pointer: coarse)`).matches;function c7({city:e,pick:n,onExit:r}){let i=Y.useRef(null),a=Y.useRef(null),[o,s]=Y.useState(oo),[c,l]=Y.useState(ir),[u,d]=Y.useState({p:0,m:`Reading the city plan`}),[f,p]=Y.useState(null),[m,h]=Y.useState(null),[g,_]=Y.useState(null),[v,y]=Y.useState(null),[b,x]=Y.useState(null),[S,C]=Y.useState(!0),[w,T]=Y.useState(innerWidth<640),ee=Y.useRef(null),E=Y.useRef(null),D=Y.useRef({settings:o,menu:g,info:v,load:u}),O=Y.useRef(!1);D.current={settings:o,menu:g,info:v,load:u};let[k,te]=Y.useState({}),[j,ne]=Y.useState(null),[M,re]=Y.useState(null),[N,ie]=Y.useState(!1),[P,ae]=Y.useState(!1),[oe,se]=Y.useState(!1),[ce,F]=Y.useState(!1),[I,L]=Y.useState(ta),R=Y.useRef(null),le=Y.useRef(n),z=Y.useRef(!1),ue=Y.useCallback(e=>l(t=>{let n=e(t);return ga(n),n}),[]),B=Y.useCallback(()=>{let e=a.current,t=E.current;if(!e||!t?.near||D.current.load)return;let n=t.near;y({l:n,shot:e.snapshot(n)}),ue(e=>e.visited.includes(n.id)?e:{...e,visited:[...e.visited,n.id]})},[ue]);Y.useEffect(()=>{let n=!1,r;d({p:0,m:`Reading the city plan`});try{r=new p5(i.current,D.current.settings,{hud:e=>{E.current=e,ee.current={x:e.x,z:e.z,yaw:e.yaw},p(e)},play:e=>{if(re(e),(e.phase===`won`||e.phase===`lost`)&&!z.current&&R.current){z.current=!0;let n=R.current.id;e.phase===`won`&&L(r=>t(r,n,e.stars,e.score))}},error:x,action:e=>{let t=D.current;t.load||(R.current&&e!==`interact`?(e===`menu`||e===`map`)&&(t.menu?_(null):r.round?.phase===`run`&&ie(e=>!e)):e===`interact`?t.info?y(null):t.menu||B():e===`map`?_(`map`):e===`menu`&&(t.info?y(null):_(e=>e?null:`map`)))}},`./`)}catch(e){x(`This browser could not start WebGL 2, which the 3D world needs.`),console.error(e);return}a.current=r,window.__game=r;let o=mn(`./`,e.id),s=(e,t)=>{n||d({p:e,m:t})};return o.then(async t=>{if(n)return;te(t);let i=le.current,a=i&&t[i.game]?.find(e=>e.id===i.place);a&&!R.current&&(R.current=a,ne(a)),le.current=null;let o=R.current;await r.load(e.id,o?{x:o.route[0][0],z:o.route[0][1],yaw:0}:ee.current??(e.spawn&&[`christmas`,`vesak`].includes(er(D.current.settings.season))?{...e.spawn,yaw:.3,pitch:.1}:e.spawn)??{x:0,z:0,yaw:0},s),o&&!n&&(z.current=!1,await r.begin(o,s))}).then(()=>{n||(h(r.world.manifest),lr(e.id,r.world.manifest.landmarks),r.emit(),r.start(),setTimeout(()=>{n||(d(null),O.current&&=!1)},350))}).catch(e=>{n||(x(String(e.message??e)),console.error(e))}),()=>{n=!0,r.dispose(),a.current===r&&(a.current=null)}},[o.quality,e,B]);let de=!!(u||g||v||b||N||ce||oe),fe=M?.phase===`won`||M?.phase===`lost`;Y.useEffect(()=>{a.current?.setPaused(de)},[de]),Y.useEffect(()=>{let e=()=>{T(innerWidth<640)};return addEventListener(`resize`,e),()=>removeEventListener(`resize`,e)},[]),Y.useEffect(()=>{if(de)return;let e=setTimeout(()=>C(!1),14e3);return()=>clearTimeout(e)},[de]),Y.useEffect(()=>{let t=setInterval(()=>{ee.current&&!D.current.load&&!R.current&&ue(t=>({...t,last_city:e.id,last_location:ee.current}))},5e3);return()=>clearInterval(t)},[e,ue]),Y.useEffect(()=>{if(!v)return;let e=e=>{e.code===`KeyE`&&y(null)},t=setTimeout(()=>addEventListener(`keydown`,e),50);return()=>{clearTimeout(t),removeEventListener(`keydown`,e)}},[v]);let pe=e=>{s(e),ni(e),e.quality===o.quality&&a.current?.apply(e)},me=async e=>{let t=a.current;if(t){_(null),d({p:.3,m:`On the way`});try{await e(t,(e,t)=>d({p:e,m:t})),d(null)}catch(e){x(String(e.message))}}},V=(e,t=rt.current)=>{z.current=!1,R.current=e,ne(e),ie(!1),F(!1),ae(!1),re(null),rt.current=t,me((t,n)=>t.begin(e,n))},H=e=>{let t=k[e.game]?.find(t=>t.id===e.place),n=a.current;if(!t||!n)return;n.finish();let r=fi(o,e);pe(r),rt.current=e.night,V(t,e.night)},he=()=>{a.current?.finish(),R.current=null,ne(null),re(null),ie(!1),F(!1)},ge=pa(er(o.season),o.hour),_e=A(ge,fo(o.hour)),et=j?k[j.game]??[]:[],tt=j?et.findIndex(e=>e.id===j.id):-1,nt=tt>=0&&et.length>1?et[(tt+1)%et.length]:null,rt=Y.useRef(!0);j||(rt.current=fo(o.hour));let it=A(j?.game??ge,rt.current),at=f?.near,ot=s7?`Left stick to walk, drag to look`:`WASD to walk, Shift to run, mouse to look, F for first person, Esc for the menu`;return $.jsxs(`div`,{className:`relative h-full overflow-hidden bg-deep`,children:[$.jsx(`div`,{ref:i,className:`absolute inset-0`}),j&&M&&f&&m&&!u&&$.jsxs(`div`,{className:`pointer-events-none absolute inset-0 ${g||ce?`opacity-0`:``}`,children:[(M.phase===`run`||M.phase===`lost`)&&$.jsxs($.Fragment,{children:[$.jsx(on,{s:M,info:it,touch:s7}),$.jsxs(`div`,{className:`absolute top-4 right-4 flex flex-col items-center gap-2 sm:top-6 sm:right-6`,children:[$.jsx(t7,{m,hud:f,size:w?104:168,marks:M.marks,onOpen:()=>ie(!0)}),$.jsx(`button`,{className:`btn btn-hud pointer-events-auto`,onClick:()=>ie(!0),children:`Pause`})]})]}),M.phase===`ending`&&$.jsx(`p`,{className:`rise absolute inset-x-4 top-[12%] text-center font-display text-5xl leading-none font-semibold shade sm:text-7xl`,children:it.won(j.name)}),s7&&!de&&M.phase===`run`&&a.current&&$.jsx(o7,{input:a.current.input,canInteract:!1,onInteract:()=>{},onCamera:()=>{},onWave:()=>{},round:{info:it,id:j.game,act1:()=>a.current?.round?.act1(),act2:()=>a.current?.round?.act2()}})]}),j&&M&&fe&&!u&&!ce&&!g&&$.jsx(ti,{s:M,info:it,level:j,best:I.best[j.id]??0,next:nt,onNext:()=>nt&&V(nt),onAgain:()=>V(j),onLevels:()=>F(!0),onExplore:he}),N&&j&&!g&&!ce&&!u&&$.jsx(ha,{onResume:()=>ie(!1),onAgain:()=>V(j),onLevels:()=>F(!0),onSettings:()=>_(`settings`),onExplore:he,onExit:r}),oe&&a.current&&$.jsx(ht,{game:a.current,season:er(o.season),onClose:()=>se(!1)}),ce&&!u&&$.jsx(ao,{sets:k,t:I,start:j?.game??ge,night:rt.current,closeLabel:`Explore freely`,onPlay:H,onClose:he}),!j&&f&&m&&!u&&$.jsxs(`div`,{className:`pointer-events-none absolute inset-0 transition-opacity ${g?`opacity-0`:``}`,children:[$.jsxs(`div`,{className:`absolute top-4 left-4 shade sm:top-6 sm:left-6`,children:[$.jsx(`p`,{className:`font-display text-3xl leading-none font-semibold sm:text-5xl`,children:e.name}),$.jsx(`p`,{className:`mt-1 text-[17px] sm:text-xl`,"aria-live":`polite`,children:f.street??(at?at.name:`Off the road`)}),$.jsx(`p`,{className:`text-[13px] text-sand/85 tabular-nums`,children:a8(f.lat,f.lon)})]}),$.jsxs(`div`,{className:`absolute top-4 right-4 flex flex-col items-center gap-2 sm:top-6 sm:right-6`,children:[$.jsx(t7,{m,hud:f,size:w?104:168,onOpen:()=>_(`map`)}),$.jsxs(`div`,{className:`flex gap-2`,children:[!s7&&$.jsx(`button`,{className:`btn btn-hud pointer-events-auto`,onClick:()=>a.current?.toggleCamera(),children:f.first?`Third person`:`First person`}),$.jsx(`button`,{className:`btn btn-hud pointer-events-auto`,onClick:()=>_(`settings`),children:`Menu`})]}),$.jsxs(`div`,{className:`flex gap-2`,children:[$.jsx(`button`,{className:`btn btn-hud pointer-events-auto`,"aria-expanded":P,onClick:()=>{document.exitPointerLock?.(),ae(e=>!e)},children:`Season`}),!!k.santa&&$.jsx(`button`,{className:`btn btn-main pointer-events-auto`,onClick:()=>F(!0),children:`Games`})]}),P&&$.jsxs(`div`,{className:`rise pointer-events-auto absolute top-full right-0 z-10 mt-2 w-[min(88vw,340px)] sm:top-0 sm:right-full sm:mt-0 sm:mr-4 rounded-2xl bg-sea/95 p-4`,children:[$.jsx(en,{s:o,onChange:pe}),!!k[ge]?.length&&$.jsxs(`button`,{className:`btn btn-main mt-3 w-full`,onClick:()=>H({game:ge,place:ro(k[ge],I).id,night:fo(o.hour)}),children:[`Play `,_e.title]}),$.jsx(`button`,{className:`btn btn-soft mt-2 w-full`,onClick:()=>{ae(!1),se(!0)},children:`Make a postcard`})]}),f.streaming&&$.jsx(`p`,{className:`text-[13px] shade`,children:`Loading streets`})]}),at&&!v&&$.jsx(`div`,{className:`rise absolute left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 ${s7?`top-48`:`bottom-9`}`,children:$.jsxs(`button`,{className:`pointer-events-auto flex items-center gap-4 rounded-2xl bg-deep/80 py-2.5 pr-3 pl-5 text-left backdrop-blur-sm`,onClick:B,children:[$.jsxs(`span`,{children:[$.jsx(`span`,{className:`block font-display text-2xl leading-tight font-semibold uppercase`,children:at.name}),$.jsxs(`span`,{className:`block text-[14px] text-dune`,children:[e.name,`, Sri Lanka`]})]}),$.jsx(`kbd`,{className:`grid h-11 min-w-11 place-items-center rounded-lg bg-lotus px-2 font-display text-xl font-semibold text-ink`,children:s7?`Info`:`E`})]})},at.id),S&&!at&&!de&&$.jsx(`p`,{className:`rise absolute left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl bg-deep/70 px-4 py-2 text-center text-[15px] ${s7?`top-48`:`bottom-9`}`,children:ot}),s7&&!de&&a.current&&$.jsx(o7,{input:a.current.input,canInteract:!!at,onInteract:B,onCamera:()=>a.current?.toggleCamera(),onWave:()=>a.current?.emote(`wave`)})]}),v&&$.jsx(`div`,{className:`absolute inset-0 z-10 flex items-end justify-end sm:items-stretch`,onClick:()=>y(null),children:$.jsxs(`aside`,{ref:e=>{e&&!e.contains(document.activeElement)&&e.focus({preventScroll:!0})},tabIndex:-1,role:`dialog`,"aria-label":v.l.name,className:`scroll rise max-h-[82%] w-full bg-sea sm:max-h-none sm:w-[440px]`,onClick:e=>e.stopPropagation(),children:[$.jsxs(`figure`,{className:`relative`,children:[$.jsx(`img`,{src:v.l.image_url||v.shot,alt:v.l.image_url?v.l.name:`${v.l.name} as it appears in the game`,className:`aspect-video w-full object-cover`}),$.jsx(`figcaption`,{className:`absolute right-2 bottom-2 rounded bg-deep/75 px-2 py-0.5 text-[13px]`,children:v.l.image_url?v.l.image_credit??`Reference image`:`In-game view, not a photograph`})]}),$.jsxs(`div`,{className:`space-y-4 p-6 select-text`,children:[$.jsxs(`header`,{children:[$.jsx(`h2`,{className:`font-display text-4xl leading-none font-semibold uppercase`,children:v.l.name}),$.jsxs(`p`,{className:`mt-1.5 text-dune`,children:[v.l.local_name,`, `,e.name,`, Sri Lanka`]})]}),$.jsx(`p`,{className:`text-[17px] leading-relaxed`,children:v.l.description}),$.jsx(`p`,{className:`leading-relaxed text-sand/85`,children:v.l.history}),$.jsxs(`dl`,{className:`space-y-2.5 rounded-xl bg-deep/55 p-4 text-[15px]`,children:[$.jsxs(`div`,{children:[$.jsx(`dt`,{className:`text-dune`,children:`Location`}),$.jsx(`dd`,{className:`tabular-nums`,children:a8(v.l.latitude,v.l.longitude)})]}),v.l.height_m&&$.jsxs(`div`,{children:[$.jsx(`dt`,{className:`text-dune`,children:`Model height`}),$.jsxs(`dd`,{children:[v.l.height_m,` m`]})]}),$.jsxs(`div`,{children:[$.jsx(`dt`,{className:`text-dune`,children:`Position`}),$.jsx(`dd`,{children:v.l.accuracy_status===`boundary-verified`?`Matches the mapped boundary`:`Matches the mapped building footprint`})]}),$.jsxs(`div`,{children:[$.jsx(`dt`,{className:`text-dune`,children:`Model`}),$.jsx(`dd`,{children:v.l.model_note})]}),$.jsxs(`div`,{children:[$.jsx(`dt`,{className:`text-dune`,children:`Source`}),$.jsx(`dd`,{children:v.l.source})]})]}),$.jsx(`button`,{className:`btn btn-main w-full`,onClick:()=>y(null),children:`Keep exploring`})]})]})}),g&&m&&!u&&$.jsx(a7,{tab:g,setTab:_,m,hud:f,city:e.name,settings:o,onSettings:pe,progress:c,onResume:()=>_(null),onExit:r,onTravel:e=>{he(),me((t,n)=>t.travel(e,n))},onSpot:e=>{he(),me((t,n)=>t.goTo(e.x,e.z,e.yaw,n))},onForget:e=>ue(t=>({...t,saved_locations:t.saved_locations.filter(t=>t.id!==e)})),onSave:()=>{let e=E.current;e&&ue(t=>({...t,saved_locations:[...t.saved_locations,{id:`${Date.now()}`,label:e.near?.name??e.street??a8(e.lat,e.lon),x:e.x,z:e.z,yaw:e.yaw}]}))}}),u&&!b&&$.jsx(`div`,{className:`absolute inset-0 z-30 flex flex-col justify-end bg-cover bg-center`,style:{backgroundImage:`linear-gradient(rgb(4 35 43 / .2), rgb(4 35 43 / .92)), url(${j?.game?ea(j.game):`./cards/colombo.webp`})`},children:$.jsxs(`div`,{className:`p-6 sm:p-12`,children:[$.jsx(`p`,{className:`font-display text-6xl leading-none font-semibold sm:text-8xl`,children:j?it.title:e.name}),$.jsx(`p`,{className:`mt-3 text-lg`,role:`status`,children:u.m}),$.jsx(`div`,{className:`mt-3 h-2 max-w-md overflow-hidden rounded-full bg-sand/20`,children:$.jsx(`div`,{className:`h-full rounded-full bg-lotus transition-[width] duration-200`,style:{width:`${Math.round(u.p*100)}%`}})}),$.jsx(`p`,{className:`mt-5 text-sand/80`,children:j?s7?it.about:it.keys:ot})]})}),b&&$.jsx(`div`,{role:`alert`,className:`absolute inset-0 z-40 grid place-items-center bg-deep p-6`,children:$.jsxs(`div`,{className:`max-w-md`,children:[$.jsx(`h2`,{className:`font-display text-4xl`,children:`The city did not load`}),$.jsx(`p`,{className:`mt-3 leading-relaxed select-text`,children:b}),$.jsxs(`div`,{className:`mt-5 flex gap-3`,children:[$.jsx(`button`,{className:`btn btn-main`,onClick:()=>location.reload(),children:`Reload`}),$.jsx(`button`,{className:`btn btn-soft`,onClick:r,children:`City selection`})]})]})})]})}export{c7 as default};