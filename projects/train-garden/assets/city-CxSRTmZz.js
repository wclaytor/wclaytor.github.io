import{$ as e,$n as t,An as n,At as r,V as i,b as a,ft as o,m as s,mt as c,yt as l}from"./index-BNqi5fts.js";import{t as u}from"./Kit-D4it6ZPR.js";import{a as d,c as f,d as p,f as m,l as h,n as g,o as _,r as v,t as y,u as b}from"./craft-Dsf0-RNO.js";import{t as x}from"./gathering-D6oAJl0c.js";function S(e){let o=v(e.scene),c=[],l=[],u=[],d=[],f=e.random,p=[0xffcb63,7724287,0xff6882,0xb796ff,0xfff2c6,7077849],m=[0,1.4,2.1,3.8,4.3,5.6,7.8,8.6,10.2,10.7,11.2,11.6],h=[],g=(e,t,n,r,i,o=1)=>{let s=new a(n);for(let n=0;n<o;n++)c.push(...e.toArray()),l.push(...t.toArray()),u.push(s.r,s.g,s.b),d.push(r+n*.035,i,1-n/o)};m.forEach((e,n)=>{let r=new t(Math.sin(n*4.24+1)*10-1,7.6+f()*3,-7-f()*5);h.push(r),g(new t(r.x,1,r.z),new t(0,r.y-1+1.6,0),0xffde98,e,1,10);for(let i=0;i<110;i++){let a=f()*y,o=f()*2-1,s=Math.sqrt(1-o*o),c=new t(Math.cos(a)*s,o,Math.sin(a)*s).multiplyScalar(2+f()*1.2);g(r,c,i%4?p[n%p.length]:0xffedbe,e+1,1+f()*1.28,4)}});let _=new s;_.setAttribute(`position`,new i(c,3)),_.setAttribute(`velocity`,new i(l,3)),_.setAttribute(`tint`,new i(u,3)),_.setAttribute(`timing`,new i(d,3));let b={elapsed:{value:0},strength:{value:1}},x=new n({transparent:!0,depthWrite:!1,blending:2,uniforms:b,vertexShader:`
      attribute vec3 velocity, tint, timing;
      uniform float elapsed, strength;
      varying vec4 sparkle;
      void main() {
        float age = elapsed - timing.x;
        float fade = step(0.0, age) * (1.0 - smoothstep(0.03, timing.y, age));
        vec3 p = position + velocity * age;
        p.y -= 1.6 * age * age;
        vec4 eye = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * eye;
        gl_PointSize = clamp(178.0 / max(1.0, -eye.z), 2.5, 18.0);
        sparkle = vec4(tint, timing.z * timing.z * fade * strength);
      }`,fragmentShader:`
      varying vec4 sparkle;
      void main() {
        float falloff = 1.0 - smoothstep(0.0, 0.5, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(sparkle.rgb, sparkle.a * falloff);
        #include <colorspace_fragment>
      }`}),S=new r(_,x);S.frustumCulled=!1,o.add(S);let C=new s,w=[],T=[];for(let e=0;e<450;e++)w.push(f()*10-5,f()*7+5,f()*5-2),T.push(...new a(p[e%p.length]).toArray());C.setAttribute(`position`,new i(w,3)),C.setAttribute(`tint`,new i(T,3));let E=new r(C,new n({uniforms:b,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec3 tint;
      uniform float elapsed;
      varying vec4 ribbon;
      varying float roll;
      void main() {
        vec3 p = position;
        p.y -= elapsed * 0.96;
        p.x += sin(p.z + elapsed * 2.0) * 0.34;
        vec4 eye = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * eye;
        gl_PointSize = clamp(125.0 / max(1.0, -eye.z), 2.0, 12.0);
        roll = position.y + elapsed * 3.0;
        ribbon = vec4(tint, smoothstep(0.0, 1.1, p.y));
      }`,fragmentShader:`
      varying vec4 ribbon;
      varying float roll;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        if (abs(dot(p, vec2(cos(roll), sin(roll)))) > 0.2) discard;
        gl_FragColor = ribbon;
        #include <colorspace_fragment>
      }`}));E.frustumCulled=!1,o.add(E),o.visible=!1;let D=-1;return t=>{let{fireworks:n,reduceFlashes:r,reducedMotion:i}=e.settings;o.visible=t>=0&&t<=15,S.visible=n,E.visible=!i,b.elapsed.value=t,b.strength.value=r||i?.22:1,o.visible&&n&&m.forEach((n,r)=>{n+1>D&&n+1<=t&&t-n<1.2&&e.event(`fireworks`,h[r])}),D=t}}function C(e){let t=new Date(e.getFullYear(),e.getMonth(),e.getDate());return e.getTime()-t.getTime()>15e3&&t.setDate(t.getDate()+1),t.getTime()}function w(e,t=new Date){let n=C(t),r=-10,i=!1;return{replay(){r=-10,i=!0},advance(t,a,o){e!==a&&(e=a,n=C(o),i=!1,r=-10);let s=(o.getTime()-n)/1e3;s>15&&(n=C(o)),r+=t,r>15&&(i=!1),r>=45&&(r=-10);let c=e===`local`&&(!i||s>=-10&&s<=15),l=c?(o.getTime()-n)/1e3:r,u=Math.ceil(-l),d=[Math.floor(u/3600),Math.floor(u/60)%60,u%60];return{label:l>=0?`HAPPY NEW YEAR`:u<=10?String(u):d.map(e=>String(e).padStart(2,`0`)).join(`:`),elapsed:l,clock:c?o:new Date(2e3,0,1,0,0,0,l*1e3)}}}}var T=1728861,E=0xff729c,D=6814703;function O(n){let r=v(n.scene,[.77,0,-1.26]);r.rotation.y=-.31;let i=new u,s=new u;i.box(T,0,.16,0,3.8,.36,1.65).box(h,0,.32,0,3.86,.11,1.72).box(m,0,.41,0,3.93,.09,1.79).cylinder(h,0,3.56,0,.18,1.72,`z`);for(let e of[-1,1]){let t=e*.68;i.cylinder(b,0,3.56,t,.41,.24,`z`).ring(h,0,3.56,t*1.2,.36,.04),s.ball(D,0,3.56,t*1.21,.21);for(let e of[-1,1]){let n=[e*1.4,.44,t],r=[0,3.56,t];i.line(T,n,r,.17,!0),s.line(g,[n[0],n[1],t*1.13],[0,3.56,t*1.13],.021)}}f(r,i,s);let d=v(r,[0,3.56,0]),_=new u,x=new u,S=(e,t,n)=>[Math.sin(e)*t,Math.cos(e)*t,n];for(let e=0;e<12;e++){let t=e*y/12;for(let n of[-.34,.34]){_.line(h,[0,0,n],S(t,2.56,n),.044).line(T,S(t,2.4,n),S(t+y/12,2.4,n),.05).line(h,S(t,2.38,n),S(t+y/24,2.67,n),.027).line(h,S(t+y/24,2.67,n),S(t+y/12,2.38,n),.027),x.line(e%2?D:E,S(t,.47,n),S(t,2.41,n),.021);for(let e=0;e<6;e++)x.ball(e%2?g:m,...S(t+y*e/72,2.7,n),.052)}_.line(h,S(t,2.56,-.35),S(t,2.56,.35),.04)}let C=new u().cylinder(m,0,-.42,0,.19,.18,`y`,.25).cylinder(m,0,-.1,0,.254,.12,`y`,.084),w=new u().ring(h,0,-.33,0,.243,.018,`y`).cylinder(g,0,-.24,0,.206,.2);for(let e=0;e<6;e++){let t=y*e/6;w.cylinder(0x9e612d,.21*Math.cos(t),-.24,.21*Math.sin(t),.015,.24)}let O=new e(C.bake(),new l({roughness:.44}),12),k=new e(w.bake(),new c({vertexColors:!0,toneMapped:!1}),12);O.castShadow=O.receiveShadow=!0,r.add(O,k);for(let e=0;e<12;e++)O.setColorAt(e,new a([p,T,4221630,0xc68138][e%4]));let A=new o;for(let e of[-.34,.34])_.ring(h,0,0,e,2.7,.044);let j=f(d,_,x);return n.interact(r,`Visit the Ferris wheel`,()=>n.event(`focus`,d.getWorldPosition(new t))),e=>{d.rotation.z+=e*(n.settings.reducedMotion?.05:.22);for(let e=0;e<12;e++){let t=e*y/12-d.rotation.z;A.makeTranslation(2.56*Math.sin(t),3.56+2.56*Math.cos(t),0),O.setMatrixAt(e,A),k.setMatrixAt(e,A)}O.instanceMatrix.needsUpdate=k.instanceMatrix.needsUpdate=!0,j?.color.setScalar(n.settings.decorativeLights?n.settings.lights:.15)}}function k(e){let n=O(e),r=S(e),i=x(e,e.scene,[-1.54,.015,1.72],[p,T,0xbb66d0,h],11),a=v(e.scene,[-3.4,0,-.66]);a.rotation.y=-.27;let o=new u,s=new u;o.box(b,0,2.01,0,1.68,4.16,1.68).box(T,0,.16,0,2.08,.33,2.08).box(h,0,.38,0,2.01,.14,2.01).box(T,0,5.14,0,2.1,2.13,2.1).box(b,0,6.38,0,1.74,.34,1.74).cylinder(T,0,7.06,0,1.15,1.08,`y`,.12).cylinder(h,0,7.78,0,.07,.64),s.ball(g,0,8.15,0,.15),e.glow(new t(0,8.15,0),g,1.64,.75,a);for(let e of[2.19,4.03,6.22])o.box(h,0,e,0,2.26,.24,2.26).box(m,0,e+.14,0,2.33,.085,2.33);let c=Array.from({length:4},(e,t)=>{let n=v(a);n.rotation.y=y*t/4;let r=new u,i=new u;for(let e=-2;e<=2;e++)r.box(h,e*.39,1.27,.86,.07,1.7,.08),e<2&&i.box(e%2?D:g,e*.39+.195,1.32,.844,.23,1.34,.02);r.ring(h,0,5.17,1.08,.9,.074),i.cylinder(0xffe9b2,0,5.17,1.08,.89,.04,`z`);for(let e=0;e<12;e++){let t=e*y/12;r.box(b,.718*Math.sin(t),5.17+.718*Math.cos(t),1.112,.049,.15,.03,[0,0,-t])}f(n,r,i);let o=(e,t,r)=>{let i=v(n,[0,5.17,t]);return f(i,void 0,new u().box(r,0,e/2-.06,0,.07,e,.028).ball(r,0,0,0,.084)),i};return{hour:o(.5,1.146,T),minute:o(.7,1.19,b),second:o(.85,1.23,p)}}),l=_(a,[0,3.15,1.22],3.36,1.07,`10`,`#17112f`);o.box(h,0,3.15,1.109,3.5,1.23,.2),d(o,s,[-1.65,2.55,1.23],[1.65,2.55,1.23],.23,14,[D,E,g]),f(a,o,s);let C=w(e.settings.countdown);e.interact(a,`Replay the countdown`,C.replay);let k=``;return{replay:C.replay,update({dt:o}){n(o),i(o);let{clock:s,label:u,elapsed:d}=C.advance(o,e.settings.countdown,new Date);r(d),u!==k&&(k=u,l.set(u),d>=0&&d<1&&e.event(`bell`,a.getWorldPosition(new t)));let f=s.getSeconds()+s.getMilliseconds()/1e3;for(let{hour:e,minute:t,second:n}of c)n.rotation.z=-y*f/60,t.rotation.z=-y*(s.getMinutes()+f/60)/60,e.rotation.z=-y*(s.getHours()+s.getMinutes()/60)/12}}}export{k as city};