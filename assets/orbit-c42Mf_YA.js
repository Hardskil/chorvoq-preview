import{ae as Be,m as Te,V as ce,S as $,af as We,P as Ce,M as fe,l as K,ag as Ge,i as L,e as Oe,ad as le,g as ye,J as Ee,C as Q,ah as Le,B as we,v as re,A as Ue,E as ke,w as Ye,u as qe,s as O,ai as _e,O as Xe,j as He,a6 as Ne,a7 as Ze,a5 as Je,b as $e,n as Ke,q as Qe,d as et}from"./hotelBuilding-BtSlilAm.js";import{a as tt,O as ot}from"./performance-DnN15JMq.js";import{x as nt,s as de,v as be,y as at,w as Me,j as st,g as it,z as rt}from"./index-DZYVJKGr.js";import{d as pe,w as ct,t as lt,m as dt,r as ze,p as _,a as pt,b as ft}from"./resort-apZ8ix9-.js";const ut=`out vec2 v;
void main(){
 vec4 world=modelMatrix*vec4(position,1.);
 v=world.xz*vec2(1./1920.,.72/1080.)+.5;
 gl_Position=projectionMatrix*viewMatrix*world;
}`,mt=["day","winter","evening"];function ht(C,k,g){const A=[],x=new Map,n=new Be,t=new Te,f=matchMedia("(pointer:coarse)").matches?6:12;function s(e,p,h,a,c=-1){const b={value:new ce(c%4,Math.floor(c/4))},u={value:k.aerial.value},I={value:new ce},R=new $({glslVersion:We,uniforms:{...k,tile:b,detailMap:u,refinement:I},vertexShader:ut,fragmentShader:nt.replace("#version 300 es","")}),D=new Ce(h,a/de);D.rotateX(-Math.PI/2),D.translate(e+h/2-960,0,(p+a/2-540)/de),D.computeBoundingBox();const F=new fe(D,R);F.renderOrder=-5,C.add(F),c>=0&&A.push({index:c,mesh:F,detailMap:u,refinement:I})}for(let e=0;e<16;e++)s(e%4*480,Math.floor(e/4)*270,480,270,e);s(-4800,-2700,11520,2700),s(-4800,1080,11520,2700),s(-4800,0,4800,1080),s(1920,0,4800,1080);let M=[],y=0,S=!1,l=0,r=!1,w=-100;const z=!matchMedia("(pointer:coarse)").matches&&!navigator.connection?.saveData,d=new Set;function P(){for(const e of M){if(y>=2)return;const p=e.key;if(x.has(p)||d.has(p))continue;const h={ready:!1};x.set(p,h),y++,fetch("./media/map/"+p+".webp").then(a=>{if(!a.ok)throw Error(p);return a.blob()}).then(a=>createImageBitmap(a,{colorSpaceConversion:"none"})).then(a=>{!S&&M.some(c=>c.key===p)?(h.img=a,h.ready=!0):(a.close(),x.delete(p))}).catch(()=>{d.add(p),x.delete(p)}).finally(()=>{y--,S||(r=!0,P())})}}function i(e,p,h){if(h){e.updateMatrixWorld(),n.setFromProjectionMatrix(t.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),l=e.isPerspectiveCamera?g.domElement.height*e.projectionMatrix.elements[5]*Math.abs(e.matrixWorld.elements[9])/(2*e.position.y):g.domElement.width*e.zoom/(e.right-e.left);const c=k.light.value.x>.52?2:k.season.value.x>.5?1:0,b=new K;M=[];for(const u of A){const I=u.mesh.geometry.boundingBox;u.mesh.visible=n.intersectsBox(I),u.refinement.value.x=0,u.detailMap.value=k.aerial.value,u.mesh.visible&&(l<1.18&&!(z&&[5,6,9,10].includes(u.index))||(I.getCenter(b).project(e),u.dist=b.x**2+b.y**2,u.mode=c,u.key=mt[c]+"-"+u.index,M.push(u)))}M.sort((u,I)=>u.dist-I.dist),M.length=Math.min(f,M.length),P()}if(!r&&!h)return!1;r=!1;let a=!1;for(const c of M){const b=x.get(c.key);if(!b?.ready)continue;if(x.delete(c.key),x.set(c.key,b),!b.tex){if(a||p-w<38){r=!0;continue}const I=new Ge(b.img);I.flipY=!1,I.needsUpdate=!0,w=p,g.initTexture(I),b.tex=I,b.start=p,a=!0}const u=Math.min(1,(p-b.start)/210);c.detailMap.value=b.tex,c.refinement.value.set(u*L.smoothstep(l,.96,1.63),c.mode),u<1&&(r=!0)}for(const[c,b]of x){if(x.size<=f)break;!b.ready||M.some(u=>u.key===c)||(b.tex?.dispose(),b.img?.close(),x.delete(c))}return!0}return{update:i,dispose(){S=!0;for(const e of x.values())e.tex?.dispose(),e.img?.close();x.clear()}}}function gt(C){const k=[];function g(n,t,f,s,M,y=0){const S=n.index?n.toNonIndexed():n;S.translate(t,f,s),S.deleteAttribute("uv");const l=new Float32Array(S.attributes.position.count*2);for(let r=0;r<l.length;r+=2)l[r]=M,l[r+1]=y;S.setAttribute("part",new Ye(l,2)),k.push(S)}const A=(n,t,f,...s)=>g(new we(n,t,f),...s),x=(n,t,f,...s)=>g(new qe(1,7,5).scale(n,t,f),...s);if(C){let n=function(t,f){const s=[],M=t.map(([l,r,w,z])=>[[-r+.16,l,w],[-r,l,w+.19],[-r,l,z-.19],[-r+.16,l,z],[r-.16,l,z],[r,l,z-.19],[r,l,w+.19],[r-.16,l,w]]);for(let l=1;l<M.length;l++){const r=M[l-1],w=M[l];for(let z=0;z<8;z++){const d=(z+1)%8;s.push(...r[z],...r[d],...w[z],...w[z],...r[d],...w[d])}}const y=M.at(-1);for(let l=1;l<7;l++)s.push(...y[0],...y[l],...y[l+1]);const S=new Ue;S.setAttribute("position",new ke(s,3)),S.computeVertexNormals(),g(S,0,0,0,f)};n([[.17,.82,-2.11,2.13],[.52,.94,-2.26,2.24],[.79,.92,-2.23,2.2],[.95,.84,-2.08,1.4]],0),n([[.93,.85,-1.98,1.44],[1.43,.704,-1.28,.57]],1),n([[1.42,.72,-1.35,.6],[1.49,.66,-1.27,.49]],0),A(1.15,.24,.035,0,.5,2.25,2),A(.52,.14,.04,0,.49,-2.27,5);for(const t of[-1,1]){A(.48,.16,.08,t*.55,.71,2.23,3),A(.48,.2,.08,t*.56,.74,-2.23,4),A(.22,.13,.17,t*.97,1.04,.78,0),g(new we(.06,.55,.105).rotateZ(.28*t),t*.79,1.18,-.38,2);for(const f of[-1.46,1.45])g(new re(.34,.34,.24,10).rotateZ(Math.PI/2),.84*t,.34,f,2),g(new re(.2,.2,.024,8).rotateZ(Math.PI/2),.965*t,.34,f,5)}}else{g(new re(.218,.164,.6,7).scale(1,1,.73),0,1.16,0,0),x(.215,.14,.155,0,1.4,0,0),x(.15,.188,.157,0,1.65,.021,6),x(.16,.14,.16,0,1.737,-.012,7);for(const n of[-1,1])x(.094,.268,.105,n*.1,.685,0,8,n),x(.074,.237,.08,n*.1,.281,0,8,2*n),x(.088,.076,.16,n*.1,.078,.05,5,2*n),x(.074,.173,.076,n*.235,1.29,0,0,3*n),x(.059,.183,.06,n*.243,1.015,.05,6,3*n)}return dt(k)}const vt=`
attribute vec2 part;
attribute vec3 person;
uniform float elapsed;
uniform vec4 light;
varying vec3 rgb;
mat2 rot(float t){float c=cos(t),s=sin(t);return mat2(c,s,-s,c);}
void main(){
 vec3 p=position;
 #ifndef CAR
 float gait=elapsed*person.x+person.y;
 float phase=gait+step(part.y,0.)*3.14159;
 float angle=.49*sin(phase);
 if(abs(part.y)>2.5){
   p.yz=rot(-angle*.82-.18)*(p.yz-vec2(1.4,0.))+vec2(1.4,0.);
 }else if(abs(part.y)>.5){
   if(abs(part.y)>1.5){
     p.yz=rot(.11+.72*max(cos(phase),0.))*(p.yz-vec2(.46,0.))+vec2(.46,0.);
   }
   p.yz=rot(angle)*(p.yz-vec2(.91,0.))+vec2(.91,0.);
 }
 p.y+=.047*cos(2.*gait)-.04;
 #endif
 vec3 n=normalize(mat3(instanceMatrix)*normal);
 vec4 pos=instanceMatrix*vec4(p,1.);
 vec3 eye=normalize(vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z));
 float night=light.x,dusk=light.y;
 vec3 sun=normalize(vec3((light.z-.37)*3.,.9,-.18));
 vec3 paint=instanceColor;
 vec3 emit=vec3(0.);
 float id=part.x;
 if(id==1.)paint=mix(vec3(.062,.104,.14),vec3(.45,.58,.67),max(n.y,0.)*.59);
 if(id==2.)paint=vec3(.054,.057,.064);
 if(id==3.){paint=vec3(.85,.88,.84);emit=vec3(1.,.97,.82);}
 if(id==4.){paint=vec3(.71,.08,.04);emit=vec3(.98,.115,.048);}
 if(id==5.)paint=vec3(.62,.64,.65);
 if(id==6.)paint=mix(vec3(.47,.272,.185),vec3(.96,.757,.61),person.z);
 if(id==7.)paint=vec3(.108,.082,.067)+person.z*.115;
 if(id==8.)paint=mix(vec3(.14,.18,.24),vec3(.52,.43,.35),person.z*person.z);
 float diff=max(dot(n,sun),0.);
 vec3 day=paint*(.49+.22*n.y+diff*vec3(.54,.505,.431))*mix(vec3(1.),vec3(1.12,.8,.64),dusk);
 #ifdef CAR
 day+=.47*pow(max(0.,dot(n,normalize(sun+eye))),18.);
 #endif
 rgb=mix(day,paint*vec3(.29,.35,.46),night)+emit*(night+dusk*.52);
 gl_Position=projectionMatrix*modelViewMatrix*pos;
}`,xt=`
varying vec2 loc;
void main(){
 loc=position.xz;
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
}`,yt=`
uniform vec4 light;
varying vec2 loc;
void main(){
 float on=min(1.,light.x+light.y*.57);
 vec2 pt=loc;
 float shadow;
 vec3 col=vec3(.043,.037,.048);
 #ifdef CAR
 shadow=.62*(1.-smoothstep(.67,1.15,length(pt/vec2(1.33,2.75))));
 float d=pt.y-2.1;
 float beam=(1.-smoothstep(.1,1.,abs(abs(pt.x)-.56)/(.42+max(d,0.)*.32)))*smoothstep(-.1,.26,d)*(1.-smoothstep(.2,8.,d));
 float tail=1.-smoothstep(.08,1.33,length(vec2(abs(pt.x)-.58,pt.y+2.15)));
 col+=on*(vec3(.98,.925,.76)*beam+vec3(.85,.06,.016)*tail);
 shadow+=on*(beam*.59+tail*.39);
 #else
 pt+=vec2((light.z-.37)*.88,-.09);
 shadow=.52*(1.-smoothstep(.15,1.,length(pt/vec2(.8,.42))));
 #endif
 gl_FragColor=vec4(col,shadow);
}`,wt=[15986661,3160386,8492187,14013643,16316143,2177097,10240819,10788500],bt=[14598305,16775650,2974068,16051164,9652279,14722355,3424075,6849667,14993343];function Se(C,k,g){const A=[],x=new Oe;let n=g?831:34;const t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(const[r,w,z=2.58,d=0,P=!0]of g?pe:ct){const i=lt(r,z,P,g);for(let e=0;e<w;e++){const p=i.period*(e+.12+.67*t())/w,h=!g&&t()<.38;for(let a=0;a<=(h?1:0);a++){const c=g?1.97+t()*.22:2.08+t()*.43,b=g?wt:bt;A.push({path:i,offset:p+a*.16,lane:h?(a?1:-1)*1.04:d,color:b[Math.floor(t()*b.length)],scale:c,cadence:Math.PI*2*z/(c*1.31),phase:t()*6.28,tone:t(),length:g?.91+t()*.22:1,height:g?.93+t()*.27:1})}}}const f=g?{CAR:1}:{},s=gt(g),M=new Float32Array(A.length*3);s.setAttribute("person",new le(M,3));const y=new ye(s,new $({uniforms:k,defines:f,vertexShader:vt,fragmentShader:"varying vec3 rgb; void main(){ gl_FragColor=vec4(rgb,1.); }"}),A.length);y.instanceMatrix.setUsage(Ee);const S=new Ce(g?6:3,g?14:1.2).rotateX(-Math.PI/2).translate(0,.017,g?3.5:0),l=new ye(S,new $({uniforms:k,defines:f,vertexShader:xt,fragmentShader:yt,transparent:!0,depthWrite:!1}),A.length);return l.instanceMatrix=y.instanceMatrix,y.frustumCulled=l.frustumCulled=!1,C.add(y,l),A.forEach((r,w)=>{y.setColorAt(w,new Q().setHex(r.color,Le)),M.set([r.cadence,r.phase,r.tone],w*3)}),r=>{for(let w=0;w<A.length;w++){const{path:z,offset:d,lane:P,scale:i,height:e,length:p}=A[w];z.sample(r+d,P,x),x.scale.set(i,i*e,i*p),x.updateMatrix(),y.setMatrixAt(w,x.matrix)}y.instanceMatrix.needsUpdate=!0}}function Mt(C,k){const g={value:0},A={light:k.light,elapsed:g},x=Se(C,A,!0),n=Se(C,A,!1);function t(f){g.value+=f,x(g.value),n(g.value)}return t(0),t}function zt(C,k,g,A){let x=315;const n=()=>(x=x*16807%2147483647)/2147483647,t=(p,h)=>{const a=document.createElement("canvas");return a.width=p,a.height=h,a.getContext("2d",{willReadFrequently:!0})},f=new O(A),s=t(960,540);s.drawImage(C,0,0,960,540);const M=s.getImageData(0,0,960,540).data;s.drawImage(k,0,0,960,540),s.strokeStyle="#0f0",s.lineWidth=10;for(const p of ze){s.beginPath();for(const[h,a]of p)s.lineTo(h/2,a/2);s.stroke()}for(const[p]of pe){s.beginPath();for(const[h,a]of p)s.lineTo(h*960/1672,a*540/940);s.stroke()}const y=t(960,540);y.strokeStyle="white",y.lineWidth=7;for(const p of[...ze,...pe.map(([h])=>h.map(([a,c])=>[a*1920/1672,c*1080/940]))]){y.beginPath();for(const[h,a]of p)y.lineTo(h/2,a/2);y.stroke()}const S=y.getImageData(0,0,960,540).data,l=s.getImageData(0,0,960,540).data,r=[],w=[],z=k.getContext("2d");z.save(),z.globalCompositeOperation="lighter";const d=t(64,64),P=d.createRadialGradient(32,32,0,32,32,32);P.addColorStop(0,"rgba(0,0,255,.74)"),P.addColorStop(.55,"rgba(0,0,255,.46)"),P.addColorStop(1,"rgba(0,0,255,0)"),d.fillStyle=P,d.fillRect(0,0,64,64);for(let p=0;p<9400;p++){const h=90+n()*1710,a=152+n()*829,c=4*(Math.floor(h/2)+Math.floor(a/2)*960),[b,u,I]=[M[c],M[c+1],M[c+2]];if(l[c+1]>55||l[c+2]>60||l[c]>14||u<I+28||u<b-4||u>136||u<44)continue;const R=4.2+n()*6.9,D=_(h,a+3),F=n();r.push(D.x,0,D.z),z.drawImage(d.canvas,h-2.06*R,a-.74*R,R*3,R*1.92),w.push(R,R*(1.05+n()*.54),F)}for(const[p,h,a,c]of pt){if(S[4*(Math.floor(p/2)+960*Math.floor(h/2))]>0)continue;const b=_(p,h);r.push(b.x,0,b.z),w.push(a,a*c,n()),z.drawImage(d.canvas,p-a*1.84,h-.85*a,a*3,a*1.8)}z.restore();const i=new _e;i.setAttribute("position",new ke([-1,0,0,1,0,0,-1,2,0,1,2,0],3)),i.setIndex([0,1,2,2,1,3]),i.setAttribute("base",new le(new Float32Array(r),3)),i.setAttribute("size",new le(new Float32Array(w),3)),i.instanceCount=r.length/3;const e=new fe(i,new $({uniforms:{...g,crown:{value:f}},vertexShader:`
    attribute vec3 base,size;
    varying vec2 st;
    varying float tone;
    void main(){
      tone=size.z;
      vec4 p=viewMatrix*vec4(base+vec3(0.,size.y*.91,0.),1.);
      p.xy+=vec2(position.x*size.x,(position.y-1.)*mix(size.y,size.x,abs(viewMatrix[1].z)));
      st=vec2(position.x*.5+.5,position.y*.5);
      gl_Position=projectionMatrix*p;
    }`,fragmentShader:`
      uniform vec4 light;
      uniform vec3 season;
      uniform sampler2D crown;
      varying vec2 st;
      varying float tone;
      void main(){
        float slice=floor(tone*4.);
        vec2 quadrant=vec2(mod(slice,2.),floor(slice*.5));
        vec2 leafUV=mix(vec2(.025),vec2(.975),st);
        vec4 leaf=texture2D(crown,(leafUV+quadrant)*.5);
        if(leaf.a<.51)discard;
        float l=dot(leaf.rgb,vec3(.26,.63,.11));
        vec3 c=mix(leaf.rgb,vec3(l),.18)*(.78+.33*tone)*(.74+st.y*.4);
        float deciduous=slice==0.?0.2:1.;
        c=mix(c,c*vec3(.89,1.16,.97),season.z*.68);
        c=mix(c,mix(vec3(1.29,.61,.24),vec3(1.36,.96,.41),tone)*l,season.y*deciduous);
        c=mix(c,vec3(.77,.825,.863)*(.43+l),season.x*(.43+.53*smoothstep(.16,.44,l)));
        c*=1.+light.y*vec3(.09,-.115,-.22);
        c=mix(c,c*vec3(.256,.361,.51)+vec3(.014,.027,.051),light.x);
        gl_FragColor=vec4(c,1.);
      }`}));return e.frustumCulled=!1,{trees:e,sprite:f}}let J,Ae;function St(C,[k,g,A,x,n]){const t=new Ze({alpha:!1,antialias:!0,powerPreference:"high-performance"}),f=new Je;f.background=new Q(7046014);const s=new O(C),M=new O(at());s.anisotropy=M.anisotropy=Math.min(4,t.capabilities.getMaxAnisotropy()),s.flipY=M.flipY=!1;const y=new O(A);y.flipY=!1,y.anisotropy=s.anisotropy;const S=new O(k);S.wrapS=S.wrapT=$e,S.anisotropy=s.anisotropy;const l=new O(x),r=new O(n);l.flipY=r.flipY=!1;const w={evening:{value:r},winter:{value:l},facade:{value:S},rooftop:{value:y},orbitView:{value:0},aerial:{value:s},lights:{value:M},light:{value:new Ke},season:{value:new K}},z=ht(f,w,t),d=Mt(f,w),{mesh:P,sel:i,owners:e}=ft(w);P.renderOrder=-2;const p=P.material,h=new Qe({side:et,colorWrite:!1});f.add(P);const{trees:a,sprite:c}=zt(C,M.image,w,g);return f.add(a),{renderer:t,scene:f,uniforms:w,mesh:P,trees:a,buildingMaterial:p,depth:h,sel:i,owners:e,terrain:z,step:d,dispose(){z.dispose(),r.dispose(),l.dispose(),P.material===h?p.dispose():h.dispose(),c.dispose(),S.dispose(),y.dispose(),i.dispose(),s.dispose(),M.dispose(),f.traverse(b=>{b.geometry?.dispose(),b.material?.dispose(),b.isInstancedMesh&&b.dispose()}),t.dispose(),t.forceContextLoss()}}}function It(C,k,g,A,x,n=!1){clearTimeout(Ae);const t=J||St(k,x);J=null;const{renderer:f,scene:s,uniforms:M,mesh:y,trees:S,terrain:l,step:r,sel:w,owners:z}=t;S.visible=!n,y.material=n?t.depth:t.buildingMaterial,M.orbitView.value=n?0:1;const d=f.domElement;d.className="",d.style.pointerEvents="",d.style.cursor="";const P=tt(f),i=n?new Xe(-960,960,540,-540,1,9e3):new He(26,1,3,14e3),e=n?null:new ot(i,d);e?(e.enableDamping=!0,e.dampingFactor=.086,e.minPolarAngle=.18,e.maxPolarAngle=1.14,e.zoomSpeed=.82,e.rotateSpeed=.67,e.screenSpacePanning=!1,e.autoRotate=!be,e.autoRotateSpeed=.8):(d.className="sky",d.style.pointerEvents="none");const p={free:2208919,taken:14247773,held:15510595};let h=!1,a,c=-1,b=-1,u=!0,I=0,R=!1;function D(){for(const[o,m]of st.entries()){const v=o===c||o===b?16764806:h?p[a(m)]:0;w.image.data.set([v>>16,v>>8&255,v&255,v?185:0],o*4)}w.needsUpdate=!0,u=!0}let F=0,U=!1,Y=null,ue=!1;const X={t:0},ee=new K;function H(){ue=!0,e&&(e.autoRotate=!1),Me.killTweensOf(X),U=!1,Y=null}function te(o,m,v,j,T,E=!1){H();const W=e.target.clone(),G=e.getDistance(),ae=L.clamp(F/m,e.minDistance,e.maxDistance),se=ee.subVectors(i.position,e.target),ie=Math.atan2(se.x,se.z),Fe=Math.acos(se.y/G),De=Math.atan2(Math.sin(v-ie),Math.cos(v-ie)),Re=E?.052:Math.min(.12,W.distanceTo(o)/4200);U=!0,Y=E?v:null,X.t=0,Me.to(X,{t:1,duration:rt(T),ease:"power2.inOut",overwrite:!0,onUpdate(){const q=X.t,xe=Math.sin(Math.PI*q)*Re,je=G*Math.pow(ae/G,q)*(1+xe),Ve=L.lerp(Fe,j,q)-xe*.76;e.target.lerpVectors(W,o,q),ee.setFromSphericalCoords(je,Ve,ie+De*q),i.position.copy(e.target).add(ee),i.lookAt(e.target),u=!0},onComplete(){U=!1,Y=null,e.update(0),u=!0}})}function Pe({x:o,y:m,k:v,offset:j=0,angle:T,tilt:E},W=1.14){const G=v===1,ae=_(o-j,m,G?0:10);te(ae,v,T??(G?.17:e.getAzimuthalAngle()),E??(G?.81:.98),W)}let V,B;function oe(){if(V=C.clientWidth,B=C.clientHeight,!V||!B||((d.clientWidth!==V||d.clientHeight!==B)&&f.setSize(V,B),n))return;const o=Math.min(V/1680,B/1100)*(V<750?1.68:1),m=F;i.aspect=V/B,F=B/(2*o*Math.tan(L.degToRad(i.fov/2))),e.minDistance=F/5.75,e.maxDistance=F*1.18,m&&i.position.sub(e.target).multiplyScalar(F/m).add(e.target),i.updateProjectionMatrix(),u=!0}const me=new ResizeObserver(oe);n||me.observe(C),C.append(d),oe(),e&&(i.position.setFromSphericalCoords(F,.81,.17),e.update(0),e.addEventListener("start",H));function Ie(o,m){(C.clientWidth!==V||C.clientHeight!==B)&&oe();const v=_(o.x,o.y);i.position.copy(v).add(new K(0,2300*de,2300*it)),i.lookAt(v),i.left=-V/(2*m),i.right=-i.left,i.top=B/(2*m),i.bottom=-i.top,i.updateProjectionMatrix(),u=!0}const he=new Ne;function ge(o){const m=new ce(o.clientX/V*2-1,1-o.clientY/B*2);he.setFromCamera(m,i);const v=he.intersectObject(y,!1)[0];return v?z[v.faceIndex]:-1}if(e){let o;d.onpointerleave=()=>{c=-1,D()},d.onpointerdown=m=>{c=-1,D(),H(),o=m.isPrimary&&m.button===0?[m.clientX,m.clientY]:null},d.onpointercancel=()=>{o=null},d.onpointerup=m=>{const v=o;if(o=null,v&&m.isPrimary&&Math.hypot(v[0]-m.clientX,v[1]-m.clientY)<6){const j=ge(m);j>=0&&A(j)}},d.onpointermove=m=>{if(m.buttons){o&&Math.hypot(o[0]-m.clientX,o[1]-m.clientY)>=6&&(o=null);return}const v=ge(m);v!==c&&(c=v,d.style.cursor=v>=0?"pointer":"grab",D())},e.addEventListener("change",()=>u=!0)}let N=0,Z=!be;function ne(o,m=0){if(R)return;const v=l.update(i,o,u);if(!u&&!v&&!Z)return;Z&&r(m),P(o),f.render(s,i);const j=u&&e;u=!1,j&&g((T,E)=>{const W=_(T,E+8,12).project(i);return[(W.x+1)*V/2,(1-W.y)*B/2]})}function ve(o){if(I=requestAnimationFrame(ve),document.hidden||document.querySelector("dialog[open]")){N=0;return}const m=N?Math.min(.05,(o-N)/1e3):0;if(N=o,!e){ne(o,m);return}const v=e.target,j=L.clamp(v.x,-928,928)-v.x,T=L.clamp(v.z,-721,721)-v.z;(j||T)&&(v.x+=j,v.z+=T,i.position.x+=j,i.position.z+=T,u=!0),U||e.update(m),ne(o,m)}if(!t.compiled){const o=new fe(y.geometry,n?t.buildingMaterial:t.depth);s.add(o),t.compiled=f.compileAsync(s,i),s.remove(o)}return t.compiled.then(()=>{R||(n&&!t.warmed&&(S.visible=!0,y.material=t.buildingMaterial,f.setScissor(0,0,4,4),f.setScissorTest(!0),f.render(s,i),f.setScissorTest(!1),S.visible=!1,y.material=t.depth),t.warmed=!0,ne(performance.now()),d.classList.add("loaded"),I=requestAnimationFrame(ve))}),{project:Ie,motion(o){Z=o,e&&(e.autoRotate=Z&&!ue)},fly:Pe,turn(o){const m=e.getAzimuthalAngle(),v=(U&&Y!==null?Y:m)+o*Math.PI/3;te(e.target.clone(),F/e.getDistance(),v,.96,1.08,!0)},select(o){b=o,c=-1,D()},zoom(o){te(e.target.clone(),F/e.getDistance()*o,e.getAzimuthalAngle(),e.getPolarAngle(),.42)},light(o){M.light.value.fromArray(o),M.season.value.fromArray(o,4),s.background.set(5792329).lerp(new Q(14739181),o[4]).lerp(new Q(595492),o[0]),u=!0},availability(o,m){h=o,a=m,D()},dispose(){R=!0,me.disconnect(),cancelAnimationFrame(I),H(),e?.dispose(),d.onpointercancel=d.onpointermove=d.onpointerup=d.onpointerdown=d.onpointerleave=null,J=t,Ae=setTimeout(()=>{t.dispose(),J=null},1800)}}}export{It as orbit};
