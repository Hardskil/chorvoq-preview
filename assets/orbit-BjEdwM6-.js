import{T as ye,h as ve,i as be,g as ge,j as ze,V as _,k as ke,l as De,F as xe,M as le,m as fe,n as Me,o as oe,p as Ve,q as me,a as Se,r as Ae,O as Ue,C as ie,W as Ce,S as We,s as Pe,t as je,c as Te,u as qe,R as Ie,v as ue}from"./performance-h0l2dNsT.js";import{b as Re,r as ce,s as ne,a as Fe,g as re,l as Oe,f as Le,c as Ye,d as Be}from"./index-B8j3TIRI.js";function Ge(V,b){const I=[.935,.85,.69],Y=[.28,.26,.23],T=[.165,.681,.74],h=(a,c)=>b(a.x,a.y,c);function U(a,c,s,g,o=0,r=!1){const e=new ve(a.map(([A,z])=>new _(A,z,0)),r),t=Math.ceil(e.getLength()/3);let C;for(let A=0;A<=t;A++){const z=e.getPoint(A/t),M=e.getTangent(A/t),w=b(z.x-M.y*c/2,z.y+M.x*c/2,g),N=b(z.x+M.y*c/2,z.y-M.x*c/2,g);A&&V(C.u,C.v,N,w,s,o,1,1,!0),C={u:w,v:N}}}function S(a){const s=new be([...a,a[0]].map(g=>new ge(...g))).getPoints(a.length*5).slice(0,-1);for(const[g,o,r]of ze.triangulateShape(s,[]))V(h(s[g],.48),h(s[o],.48),h(s[r],.48),h(s[r],.48),T,5,1,1,!0);U(a,1.17,[.695,.65,.548],.57,0,!0)}S([[1385,519],[1393,505],[1409,499],[1420,501],[1426,514],[1441,519],[1456,517],[1472,523],[1476,531],[1469,537],[1490,546],[1495,556],[1485,564],[1467,559],[1451,559],[1441,568],[1425,558],[1428,543],[1413,534],[1394,530]]),S([[744,471],[752,464],[770,469],[785,465],[797,469],[800,476],[792,482],[777,478],[764,479]]),S([[812,487],[819,478],[838,483],[856,479],[852,494],[840,498],[830,490],[819,493]]);function x(a,c,s,g){const o=b(a,c,6.3);for(let r=0;r<8;r++){const e=t=>b(a+s*Math.sin(t*Math.PI/4),c+.69*s*Math.cos(t*Math.PI/4),4.7);V(e(r),e(r+1),o,o,r%2?I:g,0,1,1,!0)}V(b(a-.21,c,0),b(a+.21,c,0),b(a+.21,c,5),b(a-.21,c,5),Y)}for(const[a,c,s,g,o]of[[1374,506,5,-4,6],[1372,530,7,4,7],[1410,561,7,4,6],[1462,574,9,0,4],[758,459,9,1,6],[799,476,9,-1,4]])for(let r=0;r<o;r++)x(a+s*r,c+g*r,3.7,[.655,.51,.355]);for(const[a,c]of[[1420,481],[1435,495],[1454,489]])x(a,c,6.5,[.175,.56,.73]);for(const[a,c]of[[[.953,.69,.16],[[1434,482,16],[1450,480,14],[1472,490,11],[1454,498,9],[1459,513,7],[1441,508,4],[1438,522,1]]],[[.23,.68,.789],[[1420,486,16],[1424,477,14],[1455,475,10],[1464,484,7],[1440,495,4],[1448,522,1]]]]){const s=new ye(new ve(c.map(r=>b(...r))),56,1.31,7,!1),g=s.attributes.position,o=r=>new _().fromBufferAttribute(g,r);for(let r=0;r<56;r++)for(let e=0;e<7;e++){const t=r*8+e;V(o(t),o(t+1),o(t+9),o(t+8),a)}s.dispose()}for(const a of we.slice(0,-1))U(a,8.1,[.5,.48,.423],.1,6),U(a,7.3,[.345,.322,.31],.21,6)}const we=[[[837,726],[936,740],[1138,755],[1330,764],[1502,772],[1580,778],[1699,786],[1748,805]],[[815,787],[996,802],[1178,818],[1395,823],[1560,832],[1705,847],[1758,830]],[[1018,862],[1167,876],[1374,882],[1537,888],[1748,913],[1785,918]],[[1015,933],[1141,953],[1305,950],[1449,945],[1616,970],[1749,982],[1788,940],[1758,830],[1634,721],[1514,657],[1417,626]],[[811,672],[925,685],[1061,700],[1243,707],[1411,706],[1511,713],[1634,721]],[[888,567],[955,591],[1058,609],[1179,622],[1314,626],[1417,626]],[[659,495],[682,576],[713,644],[760,681],[837,726]],[[966,310],[978,367],[1018,419],[1104,469],[1218,535],[1310,589],[1417,626]]],K=(V,b,I=0)=>new _(V-960,I,(b-540)/ne),Ne=`
attribute vec3 feature;
attribute vec3 pigment;
varying vec3 vData,vColor,vNormal,vWorld;
varying vec2 st;
void main(){
  st=uv;vColor=pigment;vData=feature;vNormal=normal;vWorld=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Xe=`
