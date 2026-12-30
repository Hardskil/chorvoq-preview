import{a7 as Se,a8 as Me,a5 as Pe,j as Le,$ as Ae,a3 as je,a4 as De,M as U,P as ze,aa as Ce,B as Be,p as V,n as Re,V as xe,C as j,ab as _e,A as qe,E as N,d as Oe,g as ve,I as Fe,e as Ge,ac as Ie,ad as Ke,m as We,a6 as He}from"./hotelBuilding-BtSlilAm.js";import{a as ke,O as Ee}from"./performance-DnN15JMq.js";import{R as Te}from"./RoundedBoxGeometry-DfWGBsZ1.js";import{w as X}from"./index-DZYVJKGr.js";function Ye(S,D,Y,we,be){const M=document.createElement("canvas");let x;try{x=new Se({canvas:M,antialias:!0,alpha:!0})}catch{return be(),()=>{}}const ye=ke(x);x.shadowMap.autoUpdate=!1,x.shadowMap.needsUpdate=!0,x.shadowMap.enabled=!0,x.shadowMap.type=Me,S.append(M);const z=new Pe,b=new Le(32,1,.1,800),R=new Ae;z.add(R);const r=new Ee(b,M);r.enablePan=!1,r.enableDamping=!0,r.dampingFactor=.09,r.minPolarAngle=.08,r.maxPolarAngle=1.51,r.rotateSpeed=.65,r.autoRotate=!matchMedia("(prefers-reduced-motion: reduce)").matches,r.autoRotateSpeed=.55;const P=new je(16773327,2.4);P.position.set(-45,85,50),P.castShadow=!0,Object.assign(P.shadow.camera,{left:-80,right:80,top:80,bottom:-80,near:.5,far:230}),P.shadow.mapSize.set(1536,1536),P.shadow.normalBias=.035;const ae=new De(16777210,13160410,1.85);z.add(P,ae);const O={value:new Re},F=new U(new ze(400,400),new Ce({opacity:.25}));F.rotation.x=-Math.PI/2,F.position.y=-.7,F.receiveShadow=!0,z.add(F);const $=new Be,J=new We,C=[];let L;const G=[];let _=[];function n(e,t,a,o,i,m,u,c=0){_.push([e,t,a,o,i,m,u,c])}function oe(e){const t=$.clone();t.setAttribute("surface",new Ke(new Float32Array(_.map(o=>o[7])),1));const a=new ve(t,new V({roughness:.72}),_.length);a.material.onBeforeCompile=o=>{o.uniforms.climate=O,o.vertexShader=`attribute float surface;varying float panel;varying vec3 local,centre;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        local=position;centre=instanceMatrix[3].xyz;panel=surface;
        if(panel==1.&&instanceMatrix[0].x<.2)local.x=position.z;
      `),o.fragmentShader=`uniform vec4 climate;varying float panel;varying vec3 local,centre;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
        float intensity=max(climate.x,climate.y*.55);
        if(panel==1.){
          float occupied=fract(sin(dot(centre,vec3(29.71,5.11,14.677)))*173.17);
          float side=abs(local.x);
          float curtain=.75+.25*cos(side*74.);
          float light=(1.-smoothstep(.25,.51,abs(local.y)))*mix(1.,.35*curtain,smoothstep(.18,.34,side));
          outgoingLight+=vec3(1.,.535,.22)*light*intensity*(.038+step(.31,occupied)*occupied);
        }else if(panel==2.){
          float shimmer=sin(local.x*95.+sin(local.z*45.))*sin(local.z*117.);
          outgoingLight+=vec3(.012,.249,.312)*intensity*(.78+.17*shimmer);
        }else if(panel==3.)outgoingLight+=vec3(1.3,.72,.28)*intensity;
        else if(panel==5.){
          vec2 delta=vec2(abs(local.x*21.)-9.12,mod(local.z*13.+.7,2.6)-1.3);
          float spots=1./(1.+dot(delta,delta)*.83);
          outgoingLight+=vec3(1.,.56,.24)*intensity*(spots+.28*exp(-abs(local.z*13.-4.)*.38));
        }
        else if(panel==4.)outgoingLight=mix(outgoingLight,vec3(.84,.89,.98)*(1.-climate.x*.73),climate.z);
        #include <opaque_fragment>
      `)},_.forEach(([o,i,m,u,c,v,g],f)=>{J.makeScale(u,c,v),J.setPosition(o,i,m),a.setMatrixAt(f,J),a.setColorAt(f,new j(g))}),a.castShadow=a.receiveShadow=!0,a.userData.level=e,R.add(a),e&&C.push(a),_=[]}const I=15062714,Q=9328694,B=16774105,K=10776646,A=3158834,y=D==="hotel",ie=D==="apart"||D==="premium",W=D.startsWith("town"),p=y?103:ie?59:W?27:36,s=y?Ie:3.65,ne=[5204075,5665912,4413791,9076843,9927003,4478808,13144656];function se(e,t,a,o,i,m,u,c=I){const v=new U($);v.scale.set(o,s,i),v.position.set(e,t+s/2,a),v.userData.level=u,G.push(v),n(e,t+.11,a,o+.5,.24,i+.5,I),n(e,t+s*.5,a,o-.5,s-.4,i-2,A),n(e,t+s-.15,a,o+.6,.3,i+.6,B),n(e,t+s-.41,a,o+.2,.19,i+.2,Q);const g=o/m;for(const f of[-1,1]){const h=a+f*i/2;for(let l=0;l<m;l++){const w=e-o/2+g*(l+.5);n(w,t+s*.48,h-f*.88,g-.16,s-.7,.1,ne[(l*3+u*2+10+f)%7],1);for(const d of[-1,0,1])n(w+d*g*.29,t+s*.48,h-f*.76,.07,s-.55,.14,A);if(n(w-g*.4,t+s*.48,h-f*.8,.34,s-.7,.12,14924429),u>1){n(w,t+.72,h,g-.15,.78,.05,7833991),n(w,t+1.15,h,g,.085,.095,A);for(let d=0;d<6;d++)n(w-g*.5+d*g/6,t+.73,h+.05,.042,.84,.062,A)}if(!y&&l%3===1)for(let d=0;d<6;d++)n(w-g*.45+d*.17,t+s/2,h,.09,s,.32,K)}for(let l=0;l<=m;l++)n(e-o/2+l*g,t+s/2,h-f*.39,.38,s,1.45,c);const q=e+f*(o/2-.1);n(q,t+s/2,a,.4,s-.12,i-1,c);for(let l=1;l<Math.floor(i/3);l++)n(q+f*.23,t+s*.51,a-i/2+l*3,.1,s-.8,1.85,ne[(u+l)%6],1),n(q+f*.26,t+s*.51,a-i/2+l*3,.17,s-.8,.09,A)}u===Y&&(n(e,t+s+.15,a,o+.8,.32,i+.8,A),n(e,t+s+.36,a,o-.5,.15,i-.5,11446424,4))}const H=new U(new Te(p,.62,p*.9,3,.3),new V({color:12894888})),re=p*.122,le=p*(y?.429:.402);H.material.onBeforeCompile=e=>{e.uniforms.climate=O,e.uniforms.path={value:new xe(re,le)},e.uniforms.hasPool={value:y?0:1},e.vertexShader=`varying vec3 plot;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
plot=position;`),e.fragmentShader=`uniform vec4 climate;uniform vec2 path;uniform float hasPool;varying vec3 plot;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 delta=vec2(abs(plot.x)-path.y,mod(plot.z+path.x*.5,path.x)-path.x*.5);
      float falloff=1./(1.+dot(delta,delta)*.48);
      float poolLight=1.-smoothstep(.42,1.03,abs(plot.z/path.x-2.54));
      if(hasPool>0.)outgoingLight+=vec3(.015,.074,.087)*poolLight*climate.x*(1.-smoothstep(2.12,2.71,abs(plot.x/path.x)));
      outgoingLight+=vec3(1.,.551,.197)*max(climate.x,.55*climate.y)*falloff*smoothstep(.0,.28,plot.y);
      #include <opaque_fragment>
    `)},H.position.y=-.32,H.receiveShadow=!0,R.add(H);for(let e=1;e<=Y;e++){const t=(e-1)*s;if(y){const a=[],o=[],i=[],m=[],u=[],c=new j;_e(e,(h,q,l)=>{const w=a.length/3;for(let d=0;d<4;d++)a.push(...h[d]),u.push(l),c.setHex(q),(l===10||l===11)&&c.multiplyScalar(d>1?1.42:.62),o.push(...c.toArray()),i.push(d===1||d===2?1:0,d>1?1:0);m.push(w,w+1,w+2,w,w+2,w+3)},!0);const v=new qe;v.setAttribute("position",new N(a,3)),v.setAttribute("color",new N(o,3)),v.setAttribute("uv",new N(i,2)),v.setAttribute("surface",new N(u,1)),v.setIndex(m),v.computeVertexNormals();const g=new V({vertexColors:!0,roughness:.63,side:Oe});g.onBeforeCompile=h=>{h.uniforms.climate=O,h.vertexShader=`attribute float surface;varying float panelKind;varying vec3 localPos;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;panelKind=surface;`),h.fragmentShader=`uniform vec4 climate; varying float panelKind; varying vec3 localPos;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 dir=reflect(-normalize(vViewPosition),normal);
          vec3 sky=inverseTransformDirection(dir,viewMatrix);
          float pane=step(9.5,panelKind);
          vec3 worldN=inverseTransformDirection(normal,viewMatrix);
          vec2 wall=vec2((localPos.z*worldN.x-localPos.x*worldN.z)/4.33,localPos.y/4.8);
          vec2 cell=fract(wall);
          float lit=fract(sin(dot(floor(wall),vec2(17.31,71.21)))*138.319);
          float fringe=smoothstep(.06,.18,cell.x)*(1.-smoothstep(.76,.98,cell.x));
          float frame=smoothstep(.0,.08,cell.y)*(1.-smoothstep(.53,.97,cell.y));
          vec3 warm=mix(vec3(1.26,.51,.12),vec3(.86,.52,.28),lit);
          float dark=climate.x,twilight=climate.y;
          float intensity=max(dark,.43*twilight);
          if(panelKind==10.)outgoingLight+=warm*intensity*step(.4,lit)*(.12+.88*fringe)*frame;
          if(panelKind==5.){
            vec2 ripple=localPos.xz*vec2(5.34,16.7);
            float waves=.08*sin(ripple.y+sin(ripple.x))+.046*cos(ripple.x+ripple.y);
            outgoingLight=vec3(.036,.414,.456)*(1.-dark*.56+waves)+vec3(.02,.089,.185)*dark;
          }
          if(panelKind==7.)outgoingLight=mix(outgoingLight,vec3(.89,.93,1.)*(1.-dark*.85),climate.z*.89);
          float viewSky=smoothstep(-.18,.31,sky.y+.053*sin(sky.x*23.));
          outgoingLight+=vec3(.122,.192,.251)*pane*viewSky*(1.-dark*.87);
          vec2 joints=abs(fract(localPos.xz*.62)-.5);
          float gap=smoothstep(.472,.499,max(joints.x,joints.y));
          outgoingLight*=1.-.113*gap*step(.64,abs(inverseTransformDirection(normal,viewMatrix).y));
          #include <opaque_fragment>
        `)};const f=new U(v,g);f.userData.level=e,f.castShadow=f.receiveShadow=!0,R.add(f),C.push(f);continue}else ie?se(0,t,0,D==="apart"?48:38,23,11,e,D==="apart"?Q:I):se(e===1?0:-1,t,-3,W?11:e===1?23:19,W?12:13,W?3:5,e,e===1?I:K);oe(e)}if(!y){n(0,.08,p*.31,p*.65,.18,p*.17,B),n(0,.2,p*.31,p*.58,.1,p*.13,3907494,2);for(let e=-2;e<3;e++)n(e*p*.1,.18,p*.415,1,.38,1.7,B)}if(y){n(0,.03,-38,21,.06,13,11576986,5);for(const a of[-1,1]){for(const o of[-37.4,-34.8,-32.2])n(a*9.12,.44,o,.17,.83,.17,A),n(a*9.12,.93,o,.26,.18,.26,B,3),n(a*9.12,1.05,o,.3,.06,.3,Q);n(a*4.04,4.291,-33.92,7.83,.048,.092,B,3)}for(let a=-12;a<=12;a++)n(a*3.46,.045,-41.9,3.4,.09,4.8,9143157);for(const a of[-1,1]){for(let o=0;o<4;o++)n(a*(13.4+o*3.89),.16,-36.6,3.57,.31,3.61,5464630);n(a*19.6,.136,10,12,.28,36,7042382)}L=new ve(new Fe(1,1),new V({roughness:.89,flatShading:!0}),256);let e=0;const t=new Ge;for(const a of[-1,1])for(let o=0;o<20;o++){const i=a*(o<13?47:o<17?13.4+(o-13)*3.89:19.5),m=o<13?(o-6)*5.7:o<17?-36.6:(o-17)*9,u=3.3+Math.sin(o*6.95)*1.26;n(i,u*.32,m,.16,u*.64,.16,K);for(let c=0;c<6;c++)t.position.set(i+Math.sin(c*2.4)*.61,u*.71+c*.234,m+Math.cos(c*2.4)*.63),t.scale.set(.94,u*.34,1),t.rotation.y=o*c,t.updateMatrix(),L.setMatrixAt(e,t.matrix),L.setColorAt(e++,new j([3754282,5727543,7437633][c%3]))}L.count=e,L.castShadow=L.receiveShadow=!0,R.add(L)}else for(let e=0;e<13;e++)for(const t of[-1,1]){const a=t*p*.463,o=(e-6)*p*.061,i=(.05+.045*(.5+.5*Math.sin(e*32)))*p;n(a,i/2,o,.17,i,.17,K),n(a,i*.61,o,i*.27,i*.7,i*.29,e%2?4744002:6649429),n(a,i*.9,o,i*.17,i*.37,i*.19,6387018)}for(const e of[-1,1])for(let t=-3;t<=3;t++){const a=e*le,o=t*re;n(a,.45,o,.16,.9,.16,A),n(a,.98,o,.24,.18,.24,B,3),n(a,1.1,o,.29,.06,.29,A)}oe(0);const Z=new He,ce=new xe;let k,fe=0,ee,E;function te(e){if(fe!==e){fe=e;for(const t of C){const a=t.userData.level===e;t.material.emissive.setHex(a?2587243:0),X.to(t.position,{y:e&&t.userData.level>e?s*.55:0,duration:.45,overwrite:!0,onComplete:()=>x.shadowMap.needsUpdate=!0})}S.dataset.hover=e||""}}const pe=e=>{const t=M.getBoundingClientRect();if(ce.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),Z.setFromCamera(ce,b),y)return Z.intersectObjects(C,!1)[0]?.object.userData.level||0;for(const a of G)a.updateMatrix(),a.matrixWorld.multiplyMatrices(C[a.userData.level-1].matrixWorld,a.matrix);return Z.intersectObjects(G,!1)[0]?.object.userData.level||0};M.onpointerdown=e=>{k=[e.clientX,e.clientY],r.autoRotate=!1},M.onpointermove=e=>{e.buttons||te(pe(e))},M.onpointerleave=()=>te(0),M.onpointerup=e=>{if(!k||Math.hypot(e.clientX-k[0],e.clientY-k[1])>6)return;const t=pe(e);t&&we(t)};const ue=()=>{const e=S.clientWidth,t=S.clientHeight;!e||!t||(b.aspect=e/t,b.updateProjectionMatrix(),x.setSize(e,t),E=p*(y?2.12:1.84)*Math.max(1,1.15/b.aspect),b.position.set(.53,.51,y?-.84:.84).normalize().multiplyScalar(E),r.target.set(0,s*Y*.4,0),r.minDistance=p*.65,r.maxDistance=E*1.7,r.update(),r.saveState())},de=new ResizeObserver(ue);de.observe(S),ue(),r.autoRotate&&X.from(b.position,{x:b.position.x*.38,duration:1.7,ease:"power3.out"});let me=0,T=!0,he=!1;r.addEventListener("change",()=>T=!0);function ge(e){if(ee=requestAnimationFrame(ge),document.hidden||document.querySelector("dialog[open]"))return;const t=Math.min(.04,(e-me)*.001);me=e,r.update(t),!(!T&&!x.shadowMap.needsUpdate&&!C.some(a=>X.isTweening(a.position)))&&(ye(e),x.render(z,b),T=!1)}return x.compileAsync(z,b).then(()=>{he||(ee=requestAnimationFrame(ge),M.classList.add("loaded"))}),S.control=e=>{e==="reset"&&r.reset(),e==="top"&&b.position.set(.01,E,.01),e==="spin"&&(r.autoRotate=!r.autoRotate),(e==="+"||e==="-")&&b.position.sub(r.target).multiplyScalar(e==="+"?.8:1.25).add(r.target)},S.setWeather=([e,t,a,o,i,m])=>{O.value.set(e,t,i,m),L&&L.material.color.set(16777215).lerp(new j(16748610),m).lerp(new j(15199743),i),P.position.set((a-.5)*143,Math.max(18,69+o*61),-66),P.color.set(16773327).lerp(new j(16749639),t).lerp(new j(9153519),e),P.intensity=2.39*(1-e*.757),ae.intensity=1.85*(1-e*.8),S.parentElement.style.setProperty("--night",e*.82),x.shadowMap.needsUpdate=T=!0},S.highlight=te,()=>{he=!0,de.disconnect(),cancelAnimationFrame(ee),r.dispose(),X.killTweensOf(b.position),$.dispose();for(const e of G)e.material.dispose();z.traverse(e=>{e.geometry?.dispose(),e.material?.dispose(),e.isInstancedMesh&&e.dispose()}),x.dispose(),x.forceContextLoss()}}export{Ye as mount};
