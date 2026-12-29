import{h as be,V as N,g as le,i as Te,T as Xe,j as _e,k as Ne,l as ke,F as Se,M as he,m as ce,n as Re,o as Ze,f as Ke,p as $e,c as Ie,q as Je,r as ae,s as We,t as Qe,u as we,I as Ue,v as et,C as pe,L as tt,B as Ce,w as ye,x as ot,y as ee,z as nt,a as st,A as at,b as rt,O as it,W as lt,S as ct,E as ft,J as ut,K as dt,R as pt}from"./performance-BlSfbeAv.js";import{s as fe,b as Fe,a as Me,f as mt,r as Ve,l as ht,g as je,c as vt,d as gt}from"./index-DogEi69x.js";const xt=([x,h])=>new N(1920*x/1672-960,0,(1080*h/940-540)/fe),ze=[[469,51],[510,58],[610,78],[858,128],[1091,181],[1290,225],[1546,283],[1700,317]],yt=[[674,675],[724,678],[887,695],[1040,709],[1251,718],[1405,726],[1495,738],[1509,734],[1500,712],[1455,681],[1340,619],[1316,613],[1196,614],[1103,613],[1e3,610],[893,600],[802,589],[731,569],[693,560],[648,576],[673,595],[711,624],[674,634],[653,645],[654,659]],bt=[[888,755],[999,765],[1091,770],[1261,774],[1413,785],[1520,799],[1550,805],[1547,840],[1522,864],[1451,859],[1264,824],[1139,830],[994,836],[899,819],[877,810],[880,782]],wt=[[847,275],[858,210],[929,215],[1e3,226],[1040,242],[1058,259],[1031,301],[1022,361],[978,416],[949,425],[902,402],[859,372],[843,351]],Mt=[[1119,493],[1140,531],[1188,548],[1261,572],[1314,587],[1322,556],[1286,548],[1246,532],[1167,501]],zt=[[306,310],[304,290],[330,275],[365,264],[425,283],[491,309],[492,327],[482,347],[428,364],[398,358],[358,333]],Ae=[[ze,11,39,3.3,!1],[ze.slice().reverse(),10,36,3.3,!1],[yt,15,11.8,1.6],[bt,10,13,1.75],[wt,6,10,1.8],[Mt,5,10,1.6],[zt,5,9.5,1.2]],At=[[[[1185,444],[1199,416],[1222,404],[1267,402],[1291,421],[1303,454],[1310,490],[1302,507],[1266,513],[1230,498],[1203,472]],16],[[[623,470],[640,473],[704,477],[758,480],[747,483],[687,481],[628,476],[607,466]],11],[[[643,313],[656,297],[688,289],[720,298],[727,314],[708,326],[673,327],[651,322]],8],[[[708,246],[744,266],[809,268],[832,259],[818,272],[753,272],[710,257]],9],[[[757,178],[765,166],[783,165],[795,172],[791,182],[772,185]],4],[[[622,498],[657,505],[651,517],[629,512],[606,505],[600,516],[615,545],[655,549],[671,552],[632,556],[611,549],[592,506]],6],[[[295,427],[330,485],[355,503],[456,513],[481,533],[464,519],[414,513],[343,503],[313,461]],4],[[[557,604],[576,597],[611,597],[629,608],[604,633],[581,632],[563,622]],5],[[[795,638],[914,647],[1096,659],[1274,666],[1348,671],[1270,676],[1093,670],[916,658],[788,646]],13],[[[911,748],[1068,760],[1245,766],[1430,778],[1485,785],[1413,780],[1253,770],[1050,763],[918,752]],11],[[[1024,537],[1115,536],[1108,547],[1073,546],[1025,544],[939,536],[837,517],[928,527]],8],[[[1155,435],[1161,423],[1183,416],[1199,405],[1186,424],[1166,435],[1163,462],[1170,481],[1161,465]],7]];function kt(x,h,u=!0,D=!0){const b=new be(x.map(xt),u);b.arcLengthDivisions=x.length*36;const l=b.getLength(),a=Math.ceil(l/2),d=b.getSpacedPoints(a),i=s=>d[u?(s+a)%a:Math.min(a,Math.max(0,s))],m=new Float32Array(a+1),n=new Float32Array(a+1),r=new N,o=new N;for(let s=0;s<=a;s++)r.subVectors(i(s),i(s-6)).normalize(),o.subVectors(i(s+6),i(s)).normalize(),m[s]=D&&u?h/(1+1.7*(1-r.dot(o))):h;for(let s=1;s<=a;s++){let p=0;for(let c=-5;c<=5;c++)p+=m[(s+c+a)%a];n[s]=n[s-1]+d[s].distanceTo(d[s-1])*11/p}const e=n[a];return{period:e,length:l,sample(s,p,c){const z=s%e;let f=0,t=a;for(;t-f>1;){const A=f+t>>1;n[A]<z?f=A:t=A}const k=(z-n[f])/(n[t]-n[f]);r.subVectors(i(f+2),i(f-2)).normalize(),o.subVectors(i(t+2),i(t-2)).normalize(),r.lerp(o,k).normalize(),c.position.lerpVectors(d[f],d[t],k),c.position.x-=r.z*p,c.position.z+=r.x*p,c.position.y=.32,c.rotation.y=Math.atan2(r.x,r.z)}}}const me=[],ue=[];for(const[x,h]of Fe.entries()){if(h.type==="spa"||h.type==="hotel"||h.site<0)continue;const u=h.type==="villa"||h.type==="town",[D,b,l,a]=h.roof,d=D[1]<a[1]?D:a,i=b[1]<l[1]?b:l,m=Math.hypot(i[0]-d[0],i[1]-d[1]);if(m<10)continue;const n=(e,s)=>[d[0]+(i[0]-d[0])*e,d[1]+(i[1]-d[1])*e+h.h-s],r=h.h*(u?.53:.43);me.push([n(-.04,r),n(.29,r-.77),n(.61,r+.67),n(1.04,r)]),me.push([n(.5,-.12),n(.5,r)]);const o=Math.max(3,Math.round(m/(u?7:8)));for(let e=0;e<o;e++){const s=(e+.42)/o,p=(e+x)%3===1,c=(u?2.55:4.9)*(.8+.36*Math.sin(x*7.1+e*3.86)**2),[z,f]=n(s,r+c*(p?.93:1.41));ue.push([z,f,p?c*.81:c,p?.61:1.27]),!u&&Math.abs(s-.5)>.1&&ue.push([...n(s,4.3),2.05,.67])}}me.push([[941,848],[940,862],[937,875]]);for(const[x,h]of[[910,856],[921,860],[932,859],[948,860]])ue.push([x,h,3.6,1.22]);for(const[x,h]of[[675,444],[693,450],[706,463],[728,475],[744,486],[779,495],[807,501],[844,506],[878,509]])ue.push([x,h,4.3,1.14]);function St(x,h){const u=[.935,.85,.69],D=[.28,.26,.23],b=[.165,.681,.74],l=(o,e)=>h(o.x,o.y,e);function a(o,e,s,p,c=0,z=!1){const f=new be(o.map(([A,w])=>new N(A,w,0)),z),t=c===8?o.length*10:Math.ceil(f.getLength()/3);let k;for(let A=0;A<=t;A++){const w=f.getPoint(A/t),v=f.getTangent(A/t),g=h(w.x-v.y*e/2,w.y+v.x*e/2,p),M=h(w.x+v.y*e/2,w.y-v.x*e/2,p);A&&x(k.u,k.v,M,g,s,c,1,1,!0),k={u:g,v:M}}}const d=[[-2400,-580],[-300,-96],[290,20],[428,43],...ze.map(([o,e])=>[o*1920/1672,e*1080/940]),[2190,420],[4550,1120]];a(d,12,[.51,.49,.446],.075,8),a(d,10.8,[.295,.31,.323],.15,8),a(d,.19,[.785,.762,.655],.23,8);for(const o of me)a(o,2.8,[.63,.58,.486],.125,6);const i=[[670,435],[687,431],[737,457],[805,469],[866,480],[890,502],[875,513],[795,511],[730,493],[701,471]],m=i.map(o=>new le(...o));for(const[o,e,s]of Te.triangulateShape(m,[]))x(l(m[o],.28),l(m[e],.28),l(m[s],.28),l(m[s],.28),[.773,.715,.583],7,1,1,!0);a(i,1.9,[.673,.62,.53],.31,0,!0);function n(o){const s=new _e([...o,o[0]].map(p=>new le(...p))).getPoints(o.length*5).slice(0,-1);for(const[p,c,z]of Te.triangulateShape(s,[]))x(l(s[p],.48),l(s[c],.48),l(s[z],.48),l(s[z],.48),b,5,1,1,!0);a(o,1.17,[.695,.65,.548],.57,0,!0)}n([[1385,519],[1393,505],[1409,499],[1420,501],[1426,514],[1441,519],[1456,517],[1472,523],[1476,531],[1469,537],[1490,546],[1495,556],[1485,564],[1467,559],[1451,559],[1441,568],[1425,558],[1428,543],[1413,534],[1394,530]]),n([[698,443],[718,451],[733,460],[744,470],[723,465],[710,459],[697,451]]),n([[744,471],[752,464],[770,469],[785,465],[797,469],[800,476],[792,482],[777,478],[764,479]]),n([[812,487],[819,478],[838,483],[856,479],[852,494],[840,498],[830,490],[819,493]]);function r(o,e,s,p){const c=h(o,e,6.3);for(let z=0;z<8;z++){const f=t=>h(o+s*Math.sin(t*Math.PI/4),e+.69*s*Math.cos(t*Math.PI/4),4.7);x(f(z),f(z+1),c,c,z%2?u:p,0,1,1,!0)}x(h(o-.21,e,0),h(o+.21,e,0),h(o+.21,e,5),h(o-.21,e,5),D)}for(const[o,e,s,p,c]of[[1374,506,5,-4,6],[1372,530,7,4,7],[1410,561,7,4,6],[1462,574,9,0,4],[758,459,9,1,6],[799,476,9,-1,4]])for(let z=0;z<c;z++)r(o+s*z,e+p*z,3.7,[.655,.51,.355]);for(const[o,e]of[[1420,481],[1435,495],[1454,489]])r(o,e,6.5,[.175,.56,.73]);for(const[o,e]of[[[.953,.69,.16],[[1434,482,16],[1450,480,14],[1472,490,11],[1454,498,9],[1459,513,7],[1441,508,4],[1438,522,1]]],[[.23,.68,.789],[[1420,486,16],[1424,477,14],[1455,475,10],[1464,484,7],[1440,495,4],[1448,522,1]]]]){const s=new Xe(new be(e.map(z=>h(...z))),56,1.31,7,!1),p=s.attributes.position,c=z=>new N().fromBufferAttribute(p,z);for(let z=0;z<56;z++)for(let f=0;f<7;f++){const t=z*8+f;x(c(t),c(t+1),c(t+9),c(t+8),o)}s.dispose()}}const Pe=[[[837,726],[936,740],[1138,755],[1330,764],[1502,772],[1580,778],[1699,786],[1748,805]],[[815,787],[996,802],[1178,818],[1395,823],[1560,832],[1705,847],[1758,830]],[[1018,862],[1167,876],[1374,882],[1537,888],[1748,913],[1785,918]],[[1015,933],[1141,953],[1305,950],[1449,945],[1616,970],[1749,982],[1788,940],[1758,830],[1634,721],[1514,657],[1417,626]],[[811,672],[925,685],[1061,700],[1243,707],[1411,706],[1511,713],[1634,721]],[[888,567],[955,591],[1058,609],[1179,622],[1314,626],[1417,626]],[[659,495],[682,576],[713,644],[760,681],[837,726]],[[966,310],[978,367],[1018,419],[1104,469],[1218,535],[1310,589],[1417,626]]],Q=(x,h,u=0)=>new N(x-960,u,(h-540)/fe),Dt=`
attribute vec3 feature;
attribute vec3 pigment;
varying vec3 vData,vColor,vNormal,vWorld;
varying vec2 st;
void main(){
  st=uv;vColor=pigment;vData=feature;vNormal=normal;vWorld=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Tt=`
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
    albedo=mix(albedo,plate,.19*(1.-ground.g))*(.94+.12*grain)*(1.-ground.b*.65);
  }else if(kind<7.5){
    vec2 joint=abs(fract(vWorld.xz/2.5)-.5);
    albedo*=.91+.09*grain-.17*smoothstep(.43,.5,max(joint.x,joint.y));
    glow=vec3(.066,.044,.023);
  }else{
    albedo*=.91+.16*grain;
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
}`;function Ut(x){const h=[],u=[],D=[],b=[],l=[],a=[],d=[];let i=1017;const m=()=>(i=i*16807%2147483647)/2147483647,n=new Ne(new Uint8Array(512),128,1);n.needsUpdate=!0;const r=[.94,.886,.774],o=[.85,.808,.706],e=[.73,.68,.575],s=[.35,.369,.36],p=new N,c=new N;let z=-1,f=0;function t(v,g,M,T,W,I=0,G=1,X=1,V=!1){const j=h.length/3;p.subVectors(g,v).cross(c.subVectors(T,v)).normalize(),V&&p.y<0&&p.negate();for(const q of[v,g,M,T])h.push(q.x,q.y,q.z),u.push(p.x,p.y,p.z),D.push(...W),l.push(I,f,z+1);b.push(0,0,G,0,G,X,0,X),a.push(j,j+1,j+2,j,j+2,j+3),d.push(z,z)}for(const[v,g]of Fe.entries()){let B=function(C,P,R,F,O,y,S,U=S,E=0){const _=$(C,P,R,F,O),Z=$(C,P,R,F,O+y);for(let Y=0;Y<4;Y++){const K=(Y+1)%4;t(_[K],_[Y],Z[Y],Z[K],S)}t(...Z,U,E,1,1,!0)};z=g.site;const M=g.type==="villa"||g.type==="town";f=(M?111:0)+m()*90;const T=g.h/Me,[W,I,G,X]=g.roof.map(([C,P])=>Q(C,P+g.h)),V=(W.distanceTo(I)+G.distanceTo(X))/2,j=(W.distanceTo(X)+G.distanceTo(I))/2,q=(C,P,R)=>W.clone().lerp(I,C/V).lerp(X.clone().lerp(G,C/V),R/j).setY(P),$=(C,P,R,F,O)=>[q(C,O,P),q(C+R,O,P),q(C+R,O,P+F),q(C,O,P+F)],te=M?[o,e,r][v%3]:[r,o,[.925,.856,.722]][v%3],oe=$(0,0,V,j,0),H=$(0,0,V,j,T);for(let C=0;C<4;C++){const P=(C+1)%4,R=Math.max(1,Math.round(oe[C].distanceTo(oe[P])/(M?8.7:7.1)));f+=.83,t(oe[P],oe[C],H[C],H[P],te,1,R,g.floors)}B(-.6,-.6,V+1.2,j+1.2,.09,1.1,s,e);for(let C=1;C<g.floors;C++){const P=M?.53:1.28;B(-P,-P,V+2*P,j+2*P,C*T/g.floors-.32,.49,o,e)}const L=Math.max(1,Math.round(V/(M?16:21)));for(let C=0;C<=L;C++){const P=C*V/L;for(const R of[0,j])B(P-.67,R-.95,1.34,1.9,0,T,te,r)}if(M){const C=[.77,.706,.603],P=[.415,.279,.195];B(-.58,-.59,V+1.16,j+1.18,T-.58,.73,C,[.476,.446,.397],2);const R=m()>.5,F=V*(.32+.18*m()),O=R?.36:V-F-.36,y=1.75+m()*2.1;B(O,.3,F,j*.82,T+.18,y,e,[.61,.573,.498],2);for(const E of[.12,j-.62])B(0,E,V,.56,T+.12,1.09,C,r);for(const E of[.18,V-.74])B(E,0,.54,j,T+.12,1.09,C,r);const S=R?F+.85:1.25,U=R?V-1.2:V-F-.85;B(S,j-.18,U-S,3.84,T*.49,.59,P,s);for(let E=S;E<U;E+=1.92)B(E,j-.15,.44,3.97,T*.49+.63,.42,P);for(const E of[S,U-.72])B(E,j+2.88,.75,.67,0,T*.49,P);g.type==="villa"&&(B(O+F*.2,1.4,F*.51,3,T+y+.24,.66,s,[.148,.196,.217]),B(O,j-.53,1.64,1.23,0,T+y,C,r));continue}B(-.87,-.87,V+1.74,j+1.74,T-.47,.77,r,[.536,.509,.47],2);for(const C of[0,j-.7])B(0,C,V,.7,T+.26,1.24,e,r);for(const C of[0,V-.7])B(C,0,.7,j,T+.26,1.24,e,r);if(g.type==="spa")continue;const J=Math.min(V*.31,20),ne=Math.min(j*.25,10),re=(V-J)*(.18+m()*.58),se=j*(.34+m()*.22);if(V>36&&(B(re-2.3,se-.32,J+2.2,ne+2.5,T+.32,.1,[.267,.263,.251]),B(re,se,J,ne,T+.48,2.1,s),B(re-.28,se-.28,J+.55,ne+.56,T+2.58,.37,o,[.578,.551,.486])),g.type==="hotel"||V>63){B(V*.39,j-.15,.22*V,4.3,T/g.floors-.3,.8,e,r);for(const C of[V*.4,V*.59])B(C,j+3,.65,.67,0,T/g.floors,r)}}z=-1;const k=[[740,480],[786,489],[781,500],[735,491]];for(const v of[1.11,1])t(...k.map(([g,M])=>Q(760+(g-760)*v,490+(M-490)*v+33,33/Me+(v===1?.25:0))),v===1?[.1,.72,.85]:r,v===1?5:0,44,12,!0);St(t,Q);const A=new ke;for(const[v,g,M]of[["position",h,3],["normal",u,3],["pigment",D,3],["feature",l,3],["uv",b,2]])A.setAttribute(v,new Se(g,M));return A.setIndex(a),A.computeBoundingSphere(),{mesh:new he(A,new ce({uniforms:{...x,selection:{value:n}},vertexShader:Dt,fragmentShader:Tt,side:Re})),sel:n,owners:d}}const Ct=`out vec2 v;
void main(){
 vec4 world=modelMatrix*vec4(position,1.);
 v=world.xz*vec2(1./1920.,.72/1080.)+.5;
 gl_Position=projectionMatrix*viewMatrix*world;
}`,Vt=["day","winter","evening"];function jt(x,h,u){const D=[],b=new Map,l=new Ze,a=new Ke,d=matchMedia("(pointer:coarse)").matches?6:12;function i(t,k,A,w,v=-1){const g={value:new le(v%4,Math.floor(v/4))},M={value:h.aerial.value},T={value:new le},W=new ce({glslVersion:$e,uniforms:{...h,tile:g,detailMap:M,refinement:T},vertexShader:Ct,fragmentShader:mt.replace("#version 300 es","")}),I=new Ie(A,w/fe);I.rotateX(-Math.PI/2),I.translate(t+A/2-960,0,(k+w/2-540)/fe),I.computeBoundingBox();const G=new he(I,W);G.renderOrder=-5,x.add(G),v>=0&&D.push({index:v,mesh:G,detailMap:M,refinement:T})}for(let t=0;t<16;t++)i(t%4*480,Math.floor(t/4)*270,480,270,t);i(-4800,-2700,11520,2700),i(-4800,1080,11520,2700),i(-4800,0,4800,1080),i(1920,0,4800,1080);let m=[],n=0,r=!1,o=0,e=!1,s=-100;const p=!matchMedia("(pointer:coarse)").matches&&!navigator.connection?.saveData,c=new Set;function z(){for(const t of m){if(n>=2)return;const k=t.key;if(b.has(k)||c.has(k))continue;const A={ready:!1};b.set(k,A),n++,fetch("./media/map/"+k+".webp").then(w=>{if(!w.ok)throw Error(k);return w.blob()}).then(w=>createImageBitmap(w,{colorSpaceConversion:"none"})).then(w=>{!r&&m.some(v=>v.key===k)?(A.img=w,A.ready=!0):(w.close(),b.delete(k))}).catch(()=>{c.add(k),b.delete(k)}).finally(()=>{n--,r||(e=!0,z())})}}function f(t,k,A){if(A){t.updateMatrixWorld(),l.setFromProjectionMatrix(a.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),o=t.isPerspectiveCamera?u.domElement.height*t.projectionMatrix.elements[5]*Math.abs(t.matrixWorld.elements[9])/(2*t.position.y):u.domElement.width*t.zoom/(t.right-t.left);const v=h.light.value.x>.52?2:h.season.value.x>.5?1:0,g=new N;m=[];for(const M of D){const T=M.mesh.geometry.boundingBox;M.mesh.visible=l.intersectsBox(T),M.refinement.value.x=0,M.detailMap.value=h.aerial.value,M.mesh.visible&&(o<1.18&&!(p&&[5,6,9,10].includes(M.index))||(T.getCenter(g).project(t),M.dist=g.x**2+g.y**2,M.mode=v,M.key=Vt[v]+"-"+M.index,m.push(M)))}m.sort((M,T)=>M.dist-T.dist),m.length=Math.min(d,m.length),z()}if(!e&&!A)return!1;e=!1;let w=!1;for(const v of m){const g=b.get(v.key);if(!g?.ready)continue;if(b.delete(v.key),b.set(v.key,g),!g.tex){if(w||k-s<38){e=!0;continue}const T=new Je(g.img);T.flipY=!1,T.needsUpdate=!0,s=k,u.initTexture(T),g.tex=T,g.start=k,w=!0}const M=Math.min(1,(k-g.start)/210);v.detailMap.value=g.tex,v.refinement.value.set(M*ae.smoothstep(o,.96,1.63),v.mode),M<1&&(e=!0)}for(const[v,g]of b){if(b.size<=d)break;!g.ready||m.some(M=>M.key===v)||(g.tex?.dispose(),g.img?.close(),b.delete(v))}return!0}return{update:f,dispose(){r=!0;for(const t of b.values())t.tex?.dispose(),t.img?.close();b.clear()}}}function Pt(x,h=!1){const u=x[0].index!==null,D=new Set(Object.keys(x[0].attributes)),b=new Set(Object.keys(x[0].morphAttributes)),l={},a={},d=x[0].morphTargetsRelative,i=new ke;let m=0;for(let n=0;n<x.length;++n){const r=x[n];let o=0;if(u!==(r.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const e in r.attributes){if(!D.has(e))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+'. All geometries must have compatible attributes; make sure "'+e+'" attribute exists among all geometries, or in none of them.'),null;l[e]===void 0&&(l[e]=[]),l[e].push(r.attributes[e]),o++}if(o!==D.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+". Make sure all geometries have the same number of attributes."),null;if(d!==r.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const e in r.morphAttributes){if(!b.has(e))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+".  .morphAttributes must be consistent throughout all geometries."),null;a[e]===void 0&&(a[e]=[]),a[e].push(r.morphAttributes[e])}if(h){let e;if(u)e=r.index.count;else if(r.attributes.position!==void 0)e=r.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+n+". The geometry must have either an index or a position attribute"),null;i.addGroup(m,e,n),m+=e}}if(u){let n=0;const r=[];for(let o=0;o<x.length;++o){const e=x[o].index;for(let s=0;s<e.count;++s)r.push(e.getX(s)+n);n+=x[o].attributes.position.count}i.setIndex(r)}for(const n in l){const r=Be(l[n]);if(!r)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+n+" attribute."),null;i.setAttribute(n,r)}for(const n in a){const r=a[n][0].length;if(r===0)break;i.morphAttributes=i.morphAttributes||{},i.morphAttributes[n]=[];for(let o=0;o<r;++o){const e=[];for(let p=0;p<a[n].length;++p)e.push(a[n][p][o]);const s=Be(e);if(!s)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+n+" morphAttribute."),null;i.morphAttributes[n].push(s)}}return i}function Be(x){let h,u,D,b=-1,l=0;for(let m=0;m<x.length;++m){const n=x[m];if(h===void 0&&(h=n.array.constructor),h!==n.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(u===void 0&&(u=n.itemSize),u!==n.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(D===void 0&&(D=n.normalized),D!==n.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(b===-1&&(b=n.gpuType),b!==n.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;l+=n.count*u}const a=new h(l),d=new We(a,u,D);let i=0;for(let m=0;m<x.length;++m){const n=x[m];if(n.isInterleavedBufferAttribute){const r=i/u;for(let o=0,e=n.count;o<e;o++)for(let s=0;s<u;s++){const p=n.getComponent(o,s);d.setComponent(o+r,s,p)}}else a.set(n.array,i);i+=n.count*u}return b!==void 0&&(d.gpuType=b),d}function Bt(x){const h=[];function u(l,a,d,i,m,n=0){const r=l.index?l.toNonIndexed():l;r.translate(a,d,i),r.deleteAttribute("uv");const o=new Float32Array(r.attributes.position.count*2);for(let e=0;e<o.length;e+=2)o[e]=m,o[e+1]=n;r.setAttribute("part",new We(o,2)),h.push(r)}const D=(l,a,d,...i)=>u(new Ce(l,a,d),...i),b=(l,a,d,...i)=>u(new ot(1,7,5).scale(l,a,d),...i);if(x){let l=function(a,d){const i=[],m=a.map(([o,e,s,p])=>[[-e+.16,o,s],[-e,o,s+.19],[-e,o,p-.19],[-e+.16,o,p],[e-.16,o,p],[e,o,p-.19],[e,o,s+.19],[e-.16,o,s]]);for(let o=1;o<m.length;o++){const e=m[o-1],s=m[o];for(let p=0;p<8;p++){const c=(p+1)%8;i.push(...e[p],...e[c],...s[p],...s[p],...e[c],...s[c])}}const n=m.at(-1);for(let o=1;o<7;o++)i.push(...n[0],...n[o],...n[o+1]);const r=new ke;r.setAttribute("position",new Se(i,3)),r.computeVertexNormals(),u(r,0,0,0,d)};l([[.17,.82,-2.11,2.13],[.52,.94,-2.26,2.24],[.79,.92,-2.23,2.2],[.95,.84,-2.08,1.4]],0),l([[.93,.85,-1.98,1.44],[1.43,.704,-1.28,.57]],1),l([[1.42,.72,-1.35,.6],[1.49,.66,-1.27,.49]],0),D(1.15,.24,.035,0,.5,2.25,2),D(.52,.14,.04,0,.49,-2.27,5);for(const a of[-1,1]){D(.48,.16,.08,a*.55,.71,2.23,3),D(.48,.2,.08,a*.56,.74,-2.23,4),D(.22,.13,.17,a*.97,1.04,.78,0),u(new Ce(.06,.55,.105).rotateZ(.28*a),a*.79,1.18,-.38,2);for(const d of[-1.46,1.45])u(new ye(.34,.34,.24,10).rotateZ(Math.PI/2),.84*a,.34,d,2),u(new ye(.2,.2,.024,8).rotateZ(Math.PI/2),.965*a,.34,d,5)}}else{u(new ye(.218,.164,.6,7).scale(1,1,.73),0,1.16,0,0),b(.215,.14,.155,0,1.4,0,0),b(.15,.188,.157,0,1.65,.021,6),b(.16,.14,.16,0,1.737,-.012,7);for(const l of[-1,1])b(.094,.268,.105,l*.1,.685,0,8,l),b(.074,.237,.08,l*.1,.281,0,8,2*l),b(.088,.076,.16,l*.1,.078,.05,5,2*l),b(.074,.173,.076,l*.235,1.29,0,0,3*l),b(.059,.183,.06,l*.243,1.015,.05,6,3*l)}return Pt(h)}const Et=`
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
}`,Gt=`
varying vec2 loc;
void main(){
 loc=position.xz;
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
}`,Rt=`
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
}`,It=[15986661,3160386,8492187,14013643,16316143,2177097,10240819,10788500],Wt=[14598305,16775650,2974068,16051164,9652279,14722355,3424075,6849667,14993343];function Ee(x,h,u){const D=[],b=new Qe;let l=u?831:34;const a=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(const[e,s,p=2.58,c=0,z=!0]of u?Ae:At){const f=kt(e,p,z,u);for(let t=0;t<s;t++){const k=f.period*(t+.12+.67*a())/s,A=!u&&a()<.38;for(let w=0;w<=(A?1:0);w++){const v=u?1.97+a()*.22:2.08+a()*.43,g=u?It:Wt;D.push({path:f,offset:k+w*.16,lane:A?(w?1:-1)*1.04:c,color:g[Math.floor(a()*g.length)],scale:v,cadence:Math.PI*2*p/(v*1.31),phase:a()*6.28,tone:a(),length:u?.91+a()*.22:1,height:u?.93+a()*.27:1})}}}const d=u?{CAR:1}:{},i=Bt(u),m=new Float32Array(D.length*3);i.setAttribute("person",new we(m,3));const n=new Ue(i,new ce({uniforms:h,defines:d,vertexShader:Et,fragmentShader:"varying vec3 rgb; void main(){ gl_FragColor=vec4(rgb,1.); }"}),D.length);n.instanceMatrix.setUsage(et);const r=new Ie(u?6:3,u?14:1.2).rotateX(-Math.PI/2).translate(0,.017,u?3.5:0),o=new Ue(r,new ce({uniforms:h,defines:d,vertexShader:Gt,fragmentShader:Rt,transparent:!0,depthWrite:!1}),D.length);return o.instanceMatrix=n.instanceMatrix,n.frustumCulled=o.frustumCulled=!1,x.add(n,o),D.forEach((e,s)=>{n.setColorAt(s,new pe().setHex(e.color,tt)),m.set([e.cadence,e.phase,e.tone],s*3)}),e=>{for(let s=0;s<D.length;s++){const{path:p,offset:c,lane:z,scale:f,height:t,length:k}=D[s];p.sample(e+c,z,b),b.scale.set(f,f*t,f*k),b.updateMatrix(),n.setMatrixAt(s,b.matrix)}n.instanceMatrix.needsUpdate=!0}}function Ft(x,h){const u={value:0},D={light:h.light,elapsed:u},b=Ee(x,D,!0),l=Ee(x,D,!1);function a(d){u.value+=d,b(u.value),l(u.value)}return a(0),a}function Ht(x,h,u,D){let b=315;const l=()=>(b=b*16807%2147483647)/2147483647,a=(k,A)=>{const w=document.createElement("canvas");return w.width=k,w.height=A,w.getContext("2d",{willReadFrequently:!0})},d=new ee(D),i=a(960,540);i.drawImage(x,0,0,960,540);const m=i.getImageData(0,0,960,540).data;i.drawImage(h,0,0,960,540),i.strokeStyle="#0f0",i.lineWidth=10;for(const k of Pe){i.beginPath();for(const[A,w]of k)i.lineTo(A/2,w/2);i.stroke()}for(const[k]of Ae){i.beginPath();for(const[A,w]of k)i.lineTo(A*960/1672,w*540/940);i.stroke()}const n=a(960,540);n.strokeStyle="white",n.lineWidth=7;for(const k of[...Pe,...Ae.map(([A])=>A.map(([w,v])=>[w*1920/1672,v*1080/940]))]){n.beginPath();for(const[A,w]of k)n.lineTo(A/2,w/2);n.stroke()}const r=n.getImageData(0,0,960,540).data,o=i.getImageData(0,0,960,540).data,e=[],s=[],p=h.getContext("2d");p.save(),p.globalCompositeOperation="lighter";const c=a(64,64),z=c.createRadialGradient(32,32,0,32,32,32);z.addColorStop(0,"rgba(0,0,255,.74)"),z.addColorStop(.55,"rgba(0,0,255,.46)"),z.addColorStop(1,"rgba(0,0,255,0)"),c.fillStyle=z,c.fillRect(0,0,64,64);for(let k=0;k<9400;k++){const A=90+l()*1710,w=152+l()*829,v=4*(Math.floor(A/2)+Math.floor(w/2)*960),[g,M,T]=[m[v],m[v+1],m[v+2]];if(o[v+1]>55||o[v+2]>60||o[v]>14||M<T+28||M<g-4||M>136||M<44)continue;const W=4.2+l()*6.9,I=Q(A,w+3),G=l();e.push(I.x,0,I.z),p.drawImage(c.canvas,A-2.06*W,w-.74*W,W*3,W*1.92),s.push(W,W*(1.05+l()*.54),G)}for(const[k,A,w,v]of ue){if(r[4*(Math.floor(k/2)+960*Math.floor(A/2))]>0)continue;const g=Q(k,A);e.push(g.x,0,g.z),s.push(w,w*v,l()),p.drawImage(c.canvas,k-w*1.84,A-.85*w,w*3,w*1.8)}p.restore();const f=new nt;f.setAttribute("position",new Se([-1,0,0,1,0,0,-1,2,0,1,2,0],3)),f.setIndex([0,1,2,2,1,3]),f.setAttribute("base",new we(new Float32Array(e),3)),f.setAttribute("size",new we(new Float32Array(s),3)),f.instanceCount=e.length/3;const t=new he(f,new ce({uniforms:{...u,crown:{value:d}},vertexShader:`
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
      }`}));return t.frustumCulled=!1,{trees:t,sprite:d}}let de,Ge;function Lt(x,[h,u,D,b,l]){const a=new lt({alpha:!1,antialias:!0,powerPreference:"high-performance"}),d=new ct;d.background=new pe(7046014);const i=new ee(x),m=new ee(ht());i.anisotropy=m.anisotropy=Math.min(4,a.capabilities.getMaxAnisotropy()),i.flipY=m.flipY=!1;const n=new ee(D);n.flipY=!1,n.anisotropy=i.anisotropy;const r=new ee(h);r.wrapS=r.wrapT=ft,r.anisotropy=i.anisotropy;const o=new ee(b),e=new ee(l);o.flipY=e.flipY=!1;const s={evening:{value:e},winter:{value:o},facade:{value:r},rooftop:{value:n},orbitView:{value:0},aerial:{value:i},lights:{value:m},light:{value:new ut},season:{value:new N}},p=jt(d,s,a),c=Ft(d,s),{mesh:z,sel:f,owners:t}=Ut(s);z.renderOrder=-2;const k=z.material,A=new dt({side:Re,colorWrite:!1});d.add(z);const{trees:w,sprite:v}=Ht(x,m.image,s,u);return d.add(w),{renderer:a,scene:d,uniforms:s,mesh:z,trees:w,buildingMaterial:k,depth:A,sel:f,owners:t,terrain:p,step:c,dispose(){p.dispose(),e.dispose(),o.dispose(),z.material===A?k.dispose():A.dispose(),v.dispose(),r.dispose(),n.dispose(),f.dispose(),i.dispose(),m.dispose(),d.traverse(g=>{g.geometry?.dispose(),g.material?.dispose(),g.isInstancedMesh&&g.dispose()}),a.dispose(),a.forceContextLoss()}}}function Yt(x,h,u,D,b,l=!1){clearTimeout(Ge);const a=de||Lt(h,b);de=null;const{renderer:d,scene:i,uniforms:m,mesh:n,trees:r,terrain:o,step:e,sel:s,owners:p}=a;r.visible=!l,n.material=l?a.depth:a.buildingMaterial,m.orbitView.value=l?0:1;const c=d.domElement;c.className="",c.style.pointerEvents="",c.style.cursor="";const z=st(d),f=l?new at(-960,960,540,-540,1,9e3):new rt(26,1,3,14e3),t=l?null:new it(f,c);t?(t.enableDamping=!0,t.dampingFactor=.086,t.minPolarAngle=.18,t.maxPolarAngle=1.14,t.zoomSpeed=.82,t.rotateSpeed=.67,t.screenSpacePanning=!1,t.autoRotate=!Ve,t.autoRotateSpeed=.8):(c.className="sky",c.style.pointerEvents="none");const k={free:2208919,taken:14247773,held:15510595};let A=!1,w,v=-1,g=-1,M=!0,T=0,W=!1;function I(){for(const[y,S]of vt.entries()){const U=y===v||y===g?16764806:A?k[w(S)]:0;s.image.data.set([U>>16,U>>8&255,U&255,U?185:0],y*4)}s.needsUpdate=!0,M=!0}let G=0,X=!1,V=null,j=!1;const q={t:0},$=new N;function B(){j=!0,t&&(t.autoRotate=!1),je.killTweensOf(q),X=!1,V=null}function te(y,S,U,E,_,Z=!1){B();const Y=t.target.clone(),K=t.getDistance(),ve=ae.clamp(G/S,t.minDistance,t.maxDistance),ge=$.subVectors(f.position,t.target),xe=Math.atan2(ge.x,ge.z),He=Math.acos(ge.y/K),Le=Math.atan2(Math.sin(U-xe),Math.cos(U-xe)),Oe=Z?.052:Math.min(.12,Y.distanceTo(y)/4200);X=!0,V=Z?U:null,q.t=0,je.to(q,{t:1,duration:gt(_),ease:"power2.inOut",overwrite:!0,onUpdate(){const ie=q.t,De=Math.sin(Math.PI*ie)*Oe,qe=K*Math.pow(ve/K,ie)*(1+De),Ye=ae.lerp(He,E,ie)-De*.76;t.target.lerpVectors(Y,y,ie),$.setFromSphericalCoords(qe,Ye,xe+Le*ie),f.position.copy(t.target).add($),f.lookAt(t.target),M=!0},onComplete(){X=!1,V=null,t.update(0),M=!0}})}function oe({x:y,y:S,k:U,offset:E=0,angle:_,tilt:Z},Y=1.14){const K=U===1,ve=Q(y-E,S,K?0:10);te(ve,U,_??(K?.17:t.getAzimuthalAngle()),Z??(K?.81:.98),Y)}let H,L;function J(){if(H=x.clientWidth,L=x.clientHeight,!H||!L||((c.clientWidth!==H||c.clientHeight!==L)&&d.setSize(H,L),l))return;const y=Math.min(H/1680,L/1100)*(H<750?1.68:1),S=G;f.aspect=H/L,G=L/(2*y*Math.tan(ae.degToRad(f.fov/2))),t.minDistance=G/5.75,t.maxDistance=G*1.18,S&&f.position.sub(t.target).multiplyScalar(G/S).add(t.target),f.updateProjectionMatrix(),M=!0}const ne=new ResizeObserver(J);l||ne.observe(x),x.append(c),J(),t&&(f.position.setFromSphericalCoords(G,.81,.17),t.update(0),t.addEventListener("start",B));function re(y,S){(x.clientWidth!==H||x.clientHeight!==L)&&J();const U=Q(y.x,y.y);f.position.copy(U).add(new N(0,2300*fe,2300*Me)),f.lookAt(U),f.left=-H/(2*S),f.right=-f.left,f.top=L/(2*S),f.bottom=-f.top,f.updateProjectionMatrix(),M=!0}const se=new pt;function C(y){const S=new le(y.clientX/H*2-1,1-y.clientY/L*2);se.setFromCamera(S,f);const U=se.intersectObject(n,!1)[0];return U?p[U.faceIndex]:-1}if(t){let y;c.onpointerleave=()=>{v=-1,I()},c.onpointerdown=S=>{v=-1,I(),B(),y=S.isPrimary&&S.button===0?[S.clientX,S.clientY]:null},c.onpointercancel=()=>{y=null},c.onpointerup=S=>{const U=y;if(y=null,U&&S.isPrimary&&Math.hypot(U[0]-S.clientX,U[1]-S.clientY)<6){const E=C(S);E>=0&&D(E)}},c.onpointermove=S=>{if(S.buttons){y&&Math.hypot(y[0]-S.clientX,y[1]-S.clientY)>=6&&(y=null);return}const U=C(S);U!==v&&(v=U,c.style.cursor=U>=0?"pointer":"grab",I())},t.addEventListener("change",()=>M=!0)}let P=0,R=!Ve;function F(y,S=0){if(W)return;const U=o.update(f,y,M);if(!M&&!U&&!R)return;R&&e(S),z(y),d.render(i,f);const E=M&&t;M=!1,E&&u((_,Z)=>{const Y=Q(_,Z+8,12).project(f);return[(Y.x+1)*H/2,(1-Y.y)*L/2]})}function O(y){if(T=requestAnimationFrame(O),document.hidden||document.querySelector("dialog[open]")){P=0;return}const S=P?Math.min(.05,(y-P)/1e3):0;if(P=y,!t){F(y,S);return}const U=t.target,E=ae.clamp(U.x,-928,928)-U.x,_=ae.clamp(U.z,-721,721)-U.z;(E||_)&&(U.x+=E,U.z+=_,f.position.x+=E,f.position.z+=_,M=!0),X||t.update(S),F(y,S)}if(!a.compiled){const y=new he(n.geometry,l?a.buildingMaterial:a.depth);i.add(y),a.compiled=d.compileAsync(i,f),i.remove(y)}return a.compiled.then(()=>{W||(l&&!a.warmed&&(r.visible=!0,n.material=a.buildingMaterial,d.setScissor(0,0,4,4),d.setScissorTest(!0),d.render(i,f),d.setScissorTest(!1),r.visible=!1,n.material=a.depth),a.warmed=!0,F(performance.now()),c.classList.add("loaded"),T=requestAnimationFrame(O))}),{project:re,motion(y){R=y,t&&(t.autoRotate=R&&!j)},fly:oe,turn(y){const S=t.getAzimuthalAngle(),U=(X&&V!==null?V:S)+y*Math.PI/3;te(t.target.clone(),G/t.getDistance(),U,.96,1.08,!0)},select(y){g=y,v=-1,I()},zoom(y){te(t.target.clone(),G/t.getDistance()*y,t.getAzimuthalAngle(),t.getPolarAngle(),.42)},light(y){m.light.value.fromArray(y),m.season.value.fromArray(y,4),i.background.set(5792329).lerp(new pe(14739181),y[4]).lerp(new pe(595492),y[0]),M=!0},availability(y,S){A=y,w=S,I()},dispose(){W=!0,ne.disconnect(),cancelAnimationFrame(T),B(),t?.dispose(),c.onpointercancel=c.onpointermove=c.onpointerup=c.onpointerdown=c.onpointerleave=null,de=a,Ge=setTimeout(()=>{a.dispose(),de=null},1800)}}}export{Yt as orbit};