uniform vec4 light;
uniform vec3 season;
uniform sampler2D selection;
uniform sampler2D aerial;
uniform sampler2D facade;
uniform sampler2D rooftop;
uniform sampler2D lights;
varying vec3 vData,vColor,vNormal,vWorld;
varying vec2 st;
float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float band(float p,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(p));}
void main(){
  float kind=vData.x;
  vec3 n=normalize(vNormal);
  float night=light.x,dusk=light.y;
  vec3 sunDir=normalize(vec3((light.z-.37)*3.3,.76-.46*dusk,-.18));
  float sun=max(0.,dot(n,sunDir));
  bool villa=vData.z>22.5;
  bool apartment=vData.z>7.5&&vData.z<22.5;
  bool premium=vData.z>1.5&&vData.z<7.5;
  vec2 filmUV=(vec2(vWorld.x,vWorld.z*.72-vWorld.y*.693974)+vec2(960.,540.))/vec2(1920.,1080.);
  vec3 plate=texture2D(aerial,filmUV).rgb;
  float plateL=dot(plate,vec3(.28,.6,.12));

  vec3 albedo=vColor;
  vec3 glow=vec3(0.);
  vec2 fw=max(fwidth(st)*.55,.001);
  float grain=hash(floor(vWorld.xz*2.+vWorld.y*3.));
  if(kind<.5){
    albedo*=.96+.075*grain;
    if(vWorld.y>.8&&n.y<.5){
      if(apartment)albedo*=vec3(.77,.565,.4);
      else if(villa)albedo*=vec3(.87,.805,.709);
    }
  }else if(kind<1.5){
    vec2 cell=floor(st),q=fract(st);
    float r=hash(cell+vData.y*39.);
    float s=hash(cell+vData.y*11.+1.);
    vec2 repeatUV=(st+floor(vec2(vData.y,vData.y*1.7)))/vec2(6.,4.);
    vec3 room=texture2D(facade,repeatUV).rgb;
    vec2 shadowUV=vWorld.xz*vec2(1./1920.,.72/1080.)+.5;
    float occlusionAtBase=texture2D(lights,shadowUV).b;
    float frame=1.-smoothstep(.06-fw.x,.09+fw.x,min(q.x,1.-q.x));
    float openX=band(q.x-.5,villa?.344:.39,fw.x);
    float openY=band(q.y-.46,.366,fw.y);
    float window=openX*openY;
    float finish=hash(vec2(floor(vData.y*.14),3.));
    vec3 wood=mix(vec3(.463,.297,.194),vec3(.685,.438,.253),finish);
    vec3 stone=mix(vec3(.674,.621,.531),vec3(.867,.827,.741),finish);
    float slat=.9+.1*step(.62,fract(st.x*13.));
    vec3 pier=apartment?wood*slat:(premium?mix(wood,stone,step(.6,s)):stone);
    float inside=1.-.38*pow(q.y,3.);
    albedo=room*(.94+.13*r);
    if(apartment||villa){
      float section=step(.55,hash(vec2(cell.x,vData.y)));
      if(villa)pier=mix(wood,stone,section);
      float width=apartment?.245:mix(.28,.39,section);
      float reveal=band(q.x-.5,width,fw.x);
      window*=reveal;
      albedo=mix(pier,room*(.76+.16*r),reveal);
      albedo*=inside;
    }else albedo=mix(albedo,pier,frame*.57);
    float low=1.-smoothstep(0.,6.,vWorld.y);
    albedo*=1.-low*(.16+.23*occlusionAtBase);
    // A little projected colour variation ties repeatable balcony bays to
    // the distinct exposure and foliage in front of each surveyed facade.
    float front=smoothstep(.08,.62,n.z);
    albedo*=mix(1.,clamp(.68+.69*plateL,.65,1.27),front*.64);
    float lit=smoothstep(.48,.52,r);
    float lamp=1.-smoothstep(.0,.59,length((q-vec2(.35+s*.26,.67))*vec2(1.,.94)));
    vec3 tint=mix(vec3(1.,.544,.205),vec3(1.,.843,.596),s);
    float transmission=clamp(.35+room.g*1.39,.38,1.25);
    glow=tint*(.46+.57*lamp)*lit*window*transmission;
    glow+=tint*(.032+.087*lit)*inside;
    glow*=.76+.43*s;
    glow+=vec3(1.,.56,.24)*low*.235*(.67+.3*grain);
  }else if(kind<3.5){
    vec2 topUV=st;
    float section=hash(vec2(vData.y,9.));
    if(villa){
      topUV.x=topUV.x*.29+mix(.02,.695,section);
      topUV.y=.16+topUV.y*.826;
    }else{
      if(section>.62)topUV=1.-topUV;
      if(section<.3)topUV.x=topUV.x*.71+.26;
    }
    vec3 roof=texture2D(rooftop,topUV).rgb;
    float edge=min(min(st.x,1.-st.x),min(st.y,1.-st.y));
    float occlusion=.69+.31*smoothstep(0.,.087,edge);
    albedo=roof*mix(.685,.861,section)*occlusion*vec3(.92,.94,.972);
    albedo*=.975+.05*grain;
    if(apartment)albedo*=.83;
  }else if(kind<4.5){
    albedo*=.75+.22*grain;
    glow=vec3(1.,.64,.26)*.66;
  }else if(kind<5.5){
    vec2 wave=vWorld.xz*vec2(.66,1.39);
    float f=sin(wave.x+sin(wave.y))+cos(wave.y+cos(wave.x*.72));
    float ripple=.009*f+.08*grain+.012*sin(wave.x+wave.y*1.38);
    float depth=smoothstep(.028,.32,plate.b-plate.r);
    vec3 pool=mix(vec3(.126,.336,.371),vec3(.278,.609,.628),depth);
    albedo=mix(pool,plate,.32*depth)+ripple;
    glow=vec3(.019,.247,.327)*(.26+.66*depth+ripple);
  }else if(kind<6.5){
    vec2 mapUV=vWorld.xz*vec2(1./1920.,.72/1080.)+.5;
    vec3 ground=texture2D(lights,mapUV).rgb;
    glow=vec3(1.3,.83,.42)*ground.r;
    albedo=mix(albedo,plate,.44)*(.94+.12*grain)*(1.-ground.b*.65);

  }
  float snow=season.x*smoothstep(.36,.86,n.y)*(kind>5.5?.25:kind>4.5?0.:1.);
  albedo=mix(albedo,vec3(.9,.94,.97)*(.93+.075*grain),snow*.95);
  vec3 direct=mix(vec3(1.,.91,.72),vec3(1.27,.53,.19),dusk);
  float facing=dot(n,normalize(vec3(.97,.6,.13)));
  vec3 day=albedo*(vec3(.625,.613,.611)+.13*n.y+direct*sun*.49+.116*facing);
  day*=1.+light.w*.20;
  vec3 dark=albedo*(vec3(.198,.269,.395)+n.y*.047+sun*.045)+vec3(.009,.019,.04);
  vec3 c=mix(day*(1.-dusk*.22),dark,night);
  c+=glow*min(1.,night*1.08+dusk*.58);
  c=mix(c,vec3(dot(c,vec3(.265,.63,.105))),.084);
  if(vData.z>.5){
    vec4 mode=texture2D(selection,vec2((vData.z-.5)/128.,.5));
    c=mix(c,mode.rgb*(.6+.43*dot(c,vec3(.3,.6,.1))+.22*n.y),mode.a);
  }
  gl_FragColor=vec4(c,1.);
}`;function Ee(V){const b=[],I=[],Y=[],T=[],h=[],U=[],S=[];let x=1017;const a=()=>(x=x*16807%2147483647)/2147483647,c=new ke(new Uint8Array(512),128,1);c.needsUpdate=!0;const s=[.94,.886,.774],g=[.85,.808,.706],o=[.73,.68,.575],r=[.35,.369,.36],e=new _,t=new _;let C=-1,A=0;function z(k,u,y,l,B,W=0,P=1,G=1,d=!1){const p=b.length/3;e.subVectors(u,k).cross(t.subVectors(l,k)).normalize(),d&&e.y<0&&e.negate();for(const F of[k,u,y,l])b.push(F.x,F.y,F.z),I.push(e.x,e.y,e.z),Y.push(...B),h.push(W,A,C+1);T.push(0,0,P,0,P,G,0,G),U.push(p,p+1,p+2,p,p+2,p+3),S.push(C,C)}for(const[k,u]of Re.entries()){let D=function(n,m,j,R,O,$,J,ee=J,L=0){const de=H(n,m,j,R,O),se=H(n,m,j,R,O+$);for(let te=0;te<4;te++){const pe=(te+1)%4;z(de[pe],de[te],se[te],se[pe],J)}z(...se,ee,L,1,1,!0)};C=u.site;const y=u.type==="villa"||u.type==="town";A=(y?111:0)+a()*90;const l=u.h/ce,[B,W,P,G]=u.roof.map(([n,m])=>K(n,m+u.h)),d=(B.distanceTo(W)+P.distanceTo(G))/2,p=(B.distanceTo(G)+P.distanceTo(W))/2,F=(n,m,j)=>B.clone().lerp(W,n/d).lerp(G.clone().lerp(P,n/d),j/p).setY(m),H=(n,m,j,R,O)=>[F(n,O,m),F(n+j,O,m),F(n+j,O,m+R),F(n,O,m+R)],X=y?[g,o,s][k%3]:[s,g,[.925,.856,.722]][k%3],Z=H(0,0,d,p,0),i=H(0,0,d,p,l);for(let n=0;n<4;n++){const m=(n+1)%4,j=Math.max(1,Math.round(Z[n].distanceTo(Z[m])/(y?8.7:7.1)));A+=.83,z(Z[m],Z[n],i[n],i[m],X,1,j,u.floors)}D(-.6,-.6,d+1.2,p+1.2,.09,1.1,r,o);for(let n=1;n<u.floors;n++){const m=y?.53:1.28;D(-m,-m,d+2*m,p+2*m,n*l/u.floors-.32,.49,g,o)}const f=Math.max(1,Math.round(d/(y?16:21)));for(let n=0;n<=f;n++){const m=n*d/f;for(const j of[0,p])D(m-.67,j-.95,1.34,1.9,0,l,X,s)}if(y){const n=[.77,.706,.603],m=[.415,.279,.195];D(-.58,-.59,d+1.16,p+1.18,l-.58,.73,n,[.476,.446,.397],2);const j=a()>.5,R=d*(.32+.18*a()),O=j?.36:d-R-.36,$=1.75+a()*2.1;D(O,.3,R,p*.82,l+.18,$,o,[.61,.573,.498],2);for(const L of[.12,p-.62])D(0,L,d,.56,l+.12,1.09,n,s);for(const L of[.18,d-.74])D(L,0,.54,p,l+.12,1.09,n,s);const J=j?R+.85:1.25,ee=j?d-1.2:d-R-.85;D(J,p-.18,ee-J,3.84,l*.49,.59,m,r);for(let L=J;L<ee;L+=1.92)D(L,p-.15,.44,3.97,l*.49+.63,.42,m);for(const L of[J,ee-.72])D(L,p+2.88,.75,.67,0,l*.49,m);u.type==="villa"&&(D(O+R*.2,1.4,R*.51,3,l+$+.24,.66,r,[.148,.196,.217]),D(O,p-.53,1.64,1.23,0,l+$,n,s));continue}D(-.87,-.87,d+1.74,p+1.74,l-.47,.77,s,[.536,.509,.47],2);for(const n of[0,p-.7])D(0,n,d,.7,l+.26,1.24,o,s);for(const n of[0,d-.7])D(n,0,.7,p,l+.26,1.24,o,s);if(u.type==="spa")continue;const v=Math.min(d*.31,20),q=Math.min(p*.25,10),Q=(d-v)*(.18+a()*.58),E=p*(.34+a()*.22);if(d>36&&(D(Q-2.3,E-.32,v+2.2,q+2.5,l+.32,.1,[.267,.263,.251]),D(Q,E,v,q,l+.48,2.1,r),D(Q-.28,E-.28,v+.55,q+.56,l+2.58,.37,g,[.578,.551,.486])),u.type==="hotel"||d>63){D(d*.39,p-.15,.22*d,4.3,l/u.floors-.3,.8,o,s);for(const n of[d*.4,d*.59])D(n,p+3,.65,.67,0,l/u.floors,s)}}C=-1;const M=[[740,480],[786,489],[781,500],[735,491]];for(const k of[1.11,1])z(...M.map(([u,y])=>K(760+(u-760)*k,490+(y-490)*k+33,33/ce+(k===1?.25:0))),k===1?[.1,.72,.85]:s,k===1?5:0,44,12,!0);Ge(z,K);const w=new De;for(const[k,u,y]of[["position",b,3],["normal",I,3],["pigment",Y,3],["feature",h,3],["uv",T,2]])w.setAttribute(k,new xe(u,y));return w.setIndex(U),w.computeBoundingSphere(),{mesh:new le(w,new fe({uniforms:{...V,selection:{value:c}},vertexShader:Ne,fragmentShader:Xe,side:Me})),sel:c,owners:S}}function _e(V,b,I,Y){let T=315;const h=()=>(T=T*16807%2147483647)/2147483647,U=(A,z)=>{const M=document.createElement("canvas");return M.width=A,M.height=z,M.getContext("2d",{willReadFrequently:!0})},S=new oe(Y),x=U(960,540);x.drawImage(V,0,0,960,540);const a=x.getImageData(0,0,960,540).data;x.drawImage(b,0,0,960,540),x.strokeStyle="#0f0",x.lineWidth=10;for(const A of we){x.beginPath();for(const[z,M]of A)x.lineTo(z/2,M/2);x.stroke()}const c=x.getImageData(0,0,960,540).data,s=[],g=[],o=b.getContext("2d");o.save(),o.globalCompositeOperation="lighter";const r=U(64,64),e=r.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(0,0,255,.74)"),e.addColorStop(.55,"rgba(0,0,255,.46)"),e.addColorStop(1,"rgba(0,0,255,0)"),r.fillStyle=e,r.fillRect(0,0,64,64);for(let A=0;A<9400;A++){const z=90+h()*1710,M=152+h()*829,w=4*(Math.floor(z/2)+Math.floor(M/2)*960),[N,k,u]=[a[w],a[w+1],a[w+2]];if(c[w+1]>55||c[w+2]>60||c[w]>14||k<u+28||k<N-4||k>136||k<44)continue;const y=4.2+h()*6.9,l=K(z,M+3),B=h();s.push(l.x,0,l.z),o.drawImage(r.canvas,z-2.06*y,M-.74*y,y*3,y*1.92),g.push(y,y*(1.05+h()*.54),B)}o.restore();const t=new Ve;t.setAttribute("position",new xe([-1,0,0,1,0,0,-1,2,0,1,2,0],3)),t.setIndex([0,1,2,2,1,3]),t.setAttribute("base",new me(new Float32Array(s),3)),t.setAttribute("size",new me(new Float32Array(g),3)),t.instanceCount=s.length/3;const C=new le(t,new fe({uniforms:{...I,crown:{value:S}},vertexShader:`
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
        c=mix(c,c*vec3(.19,.29,.43)+vec3(.014,.027,.051),light.x);
        gl_FragColor=vec4(c,1.);
      }`}));return C.frustumCulled=!1,{trees:C,sprite:S}}let ae,he;function He(V,[b,I,Y]){const T=new Ce({alpha:!1,antialias:!0,powerPreference:"high-performance"}),h=new We;h.background=new ie(7046014);const U=new oe(V),S=new oe(Oe());U.anisotropy=S.anisotropy=Math.min(4,T.capabilities.getMaxAnisotropy()),U.flipY=S.flipY=!1;const x=new oe(Y);x.flipY=!1,x.anisotropy=U.anisotropy;const a=new oe(b);a.wrapS=a.wrapT=Pe,a.anisotropy=U.anisotropy;const c={facade:{value:a},rooftop:{value:x},orbitView:{value:0},aerial:{value:U},lights:{value:S},light:{value:new je},season:{value:new _}},s=new le(new Te(1920*6,1080*6/ne),new fe({uniforms:c,glslVersion:qe,vertexShader:"out vec2 v; void main(){ v=(vec2(uv.x,1.-uv.y)-.5)*6.+.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Le.replace("#version 300 es","")}));s.rotation.x=-Math.PI/2,h.add(s);const{mesh:g,sel:o,owners:r}=Ee(c);h.add(g);const{trees:e,sprite:t}=_e(V,S.image,c,I);return h.add(e),{renderer:T,scene:h,uniforms:c,mesh:g,sel:o,owners:r,dispose(){t.dispose(),a.dispose(),x.dispose(),o.dispose(),U.dispose(),S.dispose(),h.traverse(C=>{C.geometry?.dispose(),C.material?.dispose()}),T.dispose(),T.forceContextLoss()}}}function Ke(V,b,I,Y,T,h=!1){clearTimeout(he);const U=ae||He(b,T);ae=null;const{renderer:S,scene:x,uniforms:a,mesh:c,sel:s,owners:g}=U;a.orbitView.value=h?0:1;const o=S.domElement;o.className="",o.style.pointerEvents="",o.style.cursor="";const r=Se(S),e=new Ae(-960,960,540,-540,1,9e3),t=h?null:new Ue(e,o);t?(t.enableDamping=!0,t.dampingFactor=.086,t.minPolarAngle=.13,t.maxPolarAngle=1.17,t.minZoom=.73,t.maxZoom=6,t.screenSpacePanning=!1,t.autoRotate=!Fe,t.autoRotateSpeed=.8):(o.className="sky",o.style.pointerEvents="none");const C={free:2208919,taken:14247773,held:15510595};let A=!1,z,M=-1,w=!0,N=0,k=!1,u=!1;function y(){for(const[i,f]of Ye.entries()){const v=i===M?16764806:A?C[z(f)]:0;s.image.data.set([v>>16,v>>8&255,v&255,v?185:0],i*4)}s.needsUpdate=!0,w=!0}const l={x:0,z:0,k:1};function B({x:i,y:f,k:v,offset:q=0},Q=1.1){t.autoRotate=!1;const E=K(i-q,f),n=t.getAzimuthalAngle();E.x+=q*Math.cos(n),E.z-=q*Math.sin(n),Object.assign(l,{x:t.target.x,z:t.target.z,k:e.zoom}),re.to(l,{x:E.x,z:E.z,k:v,duration:Be(Q),ease:"power3.inOut",overwrite:!0,onUpdate(){const m=new _(l.x,0,l.z).sub(t.target);e.position.add(m),t.target.add(m),e.zoom=l.k,e.updateProjectionMatrix(),w=!0}})}let W,P;function G(){if(W=V.clientWidth,P=V.clientHeight,!W||!P||((o.clientWidth!==W||o.clientHeight!==P)&&S.setSize(W,P),h))return;const i=Math.min(W/1670,P/1070)*(W<750?1.6:1);e.left=-W/(2*i),e.right=-e.left,e.top=P/(2*i),e.bottom=-e.top,e.updateProjectionMatrix(),w=!0}const d=new ResizeObserver(G);h||d.observe(V),V.append(o),G(),t&&(e.position.set(285,1730,1560),t.update());function p(i,f){(V.clientWidth!==W||V.clientHeight!==P)&&G();const v=K(i.x,i.y);e.position.copy(v).add(new _(0,2300*ne,2300*ce)),e.lookAt(v),e.left=-W/(2*f),e.right=-e.left,e.top=P/(2*f),e.bottom=-e.top,e.updateProjectionMatrix(),w=!0,u&&X(performance.now())}const F=new Ie;function H(i){const f=new ge(i.clientX/W*2-1,1-i.clientY/P*2);F.setFromCamera(f,e);const v=F.intersectObject(c,!1)[0];return v?g[v.faceIndex]:-1}if(t){let i;o.onpointerleave=()=>{M=-1,y()},o.onpointerdown=f=>{M=-1,y(),t.autoRotate=!1,re.killTweensOf(l),i=[f.clientX,f.clientY]},o.onpointerup=f=>{if(i&&Math.hypot(i[0]-f.clientX,i[1]-f.clientY)<6){const v=H(f);v>=0&&Y(v)}},o.onpointermove=f=>{if(f.buttons)return;const v=H(f);v!==M&&(M=v,o.style.cursor=v>=0?"pointer":"grab",y())},t.addEventListener("change",()=>w=!0)}let D=0;function X(i){!w||k||(r(i),S.render(x,e),w=!1,t&&I((f,v)=>{const q=K(f,v+8,12).project(e);return[(q.x+1)*W/2,(1-q.y)*P/2]}))}function Z(i){if(N=requestAnimationFrame(Z),document.hidden||document.querySelector("dialog[open]"))return;const f=t.target,v=ue.clamp(f.x,-928,928)-f.x,q=ue.clamp(f.z,-721,721)-f.z;(v||q)&&(f.x+=v,f.z+=q,e.position.x+=v,e.position.z+=q,w=!0),t.update(Math.min(.04,(i-D)/1e3)),D=i,X(i)}return S.compileAsync(x,e).then(()=>{k||(u=!0,X(performance.now()),o.classList.add("loaded"),t&&(N=requestAnimationFrame(Z)))}),{project:p,fly:B,zoom(i){B({x:960+t.target.x,y:540+ne*t.target.z,k:Math.min(5,Math.max(.73,e.zoom*i))},.4)},light(i){a.light.value.fromArray(i),a.season.value.fromArray(i,4),x.background.set(5792329).lerp(new ie(14739181),i[4]).lerp(new ie(595492),i[0]),w=!0,h&&u&&X(performance.now())},availability(i,f){A=i,z=f,y(),h&&u&&X(performance.now())},dispose(){k=!0,d.disconnect(),cancelAnimationFrame(N),re.killTweensOf(l),t?.dispose(),o.onpointermove=o.onpointerup=o.onpointerdown=o.onpointerleave=null,ae=U,he=setTimeout(()=>{U.dispose(),ae=null},1800)}}}export{Ke as orbit};
