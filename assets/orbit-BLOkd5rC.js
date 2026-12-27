import{T as Ve,h as ue,i as je,g as re,j as Be,V as O,k as Re,l as he,F as ge,M as le,m as se,n as Ue,o as Ge,f as Ee,p as Pe,c as Te,q as We,r as pe,s as De,t as Ie,u as me,I as ye,v as Fe,C as ie,L as He,B as we,w as fe,x as Oe,y as Z,z as Le,a as qe,A as Ye,O as Xe,W as _e,S as Ne,E as Ze,J as Ke,K as $e,R as Je}from"./performance-DmdKsCGe.js";import{b as Qe,r as ve,s as Q,f as et,a as ze,g as de,l as tt,c as ot,d as nt}from"./index-BDFjKu35.js";function st(g,b){const p=[.935,.85,.69],k=[.28,.26,.23],h=[.165,.681,.74],f=(r,e)=>b(r.x,r.y,e);function a(r,e,n,i,o=0,t=!1){const v=new ue(r.map(([l,s])=>new O(l,s,0)),t),d=Math.ceil(v.getLength()/3);let V;for(let l=0;l<=d;l++){const s=v.getPoint(l/d),w=v.getTangent(l/d),U=b(s.x-w.y*e/2,s.y+w.x*e/2,i),j=b(s.x+w.y*e/2,s.y-w.x*e/2,i);l&&g(V.u,V.v,j,U,n,o,1,1,!0),V={u:U,v:j}}}function m(r){const n=new je([...r,r[0]].map(i=>new re(...i))).getPoints(r.length*5).slice(0,-1);for(const[i,o,t]of Be.triangulateShape(n,[]))g(f(n[i],.48),f(n[o],.48),f(n[t],.48),f(n[t],.48),h,5,1,1,!0);a(r,1.17,[.695,.65,.548],.57,0,!0)}m([[1385,519],[1393,505],[1409,499],[1420,501],[1426,514],[1441,519],[1456,517],[1472,523],[1476,531],[1469,537],[1490,546],[1495,556],[1485,564],[1467,559],[1451,559],[1441,568],[1425,558],[1428,543],[1413,534],[1394,530]]),m([[744,471],[752,464],[770,469],[785,465],[797,469],[800,476],[792,482],[777,478],[764,479]]),m([[812,487],[819,478],[838,483],[856,479],[852,494],[840,498],[830,490],[819,493]]);function c(r,e,n,i){const o=b(r,e,6.3);for(let t=0;t<8;t++){const v=d=>b(r+n*Math.sin(d*Math.PI/4),e+.69*n*Math.cos(d*Math.PI/4),4.7);g(v(t),v(t+1),o,o,t%2?p:i,0,1,1,!0)}g(b(r-.21,e,0),b(r+.21,e,0),b(r+.21,e,5),b(r-.21,e,5),k)}for(const[r,e,n,i,o]of[[1374,506,5,-4,6],[1372,530,7,4,7],[1410,561,7,4,6],[1462,574,9,0,4],[758,459,9,1,6],[799,476,9,-1,4]])for(let t=0;t<o;t++)c(r+n*t,e+i*t,3.7,[.655,.51,.355]);for(const[r,e]of[[1420,481],[1435,495],[1454,489]])c(r,e,6.5,[.175,.56,.73]);for(const[r,e]of[[[.953,.69,.16],[[1434,482,16],[1450,480,14],[1472,490,11],[1454,498,9],[1459,513,7],[1441,508,4],[1438,522,1]]],[[.23,.68,.789],[[1420,486,16],[1424,477,14],[1455,475,10],[1464,484,7],[1440,495,4],[1448,522,1]]]]){const n=new Ve(new ue(e.map(t=>b(...t))),56,1.31,7,!1),i=n.attributes.position,o=t=>new O().fromBufferAttribute(i,t);for(let t=0;t<56;t++)for(let v=0;v<7;v++){const d=t*8+v;g(o(d),o(d+1),o(d+9),o(d+8),r)}n.dispose()}for(const r of Ce.slice(0,-1))a(r,8.1,[.5,.48,.423],.1,6),a(r,7.3,[.345,.322,.31],.21,6)}const Ce=[[[837,726],[936,740],[1138,755],[1330,764],[1502,772],[1580,778],[1699,786],[1748,805]],[[815,787],[996,802],[1178,818],[1395,823],[1560,832],[1705,847],[1758,830]],[[1018,862],[1167,876],[1374,882],[1537,888],[1748,913],[1785,918]],[[1015,933],[1141,953],[1305,950],[1449,945],[1616,970],[1749,982],[1788,940],[1758,830],[1634,721],[1514,657],[1417,626]],[[811,672],[925,685],[1061,700],[1243,707],[1411,706],[1511,713],[1634,721]],[[888,567],[955,591],[1058,609],[1179,622],[1314,626],[1417,626]],[[659,495],[682,576],[713,644],[760,681],[837,726]],[[966,310],[978,367],[1018,419],[1104,469],[1218,535],[1310,589],[1417,626]]],K=(g,b,p=0)=>new O(g-960,p,(b-540)/Q),at=`
attribute vec3 feature;
attribute vec3 pigment;
varying vec3 vData,vColor,vNormal,vWorld;
varying vec2 st;
void main(){
  st=uv;vColor=pigment;vData=feature;vNormal=normal;vWorld=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,rt=`
