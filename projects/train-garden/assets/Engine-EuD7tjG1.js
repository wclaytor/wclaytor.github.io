import{$ as e,$n as t,A as n,An as r,At as i,B as a,Bn as o,C as s,Cn as c,Ct as l,D as u,Dn as d,E as f,En as p,F as m,Fn as h,G as g,Gn as _,H as v,Hn as y,I as b,In as x,J as S,Jn as C,K as w,Kn as T,L as E,M as D,Mn as ee,N as O,Nn as k,On as A,P as j,Pn as te,Q as M,Qn as N,R as ne,Rn as re,S as P,Sn as F,St as ie,T as ae,Tt as oe,U as se,Un as ce,V as le,Vn as I,W as L,Wn as R,X as ue,Xn as de,Y as fe,Yn as pe,Z as me,Zn as he,_ as ge,_t as _e,a as ve,ar as ye,at as z,b as be,bn as xe,bt as Se,cn as Ce,ct as we,d as Te,dt as Ee,er as De,et as Oe,f as ke,fn as Ae,ft as je,g as Me,gt as Ne,h as Pe,ht as Fe,i as Ie,ir as Le,it as B,j as Re,jn as ze,k as Be,kn as V,kt as Ve,l as H,ln as U,lt as He,m as Ue,mn as We,mt as Ge,nr as Ke,nt as qe,o as Je,on as Ye,or as W,ot as G,p as K,pn as Xe,pt as Ze,qn as Qe,r as $e,rr as et,rt as tt,s as nt,sn as rt,sr as it,st as q,t as J,tr as at,tt as ot,u as Y,un as st,ut as ct,v as lt,vt as ut,w as dt,wn as ft,x as pt,xn as mt,xt as ht,y as gt,yn as _t,yt as vt}from"./Kit-DHXJs-DF.js";import{t as yt}from"./index-D0rEgEpz.js";function bt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function xt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Z={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},St={basic:{uniforms:Le([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:Le([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:Le([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:Le([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:Le([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new K(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:Le([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:Le([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:Le([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:Le([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:Le([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:Le([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:Le([Z.common,Z.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:Le([Z.lights,Z.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};St.physical={uniforms:Le([St.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Ct={r:0,b:0,g:0},wt=new z,Tt=new B;Tt.set(-1,0,0,0,1,0,0,0,1);function Et(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new ve(1,1,1),new F({name:`BackgroundCubeMaterial`,uniforms:de(St.backgroundCube.uniforms),vertexShader:St.backgroundCube.vertexShader,fragmentShader:St.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tt),l.material.toneMapped=Ue.getTransfer(i.colorSpace)!==xe,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new Se(2,2),new F({name:`BackgroundMaterial`,uniforms:de(St.background.uniforms),vertexShader:St.background.vertexShader,fragmentShader:St.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ue.getTransfer(i.colorSpace)!==xe,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ct,Ke(e)),n.buffers.color.setClear(Ct.r,Ct.g,Ct.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Dt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ot(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function kt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(W(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function At(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vt,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var jt=class extends C{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gt(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ve(5,5,5),i=new F({name:`CubemapFromEquirect`,uniforms:de(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=me),new ge(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Mt=256,Nt=3,Pt=20,Ft=256,It=16,Lt=3,Rt=new _,zt=new K,Bt=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ge(1,10,null),this._boxMesh=new G(new ve(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Rt}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(zt));let h=new ge(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mt,De(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Mt:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vt(e,!1,!1),n=Math.log2(e)-Nt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=qt()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kt()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ut(),this._integrationMaterial=Wt());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/It);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Lt)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ft*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gt());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Vt(e,t,n){return new jt(e,{minFilter:M,generateMipmaps:t,type:le,colorSpace:Oe,depthBuffer:n})}function Ht(e,t,n){return new F({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ut(){return Ht(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ft}u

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
	`)}function Wt(){return Ht(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:It}},`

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
	`)}function Gt(){return Ht(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pt}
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
	`)}function Kt(){return Ht(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function qt(){return Ht(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jt(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new jt(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Bt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Bt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Yt(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&it(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Xt(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?te:k)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Zt(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Qt(e){let n={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,i,a){switch(r.calls++,i){case e.TRIANGLES:r.triangles+=n/3*a;break;case e.LINES:r.lines+=n/2*a;break;case e.LINE_STRIP:r.lines+=a*(n-1);break;case e.LINE_LOOP:r.lines+=a*n;break;case e.POINTS:r.points+=a*n;break;default:t(`WebGLInfo: Unknown draw mode:`,i)}}function a(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:n,render:r,programs:null,autoReset:!0,reset:a,update:i}}function $t(e,t,n){let r=new WeakMap,i=new T;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,h=1;p>t.maxTextureSize&&(h=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*h*4*u),_=new P(g,p,h,u);_.type=m,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new R(p,h)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function en(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var tn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function nn(e,t,n,r,i,a){let o=new C(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new nt;u.setAttribute(`position`,new j([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new j([0,2,0,0,2,0],2));let d=new Ce({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new G(u,d),m=new _e(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new C(t,n,{type:le,depthBuffer:!1,stencilBuffer:!1}),c=new C(t,n,{type:le,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new f(t,n),a===!0&&(l.format=ae,l.type=re)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,d.defines={},Ue.getTransfer(h)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=tn[g];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var rn=new ze,an=new f(1,1),on=new lt(1),sn=new P,cn=new pt,ln=new gt,un=[],dn=[],fn=new Float32Array(16),pn=new Float32Array(9),mn=new Float32Array(4);function hn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=un[i];if(a===void 0&&(a=new Float32Array(i),un[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _n(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vn(e,t){let n=dn[t];n===void 0&&(n=new Int32Array(t),dn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gn(n,t))return;e.uniform2fv(this.addr,t),_n(n,t)}}function xn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gn(n,t))return;e.uniform3fv(this.addr,t),_n(n,t)}}function Sn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gn(n,t))return;e.uniform4fv(this.addr,t),_n(n,t)}}function Cn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_n(n,t)}else{if(gn(n,r))return;mn.set(r),e.uniformMatrix2fv(this.addr,!1,mn),_n(n,r)}}function wn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_n(n,t)}else{if(gn(n,r))return;pn.set(r),e.uniformMatrix3fv(this.addr,!1,pn),_n(n,r)}}function Tn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_n(n,t)}else{if(gn(n,r))return;fn.set(r),e.uniformMatrix4fv(this.addr,!1,fn),_n(n,r)}}function En(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Dn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gn(n,t))return;e.uniform2iv(this.addr,t),_n(n,t)}}function On(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gn(n,t))return;e.uniform3iv(this.addr,t),_n(n,t)}}function kn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gn(n,t))return;e.uniform4iv(this.addr,t),_n(n,t)}}function An(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function jn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gn(n,t))return;e.uniform2uiv(this.addr,t),_n(n,t)}}function Mn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gn(n,t))return;e.uniform3uiv(this.addr,t),_n(n,t)}}function Nn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gn(n,t))return;e.uniform4uiv(this.addr,t),_n(n,t)}}function Pn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Fn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Pn(an):rn,n.setTexture2D(t||a,i)}function In(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||cn,i)}function Ln(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Pn(on):ln,n.setTextureCube(t||a,i)}function Rn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sn,i)}function zn(e){switch(e){case 5126:return yn;case 35664:return bn;case 35665:return xn;case 35666:return Sn;case 35674:return Cn;case 35675:return wn;case 35676:return Tn;case 5124:case 35670:return En;case 35667:case 35671:return Dn;case 35668:case 35672:return On;case 35669:case 35673:return kn;case 5125:return An;case 36294:return jn;case 36295:return Mn;case 36296:return Nn;case 35678:case 36198:case 36298:case 36306:case 35682:return Fn;case 35679:case 36299:case 36307:return In;case 35680:case 36300:case 36308:case 36293:return Ln;case 36289:case 36303:case 36311:case 36292:return Rn}}function Bn(e,t){e.uniform1fv(this.addr,t)}function Vn(e,t){let n=hn(t,this.size,2);e.uniform2fv(this.addr,n)}function Hn(e,t){let n=hn(t,this.size,3);e.uniform3fv(this.addr,n)}function Un(e,t){let n=hn(t,this.size,4);e.uniform4fv(this.addr,n)}function Wn(e,t){let n=hn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Gn(e,t){let n=hn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Kn(e,t){let n=hn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function qn(e,t){e.uniform1iv(this.addr,t)}function Jn(e,t){e.uniform2iv(this.addr,t)}function Yn(e,t){e.uniform3iv(this.addr,t)}function Xn(e,t){e.uniform4iv(this.addr,t)}function Zn(e,t){e.uniform1uiv(this.addr,t)}function Qn(e,t){e.uniform2uiv(this.addr,t)}function $n(e,t){e.uniform3uiv(this.addr,t)}function er(e,t){e.uniform4uiv(this.addr,t)}function tr(e,t,n){let r=this.cache,i=t.length,a=vn(n,i);gn(r,a)||(e.uniform1iv(this.addr,a),_n(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Pn(an):rn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function nr(e,t,n){let r=this.cache,i=t.length,a=vn(n,i);gn(r,a)||(e.uniform1iv(this.addr,a),_n(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||cn,a[e])}function rr(e,t,n){let r=this.cache,i=t.length,a=vn(n,i);gn(r,a)||(e.uniform1iv(this.addr,a),_n(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Pn(on):ln;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ir(e,t,n){let r=this.cache,i=t.length,a=vn(n,i);gn(r,a)||(e.uniform1iv(this.addr,a),_n(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sn,a[e])}function ar(e){switch(e){case 5126:return Bn;case 35664:return Vn;case 35665:return Hn;case 35666:return Un;case 35674:return Wn;case 35675:return Gn;case 35676:return Kn;case 5124:case 35670:return qn;case 35667:case 35671:return Jn;case 35668:case 35672:return Yn;case 35669:case 35673:return Xn;case 5125:return Zn;case 36294:return Qn;case 36295:return $n;case 36296:return er;case 35678:case 36198:case 36298:case 36306:case 35682:return tr;case 35679:case 36299:case 36307:return nr;case 35680:case 36300:case 36308:case 36293:return rr;case 36289:case 36303:case 36311:case 36292:return ir}}var or=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zn(t.type)}},sr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ar(t.type)}},cr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},lr=/(\w+)(\])?(\[|\.)?/g;function ur(e,t){e.seq.push(t),e.map[t.id]=t}function dr(e,t,n){let r=e.name,i=r.length;for(lr.lastIndex=0;;){let a=lr.exec(r),o=lr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ur(n,l===void 0?new or(s,e,t):new sr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new cr(s),ur(n,e)),n=e}}}var fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);dr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function pr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var mr=37297,hr=0;function gr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var _r=new B;function vr(e){Ue._getMatrix(_r,Ue.workingColorSpace,e);let t=`mat3( ${_r.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(e)){case ot:return[t,`LinearTransferOETF`];case xe:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function yr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+gr(e.getShaderSource(t),r)}return i}function br(e,t){let n=vr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var xr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Sr(e,t){let n=xr[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Cr=new _;function wr(){return Ue.getLuminanceCoefficients(Cr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Cr.x.toFixed(4)}, ${Cr.y.toFixed(4)}, ${Cr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Tr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Or).join(`
`)}function Er(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Dr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Or(e){return e!==``}function kr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ar(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jr=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mr(e){return e.replace(jr,Nr)}function Nr(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Mr(n)}var Pr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fr(e){return e.replace(Pr,Ir)}function Ir(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Lr(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Rr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function zr(e){return Rr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Br={302:`ENVMAP_MODE_REFRACTION`};function Vr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Br[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Hr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ur(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Hr[e.combine]||`ENVMAP_BLENDING_NONE`}function Wr(e,n,r,i){let a=e.getContext(),o=r.defines,s=r.vertexShader,c=r.fragmentShader,l=zr(r),u=r.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=Vr(r),f=Ur(r),p=Tr(r),m=Er(o),h=a.createProgram(),g,_,v=r.glslVersion?`#version `+r.glslVersion+`
`:``;r.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,m].filter(Or).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,m].filter(Or).join(`
`),_.length>0&&(_+=`
`)):(g=[Lr(r),`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,m,r.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,r.batching?`#define USE_BATCHING`:``,r.batchingColor?`#define USE_BATCHING_COLOR`:``,r.instancing?`#define USE_INSTANCING`:``,r.instancingColor?`#define USE_INSTANCING_COLOR`:``,r.instancingMorph?`#define USE_INSTANCING_MORPH`:``,r.useFog&&r.fog?`#define USE_FOG`:``,r.useFog&&r.fogExp2?`#define FOG_EXP2`:``,r.map?`#define USE_MAP`:``,r.envMap?`#define USE_ENVMAP`:``,r.envMap?`#define `+d:``,r.lightMap?`#define USE_LIGHTMAP`:``,r.aoMap?`#define USE_AOMAP`:``,r.bumpMap?`#define USE_BUMPMAP`:``,r.normalMap?`#define USE_NORMALMAP`:``,r.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,r.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,r.displacementMap?`#define USE_DISPLACEMENTMAP`:``,r.emissiveMap?`#define USE_EMISSIVEMAP`:``,r.anisotropy?`#define USE_ANISOTROPY`:``,r.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,r.clearcoatMap?`#define USE_CLEARCOATMAP`:``,r.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,r.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,r.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,r.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,r.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,r.specularMap?`#define USE_SPECULARMAP`:``,r.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,r.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,r.roughnessMap?`#define USE_ROUGHNESSMAP`:``,r.metalnessMap?`#define USE_METALNESSMAP`:``,r.alphaMap?`#define USE_ALPHAMAP`:``,r.alphaHash?`#define USE_ALPHAHASH`:``,r.transmission?`#define USE_TRANSMISSION`:``,r.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,r.thicknessMap?`#define USE_THICKNESSMAP`:``,r.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,r.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,r.mapUv?`#define MAP_UV `+r.mapUv:``,r.alphaMapUv?`#define ALPHAMAP_UV `+r.alphaMapUv:``,r.lightMapUv?`#define LIGHTMAP_UV `+r.lightMapUv:``,r.aoMapUv?`#define AOMAP_UV `+r.aoMapUv:``,r.emissiveMapUv?`#define EMISSIVEMAP_UV `+r.emissiveMapUv:``,r.bumpMapUv?`#define BUMPMAP_UV `+r.bumpMapUv:``,r.normalMapUv?`#define NORMALMAP_UV `+r.normalMapUv:``,r.displacementMapUv?`#define DISPLACEMENTMAP_UV `+r.displacementMapUv:``,r.metalnessMapUv?`#define METALNESSMAP_UV `+r.metalnessMapUv:``,r.roughnessMapUv?`#define ROUGHNESSMAP_UV `+r.roughnessMapUv:``,r.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+r.anisotropyMapUv:``,r.clearcoatMapUv?`#define CLEARCOATMAP_UV `+r.clearcoatMapUv:``,r.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+r.clearcoatNormalMapUv:``,r.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+r.clearcoatRoughnessMapUv:``,r.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+r.diffuseRoughnessMapUv:``,r.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+r.iridescenceMapUv:``,r.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+r.iridescenceThicknessMapUv:``,r.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+r.sheenColorMapUv:``,r.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+r.sheenRoughnessMapUv:``,r.specularMapUv?`#define SPECULARMAP_UV `+r.specularMapUv:``,r.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+r.specularColorMapUv:``,r.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+r.specularIntensityMapUv:``,r.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+r.transmissionMapUv:``,r.thicknessMapUv?`#define THICKNESSMAP_UV `+r.thicknessMapUv:``,r.vertexTangents&&r.flatShading===!1?`#define USE_TANGENT`:``,r.vertexNormals?`#define HAS_NORMAL`:``,r.vertexColors?`#define USE_COLOR`:``,r.vertexAlphas?`#define USE_COLOR_ALPHA`:``,r.vertexUv1s?`#define USE_UV1`:``,r.vertexUv2s?`#define USE_UV2`:``,r.vertexUv3s?`#define USE_UV3`:``,r.pointsUvs?`#define USE_POINTS_UV`:``,r.flatShading?`#define FLAT_SHADED`:``,r.skinning?`#define USE_SKINNING`:``,r.morphTargets?`#define USE_MORPHTARGETS`:``,r.morphNormals&&r.flatShading===!1?`#define USE_MORPHNORMALS`:``,r.morphColors?`#define USE_MORPHCOLORS`:``,r.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+r.morphTextureStride:``,r.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+r.morphTargetsCount:``,r.doubleSided?`#define DOUBLE_SIDED`:``,r.flipSided?`#define FLIP_SIDED`:``,r.shadowMapEnabled?`#define USE_SHADOWMAP`:``,r.shadowMapEnabled?`#define `+l:``,r.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,r.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,r.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,r.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Or).join(`
`),_=[Lr(r),`#define SHADER_TYPE `+r.shaderType,`#define SHADER_NAME `+r.shaderName,m,r.useFog&&r.fog?`#define USE_FOG`:``,r.useFog&&r.fogExp2?`#define FOG_EXP2`:``,r.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,r.map?`#define USE_MAP`:``,r.matcap?`#define USE_MATCAP`:``,r.envMap?`#define USE_ENVMAP`:``,r.envMap?`#define `+u:``,r.envMap?`#define `+d:``,r.envMap?`#define `+f:``,r.envMapPMREM?`#define ENVMAP_MAX_LOD `+r.envMapMaxLod+`.0`:``,r.envMapPMREM?`#define ENVMAP_SIZE `+r.envMapSize+`.0`:``,r.lightMap?`#define USE_LIGHTMAP`:``,r.aoMap?`#define USE_AOMAP`:``,r.bumpMap?`#define USE_BUMPMAP`:``,r.normalMap?`#define USE_NORMALMAP`:``,r.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,r.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,r.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,r.emissiveMap?`#define USE_EMISSIVEMAP`:``,r.anisotropy?`#define USE_ANISOTROPY`:``,r.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,r.clearcoat?`#define USE_CLEARCOAT`:``,r.clearcoatMap?`#define USE_CLEARCOATMAP`:``,r.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,r.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,r.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,r.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,r.dispersion?`#define USE_DISPERSION`:``,r.retroreflection?`#define USE_RETROREFLECTION`:``,r.iridescence?`#define USE_IRIDESCENCE`:``,r.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,r.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,r.specularMap?`#define USE_SPECULARMAP`:``,r.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,r.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,r.roughnessMap?`#define USE_ROUGHNESSMAP`:``,r.metalnessMap?`#define USE_METALNESSMAP`:``,r.alphaMap?`#define USE_ALPHAMAP`:``,r.alphaTest?`#define USE_ALPHATEST`:``,r.alphaHash?`#define USE_ALPHAHASH`:``,r.sheen?`#define USE_SHEEN`:``,r.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,r.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,r.transmission?`#define USE_TRANSMISSION`:``,r.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,r.thicknessMap?`#define USE_THICKNESSMAP`:``,r.vertexTangents&&r.flatShading===!1?`#define USE_TANGENT`:``,r.vertexColors||r.instancingColor?`#define USE_COLOR`:``,r.vertexAlphas||r.batchingColor?`#define USE_COLOR_ALPHA`:``,r.vertexUv1s?`#define USE_UV1`:``,r.vertexUv2s?`#define USE_UV2`:``,r.vertexUv3s?`#define USE_UV3`:``,r.pointsUvs?`#define USE_POINTS_UV`:``,r.gradientMap?`#define USE_GRADIENTMAP`:``,r.flatShading?`#define FLAT_SHADED`:``,r.doubleSided?`#define DOUBLE_SIDED`:``,r.flipSided?`#define FLIP_SIDED`:``,r.shadowMapEnabled?`#define USE_SHADOWMAP`:``,r.shadowMapEnabled?`#define `+l:``,r.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,r.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,r.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,r.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,r.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,r.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,r.toneMapping===0?``:`#define TONE_MAPPING`,r.toneMapping===0?``:X.tonemapping_pars_fragment,r.toneMapping===0?``:Sr(`toneMapping`,r.toneMapping),r.dithering?`#define DITHERING`:``,r.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,br(`linearToOutputTexel`,r.outputColorSpace),wr(),r.useDepthPacking?`#define DEPTH_PACKING `+r.depthPacking:``,`
`].filter(Or).join(`
`)),s=Mr(s),s=kr(s,r),s=Ar(s,r),c=Mr(c),c=kr(c,r),c=Ar(c,r),s=Fr(s),c=Fr(c),r.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,r.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,r.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+s,b=v+_+c,x=pr(a,a.VERTEX_SHADER,y),S=pr(a,a.FRAGMENT_SHADER,b);a.attachShader(h,x),a.attachShader(h,S),r.index0AttributeName===void 0?r.hasPositionAttribute===!0&&a.bindAttribLocation(h,0,`position`):a.bindAttribLocation(h,0,r.index0AttributeName),a.linkProgram(h);function C(n){if(e.debug.checkShaderErrors){let r=a.getProgramInfoLog(h)||``,i=a.getShaderInfoLog(x)||``,o=a.getShaderInfoLog(S)||``,s=r.trim(),c=i.trim(),l=o.trim(),u=!0,d=!0;if(a.getProgramParameter(h,a.LINK_STATUS)===!1){if(u=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,h,x,S);else{let e=yr(a,x,`vertex`),r=yr(a,S,`fragment`);t(`WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(h,a.VALIDATE_STATUS)+`

Material Name: `+n.name+`
Material Type: `+n.type+`

Program Info Log: `+s+`
`+e+`
`+r)}}else s===``?(c===``||l===``)&&(d=!1):W(`WebGLProgram: Program Info Log:`,s);d&&(n.diagnostics={runnable:u,programLog:s,vertexShader:{log:c,prefix:g},fragmentShader:{log:l,prefix:_}})}a.deleteShader(x),a.deleteShader(S),w=new fr(a,h),T=Dr(a,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=a.getProgramParameter(h,mr)),E},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(h),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=hr++,this.cacheKey=n,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Gr=0,Kr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qr(e),t.set(e,n)),n}},qr=class{constructor(e){this.id=Gr++,this.code=e,this.usedTimes=0}};function Jr(e){return e===1030||e===37490||e===36285}function Yr(e,t,n,r,i,a){let o=new ue,s=new Kr,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,ee,O;if(x){let e=St[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,O=t.id}let k=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,P=!!i.aoMap,F=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,I=i.anisotropy>0,L=i.clearcoat>0,R=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=I&&!!i.anisotropyMap,ge=L&&!!i.clearcoatMap,_e=L&&!!i.clearcoatNormalMap,ve=L&&!!i.clearcoatRoughnessMap,ye=R&&!!i.diffuseRoughnessMap,z=fe&&!!i.iridescenceMap,be=fe&&!!i.iridescenceThicknessMap,xe=pe&&!!i.sheenColorMap,Se=pe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=me&&!!i.transmissionMap,De=me&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,Ae=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Pe.length-1:null,envMapSize:re?Pe[0].width:null,aoMap:P,lightMap:F,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&Jr(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:I,anisotropyMap:he,clearcoat:L,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:R,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:z,iridescenceThicknessMap:be,sheen:pe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:me,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:je,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:P&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:z&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||I),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&Ue.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=f[e.type],n;if(t){let e=St[t];n=h.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Wr(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Xr(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Zr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Qr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function $r(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Zr),r.length>1&&r.sort(t||Qr),i.length>1&&i.sort(t||Qr)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ei(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new $r,e.set(t,[i])):n>=r.length?(i=new $r,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ti(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new _,color:new K};break;case`SpotLight`:n={position:new _,direction:new _,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new _,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new _,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new _,halfWidth:new _,halfHeight:new _}}return e[t.id]=n,n}}}function ni(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ri=0;function ii(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ai(e){let t=new ti,n=ni(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new _);let i=new _,a=new z,o=new z;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ii);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ri++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function oi(e){let t=new ai(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function si(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new oi(e),t.set(n,[a])):r>=i.length?(a=new oi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ci=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,li=`uniform sampler2D shadow_pass;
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
}`,ui=[new _(1,0,0),new _(-1,0,0),new _(0,1,0),new _(0,-1,0),new _(0,0,1),new _(0,0,-1)],di=[new _(0,-1,0),new _(0,-1,0),new _(0,0,1),new _(0,0,-1),new _(0,-1,0),new _(0,-1,0)],fi=new z,pi=new _,mi=new _;function hi(e,t,n){let r=new E,i=new R,a=new R,s=new T,c=new we,l=new He,u={},d=n.maxTextureSize,p={0:1,1:0,2:2},h=new F({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:ci,fragmentShader:li}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new nt;_.setAttribute(`position`,new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new G(_,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,c){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.state;h.setBlending(0),h.buffers.depth.getReversed()===!0?h.buffers.color.setClear(0,0,0,0):h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let g=b!==this.type;g&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],p=u.shadow;if(p===void 0){W(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let _=p.getFrameExtents();i.multiply(_),a.copy(p.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/_.x),i.x=a.x*_.x,p.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/_.y),i.y=a.y*_.y,p.mapSize.y=a.y));let v=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=v,p.map===null||g===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(u.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new C(i.x,i.y,{format:Ye,type:le,minFilter:me,magFilter:me,generateMipmaps:!1}),p.map.texture.name=u.name+`.shadowMap`,p.map.depthTexture=new f(i.x,i.y,m),p.map.depthTexture.name=u.name+`.shadowMapDepth`,p.map.depthTexture.format=dt,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=Ze,p.map.depthTexture.magFilter=Ze}else u.isPointLight?(p.map=new jt(i.x),p.map.depthTexture=new lt(i.x,o)):(p.map=new C(i.x,i.y),p.map.depthTexture=new f(i.x,i.y,o)),p.map.depthTexture.name=u.name+`.shadowMap`,p.map.depthTexture.format=dt,this.type===1?(p.map.depthTexture.compareFunction=v?518:515,p.map.depthTexture.minFilter=me,p.map.depthTexture.magFilter=me):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=Ze,p.map.depthTexture.magFilter=Ze);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let y=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();u.isPointLight!==!0&&p.updateMatrices(u,c);let b=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<y;t++){let i=p.getCamera(t);if(u.isPointLight){let e=p.camera,n=p.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),pi.setFromMatrixPosition(u.matrixWorld),e.position.copy(pi),mi.copy(e.position),mi.add(ui[t]),e.up.copy(di[t]),e.lookAt(mi),e.updateMatrixWorld(),n.makeTranslation(-pi.x,-pi.y,-pi.z),fi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(fi,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),h.viewport(s)}r=p.getFrustum(t),w(n,c,i,u,b,this.type)}p.isPointLightShadow!==!0&&this.type===3&&x(p,c),p.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(l,u,p)};function x(n,r){let a=t.update(v);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new C(i.x,i.y,{format:Ye,type:le}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,h,v,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,g,v,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=S(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function gi(e,n){function r(){let t=!1,n=new T,r=null,i=new T(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function i(){let t=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let t=n.get(`EXT_clip_control`);e?t.clipControlEXT(t.LOWER_LEFT_EXT,t.ZERO_TO_ONE_EXT):t.clipControlEXT(t.LOWER_LEFT_EXT,t.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(n){i!==n&&!t&&(e.depthMask(n),i=n)},setFunc:function(t){if(r&&(t=We[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){t=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){t=!1,i=null,a=null,o=null,r=!1}}}function a(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let o=new r,s=new i,c=new a,l={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,E=new K(0,0,0),D=0,ee=!1,O=null,k=null,A=null,j=null,te=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),N=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),N=ne>=1);let P=null,F={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new T().fromArray(ie),se=new T().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),I(e.DEPTH_TEST),s.setFunc(3),ge(!1),_e(1),I(e.CULL_FACE),me(0);function I(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function L(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function R(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return g!==t&&(e.useProgram(t),g=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(n,r,i,a,o,s,c,l,u,d){if(n===0)_===!0&&(L(e.BLEND),_=!1);else if(_===!1&&(I(e.BLEND),_=!0),n!==5){if(n!==v||d!==ee){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),d)switch(n){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:t(`WebGLState: Invalid blending: `,n)}else switch(n){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:t(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:t(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:t(`WebGLState: Invalid blending: `,n)}b=null,x=null,C=null,w=null,E.set(0,0,0),D=0,v=n,ee=d}}else o||=r,s||=i,c||=a,(r!==y||o!==S)&&(e.blendEquationSeparate(fe[r],fe[o]),y=r,S=o),(i!==b||a!==x||s!==C||c!==w)&&(e.blendFuncSeparate(pe[i],pe[a],pe[s],pe[c]),b=i,x=a,C=s,w=c),(l.equals(E)===!1||u!==D)&&(e.blendColor(l.r,l.g,l.b,u),E.copy(l),D=u),v=n,ee=!1}function he(t,n){t.side===2?L(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),s.setFunc(t.depthFunc),s.setTest(t.depthTest),s.setMask(t.depthWrite),o.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function _e(t){t===0?L(e.CULL_FACE):(I(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function ve(t){t!==A&&(N&&e.lineWidth(t),A=t)}function ye(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(j!==n||te!==r)&&(j=n,te=r,s.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):L(e.POLYGON_OFFSET_FILL)}function z(t){t?I(e.SCISSOR_TEST):L(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+M-1),P!==t&&(e.activeTexture(t),P=t)}function xe(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+M-1:P);let i=F[r];i===void 0&&(i={type:void 0,texture:void 0},F[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Se(){let t=F[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){t(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){t(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){t(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){t(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){t(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){t(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){t(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){t(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){t(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){t(`WebGLState:`,e)}}function Ne(t){return f[t]===void 0?e.getParameter(t):f[t]}function Pe(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function Fe(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Ie(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Le(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function B(t,n,r){let i=u.get(n).get(t);l[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),l[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},P=null,F={},p={},l={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,E=new K(0,0,0),D=0,ee=!1,O=null,k=null,A=null,j=null,te=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:I,disable:L,bindFramebuffer:R,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:z,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:je,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Le,uniformBlockBinding:B,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Fe,viewport:Ie,reset:Re}}function _i(n,r,i,a,o,s,c){let l=r.has(`WEBGL_multisampled_render_to_texture`)?r.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new R,f=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):N(`canvas`)}function b(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=y(n,a));let o=t?y(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(e){n.generateMipmap(e)}function C(e){return e.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?n.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(e,t,i,a,o,s=!1){if(e!==null){if(n[e]!==void 0)return n[e];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let c;a&&(c=r.get(`EXT_texture_norm16`),c||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=t;if(t===n.RED&&(i===n.FLOAT&&(l=n.R32F),i===n.HALF_FLOAT&&(l=n.R16F),i===n.UNSIGNED_BYTE&&(l=n.R8),i===n.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===n.SHORT&&c&&(l=c.R16_SNORM_EXT)),t===n.RED_INTEGER&&(i===n.UNSIGNED_BYTE&&(l=n.R8UI),i===n.UNSIGNED_SHORT&&(l=n.R16UI),i===n.UNSIGNED_INT&&(l=n.R32UI),i===n.BYTE&&(l=n.R8I),i===n.SHORT&&(l=n.R16I),i===n.INT&&(l=n.R32I)),t===n.RG&&(i===n.FLOAT&&(l=n.RG32F),i===n.HALF_FLOAT&&(l=n.RG16F),i===n.UNSIGNED_BYTE&&(l=n.RG8),i===n.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===n.SHORT&&c&&(l=c.RG16_SNORM_EXT)),t===n.RG_INTEGER&&(i===n.UNSIGNED_BYTE&&(l=n.RG8UI),i===n.UNSIGNED_SHORT&&(l=n.RG16UI),i===n.UNSIGNED_INT&&(l=n.RG32UI),i===n.BYTE&&(l=n.RG8I),i===n.SHORT&&(l=n.RG16I),i===n.INT&&(l=n.RG32I)),t===n.RGB_INTEGER&&(i===n.UNSIGNED_BYTE&&(l=n.RGB8UI),i===n.UNSIGNED_SHORT&&(l=n.RGB16UI),i===n.UNSIGNED_INT&&(l=n.RGB32UI),i===n.BYTE&&(l=n.RGB8I),i===n.SHORT&&(l=n.RGB16I),i===n.INT&&(l=n.RGB32I)),t===n.RGBA_INTEGER&&(i===n.UNSIGNED_BYTE&&(l=n.RGBA8UI),i===n.UNSIGNED_SHORT&&(l=n.RGBA16UI),i===n.UNSIGNED_INT&&(l=n.RGBA32UI),i===n.BYTE&&(l=n.RGBA8I),i===n.SHORT&&(l=n.RGBA16I),i===n.INT&&(l=n.RGBA32I)),t===n.RGB&&(i===n.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===n.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===n.UNSIGNED_INT_5_9_9_9_REV&&(l=n.RGB9_E5),i===n.UNSIGNED_INT_10F_11F_11F_REV&&(l=n.R11F_G11F_B10F)),t===n.RGBA){let e=s?ot:Ue.getTransfer(o);i===n.FLOAT&&(l=n.RGBA32F),i===n.HALF_FLOAT&&(l=n.RGBA16F),i===n.UNSIGNED_BYTE&&(l=e===`srgb`?n.SRGB8_ALPHA8:n.RGBA8),i===n.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===n.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===n.UNSIGNED_SHORT_4_4_4_4&&(l=n.RGBA4),i===n.UNSIGNED_SHORT_5_5_5_1&&(l=n.RGB5_A1)}return(l===n.R16F||l===n.R32F||l===n.RG16F||l===n.RG32F||l===n.RGBA16F||l===n.RGBA32F)&&r.get(`EXT_color_buffer_float`),l}function T(e,t){let r;return e?t===null||t===1014||t===1020?r=n.DEPTH24_STENCIL8:t===1015?r=n.DEPTH32F_STENCIL8:t===1012&&(r=n.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?r=n.DEPTH_COMPONENT24:t===1015?r=n.DEPTH_COMPONENT32F:t===1012&&(r=n.DEPTH_COMPONENT16),r}function E(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=new WeakRef(e);a.get(e).__ref=t,g.add(t),_.register(e,t,t)}function ee(e){let t=a.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function O(e){A(e.target)}function k(e){j(e.target)}function A(e){e.removeEventListener(`dispose`,O),ee(e),te(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function j(e){e.removeEventListener(`dispose`,k),ee(e),re(e)}function te(e){let t=a.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=h.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ne(e),Object.keys(r).length===0&&h.delete(n)}a.remove(e)}function ne(e){let t=a.get(e);n.deleteTexture(t.__webglTexture);let r=e.source,i=h.get(r);delete i[t.__cacheKey],c.memory.textures--}function re(e){let t=a.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let r=e.depthTexture;if(r&&r.renderTarget===e&&A(r),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let r=0;r<t.__webglFramebuffer[e].length;r++)n.deleteFramebuffer(t.__webglFramebuffer[e][r]);else n.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&n.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)n.deleteFramebuffer(t.__webglFramebuffer[e]);else n.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&n.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&n.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&n.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&n.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let i=e.textures;for(let e=0,t=i.length;e<t;e++){let t=a.get(i[e]);t.__webglTexture&&(n.deleteTexture(t.__webglTexture),c.memory.textures--),a.remove(i[e])}a.remove(e)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(e,t){let r=a.get(e);if(e.isVideoTexture&&xe(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&r.__version!==e.version){let n=e.image;if(n===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(n.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(r,e,t);return}}else e.isExternalTexture&&(r.__webglTexture=e.sourceTexture?e.sourceTexture:null);i.bindTexture(n.TEXTURE_2D,r.__webglTexture,n.TEXTURE0+t)}function oe(e,t){let r=a.get(e);e.version>0&&r.__version!==e.version?pe(r,e,t):i.bindTexture(n.TEXTURE_CUBE_MAP,r.__webglTexture,n.TEXTURE0+t)}let se={[Xe]:n.REPEAT,[ke]:n.CLAMP_TO_EDGE,[je]:n.MIRRORED_REPEAT},ce={[Ze]:n.NEAREST,[Fe]:n.NEAREST_MIPMAP_NEAREST,[Ge]:n.NEAREST_MIPMAP_LINEAR,[me]:n.LINEAR,[e]:n.LINEAR_MIPMAP_NEAREST,[M]:n.LINEAR_MIPMAP_LINEAR},le={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function I(e,t){if(t.type===1015&&r.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),n.texParameteri(e,n.TEXTURE_WRAP_S,se[t.wrapS]),n.texParameteri(e,n.TEXTURE_WRAP_T,se[t.wrapT]),(e===n.TEXTURE_3D||e===n.TEXTURE_2D_ARRAY)&&n.texParameteri(e,n.TEXTURE_WRAP_R,se[t.wrapR]),n.texParameteri(e,n.TEXTURE_MAG_FILTER,ce[t.magFilter]),n.texParameteri(e,n.TEXTURE_MIN_FILTER,ce[t.minFilter]),t.compareFunction&&(n.texParameteri(e,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(e,n.TEXTURE_COMPARE_FUNC,le[t.compareFunction])),r.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&r.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||a.get(t).__currentAnisotropy){let i=r.get(`EXT_texture_filter_anisotropic`);n.texParameterf(e,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,o.getMaxAnisotropy())),a.get(t).__currentAnisotropy=t.anisotropy}}}function L(e,t){let r=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,O),D(t));let i=t.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=F(t);if(o!==e.__cacheKey){a[o]===void 0&&(a[o]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[e.__cacheKey];i!==void 0&&(a[e.__cacheKey].usedTimes--,i.usedTimes===0&&ne(t)),e.__cacheKey=o,e.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(e,t,r,a){let o=e.updateRanges;if(o.length===0)i.texSubImage2D(n.TEXTURE_2D,0,0,0,t.width,t.height,r,a,t.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let n=o[s],r=o[e],i=n.start+n.count,a=ue(r.start,t.width,4),c=ue(n.start,t.width,4);r.start<=i+1&&a===c&&ue(r.start+r.count-1,t.width,4)===a?n.count=Math.max(n.count,r.start+r.count-n.start):(++s,o[s]=r)}o.length=s+1;let c=i.getParameter(n.UNPACK_ROW_LENGTH),l=i.getParameter(n.UNPACK_SKIP_PIXELS),u=i.getParameter(n.UNPACK_SKIP_ROWS);i.pixelStorei(n.UNPACK_ROW_LENGTH,t.width);for(let e=0,s=o.length;e<s;e++){let s=o[e],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%t.width,d=Math.floor(c/t.width),f=l;i.pixelStorei(n.UNPACK_SKIP_PIXELS,u),i.pixelStorei(n.UNPACK_SKIP_ROWS,d),i.texSubImage2D(n.TEXTURE_2D,0,u,d,f,1,r,a,t.data)}e.clearUpdateRanges(),i.pixelStorei(n.UNPACK_ROW_LENGTH,c),i.pixelStorei(n.UNPACK_SKIP_PIXELS,l),i.pixelStorei(n.UNPACK_SKIP_ROWS,u)}}function fe(e,t,r){let c=n.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(c=n.TEXTURE_2D_ARRAY),t.isData3DTexture&&(c=n.TEXTURE_3D);let l=L(e,t),u=t.source;i.bindTexture(c,e.__webglTexture,n.TEXTURE0+r);let d=a.get(u);if(u.version!==d.__version||l===!0){if(i.activeTexture(n.TEXTURE0+r),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Ue.getPrimaries(Ue.workingColorSpace),r=t.colorSpace===``?null:Ue.getPrimaries(t.colorSpace),a=t.colorSpace===``||e===r?n.NONE:n.BROWSER_DEFAULT_WEBGL;i.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,t.flipY),i.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),i.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}i.pixelStorei(n.UNPACK_ALIGNMENT,t.unpackAlignment);let e=b(t.image,!1,o.maxTextureSize);e=Se(t,e);let a=s.convert(t.format,t.colorSpace),f=s.convert(t.type),m=w(t.internalFormat,a,f,t.normalized,t.colorSpace,t.isVideoTexture);I(c,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,C=E(t,e);if(t.isDepthTexture)m=T(t.format===ae,t.type),v&&(_?i.texStorage2D(n.TEXTURE_2D,1,m,e.width,e.height):i.texImage2D(n.TEXTURE_2D,0,m,e.width,e.height,0,a,f,null));else if(t.isDataTexture){if(g.length>0){_&&v&&i.texStorage2D(n.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&i.texSubImage2D(n.TEXTURE_2D,e,0,0,h.width,h.height,a,f,h.data):i.texImage2D(n.TEXTURE_2D,e,m,h.width,h.height,0,a,f,h.data);t.generateMipmaps=!1}else _?(v&&i.texStorage2D(n.TEXTURE_2D,C,m,e.width,e.height),y&&de(t,e,a,f)):i.texImage2D(n.TEXTURE_2D,0,m,e.width,e.height,0,a,f,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&i.texStorage3D(n.TEXTURE_2D_ARRAY,C,m,g[0].width,g[0].height,e.depth);for(let r=0,o=g.length;r<o;r++)if(h=g[r],t.format!==1023){if(a!==null){if(_){if(y){if(t.layerUpdates.size>0){let e=at(h.width,h.height,t.format,t.type);for(let o of t.layerUpdates){let t=h.data.subarray(o*e/h.data.BYTES_PER_ELEMENT,(o+1)*e/h.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,r,0,0,o,h.width,h.height,1,a,t)}}else i.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,r,0,0,0,h.width,h.height,e.depth,a,h.data)}}else i.compressedTexImage3D(n.TEXTURE_2D_ARRAY,r,m,h.width,h.height,e.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&i.texSubImage3D(n.TEXTURE_2D_ARRAY,r,0,0,0,h.width,h.height,e.depth,a,f,h.data):i.texImage3D(n.TEXTURE_2D_ARRAY,r,m,h.width,h.height,e.depth,0,a,f,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&i.texStorage2D(n.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let e=0,r=g.length;e<r;e++)h=g[e],t.format===1023?_?y&&i.texSubImage2D(n.TEXTURE_2D,e,0,0,h.width,h.height,a,f,h.data):i.texImage2D(n.TEXTURE_2D,e,m,h.width,h.height,0,a,f,h.data):a===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&i.compressedTexSubImage2D(n.TEXTURE_2D,e,0,0,h.width,h.height,a,h.data):i.compressedTexImage2D(n.TEXTURE_2D,e,m,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&i.texStorage3D(n.TEXTURE_2D_ARRAY,C,m,e.width,e.height,e.depth),y){if(t.layerUpdates.size>0){let r=at(e.width,e.height,t.format,t.type);for(let o of t.layerUpdates){let t=e.data.subarray(o*r/e.data.BYTES_PER_ELEMENT,(o+1)*r/e.data.BYTES_PER_ELEMENT);i.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,o,e.width,e.height,1,a,f,t)}t.clearLayerUpdates()}else i.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,a,f,e.data)}}else i.texImage3D(n.TEXTURE_2D_ARRAY,0,m,e.width,e.height,e.depth,0,a,f,e.data)}else if(t.isData3DTexture)_?(v&&i.texStorage3D(n.TEXTURE_3D,C,m,e.width,e.height,e.depth),y&&i.texSubImage3D(n.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,a,f,e.data)):i.texImage3D(n.TEXTURE_3D,0,m,e.width,e.height,e.depth,0,a,f,e.data);else if(t.isFramebufferTexture){if(v){if(_)i.texStorage2D(n.TEXTURE_2D,C,m,e.width,e.height);else{let t=e.width,r=e.height;for(let e=0;e<C;e++)i.texImage2D(n.TEXTURE_2D,e,m,t,r,0,a,f,null),t>>=1,r>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in n){let r=n.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),e.parentNode!==r){r.appendChild(e),p.add(t),r.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,e);else{let t=n.RGBA,r=n.RGBA,i=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,t,r,i,e)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=Ce(g[0]);i.texStorage2D(n.TEXTURE_2D,C,m,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&i.texSubImage2D(n.TEXTURE_2D,e,0,0,a,f,h):i.texImage2D(n.TEXTURE_2D,e,m,a,f,h);t.generateMipmaps=!1}else if(_){if(v){let t=Ce(e);i.texStorage2D(n.TEXTURE_2D,C,m,t.width,t.height)}y&&i.texSubImage2D(n.TEXTURE_2D,0,0,0,a,f,e)}else i.texImage2D(n.TEXTURE_2D,0,m,a,f,e);x(t)&&t.mipmapsAutoUpdate===!0&&S(c),d.__version=u.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function pe(e,t,r){if(t.image.length!==6)return;let c=L(e,t),l=t.source;i.bindTexture(n.TEXTURE_CUBE_MAP,e.__webglTexture,n.TEXTURE0+r);let u=a.get(l);if(l.version!==u.__version||c===!0){i.activeTexture(n.TEXTURE0+r);let e=Ue.getPrimaries(Ue.workingColorSpace),a=t.colorSpace===``?null:Ue.getPrimaries(t.colorSpace),d=t.colorSpace===``||e===a?n.NONE:n.BROWSER_DEFAULT_WEBGL;i.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,t.flipY),i.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),i.pixelStorei(n.UNPACK_ALIGNMENT,t.unpackAlignment),i.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(t.image[e],!0,o.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=Se(t,m[e]);let h=m[0],g=s.convert(t.format,t.colorSpace),_=s.convert(t.type),v=w(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,C=u.__version===void 0||c===!0,D=l.dataReady,ee=E(t,h);I(n.TEXTURE_CUBE_MAP,t);let O;if(t.isDepthTexture){if(v=T(t.format===ae,t.type),C){if(y)i.texStorage2D(n.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&C&&i.texStorage2D(n.TEXTURE_CUBE_MAP,ee,v,h.width,h.height);for(let e=0;e<6;e++){O=m[e].mipmaps;for(let r=0;r<O.length;r++){let a=O[r];t.format===1023?y?D&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,r,0,0,a.width,a.height,g,_,a.data):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,r,v,a.width,a.height,0,g,_,a.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?D&&i.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,r,0,0,a.width,a.height,g,a.data):i.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,r,v,a.width,a.height,0,a.data)}}}else{if(O=t.mipmaps,y&&C){O.length>0&&ee++;let e=Ce(m[0]);i.texStorage2D(n.TEXTURE_CUBE_MAP,ee,v,e.width,e.height)}for(let e=0;e<6;e++)if(p){y?D&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,g,_,m[e].data):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,m[e].width,m[e].height,0,g,_,m[e].data);for(let t=0;t<O.length;t++){let r=O[t].image[e].image;y?D&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,r.width,r.height,g,_,r.data):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,r.width,r.height,0,g,_,r.data)}}else{y?D&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,m[e]):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,m[e]);for(let t=0;t<O.length;t++){let r=O[t];y?D&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,r.image[e]):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,r.image[e])}}}x(t)&&t.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),u.__version=l.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function he(e,t,r,o,c,u){let d=s.convert(r.format,r.colorSpace),f=s.convert(r.type),p=w(r.internalFormat,d,f,r.normalized,r.colorSpace),m=a.get(t),h=a.get(r);if(h.__renderTarget=t,!m.__hasExternalTextures){let e=Math.max(1,t.width>>u),r=Math.max(1,t.height>>u);c===n.TEXTURE_3D||c===n.TEXTURE_2D_ARRAY?i.texImage3D(c,u,p,e,r,t.depth,0,d,f,null):i.texImage2D(c,u,p,e,r,0,d,f,null)}i.bindFramebuffer(n.FRAMEBUFFER,e),be(t)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,o,c,h.__webglTexture,0,z(t)):(c===n.TEXTURE_2D||c>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,o,c,h.__webglTexture,u),i.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(e,t,r){if(n.bindRenderbuffer(n.RENDERBUFFER,e),t.depthBuffer){let i=t.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(t.stencilBuffer,a),s=t.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(t)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,z(t),o,t.width,t.height):r?n.renderbufferStorageMultisample(n.RENDERBUFFER,z(t),o,t.width,t.height):n.renderbufferStorage(n.RENDERBUFFER,o,t.width,t.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,s,n.RENDERBUFFER,e)}else{let e=t.textures;for(let i=0;i<e.length;i++){let a=e[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),u=w(a.internalFormat,o,c,a.normalized,a.colorSpace);be(t)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,z(t),u,t.width,t.height):r?n.renderbufferStorageMultisample(n.RENDERBUFFER,z(t),u,t.width,t.height):n.renderbufferStorage(n.RENDERBUFFER,u,t.width,t.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(e,t,r){let o=t.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(n.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=a.get(t.depthTexture);s.__renderTarget=t;let c=o?t.depthTexture.image[0]:t.depthTexture.image;s.__webglTexture&&c.width===t.width&&c.height===t.height||(c.width=t.width,c.height=t.height,t.depthTexture.needsUpdate=!0),o?oe(t.depthTexture,0):ie(t.depthTexture,0);let u=s.__webglTexture,d=z(t),f=o?n.TEXTURE_CUBE_MAP_POSITIVE_X+r:n.TEXTURE_2D,p=t.depthTexture.format===1027?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)be(t)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,p,f,u,0,d):n.framebufferTexture2D(n.FRAMEBUFFER,p,f,u,0);else if(t.depthTexture.format===1027)be(t)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,p,f,u,0,d):n.framebufferTexture2D(n.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(e){let t=a.get(e),r=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(r)for(let n=0;n<6;n++)_e(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?_e(t.__webglFramebuffer[0],e,0):_e(t.__webglFramebuffer,e,0)}else if(r){t.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(i.bindFramebuffer(n.FRAMEBUFFER,t.__webglFramebuffer[r]),t.__webglDepthbuffer[r]===void 0)t.__webglDepthbuffer[r]=n.createRenderbuffer(),ge(t.__webglDepthbuffer[r],e,!1);else{let i=e.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,a=t.__webglDepthbuffer[r];n.bindRenderbuffer(n.RENDERBUFFER,a),n.framebufferRenderbuffer(n.FRAMEBUFFER,i,n.RENDERBUFFER,a)}}else if(e.texture.mipmaps.length>0?i.bindFramebuffer(n.FRAMEBUFFER,t.__webglFramebuffer[0]):i.bindFramebuffer(n.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=n.createRenderbuffer(),ge(t.__webglDepthbuffer,e,!1);else{let r=e.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,i),n.framebufferRenderbuffer(n.FRAMEBUFFER,r,n.RENDERBUFFER,i)}i.bindFramebuffer(n.FRAMEBUFFER,null)}let ye=[];function z(e){return Math.min(o.maxSamples,e.samples)}function be(e){let t=a.get(e);return e.samples>0&&r.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function xe(e){let t=c.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function Se(e,n){let r=e.colorSpace,i=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||r!==`srgb-linear`&&r!==``&&(Ue.getTransfer(r)===`srgb`?(i!==1023||a!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):t(`WebGLTextures: Unsupported texture color space:`,r)),n}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=P;return e>=o.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+o.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ie,this.setTexture2DArray=function(e,t){let r=a.get(e);e.isRenderTargetTexture===!1&&e.version>0&&r.__version!==e.version?fe(r,e,t):(e.isExternalTexture&&(r.__webglTexture=e.sourceTexture?e.sourceTexture:null),i.bindTexture(n.TEXTURE_2D_ARRAY,r.__webglTexture,n.TEXTURE0+t))},this.setTexture3D=function(e,t){let r=a.get(e);e.isRenderTargetTexture===!1&&e.version>0&&r.__version!==e.version?fe(r,e,t):i.bindTexture(n.TEXTURE_3D,r.__webglTexture,n.TEXTURE0+t)},this.setTextureCube=oe,this.rebindTextures=function(e,t,r){let i=a.get(e);t!==void 0&&he(i.__webglFramebuffer,e,e.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),r!==void 0&&ve(e)},this.setupRenderTarget=function(e){let t=e.texture,r=a.get(e),o=a.get(t);e.addEventListener(`dispose`,k),D(e);let l=e.textures,u=e.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=n.createTexture()),o.__version=t.version,c.memory.textures++),u){r.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){r.__webglFramebuffer[e]=[];for(let i=0;i<t.mipmaps.length;i++)r.__webglFramebuffer[e][i]=n.createFramebuffer()}else r.__webglFramebuffer[e]=n.createFramebuffer()}else{if(t.mipmaps.length>0){r.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)r.__webglFramebuffer[e]=n.createFramebuffer()}else r.__webglFramebuffer=n.createFramebuffer();if(d)for(let e=0,t=l.length;e<t;e++){let t=a.get(l[e]);t.__webglTexture===void 0&&(t.__webglTexture=n.createTexture(),c.memory.textures++)}if(e.samples>0&&be(e)===!1){r.__webglMultisampledFramebuffer=n.createFramebuffer(),r.__webglColorRenderbuffer=[],i.bindFramebuffer(n.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let t=0;t<l.length;t++){let i=l[t];r.__webglColorRenderbuffer[t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,r.__webglColorRenderbuffer[t]);let a=s.convert(i.format,i.colorSpace),o=s.convert(i.type),c=w(i.internalFormat,a,o,i.normalized,i.colorSpace,e.isXRRenderTarget===!0),u=z(e);n.renderbufferStorageMultisample(n.RENDERBUFFER,u,c,e.width,e.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+t,n.RENDERBUFFER,r.__webglColorRenderbuffer[t])}n.bindRenderbuffer(n.RENDERBUFFER,null),e.depthBuffer&&(r.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(r.__webglDepthRenderbuffer,e,!0)),i.bindFramebuffer(n.FRAMEBUFFER,null)}}if(u){i.bindTexture(n.TEXTURE_CUBE_MAP,o.__webglTexture),I(n.TEXTURE_CUBE_MAP,t);for(let i=0;i<6;i++)if(t.mipmaps.length>0)for(let a=0;a<t.mipmaps.length;a++)he(r.__webglFramebuffer[i][a],e,t,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else he(r.__webglFramebuffer[i],e,t,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);x(t)?S(n.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),i.unbindTexture()}else if(d){for(let t=0,o=l.length;t<o;t++){let o=l[t],s=a.get(o),c=n.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(c=e.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),i.bindTexture(c,s.__webglTexture),I(c,o),he(r.__webglFramebuffer,e,o,n.COLOR_ATTACHMENT0+t,c,0),x(o)&&S(c)}i.unbindTexture()}else{let a=n.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(a=e.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),i.bindTexture(a,o.__webglTexture),I(a,t),t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)he(r.__webglFramebuffer[i],e,t,n.COLOR_ATTACHMENT0,a,i);else he(r.__webglFramebuffer,e,t,n.COLOR_ATTACHMENT0,a,0);x(t)?S(a):t.mipmaps.length>0&&n.texParameteri(a,n.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),i.unbindTexture()}e.depthBuffer&&ve(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(x(r)&&r.mipmapsAutoUpdate===!0){let t=C(e),n=a.get(r).__webglTexture;i.bindTexture(t,n),S(t),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(be(e)===!1){let t=e.textures,r=e.width,o=e.height,s=n.COLOR_BUFFER_BIT,c=e.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,l=a.get(e),d=t.length>1;if(d)for(let e=0;e<t.length;e++)i.bindFramebuffer(n.FRAMEBUFFER,l.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+e,n.RENDERBUFFER,null),i.bindFramebuffer(n.FRAMEBUFFER,l.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+e,n.TEXTURE_2D,null,0);i.bindFramebuffer(n.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?i.bindFramebuffer(n.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):i.bindFramebuffer(n.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let i=0;i<t.length;i++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(s|=n.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(s|=n.STENCIL_BUFFER_BIT)),d){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,l.__webglColorRenderbuffer[i]);let e=a.get(t[i]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e,0)}n.blitFramebuffer(0,0,r,o,0,0,r,o,s,n.NEAREST),u===!0&&(ye.length=0,ye.push(n.COLOR_ATTACHMENT0+i),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&ye.push(c),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(i.bindFramebuffer(n.READ_FRAMEBUFFER,null),i.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),d)for(let e=0;e<t.length;e++){i.bindFramebuffer(n.FRAMEBUFFER,l.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+e,n.RENDERBUFFER,l.__webglColorRenderbuffer[e]);let r=a.get(t[e]).__webglTexture;i.bindFramebuffer(n.FRAMEBUFFER,l.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+e,n.TEXTURE_2D,r,0)}i.bindFramebuffer(n.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&u){let t=e.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=be,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?j(t):A(t))}g.clear(),p.clear()}}function vi(e,t){function n(n,r=``){let i,a=Ue.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var yi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bi=`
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

}`,xi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new D(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new F({vertexShader:yi,fragmentShader:bi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new Se(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Si=class extends Re{constructor(e,t){super();let n=this,r=null,i=1,a=null,s=`local-floor`,c=1,l=null,u=null,d=null,p=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,_=new xi,v={},y=t.getContextAttributes(),b=null,S=null,w=[],E=[],ee=new R,O=null,k=null,A=new ut;A.viewport=new T;let j=new ut;j.viewport=new T;let te=[A,j],M=new $e,N=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new pe,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new pe,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new pe,w[e]=t),t.getHandSpace()};function P(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<w.length;e++){let t=E[e];t!==null&&(E[e]=null,w[e].disconnect(t))}N=null,ne=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),m=null,p=null,d=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,s=null;y.depth&&(s=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?ae:dt,a=y.stencil?re:o);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:i};d=this.getBinding(),p=d.createProjectionLayer(c),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new C(p.textureWidth,p.textureHeight,{format:Ve,type:x,depthTexture:new f(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new C(m.framebufferWidth,m.framebufferHeight,{format:Ve,type:x,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(s),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=A.near=t,M.far=j.far=A.far=n,(N!==M.near||ne!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,ne=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;se(M,i);for(let e=0;e<a.length;e++)se(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,M,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=oe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(p!==null||m!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let le=null;function I(t,i){if(u=i.getViewerPose(l||a),h=i,u!==null){let t=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=d.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new ut,o.layers.enable(n),o.viewport=new T,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new D,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=E[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let L=new bt;L.setAnimationLoop(I),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},Ci=new z,wi=new B;wi.set(-1,0,0,0,1,0,0,0,1);function Ti(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ke(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ci.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(wi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ei(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Di=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function ki(){return Oi===null&&(Oi=new s(Di,16,16,Ye,le),Oi.name=`DFG_LUT`,Oi.minFilter=me,Oi.magFilter=me,Oi.wrapS=ke,Oi.wrapT=ke,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Ai=class{constructor(e={}){let{canvas:n=he(),context:r=null,depth:a=!0,stencil:s=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:h=x}=e;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=r.getContextAttributes().alpha}else g=c;let v=h,b=new Set([i,rt,Ae]),S=new Set([x,o,ce,re,I,y]),w=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[]},O=null,k=null,A=[],j=[],te=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,ie=null,ae=null,oe=null;this._outputColorSpace=_t;let se=0,L=0,R=null,ue=-1,de=null,fe=new T,pe=new T,me=null,ge=new K(0),_e=0,ve=n.width,be=n.height,xe=1,Se=null,Ce=null,we=new T(0,0,ve,be),Te=new T(0,0,ve,be),Ee=!1,De=new E,Oe=new ne,ke=!1,je=!1,Me=new z,Ne=new _,Pe=new T,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Le(){return R===null?xe:1}let B=r;function Re(e,t){return n.getContext(e,t)}let ze,Be,V,Ve,H,U,He,We,Ge,Ke,qe,Je,Ye,G,Xe,Ze,$e,tt,nt,it,q,J,at;try{let e={alpha:!0,depth:a,stencil:s,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r187`),n.addEventListener(`webglcontextlost`,st,!1),n.addEventListener(`webglcontextrestored`,ct,!1),n.addEventListener(`webglcontextcreationerror`,lt,!1),B===null){let t=`webgl2`;if(B=Re(t,e),B===null)throw Re(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw n.removeEventListener(`webglcontextlost`,st,!1),n.removeEventListener(`webglcontextrestored`,ct,!1),n.removeEventListener(`webglcontextcreationerror`,lt,!1),t(`WebGLRenderer: `+e.message),e}function ot(){ze=new Yt(B),ze.init(),q=new vi(B,ze),Be=new kt(B,ze,e,q),V=new gi(B,ze),Be.reversedDepthBuffer&&m&&V.buffers.depth.setReversed(!0),ie=B.createFramebuffer(),ae=B.createFramebuffer(),oe=B.createFramebuffer(),Ve=new Qt(B),H=new Xr,U=new _i(B,ze,V,H,Be,q,Ve),He=new Jt(N),We=new xt(B),J=new Dt(B,We),Ge=new Xt(B,We,Ve,J),Ke=new en(B,Ge,We,J,Ve),tt=new $t(B,Be,U),Xe=new At(H),qe=new Yr(N,He,ze,Be,J,Xe),Je=new Ti(N,H),Ye=new ei,G=new si(ze),$e=new Et(N,He,V,Ke,g,u),Ze=new hi(N,Ke,Be),at=new Ei(B,Ve,Be,V),nt=new Ot(B,ze,Ve),it=new Zt(B,ze,Ve),Ve.programs=qe.programs,N.capabilities=Be,N.extensions=ze,N.properties=H,N.renderLists=Ye,N.shadowMap=Ze,N.state=V,N.info=Ve}v!==1009&&(te=new nn(v,n.width,n.height,l,a,s));let Y=new Si(N,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ve,be,!1))},this.getSize=function(e){return e.set(ve,be)},this.setSize=function(e,t,r=!0){Y.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,be=t,n.width=Math.floor(e*xe),n.height=Math.floor(t*xe),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),te!==null&&te.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(ve*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,t,r){ve=e,be=t,xe=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(v===1009)t(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),V.viewport(fe.copy(we).multiplyScalar(Le()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),V.scissor(pe.copy(Te).multiplyScalar(Le()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){V.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=b.has(t)}if(e){let e=R.texture.type,t=S.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(w[0]=i,w[1]=a,w[2]=o,w[3]=r,B.clearBufferuiv(B.COLOR,0,w)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,B.clearBufferiv(B.COLOR,0,D))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,st,!1),n.removeEventListener(`webglcontextrestored`,ct,!1),n.removeEventListener(`webglcontextcreationerror`,lt,!1),$e.dispose(),Ye.dispose(),G.dispose(),U.dispose(),H.dispose(),He.dispose(),Ke.dispose(),Ge.dispose(),J.dispose(),at.dispose(),qe.dispose(),Y.dispose(),Y.removeEventListener(`sessionstart`,gt),Y.removeEventListener(`sessionend`,vt),yt.stop()};function st(e){e.preventDefault(),et(`WebGLRenderer: Context Lost.`),P=!0}function ct(){et(`WebGLRenderer: Context Restored.`),P=!1;let e=Ve.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;ot(),Ve.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function lt(e){t(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),H.remove(e)}function ft(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Fe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ge.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;J.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=We.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*Le()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*Le()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(ze.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?We.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),ke===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,jt(e,t,r),e.side=0,e.needsUpdate=!0,jt(e,t,r),e.side=2):jt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),k=G.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),F!==null&&F.updateLights(k.state.lightsArray),je=this.localClippingEnabled,ke=Xe.init(this.clippingPlanes,je),ke===!0&&Xe.setGlobalState(this.clippingPlanes,t),F!==null&&Ze.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),k=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ze.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){yt.stop()}function vt(){yt.start()}let yt=new bt;yt.setAnimationLoop(ht),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){mt=e,Y.setAnimationLoop(e),e===null?yt.stop():yt.start()},Y.addEventListener(`sessionstart`,gt),Y.addEventListener(`sessionend`,vt),this.render=function(e,n){if(n!==void 0&&n.isCamera!==!0){t(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,n);let r=Y.enabled===!0&&Y.isPresenting===!0,i=te!==null&&(R===null||r)&&te.begin(N,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),n.parent===null&&n.matrixWorldAutoUpdate===!0&&n.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(n),n=Y.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,n,R),k=G.get(e,j.length),k.init(n),k.state.textureUnits=U.getTextureUnits(),j.push(k),Me.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),n.isArrayCamera?Oe.setFromArrayCamera(n):De.setFromProjectionMatrix(Me,Qe,n.reversedDepth),je=this.localClippingEnabled,ke=Xe.init(this.clippingPlanes,je),O=Ye.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&X(e,n,-1/0,N.sortObjects)}X(e,n,0,N.sortObjects),O.finish(),F!==null&&F.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(Se,Ce),Ie=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ie&&$e.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),ke===!0&&Xe.beginShadows();let a=k.state.shadowsArray;if(Ze.render(a,e,n),ke===!0&&Xe.endShadows(),(i&&te.hasRenderPass())===!1){let t=O.opaque,r=O.transmissive;if(k.setupLights(),n.isArrayCamera){let i=n.cameras;if(r.length>0)for(let n=0,a=i.length;n<a;n++)St(t,r,e,i[n]);Ie&&$e.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Z(O,e,n,n.viewport)}}else r.length>0&&St(t,r,e,n),Ie&&$e.render(e),Z(O,e,n)}R!==null&&L===0&&(U.updateMultisampleRenderTarget(R),U.updateRenderTargetMipmap(R)),i&&te.end(N),e.isScene===!0&&e.onAfterRender(N,e,n),J.resetDefaultState(),ue=-1,de=null,j.pop(),j.length>0?(k=j[j.length-1],U.setTextureUnits(k.state.textureUnits),ke===!0&&Xe.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,F!==null&&F.renderEnd()};function X(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Pe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Me);let i=Ke.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Pe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Pe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Pe.copy(e.boundingSphere.center)),Pe.applyMatrix4(e.matrixWorld).applyMatrix4(Me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Pe.z,s,t)}}else a.visible&&O.push(e,i,a,n,Pe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)X(i[e],t,n,r)}function Z(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),ke===!0&&Xe.setGlobalState(N.clippingPlanes,n),r&&V.viewport(fe.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ze.has(`EXT_color_buffer_half_float`)||ze.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new C(1,1,{generateMipmaps:!0,type:e?le:x,minFilter:M,samples:Math.max(4,Be.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}let i=k.state.transmissionRenderTarget[r.id],a=r.viewport||fe;i.setSize(a.z*N.transmissionResolutionScale,a.w*N.transmissionResolutionScale);let o=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(i),N.getClearColor(ge),_e=N.getClearAlpha(),_e<1&&N.setClearColor(0xffffff,.5),N.clear(),Ie&&$e.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),ke===!0&&Xe.setGlobalState(N.clippingPlanes,r),Ct(e,n,r),U.updateMultisampleRenderTarget(i),U.updateRenderTargetMipmap(i),ze.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(i),U.updateRenderTargetMipmap(i))}N.setRenderTarget(o,c,l),N.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),N.toneMapping=u}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function jt(e,t,n){t.isScene!==!0&&(t=Fe);let r=H.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Pt(e,s),d}else s.uniforms=qe.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),Pt(e,s),r.needsLights=Lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Mt(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=jt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=fr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Pt(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=Fe),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=R===null?N.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ue.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=k.state.lights;if(ke===!0&&(je===!0||e!==de)){let t=e===de&&r.id===ue;Xe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Xe.numPlanes||v.numIntersection!==Xe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Mt(r,t,i,s,h):jt(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(V.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,Ne.setFromMatrixPosition(e.matrixWorld)),Be.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,U),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,U),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,U),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,U)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,U),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,U),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&tt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=ki()),w){if(E.setValue(B,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&It(D,T),a&&r.fog===!0&&Je.refreshFogUniforms(D,a),Je.refreshMaterialUniforms(D,r,xe,be,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ee,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}fr.upload(B,Nt(v),D,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(fr.upload(B,Nt(v),D,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,S),at.bind(n,S)}}return S}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,se=t,L=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,V.viewport(fe),V.scissor(pe),V.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(we).multiplyScalar(xe).floor(),pe.copy(Te).multiplyScalar(xe).floor(),me=Ee;if(n!==0&&(r=ie),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(fe),V.scissor(pe),V.setScissorTest(me),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Rt(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Be.textureFormatReadable(e.format),t.__typeReadable=Be.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,n,r,i,a,o,s,c=0){if(!(e&&e.isWebGLRenderTarget)){t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let l=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&s!==void 0&&(l=l[s],Array.isArray(l)&&(l=l[0])),l){V.bindFramebuffer(B.FRAMEBUFFER,l);try{let s=e.textures[c],l=s.format,u=s.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+c);let d=Rt(s);if(d.__formatReadable===!1){t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(d.__typeReadable===!1){t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}n>=0&&n<=e.width-i&&r>=0&&r<=e.height-a&&B.readPixels(n,r,i,a,q.convert(l),q.convert(u),o)}finally{let e=R===null?null:H.get(R).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=Rt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,q.convert(l),q.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=R===null?null:H.get(R).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ye(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=q.convert(t.format),_=q.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,ae),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){se=0,L=0,R=null,V.reset(),J.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ue._getUnpackColorSpace()}};function ji(e,t,n,r){let i=new st,a=new R,o=new AbortController,s={signal:o.signal},c=document.createElement(`div`);c.id=`hint`,c.hidden=!0,e.after(c);let l,u=0,d=0,f=r=>{let o=e.getBoundingClientRect();a.set(2*(r.clientX-o.x)/o.width-1,1-2*(r.clientY-o.y)/o.height),i.setFromCamera(a,t);for(let{object:e}of i.intersectObjects(Array.from(n.keys()))){let t=e;for(;t?.visible&&!n.has(t);)t=t.parent;if(t?.visible)return n.get(t)}},p=(e,t)=>{c.hidden=!1,c.textContent=t,c.style.left=Math.max(8,Math.min(innerWidth-c.offsetWidth-8,e.clientX+12))+`px`,c.style.top=Math.max(8,e.clientY-48)+`px`};return e.addEventListener(`pointerdown`,e=>{clearTimeout(d),l=e.isPrimary&&e.button===0?e:void 0,c.hidden=!0},s),e.addEventListener(`pointermove`,t=>{if(l&&Math.hypot(t.clientX-l.clientX,t.clientY-l.clientY)>6&&(l=void 0),t.buttons||t.pointerType!==`mouse`||t.timeStamp-u<60)return;u=t.timeStamp;let n=f(t);e.style.cursor=n?`pointer`:`grab`,c.hidden=!n,n&&p(t,n.label)},s),e.addEventListener(`pointercancel`,()=>{l=void 0},s),e.addEventListener(`pointerleave`,e=>{e.pointerType===`mouse`&&(c.hidden=!0)},s),e.addEventListener(`pointerup`,e=>{if(l?.pointerId===e.pointerId){let t=f(e);t&&(e.pointerType!==`mouse`&&(p(e,t.label),d=window.setTimeout(()=>c.hidden=!0,950)),r(t.action,t.label))}l=void 0},s),()=>{clearTimeout(d),o.abort(),c.remove()}}var Mi=[[-3.1,.02,5.1],[7.3,.01,1.9],[-10.6,.02,5.2],[1,.02,-4.5],[-5.4,1.52,8.9]];function Ni(e,t){let n=Mi.map(([n,r,i],o)=>{let s=e.settings.world*Mi.length+o,c=new a,l=new J,u=[0xa91934,87411,1472600,0x9a296b,0xfd6a42][o],d=0xffba43;l.box(u,0,.19,0,.43,.36,.43).box(u,0,.36,0,.47,.09,.47),l.box(d,0,.215,0,.058,.402,.48).box(d,0,.215,0,.48,.402,.058);for(let e of[-1,1])l.ring(d,e*.066,.47,0,.065,.017);c.add(l.mesh()),c.position.set(n,r,i),c.visible=!t.has(s),e.scene.add(c);let f=e.glow(new _(0,.52,0),d,.82,.7,c);return e.interact(c,`Unwrap a present`,()=>{c.visible=!1,t.add(s),e.event(`chime`,c.position),e.event(`gift`)}),{sparkle:f,gift:c}});return{update({time:t}){n.forEach(({gift:n,sparkle:r},i)=>{n.rotation.y=.26*Math.cos(i+t*.7),r.opacity=e.settings.reduceFlashes?.45:.6+.43*Math.sin(2*t+i)})}}}var Pi={type:`change`},Fi={type:`start`},Ii={type:`end`},Li=new U,Ri=new vt,zi=Math.cos(70*tt.DEG2RAD),Bi=new _,Vi=2*Math.PI,Q={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Hi=1e-6,Ui=class extends Me{constructor(e,t=null){super(e,t),this.state=Q.NONE,this.target=new _,this.cursor=new _,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:qe.ROTATE,MIDDLE:qe.DOLLY,RIGHT:qe.PAN},this.touches={ONE:r.ROTATE,TWO:r.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new _,this._lastQuaternion=new l,this._lastTargetPosition=new _,this._quat=new l().setFromUnitVectors(e.up,new _(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new A,this._sphericalDelta=new A,this._scale=1,this._panOffset=new _,this._rotateStart=new R,this._rotateEnd=new R,this._rotateDelta=new R,this._panStart=new R,this._panEnd=new R,this._panDelta=new R,this._dollyStart=new R,this._dollyEnd=new R,this._dollyDelta=new R,this._dollyDirection=new _,this._mouse=new R,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gi.bind(this),this._onPointerDown=Wi.bind(this),this._onPointerUp=Ki.bind(this),this._onContextMenu=$i.bind(this),this._onMouseWheel=Yi.bind(this),this._onKeyDown=Xi.bind(this),this._onTouchStart=Zi.bind(this),this._onTouchMove=Qi.bind(this),this._onMouseDown=qi.bind(this),this._onMouseMove=Ji.bind(this),this._interceptControlDown=ea.bind(this),this._interceptControlUp=ta.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=Q.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pi),this.update(),this.state=Q.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Bi.copy(t).sub(this.target),Bi.applyQuaternion(this._quat),this._spherical.setFromVector3(Bi),this.autoRotate&&this.state===Q.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Vi:n>Math.PI&&(n-=Vi),r<-Math.PI?r+=Vi:r>Math.PI&&(r-=Vi),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Bi.setFromSpherical(this._spherical),Bi.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Bi.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new _(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new _(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Bi.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Li.origin.copy(this.object.position),Li.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Li.direction))<zi?this.object.lookAt(this.target):(Ri.setFromNormalAndCoplanarPoint(this.object.up,this.target),Li.intersectPlane(Ri,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Hi||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Hi||this._lastTargetPosition.distanceToSquared(this.target)>Hi?(this.dispatchEvent(Pi),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Vi/60/60*this.autoRotateSpeed:Vi/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bi.setFromMatrixColumn(t,0),Bi.multiplyScalar(-e),this._panOffset.add(Bi)}_panUp(e,t){this.screenSpacePanning===!0?Bi.setFromMatrixColumn(t,1):(Bi.setFromMatrixColumn(t,0),Bi.crossVectors(this.object.up,Bi)),Bi.multiplyScalar(e),this._panOffset.add(Bi)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Bi.copy(r).sub(this.target);let i=Bi.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vi*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Vi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vi*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new R,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Wi(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function Gi(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Ki(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Ii),this.state=Q.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function qi(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Q.DOLLY;break;case qe.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Q.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Q.ROTATE}break;case qe.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Q.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Q.PAN}break;default:this.state=Q.NONE}this.state!==Q.NONE&&this.dispatchEvent(Fi)}function Ji(e){switch(this.state){case Q.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Q.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Q.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Yi(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Q.NONE&&(e.preventDefault(),this.dispatchEvent(Fi),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ii))}function Xi(e){this.enabled!==!1&&this._handleKeyDown(e)}function Zi(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case r.ROTATE:if(this.enableRotate===!1){this.state=Q.NONE;break}this._handleTouchStartRotate(e),this.state=Q.TOUCH_ROTATE;break;case r.PAN:if(this.enablePan===!1){this.state=Q.NONE;break}this._handleTouchStartPan(e),this.state=Q.TOUCH_PAN;break;default:this.state=Q.NONE}break;case 2:switch(this.touches.TWO){case r.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Q.TOUCH_DOLLY_PAN;break;case r.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Q.TOUCH_DOLLY_ROTATE;break;default:this.state=Q.NONE}break;default:this.state=Q.NONE}this.state!==Q.NONE&&this.dispatchEvent(Fi)}function Qi(e){switch(this._trackPointer(e),this.state){case Q.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Q.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Q.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Q.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Q.NONE}}function $i(e){this.enabled!==!1&&e.preventDefault()}function ea(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function ta(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var na=class{positions=[];colors=[];indices=[];ring(e,t,n=!0){let r=this.positions.length/3;for(let i=0;i<e;i++){let[a,o,s,c]=t(i*2*Math.PI/e,i);if(this.positions.push(a,o,s),this.colors.push(c.r,c.g,c.b),n){let t=r+i,n=r+(i+1)%e;this.indices.push(t-e,n-e,t,t,n-e,n)}}}geometry(){let e=new nt;return e.setAttribute(`position`,new j(this.positions,3)),e.setAttribute(`color`,new j(this.colors,3)),e.setIndex(this.indices),e.computeVertexNormals(),e}};function ra(e,t,n,r){let i=new w(t,n,r.length),a=new Ne;return r.forEach(({x:e,y:t,z:n,sx:r,sy:o,sz:s,angle:c,tint:l},u)=>{a.position.set(e,t,n),a.rotation.y=c??0,a.scale.set(r,o,s),a.updateMatrix(),i.setMatrixAt(u,a.matrix),l!==void 0&&i.setColorAt(u,new K(l))}),i.receiveShadow=!0,e.add(i),i}function ia(){return new Ee({vertexColors:!0,roughness:.93})}var aa={centerZ:-24,radius:80,tableRadius:60,tile:20},{centerZ:oa,radius:sa}=aa,ca=sa*2+1,la=(e,t)=>(t-oa+sa)*ca+e+sa,{smoothstep:ua,lerp:da,clamp:fa}=tt,pa=[[-62,-42,16,15],[-44,-67,14,12],[-15,-72,18,20],[4,-73,15,23],[28,-72,14,19],[50,-54,18,13],[64,-10,14,11],[28,15,15,9],[-43,13,20,9],[-26,-26,14,13],[-7,-29,11,10],[9,-42,14,18],[25,-45,13,14],[20,-24,11,8]],ma=class{heights=new Float32Array(ca*ca);gaps=new Float32Array(ca*ca).fill(1/0);constructor(e,t){let n=new Float32Array(ca*ca);for(let t=0;t<e.length;t+=.5){let r=e.point(t),i=ua(t,e.highStart,e.highStart+5)*(1-ua(t,e.highEnd-6,e.highEnd));for(let e=Math.floor(r.z)-9;e<=r.z+9;e++)for(let t=Math.floor(r.x)-9;t<=r.x+9;t++){let a=la(t,e),o=Math.hypot(t-r.x,e-r.z);o>=this.gaps[a]||(this.gaps[a]=o,n[a]=(r.y-1.25)*(1-i))}}for(let r=oa-sa;r<=oa+sa;r++)for(let i=-sa;i<=sa;i++){let a=la(i,r),o=Math.sin(.33*i+.15*r)+.65*Math.cos(.59*r-.2*i)+.3*Math.sin(1.4*i+r),s=0;for(let[e,t,n,a]of pa)s=Math.max(s,a*(1-Math.hypot(i-e,r-t)/n));let c=1.45+.6*o+s*(1+.08*o),l=da(n[a],c,ua(this.gaps[a],2.2,8));for(let t of e.stations){if(t.kind===`village`)continue;let e=t.kind===`town`?11:6,n=i-t.position.x,a=r-t.position.z,o=Math.abs(n*t.forward.x+a*t.forward.z),s=n*t.inward.x+a*t.inward.z,c=Math.max(o-e,s-e-2,-s-5);l=da(t.position.y-1.25,l,ua(c,0,4))}l*=ua(Math.hypot(i,r),22,29),t&&(l*=1-ua(Math.max(Math.abs(i),Math.abs(r-oa)),55,60)),this.heights[a]=l}}height=(e,t)=>{e=fa(e,-sa,sa),t=fa(t,oa-sa,oa+sa);let n=Math.min(Math.floor(e),sa-1),r=Math.min(Math.floor(t),oa+sa-1),i=la(n,r),a=this.heights;return da(da(a[i],a[i+1],e-n),da(a[i+ca],a[i+ca+1],e-n),t-r)};trackGap(e,t){return this.gaps[la(Math.round(e),Math.round(t))]}},{sin:ha,cos:ga,abs:_a,hypot:va}=Math,ya=tt.smoothstep;function ba(e,t){let n=va(e,t)*(1-ya(e,6,10)*ya(t,7,11)*(1-ya(t,17,24))*(1-ya(e,16,21))),r=2.65+1.6*ha(e*.39+t*.08)+1.13*ga(t*.43-e*.11)+.36*ha(t*.9+e*.79);return ya(n,21,34)*r+ya(n,17,23)*(.28+.24*ga(2*e+t)*ha(t*1.9))}function xa(e){let t=e.settings.tabletop,n=new Se(t?46:110,t?46:110,84,84).rotateX(-Math.PI/2),r=n.getAttribute(`position`),i=new Float32Array(r.count*3),a=new K(e.settings.world===3?0xfff6eb:0xf2f7ff);for(let n=0;n<r.count;n++){let o=r.getX(n),s=r.getZ(n),c=t?1-ya(Math.max(_a(o),_a(s)),21,23):1;r.setY(n,ba(o,s)*c);let l=.94+.032*ha(o*2+s)+.023*ga(s*1.36)-.03*e.random();i.set([a.r*l,a.g*l,a.b*l],n*3)}n.setAttribute(`color`,new Je(i,3)),n.computeVertexNormals();let o=new G(n,ia());o.receiveShadow=!0,e.scene.add(o)}function Sa(e,t){let{random:n,settings:r}=e,i=new na,a=[4808064,9883371,3555941,0xb05c71,4020619,3425121],o=[1,.79,1.85,.82,.76,.67],s=new K(a[r.world]),c=new K(r.world===3?0xffefea:0xe6f3ff);for(let e=0;e<2;e++){let a=Array.from({length:248},(i,a)=>{let s=2*Math.PI*a/248,c=ha(23*s+e)+ga(42*s+e)*.7+(n()-.5)*2,l=1.4*ga(4*s+e*3)+ha(11*s)*1.6+ha(17*s+e)*1.2;return{height:(8+e*3.8+l+c*.8)*o[r.world]*(t?1.65:1),distance:(t?aa.radius+3:39)+12*e+l-c*1.6,seam:.54+.08*c+n()*.13,shade:.89+.12*c}});for(let e=0;e<=9;e++)i.ring(248,(t,r)=>{let i=a[r],o=(e+.63*n())/9,l=i.distance-14*(1-o),u=Math.min(o,1.6*(1.36-o)),d=i.height*u-2*(1-u),f=s.clone().lerp(c,ya(u,i.seam-.08,i.seam+.05));return f.multiplyScalar(i.shade*(.77+.22*n())),[-l*ha(t),d,l*ga(t),f]},e>0)}let l=new ct({vertexColors:!0,flatShading:!0,side:2}),u=new G(i.geometry(),l);t&&(u.position.z=aa.centerZ),e.scene.add(u)}function Ca(e,t){let{tile:n,centerZ:r}=aa,i=e.settings.tabletop?aa.tableRadius:aa.radius,a=ia(),o=new K(e.settings.world===3?0xfff6eb:0xf2f7ff),s=new K(e.settings.world===3?9851198:5793667),c=new K,l=new _,u=t.height;for(let t=-i;t<i;t+=n)for(let d=r-i;d<r+i;d+=n){let r=new Se(n,n,n,n).rotateX(-Math.PI/2),i=r.attributes.position,f=new Float32Array(i.count*3);for(let e=0;e<i.count;e++){let a=t+n/2+i.getX(e),p=d+n/2+i.getZ(e),m=u(a,p);i.setXYZ(e,a,m,p),l.set(u(a-1,p)-u(a+1,p),2,u(a,p-1)-u(a,p+1)).normalize(),r.attributes.normal.setXYZ(e,l.x,l.y,l.z);let h=(1-ya(l.y,.52,.87))*(1-ya(m,11,17));c.copy(o).lerp(s,h).multiplyScalar(.94+.03*ha(2*a+p)+.02*ga(p*1.36)),c.toArray(f,e*3)}r.setAttribute(`color`,new Je(f,3));let p=new G(r,a);p.receiveShadow=!0,e.scene.add(p)}}function wa(e,t){t?Ca(e,t):xa(e),e.settings.tabletop||Sa(e,!!t)}var{smoothstep:Ta,lerp:Ea}=tt;function Da(e,t,n,r,i=!1){let a=1-Ta(t,.55,1.35);n.copy(e.position).addScaledVector(e.inward,-6.5-3*a).addScaledVector(e.forward,-4.5+2.6*a),n.y+=i?5.8+1.5*a:2.65,r.copy(e.position).addScaledVector(e.inward,1.7+.6*a).addScaledVector(e.forward,.9-1.1*a),r.y+=1.05}var Oa=class{mode;shot=`opening`;world;layout;station;tabletop;elapsed=0;motionTime=0;travel=0;sequence=0;trackside=new _;verge=new _;side=new _;previous;nextShot(e,t){let n=e.at(Math.min(14,Math.abs(e.speed)*4)*(t.reverse?-1:1)),r=[];return n.x>10&&n.x<17&&Math.abs(n.z)<7&&r.push(`tunnel`),n.z>8&&n.x>-2&&r.push(`bridge`),n.distanceTo(e.station.position)<9&&r.push(`station`),this.sequence%2&&r.push(`follow`),r.push(`establishing`,`overhead`,`follow`),r.find(e=>e!==this.shot&&e!==this.previous)}setTrackside(e,t){let n=e.reverse?-8:8;this.trackside.copy(t.at(n)),this.verge.subVectors(t.at(n-1),t.at(n+1)).cross(t.up).normalize(),this.trackside.x>10&&this.trackside.x<17&&Math.abs(this.trackside.z)<8&&(this.trackside.set(3,1.25,10.8),e.layout===`regional`&&t.position.z<0&&this.trackside.set(21,1.25,-9),this.verge.set(0,0,1))}advance(e,t,n){if(e.camera!==this.mode||e.world!==this.world||e.tabletop!==this.tabletop||e.layout!==this.layout)return this.mode=e.camera,this.world=e.world,this.tabletop=e.tabletop,this.layout=e.layout,this.station=t.station,this.elapsed=this.motionTime=this.travel=this.sequence=0,this.shot=`opening`,this.previous=void 0,this.setTrackside(e,t),!0;if(e.camera===`station`&&this.station!==t.station)return this.station=t.station,!0;if(e.camera===`trackside`&&e.layout===`regional`&&this.trackside.distanceTo(t.position)>17)return this.setTrackside(e,t),!0;if(this.elapsed+=n,this.motionTime+=n*e.cameraSpeed,this.travel+=n*e.cameraSpeed*e.orbitSpeed,this.mode===`director`&&e.autoCamera&&this.elapsed>=e.cameraInterval){let n=this.nextShot(t,e);return this.previous=this.shot,this.shot=n,this.station=t.station,this.elapsed=this.motionTime=this.travel=0,this.sequence++,!0}return!1}compose(e,t,n,r,i){let a=1-Ta(n,.55,1.35),{motionTime:o,travel:s}=this,c=e.camera===`director`||e.camera===`orbit`||e.camera===`photo`?this.shot:e.camera,{side:l}=this,u=e.layout===`regional`;switch(c){case`opening`:{if(e.tabletop){let e=-.32+.17*Math.sin(.1*s),t=u?aa.tableRadius/23:1,n=61*t,a=u?aa.centerZ:0;r.set(n*Math.sin(e),39*t,a+n*Math.cos(e)),i.set(2,-4,a+2);break}let t=Ta(o,3.8,17),n=[-.414,-.1,.16,.08,-.105,.16][e.world]+.18*Math.sin(s*.085),c=(e.world?24.8:22.4)+2*Ta(o,0,6)+t,l=Math.sin(Math.min(Math.PI/2,s*.235));if(r.set(Ea(c*Math.sin(n),2.65-9*l,a),Ea(5.9+4*t,8.9+3*t,a),Ea(c*Math.cos(n),27.5-2*l,a)),i.set(Ea(-1.6*Math.sin(s*.14),1.8-6.5*l,a),Ea(3.7-t,3.25-.55*t,a),6-5*t),e.world){let n=1-a;r.y+=[0,1.8,4,1.1,1.2,2.65][e.world]*n,i.x*=.6,i.z-=1.5*(1-t),i.y-=(e.world===5?.25:1)*n*(1-t)}break}case`establishing`:case`relax`:{let e=(this.sequence%2?1.8:-.65)+s*(c===`relax`?.013:.045),n=21+4*a;r.set(n*Math.sin(e),11.5+Math.cos(s*.08),n*Math.cos(e)),i.set(0,2,0),u&&(i.copy(t.position),i.y+=1,r.add(t.position),r.y+=5);break}case`follow`:r.copy(t.at(-e.followDistance)),u?l.crossVectors(t.up,t.forward).normalize():l.set(r.x/16,0,r.z/11).normalize(),r.addScaledVector(l,e.followDistance*.8),r.y+=4+e.followDistance*.25+2.8*(1-Ta(r.z,5,15)),i.copy(t.position).addScaledVector(t.up,1.14);break;case`engineer`:l.crossVectors(t.forward,t.up),r.copy(t.position).addScaledVector(t.forward,-.98).addScaledVector(t.up,1.66).addScaledVector(l,-.98),i.copy(t.at(5)).addScaledVector(t.up,1.3).addScaledVector(l,-.71);return;case`passenger`:{let e=t.passengerForward??t.forward,n=t.passengerUp??t.up;l.crossVectors(e,n),r.copy(t.passenger).addScaledVector(n,1.23).addScaledVector(l,.63),i.copy(r).addScaledVector(l,6).addScaledVector(e,3.3).addScaledVector(n,-.65);return}case`trackside`:u?l.copy(this.verge):l.set(this.trackside.x/16,0,this.trackside.z/11).normalize(),r.copy(this.trackside).addScaledVector(l,2.8),r.y+=1.4+(1-Ta(r.z,4,12))*2.1,i.copy(this.trackside).lerp(t.position,.65),i.y+=1;break;case`station`:Da(this.station??t.station,n,r,i,u);break;case`bridge`:r.set(-4,3.2+.5*Math.sin(s*.23),16.4+3*a),i.set(2,2.13,10.6);break;case`tunnel`:r.set(1.8,5.3,17+3*a),i.set(10,2.65,6.7);break;case`overhead`:case`aerial`:{if(u){let t=Math.min(850,Math.max(49,aa.tableRadius/n)/Math.tan(tt.degToRad(e.fov/2))+12);r.set(0,t,aa.centerZ+t*.1),i.set(0,0,aa.centerZ);break}let t=Math.min(100,Math.max(15,19/n)/Math.tan(tt.degToRad(e.fov/2)));r.set(-.03*t,t,.24*t),i.set(0,0,0);break}}r.y+=e.elevation}},ka=new _e(-1,1,1,-1,0,1),Aa=new class extends nt{constructor(){super(),this.setAttribute(`position`,new j([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new j([0,2,0,0,2,0],2))}},ja=class{constructor(e){this._mesh=new G(Aa,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ka)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Ma=`
  #include <packing>
  varying vec2 texCoord;
  uniform sampler2D image, depths;
  uniform vec2 planes;
  uniform float aspect, focus, aperture;
  float circle(float depth) {
    float z = -perspectiveDepthToViewZ(depth, planes.x, planes.y);
    return clamp(abs(1.0 - focus / z) - .035, 0., 1.);
  }
  vec3 readColor(vec2 uv, float depth) {
    vec3 rgb = texture2D(image, uv).rgb;
    // The skydome supplies its own display colors. Unpack before filtering.
    return depth == 1. ? sRGBTransferEOTF(vec4(rgb, 1.)).rgb : rgb;
  }
  void main() {
    float d = texture2D(depths, texCoord).r;
    float radius = circle(d);
    vec3 sum = readColor(texCoord, d);
    float weight = 1.;
    if (radius > .01) {
      vec2 axis = vec2(1.,0.);
      vec2 spread = radius * aperture * .018 * vec2(1. / aspect, 1.);
      for (int i = 1; i <= 20; ++i) {
        axis = mat2(-.737369, .67549, -.67549, -.737369) * axis;
        float r = sqrt(float(i) / 20.);
        vec2 uv = texCoord + spread * axis * r;
        float neighbor = texture2D(depths, uv).r;
        vec3 color = readColor(uv, neighbor);
        float w = smoothstep(.6 * radius * r, radius * r, circle(neighbor));
        w *= 1. + 1.5 * smoothstep(.42, 1., max(max(color.r, color.g), color.b));
        sum += color * w;
        weight += w;
      }
    }
    gl_FragColor = vec4(sum / weight, 1.);
    if (d < 1.) {
      #include <tonemapping_fragment>
    }
    #include <colorspace_fragment>
  }
`,Na=class{target;material;quad;size=new R;constructor(e){let t=new f(1,1);this.target=new C(1,1,{depthTexture:t,type:e.extensions.has(`EXT_color_buffer_float`)?le:x}),this.material=new F({uniforms:{image:{value:this.target.texture},depths:{value:t},planes:{value:new R},aspect:{value:1},focus:{value:0},aperture:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:`
        varying vec2 texCoord;
        void main() {
          texCoord = uv;
          gl_Position = vec4(position.xy, 0., 1.);
        }
      `,fragmentShader:Ma}),this.quad=new ja(this.material)}render(e,t,n,r,i){let{x:a,y:o}=e.getDrawingBufferSize(this.size);this.target.setSize(a,o);let s=this.material.uniforms;s.planes.value.set(n.near,n.far),s.aspect.value=n.aspect,s.focus.value=r,s.aperture.value=i;let c=e.getRenderTarget();try{e.setRenderTarget(this.target),e.render(t,n)}finally{e.setRenderTarget(c)}this.quad.render(e)}dispose(){this.quad.dispose(),this.material.dispose(),this.target.dispose()}},{clamp:Pa,smoothstep:Fa}=tt,Ia=class{camera=new ut(43,1,.04,160);structures=[];ground;controls;settings;onManualOrbit;director=new Oa;lens;initialized=!1;editing=!1;lastElevation;eye=new _;aim=new _;startEye=new _;startAim=new _;progress=1;constructor(e,t,n){this.settings=t,this.lastElevation=t.elevation,this.onManualOrbit=n,this.camera.position.set(-9,5.9,20.5),this.controls=new Ui(this.camera,e),this.controls.target.set(0,3.7,6),this.controls.enableDamping=!0,this.controls.minDistance=.6,this.controls.maxDistance=108,this.controls.maxPolarAngle=Math.PI*.57,this.controls.update(),this.controls.addEventListener(`change`,this.takeOver),this.controls.listenToKeyEvents(e)}takeOver=()=>{this.editing||(this.progress=1,this.settings.camera!==`photo`&&this.settings.camera!==`orbit`&&this.onManualOrbit())};resize(e){this.camera.aspect=e,this.camera.updateProjectionMatrix()}beginFlight(){this.startEye.copy(this.camera.position),this.startAim.copy(this.controls.target),this.progress=0}fly(e){let{camera:t,controls:n,settings:r}=this;this.progress=r.reducedMotion?1:Math.min(1,this.progress+e*r.cameraSpeed/2.3);let i=Fa(this.progress,0,1);t.position.lerpVectors(this.startEye,this.eye,i),n.target.lerpVectors(this.startAim,this.aim,i),t.position.y+=Math.min(10,this.startEye.distanceTo(this.eye)*.32)*4*i*(1-i)}clearScenery(){let e=this.camera.position,t=this.ground?aa.centerZ:0,n=this.ground?this.settings.tabletop?70*aa.tableRadius/23:aa.radius-8:this.settings.tabletop?70:29,r=Math.hypot(e.x,e.z-t);r>n&&(e.x*=n/r,e.z=t+(e.z-t)*n/r);let i=this.ground?.height??ba;e.y=Math.max(e.y,i(e.x,e.z)+.52);for(let t of this.structures){let n=Math.max(t.min.x-e.x,e.x-t.max.x,t.min.z-e.z,e.z-t.max.z);n<1.6&&(e.y=Math.max(e.y,(t.max.y+.4)*(1-Fa(n,.23,1.6))))}}update(e,t,n=!1){let{camera:r,controls:i,settings:a}=this;this.editing=!0,i.maxDistance=this.ground?900:108,i.rotateSpeed=.65*a.cameraSpeed,i.dampingFactor=a.reducedMotion?1:.115;let o=this.director.advance(a,t,n||a.reducedMotion?0:e);if(a.camera===`orbit`||a.camera===`photo`){if(this.progress<1)this.fly(e);else{this.initialized||this.director.compose(a,t,r.aspect,r.position,i.target),r.position.y+=a.elevation-this.lastElevation,i.update(e);let n=this.ground?aa.tableRadius:20,o=this.ground?aa.centerZ:0;i.target.x=Pa(i.target.x,-n,n),i.target.z=Pa(i.target.z,o-n,o+n),i.target.y=Pa(i.target.y,a.tabletop?-5:.05,this.ground?26:14)}}else o&&this.initialized&&this.beginFlight(),this.director.compose(a,t,r.aspect,this.eye,this.aim),this.fly(e);this.lastElevation=a.elevation,a.camera!==`engineer`&&a.camera!==`passenger`&&this.clearScenery();let s=this.ground?Math.hypot(r.position.x,r.position.z-aa.centerZ)*23/aa.tableRadius:Math.hypot(r.position.x,r.position.z),c=a.tabletop?Fa(s,30,58):0,l=a.scale*tt.lerp(1,Math.min(1,r.aspect/1.3),c),u=this.ground?1200:160,d=this.ground?Math.max(.04,(r.position.y-26)*.05):.04;(r.fov!==a.fov||r.zoom!==l||r.far!==u||r.near!==d)&&(r.near=d,r.far=u,r.fov=a.fov,r.zoom=l,r.updateProjectionMatrix()),r.lookAt(i.target),this.initialized=!0,this.editing=!1}frame(e){let t=this.camera.position.clone().sub(e).setLength(8);t.y=Math.max(t.y,2.3),this.restore({position:t.add(e).toArray(),target:e.toArray(),fov:this.camera.fov})}visit(e){this.beginFlight(),Da(e,this.camera.aspect,this.eye,this.aim)}save(){return{position:this.camera.position.toArray(),target:this.controls.target.toArray(),fov:this.camera.fov}}restore(e){this.takeOver(),this.settings.fov=e.fov,this.beginFlight(),this.eye.fromArray(e.position),this.aim.fromArray(e.target)}render(e,t){let n=this.settings;n.camera===`photo`&&n.postProcessing&&n.depthOfField>0?(this.lens??=new Na(e),this.lens.render(e,t,this.camera,n.focusDistance,n.depthOfField)):(this.releaseLens(),e.render(t,this.camera))}async capture(e,t,n,r){let{camera:i}=this,{aspect:a,zoom:o}=i,s=e.getSize(new R),c=e.getPixelRatio(),l=e.getContext(),u=Math.min(3840,e.capabilities.maxTextureSize,l.getParameter(l.MAX_RENDERBUFFER_SIZE));if(!(n>0&&r>0&&Math.max(n,r)<=u))throw Error(`Choose a smaller image size for this device.`);try{if(i.aspect=n/r,i.zoom*=Math.max(1,i.aspect/a),i.updateProjectionMatrix(),e.setDrawingBufferSize(n,r,1),l.drawingBufferWidth!==n||l.drawingBufferHeight!==r)throw Error(`The requested resolution exceeds device limits.`);return this.render(e,t),new Promise((t,n)=>e.domElement.toBlob(e=>{e?t(e):n(Error(`Could not encode the picture. Try a smaller resolution.`))},`image/png`))}finally{i.aspect=a,i.zoom=o,i.updateProjectionMatrix(),e.setDrawingBufferSize(s.x,s.y,c),this.render(e,t)}}releaseLens(){this.lens?.dispose(),this.lens=void 0}dispose(){this.releaseLens(),this.controls.removeEventListener(`change`,this.takeOver),this.controls.dispose()}},La=new ve,Ra=new d(1,8,5),za=new se(1),Ba=new be(1,1,1,10),Va=new Pe(1,1,8),Ha=new ee(1,.22,5,15),Ua=new _(0,1,0),Wa=class{positions=[];normals=[];colors=[];indices=[];add(e,t,n){let r=this.positions.length/3,{position:i,normal:a}=e.attributes,o=new B().getNormalMatrix(n),s=new K(t),c=new _;for(let e=0;e<i.count;e++)c.fromBufferAttribute(i,e).applyMatrix4(n),this.positions.push(c.x,c.y,c.z),c.fromBufferAttribute(a,e).applyNormalMatrix(o),this.normals.push(c.x,c.y,c.z),this.colors.push(s.r,s.g,s.b);let l=e.index;if(l)for(let e=0;e<l.count;e++)this.indices.push(l.getX(e)+r);else for(let e=0;e<i.count;e++)this.indices.push(e+r)}bake(e){let t=new nt;t.setAttribute(`position`,new j(this.positions,3)),t.setAttribute(`normal`,new j(this.normals,3)),t.setAttribute(`color`,new j(this.colors,3)),t.setIndex(this.indices),this.positions=[],this.normals=[],this.colors=[],this.indices=[];let n=new G(t,e);return n.castShadow=n.receiveShadow=e instanceof Ee,n}get empty(){return this.positions.length===0}},$=class{frame=new z;solids=new Wa;lights=new Wa;active=this.solids;model=new a;panes=new q({vertexColors:!0,toneMapped:!1});bulbs=new q({vertexColors:!0,toneMapped:!1});lamps=new Wa;windows=[];garland=[];chimneys=[];bulb(e,t,n,r=0xffc257,i=.035){this.active=this.lamps,this.bead(r,e,t,n,i),this.active=this.solids,this.garland.push(this.point(e,t,n))}point(...e){return new _(...e).applyMatrix4(this.frame)}at(e,t,n,r,i){let a=this.frame,o=new z().makeRotationY(r).setPosition(e,t,n);this.frame=a.clone().multiply(o),i(),this.frame=a}lit(e){this.active=this.lights,e(),this.active=this.solids}shape(e,t,r,i,a,o,s,c,l=0,u=0){let d=new z().makeRotationFromEuler(new n(u,0,l));d.scale(new _(o,s,c)),d.setPosition(r,i,a),this.active.add(e,t,d.premultiply(this.frame))}box(e,t,n,r,i,a,o,s=0,c=0){this.shape(La,e,t,n,r,i,a,o,s,c)}ball(e,t,n,r,i,a=i,o=i){this.shape(Ra,e,t,n,r,i,a,o)}bead(e,t,n,r,i){this.shape(za,e,t,n,r,i,i,i)}post(e,t,n,r,i,a,o=0){this.shape(Ba,e,t,n,r,i,a,i,0,o)}cone(e,t,n,r,i,a){this.shape(Va,e,t,n,r,i,a,i)}ring(e,t,n,r,i){this.shape(Ha,e,t,n,r,i,i,i)}beam(e,t,n,r,i=r){let a=new _(...n).sub(new _(...t)),o=new _(...t).addScaledVector(a,.5),s=new _(r,a.length(),i),c=new l().setFromUnitVectors(Ua,a.normalize());this.active.add(La,e,new z().compose(o,c,s).premultiply(this.frame))}finish(){return this.solids.empty||this.model.add(this.solids.bake(new Ee({vertexColors:!0,roughness:.79,metalness:.04}))),this.panes.color.setScalar(1.65),this.lamps.empty||this.model.add(this.lamps.bake(this.bulbs)),this.lights.empty||this.model.add(this.lights.bake(this.panes)),this.model}},{sin:Ga,cos:Ka,PI:qa}=Math;function Ja(e){let t=[],n=[0x9ef6fb,6928627,5431263,0xf3f8ff];for(let[r,i,a]of[[8.45,5.3,1.54],[.38,12.2,1.16],[4,15,1.07],[2.9,1.89,.68],[-8.4,12.6,2.4],[-10,10.2,1.34],[8.16,11.56,2.4],[12,-4.62,3.7]]){for(let o=0;o<6;o++){let s=.22+e.random()*.12,c=o*2.38,l=a*(1-o*.114);t.push({x:r+.23*Math.sqrt(o)*Ga(c),z:i+.23*Math.sqrt(o)*Ka(c),y:l*.43,sx:s,sz:s,sy:l,angle:c,tint:n[o%4]})}e.glow(new _(r,.32,i),5954815,a*1.74,.65)}ra(e.scene,new be(.15,1,1,5),new Ee({roughness:.15,emissive:1402042,emissiveIntensity:.24,flatShading:!0}),t)}function Ya(e){let t=new $;for(let n=0;n<22;n++){let r=1.37+n*.108,i=26.8+e.random()*3,a=i*Ga(r),o=i*Ka(r),s=.83+e.random()*1.3;t.at(a,ba(a,o),o,r+qa,()=>{t.box(8536363,0,s*.33,0,1.42,s*1.34,1.26);for(let e of[-1,1]){t.box(6500899,e*.43,s+.25,0,1.1,.21,1.62,-e*.61),t.box(0xfffaff,e*.43,s+.34,0,1.1,.18,1.66,-e*.61);for(let n=s-.29;n>0;n-=.56)t.lit(()=>t.box(0xffb043,e*.31,n,.641,.32,.28,.041))}t.box(7089190,.45,s+.51,.3,.21,.61,.26)})}e.scene.add(t.finish())}function Xa(e){let t=[],n=new $;for(let n=0;n<49;n++){let r=n*2*qa/49,i=33+e.random()*8,a=6+8*e.random();t.push({x:i*Ga(r),y:a*.5,z:i*Ka(r),sx:3+2*e.random(),sy:a,sz:2.7+e.random(),angle:r})}t.forEach(({x:e,z:t,sx:r,sy:i,sz:a,angle:o},s)=>{n.at(e,i,t,o??0,()=>{n.box(9279405,0,.11,0,r+.09,.28,a+.09),s%3!=0&&(n.box(3228510,0,.57,0,r*.74,.83,a*.74),s%3!=1&&(n.box(2569550,0,1.29,0,r*.33,.87,a*.33),n.post(3030620,0,2.35,0,.069,1.74),n.lit(()=>n.bead(0xf54454,0,3.25,0,.133))))})});let r=n.finish();r.children.forEach(e=>{e.castShadow=!1}),e.scene.add(r);let i=new q({color:2110290});i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 grid;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      grid=vec3(uv*vec2(7.,floor(instanceMatrix[1].y*1.1)),instanceMatrix[3].x);
    `),e.fragmentShader=`varying vec3 grid;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      vec2 cell=abs(fract(grid.xy)-.5);
      float seed=fract(sin(dot(floor(grid), vec3(14.182,38.72,11.73)))*13135.);
      float lamp=step(.58,seed)*(1.-smoothstep(.2,.31,max(cell.x,cell.y)));
      diffuseColor.rgb+=mix(vec3(.94,.541,.22),vec3(.37,.68,1.),step(.82,seed))*lamp;
    `)},ra(e.scene,new ve,i,t)}function Za(e){let t=new $,n=[[2.42,2.36],[1.61,2.81],[1.16,3.56],[1.29,4.45],[1.71,5.36],[2.31,5.99],[2.88,6.32]];n.forEach(([e,r],i)=>{if(t.post(3228015,e,.33,r,.077,.65),t.post(0xf4bd6b,e,.611,r,.094,.086),t.lit(()=>t.ball(i%2?0xffebaa:8177407,e,.716,r,.091)),i===0)return;let[a,o]=n[i-1];t.beam(0xbfa986,[e,.59,r],[a,.59,o],.044),t.beam(0xbfa986,[e,.34,r],[a,.34,o],.037);for(let n=0;n<4;n++){let s=n*.25;t.at(e+(a-e)*s,.054,r+(o-r)*s,Math.atan2(e-a,r-o),()=>{t.box((i+n)%2?6584730:8624060,-.227,0,0,.79,.14,.269)})}}),e.scene.add(t.finish())}function Qa(e){let t=new Y([[6,2.15],[4,3.51],[4.1,5.87],[2.71,8.12],[2.2,11.38],[4.8,13.78],[9,14.25],[13.74,14.8]].map(([e,t])=>new _(e,.062,t))),n=Array.from({length:11},(t,n)=>{let r=new $;if(n%3==0){r.post(0xc17634,0,.04,0,.345,.124),r.post(8142371,0,.115,0,.312,.061);for(let e=0;e<5;e++)r.ball(e%2?0xf66874:0xf9e4cf,.196*Ga(1.256*e),.156,.196*Ka(1.256*e),.061)}else r.post(n%2?0xfff4e6:0xffcad3,0,.066,0,.149,.193),r.ball(n%2?0xfff4e6:0xffcad3,0,.163,0,.149,.041,.149);let i=r.finish();return e.scene.add(i),i});return e=>{n.forEach((r,i)=>{let a=(i/n.length+.06*e)%1;t.getPointAt(a,r.position),r.position.x+=.33*Ga(i*1.43+e*.6),r.rotation.set(.16*Ga(1.3*e+i),.83*e+i,.11*Ga(2*e+i)),r.scale.setScalar(Math.min(1,a*28,(1-a)*31))})}}var $a=new _;function eo(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;$a.copy(t),$a[r]=0,$a.normalize();let l=.5*o/(o+s),u=1-$a.angleTo(e)/c;return Math.sign($a[n])===1?u*l:s/(o+s)+l+l*(1-u)}var to=class e extends ve{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new _,c=new _,l=new _(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new _,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=eo(m,c,`z`,`y`,i,n),f[a+1]=1-eo(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-eo(m,c,`z`,`y`,i,n),f[a+1]=1-eo(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-eo(m,c,`x`,`z`,i,e),f[a+1]=eo(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-eo(m,c,`x`,`z`,i,e),f[a+1]=1-eo(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-eo(m,c,`x`,`y`,i,e),f[a+1]=1-eo(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=eo(m,c,`x`,`y`,i,e),f[a+1]=1-eo(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},no=7421481,ro=2826532,io=0xe9b865,{PI:ao,sin:oo,cos:so}=Math;function co(e){let t=new G(new be(76,76,90,96,1,!0),new F({side:1,vertexShader:`
        varying vec2 panel;
        void main() {
          panel=uv*vec2(22.,5.);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }
      `,fragmentShader:`
        varying vec2 panel;
        void main(){
          vec2 local=vec2(fract(panel.x),panel.y)-.5;
          vec3 wall=vec3(.14,.065,.045)*(1.+.13*cos(local.x*90.));
          float light=length(local*vec2(1.,1.6));
          float trim=step(.455,abs(local.x))+step(.45,abs(local.y));
          wall+=vec3(.048,.02,.012)*trim;
          wall+=vec3(1.,.62,.22)*(.73*exp(-7.*light)+.77*exp(-42.*light));
          wall*=1.-.63*smoothstep(.3,.64,local.y);
          gl_FragColor=vec4(wall,1.);
        }`}));t.position.y=32.5;let n=new G(new Te(105,64),new q({color:2628129,fog:!1}));n.rotation.x=-ao/2,n.position.y=-12.5,e.add(t,n)}function lo(e){let t=new Ee({color:no,roughness:.34});t.onBeforeCompile=e=>{e.vertexShader=`varying vec3 grain;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 grain=position;`),e.fragmentShader=`varying vec3 grain;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        float x = grain.x + grain.z;
        float y = grain.y + .5*grain.z + .06*sin(.55*x);
        float bands = y*27.+sin(x*.6+y*6.);
        diffuseColor.rgb*=1.+.13*sin(bands)+.08*sin(bands*2.14)+.1*sin(x*.25);
      `)};let n=new G(new to(47.5,2.65,47.5,3,.21),t);n.position.y=-1.5,e.add(n);let r=new $;r.box(ro,0,-.21,0,46.2,.39,46.2),r.box(io,0,-.62,0,47.54,.1,47.54),r.box(io,0,-2.32,0,47.54,.073,47.54),r.box(ro,0,-2.94,0,46.21,.46,46.21);for(let e of[-1,1])for(let t of[-1,1]){let n=e*21,i=t*21;r.post(no,n,-7.5,i,1.18,9.84),r.post(ro,n,-4.2,i,1.57,1.22),r.post(io,n,-5.02,i,1.48,.32),r.post(io,n,-11.67,i,1.34,.37),r.post(ro,n,-12.11,i,1.58,.73),r.box(io,23.66*e,-1.42,21.55*t,.34,2.25,4.43),r.box(io,21.55*e,-1.42,23.66*t,4.43,2.25,.34);for(let n of[20,22.5])for(let i of[-.9,-1.94])r.ball(8869154,23.83*e,i,n*t,.085,.125,.125),r.ball(8869154,n*e,i,23.83*t,.125,.125,.085)}for(let e=0;e<4;e++)r.at(0,0,0,e*ao/2,()=>{r.box(io,0,-.149,23.35,46.65,.078,.072);for(let e=-22;e<23;e+=2)r.bead(io,e,-.085,23.35,.116)});e.add(r.finish())}function uo(e,t){let n=new $;n.box(no,0,-.53,24,10.9,1.5,3.5),n.box(io,0,.216,24,10.48,.16,3.22),n.box(1390644,0,.34,24,10.22,.15,2.93);for(let e of[-4.87,4.87])for(let t of[22.79,25.21])n.bead(io,e,.41,t,.095);for(let e=0;e<11;e++){let t=e*.36-1.8;n.box(0xffedc2,oo(t)*1.07,.425,24-so(t)*1.07,.081,.022,.14)}n.post(io,0,.52,24,.82,.23),n.post(ro,0,.73,24,.769,.21),t.add(n.finish());let r=new $;r.box(io,0,.85,-.37,.074,.03,.72);let i=r.finish();i.position.z=24,t.add(i);for(let n of[-1,1]){let r=new $;r.post(io,0,.5,0,.66,.19),r.post(ro,0,.66,0,.56,.2),r.ball(n<0?0xaf2436:4499787,0,.74,0,.46,.24,.46);let i=r.finish();i.position.set(n*3,0,24),t.add(i);let a=n<0?`whistle`:`bell`;e.interact(i,n<0?`Blow whistle`:`Ring bell`,()=>e.event(a,i.getWorldPosition(new _)))}return({train:e})=>{i.rotation.y=1.8-tt.clamp(Math.abs(e.speed)*.7,0,3.6)}}function fo(e){let t=new a;if(e.settings.layout===`regional`){let e=aa.tableRadius/23;t.scale.set(e,1,e),t.position.z=aa.centerZ}return e.scene.add(t),co(t),lo(t),uo(e,t)}var{sin:po,cos:mo,PI:ho}=Math;function go(e){let t=new $,n=1252663;t.ball(n,-2.04,0,0,.86,.29,.25),t.ball(n,-2.55,.26,0,.42,.47,.3),t.ball(n,-1.96,.33,0,.33,.37,.28),t.ball(n,-1.9,.81,0,.227),t.box(n,-1.97,1.08,0,.41,.19,.24,.21),t.beam(n,[-2,1.1,0],[-2.31,1,0],.13),t.beam(n,[-2,.4,0],[-1.5,.255,0],.117),t.beam(n,[-2.99,-.43,0],[-1.29,-.43,0],.105),t.beam(n,[-1.29,-.43,0],[-.99,-.15,0],.105);for(let e of[-2.55,-1.61])t.box(n,e,-.27,0,.1,.41,.1,-.4);for(let e=0;e<3;e++){let r=-.29+1.3*e,i=.28*e;t.beam(n,[r-1.2,i+.2,0],[r,i,0],.046),t.ball(n,r,i,0,.423,.17,.17),t.beam(n,[r+.23,i,0],[r+.37,i+.342,0],.164),t.ball(n,r+.44,i+.33,0,.19,.101,.12),t.beam(n,[r+.31,i+.35,0],[r+.03,i+.704,0],.074),t.beam(n,[r+.31,i+.35,0],[r+.312,i+.638,0],.065);for(let e of[-1,1])t.beam(n,[r+e*.231,i,0],[r+e*.63,i-.265,0],.082),t.beam(n,[r+e*.181,i,0],[r+e*.286,i-.392,0],.076)}let r=t.finish().children[0],i=new q({vertexColors:!0,fog:!1,toneMapped:!1,transparent:!0,depthWrite:!1}),a=new G(r.geometry,i),o=new _(.704,.158,-.708).normalize(),s=new _().crossVectors(o,new _(0,1,0)).normalize(),c=new _().crossVectors(s,o);return a.quaternion.setFromRotationMatrix(new z().makeBasis(s,c,o.clone().negate())),e.scene.add(a),({time:t,darkness:n,camera:r})=>{let l=(t+1)%71/12,{events:u,moon:d,reducedMotion:f}=e.settings;if(a.visible=u&&!f&&n>.5&&d>.16&&l<1,!a.visible)return;let p=l-.5;a.position.copy(r.position).addScaledVector(o,82).addScaledVector(s,p*27).addScaledVector(c,p*3-.32+.08*po(26*l)),i.opacity=Math.min(1,l*6,(1-l)*6)*n}}function _o(e){let t=new $,n=0xb19376,r=0xffebce,i=6437925;t.ball(n,0,0,0,.153,.144,.27),t.ball(r,0,-.05,.013,.129,.104,.243),t.ball(n,0,.086,.199,.176,.151,.155),t.box(i,0,.048,-.25,.18,.043,.24),t.beam(0xd2952d,[0,.067,.324],[0,.039,.394],.039);for(let e of[-1,1])t.ball(r,.071*e,.089,.304,.095,.084,.064),t.ball(2364690,.074*e,.092,.365,.032);let a=t.finish(),o=[-1,1].map(e=>{let t=new $;t.ball(n,.27*e,0,0,.28,.044,.181);for(let r=0;r<6;r++){let a=e*(.575-.03*r);t.ball(r%2?i:n,a,0,.11-.053*r,.167,.023,.042)}let r=t.finish();return a.add(r),r});e.scene.add(a);let s=new Y([new _(-12,3.22,10.2),new _(-6,4.3,11.7),new _(.6,3.69,13.5),new _(5,4.1,14.2),new _(11,3.63,10.5)]),c=new _,l=28;return({dt:t})=>{let{events:n,reducedMotion:r,wildlife:i}=e.settings;if(l=(l+t*i)%55,a.visible=n&&!r&&i>0&&l<11,!a.visible)return;let u=l/11;s.getPointAt(u,a.position),a.lookAt(s.getPointAt(Math.min(1,u+.01),c)),a.rotateZ(.24*po(ho*u));let d=po(13*l)*(.42+.29*mo(l*3.3))+.17;o[0].rotation.z=-d,o[1].rotation.z=d,a.scale.setScalar(Math.min(1,u*22,(1-u)*22))}}var{cos:vo,sin:yo,PI:bo,hypot:xo,abs:So}=Math;function Co(e,t){let n=new na,r=new K(6571829);for(let e of[-.27,.85])n.ring(6,t=>[.023*yo(t),e,.023*vo(t),r],e>0);let i=[3,4,5][t],a=[8,12,24][t],o=new K(2448204),s=new K(0xf2f7ff);for(let r=0;r<i;r++){let c=r/(i-1),l=.115+.61*c,u=(.231-.15*c)*(.91+.2*e()),d=r===i-1?1-l:.29-.075*c,f=e()*bo,p=[];for(let t=0;t<a;t+=4){let t=u*(.8+e()*.3),n=(.015+e()*.125)*d;p.push({radius:t*.54,sag:-.14*d},{radius:t*.92,sag:n*.57},{radius:t,sag:n},{radius:t*.86,sag:n*.49})}function m(t,r,i,o=!0){n.ring(a,(n,a)=>{let{radius:o,sag:s}=p[a],c=t*o,u=l+d*r-s*t,m=i.clone().multiplyScalar((a%4==0?.69:.93)+e()*.1);return[c*yo(n+f),u,c*vo(n+f),m]},o)}t>0&&m(.06,.05,o,!1),m(1,0,o,t>0),t===2&&m(.81,.15,o),m(0,.77,o),m(.87,.15,s.clone().multiplyScalar(.66),!1),t>0&&m(.86,.22,s),t===2&&m(.59,.46,s),m(0,1.02,r===i-1?s:s.clone().multiplyScalar(.6))}return n.geometry()}function wo(e,t){if(!t.length)return;let n=new Te(1,12).rotateX(-bo/2),r=new Float32Array(4*n.getAttribute(`position`).count).fill(1);for(let e=3;e<r.length;e+=4)r[e]=e===3?.78:0;n.setAttribute(`color`,new Je(r,4));let i=new q({color:1387593,transparent:!0,depthWrite:!1,vertexColors:!0});ra(e.scene,n,i,t.map(e=>({x:e.x,y:e.y+.012,z:e.z,sx:e.sx*.33,sy:1,sz:e.sz*.33})))}function To(){let e=new na,t=new K(4665898),n=new K(2118213),r=new K(0xdbeaf8);for(let n of[-.2,.22])e.ring(3,e=>[.025*yo(e),n,.025*vo(e),t],n>0);for(let t of[.12,.43]){let i=t<.4?.21:.15;e.ring(5,e=>[i*yo(e),t,i*vo(e),n],!1),e.ring(5,e=>[i*.86*yo(e),t+.085,i*.86*vo(e),r]),e.ring(5,()=>[0,t+.57,0,r])}return e.geometry()}function Eo(e,t,n,r){let{tile:i,centerZ:a}=aa,{settings:o,random:s}=e,c=o.tabletop?aa.tableRadius:aa.radius,l=Co(s,0),u=To(),d=new ct({vertexColors:!0}),f=o.treeDensity*(r?.62:1);for(let o=-c;o<c;o+=i)for(let p=a-c;p<a+c;p+=i){let m=[],h=o+i/2,g=p+i/2;for(let e=0;e<Math.round(30*f);e++){let e=o+s()*i,r=p+s()*i,l=2.1+s()*3.7;if(n.trackGap(e,r)<2.3+l*.24||xo(e,r)<21||r>10&&So(e)<12||Math.max(So(e),So(r-a))>c-2||n.height(e,r)>10||t.stations.some(t=>{let n=e-t.position.x,i=r-t.position.z,a=n*t.inward.x+i*t.inward.z,o=So(n*t.forward.x+i*t.forward.z);return a<0&&a>-14&&o<6||a>=0&&a<15&&o<(t.kind===`town`?12:5)}))continue;let u=l*(.78+.32*s());m.push({x:e-h,y:n.height(e,r),z:r-g,sx:u,sy:l,sz:u,angle:s()*2*bo,tint:new K().setScalar(.65+.35*s())})}if(!m.length)continue;let _=new S;_.position.set(h,0,g);let v=ra(_,l,d,m);v.castShadow=!r,_.addLevel(v,0),_.addLevel(ra(_,u,d,m),r?23:32,.1),e.scene.add(_)}}function Do(e,t,n){let{settings:r,scene:i,random:a}=e;if(r.treeDensity<=0)return;let o=r.quality===`battery`||r.quality===`low`,s=[[],[],[]],c=r.treeDensity*(o?.65:1)*[1,.49,1.48,.72,.91,.36][r.world];function l(e,t,n,i){let o=n*(.74+.36*a()),c=ba(e,t),l=2*bo*a(),u=new K(0xffffff).lerp(new K(0xacc8de),a()*.6);r.layout===`oval`&&r.world===0&&t>-17.6&&t<-12.4&&e>-10.5&&e<4.5||s[i].push({x:e,y:c,z:t,sx:o,sy:n,sz:o,angle:l,tint:u})}for(let[e,t,n]of[[9,-4,4.3],[-10,-5,4.7],[11.48,3.4,4],[-4.4,0,3.2],[11,-3.7,3.4],[-13,-1,4],[10.8,4.4,2.3],[-12.2,3.6,2.2],[7.1,-7,3.1],[11,10.5,5.3],[9.4,11.2,3.1],[9.7,12.3,1.9],[12.2,11.2,3.8],[-12,10.2,4.2],[-11,11.4,2.6],[-9.8,12.6,3.7],[-10.3,13.3,1.8],[-8.9,13.8,2.2],[7.5,16.4,4.6],[5.7,16.8,3.3],[9.4,16.2,3.1]])t===-7&&r.layout!==`oval`||e===-4.4&&[1,2,3,5].includes(r.world)||a()<r.treeDensity&&l(e,t,n,o?1:2);let u=r.layout!==`oval`,d=u?23.5:16.5,f=r.tabletop?21:36;n&&Eo(e,t,n,o);for(let e=0;!n&&e<298*c;e++){let e=a()*bo*2,t=d+a()*(36-d),n=t*yo(e),i=t*vo(e)*.9;So(n)>f||So(i)>f||i>8&&t<23||i>15&&i<31&&So(n)<11||u&&xo(n,i)<23||!u&&xo(n/16,i/11)<1.16||l(n,i,(1.9+a()*4.3)*(r.world===2?1.2:1),t>20||o?0:1)}wo(e,[...s[2],...s[1]]);let p={value:0},m={value:0};return s.forEach((e,t)=>{if(!e.length)return;let n=t===0?new ct({vertexColors:!0}):ia();n.onBeforeCompile=e=>{Object.assign(e.uniforms,{uGust:p,uWind:m}),e.vertexShader=`uniform float uGust,uWind;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
          float phase = instanceMatrix[3].x*.3 + instanceMatrix[3].z*.66;
          transformed.x += uWind * position.y * position.y * sin(uGust+phase);
        `)};let r=ra(i,Co(a,t),n,e);r.castShadow=t>0}),e=>{p.value=e.time*.91,m.value=r.wind*.013}}var Oo=[[2.95,6.3],[1.45,5],[1.18,3.7],[2.65,2],[5.4,1.57],[7.55,2],[8.8,3.6],[8.45,5.3],[6.8,6.12],[5.7,7.2],[4.9,9.1],[4.55,10.5],[5,12.1],[8,13],[11.4,13],[14,14.2],[14.4,15.2],[13.3,15.8],[10.7,15.3],[6.1,15.4],[2.8,14.9],[.45,13.1],[-.2,10.2],[.65,8.5]],ko=[[1.2,3.25],[3.75,1.63],[7.5,1.9],[8.92,4.7],[6.24,6.76],[.1,9],[.25,13],[6.35,15.65]];function Ao(e){let{scene:t,random:n,settings:r}=e,i=r.world===3,a=r.world===4||r.world===1,o=new Y(Oo.map(([e,t])=>new _(e,0,t)),!0),s=o.getPoints(172).map(e=>new R(e.x,-e.z)),l=new ft(new c(s)).rotateX(-Math.PI/2),u=[],f=[];for(let e=0;e<125;e++){let t=o.getPointAt(e/125),r=.16+.23*n(),a={x:t.x,y:.01,z:t.z,sx:r*1.56,sy:r*(.4+.38*n()),sz:r,angle:6.28*n()};i?(a.sx=r,a.y=.1,a.sy=r*1.45):n()<.25&&(f.push({...a,tint:n()<.5?5724779:7896969}),a.y+=.11,a.sy*=.79,a.sx*=.96,a.sz*=.96),u.push(a)}f.length&&ra(t,new se(1),new Ee,f),ra(t,i?new fe([new R(.95,-.5),new R(1,.2),new R(.96,.39),new R(.82,.47),new R(.6,.5),new R(0,.51)],12):new d(1,9,5),new Ee({color:i?0xffebd4:0xf1f6ff}),u);let p=new $;for(let[t,n]of ko){if(p.post(i?0xde3952:2831936,t,.37,n,.047,.74),i)for(let e=1;e<=3;e++)p.post(0xfff9f2,t,.2*e,n,.05,.093);p.post(0xb68240,t,.71,n,.135,.05),p.lit(()=>p.box(a?0xb9dfff:0xffdc90,t,.85,n,.15,.26,.15)),p.cone(2634042,t,1.03,n,.18,.16),p.cone(0xf1f6ff,t,1.07,n,.16,.13);for(let e of[-.078,.078])for(let r of[-.078,.078])p.post(3746335,t+e,.85,n+r,.011,.26);e.glow(new _(t,.85,n),a?7585279:0xffb845,1.6,.55)}t.add(p.finish());let m=new Te(1.22,18).rotateX(-Math.PI/2),h=new Float32Array(4*m.getAttribute(`position`).count).fill(1);for(let e=7;e<h.length;e+=4)h[e]=0;return m.setAttribute(`color`,new Je(h,4)),ra(t,m,new q({color:a?6406139:0xffc46a,opacity:.34,transparent:!0,blending:2,vertexColors:!0,depthWrite:!1}),ko.map(([e,t])=>({x:e,y:.014,z:t,sx:1,sy:1,sz:1}))),l}function jo(e){let t=new Ee({color:[5476022,7723502,5613003,7943701,3696050,3165068][e.settings.world],roughness:.27,metalness:.15}),n={uLamps:{value:ko.map(([e,t])=>new _(e,.85,t))},uTrain:{value:new _},uDistrict:{value:e.settings.world},uCandles:{value:e.settings.night},uLight:{value:1},uQuality:{value:2},uTime:{value:0}};t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=`varying vec3 vIce;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vIce=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`
      varying vec3 vIce;
      uniform vec3 uLamps[8], uTrain;
      uniform float uLight, uTime, uQuality, uDistrict, uCandles;
      float glint(vec3 lamp, vec2 eye, float jitter){
        vec2 p = mix(lamp.xz,cameraPosition.xz,lamp.y / max(.01,cameraPosition.y+lamp.y))-vIce.xz;
        float along = dot(p,eye);
        float across = dot(p,vec2(eye.y,-eye.x)) + jitter;
        return 1./(1.+4.*along*along+150.*across*across);
      }
    `+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
      vec3 eye = normalize(cameraPosition-vIce);
      vec2 dir = normalize(eye.xz+vec2(.0001));
      float wave = sin(vIce.z*31.+vIce.x*3.) * sin(vIce.z*17.-vIce.x*4.);
      float soften = 1.-smoothstep(.04,.16,fwidth(vIce.z));
      float ripple = soften*(wave*.64 + sin(vIce.z*52.+wave*4.+uTime*.32+vIce.x)*.36);
      diffuseColor.rgb *= .99+.036*ripple;
      if (uDistrict==3.) {
        float flow = vIce.z + .82*vIce.x - uTime*1.12 + .4*sin(4.*vIce.x-vIce.z-uTime);
        float veins = sin(7.*flow+sin(flow*4.))*.5+.5;
        diffuseColor.rgb *= .9+.44*veins;
        totalEmissiveRadiance += vec3(.185,.065,.023)*pow(veins,7.);
      }
      if (uQuality > .5) {
        float l = glint(uTrain,dir,ripple*.13);
        for (int i = 0; i<8; i++) {
          l += glint(uLamps[i],dir,ripple*.09);
        }
        if (uQuality>1.5) {
          l += glint(vec3(5.8,1.6,.95),dir,ripple*.32);
          l += glint(vec3(4.85,1.3,.95),dir,ripple*.32);
          l += glint(vec3(1.,2.,1.),dir,ripple*.24);
        }
        vec3 lamps = uDistrict==4. || uDistrict==1. ? vec3(.26,.64,1.) : vec3(1.,.54,.17);
        totalEmissiveRadiance += lamps * (uLight*l*(1.65+ripple));
        if(uDistrict==4. && uQuality>1.5) {
          for(int i=0;i<9;i++) {
            float n = i==4 ? 0. : (i<4 ? 8. : 9.)-float(i);
            if(n>uCandles) continue;
            float x = float(i-4)*.82;
            vec3 flame = vec3(-.34+x*.946,i==4 ? 6.9 : 5.82,-.44+x*.324);
            totalEmissiveRadiance += glint(flame,dir,ripple*.18) * vec3(1.4,.97,.37);
          }
        }
        totalEmissiveRadiance += vec3(.09,.21,.36) * pow(1.-abs(eye.y),3.);
      }
    `)};let r=new G(Ao(e),t);return r.position.y=.035,r.receiveShadow=!0,e.scene.add(r),{update({time:t,darkness:r,train:i}){n.uTime.value=t,n.uCandles.value=e.settings.night,n.uTrain.value.copy(i.position),n.uLight.value=.2+.8*r,n.uQuality.value=[`off`,`low`,`high`].indexOf(e.settings.reflections)}}}var{sin:Mo,cos:No,PI:Po,max:Fo}=Math;function Io(e,t,n){let r=new $;r.ball(e,0,.307,0,.121,.152,.098),r.post(t,0,.41,0,.106,.051),r.beam(t,[.05,.404,-.08],[.14,.442,-.257],.062,.028),r.ball(n,0,.51,.013,.094),r.ball(e,0,.577,0,.108,.086,.108),r.post(t,0,.557,0,.113,.042),r.ball(0xfff5dd,0,.667,0,.045);for(let n of[-1,1])r.bead(2695979,.035*n,.518,.101,.011),r.beam(e,[.077*n,.34,0],[.238*n,.36,n*.091],.07),r.ball(t,.24*n,.359,n*.092,.047);for(let e=0;e<3;e++)r.bead(0xffd385,0,.26+.05*e,.096,.015);let i=r.finish();return{group:i,legs:[-1,1].map(e=>{let t=new $;t.beam(2700631,[0,0,0],[0,-.157,.02],.062),t.box(3747388,0,-.158,.04,.071,.069,.145),t.box(0xdde9f1,0,-.205,.047,.022,.023,.188);let n=t.finish();return n.position.set(e*.055,.216,0),i.add(n),n})}}function Lo(e){let t=[[0xb7222d,0xffe6af,0xfabcd2],[1211767,0xe8a133,9524283],[6960778,0xffb19c,0xb77551],[0xf6aa32,3442029,0xeab997],[2652077,0xffecd4,8604729]].map(([t,n,r],i)=>{let a=Io(t,n,r);return a.group.scale.setScalar([1,.86,1.1,.81,1][i]),e.scene.add(a.group),a}),n=new Te(1,12).rotateX(-Po/2),r=ra(e.scene,n,new q({color:2708346,transparent:!0,opacity:.28,depthWrite:!1}),t.map(()=>({x:5,y:.041,z:4,sx:.21,sy:1,sz:.19})));r.frustumCulled=!1;let i=new z,a=0;return({dt:n})=>{let{people:o,activity:s}=e.settings;r.visible=o,a+=s*n,t.forEach(({group:e,legs:t},n)=>{if(e.visible=o,!o)return;let s=n>2,c=a*(s?-.639:.479)+(n+(s?.55:0))*Po*(s?1:2/3),l=s?1.1:2.66,u=s?.7:1.56,d=5.05+l*No(c),f=4+u*Mo(c),p=Mo(a*3.1+n);e.position.set(d,.036,f),e.rotation.y=Math.atan2(-l*Mo(c),u*No(c))+(s?Po:0),e.rotation.z=.115*p+(s?.056:-.056),t.forEach((e,t)=>{let n=t*2-1,r=Fo(0,n*p);e.rotation.x=.92*r,e.rotation.z=n*.456*r}),r.setMatrixAt(n,i.makeScale(.25,1,.158).setPosition(d,.041,f))}),r.instanceMatrix.needsUpdate=!0}}function Ro(e){let t=new $;t.ball(e,0,.174,-.04,.149,.167,.24),t.ball(e,0,.285,.109,.142,.142,.142),t.ball(0xfff5e7,0,.206,-.292,.075),t.ball(0xf89494,0,.275,.248,.021);for(let n of[-1,1])t.ball(1775391,.079*n,.31,.221,.021),t.ball(e,.069*n,.469,.103,.053,.177,.042),t.ball(0xe6a192,.07*n,.486,.131,.029,.119,.016),t.ball(e,.115*n,.052,.064,.063,.052,.15);return t.finish()}function zo(e){let t=[Ro(0xc2b1a5),Ro(0xfff4e1)];t[0].scale.setScalar(1.27);let n=new $;n.cone(0xff8618,0,.107,0,.074,.235),n.beam(2196037,[0,.14,0],[.06,.198,-.17],.044),n.beam(3505220,[0,.14,0],[-.08,.223,-.15],.044);let r=n.finish();r.rotation.x=1.21,r.position.set(-4.45,.059,13.89),r.visible=!1;let i=0,a=0;return e.scene.add(r),t.forEach(t=>{e.scene.add(t),e.interact(t,`Feed the hares`,()=>{i=5,e.event(`chime`,r.position)})}),({dt:n})=>{let{wildlife:o}=e.settings;a+=n*o,i=Fo(0,i-n),r.visible=i>0&&o>0,r.scale.setScalar(Math.min(1,i)),t.forEach((e,t)=>{e.visible=o>0;let n=t===0?1:-1,r=Fo(0,Mo((a+t*.55)*.81)),s=Fo(0,Mo(7*a+.8*t))*r,c=i>0?0:r*.25;e.position.set(-4.45+n*(.314+c),i>0?.024:.117*s,13.69-c),e.rotation.y=-n*(i>0?.99:.52+.25*Mo(.72*a+t)),e.rotation.x=i>0?.58+.083*Mo(a*9):-.09*s})}}function Bo(e,t){let n=e.settings.layout===`regional`?new ma(t,e.settings.tabletop):void 0,r=e.settings.tabletop?fo(e):void 0;wa(e,n);let i=Do(e,t,n),a=jo(e),{world:o,tabletop:s}=e.settings;o===1&&Ja(e),o===2&&!s&&!n&&Ya(e),(o===4||o===5)&&Za(e),o===5&&!s&&!n&&Xa(e);let c=o===3?Qa(e):void 0,l=o===3?void 0:Lo(e),u=zo(e),d=o<2&&!s?go(e):void 0,f=o===5?void 0:_o(e);return{ground:n,update(e){r?.(e),i?.(e),a.update?.(e),d?.(e),n&&e.camera.position.lengthSq()>2304||(c?.(e.time),l?.(e),u(e),f?.(e))}}}var{sin:Vo,cos:Ho,PI:Uo}=Math,Wo=0xf1f7ff,Go=2368314,Ko=6895393,qo=0xb52530,Jo=0xe7ad4c,Yo=1533012;function Xo(e){let t=new $;t.ball(Wo,0,.28,0,.334),t.ball(Wo,0,.66,0,.27),t.ball(Wo,0,1,0,.221),t.post(qo,0,.844,0,.23,.093),t.box(qo,.13,.69,.226,.091,.32,.065,.25);for(let e of[.62,.57])t.box(Jo,.16,e,.261,.09,.022,.016,.25);for(let e of[.42,.58,.74])t.bead(Go,0,e,e<.5?.303:.26,.029);for(let e of[-1,1])t.bead(Go,.076*e,1.043,.197,.025);for(let e=-2;e<=2;e++)t.bead(Go,e*.035,.914+e*e*.007,.201,.011);t.beam(0xff7616,[0,.992,.21],[0,1.015,.377],.054),t.post(Go,0,1.166,0,.275,.043),t.post(Go,0,1.295,0,.164,.253),t.post(Yo,0,1.223,0,.171,.063),t.ball(Wo,0,1.42,0,.166,.029),t.ball(Ko,.21,1.255,0,.062,.07,.084),t.ball(0xe84c22,.21,1.259,.052,.051,.054,.048),t.ball(Ko,.21,1.32,.026,.047),t.bead(Jo,.21,1.314,.076,.022),t.beam(Ko,[.18,.69,0],[.49,.862,0],.037),t.beam(Ko,[.42,.82,0],[.437,.914,0],.024);let n=t.finish(),r=new $;r.beam(Ko,[0,0,0],[0,.406,0],.036),r.beam(Ko,[0,.293,0],[.09,.38,0],.023),r.beam(Ko,[0,.313,0],[-.07,.4,0],.023);let i=r.finish();i.position.set(-.202,.706,0),n.add(i),n.position.set(2.1,0,5.54),n.rotation.y=-.32,e.scene.add(n);let a=0;return e.interact(n,`Wave to the snowman`,()=>{a=0}),({dt:t})=>{a=(a+t*e.settings.activity)%31;let n=a<3&&!e.settings.reducedMotion?Vo(Uo*a/3)*Vo(a*10):0;i.rotation.z=.88+n*.51}}function Zo(e){let t=0xb16c32,n=new $;n.ball(t,0,.2,0,.1,.1,.199),n.ball(Wo,0,.201,.119,.093,.112,.089),n.ball(t,0,.321,.155,.112),n.post(qo,0,.268,.135,.102,.044),n.bead(Jo,0,.25,.237,.027),n.ball(Wo,0,.295,.242,.066,.058,.068),n.bead(Go,0,.315,.31,.024);for(let e of[-1,1])n.ball(Ko,.091*e,.34,.124,.042,.091,.052),n.bead(Go,.045*e,.35,.248,.013);let r=n.finish(),i=new $;i.beam(t,[0,0,0],[0,.158,-.097],.048),i.ball(Wo,0,.158,-.097,.032);let a=i.finish();a.position.set(0,.218,-.154),r.add(a);let o=[-1,1].map(e=>{let n=new $;for(let e of[-1,1])n.post(t,e*.06,-.071,0,.03,.158),n.ball(Wo,e*.06,-.152,.02,.031,.027,.052);let i=n.finish();return i.position.set(0,.183,.118*e),r.add(i),i});e.scene.add(r);let s=0;return({dt:t})=>{r.visible=e.settings.wildlife>0,s+=t*e.settings.wildlife;let n=s*.81,i=10*s;r.position.set(3.1+2.05*Vo(n),.005+.069*Vo(i)**2,6.71+.34*Ho(n)),r.rotation.y=Math.atan2(2.05*Ho(n),-.34*Vo(n)),o[0].rotation.x=.72*Vo(i),o[1].rotation.x=-o[0].rotation.x,a.rotation.z=.63*Vo(i)}}function Qo(e){let t=new $;t.shape(new d(1,32,32),Wo,-3,-.2,0,7,2.85,2.1),t.post(0xfce4b2,-5.4,3.68,0,.923,3.04),t.post(Ko,-5.4,2.55,0,1.026,.243),t.post(Ko,-5.4,5.18,0,1.03,.24),t.cone(qo,-5.4,5.89,0,1.28,1.31),t.cone(Wo,-5.4,6.02,0,1.183,1.24),t.post(Jo,-5.4,6.71,0,.046,.38);for(let e=0;e<8;e++)t.at(-5.4,3.24,0,e*Uo/4,()=>{t.box(Ko,0,0,.906,.42,.66,.065),t.lit(()=>t.box(0xffbd51,0,0,.947,.319,.54,.046)),t.box(Ko,0,0,.97,.033,.576,.03),t.box(Ko,0,0,.97,.35,.035,.03)});let n=t.finish();n.position.set(0,0,-15),e.scene.add(n);let r=new $;for(let e=0;e<4;e++){let t=e*Uo/2;r.box(Ko,-Vo(t),Ho(t),0,.102,2.16,.087,t),r.box(0xffefc4,-1.303*Vo(t)+.238*Ho(t),1.303*Ho(t)+.238*Vo(t),0,.392,1.46,.045,t);for(let e=0;e<6;e++){let n=.586+e*.287;r.box(qo,-n*Vo(t)+.22*Ho(t),n*Ho(t)+.22*Vo(t),.027,.464,.041,.042,t)}}r.ball(Jo,0,0,.08,.184);let i=r.finish();i.position.set(-5.4,4.83,1.29),n.add(i),e.interact(n,`Visit the windmill`,()=>e.event(`focus`,new _(-5.4,4,-13.6)));let a=new $;a.box(qo,0,.14,0,.94,.084,.382);for(let e of[-1,1]){a.box(Jo,0,.039,e*.145,1.035,.055,.047),a.box(Jo,.55,.09,e*.145,.168,.05,.05,.61);for(let t of[-.22,.22])a.post(Ko,t,.082,.145*e,.027,.135);let t=e*.19,n=e<0?Yo:qo;a.ball(n,t,.31,0,.112,.146,.118),a.ball(e<0?0xa4683e:0xf0ba89,t,.506,0,.107),a.post(n,t,.581,0,.117,.089),a.ball(Wo,t,.656,0,.048);for(let e of[-1,1])a.beam(n,[t,.374,.105*e],[t+.163,.346,.124*e],.053),a.bead(Wo,t+.163,.346,.124*e,.044),a.bead(Go,t+.099,.511,.038*e,.013)}let o=a.finish();n.add(o);let s=0;return({dt:t})=>{i.rotation.z-=t*(.073+e.settings.wind*.15),s=(s+t*e.settings.activity)%14;let n=Math.min(1,s/5),r=-.088+1.435*(.2*n+.8*n*n);o.visible=e.settings.people&&e.settings.activity>0&&n<1,o.position.set(-3+7*Vo(r),2.85*Ho(r)-.18,.03),o.rotation.z=-Math.atan2(2.85*Vo(r),7*Ho(r)),o.scale.setScalar(Math.min(tt.smoothstep(n,0,.07),1-tt.smoothstep(n,.92,1)))}}var{sin:$o,cos:es,PI:ts}=Math,ns=ts*2,rs=0xfff2d7,is=0xd6a65a,as=0xb6263a,os=2246510,ss=2453595,cs=[-1,1];function ls(e,t,n){let r=e.finish().children[0],i=new w(r.geometry,r.material,t);return i.castShadow=!0,i.instanceMatrix.setUsage(Be),i.frustumCulled=!1,n.add(i),i}function us(e){let{scene:t,settings:n,random:r}=e,i=[[ss,as,0xd69c76],[as,rs,0xab6b4b],[os,0xf6a33a,0xf7c49c],[7686519,ss,9065275],[0xc88138,as,0xefad8c]],a=n.world===3,o=0xc47738,s=n.world!==0,c=i.map(([e,n,r])=>{let s=new $;if(a){s.ball(o,0,.27,0,.112,.147,.062),s.ball(o,0,.48,0,.142,.146,.076),s.box(n,0,.359,.062,.174,.064,.041);for(let t of[.223,.284])s.bead(e,0,t,.071,.023);for(let e of cs)s.bead(rs,e*.051,.51,.068,.02),s.bead(rs,e*.038,.432,.071,.015);return s.bead(rs,0,.418,.07,.013),ls(s,Math.ceil(35/i.length),t)}s.ball(e,0,.273,0,.109,.143,.086),s.post(e,0,.235,0,.108,.089),s.post(n,0,.384,0,.094,.054),s.box(n,.057,.325,.075,.048,.123,.028,.15);for(let e of[.235,.299])s.bead(is,-.021,e,.092,.012);s.ball(r,0,.454,0,.102,.103,.097),s.ball(e,0,.526,0,.104,.091,.102),s.post(n,0,.523,0,.112,.048),s.ball(rs,0,.631,0,.042);for(let e of cs)s.bead(3154726,.034*e,.46,.087,.012);return ls(s,Math.ceil(35/i.length),t)}),l=new $;l.post(a?o:2830400,0,-.061,0,.037,.152),l.box(a?o:4664869,0,-.145,.016,.078,.065,.117);let u=ls(l,70,t),d=new $;d.post(a?o:5322805,0,-.066,0,.031,.15),d.bead(rs,0,-.15,0,.044);let f=ls(d,70,t),p=new $;p.post(is,0,.06,0,.05,.02),p.post(is,0,-.06,0,.05,.02),p.lit(()=>p.post(0xffc56c,0,0,0,.042,.106));let m=p.finish(),h=e.glow(new _,0xffbb46,1.13,.73,m);t.add(m);let g=Array.from({length:35},()=>r()*ns),v=new z,y=new z,b=new z,x=new _,S=0;return({dt:e})=>{S+=e*n.activity;let t=Math.min(35,n.people?Math.ceil(23*n.activity):0);m.visible=t>6&&n.events,h.opacity=m.visible?.76:0,u.count=f.count=t*2;for(let e of c)e.count=0;for(let e=0;e<t;e++){let t=g[e],n=S*(.21+.023*$o(e*7))+t,r=n+.41*$o(2*n),i=$o(S*6+t)*(.24+.18*es(n*2)),a=.78+.25*es(e*3.73),o,l,d=.017,p=0,h=i;if(e<5){let t=(e-2)*1.157;o=-6.5+es(.31)*t,l=8.38+$o(.31)*t,d=1.451,h=0,p=-.32+.3*$o(n*3)}else if(e%5==0){let e=s?.55:1.416;o=1.168+$o(r)*.272,l=(s?2.19:1.308)+e*es(r),p=Math.atan2(.272*es(r),-e*$o(r))}else if(e%5==1)o=-1.19+$o(r)*1.717,l=5.32+.315*es(r),p=Math.atan2(1.717*es(r),-.315*$o(r));else if(e%5==2)o=-9.102+$o(r)*.36,l=-.201+3.926*es(r),p=Math.atan2(.36*es(r),-3.926*$o(r));else if(e%5==3)o=9.68+.358*$o(r),l=3.936+2.304*es(r),p=Math.atan2(.358*es(r),-2.304*$o(r));else{let e=s?1.5:3.142;o=(s?5.3:3.598)+e*$o(r),l=-2.108+.245*es(r),p=Math.atan2(e*es(r),-.245*$o(r))}v.makeRotationY(p).scale(x.setScalar(a)).setPosition(o,d+Math.abs(h)*.029,l);let _=c[e%c.length];_.setMatrixAt(_.count++,v);for(let t=0;t<2;t++){let n=cs[t];y.makeRotationX(h*n).setPosition(n*.05,.177,0),u.setMatrixAt(e*2+t,b.multiplyMatrices(v,y)),e===2&&t===1?y.makeRotationZ(2.426+.42*$o(S*5)):y.makeRotationX(-n*h),y.setPosition(n*.12,.34,0),f.setMatrixAt(e*2+t,b.multiplyMatrices(v,y)),e===6&&t===0&&m.position.set(0,-.222,0).applyMatrix4(b)}}for(let e of[...c,f,u])e.instanceMatrix.needsUpdate=!0}}function ds(e,t){e.ball(t,0,.37,0,.113,.127,.235),e.box(t,0,.486,.143,.132,.271,.136,0,.419),e.ball(t,0,.601,.228,.079,.086,.128),e.box(5386268,0,.578,.332,.113,.068,.091),e.box(5058590,0,.315,-.266,.046,.236,.058,0,.474),e.box(as,0,.451,-.011,.238,.106,.184),e.box(is,0,.494,-.011,.245,.035,.184);for(let n of cs)e.cone(t,n*.049,.689,.192,.035,.098),e.bead(2234396,n*.072,.62,.261,.014),e.beam(3744551,[n*.084,.572,.276],[n*.09,.415,-.016],.021)}function fs(e){let t=new $;ds(t,0x99502f),t.box(as,0,.224,-.802,.487,.191,.55),t.box(as,0,.359,-1.049,.486,.266,.107,0,-.242);for(let e of cs)t.beam(is,[e*.166,.321,.071],[e*.23,.321,-.732],.032),t.box(is,e*.167,.047,-.816,.044,.044,.669),t.box(is,e*.167,.092,-.815,.04,.168,.421),t.box(is,e*.167,.103,-.437,.041,.04,.142,0,-.735);for(let e=0;e<4;e++){let n=e%2?.101:-.101,r=e<2?-.89:-.689;t.box(e%3?ss:as,n,.418,r,.182,.218,.18),t.box(is,n,.418,r,.036,.223,.186)}let n=t.finish();e.scene.add(n);let r=[];for(let e=0;e<4;e++){let t=new $;t.post(0x99502f,0,-.117,0,.031,.231),t.post(3942434,0,-.244,.005,.04,.072);let i=t.finish();i.position.set((e%2?1:-1)*.073,.273,(e<2?1:-1)*.14),r.push(i),n.add(i)}let i=new Y([[-8.701,2.187],[-7,1.691],[-4.935,1.368],[-3.57,1.182],[-3.004,2.316],[-4.66,2.687],[-7.751,3.046]].map(([e,t])=>new _(e,.03,t)),!0);e.interact(n,`Sleigh bells`,()=>e.event(`sleigh`,n.position));let a=0,o=new _,s=new _;return({dt:t})=>{n.visible=e.settings.activity>0,a+=t*e.settings.activity;let c=a*.068%1;i.getPointAt(c,n.position);let l=o.copy(n.position).sub(i.getPointAt((c+.938)%1,s));n.rotation.y=Math.atan2(l.x,l.z),r.forEach((e,t)=>{e.rotation.x=.43*$o(a*12+(t===1||t===2?ts:0))})}}function ps(e){let t=new $;t.post(as,0,.086,0,1.353,.172),t.post(is,0,.166,0,1.374,.06),t.post(0x996044,0,.201,0,1.332,.027),t.post(is,0,.883,0,.149,1.326),t.post(ss,0,1.554,0,1.412,.183),t.cone(as,0,1.966,0,1.52,.705),t.cone(rs,0,2.205,0,.711,.354),t.ball(is,0,2.409,0,.116);for(let e=0;e<24;e++)t.at(0,0,0,e*ns/24,()=>{t.bulb(0,1.554,1.425,0xffc357,.06),e%3==0&&(t.beam(is,[0,1.658,1.448],[0,2.352,0],.044),t.post(is,0,.87,1,.029,1.333),t.at(0,.371,1,ts/2,()=>{ds(t,e%2?rs:0xa86e49);for(let e of cs)for(let n of cs)t.beam(8867893,[e*.063,.327,n*.112],[e*.072,.103,n*.201],.05)}))});let n=t.finish();n.position.set(-6.8,0,-4.984),e.scene.add(n);let r=!0;return e.interact(n,`Carousel`,()=>{r=!r,e.event(`music`,n.position)}),({dt:i})=>{r&&(n.rotation.y+=i*.263*e.settings.activity),t.bulbs.color.setScalar(e.settings.decorativeLights?1.52*e.settings.lights:.137)}}function ms(e){let t=[us(e)];return e.settings.world===0&&(t.push(fs(e),Zo(e)),e.settings.events&&t.push(Xo(e)),e.settings.layout===`oval`&&t.push(Qo(e))),(e.settings.world===0||e.settings.world===5)&&t.push(ps(e)),e=>{for(let n of t)n(e)}}function hs(e){let t=new $,{random:n}=e,r=[8749968,0xa6a2a8,7764359,7632003,0xe6efff];for(let[e,i,a,o]of[[-1.23,5.37,0,3.85],[-9.03,.064,Math.PI/2,8.8],[-6.205,2.278,.079,5.15],[9.78,4.35,1.43,4.9],[5.081,-2.003,0,3.684],[3.943,1.09,0,5.264]])t.at(e,0,i,a,()=>{for(let e=-2;e<=2;e++)for(let i=-o/2;i<o/2;i+=.303){if(Math.abs(e)===2&&n()<.32)continue;let a=r[Math.floor(n()*r.length)];t.box(a,i+e%2*.15,-.026+n()*.012,e*.168,.291,.08,.152)}});e.scene.add(t.finish())}function gs(e,t){let n=new g,r=new Se;n.setIndex(r.index),n.setAttribute(`position`,r.attributes.position);let i=[];for(let e of t)for(let t=0;t<14;t++)i.push(e.x,e.y,e.z,t/14+e.z);n.setAttribute(`start`,new L(new Float32Array(i),4)),n.instanceCount=i.length/4;let a={seconds:{value:0},drift:{value:new R},amount:{value:1}},o=new F({transparent:!0,depthWrite:!1,uniforms:a,vertexShader:`
    uniform float seconds;
    uniform vec2 drift;
    attribute vec4 start;
    varying vec2 p;
    varying float t;
    void main() {
      t=fract(start.w + seconds*.224);
      vec3 world=start.xyz;
      world.xz += t*t*drift + t*vec2(cos(start.z+seconds+t*8.),sin(start.x+seconds*.7+t*5.))*.19;
      world.y += t*2.61;
      vec4 v=modelViewMatrix*vec4(world,1.);
      v.xy += position.xy*(.19+t*1.286);
      p=position.xy*2.;
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    varying vec2 p;
    varying float t;
    uniform float amount;
    void main() {
      float a = smoothstep(0.,.167,t)*(1.-t)*(1.-smoothstep(.1,1.,length(p)));
      gl_FragColor=vec4(.82,.83,.9,a*.232*amount);
    }`}),s=new G(n,o);return s.frustumCulled=!1,e.scene.add(s),({time:t})=>{let n=tt.degToRad(e.settings.windDirection);a.seconds.value=t,a.amount.value=e.settings.smoke,a.drift.value.set(Math.cos(n),Math.sin(n)).multiplyScalar(e.settings.wind*3.1)}}function _s(e,t){let n=new Se(3.536,3.536).rotateX(-Math.PI/2),r=new F({transparent:!0,depthWrite:!1,blending:2,uniforms:{power:{value:1}},vertexShader:`
      varying vec2 local;
      void main() {
        local=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 local;
      uniform float power;
      void main(){
        float weight = pow(max(0.,1.-length(local)),1.84);
        gl_FragColor=vec4(1.,.47,.121,power*weight);
      }`}),i=new w(n,r,t.length);return t.forEach(([e,t],n)=>i.setMatrixAt(n,new z().makeTranslation(e,.054,t))),e.add(i),e=>{r.uniforms.power.value=.664*e}}var vs=0xf1f6ff,ys=4860451,bs=0xffe4b7,xs=1594679,Ss=0xd7a35e,Cs=0xb52433,ws=3424347,Ts=[-1,1],Es=new c;Es.moveTo(-.5,0),Es.lineTo(0,1),Es.lineTo(.5,0),Es.closePath();var Ds=new O(Es,{depth:1,bevelEnabled:!1}),Os=class extends ${decorations;random;world;constructor(e,t,n){super(),this.decorations=e,this.random=t,this.world=n}foundation(e,t,n=.21){this.box(4539217,0,n*.5-.04,0,e+.08,n+.08,t+.08);let r=Math.max(1,Math.floor(n/.18)),i=n/r;for(let n of Ts)for(let a=0;a<r;a++){let r=Math.round(e/.42)+a%2,o=(e+.09)/r;for(let e=0;e<r;e++){let s=[9272691,0xab9583,7892072,6511452][Math.floor(this.random()*4)];this.box(s,(e-(r-1)/2)*o,(a+.5)*i,n*(t/2+.04),o-.009,i-.01,.055)}}this.box(ys,0,n,0,e+.2,.075,t+.2),this.box(vs,0,n+.04,0,e+.2,.055,t+.2)}window(e,t,n,r=.48,i=.6,a=ys,o=0xffb358){this.box(a,e,t,n+.025,r+.11,i+.13,.076),this.box(bs,e,t,n+.052,r+.05,i+.06,.039),this.lit(()=>{this.box(o,e,t,n+.077,r,i,.024),this.box(0xffd48a,e,t-i*.17,n+.09,r*.93,i*.58,.01)}),this.box(a,e,t,n+.099,.03,i+.04,.019),this.box(a,e,t+i*.12,n+.099,r+.04,.034,.02),this.box(a,e,t-i*.5-.06,n+.08,r+.18,.065,.16),this.box(vs,e,t-i*.5-.021,n+.119,r+.16,.036,.09),this.windows.push(this.point(e,t,n+.125))}door(e,t,n,r=xs){this.box(ys,e,t+.48,n+.04,.64,.96,.12),this.box(r,e,t+.44,n+.1,.47,.88,.06),this.box(Ss,e,t+.22,n+.132,.33,.28,.012),this.box(r,e,t+.22,n+.14,.302,.25,.012),this.lit(()=>this.box(0xffc464,e,t+.65,n+.133,.33,.34,.018)),this.box(r,e,t+.65,n+.148,.36,.026,.022),this.box(r,e,t+.65,n+.148,.026,.36,.022),this.bead(Ss,e+.17,t+.43,n+.154,.032),this.windows.push(this.point(e,t+.65,n+.16))}chimney(e,t,n){this.box(9521210,e,t-.6,n,.32,1.2,.33),this.box(6893098,e,t-.2,n,.35,.07,.36),this.box(8734521,e,t-.07,n,.4,.14,.41),this.box(vs,e,t,n,.42,.07,.42);for(let r of Ts)this.post(0x9d4f3b,e+.088*r,t+.06,n,.07,.17),this.post(5254184,e+.088*r,t+.146,n,.057,.012);this.chimneys.push(this.point(e,t+.12,n))}wreath(e,t,n,r){if(!(!this.decorations||this.world>=4)){this.ring(xs,e,t,n,r);for(let i=0;i<9;i++){let a=i*2*Math.PI/9;this.bead(i%2?Cs:Ss,e+Math.sin(a)*r,t+Math.cos(a)*r,n+r*.19,r*.164)}for(let i of Ts)this.box(Cs,e+i*.22*r,t-1.25*r,n+.04,.26*r,.76*r,.04,.36*i)}}festoon(e,t,n,r,i=14){if(!this.decorations)return;let a=e=>t-Math.sin(Math.PI*e/i)*r,o=e/i;for(let t=0;t<i;t++){let r=-e*.5+o*t;this.beam(this.world>=4?1653345:xs,[r,a(t),n],[r+o,a(t+1),n],.063),this.bulb(r,a(t)-.035,n+.037,t%3==0?this.world>=4?6475519:0xff9246:0xffda82),t%4==2&&this.bead(this.world>=4?5403071:Cs,r,a(t)-.119,n,.059)}}roof(e,t,n,r,i,a=ws){this.shape(Ds,i,0,n-.02,-t/2,e,r,t);let o=Math.atan2(r,e/2),s=Math.hypot(r,e/2),c=.225,l=n+r;for(let e of Ts){let n=-o*e,r=(s+c)*.5*e*Math.cos(o),i=l-(s+c)*.5*Math.sin(o);this.box(a,r,i,0,s+c+.055,.16,t+.42,n),this.box(vs,r,i+.155,0,s+c+.075,.159,t+.456,n),this.box(bs,r,i-.033,t*.5+.217,s+c,.063,.03,n);for(let e=0;e<12;e++){let o=(t+.4)/12*(e-5.5);this.box(e%2?a:2634825,r*2,i*2-l,o,.134,.149,(t+.38)/12,n),this.random()>.22&&this.ball(vs,r*2,i*2-l+.13,o,.106,.09+this.random()*.09,(t+.4)/16)}for(let e=1;e<11&&this.decorations;e++)this.bulb(2*r*e/11,l-(l-i)*2*e/11-.104,t/2+.216)}}sign(e,t,n,r,i,a,o=xs){this.box(Ss,t,n,r,i+.055,a+.05,.067),this.box(o,t,n,r+.035,i,a,.014);let s=document.createElement(`canvas`);s.width=512,s.height=Math.round(512*a/i);let c=s.getContext(`2d`);c.font=`bold `+Math.floor(s.height*.82)+`px Georgia,serif`,c.fillStyle=`#ffdf92`,c.textAlign=`center`,c.textBaseline=`middle`,c.fillText(e,256,s.height*.54,472);let l=new H(s);l.colorSpace=_t;let u=new G(new Se(i,a),new q({map:l,transparent:!0,toneMapped:!1}));u.position.set(t,n,r+.046),this.model.add(u)}cottage(e){let t=2.16+this.random()*.4,n=1.81+this.random()*.4,r=e%3==0?1:2,i=r*1.09+.47,a=1.02+this.random()*.53,o=[0xa44032,2650471,0xb78151,0xbd6040,0xf3d199,5536144,0xd19155,8732227][e%8],s=e%2?ys:5910578,c=e%2?Cs:xs;if(this.foundation(t,n),this.box(o,0,i/2+.1,0,t,i-.19,n),this.roof(t,n,i,a,o,e%3==2?7158082:ws),this.chimney(.55,i+a+.26,-.38),this.door(0,.24,n/2,c),e===4||e===7){this.sign(e===4?`COCOA`:`BOOKS`,0,1.541,n/2+.223,1.042,.223,c);for(let e=-7;e<=7;e++)this.box(e%2?bs:c,e*.153,1.253,n/2+.209,.153,.07,.439,0,.24),this.box(e%2?bs:c,e*.153,1.143,n/2+.42,.153,.15,.048)}else this.box(c,0,1.23,n/2+.162,.72,.069,.392,0,.172),this.box(vs,0,1.293,n/2+.162,.758,.075,.396,0,.172);this.box(8545364,0,.105,n/2+.24,.79,.21,.36),this.box(vs,0,.05,n/2+.49,.84,.105,.19),this.window(0,i+.27,n/2,.38,.402),this.wreath(0,i+.7,n/2+.083,.143);for(let e of Ts){this.box(s,e*t/2,i*.5,n/2,.107,i,.13),this.box(s,e*t/2,i*.5,-n/2,.107,i,.13),this.box(s,0,i-.08,e*n/2,t+.02,.098,.112);for(let i=0;i<r;i++){let r=.79+i*1.074;this.window(e*.31*t,r,n/2,.434,.56),i===0&&this.box(c,e*(.31*t+.331),r,n/2+.064,.125,.625,.063),this.at(e*t/2,0,0,e*Math.PI/2,()=>{this.window(-n*.231,r,0),this.window(n*.231,r,0)}),this.at(0,0,-n/2,Math.PI,()=>this.window(e*.246*t,r,0))}}if(r===2&&(this.window(0,1.864,n/2,.372,.56),this.box(s,0,1.36,0,t+.113,.109,n+.106),this.festoon(t,1.41,n/2+.162,.165,11)),e%3==2){for(let e of Ts)this.beam(s,[e*.29,i,n/2+.04],[e*.749,i+.417,n/2+.04],.087),this.box(s,e*.33,1.88,n/2+.063,.066,1.058,.061);this.box(s,0,i+a-.187,n/2+.059,.084,.399,.082)}}},ks=6764835,As=0xf3f8ff,js=0xffddae,Ms=1590137,Ns=3173046,Ps=1536358,Fs=0xb4163a,Is=0xe8b65b,Ls=[-1,1];function Rs(e){e.foundation(1.46,1.46);for(let t=0;t<10;t++)e.post(t%2?Fs:js,0,t*.296+.296,0,.617,.301);e.post(Ps,0,3.157,0,1.149,.164),e.post(As,0,3.244,0,1.163,.057),e.box(2708840,0,3.706,0,1.406,.954,1.406);for(let t=0;t<4;t++)e.at(0,0,0,t*Math.PI/2,()=>{e.window(0,3.757,.702,1.111,.599,Ps),e.festoon(1.546,3.263,.834,.146,8)});e.cone(Fs,0,4.769,0,1.252,1.283),e.cone(As,0,4.918,0,1.214,1.279),e.post(Is,0,5.842,0,.037,.759),e.box(Fs,.271,6.067,0,.545,.306,.044),e.door(0,.184,.564,Ps)}function zs(e,t,n=!1){let r=[Fs,Ps,3824796,9911157,2065044][t%5],i=n?3.33:2.237,a=n?3.09:2.369;e.foundation(i,2.11),e.box(r,0,a/2,0,i,a,2.1),e.at(0,0,0,Math.PI/2,()=>e.roof(2.119,i,a,.734,js,Fs));for(let t of Ls){e.at(t*i/2,0,0,t*Math.PI/2,()=>{for(let t of Ls)e.window(.5*t,.74,0,.471,.608),e.window(.5*t,a-.613,0,.471,.608)});for(let n=0;n<12;n++)e.post(n%2?Fs:js,t*(i/2-.012),a*(n+.5)/12,1.034,.077,a/12);e.window(t*i*.289,.81,1.05,.496,.641,Ps),e.window(t*i*.289,a-.586,1.05,.529,.632,Ps)}if(e.door(0,.201,1.05,Ps),e.sign(n?`TOY DEPOT`:t%2?`DOLLS`:`TRAINS`,0,a-.256,1.339,i*.689,.378,Ps),e.festoon(i,1.422,1.237,.176,14),e.chimney(.647,a+1.35,-.358),n)for(let t of Ls){e.box(4557202,t*1.095,1.24,1.387,.716,1.349,.156);for(let n of Ls)e.box(js,t*1.095,1.24,1.486,.077,1.371,.049,n*.446);e.box(js,t*1.095,2.019,1.388,.894,.143,.556);for(let n=0;n<3;n++)e.box(n%2?Fs:Ms,t*.632,.255+n*.268,1.645,.416,.264,.28),e.box(Is,t*.632,.255+n*.268,1.645,.048,.277,.298)}}function Bs(e,t,n=!1){let r=n?3.79:2.279,i=2.114,a=i/2,o=n?4:2+t%2,s=.278+o*1.159;e.foundation(r,i),e.box(t%3?js:0xf5eae0,0,s/2,0,r,s,i),e.roof(r,i,s,n?1.077:.727,ks,7288100),e.chimney(.664,s+1.09,-.274);for(let t=0;t<o;t++){let i=.268+1.159*t;e.box(ks,0,i,0,r+.177,.141,2.2649999999999997);for(let t of Ls)e.at(t*r/2,0,0,t*Math.PI/2,()=>{e.window(-.451,i+.547,0,.444,.546),e.window(.451,i+.547,0,.444,.546),e.box(ks,0,i+.576,0,.091,1.125,.125);for(let t of Ls)e.box(ks,t*.484,i+.575,.047,.063,1.396,.06,t*.738)}),e.box(ks,t*r/2,i+.576,a,.119,1.139,.126),e.window(t*.671,i+.537,a,.452,.516),n&&e.window(t*1.337,i+.537,a,.427,.516),e.at(0,0,-1.057,Math.PI,()=>e.window(t*r*.249,i+.536,0));if(!t)e.door(0,i,a,Fs);else{e.window(0,i+.542,a,.376,.516),e.box(ks,0,i,1.2109999999999999,r+.309,.096,.369);for(let t=0;t<=12;t++)e.box(ks,r*(t/12-.5),i+.228,1.393,.064,.387,.069);e.box(ks,0,i+.422,1.395,r+.096,.081,.119),e.box(As,0,i+.482,1.395,r+.123,.071,.135),e.festoon(r,i+.266,1.468,.113,14)}}n&&e.sign(`HOTEL EDELWEISS`,0,s+.288,1.289,1.967,.326,ks)}function Vs(e,t,n,r,i){e.post(js,t,n,r,i,.117,Math.PI/2);for(let a=0;a<8;a++){let o=a*Math.PI/4;e.box(Fs,t+i*.516*Math.cos(o),n+i*.516*Math.sin(o),r+.067,i*.902,i*.256,.039,o+.304)}}function Hs(e,t){let n=0xfff4ed,r=t%2?0xc97439:0xa15729,i=t%3?2.439:1.661,a=1.924,o=a/2,s=[0xe44960,0xeff461,8152536,3657652,0xfc9943];e.foundation(2.239,a),e.box(r,0,i/2,0,2.239,i,a),e.roof(2.241,a,i,1.216,r,7880228),e.chimney(.54,i+1.194,-.358),e.door(0,.214,o,0xbf3f61),Vs(e,0,i+.347,1.051,.317);for(let r of Ls){e.post(n,r*1.09,i/2,o,.077,i),e.at(r*1.12,0,0,r*Math.PI/2,()=>{e.window(0,.825,0,.964,.709,n),i>2&&Vs(e,0,1.812,.059,.359)}),e.window(r*.691,.801,o,.461,.642,n),i>2&&e.window(r*.691,1.817,o,.461,.642,n),e.ball(s[(t+1)%5],r*1.103,.187,1.404,.286,.364,.293);for(let a=0;a<12;a++){let o=(.038+a*.109)*r,c=i+1.297-a*.116;e.ball(n,o,c,1.176,.093,.131,.092),a%2&&e.bead(s[(a+t)%5],o,c+.156,1.204,.114)}}t===0&&e.sign(`BISCUITS`,0,1.344,1.14,1.139,.248,0xc03b5c);for(let t=0;t<13;t++)e.ball(n,(t-6)*.184,i-.067,1.041,.128,.154+.046*Math.cos(t*7.192),.11)}function Us(e,t,n=!1){let r=n?3:2+t%3,i=n?3.344:2.393,a=2.031,o=r*1.142+.275;e.foundation(i,a),e.box(t%2?0x993e2a:0xb35837,0,o/2,0,i,o,a);let s=[8929327,0xa44637,0x9e4634,0xad5032];for(let t=0;t<r*7;t++){let n=8+t%2;for(let r=0;r<n;r++)e.box(s[Math.floor(e.random()*s.length)],i*((r+.5)/n-.5),.38+t*.163,a/2,i/n-.011,.149,.037)}for(let t=0;t<r;t++){let n=t*1.142+.816;e.box(js,0,n+.494,0,i+.112,.081,2.1270000000000002);for(let t of Ls)e.window(t*i*.288,n,a/2,.49,.57,Ms),e.at(t*i/2,0,0,t*Math.PI/2,()=>{e.window(-.496,n,0,.473,.593),e.window(.496,n,0,.473,.593)}),e.at(0,0,-1.0155,Math.PI,()=>e.window(t*i*.248,n,0,.491,.589));t?e.window(0,n,a/2,.387,.57,Ms):e.door(0,.245,a/2,Ms)}e.box(Ms,0,o,0,i+.236,.177,2.2670000000000003),e.box(As,0,o+.113,0,i+.278,.131,2.313),e.chimney(.593,o+.646,-.613);for(let t=0;t<12;t++)e.box(js,i*((t+.5)/12-.5),o-.151,a/2,.114,.201,.189),e.decorations&&e.bulb(i*((t+.5)/12-.5),o-.103,1.1735,t%2?6667775:0xffd35b,.058);if(n){e.sign(`BAKERY`,0,1.562,1.539,1.684,.329,Ms);for(let t=-5;t<=5;t++)e.box(t%2?Ns:js,t*.293,1.45,1.308,.292,.125,.646,0,.199),e.box(t%2?Ns:js,t*.293,1.298,1.592,.292,.196,.056);for(let t of Ls){e.box(ks,t,.334,1.316,.806,.441,.439);for(let n=0;n<4;n++)e.ball(0xca813d,t+(n-1.5)*.188,.557,1.339,.083,.096,.17)}}}function Ws(e,t){let n=[7,5,9,5,3,6,4,5][t],r=[4151410,8214883,3757168][t%3],i=n*.984;e.foundation(2.343,1.931),e.box(r,0,i/2,0,2.35,i,1.94);for(let t=0;t<4;t++)e.at(0,0,0,t*Math.PI/2,()=>{let a=t%2?1.94:2.35,o=t%2?1.175:.97;for(let s=-1;s<=1;s++){let c=a*.284*s;e.box(0xbcb99e,c+.135*a,i/2,o,.113,i,.119);for(let i=0;i<n;i++){let n=i*.984+.549;e.random()<.171?e.box(Ms,c,n,o,a*.184,.593,.076):(e.lit(()=>e.box((i+t)%3?0xffb957:8836607,c,n,o,a*.184,.593,.076)),t===0&&!s&&e.windows.push(e.point(c,n,o+.082))),e.box(r,c,n+.062,o+.041,a*.185,.047,.023)}}});for(let t=0;t<3;t++){let n=i+t*.413;e.box(As,0,n,0,2.519-t*.604,.148,2.127-t*.518),e.box(r,0,n+.224,0,1.818-t*.604,.392,1.542-t*.518),e.lit(()=>e.box(0xffce77,0,n+.241,0,1.837-t*.604,.079,1.565-t*.518))}e.post(Is,0,i+1.81,0,.06,1.249),e.bulb(0,i+2.436,0,0xff4c3c,.084)}var Gs=0xf1f6ff,Ks=6371623,qs=0xffeed3,Js=1658690,Ys=0xc19253,Xs=0xa71f32,Zs=2504007;function Qs(e,t,n,r){e.post(Ys,0,t,n,r*1.12,.115,Math.PI/2),e.lit(()=>e.post(0xffdf94,0,t,n+.062,r,.038,Math.PI/2));for(let i=0;i<12;i++){let a=Math.PI*i/6;e.box(Zs,r*.813*Math.sin(a),t+r*.813*Math.cos(a),n+.086,.023,i%3?.049:.079,.019,-a)}let i=[0,1].map(i=>{let a=r*(i?.69:.48),o=new G(new ve(i?.023:.04,a,.023).translate(0,a/2,0),new q({color:2890262}));return o.position.set(0,t,n+.11+i*.024),e.model.add(o),o});return e=>{i[0].rotation.z=-e*Math.PI/6,i[1].rotation.z=-e*2*Math.PI}}function $s(e,t){let n=2.3,r=4.66,i=[1658690,30082,5713693,0xe15168,1525121,1912904][e.world],a=[0xa84234,0xa21b53,0xffdfa0,0xc27a40,8739397,0xc6ac89][e.world];e.foundation(4.95,2.9109999999999996,1.376),e.box(Ks,0,1.31,1.656,4.92,.236,.549);for(let t=0;t<30;t++)e.box(t%2?0x996647:8474940,(t-14.5)*.164,1.423,1.656,.157,.047,.549);e.box(a,0,2.174,0,r,1.47,n),e.at(0,0,0,Math.PI/2,()=>e.roof(n,r,2.91,.79,i));for(let t of[-1,1])e.at(0,0,t*n/2,t>0?0:Math.PI,()=>{for(let t of[-1.84,-1.07,1.07,1.84])e.window(t,2.159,0,.496,.709,i),e.box(qs,t,2.609,.085,.705,.104,.1);e.door(0,1.44,0),e.box(i,0,2.697,.263,5.057,.092,.991,0,.18),e.box(Gs,0,2.799,.263,5.1000000000000005,.11,.997,0,.18);for(let t of[-2.21,-.606,.606,2.21]){if(e.post(i,t,2.016,.58,.068,1.18),e.world===3)for(let n=0;n<5;n++)e.post(qs,t,1.702+n*.201,.58,.071,.092);e.post(Ys,t,1.605,.58,.087,.33),e.beam(qs,[t,2.28,.58],[t+Math.sign(t)*(Math.abs(t)>1?-.29:.29),2.58,.58],.067)}e.festoon(4.87,2.603,.782,.15,26)}),e.at(t*r/2,0,0,t*Math.PI/2,()=>{e.window(-.51,2.112,0,.556,.762),e.window(.51,2.112,0,.556,.762),e.wreath(0,3.109,.099,.244)});e.box(i,0,3.15,.32,1.538,1.774,1.846),e.roof(1.54,2.49,4,.734,a);for(let t of[-1,1])e.box(qs,t*.749,3.4,1.225,.093,1.206,.093),e.post(Ys,t*.75,4.2,1.224,.037,.27),e.bead(Ys,t*.75,4.35,1.224,.076);if(e.sign(t.toUpperCase(),0,2.931,1.674,1.896,.317,i),e.box(i,0,2.948,1.465,1.218,.201,.366),e.world===3)for(let t=-12;t<=12;t++)e.box(t%2?Xs:qs,t*.205,2.699,1.882,.205,.164,.083,0,.194),t%3==0&&e.ball(0xe56490,t*.205,2.846,1.856,.086);if(e.world===5)for(let t of[-1,1]){let n=1.677*t;e.box(a,n,3.694,0,1.242,2.029,2.433);for(let t of[-.53,0,.53])e.box(Ys,n+t,3.698,1.248,.071,2.013,.098);e.lit(()=>e.post(0xffc363,n,4.089,1.256,.457,.064,Math.PI/2)),e.lit(()=>e.box(0xffc363,n,3.589,1.256,.9,1.01,.064));for(let t of[-.25,0,.25])e.box(i,n+t,3.796,1.3,.041,1.47,.05);for(let t=0;t<3;t++){let r=1.381-.33*t;e.box(i,n,4.776+.277*t,0,r,.266,2.61-.65*t),e.box(Gs,n,4.91+.277*t,0,r+.051,.061,2.679-.65*t)}e.cone(Ys,n,5.738,0,.315,.644),e.bulb(n,6.06,0,0xffce58,.087)}else e.chimney(-1.717,4.011,-.323);for(let t=0;t<8;t++){let n=-1.563-.16*t;e.box(Ks,0,(8-t)*.088,n,1.155,(8-t)*.176,.165),e.box(Gs,0,(8-t)*.176,n,1.178,.038,.184)}return Qs(e,3.629,1.274,.461)}function ec(e){e.foundation(2.43,3.17),e.box(0xffdba4,0,1.36,0,2.417,2.586,3.17),e.roof(2.434,3.173,2.611,1.486,0xe4ba93,3230044);for(let t of[-1,1])e.at(t*1.209,0,0,t*Math.PI/2,()=>{for(let t of[-1,0,1]){e.window(t,1.34,0,.565,1.232);for(let n=0;n<3;n++)for(let r of[-1,1]){let i=[0xffaa36,0xc93767,6668774,0xc5453d,3509935,0xffbc25][(n+1)*2+(r-3)/2];e.lit(()=>e.box(i,t+r*.145,.947+.381*n,.108,.215,.33,.03))}e.post(Ks,t,1.94,.062,.335,.136,Math.PI/2),e.lit(()=>e.post(7980270,t,1.949,.138,.221,.014,Math.PI/2)),e.box(Ks,t,1.991,.158,.044,.404,.03),e.box(Ks,t,1.991,.158,.399,.044,.03),e.box(0xbb946f,t-.5,1.35,.012,.136,2.616,.212)}});e.box(0xe4ba93,0,2.358,1.484,1.319,4.718,1.306),e.door(0,.15,2.14,Xs),e.box(Gs,0,.084,2.347,1.008,.166,.361),e.wreath(0,1.518,2.163,.266),e.post(Ks,0,2.558,2.135,.48,.081,Math.PI/2),e.lit(()=>e.post(0xffb53e,0,2.558,2.186,.414,.044,Math.PI/2));for(let t=0;t<8;t++){let n=t*Math.PI/4;e.lit(()=>e.box(t%2?0xff7745:5610980,.258*Math.cos(n),2.558+.258*Math.sin(n),2.223,.202,.139,.046,n))}for(let t=0;t<4;t++)e.at(0,0,1.484,t*Math.PI/2,()=>e.window(0,4.064,.683,.59,.819));for(let t of[3.46,4.699])e.box(3557729,0,t,1.484,1.52,.1,1.553),e.box(Gs,0,t+.087,1.484,1.58,.075,1.589);e.cone(2244434,0,5.719,1.484,1.014,1.988),e.cone(Gs,0,5.874,1.484,.932,1.861),e.ball(Ys,0,6.788,1.484,.131),e.lit(()=>{e.box(0xffc661,0,7.016,1.484,.055,.532,.055),e.box(0xffc661,0,7.116,1.484,.358,.051,.056)})}function tc(e,t){let n=t?Js:Xs;e.box(Ks,0,.209,0,1.29,.418,.721),e.box(n,0,.216,.359,1.162,.338,.046),e.box(Ys,0,.404,0,1.393,.079,.813);for(let t of[-1,1])e.box(Ks,t*.602,.604,.32,.071,1.219,.071),e.box(Ks,t*.602,.604,-.32,.071,1.219,.071);e.box(Ks,0,.806,-.336,1.26,.833,.091),e.lit(()=>e.box(0xffc16a,0,.762,-.277,1.06,.553,.025)),e.windows.push(e.point(0,.786,.21));for(let t=-4;t<=4;t++)e.box(t%2?qs:n,t*.177,1.175,0,.177,.106,1.103,0,.194),e.box(t%2?qs:n,t*.177,1.018,.528,.177,.132,.05),e.box(Gs,t*.177,1.259,-.061,.177,.066,.945,0,.194),t%2&&e.decorations&&(e.box(t%3?Xs:Js,t*.126,.563,.213,.186,.247,.167),e.box(Ys,t*.126,.563,.213,.026,.255,.174));e.festoon(1.463,1.039,.557,.099,9)}function nc(e){let t=new $,n=[[-8.5,6.14],[-3.86,7.78],[-2.6,6.11],[.35,5.78],[.842,2.5],[5.138,1.195],[8.995,3.22],[-4.44,-2.53],[3.88,-2.47],[-8.13,1.9],[-9.26,4.86]],r=_s(e.scene,n),i=n.map(([n,r])=>{if(t.post(Zs,n,.159,r,.109,.314),t.post(Zs,n,.779,r,.045,1.224),e.settings.decorations)for(let i=0;i<10;i++)t.post(i%2?qs:e.settings.world>=4?2906515:Xs,n,.35+.093*i,r,.047,.092);t.post(Ys,n,1.26,r,.13,.073),t.lit(()=>t.post(0xffcb66,n,1.419,r,.113,.286));for(let e of[-1,1])t.post(Zs,n+e*.105,1.421,r+.035,.013,.298);return t.cone(Zs,n,1.634,r,.173,.163),t.cone(Gs,n,1.686,r,.154,.112),t.bead(Ys,n,1.762,r,.039),e.glow(new _(n,1.425,r),0xff9943,1.746,.5)});return e.scene.add(t.finish()),e=>{r(e),t.panes.color.setScalar(1.24+e);for(let t of i)t.opacity=.12+e*.53}}var rc=0xf1f6ff,ic=5648931,ac=0xd9a74a,oc=3162460,sc=2117953,cc=0xa82f34,lc=0xffdfae;function uc(e,t){let n=t.kind===`pass`,r=n?cc:sc;e.foundation(3.65,2.7,1.37),e.box(ic,0,1.36,1.53,3.88,.16,.87);for(let t=0;t<10;t++)e.box(t%2?9982521:8668974,0,1.5+t*.14,-.25,3.46,.138,2.12);e.roof(3.52,2.66,2.82,n?1.75:1.08,lc,r),e.door(0,1.44,.82,r),e.chimney(1.16,4.06,-.52);for(let t of[-1,1]){e.window(t*1.07,2.09,.82,.68,.7,r),e.post(ic,t*1.61,2.03,1.64,.072,1.2),e.beam(lc,[t*1.61,2.18,1.64],[t*1.23,2.56,1.64],.068),e.at(1.73*t,0,-.27,t*Math.PI/2,()=>e.window(0,2,0));for(let n=0;n<6;n++)e.box(ic,t*2.18,.11+n*.223,1.43-.295*n,.79,.215,.3)}if(e.box(r,0,2.67,1.36,3.89,.11,1.42,0,.14),e.box(rc,0,2.78,1.36,3.92,.12,1.46,0,.14),e.festoon(3.64,2.56,1.99,.1),e.sign(t.name.toUpperCase(),0,2.91,1.89,2.57,.39,r),n&&e.window(0,3.62,1.33,.48,.46,r),n)e.post(oc,-3,2.85,-.37,.041,5.7),e.box(cc,-2.49,5.36,-.37,1.03,.56,.05),e.box(lc,-2.49,5.36,-.37,.32,.56,.06),e.bead(ac,-3,5.76,-.37,.088);else for(let t=0;t<4;t++)for(let n=0;n<4-t;n++){let r=3.05+.31*n+.155*t,i=.16+t*.27;e.post(ic,r,i,.15,.154,1.64,Math.PI/2),e.post(0xd6985f,r,i,.98,.12,.03,Math.PI/2)}}function dc(e,t,n){let r=t?[0x9b4836,0xc77446,0xd09c68,8665408]:[3503723,0xc69559,0xf2cd91,5273497];if([[-8,0,.13],[-4.7,-.54,.21],[4.8,-.08,-.24],[8,.06,-.16],[-8,-4.64,.24],[-4.26,-4.67,.12],[3.82,-4.5,-.12],[7.59,-4.9,-.3],[-6.63,-8.16,.16],[-2.74,-8.23,.07],[1.18,-8,-.1],[5.57,-8.2,-.17]].forEach(([i,a,o],s)=>e.at(i,0,a,o,()=>{let i=r[s%4],a=1.92+s*7%3*.59+(t?.56:0);e.box(i,0,a/2,0,2.52,a,2.35);for(let t of[-1,1])if(e.box(rc,t*.76,a+.43,0,1.98,.21,2.83,-t*.56),e.lit(()=>e.box(0xffb659,t*.77,a-.58,1.19,.49,.62,.04)),n){e.box(ic,t*.76,a+.26,0,1.97,.15,2.81,-t*.56),e.box(ic,t*1.24,a/2,1.15,.105,a,.12),e.box(lc,t*.77,a-.93,1.23,.68,.094,.17),e.box(ic,t*.77,a-.58,1.23,.04,.65,.041),e.box(ic,t*.77,a-.58,1.23,.51,.048,.041);for(let n of[-.6,.6])e.lit(()=>e.box(0xffc97a,t*1.27,a-.66,n,.04,.58,.44));a>2.35&&e.lit(()=>e.box(0xffbc64,t*.77,.79,1.19,.51,.65,.05))}e.box(i,0,a+.265,0,1.39,.59,2.32),n&&(e.box(oc,0,.53,1.21,.56,1.06,.12),e.box(ic,0,1.12,1.21,2.6,.09,.13),e.box(rc,0,1.21,1.36,.8,.1,.44),e.box(8732977,.81,a+.59,-.43,.34,1.46,.37),e.box(rc,.81,a+1.34,-.43,.41,.11,.43),e.lit(()=>e.box(0xffc26a,0,.78,1.28,.33,.29,.04)))})),e.at(0,0,-4.8,0,()=>{if(t){for(let t of[-.83,.83])for(let r of[-.83,.83])e.post(ic,t,2,r,.105,4),n&&e.beam(ic,[t,.37,r],[-t,3.79,r],.096);e.post(0x9c4e2a,0,5,0,1.46,2.42);for(let t of[3.9,4.71,5.54,6.13])e.post(oc,0,t,0,1.49,.096)}else{e.box(0xf0c483,0,3.06,0,2,6.12,2);for(let t=0;t<4;t++)e.at(0,0,0,t*Math.PI/2,()=>{e.lit(()=>e.box(0xffb443,0,5.37,1.02,.73,1.02,.055)),e.box(ic,0,5.37,1.07,.084,1.04,.066)});e.box(oc,0,6.17,0,2.53,.22,2.53)}let r=t?1:2.5;e.cone(oc,0,6.25+r/2,0,1.88,r),e.cone(rc,0,6.41+r/2,0,1.84,r),e.bead(ac,0,6.46+r,0,.17)}),n){e.box(0xc2c9d4,0,.01,-2.7,19,.035,1.22);for(let t of[-8,-4,4,8])e.post(oc,t,1,1.92,.059,2),e.post(ac,t,1.87,1.92,.17,.056),e.lit(()=>e.box(0xffc366,t,2.07,1.92,.227,.345,.227)),e.cone(oc,t,2.33,1.92,.25,.23),e.cone(rc,t,2.4,1.92,.23,.2),e.windows.push(e.point(t,2.08,1.92))}}function fc(e,t,n){let{settings:r}=e,i=t.map(t=>{let i=t.kind===`town`,a=new Os(r.decorations,e.random,r.world),o=i?$s(a,t.name):void 0;i||uc(a,t);let s=new $;s.box(i?0xad593f:8736307,0,1.42,0,i?4.6:3.6,2.84,2.65);for(let e of[-1,1])s.box(rc,0,3.3,e*.81,5,.22,2.12,0,e*.55);if(i){let e=t.name===`Emberwick`;dc(a,e,!0),dc(s,e,!1)}let c=new S;c.position.copy(t.position).addScaledVector(t.inward,4.26),c.position.y-=1.25,c.rotation.y=t.yaw,c.addLevel(a.finish(),0),c.addLevel(s.finish(),r.quality===`battery`?29:41,.1),e.scene.add(c),n.push(new Ie().setFromObject(c)),e.interact(c,`Ring the `+t.name+` bell`,()=>e.event(`bell`,c.position));let l=a.windows.map(t=>e.glow(c.localToWorld(t),0xffa447,1.96,.39)),u=a.garland.map(t=>e.glow(c.localToWorld(t),0xffb85a,.38,.46)),d=gs(e,a.chimneys.map(e=>c.localToWorld(e)));return e=>{if(a.panes.color.setScalar(.7+.92*e.darkness),e.camera.position.distanceToSquared(c.position)>2304)return;o?.(r.hour),d(e);let t=r.decorativeLights?r.lights*(.4+e.darkness):0;a.bulbs.color.setScalar(.11+t*1.6);for(let e of u)e.opacity=t*.48;for(let t of l)t.opacity=.07+.43*e.darkness}});return e=>{for(let t of i)t(e)}}var pc=[[-3,-6,.087],[0,-6,-.062],[3,-6,-.32],[6,-4,-.429],[6,0,-.464],[10,0,-.903],[-11,2,.869],[-11,-2,1.283]];function mc(e,t){let n=new a,r={...e,scene:n};e.scene.add(n);let i=t.stations.length>1?new $:void 0,{scene:o,settings:s,random:c}=r,l=[],u=[],d=[];function f(e,t,n=`Cottage lights`){let[a,f,p]=e,m=new Os(s.decorations,c,s.world);t(m);let h=m.finish();h.position.set(a,0,f),h.rotation.y=p,o.add(h);let g=new Ie().setFromObject(h);if(l.push(g),i){let{x:e,y:t,z:n}=g.getSize(new _),r=[0x9d4534,1731429,0xe6b985,0x9b5838,9520185,4743291][s.world];i.at(a,0,f,p,()=>{let a=Math.min(e,4.8)*.83,o=Math.min(n,3)*.82;i.box(r,0,.39*t,0,a,.78*t,o);for(let e of[-1,1])i.box(0xf1f6ff,e*.27*a,.82*t,0,.69*a,.2,o+.32,-e*.52),i.lit(()=>i.box(0xffb557,e*.24*a,.51*t,o/2,.45,.47,.08))})}for(let e of m.chimneys)u.push(h.localToWorld(e));let v=m.windows.map(e=>r.glow(h.localToWorld(e),0xff9847,1.97,.29)),y=m.garland.map(e=>r.glow(h.localToWorld(e),0xff9643,.322,.5)),b=m.bulbs,x=m.panes,S=c()*Math.PI*2,C=!0;r.interact(h,n,()=>{n===`Station bell`?r.event(`bell`,h.position):n===`Church chimes`?r.event(`chime`,h.position):n===`Music box`?r.event(`music`,h.position):C=!C}),d.push(({darkness:e,time:t})=>{let n=C?.7+e*.85:.039;x.color.setRGB(1.18,1.05-.08*s.warmth,1.41-.56*s.warmth).multiplyScalar(n);for(let t of v)t.opacity=C?.064+e*.466:0;let r=!s.reduceFlashes&&s.pattern!==`steady`?.843+.157*Math.sin(S+t*(s.pattern===`wave`?.8:2.36)):1,i=s.decorativeLights?s.lights*r*(.445+e):0;b.color.setScalar(.119+i*1.63);for(let e of y)e.opacity=i*.52})}let p=t.stations[0],m=p.position.clone().addScaledVector(p.inward,4.26);f([m.x,m.z,p.yaw],e=>{let t=$s(e,p.name);d.push(()=>t(s.hour))},`Station bell`);let h=[(e,t)=>e.cottage(t),zs,Bs,Hs,Us,Ws][s.world],g=[-7,-1,.196];switch(s.world){case 0:f(g,ec,`Church chimes`);break;case 1:f(g,e=>zs(e,1,!0));break;case 2:f(g,e=>Bs(e,1,!0));break;case 3:f(g,e=>Hs(e,0));break;case 4:f(g,e=>Us(e,1,!0));break;case 5:f(g,e=>Ws(e,0))}pc.forEach((e,t)=>{s.world===1&&(t===5||t===7)?f(e,Rs):f(e,e=>h(e,t))}),s.world!==4&&(f([-2.2,4.02,.186],e=>tc(e,0),`Music box`),f([-.299,4.022,-.144],e=>tc(e,1),`Music box`)),hs(r),d.push(ms(r),gs(r,u));let v=nc(r);d.push(({darkness:e})=>v(e));let y=fc(e,t.stations.slice(1),l),b=i?.finish();return b&&e.scene.add(b),{structures:l,update(e){if(y(e),b){let t=s.quality===`battery`?36:48;if(n.visible=e.camera.position.length()/e.camera.zoom<t+(n.visible?3:0),b.visible=!n.visible,b.visible)return}for(let t of d)t(e)}}}function hc(e,t){return(e%t+t)%t}var gc=2,_c=1.24,vc=1.18,yc=.817;function bc(e,t,n,r){let i=(e-n.reduce((e,t)=>e+t+gc,0))/n.length;if(i<_c)throw Error(`Train lengths exceed the available track`);let a=t,o=r.reverse?-1:1;return n.map(e=>{let t={distance:a,speed:o*r.trainSpeed,rear:e,stop:NaN,dwell:0,direction:o,arrived:!1};return a-=e+gc+i,t})}function xc(e,t,n,r){let i=0,a=n-e.rear-gc;for(let o of t){if(o===e)continue;let t=hc((o.distance-e.distance)*r,n)-gc-(r>0?o.rear:e.rear);t<a&&(a=t,i=Math.max(0,o.speed*r))}return{free:a,leaderSpeed:i}}function Sc(e,t,n,r=0,i=0){return t.some(t=>{let a=t.distance+gc,o=t.direction===1?r:i,s=t.direction===1?i:r;return hc(a+o-e,n)<=t.rear+gc+o+s})}function Cc(e,t,n){let r=.25+e.speed**2/(2*vc),i=1/0;for(let a of n){let n=hc((a.distance-e.distance)*e.direction,t);i=Math.min(i,n>r?n:n+t)}return e.distance+e.direction*i}function wc(e,t,n,r,i){for(let t of e)t.arrived=!1;let a=r.reverse?-1:1,o=Math.ceil(i*30);for(let s=0;s<o;s++){let s=i/o;for(let i of e){if(r.stationStops&&a===i.direction||(i.dwell=0,i.stop=NaN),i.dwell>0){i.dwell-=s;continue}let o=i.speed*a<0;o||(i.direction=a);let c=i.direction,l=xc(i,e,t,c),u=Math.max(0,l.free-_c);r.stationStops&&!o&&!Number.isFinite(i.stop)&&(i.stop=Cc(i,t,n));let d=Number.isFinite(i.stop)?Math.max(0,(i.stop-i.distance)*c):1/0,f=Math.min(d,u),p=l.leaderSpeed,m=Math.max(0,u-.3*p+p**2/(2*vc)),h=o?0:Math.min(r.trainSpeed,Math.sqrt(2*vc*Math.min(d,m))),g=Math.abs(i.speed),_=g<h?Math.min(h,g+s*yc):Math.max(h,g-s*vc),v=Math.min(f,s*(g+_)*.5);i.distance+=v*c,i.speed=v>=f?0:_*c,v>=d&&(i.dwell=r.dwellTime,i.stop=NaN,i.arrived=!0)}}}function Tc(e,t,n,r){return[n,r].some(n=>Sc(n,e,t,2.4,2.4))}function Ec(e,t,n,r){let i=hc(e.distance+gc+1,t);return i>=n&&i<=r+e.rear+gc+2}var Dc=new _(0,1,0),Oc=new z,kc=96,Ac=[`Winterlight`,`North Pole`,`Alpenhof`,`Peppermint`,`Lakeshore`,`Central`],jc=[[-16,-2.5],[-16.9,-5.7],[-20,-8.3],[-25,-9],[-30,-9],[-35,-9],[-40,-9],[-45,-9],[-51,-12],[-53,-19],[-50,-27],[-51,-36],[-49,-45],[-44,-50],[-39,-51],[-34,-51],[-29,-51],[-24,-51],[-19,-50,1.9],[-12,-50,3.2],[-5,-54,4.7],[1,-59,6],[6,-61,6.6],[11,-61,6.6],[16,-61,6.6],[21,-61,6.6],[26,-61,6.6],[33,-58,5.9],[36,-52,4.8],[37,-45,3.6],[42,-40,2.4],[47,-36,1.45],[48,-32],[48,-27],[48,-22],[48,-17],[48,-12],[45,-6],[39,-4],[32,-7],[26,-10],[20,-9],[16.7,-5.5],[16,-2.5]];function Mc(e){let t=2*Math.PI*e/kc;return new _(-16*Math.sin(t),1.25,11*Math.cos(t))}function Nc(e,t=0){let n=e.clone().cross(Dc).normalize().applyAxisAngle(e,t),r=n.clone().cross(e);return{right:n,up:r,rotation:new l().setFromRotationMatrix(Oc.makeBasis(e,r,n))}}var Pc=class{samples;resolution;length;stations;crossing;bridgeStart;bridgeEnd;tunnelStart;tunnelEnd;initial;split;join;highStart;highEnd;constructor(e,t=!1,n=0){let r=Array.from({length:kc},(e,t)=>Mc(t));if(e!==`oval`&&this.configure(r,e,t),e!==`oval`){let t=new Y(r,!0).getPoints(r.length*8);t.pop();let n=(e===`regional`?23:25)*8,i=t.length-(e===`regional`?23:29)*8;for(let e=0;e<4;e++){let e=t.map(e=>e.clone());for(let r=n;r<i;r++){let a=Math.min(3,r-n,i-r),o=t[r].set(0,0,0);for(let t=-a;t<=a;t++)o.add(e[r+t]);o.divideScalar(2*a+1)}}r.splice(0,r.length,...t)}let i=new Y(r,!0);i.arcLengthDivisions=e===`regional`?16384:4096,this.length=i.getLength(),this.resolution=Math.ceil(this.length*16),this.samples=i.getSpacedPoints(this.resolution);let a=e=>{let t=1/0,n=0;return this.samples.forEach((r,i)=>{let a=e.distanceToSquared(r);a<t&&(t=a,n=i)}),n*this.length/this.resolution},o=e=>a(Mc(e*kc/(Math.PI*2)));this.split=a(new _(-9,1.25,-12.8)),this.join=a(new _(9,1.25,-12.8));let s=(e,t,n)=>{let r=this.tangent(n).setY(0).normalize(),i=r.clone().cross(Dc);return{name:e,kind:t,distance:n,position:this.point(n),forward:r,inward:i,yaw:Math.atan2(-i.x,-i.z)}},c=[s(Ac[n],`village`,o(.45))];e===`regional`?(this.highStart=a(new _(-19,1.9,-50)),this.highEnd=a(new _(1,6,-59)),c.push(s(`Pine Hollow`,`forest`,a(new _(-35,1.25,-9))),s(`Bellhaven`,`town`,a(new _(-34,1.25,-51))),s(`Starfall Pass`,`pass`,a(new _(16,6.6,-61))),s(`Emberwick`,`town`,a(new _(48,1.25,-22))))):(this.highStart=o(1.715),this.highEnd=o(-2.02)),this.stations=c,this.crossing=o(.917),this.tunnelStart=o(-1.86),this.tunnelEnd=o(-1.05),this.bridgeStart=o(-.468),this.bridgeEnd=o(.129),this.initial=o(-.266)}configure(e,t,n){let r=[],i=(e,t,n=1.25)=>r.push(new _(e,n,t));if(t===`regional`)for(let e of jc)i(...e);else if(t===`eight`)i(-14,-6,1.04),i(-9,-8.98,.89),i(0,-12.18,.92),i(7.7,-15,1.13),i(8.59,-18.28,1.67),i(5.8,-20.43,2.18),i(0,-20.86,2.89),i(-6,-20.26,3.66),i(-8.68,-17.59,4.04),i(-7.01,-14.66,4.57),i(0,-12.18,4.616),i(7.48,-9.59,3.189),i(12.63,-7.147,1.88);else if(t===`spiral`){i(-13.94,-6.238,1.069),i(-9.674,-9.288,.96);for(let e=0;e<=30;e++){let t=(e-2)*Math.PI/14;i(-3.49+5.718*Math.sin(t),-14.82+5.718*Math.cos(t),.87+.141*e)}i(2.06,-9.094,4.916),i(8.78,-8.364,3.088),i(12.948,-6.997,1.88)}else if(t===`double`)i(-15.98,-5.91,1.236),i(-15.996,-9.04,1.327),i(-14.048,-12.27,1.551),i(-8.793,-13.226,1.937),i(-4.36,-10.728,2.679),i(0,-9.904,3.996),i(8.241,-12.007,5.586),i(11.582,-14.981,5.612),i(8.803,-18.851,5.769),i(0,-20.102,6.128),i(-7.329,-19.064,6.187),i(-10.095,-15.773,6.293),i(-8.793,-13.226,6.162),i(-4.298,-13.478,5.835),i(1.223,-14.934,3.014),i(6.674,-13.129,1.464),i(11.438,-8.579,1.329);else if(t===`multi`){i(-15.039,-7.897),i(-12.25,-11.824),i(-10,-12.8);for(let e=-9;e<=9;e++)i(e,-12.8+(n?1:-1)*1.907*Math.cos(e*Math.PI/18)**2);i(10,-12.8),i(12,-11.481),i(13.389,-8.781)}else i(-15.64,-7.914,1.671),i(-13.382,-12.815,2.318),i(-8.852,-14.376,2.596),i(-3.916,-13.72,2.438),i(1.264,-11.821,2.078),i(7.513,-11.164,1.676),i(11.945,-8.914,1.33);t===`regional`?e.splice(25,47,...r):e.splice(28,38,...r)}point(e,t=new _){let n=tt.euclideanModulo(e,this.length)/this.length*this.resolution,r=Math.min(this.resolution-1,Math.floor(n));return t.lerpVectors(this.samples[r],this.samples[r+1],n-r)}closestStation(e){let t=this.stations[0],n=1/0;for(let r of this.stations){let i=Math.abs(tt.euclideanModulo(r.distance-e+this.length/2,this.length)-this.length/2);i<n&&(n=i,t=r)}return t}tangent(e,t=.15){return this.point(e+t).sub(this.point(e-t)).normalize()}sample(e,t=.15){let n=this.tangent(e,t),r=this.tangent(e-.5).cross(this.tangent(e+.5)).y,i=tt.clamp(.35*r,-.085,.085);return{position:this.point(e),forward:n,...Nc(n,i)}}},Fc=0xe8f4ff,Ic=0xe3b664,Lc=2435131,Rc=6961702,zc=[-1,1];function Bc(e,t,n,r,i,a){let o=[],s=[],c=Math.ceil((r-n)*4);for(let e of i){let i=e.length;for(let a=0;a<=c;a++){let{position:l,up:u,right:d}=t.sample(n+(r-n)*a/c);e.forEach(([e,t],n)=>{let r=l.clone().addScaledVector(u,t).addScaledVector(d,e),c=o.length/3;o.push(r.x,r.y,r.z),a&&n&&s.push(c-i-1,c-i,c,c-i-1,c,c-1)})}}let l=new nt;l.setAttribute(`position`,new j(o,3)),l.setIndex(s),l.computeVertexNormals();let u=new G(l,new Ee({color:a,side:2,flatShading:!0,roughness:.69}));u.receiveShadow=!0,e.scene.add(u)}function Vc(e,t,n=0,r=t.length){let i=Math.round((r-n)/.294),a=new w(new ve(.148,.108,1.444),new Ee({roughness:.794}),i),o=new _(1,1,1),s=new z,c=new K,l=new J;for(let u=0;u<i;u++){let d=n+u/i*(r-n),{position:f,up:p,right:m,rotation:h}=t.sample(d);if(f.addScaledVector(p,-.16),a.setMatrixAt(u,s.compose(f,h,o)),a.setColorAt(u,c.set(7356722).multiplyScalar(.74+e.random()*.47)),!(d>t.bridgeStart||d<t.bridgeEnd))for(let t of zc){let n=f.clone().addScaledVector(m,t*(.72+.142*e.random()));l.box(u%3?8615021:6512224,n.x,n.y-.079,n.z,.112,.108,.097,[.273,u,.428])}}e.scene.add(a,l.mesh())}function Hc(e,t){let n=e.settings.world===3?6104857:Rc,r=(t.length-t.bridgeStart+t.bridgeEnd)/8,i=new J;for(let a=0;a<8;a++){let{position:o,rotation:s}=t.sample(t.bridgeStart+r*(a+.5)),c=(e,t,n)=>{let r=new _(e,t,n).applyQuaternion(s).add(o);return[r.x,r.y,r.z]},l=(e,t,n,r,a,o,l)=>i.add(Uc,e,c(t,n,r),[a,o,l],s);for(let t of zc){l(n,0,-.32,t*.554,r+.12,.218,.24),l(n,0,-.175,t*.858,r+.104,.191,.185),l(Fc,0,-.072,t*.854,r+.109,.059,.224),l(n,r/2,-.789,t*.678,.175,1.093,.19),l(7759715,r/2,-1.192,t*.673,.32,.311,.367);for(let e of zc)i.line(n,c(e*r/2,-1.13,t*.757),c(-e*r/2,-.324,t*.759),.108,!0);if(i.ball(Ic,...c(0,-.727,t*.822),.055),e.settings.decorations)for(let n=0;n<11;n++){let a=n/11,o=c(r*(a-.5),-.228-Math.sin(a*Math.PI)*.185,t*.979);if(i.ball(n%2?1856826:1591092,...o,.089),n%3==0){let r=new _(...o).add(new _(0,-.025,t*.073));i.ball(n%2?Ic:0xc6241b,r.x,r.y,r.z,.063),e.glow(r,0xff8f32,.376,.46)}}}l(n,r/2,-.399,0,.213,.196,1.904)}e.scene.add(i.mesh())}var Uc=new ve;function Wc(e,t){let{tunnelStart:n,tunnelEnd:r}=t,i=e.settings.world===1,o=i?8904439:e.settings.world===3?0x995137:7365238,s=[[-1.41,-.4]];for(let e=0;e<=20;e++){let t=Math.PI*e/20;s.push([-1.41*Math.cos(t),1.34+1.41*Math.sin(t)])}s.push([1.41,-.4]),Bc(e,t,n,r,[s],i?4692925:2762289);let c=[],l=[],u=[],d=new K(i?6532811:5857402),f=new K(Fc),p=s.length;for(let i=-1;i<=20;i++){let a=i<0||i>19,o=Math.max(0,Math.min(1,i/19)),m=t.sample(n+o*(r-n)),h=Math.sin(Math.PI*o)**.785,g=3.47+h*(2.748+.981*Math.sin(o*12)+e.random()*.641),_=2.547+h*1.637;for(let t=0;t<p;t++){let n=(t/(p-1)-.5)*Math.PI,r=1+(e.random()-.5)*.207,o=a?s[t][0]:r*Math.sin(n)*_,h=a?s[t][1]:Math.cos(n)**.677*(g+2.43)*(.933+e.random()*.116)-2.39,v=m.position.clone().addScaledVector(m.right,o).addScaledVector(m.up,h);a||v.addScaledVector(m.forward,(e.random()-.5)*.54);let y=d.clone().lerp(f,a?0:tt.smoothstep(h/g,.491+.23*e.random(),.832));y.multiplyScalar(.859+.21*e.random()),c.push(v.x,v.y,v.z),l.push(y.r,y.g,y.b);let b=c.length/3-1;i>=0&&t>0&&u.push(b-p-1,b-p,b,b-p-1,b,b-1)}}let m=new nt;m.setAttribute(`position`,new j(c,3)),m.setAttribute(`color`,new j(l,3)),m.setIndex(u),m.computeVertexNormals();let h=new G(m,new Ee({flatShading:!0,vertexColors:!0,side:2,roughness:.896}));h.castShadow=h.receiveShadow=!0,e.scene.add(h);for(let s of[n,r]){let r=t.sample(s),c=new a;c.quaternion.copy(r.rotation),c.position.copy(r.position),s===n&&c.rotateY(Math.PI);let l=new J,u=new K;for(let t=0;t<=16;t++){let n=Math.PI*t/16,r=1.612;l.box(u.set(o).multiplyScalar(1.4+e.random()*.68),.423,1.34+Math.sin(n)*r,Math.cos(n)*r,1.214,.315,.486,[-n,0,0])}for(let t of zc){for(let e=0;e<5;e++)l.box(e%2?0xafa493:o,.455,e*.31-.21,t*1.639,1.25,.307,.462);l.box(o,.322,1.014,t*2.039,1.247,4.352,.562),l.box(Fc,.34,3.214,t*2.038,1.441,.173,.668);let n=new _(1.08,1.624,t*2.026);l.box(Lc,n.x,n.y+.18,n.z,.261,.114,.315),l.box(Ic,n.x,n.y,n.z,.181,.284,.156),e.glow(n,i?7859967:0xffac47,1.46,.898,c)}l.box(o,.51,3.229,0,1.112,.175,4.012),l.box(Fc,.56,3.36,0,1.156,.153,4.108),c.add(l.mesh()),e.scene.add(c)}}function Gc(e,t){let n=new a;n.position.copy(t.position).addScaledVector(t.inward,1.73),n.position.y+=.19,n.rotation.y=t.yaw;let r=new J;r.box(7492166,0,-.77,-.076,6.392,1.467,1.516);for(let e=0;e<40;e++)r.box(e%3?9659205:7947828,(e-19.5)*.16,-.022,-.06,.153,.068,1.537);r.box(Ic,0,.019,.561,6.41,.017,.049);for(let e of zc){for(let t=0;t<3;t++)r.box(Rc,e*1.872,.278,-.434+t*.099,1.161,.065,.091);for(let t of zc)r.box(Lc,e*1.872+t*.423,.123,-.354,.083,.276,.313);r.box(Rc,e*1.872,.438,-.482,1.161,.284,.056)}n.add(r.mesh()),e.scene.add(n)}function Kc(e,t,n,r,i=!1){let a=e.settings.world===3,o=a?6499621:8484227,s=a?0xae6544:0xb1a398,c=new J,u=(r-n)/Math.ceil((r-n)/3.294);Bc(e,t,n,r,[[[-.918,-.194],[-.918,-.408],[.918,-.408],[.918,-.194]]],o),Bc(e,t,n,r,[[[-.926,-.172],[-.683,-.172]],[[.683,-.172],[.926,-.172]]],Fc);let d=[];for(let e=n;e<r;e+=.36)d.push(t.point(e));for(let e=n;e<r;e+=u){let n=t.sample(e),r=n.position;if(d.some(e=>e.y<r.y-1.642&&Math.hypot(r.x-e.x,r.z-e.z)<2.16))continue;let a=Math.max(.155,r.y-.199),u=new l().setFromAxisAngle(new _(0,1,0),Math.atan2(-n.forward.z,n.forward.x)),f=(e,t,n)=>{let i=new _(e,t,n).applyQuaternion(u).add(r);return[i.x,i.y,i.z]};if(c.add(Uc,o,f(0,-.334-a/2,0),[.597,a,1.534],u),c.add(Uc,s,f(0,-a,0),[.905,.441,1.709],u),c.add(Uc,s,f(0,-.457,0),[.938,.264,1.73],u),!(r.y<1.45||i))for(let n of zc)for(let r=0;r<4;r++){let i=n*(.273+r*.229),a=n*(.273+(r+1)*.229),l=.368+.835*(1-r/4)**2,u=t.point(e+i),f=t.point(e+a),p=u.lerp(f,.5),m=t.sample(e+(i+a)/2);d.some(e=>e.y<p.y-1.812&&Math.hypot(p.x-e.x,p.z-e.z)<1.48)||c.add(Uc,r%2?s:o,[p.x,p.y-.26-l/2,p.z],[.276,l,1.422],m.rotation)}}e.scene.add(c.mesh())}function qc(e,t,n){let r=zc.map(e=>{let t=e*.443;return[[t-.051,-.105],[t-.028,-.08],[t-.028,0],[t+.028,0],[t+.028,-.08],[t+.051,-.105]]});Bc(e,t,0,t.length,r,0xaab9c2);let i=[[[-1.77,-1.86],[-.877,-.29],[.877,-.29],[1.77,-1.86]]];Bc(e,t,t.bridgeEnd,t.highStart,i,Fc),Bc(e,t,t.highEnd,t.bridgeStart,i,Fc),Kc(e,t,t.highStart,t.highEnd),n&&(Bc(e,n,n.split,n.join,r,9610421),Vc(e,n,n.split+1.239,n.join-1.239),Kc(e,n,n.split+1.18,n.join-1.18,!0),Bc(e,n,n.split+1.128,n.join-1.128,[[[-.914,-.374],[-.734,-.201],[.734,-.201],[.914,-.374]]],7495767)),Bc(e,t,t.bridgeEnd,t.bridgeStart,[[[-.953,-.427],[-.745,-.197],[.745,-.197],[.953,-.427]]],6837070),Vc(e,t),Hc(e,t),Wc(e,t);for(let n of t.stations)Gc(e,n)}var Jc=2237750,Yc=1053986,Xc=0xffbf52,Zc=0xb16430,Qc=0xb4c2d1,$c=0xba1322,el=1333817,tl=0xffedcb,nl=[-1,1],rl=Math.PI;function il(e,t,n,r,i,a){let o=document.createElement(`canvas`);o.width=512,o.height=64;let s=o.getContext(`2d`);s.fillStyle=`#ffdb86`,s.font=`bold 48px Georgia, serif`,s.textAlign=`center`,s.fillText(t,256,48,495);let c=new H(o);c.colorSpace=_t;let l=new q({map:c,transparent:!0,toneMapped:!1});for(let t of nl){let o=new G(new Se(a,a/8),l);o.position.set(n,r,t*i),o.rotation.y=t===1?0:rl,e.add(o)}}function al(e,t,n,r,i,a){for(let o=0;o<=a*10;o++){let s=o/(a*10),c=t+(s-.5)*i,l=n-Math.abs(Math.sin(s*a*rl))*.12;e.ball(o%2?el:1668168,c,l,r,.062,.054,.04),o%5==0&&e.ball(o%10?Xc:$c,c,l-.02,r*1.05,.045)}}function ol(e,t,n,r,i){let a=new J,o=new J,s=t<=2||t===5,c=t===5?0xfcc9dd:Jc;a.box(Yc,0,.53,0,3.08,.22,.76),a.box(n,0,.68,0,3.17,.13,1.22),a.box(r,0,.74,0,3.2,.04,1.25),a.box(t===6?n:$c,1.58,.51,0,.14,.24,1.34);for(let e of nl){a.cylinder(Yc,1.72,.54,e*.47,.08,.16,`x`),a.cylinder(Qc,1.8,.54,e*.47,.105,.038,`x`),a.line(Qc,[-1.49,.57,e*.58],[1.49,.57,e*.58],.025);for(let t=0;t<14;t++)a.ball(r,-1.45+t*.222,.67,e*.617,.021)}if(s){for(let e=-6;e<=6;e++)a.line($c,[1.58,.44,e*.084],[1.95-Math.abs(e)*.04,.09,e*.096],.055,!0);for(let e of nl)a.line(r,[1.96,.08,0],[1.71,.08,e*.62],.062,!0),a.cylinder(Jc,1.1,.41,e*.52,.14,.42,`x`),a.cylinder(r,1.3,.41,e*.52,.145,.05,`x`),a.cylinder(Qc,.8,.4,e*.54,.03,.38,`x`);a.cylinder(n,.085,1.19,0,.435,1.6,`x`),a.cylinder(Jc,1.128,1.19,0,.447,.505,`x`);for(let e of[-.59,-.24,.14,.5,.88,1.37])a.cylinder(r,e,1.19,0,.456,e===1.37?.078:.038,`x`);for(let e of nl){for(let t of[-.46,.27,.99])a.cylinder(r,t,1.29,e*.46,.025,.13,`z`);a.cylinder(r,.33,1.29,e*.525,.023,1.92,`x`),a.cylinder(Zc,.21,.93,e*.46,.052,1.67,`x`)}a.cylinder(Yc,1.425,1.19,0,.408,.05,`x`),a.cylinder(Jc,1.46,1.19,0,.34,.05,`x`),a.cylinder(r,1.5,1.19,0,.14,.04,`x`),a.cylinder($c,1.53,1.19,0,.099,.04,`x`);for(let e=0;e<14;e++){let t=e*rl/7;a.ball(r,1.47,1.19+.376*Math.cos(t),.376*Math.sin(t),.025)}if(i){a.ring(el,1.54,1.19,0,.273,.075,`x`);for(let e=0;e<16;e++){let t=e*rl/8;a.ball(e%4?e%2?1608018:r:$c,1.606,1.19+.273*Math.cos(t),.273*Math.sin(t),e%2?.052:.039)}for(let e of nl)a.ball($c,1.62,.946,e*.076,.061,.085,.103)}a.cylinder(r,1.04,1.64,0,.19,.1),a.cylinder(Yc,1.04,1.83,0,.146,.34),a.cylinder(c,1.04,2.065,0,.146,.21,`y`,.252),a.cylinder(r,1.04,2.185,0,.261,.067),a.cylinder(Yc,1.04,2.237,0,.21,.038),a.cylinder(r,-.25,1.67,0,.186,.19),a.ball(r,-.25,1.765,0,.186,.139,.186),a.cylinder(n,-.25,1.69,0,.191,.066),a.cylinder(r,.39,1.797,0,.134,.177,`y`,.07),a.ball(r,.39,1.89,0,.073),a.ball(Zc,.39,1.686,0,.04);for(let e of nl)a.cylinder(Jc,.39,1.773,e*.138,.019,.34);a.cylinder(r,.39,1.937,0,.024,.33,`z`),a.box(n,-1.106,1,0,.94,.53,1.16),a.box(r,-1.106,1.223,0,.953,.048,1.19),o.box(0xffce7d,-1.097,1.503,0,.884,.51,1.064);for(let e of nl){for(let t of[-1.53,-1.1,-.68])a.box(n,t,1.521,e*.546,.085,.57,.074);a.box(r,-1.1,1.58,e*.557,.907,.025,.028);for(let t of[.24,.42,.59])a.box(Qc,-1.39,t,e*.62,.27,.046,.14)}if(a.box(n,-1.11,1.81,0,.965,.13,1.16),a.box(r,-1.11,1.89,0,1.17,.062,1.35),a.ball(c,-1.11,1.948,0,.687,.149,.716),a.box(c,-1.11,1.936,0,1.19,.065,1.37),a.box(Jc,-1.11,2.128,0,.45,.055,.51),t===2){for(let e of nl)a.box(tl,-1.11,1.793,e*.587,.97,.08,.038);a.cylinder(r,1.04,2.271,0,.25,.055)}if(t===5){for(let e=0;e<6;e++)a.cylinder(e%2?tl:$c,1.04,1.713+e*.046,0,.154,.046);for(let e=0;e<7;e++)a.ball(e%2?0xf9addd:tl,-1.56+e*.15,1.99,-.64,.078)}il(e,`No. 25`,-1.107,1,.586,.92)}else{let i=t===3;if(a.box(n,-.19,1.135,0,2.685,.929,1.215),a.box(r,-.19,1.177,0,2.72,.093,1.241),a.box(n,-.19,1.71,0,2.74,.2,1.22),a.ball(c,-.174,1.814,0,1.684,.152,.76),i){a.box(n,1.24,1.146,0,.535,.877,1.189),o.box(0xffdc8b,1.31,1.449,0,.46,.376,1.127);for(let e of nl)a.line(Jc,[.38,1.932,e*.21],[-.37,2.201,e*.21],.031),a.line(Jc,[-.37,2.201,e*.21],[.36,2.462,e*.21],.031);a.cylinder(Zc,.36,2.465,0,.035,1.04,`z`)}else{a.ball(n,1.04,1.139,0,.662,.506,.615),a.ball(r,1.04,1.139,0,.673,.081,.628);for(let e of nl)o.box(0xffce7d,1.347,1.584,e*.248,.125,.344,.438,[0,0,.55])}for(let e of nl){for(let t of[-1.28,.85])o.box(0xffce7d,t,1.444,e*.616,.39,.37,.028);for(let t=0;t<12;t++)a.box(Jc,t*.122-.887,1.447,e*.617,.072,.245,.036);a.box(r,0,.86,e*.605,2.97,.038,.068)}il(e,`W I N T E R L I G H T`,-.19,1.005,.62,1.79)}let l=new _(s?1.615:1.725,s?1.797:1.181,0);a.cylinder(r,l.x-.112,l.y,0,.165,.232,`x`);let u=new Ee({vertexColors:!0,metalness:.21,roughness:.405});e.add(a.mesh(u));let d=new q({color:0xffedaf,toneMapped:!1}),f=new J().ball(tl,l.x+.017,l.y,0,.042,.126,.126).mesh(d);return f.castShadow=!1,e.add(f),{windows:o,lamp:l,head:d,steam:s}}function sl(e,t,n,r,i,a,o){let s=new J,c=new J,l=n===`tender`,u=l?2.01:3.12,d=u*.5,f=[`observation`,`dining`,`passenger`,`caboose`].includes(n);s.box(Jc,0,.405,0,u,.183,1.02),s.box(r,0,.542,0,u,.12,1.186),s.box(i,0,.612,0,u,.033,1.205);for(let e of nl)s.box(Jc,e*(d+.125),.422,0,.313,.112,.138);if(f){let e=n===`caboose`,o=n===`observation`,l=e?$c:n===`dining`?1393715:r;s.box(l,0,.765,0,2.883,.306,1.188),s.box(i,0,.938,0,2.891,.039,1.21),s.box(l,0,1.513,0,2.91,.193,1.2),s.box(i,0,1.622,0,3.05,.04,1.251),s.box(Jc,0,1.689,0,3.117,.115,1.29),s.box(5599367,0,1.746,0,3.061,.063,.95),e&&(s.box($c,0,1.831,0,.786,.336,1.06),c.box(0xffbd60,0,1.853,0,.614,.152,1.096),s.box(Jc,0,2.052,0,.917,.089,1.169));for(let t of nl){let n=e?3:o?5:7,r=2.82/n;for(let a=0;a<n;a++){let o=(a-(n-1)/2)*r,u=e?.313:r-.061;c.box(a%3?0xffcd78:0xffaf60,o,1.188,t*.548,u,.468,.032),s.box(l,o-r/2,1.188,t*.554,r-u,.498,.085),s.box(i,o,1.342,t*.598,u,.019,.02),(a+t)%3==0&&(s.ball(7815984,o,1.152,t*.583,.059),s.ball(7946282,o,1.019,t*.583,.115,.108,.04)),s.box(7750712,o,.942,t*.368,.233,.226,.206)}s.box(l,t*1.415,1.188,0,.098,.5,1.177),c.box(0xffcb64,t*1.477,1.188,0,.028,.412,o?1.076:.349);for(let e=0;e<3;e++)s.box(Qc,t*1.445,.22+e*.105,0,.187,.034,1.229);a&&al(s,0,1.554,t*.621,2.77,4)}il(t,n===`dining`?`T H E  B I S T R O`:`W I N T E R L I G H T`,0,.772,.596,1.617)}else if(l){s.box(r,0,.924,0,1.898,.608,1.172),s.box(i,0,1.237,0,1.952,.054,1.196);for(let e=0;e<63;e++){let t=(e%9-4)*.188,n=(Math.floor(e/9)-3)*.138;s.box(e%3?2368823:Yc,t,1.25+.109*Math.cos(3.17*n)+.077*Math.cos(2.11*t),n,.215,.195,.179,[e,e*.417,e*.68])}for(let e of nl){for(let t of[.714,1.136])s.box(i,0,t,e*.59,1.66,.018,.015);for(let t of[-.837,.837])s.box(i,t,.925,e*.59,.019,.432,.015)}il(t,`W I N T E R L I G H T`,0,.93,.597,1.541)}else{for(let e=0;e<12;e++)s.box(9457722,(e-5.5)*.245,.639,0,.222,.063,1.168);for(let e of nl){for(let t=0;t<5;t++)s.box(Jc,(t-2)*.718,.862,e*.573,.064,.496,.076);s.box(r,0,.728,e*.56,3.067,.15,.106)}if(n===`trees`)for(let e=0;e<3;e++){let t=(e-1)*.308;s.cylinder(5321769,0,.864,t,.079,2.667,`x`);for(let e=0;e<5;e++)s.cylinder(e%2?2123846:el,.798-e*.423,.913,t,.351-e*.028,.966,`x`,.02)}else for(let e=0;e<10;e++){let t=(e%5-2)*.564,r=e<5?-.248:.248,a=.441+.181*(e*3%4);s.box(n===`gifts`?[$c,el,4422309,0xa44766][e%4]:0x9b6339,t,.667+a/2,r,.526,a,.465),s.box(i,t,.668+a/2,r,.065,a+.025,.484),s.box(i,t,.668+a/2,r,.54,a+.025,.067),n===`gifts`&&s.ring(i,t,.711+a,r,.067,.028)}}if(t.add(s.mesh()),o)for(let n of nl){let r=new _(-d-.024,.823,n*.478);e.glow(r,0xff3216,.726,.87,t),t.add(new J().ball($c,r.x,r.y,r.z,.059).mesh(new q({color:0xff2812,toneMapped:!1})))}return{windows:c,length:u}}function cl(e,t){let n=new Pe(1.21,4.89,22,1,!0),r=n.attributes.position,i=[];for(let e=0;e<r.count;e++)i.push(1,.651,.23,r.getY(e)>0?.154:0);n.setAttribute(`color`,new j(i,4));let a=new q({transparent:!0,side:2,vertexColors:!0,depthWrite:!1,blending:2}),o=new G(n,a);return o.rotation.z=Math.PI/2-.297,o.position.copy(t).add(new _(2.366,-.71,0)),e.add(o),a}function ll(e,t){let n=Array.from({length:48},(t,n)=>({t:n/48,p:new _,seed:e.random()*Math.PI*2})),r=new F({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 point;
      varying float fade;
      void main() {
        vec4 mv = modelViewMatrix * instanceMatrix[3];
        mv.xy += position.xy * instanceMatrix[0][0];
        fade = instanceMatrix[1][1];
        point = position.xy * 2.;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 point;
      varying float fade;
      void main() {
        float f = 1. - smoothstep(0.05, 1., dot(point, point));
        gl_FragColor = vec4(mix(vec3(0.50,0.58,0.74), vec3(1.,0.91,0.81), f), f*f*fade);
        #include <colorspace_fragment>
      }`}),i=new w(new Se,r,48);i.frustumCulled=!1,e.scene.add(i);let a=new z,o=new _,s=e.settings,c=!0;return(e,r,l)=>{for(let u=0;u<48;u++){let d=n[u],f=u%4==0,p=f?.875:3.185;d.t+=e/p,(d.t>=1||c)&&(d.t%=1,f?o.set(1.06,.408,u%8?.598:-.598):o.set(1.04,2.242,0),c&&(o.x-=p*d.t*r),d.p.copy(o).applyQuaternion(t.quaternion).add(t.position));let m=d.t,h=(f?.34:.53)+m*(f?.98:2.618),g=f?s.steam*(.16+l*.081):s.smoke*(.145+Math.abs(r)*.056),_=m*s.wind*1.97,v=s.windDirection*Math.PI/180;a.makeScale(h,Math.min(.73,g)*(1-m)**1.5,1),a.setPosition(d.p.x+_*Math.cos(v)+Math.sin(d.seed+m*4)*m*.363,d.p.y+m*(f?.543:2.83+.741*Math.cos(d.seed)),d.p.z+_*Math.sin(v)+Math.sin(d.seed)*m*.703),i.setMatrixAt(u,a)}c=!1,i.instanceMatrix.needsUpdate=!0}}function ul(e,t){let n=new J;n.cylinder(2565170,0,0,0,.069,1.022,`z`);for(let r of[-1,1]){n.cylinder(2172728,0,0,r*.427,e,.118,`z`),n.ring(9739681,0,0,r*.487,e-.023,.023),n.cylinder(0xc07b33,0,0,r*.523,e*.28,.049,`z`);for(let i=0;i<(t?6:4);i++)n.box(t?0xd42e25:6844798,0,0,r*.493,.034,e*1.77,.034,[0,0,Math.PI*i/(t?6:4)])}return n.bake()}function dl(e,t,n,r){let{settings:i,scene:o}=e,s=n===0?i.cars:n===1?[`passenger`,`observation`]:[`freight`,`caboose`],c=n===0?i.carriages:s.length,u=n===0?yt.indexOf(i.trainType):n===1?6:4,d=t.length,f=t.initial,p=f,m={station:t.closestStation(f),position:new _,forward:new _,up:new _,passenger:new _,passengerForward:new _,passengerUp:new _,speed:i.trainSpeed,phase:0,at:e=>t.point(f+e)},h=new a,g=new a,v=new K(n===0?i.color:n===1?2116211:3240545),y=i.livery===`gold`?0xffbf52:i.livery===`silver`?0xe4eeff:6451329,b=i.decorations&&i.world!==4,{windows:x,lamp:S,head:C,steam:T}=ol(g,u,v,y,b),E=new q({vertexColors:!0,toneMapped:!1});g.add(x.mesh(E));let D=cl(g,S),ee=T?ll(e,g):void 0,O=e.glow(S.clone().add(new _(.08,0,0)),0xffc661,2.124,.989,g),k=new V(0xffcb86,40,10,.446,.74);k.position.copy(S).x+=.09,k.target.position.set(7,-.648,0),n||g.add(k,k.target),h.add(g),o.add(h),e.interact(g,`Sound the whistle`,()=>{r(),e.event(`whistle`,g.position)});let A=[{body:g,center:0,span:1.12,passenger:!1}],j=T?[-.938,-.181,.576,1.24]:[-1.084,-.61,.61,1.084],te=1.575;for(let t=0;t<c;t++){let n=s[t%s.length]??`passenger`,o=new a,l=sl(e,o,n,v,y,b,t===c-1);l.windows.empty||o.add(l.windows.mesh(E));let u=l.length/2-.436,d=i.layout===`double`||i.layout===`eight`?.726:.469,f=te+d+l.length/2;te=f+l.length/2,A.push({body:o,center:f,span:u,passenger:[`passenger`,`observation`,`dining`].includes(n)}),j.push(-f+u,-f-u),h.add(o),e.interact(o,`Follow train`,()=>{r(),e.event(`follow`,g.position)})}let M=A.find(e=>e.passenger)??A[1]??A[0],N=new Ee({vertexColors:!0}),ne=new w(ul(.214,!1),N,j.length-(T?3:0)),re=new w(ul(.365,!0),N,T?3:0);h.add(ne),T&&h.add(re);let P=new w(new ve(1,.097,.121),new Ee({color:1842730}),c);P.frustumCulled=!1,h.add(P);let F=new J;for(let e of[-1,1]){F.box(0xe5ded6,-.181,0,e*.559,1.576,.063,.037);for(let t of j.slice(0,3))F.cylinder(0xf7ae39,t,0,e*.568,.063,.065,`z`)}let ie=F.mesh();T&&g.add(ie);let ae=new z,oe=new l,se=new _(0,0,1),ce=new _(1,1,1),le=new _(1,0,0),I=new _,L=new _,R=new _;function ue(){m.station=t.closestStation(f),m.phase=(f/t.length%1+1)%1;for(let e of A){let n=f-e.center,r=t.sample(n,e.span);e.body.position.copy(t.point(n-e.span)).lerp(t.point(n+e.span),.5),e.body.quaternion.copy(r.rotation),e===A[0]&&(m.position.copy(e.body.position),m.forward.copy(r.forward),m.up.copy(r.up)),e===M&&(m.passenger.copy(e.body.position),m.passengerForward.copy(r.forward),m.passengerUp.copy(r.up))}for(let e=1;e<A.length;e++){let t=A[e-1],n=A[e];I.set(e===1?-1.479:-t.span-.353,.422,0).applyQuaternion(t.body.quaternion).add(t.body.position),L.set(n.span+.353,.422,0).applyQuaternion(n.body.quaternion).add(n.body.position),R.subVectors(L,I),ce.x=R.length(),oe.setFromUnitVectors(le,R.normalize()),P.setMatrixAt(e-1,ae.compose(I.lerp(L,.5),oe,ce))}P.instanceMatrix.needsUpdate=!0,ce.x=1,j.forEach((e,n)=>{let r=T&&n<3,i=t.sample(f+e),a=r?.365:.214,o=i.position.addScaledVector(i.up,a);oe.setFromAxisAngle(se,-p/a),(r?re:ne).setMatrixAt(n-(T&&!r?3:0),ae.compose(o,i.rotation.multiply(oe),ce))}),ne.instanceMatrix.needsUpdate=!0,re.instanceMatrix.needsUpdate=!0,ne.frustumCulled=re.frustumCulled=!1;let e=-p/.365;ie.position.set(Math.cos(e)*.162,.365+Math.sin(e)*.162,0),D.opacity=i.headlight,O.opacity=i.headlight*.91,k.intensity=i.headlight*44,C.color.set(0xffefbf).multiplyScalar(i.headlight),E.color.setScalar(i.interior)}return{pose:m,rear:te,update(n,r,i){t=i,p=r.distance,f=p%d*t.length/d;let a=n?Math.abs(r.speed-m.speed)/n:0;m.speed=r.speed,ue(),ee?.(n,m.speed,a),r.arrived&&T&&e.event(`steam`,m.position)}}}var fl=2831691,pl=0xc1252b,ml=0xfaf0d8,hl=0xe8bc68;function gl(e,t,n,r){let i=t.sample(n),o=new a;o.position.copy(i.position).addScaledVector(i.right,r*1.168),o.quaternion.copy(i.rotation);let s=new J;s.cylinder(fl,0,.343,0,.062,2.748),s.cylinder(hl,0,1.23,0,.08,.087),s.box(fl,0,1.622,0,.181,.769,.375),s.ball(fl,0,1.987,0,.102,.163,.185),s.box(hl,0,.604,0,.362,.431,.341),o.add(s.mesh());let c=[0xff291b,5504892].map((t,n)=>{let r=1.803-n*.355,i=new q({color:t,toneMapped:!1});o.add(new J().cylinder(t,0,r,0,.119,.242,`x`).mesh(i));let a=e.glow(new _(-.143,r,0),t,.985,.86,o);return(e,n)=>{i.color.set(t).multiplyScalar(e?n:.036),a.opacity=e?n*.86:0}});return e.scene.add(o),{post:o,set(e,t=1){c[0](e,t),c[1](!e,1)}}}function _l(e,t){let n=[-1,1].map(n=>{let r=gl(e,t,t.crossing-n*.61,n),i=new a;i.position.y=.573;let o=new J;for(let e=0;e<9;e++)o.box(e%2?ml:pl,e*n*.179,0,0,.18,.124,.117);o.ball(hl,n*1.493,0,0,.105),i.add(o.mesh()),r.post.add(i);let s=new J;for(let e of[-1,1])s.box(ml,0,2.289,0,.124,.139,.913,[e*.491,0,0]);return r.post.add(s.mesh()),{signal:r,gate:i,side:n}}),r=!1,i=Math.PI*.47;return(a,o,s)=>{let c=Sc(t.crossing,a,t.length,Math.max(4,2.3*e.settings.trainSpeed),1.5);c&&!r&&e.event(`crossing`,n[0].signal.post.position),r=c,i=tt.damp(i,r?0:Math.PI*.47,3.88,o);for(let{signal:t,gate:a,side:o}of n){let n=e.settings.reduceFlashes?1:.67+.33*Math.cos(s*5.782)*o;t.set(r,n),a.rotation.z=i*o}}}function vl(e,t,n){let r=[t.split,t.join].map(r=>{let i=gl(e,t,r,-1),o=new a;o.position.y=.749;let s=new J;return s.cylinder(hl,0,.294,0,.049,.685),s.ball(pl,0,.727,0,.173),s.box(ml,0,.473,0,.168,.128,.313),o.add(s.mesh()),i.post.add(o),e.interact(i.post,`Change railway switch`,n),{lever:o,signal:i}});return(e,t,n)=>{for(let{lever:i,signal:a}of r)a.set(t),i.rotation.x=tt.damp(i.rotation.x,e?.92:-.92,9,n)}}function yl(e,t){let{settings:n}=e,r=n.layout===`multi`?new Pc(`multi`,!0):void 0;qc(e,t,r);let i=0,a=Array.from({length:1+n.extraTrains},(n,r)=>dl(e,t,r,()=>{i=r})),o=bc(t.length,t.initial,a.map(e=>e.rear),n),s=_l(e,t),c=a.map((e,n)=>r&&n%2?r:t),l=!1,u=()=>Tc(o,t.length,t.split,t.join),d=r&&vl(e,t,()=>{u()?e.event(`locked`):(l=!l,e.event(l?`siding`:`mainline`))}),f=!1,p=n.reverse,m=({time:e,dt:i})=>{if(wc(o,t.length,t.stations,n,i),s(o,i,e),r&&d){let e=u();!e&&f&&o.length>1&&p===n.reverse&&(l=!l),f=e,p=n.reverse,d(l,e,i),o.forEach((e,n)=>{Ec(e,t.length,t.split,t.join)||(c[n]=l?r:t)})}a.forEach((e,t)=>e.update(i,o[t],c[t]))};return m({time:0,dt:0}),{get pose(){return a[i].pose},update:m}}function bl(e,t){let n=new Map,r=0,i=(e,t,i,a=.52,o)=>{let s=o??Math.floor(e.x/12)+`,`+Math.floor(e.z/12),c=n.get(s);c||(c={lights:[],bounds:new p,parent:o},n.set(s,c));let l={point:e.clone(),color:new K(t),size:i,opacity:a};return c.lights.push(l),c.bounds.union(new p(e,i)),r++,l},a=new p,o=new E,s=new z,c=new _,l=new _,u=new g,d=new Se;u.setIndex(d.index),u.setAttribute(`position`,d.attributes.position);let f=new F({transparent:!0,depthWrite:!1,blending:2,uniforms:{strength:{value:1}},vertexShader:`
      attribute vec4 center;
      attribute vec4 tint;
      varying vec2 p;
      varying vec4 paint;
      void main(){
        vec4 v = viewMatrix * vec4(center.xyz,1.);
        v.xy += position.xy * center.w;
        v.z += min(.28,center.w*.105);
        gl_Position = projectionMatrix * v;
        paint=tint;
        paint.a *= smoothstep(.0,1.,-v.z)*(1.-smoothstep(26.,68.,-v.z));
        p=position.xy * 2.;
      }`,fragmentShader:`
      varying vec2 p;
      varying vec4 paint;
      uniform float strength;
      void main(){
        float r=length(p);
        float halo = max(0.,exp(-5.*r)-.007) + .42*exp(-38.*r*r);
        gl_FragColor = vec4(paint.rgb, paint.a*halo*strength);
      }`}),m=new G(u,f);return m.frustumCulled=!1,m.renderOrder=50,e.add(m),{add:i,update({darkness:i,camera:d}){if(f.uniforms.strength.value=t.bloom*(.36+.64*i),u.attributes.center?.count!==r)for(let e of[`center`,`tint`])u.setAttribute(e,new L(new Float32Array(r*4),4).setUsage(Be));let p=u.attributes.center,m=u.attributes.tint;e.updateMatrixWorld(),d.getWorldDirection(c),o.setFromProjectionMatrix(s.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse));let h=0;for(let e of n.values()){let{parent:n,lights:r}=e;if(t.bloom&&n?.visible!==!1&&(a.copy(e.bounds),n&&a.applyMatrix4(n.matrixWorld),o.intersectsSphere(a)&&!(l.subVectors(a.center,d.position).dot(c)-a.radius>=68)))for(let{point:e,size:t,color:i,opacity:a}of r)a<=0||(l.copy(e),n&&l.applyMatrix4(n.matrixWorld),p.setXYZW(h,l.x,l.y,l.z,t),m.setXYZW(h,i.r,i.g,i.b,a),h++)}u.instanceCount=h,h&&(p.clearUpdateRanges(),m.clearUpdateRanges(),p.addUpdateRange(0,h*4),m.addUpdateRange(0,h*4),p.needsUpdate=m.needsUpdate=!0)}}}var{sin:xl,cos:Sl,PI:Cl}=Math,wl=0xffc257;function Tl(e){let{scene:t,random:n,settings:r}=e,i=new a;i.position.set(-1,0,1),t.add(i);let o=new J,s=new J,u=new J;o.cylinder(5255722,0,.57,0,.32,1.14);let d=new Pe(1,1,6),f=new _(0,1,0);for(let e=0;e<9;e++){let t=.84+.72*e,r=2.33-e*.231,i=12+Math.floor(r*8);if(o.cylinder(1129010,0,t+.72,0,r*.86,1.55,`y`,.04),e===8)o.add(d,0xe6efff,[0,t+.95,0],[.28,1.14,.28]);else for(let a=0;a<i;a++){let s=a*2*Cl/i+e*.932,c=xl(s),u=Sl(s),p=(.21+r*.15)*(.8+.36*n()),m=r*(.92+.09*n()),h=t+n()*.22,g=new l().setFromUnitVectors(f,new _(-c*.64,1,-u*.64).normalize());for(let e=-1;e<2;e++){let t=c*(m-.39)+e*p*u*.52,r=u*(m-.39)-e*p*c*.52,i=h+.44-.18*Math.abs(e),a=p*(e===0?1:.61);o.add(d,n()>.5?1663556:544822,[t,i,r],[a,1.28,a],g),n()<.68&&o.add(d,0xe6efff,[t,i+.2,r],[a*.75,1.14,a*.75],g)}}}if(i.add(o.mesh()),!r.decorations)return;let p=[],m=[0xe72236,0xa90627,0xffc65a,0xe34433,0xffde88];for(let t=0;t<9;t++){let r=.94+t*.744,a=2.39-t*.245,o=Math.ceil(a*31),c;for(let l=0;l<=o;l++){let d=l*2*Cl/o+t*.65,f=[a*xl(d),r+.29+.154*xl(6*d+t),a*Sl(d)];if(c&&s.line(0xe1a239,c,f,.013),c=f,l===o)continue;let h=[0xff9a24,0xffed96,0xff441f,0xffad48,0xffffcd][l%5],[g,v,y]=f;u.ball(h,g,v,y,.043+n()*.012),p.push({halo:e.glow(new _(g,v,y),h,.78,.88,i),y:v}),l%4==1&&(s.line(wl,[g,v,y],[g,v-.17,y],.009),s.ball(m[Math.floor(n()*5)],g,v-.25,y,.103+n()*.066),s.cylinder(wl,g,v-.15,y,.041,.065))}}for(let e=0;e<16;e++){let t=e*Cl/8,r=2.1*xl(t),i=2.1*Sl(t),a=.34+n()*.35,o=.24+n()*.44;s.box([0xad2029,0xe0af5d,1409361,3301785][e%4],r,o/2,i,a,o,a),s.box(wl,r,o/2,i,.066,o+.015,a+.01),s.box(wl,r,o/2,i,a+.01,o+.015,.066)}let h=new c;for(let e=0;e<=10;e++){let t=Cl*e/5,n=e%2?.238:.56;e?h.lineTo(Math.sin(t)*n,Math.cos(t)*n):h.moveTo(0,n)}u.add(new O(h,{depth:.11,bevelSize:.035,bevelThickness:.035,bevelSegments:2}),0xffdf79,[0,8.08,0],[1,1,1],[0,-.33,0]);let g=e.glow(new _(0,8,.16),0xffb437,4.2,1,i),v=new q({vertexColors:!0,toneMapped:!1});i.add(s.mesh(new Ee({vertexColors:!0,metalness:.23,roughness:.32})),u.mesh(v));let y=new ht(0xff9225,9,6);y.position.set(-1,2.3,3.45),i.add(y);let b=0,x=-20;return e.interact(i,`Light the tree`,()=>{x=b,e.event(`music`,i.position)}),{update({time:e,darkness:t,camera:n}){b=e;let i=r.decorativeLights?r.lights:0,a=e-x,o=a<5,s=r.reduceFlashes||r.pattern===`steady`;(r.layout!==`regional`||n.position.lengthSq()<3136)&&p.forEach(({halo:t,y:n},c)=>{let l=r.pattern===`wave`?n*1.25:c*7.7,u=s?1:.67+.31*xl(l-e*2.3);t.opacity=i*u*(o?a*3>n?1.75:0:1)}),g.opacity=i*(o?2:1.2),v.color.setScalar(.11+i*(o?1.9:1.12)),y.intensity=i*t*(o?22:9)}}}function El({scene:e,settings:t,random:n}){let r=36e3,i=new nt;i.setAttribute(`position`,new Je(Float32Array.from({length:r*3},n),3));let a={time:{value:0},size:{value:1},wind:{value:new R},sparkle:{value:0},lamp:{value:new _},brightness:{value:1},height:{value:1}},o=new ie(i,new F({uniforms:a,depthWrite:!1,transparent:!0,vertexShader:`
      uniform float time, size, sparkle, brightness, height;
      uniform vec2 wind;
      uniform vec3 lamp;
      varying float opacity, blur, warm;
      void main() {
        float seed = fract(dot(position,vec3(133.,297.,412.)));
        float pace = .55 + .47*seed;
        vec3 p = position * vec3(54.,24.,54.);
        p.y -= time*pace;
        p.xz += time*wind*pace + .39*vec2(sin(p.z+time*.7),cos(p.x+time*.83));
        p = mod(p-cameraPosition+vec3(27.,16.,27.),vec3(54.,24.,54.)) + cameraPosition-vec3(27.,16.,27.);
        vec4 mv = viewMatrix * vec4(p,1.);
        gl_Position = projectionMatrix * mv;
        float z=-mv.z;
        blur = 1.-smoothstep(1.,5.,z);
        float shine = pow(.5+.5*sin(3.*time+630.*seed),18.)*sparkle;
        gl_PointSize = clamp(height*size*(.018+.043*seed+shine*.02)/z,1.,height*.029);
        opacity = (.43+.37*seed+.32*shine)*smoothstep(.4,3.,z)*(1.-smoothstep(18.,27.,z))*smoothstep(.0,.4,p.y);
        warm = brightness*(1.-smoothstep(0.,4.,distance(p,lamp)));
      }`,fragmentShader:`
      varying float opacity, blur, warm;
      void main() {
        float d = length(gl_PointCoord*2.-1.);
        gl_FragColor = vec4(mix(vec3(.91,.96,1.),vec3(1.,.79,.43),warm),
          opacity*(1.-smoothstep(.22-blur*.4,1.,d)));
      }`})),s=new T;return o.onBeforeRender=e=>{a.height.value=e.getCurrentViewport(s).w},o.frustumCulled=!1,o.renderOrder=52,e.add(o),{update(e){let n=t.windDirection*Math.PI/180;a.time.value=e.time,a.sparkle.value=t.reduceFlashes?0:t.sparkle,a.wind.value.set(Math.cos(n),Math.sin(n)).multiplyScalar(t.wind),a.size.value=t.flakeSize,a.lamp.value.copy(e.train.position).addScaledVector(e.train.forward,2),a.brightness.value=t.headlight,i.setDrawRange(0,Math.min(r,Math.round(13400*t.snowfall*t.particles)))},get count(){return i.drawRange.count}}}var Dl=`
varying vec3 ray;
uniform vec3 horizon, zenith;
uniform float night, moon, stars, aurora, t, flash;
float hash(vec2 p) {
  vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
  q += dot(q, q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
    mix(hash(i+vec2(0,1)),hash(i+1.),f.x), f.y);
}
void main() {
  vec3 dir = normalize(ray);
  float y = max(0.,dir.y);
  vec3 col = mix(horizon, zenith, 1.-exp(-6.*y));
  vec2 p = dir.xz/(abs(dir.y)+.15);
  float mist = noise(p*2.+t*.004)*.68 + noise(p*5.)*.22+noise(p*13.)*.1;
  col += (mist-.51)*(.16-.1*y);
  float a = atan(dir.x,dir.z);
  vec2 uv = vec2(a,y);
  float wave = .23+.07*sin(5.*a+t*.18)+.034*cos(8.*a-t*.16);
  float ribbon = exp(-17.*abs(y-wave))*smoothstep(-.045,.01,y-wave);
  col += aurora * ribbon*mix(vec3(.13,.77,.62),vec3(.4,.2,.8),smoothstep(.0,.09,y-wave))
    * (.3+.7*noise(vec2(a*120.+t,y*1.5)));
  vec2 st = uv*165.;
  float h=hash(floor(st));
  float d=length(fract(st)-.5);
  col += night * step(1.-.027*stars,h) * exp(-d*16.)*(1.6+.4*sin(h*500.+t)*flash);
  vec2 tail = (uv-vec2(2.38, .21)) * vec2(1.,2.);
  tail.y -= tail.x*.26;
  tail.x -= (mod(t+9.,41.)-1.)*.45;
  col += night * flash * smoothstep(-.15,.0, tail.x) * step(tail.x,.003) * exp(-abs(tail.y)*540.);
  vec3 delta = dir-normalize(vec3(.704,.158,-.708));
  float r = length(delta);
  vec2 surface = vec2(delta.y,delta.x*.6+delta.z*.8)*150.;
  float m = noise(surface*.4)*.08 + noise(surface)*.06 + noise(surface*3.)*.05;
  vec3 glow = vec3(1.,.88,.65);
  float intensity = mix(.16,moon,night);
  col += intensity * (glow*(.28*exp(-r*9.)+.65*exp(-r*39.)) + vec3(.09,.17,.27)*exp(-r*5.));
  col = mix(col, vec3(1.10,1.05,.92)-m, (1.-smoothstep(.039,.0405,r))*min(1.,intensity));
  gl_FragColor = vec4(col,1.);
}`,Ol=[[0,3557497,528165,1],[5,6576519,1385802,.93],[6,0xffbb91,4673425,.51],[9,0xffeedc,4755156,.03],[13,0xb8e0ff,3508430,0],[16,0xffce82,6721488,.12],[17.5,0xe69888,2571906,.53],[18.5,4613288,397615,.93],[21,4217756,792889,1],[24,3557497,528165,1]];function kl(e,t){let n={horizon:{value:new K},zenith:{value:new K},night:{value:1},moon:{value:1},stars:{value:1},aurora:{value:0},t:{value:0},flash:{value:1}},r=new G(new d(120,32,20),new F({vertexShader:`
      varying vec3 ray;
      void main(){
        ray = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:Dl,uniforms:n,side:1,depthWrite:!1}));r.renderOrder=-100;let i=new u,a=new v,o=new u(8560383,.65);o.position.set(1,3,-7),e.add(r,i,a,o),t.layout===`regional`&&e.add(i.target),i.castShadow=t.shadows!==`off`;let s={off:1,low:512,medium:1024,high:2048}[t.shadows];i.shadow.mapSize.set(s,s),Object.assign(i.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:1,far:100}),i.shadow.camera.updateProjectionMatrix(),i.shadow.normalBias=.035,i.shadow.bias=-25e-5,i.shadow.radius=2.25;let c=e.fog=new b(6520768),l=new K;return{dispose(){i.shadow.dispose()},update(e){let o=t.hour%24,s=Ol.findIndex(e=>e[0]>o),u=Ol[s-1],d=Ol[s],f=(o-u[0])/(d[0]-u[0]),p=e.darkness=n.night.value=tt.lerp(u[3],d[3],f),m=1-Math.abs(p*2-1);r.position.copy(e.camera.position),n.horizon.value.setHex(u[1]).lerp(l.setHex(d[1]),f),c.color.copy(n.horizon.value).multiplyScalar(1.25-.48*p),c.density=(t.tabletop?.22:1)*(.004+t.fog*.044)/Math.max(1,e.camera.position.y/12),n.horizon.value.convertLinearToSRGB(),n.zenith.value.setHex(u[2]).lerp(l.setHex(d[2]),f).convertLinearToSRGB(),n.moon.value=t.moon,n.aurora.value=t.aurora,n.stars.value=t.stars,n.t.value=e.time,n.flash.value=t.events&&!t.reduceFlashes?1:0;let h=(o-12)*Math.PI/12;if(i.position.set(-26*Math.sin(h),17+23*Math.max(0,Math.cos(h)),19),t.layout===`regional`){let t=i.target.position;e.camera.getWorldDirection(t).multiplyScalar(Math.max(8,e.camera.position.y)).add(e.camera.position),t.y=0,i.position.add(t)}i.color.set(0xfff7e5).lerp(l.set(0xffb257),m).lerp(l.set(8105215),p),i.color.r*=1+t.temperature*.36,i.color.b*=1-t.temperature*.4,i.intensity=2.85-p*1.21,a.color.set(0xd7ecff).lerp(l.set(7507928),p),a.groundColor.set(0xe0d1c3).lerp(l.set(7362433),p),a.intensity=2.1-p*.23}}}function Al(e){let t=new Set;e.traverse(e=>{if(e instanceof w&&t.add(e),!(`geometry`in e&&`material`in e))return;let n=e;t.add(n.geometry);let r=Array.isArray(n.material)?n.material:[n.material];for(let e of r){t.add(e);for(let n of Object.values(e))n instanceof ze&&t.add(n)}});for(let e of t)e.dispose();e.clear()}var jl=class{canvas;settings;renderer;scene=new mt;rig;paused=!1;parts=[];last=0;elapsed=0;train;route;weather;resolution=1;samples=0;since=0;targets=new Map;onEvent=()=>{};onFrame=()=>{};stats=``;landmarks={};buildLandmarks=()=>({});found=new Set;stopPicking;antialias=!1;contextLost=!1;dirty=!0;lastView=new z;activate=(e,t)=>e();constructor(e,t){this.canvas=e,this.settings=t,this.scene.matrixWorldAutoUpdate=!1,this.createRenderer(),window.addEventListener(`resize`,this.resize),document.addEventListener(`visibilitychange`,this.visibility)}createRenderer(){let{canvas:e,settings:t}=this;this.antialias=t.antialias,this.renderer=new Ai({canvas:e,antialias:t.antialias,powerPreference:`high-performance`}),this.renderer.toneMapping=4,this.renderer.shadowMap.type=1,this.rig=new Ia(e,t,()=>{t.camera=`orbit`,this.onEvent(`orbit`)}),this.stopPicking=ji(e,this.rig.camera,this.targets,(e,t)=>this.activate(e,t)),e.addEventListener(`webglcontextlost`,this.lost),e.addEventListener(`webglcontextrestored`,this.restored)}lost=e=>{e.preventDefault(),this.contextLost=!0,this.renderer.setAnimationLoop(null),this.clear(),this.rig.releaseLens(),this.onEvent(`lost`)};restored=()=>{this.contextLost=!1,this.rebuild(),this.start(),this.onEvent(`restored`)};visibility=()=>{this.last=0,this.since=this.samples=0,this.renderer.setAnimationLoop(document.hidden||this.contextLost?null:this.tick)};invalidate(){this.dirty=!0}interactions(){let e=new Map;for(let[t,{label:n,action:r}]of this.targets)t.visible&&(e.has(n)||e.set(n,[]),e.get(n).push(()=>this.activate(r,n)));return e}resize=()=>{this.invalidate();let{clientWidth:e,clientHeight:t}=this.canvas,{quality:n,resolution:r}=this.settings,i={auto:this.resolution,battery:.65,low:.78,medium:1,high:1.45,ultra:2}[n];this.renderer.setPixelRatio(Math.min(2.25,Math.min(devicePixelRatio,i)*r)),this.renderer.setSize(e,t,!1),this.rig.resize(e/t)};rebuild(){if(this.contextLost)return;if(this.clear(),this.antialias!==this.settings.antialias){let e=this.rig.save(),t=this.canvas.cloneNode(!1);this.disposeRenderer(),this.canvas.replaceWith(t),this.canvas=t,this.createRenderer(),(this.settings.camera===`orbit`||this.settings.camera===`photo`)&&this.rig.restore(e),this.start()}this.elapsed=0;let{scene:e,settings:t}=this;this.renderer.shadowMap.enabled=t.shadows!==`off`,this.resize();let n=bl(e,t),r=31418,i={settings:t,scene:e,glow:n.add,random:()=>(r=Math.imul(1664525,r)+0x3c6ef35f>>>0)/4294967296,interact:(e,t,n)=>this.targets.set(e,{label:t,action:n}),event:(e,t)=>{e===`focus`&&t&&this.rig.frame(t),this.onEvent(e,t)}},a=this.route=new Pc(t.layout,!1,t.world),o=kl(e,t),s=Bo(i,a);this.rig.ground=s.ground;let c=mc(i,a);this.rig.structures=c.structures,this.train=yl(i,a);let l=t.world===0&&Tl(i);this.weather=El(i);let u=t.events?Ni(i,this.found):{};this.landmarks=this.buildLandmarks(i),this.parts=[o,s,c,l||{},this.landmarks,u,this.weather,n],this.last=0,this.draw(0)}draw(e){let{settings:t,renderer:n,rig:r}=this,i=this.paused?0:e*t.animationSpeed*(t.reducedMotion?.28:1);this.elapsed+=i,t.autoDay&&(t.hour=(t.hour+i*24/t.dayDuration)%24);let a={time:this.elapsed,dt:i,darkness:1,train:this.train.pose,camera:r.camera};if((!this.paused||this.dirty)&&this.train.update?.(a),r.update(e,a.train,this.paused),!(this.paused&&!this.dirty&&(r.camera.updateMatrixWorld(),this.lastView.equals(r.camera.matrixWorld)))){this.dirty=!1;for(let e of this.parts)e.update?.(a);n.toneMappingExposure=t.exposure,this.onFrame(a),r.render(n,this.scene),this.lastView.copy(r.camera.matrixWorld)}}tick=e=>{let{quality:t,fps:n}=this.settings,r=n,i=this.last?e-this.last:0;if(this.last&&i<1e3/r-1)return;if(this.last=e,this.draw(Math.min(.1,i/1e3)),this.paused){this.since=this.samples=0,this.stats=`Paused`;return}this.since||=e,this.samples++;let a=e-this.since;if(a>1800){let n=this.samples*1e3/a,{render:i,memory:o}=this.renderer.info;if(this.stats=[n.toFixed(1)+` fps   `+(1e3/n).toFixed(1)+` ms`,i.triangles.toLocaleString()+` triangles   `+i.calls+` draws`,this.weather.count+` flakes   `+o.textures+` textures`,o.geometries+` geometries`].join(`
`),this.samples=0,this.since=e,t===`auto`){let e=tt.clamp(this.resolution+(n<r*.7?-.1:n>r*.94?.05:0),.68,1.6);e!==this.resolution&&(this.resolution=e,this.resize())}}};start(){this.visibility()}clear(){if(this.parts.length){this.train?.dispose?.();for(let e of this.parts)e.dispose?.();Al(this.scene),this.targets.clear(),this.parts=[]}}dispose(){window.removeEventListener(`resize`,this.resize),document.removeEventListener(`visibilitychange`,this.visibility),this.clear(),this.disposeRenderer()}disposeRenderer(){this.renderer.setAnimationLoop(null),this.canvas.removeEventListener(`webglcontextlost`,this.lost),this.canvas.removeEventListener(`webglcontextrestored`,this.restored),this.stopPicking(),this.rig.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}};export{jl as Engine};