uniform vec4 light;
uniform vec3 season;
uniform sampler2D selection;
uniform sampler2D aerial,evening,winter;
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
    float visible=smoothstep(.22,.74,dot(n,vec3(0.,.72,.694)));
    vec3 projected=mix(plate,texture2D(winter,filmUV).rgb,season.x);
    projected*=mix(vec3(1.),vec3(1.16,.863,.69),dusk);
    projected=mix(projected,texture2D(evening,filmUV).rgb,night);
    // Keep local roof textures intact. A front-facing projection on a
    // pitched surface would also copy the windows from the next wing.
    float closeUp=1.-smoothstep(.42,1.1,length(fwidth(vWorld)));
    float facadeWeight=visible*(1.-smoothstep(.05,.4,n.y));
    c=mix(c,projected,facadeWeight*mix(.37,.12,closeUp));
    vec4 mode=texture2D(selection,vec2((vData.z-.5)/128.,.5));
    c=mix(c,mode.rgb*(.6+.43*dot(c,vec3(.3,.6,.1))+.22*n.y),mode.a);
  }
  gl_FragColor=vec4(c,1.);
}`;function it(g){const b=[],p=[],k=[],h=[],f=[],a=[],m=[];let c=1017;const r=()=>(c=c*16807%2147483647)/2147483647,e=new Re(new Uint8Array(512),128,1);e.needsUpdate=!0;const n=[.94,.886,.774],i=[.85,.808,.706],o=[.73,.68,.575],t=[.35,.369,.36],v=new O,d=new O;let V=-1,l=0;function s(x,u,z,A,I,E=0,H=1,P=1,S=!1){const D=b.length/3;v.subVectors(u,x).cross(d.subVectors(A,x)).normalize(),S&&v.y<0&&v.negate();for(const L of[x,u,z,A])b.push(L.x,L.y,L.z),p.push(v.x,v.y,v.z),k.push(...I),f.push(E,l,V+1);h.push(0,0,H,0,H,P,0,P),a.push(D,D+1,D+2,D,D+2,D+3),m.push(V,V)}for(const[x,u]of Qe.entries()){let R=function(y,T,G,W,F,te,N,oe=N,q=0){const xe=$(y,T,G,W,F),ce=$(y,T,G,W,F+te);for(let ne=0;ne<4;ne++){const be=(ne+1)%4;s(xe[be],xe[ne],ce[ne],ce[be],N)}s(...ce,oe,q,1,1,!0)};V=u.site;const z=u.type==="villa"||u.type==="town";l=(z?111:0)+r()*90;const A=u.h/ve,[I,E,H,P]=u.roof.map(([y,T])=>K(y,T+u.h)),S=(I.distanceTo(E)+H.distanceTo(P))/2,D=(I.distanceTo(P)+H.distanceTo(E))/2,L=(y,T,G)=>I.clone().lerp(E,y/S).lerp(P.clone().lerp(H,y/S),G/D).setY(T),$=(y,T,G,W,F)=>[L(y,F,T),L(y+G,F,T),L(y+G,F,T+W),L(y,F,T+W)],ee=z?[i,o,n][x%3]:[n,i,[.925,.856,.722]][x%3],Y=$(0,0,S,D,0),X=$(0,0,S,D,A);for(let y=0;y<4;y++){const T=(y+1)%4,G=Math.max(1,Math.round(Y[y].distanceTo(Y[T])/(z?8.7:7.1)));l+=.83,s(Y[T],Y[y],X[y],X[T],ee,1,G,u.floors)}R(-.6,-.6,S+1.2,D+1.2,.09,1.1,t,o);for(let y=1;y<u.floors;y++){const T=z?.53:1.28;R(-T,-T,S+2*T,D+2*T,y*A/u.floors-.32,.49,i,o)}const J=Math.max(1,Math.round(S/(z?16:21)));for(let y=0;y<=J;y++){const T=y*S/J;for(const G of[0,D])R(T-.67,G-.95,1.34,1.9,0,A,ee,n)}if(z){const y=[.77,.706,.603],T=[.415,.279,.195];R(-.58,-.59,S+1.16,D+1.18,A-.58,.73,y,[.476,.446,.397],2);const G=r()>.5,W=S*(.32+.18*r()),F=G?.36:S-W-.36,te=1.75+r()*2.1;R(F,.3,W,D*.82,A+.18,te,o,[.61,.573,.498],2);for(const q of[.12,D-.62])R(0,q,S,.56,A+.12,1.09,y,n);for(const q of[.18,S-.74])R(q,0,.54,D,A+.12,1.09,y,n);const N=G?W+.85:1.25,oe=G?S-1.2:S-W-.85;R(N,D-.18,oe-N,3.84,A*.49,.59,T,t);for(let q=N;q<oe;q+=1.92)R(q,D-.15,.44,3.97,A*.49+.63,.42,T);for(const q of[N,oe-.72])R(q,D+2.88,.75,.67,0,A*.49,T);u.type==="villa"&&(R(F+W*.2,1.4,W*.51,3,A+te+.24,.66,t,[.148,.196,.217]),R(F,D-.53,1.64,1.23,0,A+te,y,n));continue}R(-.87,-.87,S+1.74,D+1.74,A-.47,.77,n,[.536,.509,.47],2);for(const y of[0,D-.7])R(0,y,S,.7,A+.26,1.24,o,n);for(const y of[0,S-.7])R(y,0,.7,D,A+.26,1.24,o,n);if(u.type==="spa")continue;const _=Math.min(S*.31,20),M=Math.min(D*.25,10),B=(S-_)*(.18+r()*.58),C=D*(.34+r()*.22);if(S>36&&(R(B-2.3,C-.32,_+2.2,M+2.5,A+.32,.1,[.267,.263,.251]),R(B,C,_,M,A+.48,2.1,t),R(B-.28,C-.28,_+.55,M+.56,A+2.58,.37,i,[.578,.551,.486])),u.type==="hotel"||S>63){R(S*.39,D-.15,.22*S,4.3,A/u.floors-.3,.8,o,n);for(const y of[S*.4,S*.59])R(y,D+3,.65,.67,0,A/u.floors,n)}}V=-1;const w=[[740,480],[786,489],[781,500],[735,491]];for(const x of[1.11,1])s(...w.map(([u,z])=>K(760+(u-760)*x,490+(z-490)*x+33,33/ve+(x===1?.25:0))),x===1?[.1,.72,.85]:n,x===1?5:0,44,12,!0);st(s,K);const U=new he;for(const[x,u,z]of[["position",b,3],["normal",p,3],["pigment",k,3],["feature",f,3],["uv",h,2]])U.setAttribute(x,new ge(u,z));return U.setIndex(a),U.computeBoundingSphere(),{mesh:new le(U,new se({uniforms:{...g,selection:{value:e}},vertexShader:at,fragmentShader:rt,side:Ue})),sel:e,owners:m}}const lt=`out vec2 v;
void main(){
 vec4 world=modelMatrix*vec4(position,1.);
 v=world.xz*vec2(1./1920.,.72/1080.)+.5;
 gl_Position=projectionMatrix*viewMatrix*world;
}`,ct=["day","winter","evening"];function ft(g,b,p){const k=[],h=new Map,f=new Ge,a=new Ee,m=matchMedia("(pointer:coarse)").matches?6:12;function c(s,w,U,j,x=-1){const u={value:new re(x%4,Math.floor(x/4))},z={value:b.aerial.value},A={value:new re},I=new se({glslVersion:Pe,uniforms:{...b,tile:u,detailMap:z,refinement:A},vertexShader:lt,fragmentShader:et.replace("#version 300 es","")}),E=new Te(U,j/Q);E.rotateX(-Math.PI/2),E.translate(s+U/2-960,0,(w+j/2-540)/Q),E.computeBoundingBox();const H=new le(E,I);H.renderOrder=-5,g.add(H),x>=0&&k.push({index:x,mesh:H,detailMap:z,refinement:A})}for(let s=0;s<16;s++)c(s%4*480,Math.floor(s/4)*270,480,270,s);c(-4800,-2700,11520,2700),c(-4800,1080,11520,2700),c(-4800,0,4800,1080),c(1920,0,4800,1080);let r=[],e=0,n=!1,i=0,o=!1,t=-100;const v=!matchMedia("(pointer:coarse)").matches&&!navigator.connection?.saveData,d=new Set;function V(){for(const s of r){if(e>=2)return;const w=s.key;if(h.has(w)||d.has(w))continue;const U={ready:!1};h.set(w,U),e++,fetch("./media/map/"+w+".webp").then(j=>{if(!j.ok)throw Error(w);return j.blob()}).then(j=>createImageBitmap(j,{colorSpaceConversion:"none"})).then(j=>{!n&&r.some(x=>x.key===w)?(U.img=j,U.ready=!0):(j.close(),h.delete(w))}).catch(()=>{d.add(w),h.delete(w)}).finally(()=>{e--,n||(o=!0,V())})}}function l(s,w,U){if(U){s.updateMatrixWorld(),f.setFromProjectionMatrix(a.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),i=p.domElement.width*s.zoom/(s.right-s.left);const x=b.light.value.x>.52?2:b.season.value.x>.5?1:0,u=new O;r=[];for(const z of k){const A=z.mesh.geometry.boundingBox;z.mesh.visible=f.intersectsBox(A),z.refinement.value.x=0,z.detailMap.value=b.aerial.value,z.mesh.visible&&(i<1.18&&!(v&&[5,6,9,10].includes(z.index))||(A.getCenter(u).project(s),z.dist=u.x**2+u.y**2,z.mode=x,z.key=ct[x]+"-"+z.index,r.push(z)))}r.sort((z,A)=>z.dist-A.dist),r.length=Math.min(m,r.length),V()}if(!o&&!U)return!1;o=!1;let j=!1;for(const x of r){const u=h.get(x.key);if(!u?.ready)continue;if(h.delete(x.key),h.set(x.key,u),!u.tex){if(j||w-t<38){o=!0;continue}const A=new We(u.img);A.flipY=!1,A.needsUpdate=!0,t=w,p.initTexture(A),u.tex=A,u.start=w,j=!0}const z=Math.min(1,(w-u.start)/210);x.detailMap.value=u.tex,x.refinement.value.set(z*pe.smoothstep(i,.96,1.63),x.mode),z<1&&(o=!0)}for(const[x,u]of h){if(h.size<=m)break;!u.ready||r.some(z=>z.key===x)||(u.tex?.dispose(),u.img?.close(),h.delete(x))}return!0}return{update:l,dispose(){n=!0;for(const s of h.values())s.tex?.dispose(),s.img?.close();h.clear()}}}function dt(g,b=!1){const p=g[0].index!==null,k=new Set(Object.keys(g[0].attributes)),h=new Set(Object.keys(g[0].morphAttributes)),f={},a={},m=g[0].morphTargetsRelative,c=new he;let r=0;for(let e=0;e<g.length;++e){const n=g[e];let i=0;if(p!==(n.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const o in n.attributes){if(!k.has(o))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+'. All geometries must have compatible attributes; make sure "'+o+'" attribute exists among all geometries, or in none of them.'),null;f[o]===void 0&&(f[o]=[]),f[o].push(n.attributes[o]),i++}if(i!==k.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". Make sure all geometries have the same number of attributes."),null;if(m!==n.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const o in n.morphAttributes){if(!h.has(o))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+".  .morphAttributes must be consistent throughout all geometries."),null;a[o]===void 0&&(a[o]=[]),a[o].push(n.morphAttributes[o])}if(b){let o;if(p)o=n.index.count;else if(n.attributes.position!==void 0)o=n.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". The geometry must have either an index or a position attribute"),null;c.addGroup(r,o,e),r+=o}}if(p){let e=0;const n=[];for(let i=0;i<g.length;++i){const o=g[i].index;for(let t=0;t<o.count;++t)n.push(o.getX(t)+e);e+=g[i].attributes.position.count}c.setIndex(n)}for(const e in f){const n=Me(f[e]);if(!n)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+e+" attribute."),null;c.setAttribute(e,n)}for(const e in a){const n=a[e][0].length;if(n===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let i=0;i<n;++i){const o=[];for(let v=0;v<a[e].length;++v)o.push(a[e][v][i]);const t=Me(o);if(!t)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+e+" morphAttribute."),null;c.morphAttributes[e].push(t)}}return c}function Me(g){let b,p,k,h=-1,f=0;for(let r=0;r<g.length;++r){const e=g[r];if(b===void 0&&(b=e.array.constructor),b!==e.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(p===void 0&&(p=e.itemSize),p!==e.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(k===void 0&&(k=e.normalized),k!==e.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(h===-1&&(h=e.gpuType),h!==e.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;f+=e.count*p}const a=new b(f),m=new De(a,p,k);let c=0;for(let r=0;r<g.length;++r){const e=g[r];if(e.isInterleavedBufferAttribute){const n=c/p;for(let i=0,o=e.count;i<o;i++)for(let t=0;t<p;t++){const v=e.getComponent(i,t);m.setComponent(i+n,t,v)}}else a.set(e.array,c);c+=e.count*p}return h!==void 0&&(m.gpuType=h),m}const ut=([g,b])=>new O(1920*g/1672-960,0,(1080*b/940-540)/Q),Ae=[[469,51],[510,58],[610,78],[858,128],[1091,181],[1290,225],[1546,283],[1700,317]],pt=[[674,675],[724,678],[887,695],[1040,709],[1251,718],[1405,726],[1495,738],[1509,734],[1500,712],[1455,681],[1340,619],[1316,613],[1196,614],[1103,613],[1e3,610],[893,600],[802,589],[731,569],[693,560],[648,576],[673,595],[711,624],[674,634],[653,645],[654,659]],mt=[[888,755],[999,765],[1091,770],[1261,774],[1413,785],[1520,799],[1550,805],[1547,840],[1522,864],[1451,859],[1264,824],[1139,830],[994,836],[899,819],[877,810],[880,782]],vt=[[847,275],[858,210],[929,215],[1e3,226],[1040,242],[1058,259],[1031,301],[1022,361],[978,416],[949,425],[902,402],[859,372],[843,351]],ht=[[1119,493],[1140,531],[1188,548],[1261,572],[1314,587],[1322,556],[1286,548],[1246,532],[1167,501]],gt=[[306,310],[304,290],[330,275],[365,264],[425,283],[491,309],[492,327],[482,347],[428,364],[398,358],[358,333]],xt=[[Ae,10,39,3.3,!1],[Ae.slice().reverse(),9,36,3.3,!1],[pt,12,11.8,1.6],[mt,8,13,1.75],[vt,5,10,1.8],[ht,4,10,1.6],[gt,4,9.5,1.2]],bt=[[[[1185,444],[1199,416],[1222,404],[1267,402],[1291,421],[1303,454],[1310,490],[1302,507],[1266,513],[1230,498],[1203,472]],13],[[[623,470],[640,473],[704,477],[758,480],[747,483],[687,481],[628,476],[607,466]],9],[[[643,313],[656,297],[688,289],[720,298],[727,314],[708,326],[673,327],[651,322]],6],[[[708,246],[744,266],[809,268],[832,259],[818,272],[753,272],[710,257]],7],[[[757,178],[765,166],[783,165],[795,172],[791,182],[772,185]],4],[[[622,498],[657,505],[651,517],[629,512],[606,505],[600,516],[615,545],[655,549],[671,552],[632,556],[611,549],[592,506]],6],[[[295,427],[330,485],[355,503],[456,513],[481,533],[464,519],[414,513],[343,503],[313,461]],4],[[[557,604],[576,597],[611,597],[629,608],[604,633],[581,632],[563,622]],5],[[[795,638],[914,647],[1096,659],[1274,666],[1348,671],[1270,676],[1093,670],[916,658],[788,646]],11],[[[911,748],[1068,760],[1245,766],[1430,778],[1485,785],[1413,780],[1253,770],[1050,763],[918,752]],9],[[[1024,537],[1115,536],[1108,547],[1073,546],[1025,544],[939,536],[837,517],[928,527]],6],[[[1155,435],[1161,423],[1183,416],[1199,405],[1186,424],[1166,435],[1163,462],[1170,481],[1161,465]],5]];function yt(g,b,p=!0,k=!0){const h=new ue(g.map(ut),p);h.arcLengthDivisions=g.length*36;const f=h.getLength(),a=Math.ceil(f/2),m=h.getSpacedPoints(a),c=t=>m[p?(t+a)%a:Math.min(a,Math.max(0,t))],r=new Float32Array(a+1),e=new Float32Array(a+1),n=new O,i=new O;for(let t=0;t<=a;t++)n.subVectors(c(t),c(t-6)).normalize(),i.subVectors(c(t+6),c(t)).normalize(),r[t]=k&&p?b/(1+1.7*(1-n.dot(i))):b;for(let t=1;t<=a;t++){let v=0;for(let d=-5;d<=5;d++)v+=r[(t+d+a)%a];e[t]=e[t-1]+m[t].distanceTo(m[t-1])*11/v}const o=e[a];return{period:o,length:f,sample(t,v,d){const V=t%o;let l=0,s=a;for(;s-l>1;){const U=l+s>>1;e[U]<V?l=U:s=U}const w=(V-e[l])/(e[s]-e[l]);n.subVectors(c(l+2),c(l-2)).normalize(),i.subVectors(c(s+2),c(s-2)).normalize(),n.lerp(i,w).normalize(),d.position.lerpVectors(m[l],m[s],w),d.position.x-=n.z*v,d.position.z+=n.x*v,d.position.y=.32,d.rotation.y=Math.atan2(n.x,n.z)}}}function wt(g){const b=[];function p(f,a,m,c,r,e=0){const n=f.index?f.toNonIndexed():f;n.translate(a,m,c),n.deleteAttribute("uv");const i=new Float32Array(n.attributes.position.count*2);for(let o=0;o<i.length;o+=2)i[o]=r,i[o+1]=e;n.setAttribute("part",new De(i,2)),b.push(n)}const k=(f,a,m,...c)=>p(new we(f,a,m),...c),h=(f,a,m,...c)=>p(new Oe(1,7,5).scale(f,a,m),...c);if(g){let f=function(a,m){const c=[],r=a.map(([i,o,t,v])=>[[-o+.16,i,t],[-o,i,t+.19],[-o,i,v-.19],[-o+.16,i,v],[o-.16,i,v],[o,i,v-.19],[o,i,t+.19],[o-.16,i,t]]);for(let i=1;i<r.length;i++){const o=r[i-1],t=r[i];for(let v=0;v<8;v++){const d=(v+1)%8;c.push(...o[v],...o[d],...t[v],...t[v],...o[d],...t[d])}}const e=r.at(-1);for(let i=1;i<7;i++)c.push(...e[0],...e[i],...e[i+1]);const n=new he;n.setAttribute("position",new ge(c,3)),n.computeVertexNormals(),p(n,0,0,0,m)};f([[.17,.82,-2.11,2.13],[.52,.94,-2.26,2.24],[.79,.92,-2.23,2.2],[.95,.84,-2.08,1.4]],0),f([[.93,.85,-1.98,1.44],[1.43,.704,-1.28,.57]],1),f([[1.42,.72,-1.35,.6],[1.49,.66,-1.27,.49]],0),k(1.15,.24,.035,0,.5,2.25,2),k(.52,.14,.04,0,.49,-2.27,5);for(const a of[-1,1]){k(.48,.16,.08,a*.55,.71,2.23,3),k(.48,.2,.08,a*.56,.74,-2.23,4),k(.22,.13,.17,a*.97,1.04,.78,0),p(new we(.06,.55,.105).rotateZ(.28*a),a*.79,1.18,-.38,2);for(const m of[-1.46,1.45])p(new fe(.34,.34,.24,10).rotateZ(Math.PI/2),.84*a,.34,m,2),p(new fe(.2,.2,.024,8).rotateZ(Math.PI/2),.965*a,.34,m,5)}}else{p(new fe(.218,.164,.6,7).scale(1,1,.73),0,1.16,0,0),h(.215,.14,.155,0,1.4,0,0),h(.15,.188,.157,0,1.65,.021,6),h(.16,.14,.16,0,1.737,-.012,7);for(const f of[-1,1])h(.094,.268,.105,f*.1,.685,0,8,f),h(.074,.237,.08,f*.1,.281,0,8,2*f),h(.088,.076,.16,f*.1,.078,.05,5,2*f),h(.074,.173,.076,f*.235,1.29,0,0,3*f),h(.059,.183,.06,f*.243,1.015,.05,6,3*f)}return dt(b)}const zt=`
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
}`,Mt=`
varying vec2 loc;
void main(){
 loc=position.xz;
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
}`,At=`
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
}`,kt=[15986661,3160386,8492187,14013643,16316143,2177097,10240819,10788500],St=[14598305,16775650,2974068,16051164,9652279,14722355,3424075,6849667,14993343];function ke(g,b,p){const k=[],h=new Ie;let f=p?831:34;const a=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296;for(const[o,t,v=2.58,d=0,V=!0]of p?xt:bt){const l=yt(o,v,V,p);for(let s=0;s<t;s++){const w=l.period*(s+.12+.67*a())/t,U=!p&&a()<.38;for(let j=0;j<=(U?1:0);j++){const x=p?1.97+a()*.22:2.08+a()*.43,u=p?kt:St;k.push({path:l,offset:w+j*.16,lane:U?(j?1:-1)*1.04:d,color:u[Math.floor(a()*u.length)],scale:x,cadence:Math.PI*2*v/(x*1.31),phase:a()*6.28,tone:a(),length:p?.91+a()*.22:1,height:p?.93+a()*.27:1})}}}const m=p?{CAR:1}:{},c=wt(p),r=new Float32Array(k.length*3);c.setAttribute("person",new me(r,3));const e=new ye(c,new se({uniforms:b,defines:m,vertexShader:zt,fragmentShader:"varying vec3 rgb; void main(){ gl_FragColor=vec4(rgb,1.); }"}),k.length);e.instanceMatrix.setUsage(Fe);const n=new Te(p?6:3,p?14:1.2).rotateX(-Math.PI/2).translate(0,.017,p?3.5:0),i=new ye(n,new se({uniforms:b,defines:m,vertexShader:Mt,fragmentShader:At,transparent:!0,depthWrite:!1}),k.length);return i.instanceMatrix=e.instanceMatrix,e.frustumCulled=i.frustumCulled=!1,g.add(e,i),k.forEach((o,t)=>{e.setColorAt(t,new ie().setHex(o.color,He)),r.set([o.cadence,o.phase,o.tone],t*3)}),o=>{for(let t=0;t<k.length;t++){const{path:v,offset:d,lane:V,scale:l,height:s,length:w}=k[t];v.sample(o+d,V,h),h.scale.set(l,l*s,l*w),h.updateMatrix(),e.setMatrixAt(t,h.matrix)}e.instanceMatrix.needsUpdate=!0}}function Ut(g,b){const p={value:0},k={light:b.light,elapsed:p},h=ke(g,k,!0),f=ke(g,k,!1);function a(m){p.value+=m,h(p.value),f(p.value)}return a(0),a}function Tt(g,b,p,k){let h=315;const f=()=>(h=h*16807%2147483647)/2147483647,a=(l,s)=>{const w=document.createElement("canvas");return w.width=l,w.height=s,w.getContext("2d",{willReadFrequently:!0})},m=new Z(k),c=a(960,540);c.drawImage(g,0,0,960,540);const r=c.getImageData(0,0,960,540).data;c.drawImage(b,0,0,960,540),c.strokeStyle="#0f0",c.lineWidth=10;for(const l of Ce){c.beginPath();for(const[s,w]of l)c.lineTo(s/2,w/2);c.stroke()}const e=c.getImageData(0,0,960,540).data,n=[],i=[],o=b.getContext("2d");o.save(),o.globalCompositeOperation="lighter";const t=a(64,64),v=t.createRadialGradient(32,32,0,32,32,32);v.addColorStop(0,"rgba(0,0,255,.74)"),v.addColorStop(.55,"rgba(0,0,255,.46)"),v.addColorStop(1,"rgba(0,0,255,0)"),t.fillStyle=v,t.fillRect(0,0,64,64);for(let l=0;l<9400;l++){const s=90+f()*1710,w=152+f()*829,U=4*(Math.floor(s/2)+Math.floor(w/2)*960),[j,x,u]=[r[U],r[U+1],r[U+2]];if(e[U+1]>55||e[U+2]>60||e[U]>14||x<u+28||x<j-4||x>136||x<44)continue;const z=4.2+f()*6.9,A=K(s,w+3),I=f();n.push(A.x,0,A.z),o.drawImage(t.canvas,s-2.06*z,w-.74*z,z*3,z*1.92),i.push(z,z*(1.05+f()*.54),I)}o.restore();const d=new Le;d.setAttribute("position",new ge([-1,0,0,1,0,0,-1,2,0,1,2,0],3)),d.setIndex([0,1,2,2,1,3]),d.setAttribute("base",new me(new Float32Array(n),3)),d.setAttribute("size",new me(new Float32Array(i),3)),d.instanceCount=n.length/3;const V=new le(d,new se({uniforms:{...p,crown:{value:m}},vertexShader:`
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
      }`}));return V.frustumCulled=!1,{trees:V,sprite:m}}let ae,Se;function Dt(g,[b,p,k,h,f]){const a=new _e({alpha:!1,antialias:!0,powerPreference:"high-performance"}),m=new Ne;m.background=new ie(7046014);const c=new Z(g),r=new Z(tt());c.anisotropy=r.anisotropy=Math.min(4,a.capabilities.getMaxAnisotropy()),c.flipY=r.flipY=!1;const e=new Z(k);e.flipY=!1,e.anisotropy=c.anisotropy;const n=new Z(b);n.wrapS=n.wrapT=Ze,n.anisotropy=c.anisotropy;const i=new Z(h),o=new Z(f);i.flipY=o.flipY=!1;const t={evening:{value:o},winter:{value:i},facade:{value:n},rooftop:{value:e},orbitView:{value:0},aerial:{value:c},lights:{value:r},light:{value:new Ke},season:{value:new O}},v=ft(m,t,a),d=Ut(m,t),{mesh:V,sel:l,owners:s}=it(t);V.renderOrder=-2;const w=V.material,U=new $e({side:Ue,colorWrite:!1});m.add(V);const{trees:j,sprite:x}=Tt(g,r.image,t,p);return m.add(j),{renderer:a,scene:m,uniforms:t,mesh:V,trees:j,buildingMaterial:w,depth:U,sel:l,owners:s,terrain:v,step:d,dispose(){v.dispose(),o.dispose(),i.dispose(),V.material===U?w.dispose():U.dispose(),x.dispose(),n.dispose(),e.dispose(),l.dispose(),c.dispose(),r.dispose(),m.traverse(u=>{u.geometry?.dispose(),u.material?.dispose(),u.isInstancedMesh&&u.dispose()}),a.dispose(),a.forceContextLoss()}}}function jt(g,b,p,k,h,f=!1){clearTimeout(Se);const a=ae||Dt(b,h);ae=null;const{renderer:m,scene:c,uniforms:r,mesh:e,trees:n,terrain:i,step:o,sel:t,owners:v}=a;n.visible=!f,e.material=f?a.depth:a.buildingMaterial,r.orbitView.value=f?0:1;const d=m.domElement;d.className="",d.style.pointerEvents="",d.style.cursor="";const V=qe(m),l=new Ye(-960,960,540,-540,1,9e3),s=f?null:new Xe(l,d);s?(s.enableDamping=!0,s.dampingFactor=.086,s.minPolarAngle=.13,s.maxPolarAngle=1.17,s.minZoom=.73,s.maxZoom=6,s.screenSpacePanning=!1,s.autoRotate=!ze,s.autoRotateSpeed=.8):(d.className="sky",d.style.pointerEvents="none");const w={free:2208919,taken:14247773,held:15510595};let U=!1,j,x=-1,u=!0,z=0,A=!1;function I(){for(const[M,B]of ot.entries()){const C=M===x?16764806:U?w[j(B)]:0;t.image.data.set([C>>16,C>>8&255,C&255,C?185:0],M*4)}t.needsUpdate=!0,u=!0}const E={x:0,z:0,k:1};function H({x:M,y:B,k:C,offset:y=0},T=1.1){s.autoRotate=!1;const G=K(M-y,B),W=s.getAzimuthalAngle();G.x+=y*Math.cos(W),G.z-=y*Math.sin(W),Object.assign(E,{x:s.target.x,z:s.target.z,k:l.zoom}),de.to(E,{x:G.x,z:G.z,k:C,duration:nt(T),ease:"power3.inOut",overwrite:!0,onUpdate(){const F=new O(E.x,0,E.z).sub(s.target);l.position.add(F),s.target.add(F),l.zoom=E.k,l.updateProjectionMatrix(),u=!0}})}let P,S;function D(){if(P=g.clientWidth,S=g.clientHeight,!P||!S||((d.clientWidth!==P||d.clientHeight!==S)&&m.setSize(P,S),f))return;const M=Math.min(P/1670,S/1070)*(P<750?1.6:1);l.left=-P/(2*M),l.right=-l.left,l.top=S/(2*M),l.bottom=-l.top,l.updateProjectionMatrix(),u=!0}const L=new ResizeObserver(D);f||L.observe(g),g.append(d),D(),s&&(l.position.set(285,1730,1560),s.update());function $(M,B){(g.clientWidth!==P||g.clientHeight!==S)&&D();const C=K(M.x,M.y);l.position.copy(C).add(new O(0,2300*Q,2300*ve)),l.lookAt(C),l.left=-P/(2*B),l.right=-l.left,l.top=S/(2*B),l.bottom=-l.top,l.updateProjectionMatrix(),u=!0}const R=new Je;function ee(M){const B=new re(M.clientX/P*2-1,1-M.clientY/S*2);R.setFromCamera(B,l);const C=R.intersectObject(e,!1)[0];return C?v[C.faceIndex]:-1}if(s){let M;d.onpointerleave=()=>{x=-1,I()},d.onpointerdown=B=>{x=-1,I(),s.autoRotate=!1,de.killTweensOf(E),M=[B.clientX,B.clientY]},d.onpointerup=B=>{if(M&&Math.hypot(M[0]-B.clientX,M[1]-B.clientY)<6){const C=ee(B);C>=0&&k(C)}},d.onpointermove=B=>{if(B.buttons)return;const C=ee(B);C!==x&&(x=C,d.style.cursor=C>=0?"pointer":"grab",I())},s.addEventListener("change",()=>u=!0)}let Y=0,X=!ze;function J(M,B=0){if(A)return;const C=i.update(l,M,u);if(!u&&!C&&!X)return;X&&o(B),V(M),m.render(c,l);const y=u&&s;u=!1,y&&p((T,G)=>{const W=K(T,G+8,12).project(l);return[(W.x+1)*P/2,(1-W.y)*S/2]})}function _(M){if(z=requestAnimationFrame(_),document.hidden||document.querySelector("dialog[open]")){Y=0;return}const B=Y?Math.min(.05,(M-Y)/1e3):0;if(Y=M,!s){J(M,B);return}const C=s.target,y=pe.clamp(C.x,-928,928)-C.x,T=pe.clamp(C.z,-721,721)-C.z;(y||T)&&(C.x+=y,C.z+=T,l.position.x+=y,l.position.z+=T,u=!0),s.update(B),J(M,B)}if(!a.compiled){const M=new le(e.geometry,f?a.buildingMaterial:a.depth);c.add(M),a.compiled=m.compileAsync(c,l),c.remove(M)}return a.compiled.then(()=>{A||(f&&!a.warmed&&(n.visible=!0,e.material=a.buildingMaterial,m.setScissor(0,0,4,4),m.setScissorTest(!0),m.render(c,l),m.setScissorTest(!1),n.visible=!1,e.material=a.depth),a.warmed=!0,J(performance.now()),d.classList.add("loaded"),z=requestAnimationFrame(_))}),{project:$,motion(M){X=M,!X&&s&&(s.autoRotate=!1)},fly:H,zoom(M){H({x:960+s.target.x,y:540+Q*s.target.z,k:Math.min(5,Math.max(.73,l.zoom*M))},.4)},light(M){r.light.value.fromArray(M),r.season.value.fromArray(M,4),c.background.set(5792329).lerp(new ie(14739181),M[4]).lerp(new ie(595492),M[0]),u=!0},availability(M,B){U=M,j=B,I()},dispose(){A=!0,L.disconnect(),cancelAnimationFrame(z),de.killTweensOf(E),s?.dispose(),d.onpointermove=d.onpointerup=d.onpointerdown=d.onpointerleave=null,ae=a,Se=setTimeout(()=>{a.dispose(),ae=null},1800)}}}export{jt as orbit};
