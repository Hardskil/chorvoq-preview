import{A as pe,w as he,z as $,l as _,V as re,aj as ae,y as ve,ak as ge,a as be,M as xe,S as ye,d as we,C as ze,ab as ke,al as Ae,E as Me}from"./hotelBuilding-BtSlilAm.js";import{s as de,f as ie,g as ue}from"./index-DZYVJKGr.js";function Ce(n,r=!1){const y=n[0].index!==null,T=new Set(Object.keys(n[0].attributes)),j=new Set(Object.keys(n[0].morphAttributes)),G={},p={},h=n[0].morphTargetsRelative,w=new pe;let D=0;for(let e=0;e<n.length;++e){const l=n[e];let b=0;if(y!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const t in l.attributes){if(!T.has(t))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+'. All geometries must have compatible attributes; make sure "'+t+'" attribute exists among all geometries, or in none of them.'),null;G[t]===void 0&&(G[t]=[]),G[t].push(l.attributes[t]),b++}if(b!==T.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". Make sure all geometries have the same number of attributes."),null;if(h!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const t in l.morphAttributes){if(!j.has(t))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+".  .morphAttributes must be consistent throughout all geometries."),null;p[t]===void 0&&(p[t]=[]),p[t].push(l.morphAttributes[t])}if(r){let t;if(y)t=l.index.count;else if(l.attributes.position!==void 0)t=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". The geometry must have either an index or a position attribute"),null;w.addGroup(D,t,e),D+=t}}if(y){let e=0;const l=[];for(let b=0;b<n.length;++b){const t=n[b].index;for(let o=0;o<t.count;++o)l.push(t.getX(o)+e);e+=n[b].attributes.position.count}w.setIndex(l)}for(const e in G){const l=me(G[e]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+e+" attribute."),null;w.setAttribute(e,l)}for(const e in p){const l=p[e][0].length;if(l===0)break;w.morphAttributes=w.morphAttributes||{},w.morphAttributes[e]=[];for(let b=0;b<l;++b){const t=[];for(let d=0;d<p[e].length;++d)t.push(p[e][d][b]);const o=me(t);if(!o)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+e+" morphAttribute."),null;w.morphAttributes[e].push(o)}}return w}function me(n){let r,y,T,j=-1,G=0;for(let D=0;D<n.length;++D){const e=n[D];if(r===void 0&&(r=e.array.constructor),r!==e.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(y===void 0&&(y=e.itemSize),y!==e.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(T===void 0&&(T=e.normalized),T!==e.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(j===-1&&(j=e.gpuType),j!==e.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;G+=e.count*y}const p=new r(G),h=new he(p,y,T);let w=0;for(let D=0;D<n.length;++D){const e=n[D];if(e.isInterleavedBufferAttribute){const l=w/y;for(let b=0,t=e.count;b<t;b++)for(let o=0;o<y;o++){const d=e.getComponent(b,o);h.setComponent(b+l,o,d)}}else p.set(e.array,w);w+=e.count*y}return j!==void 0&&(h.gpuType=j),h}const Ue=([n,r])=>new _(1920*n/1672-960,0,(1080*r/940-540)/de),le=[[469,51],[510,58],[610,78],[858,128],[1091,181],[1290,225],[1546,283],[1700,317]],De=[[674,675],[724,678],[887,695],[1040,709],[1251,718],[1405,726],[1495,738],[1509,734],[1500,712],[1455,681],[1340,619],[1316,613],[1196,614],[1103,613],[1e3,610],[893,600],[802,589],[731,569],[693,560],[648,576],[673,595],[711,624],[674,634],[653,645],[654,659]],Te=[[888,755],[999,765],[1091,770],[1261,774],[1413,785],[1520,799],[1550,805],[1547,840],[1522,864],[1451,859],[1264,824],[1139,830],[994,836],[899,819],[877,810],[880,782]],Ve=[[847,275],[858,210],[929,215],[1e3,226],[1040,242],[1058,259],[1031,301],[1022,361],[978,416],[949,425],[902,402],[859,372],[843,351]],je=[[1119,493],[1140,531],[1188,548],[1261,572],[1314,587],[1322,556],[1286,548],[1246,532],[1167,501]],Be=[[306,310],[304,290],[330,275],[365,264],[425,283],[491,309],[492,327],[482,347],[428,364],[398,358],[358,333]],Ge=[[880,151],[882,178],[870,196],[871,210],[879,222],[891,225],[906,222],[913,210],[911,195],[894,177],[890,151],[889,141],[884,137],[880,141]].map(([n,r])=>[n*1672/1920,r*940/1080]),Ie=[[le,11,39,3.3,!1],[le.slice().reverse(),10,36,3.3,!1],[De,15,11.8,1.6],[Te,10,13,1.75],[Ve,6,10,1.8],[je,5,10,1.6],[Be,5,9.5,1.2],[Ge,2,7.2,.1]],Le=[[[[1185,444],[1199,416],[1222,404],[1267,402],[1291,421],[1303,454],[1310,490],[1302,507],[1266,513],[1230,498],[1203,472]],16],[[[623,470],[640,473],[704,477],[758,480],[747,483],[687,481],[628,476],[607,466]],11],[[[643,313],[656,297],[688,289],[720,298],[727,314],[708,326],[673,327],[651,322]],8],[[[708,246],[744,266],[809,268],[832,259],[818,272],[753,272],[710,257]],9],[[[859,199],[862,213],[870,225],[880,231],[897,232],[914,227],[921,216],[923,200],[921,201],[919,215],[913,225],[897,230],[880,229],[872,224],[864,213],[861,198]].map(([n,r])=>[n*1672/1920,r*940/1080]),5],[[[622,498],[657,505],[651,517],[629,512],[606,505],[600,516],[615,545],[655,549],[671,552],[632,556],[611,549],[592,506]],6],[[[295,427],[330,485],[355,503],[456,513],[481,533],[464,519],[414,513],[343,503],[313,461]],4],[[[557,604],[576,597],[611,597],[629,608],[604,633],[581,632],[563,622]],5],[[[795,638],[914,647],[1096,659],[1274,666],[1348,671],[1270,676],[1093,670],[916,658],[788,646]],13],[[[911,748],[1068,760],[1245,766],[1430,778],[1485,785],[1413,780],[1253,770],[1050,763],[918,752]],11],[[[1024,537],[1115,536],[1108,547],[1073,546],[1025,544],[939,536],[837,517],[928,527]],8],[[[1155,435],[1161,423],[1183,416],[1199,405],[1186,424],[1166,435],[1163,462],[1170,481],[1161,465]],7]];function Fe(n,r,y=!0,T=!0){const j=new $(n.map(Ue),y);j.arcLengthDivisions=n.length*36;const G=j.getLength(),p=Math.ceil(G/2),h=j.getSpacedPoints(p),w=o=>h[y?(o+p)%p:Math.min(p,Math.max(0,o))],D=new Float32Array(p+1),e=new Float32Array(p+1),l=new _,b=new _;for(let o=0;o<=p;o++)l.subVectors(w(o),w(o-6)).normalize(),b.subVectors(w(o+6),w(o)).normalize(),D[o]=T&&y?r/(1+1.7*(1-l.dot(b))):r;for(let o=1;o<=p;o++){let d=0;for(let v=-5;v<=5;v++)d+=D[(o+v+p)%p];e[o]=e[o-1]+h[o].distanceTo(h[o-1])*11/d}const t=e[p];return{period:t,length:G,sample(o,d,v){const k=o%t;let f=0,z=p;for(;z-f>1;){const A=f+z>>1;e[A]<k?f=A:z=A}const E=(k-e[f])/(e[z]-e[f]);l.subVectors(w(f+2),w(f-2)).normalize(),b.subVectors(w(z+2),w(z-2)).normalize(),l.lerp(b,E).normalize(),v.position.lerpVectors(h[f],h[z],E),v.position.x-=l.z*d,v.position.z+=l.x*d,v.position.y=.32,v.rotation.y=Math.atan2(l.x,l.z)}}}const ee=[],q=[];for(const[n,r]of ie.entries()){if(r.type==="spa"||r.type==="hotel"||r.site<0)continue;const y=r.type==="villa"||r.type==="town",[T,j,G,p]=r.roof,h=T[1]<p[1]?T:p,w=j[1]<G[1]?j:G,D=Math.hypot(w[0]-h[0],w[1]-h[1]);if(D<10)continue;const e=(t,o)=>[h[0]+(w[0]-h[0])*t,h[1]+(w[1]-h[1])*t+r.h-o],l=r.h*(y?.53:.43);ee.push([e(-.04,l),e(.29,l-.77),e(.61,l+.67),e(1.04,l)]),ee.push([e(.5,-.12),e(.5,l)]);const b=Math.max(3,Math.round(D/(y?7:8)));for(let t=0;t<b;t++){const o=(t+.42)/b,d=(t+n)%3===1,v=(y?2.55:4.9)*(.8+.36*Math.sin(n*7.1+t*3.86)**2),[k,f]=e(o,l+v*(d?.93:1.41));q.push([k,f,d?v*.81:v,d?.61:1.27]),!y&&Math.abs(o-.5)>.1&&q.push([...e(o,4.3),2.05,.67])}}for(const n of[-1,1])for(let r=0;r<5;r++)q.push([892+n*(29+r*4),227+r*.95,2.25,.73]),r%2===0&&q.push([892+n*(32+r*4),223+r*.95,3.95,1.56]);ee.push([[941,848],[940,862],[937,875]]);for(const[n,r]of[[910,856],[921,860],[932,859],[948,860]])q.push([n,r,3.6,1.22]);for(const[n,r]of[[675,444],[693,450],[706,463],[728,475],[744,486],[779,495],[807,501],[844,506],[878,509]])q.push([n,r,4.3,1.14]);function Ee(n,r,y=!1){const T=[.935,.85,.69],j=[.28,.26,.23],G=[.165,.681,.74],p=(t,o)=>r(t.x,t.y,o);function h(t,o,d,v,k=0,f=!1){const z=new $(t.map(([i,a])=>new _(i,a,0)),f),E=k===8?t.length*10:Math.ceil(z.getLength()/3);let A;for(let i=0;i<=E;i++){const a=z.getPoint(i/E),M=z.getTangent(i/E),m=r(a.x-M.y*o/2,a.y+M.x*o/2,v),W=r(a.x+M.y*o/2,a.y-M.x*o/2,v);i&&n(A.u,A.v,W,m,d,k,1,1,!0),A={u:m,v:W}}}const w=[[-2400,-580],[-300,-96],[290,20],[428,43],...le.map(([t,o])=>[t*1920/1672,o*1080/940]),[2190,420],[4550,1120]];if(y||h(w,12,[.51,.49,.446],.075,8),y||h(w,10.8,[.295,.31,.323],.15,8),y||h(w,.19,[.785,.762,.655],.23,8),!y)for(const t of ee)h(t,2.8,[.63,.58,.486],.125,6);if(!y){let k=function(A,i,a,M){const W=new $(A.map(([H,F])=>new _(H,F,0)),!0).getPoints(64).slice(0,-1).map(H=>new re(H.x,H.y));for(const[H,F,N]of ae.triangulateShape(W,[]))n(p(W[H],i),p(W[F],i),p(W[N],i),p(W[N],i),a,M,1,1,!0)},f=function(A,i,a,M,m,W,H,F=0){const N=[[A-a/2,i-M/2],[A+a/2,i-M/2],[A+a/2,i+M/2],[A-a/2,i+M/2]],c=(s,S)=>r(...N[s%4],S);for(let s=0;s<4;s++)n(c(s,m),c(s+1,m),c(s+1,W),c(s,W),H,F);n(...N.map(s=>r(...s,W)),H,0,1,1,!0)};const t=[.342,.341,.337],o=[.782,.711,.596],d=[[884,128],[885,148],[888,176],[889,192]];h(d,22,o,.105,8),h(d,19.6,t,.19,8),h([[884,132],[885,148],[888,182]],.23,T,.26,8);const v=[[864,203],[867,194],[878,185],[895,184],[910,188],[918,198],[917,212],[911,222],[901,229],[886,230],[874,225],[866,216]];k(v,.28,t,8),h([...v.slice(3),...v.slice(0,3)],.73,o,.34,8),f(885,150,3.7,8,.22,1.8,o),f(885,150,3.5,7.6,1.8,5.1,[.23,.31,.35],10);for(const A of[874.8,895.2])for(const i of[147.5,152.5])f(A,i,1.05,1,.15,8,T);f(885,150,23,8.9,7.45,7.88,j),f(885,150,24,9,7.88,8.65,o);const z=[[875,213],[881,216],[895,217],[906,213],[902,218],[889,221],[880,219]];k(z,.38,[.289,.36,.163],0),h(z,.58,o,.46,8,!0);const E=Array.from({length:14},(A,i)=>[890+14.7*Math.cos(i*Math.PI/7),201+6.4*Math.sin(i*Math.PI/7)]);k(E,.4,[.212,.525,.528],5),h(E,1.18,o,.54,8,!0),h([[866,234],[889,232],[916,233]],8.4,[.735,.664,.539],.2,7),h([[893,228],[894,236],[895,246]],24.1,[.758,.699,.6],.41,7);for(const A of[881,904])h([[A,228],[A+1.1,241]],.65,j,.52,8);for(const A of[882,886,900,904]){const i=(a,M)=>r(A+.32*Math.cos(a*Math.PI/2),230+.24*Math.sin(a*Math.PI/2),M);for(let a=0;a<4;a++)n(i(a,0),i(a+1,0),i(a+1,1.74),i(a,1.74),j),n(i(a,1.74),i(a+1,1.74),i(a+1,2.03),i(a,2.03),T,4)}}const D=[[670,435],[687,431],[737,457],[805,469],[866,480],[890,502],[875,513],[795,511],[730,493],[701,471]],e=D.map(t=>new re(...t));for(const[t,o,d]of ae.triangulateShape(e,[]))n(p(e[t],.28),p(e[o],.28),p(e[d],.28),p(e[d],.28),[.773,.715,.583],7,1,1,!0);h(D,1.9,[.673,.62,.53],.31,0,!0);function l(t){const d=new ge([...t,t[0]].map(v=>new re(...v))).getPoints(t.length*5).slice(0,-1);for(const[v,k,f]of ae.triangulateShape(d,[]))n(p(d[v],.48),p(d[k],.48),p(d[f],.48),p(d[f],.48),G,5,1,1,!0);h(t,1.17,[.695,.65,.548],.57,0,!0)}l([[1385,519],[1393,505],[1409,499],[1420,501],[1426,514],[1441,519],[1456,517],[1472,523],[1476,531],[1469,537],[1490,546],[1495,556],[1485,564],[1467,559],[1451,559],[1441,568],[1425,558],[1428,543],[1413,534],[1394,530]]),l([[698,443],[718,451],[733,460],[744,470],[723,465],[710,459],[697,451]]),l([[744,471],[752,464],[770,469],[785,465],[797,469],[800,476],[792,482],[777,478],[764,479]]),l([[812,487],[819,478],[838,483],[856,479],[852,494],[840,498],[830,490],[819,493]]);function b(t,o,d,v){const k=r(t,o,6.3);for(let f=0;f<8;f++){const z=E=>r(t+d*Math.sin(E*Math.PI/4),o+.69*d*Math.cos(E*Math.PI/4),4.7);n(z(f),z(f+1),k,k,f%2?T:v,0,1,1,!0)}n(r(t-.21,o,0),r(t+.21,o,0),r(t+.21,o,5),r(t-.21,o,5),j)}for(const[t,o,d,v,k]of[[1374,506,5,-4,6],[1372,530,7,4,7],[1410,561,7,4,6],[1462,574,9,0,4],[758,459,9,1,6],[799,476,9,-1,4]])for(let f=0;f<k;f++)b(t+d*f,o+v*f,3.7,[.655,.51,.355]);for(const[t,o]of[[1420,481],[1435,495],[1454,489]])b(t,o,6.5,[.175,.56,.73]);for(const[t,o]of[[[.953,.69,.16],[[1434,482,16],[1450,480,14],[1472,490,11],[1454,498,9],[1459,513,7],[1441,508,4],[1438,522,1]]],[[.23,.68,.789],[[1420,486,16],[1424,477,14],[1455,475,10],[1464,484,7],[1440,495,4],[1448,522,1]]]]){const d=new ve(new $(o.map(f=>r(...f))),56,1.31,7,!1),v=d.attributes.position,k=f=>new _().fromBufferAttribute(v,f);for(let f=0;f<56;f++)for(let z=0;z<7;z++){const E=f*8+z;n(k(E),k(E+1),k(E+9),k(E+8),t)}d.dispose()}}const Ne=[[[837,726],[936,740],[1138,755],[1330,764],[1502,772],[1580,778],[1699,786],[1748,805]],[[815,787],[996,802],[1178,818],[1395,823],[1560,832],[1705,847],[1758,830]],[[1018,862],[1167,876],[1374,882],[1537,888],[1748,913],[1785,918]],[[1015,933],[1141,953],[1305,950],[1449,945],[1616,970],[1749,982],[1788,940],[1758,830],[1634,721],[1514,657],[1417,626]],[[811,672],[925,685],[1061,700],[1243,707],[1411,706],[1511,713],[1634,721]],[[888,567],[955,591],[1058,609],[1179,622],[1314,626],[1417,626]],[[659,495],[682,576],[713,644],[760,681],[837,726]],[[966,310],[978,367],[1018,419],[1104,469],[1218,535],[1310,589],[1417,626]]],Z=(n,r,y=0)=>new _(n-960,y,(r-540)/de),Se=`
attribute vec3 feature;
attribute vec3 pigment;
varying vec3 vData,vColor,vNormal,vWorld;
varying vec2 st;
void main(){
  st=uv;vColor=pigment;vData=feature;vNormal=normal;vWorld=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,We=`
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
  }else if(kind>9.5){
    vec3 view=normalize(cameraPosition-vWorld);
    vec3 refl=reflect(-view,n);
    float sky=smoothstep(-.05,.32,refl.y+.054*sin(27.*refl.x));
    float blinds=band(abs(st.x-.5)-.393,.073,fw.x);
    float frame=band(fract(st.x*3.)-.5,.025,fw.x*3.);
    float lit=hash(vec2(vData.y,42.));
    albedo=mix(albedo,vec3(.38,.51,.58),sky*.62);
    albedo=mix(albedo,vec3(.762,.627,.433),blinds*.45);
    albedo*=.64+.32*st.y-.33*frame;
    glow=vec3(.91,.53,.222)*(.35+.42*lit)*step(.36,lit)*(1.-.81*frame)*(.49+.51*st.y);
    if(kind>10.5){albedo*=1.12;glow*=.18;}
  }else{
    albedo*=.91+.16*grain;
  }
  float snow=season.x*smoothstep(.36,.86,n.y)*(kind>5.5?.25:kind>4.5?0.:1.);
  albedo=mix(albedo,vec3(.9,.94,.97)*(.93+.075*grain),snow*.95);
  vec3 direct=mix(vec3(1.,.91,.72),vec3(1.27,.53,.19),dusk);
  float facing=dot(n,normalize(vec3(.97,.6,.13)));
  vec3 day=albedo*(vec3(.625,.613,.611)+.13*n.y+direct*sun*.49+.116*facing);
  day*=1.+light.w*.20;
  vec3 dark=albedo*(vec3(.245,.322,.461)+n.y*.047+sun*.045)+vec3(.009,.019,.04);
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
    float facadeWeight=step(1.5,vData.z)*visible*(1.-smoothstep(.05,.4,n.y));
    c=mix(c,projected,facadeWeight*mix(.37,.12,closeUp));
    vec4 mode=texture2D(selection,vec2((vData.z-.5)/128.,.5));
    c=mix(c,mode.rgb*(.6+.43*dot(c,vec3(.3,.6,.1))+.22*n.y),mode.a);
  }
  gl_FragColor=vec4(c,1.);
}`;function Re(n=null){const r=[],y=[],T=[],j=[],G=[],p=[],h=[];let w=1017;const D=()=>(w=w*16807%2147483647)/2147483647,e=[.94,.886,.774],l=[.85,.808,.706],b=[.73,.68,.575],t=[.35,.369,.36],o=new _,d=new _;let v=-1,k=0,f=0;function z(i,a,M,m,W,H=0,F=1,N=1,c=!1){const s=r.length/3;o.subVectors(a,i).cross(d.subVectors(m,i)).normalize(),c&&o.y<0&&o.negate();for(const S of[i,a,M,m])r.push(S.x,n?n.height(S,f):S.y,S.z),y.push(o.x,o.y,o.z),T.push(...W),G.push(H,k,v+1);j.push(0,0,F,0,F,N,0,N),p.push(s,s+1,s+2,s,s+2,s+3),h.push(v,v)}for(const[i,a]of ie.entries()){let x=function(u,g,B,R,C,L,O,Y=O,I=0){const P=K(u,g,B,R,C),U=K(u,g,B,R,C+L);for(let V=0;V<4;V++){const X=(V+1)%4;z(P[X],P[V],U[V],U[X],O)}z(...U,Y,I,1,1,!0)};if(a.type==="hotel"){if(i!==0||n&&!ie.some(g=>g.site===0&&n.include(g)))continue;n&&(f=n.platform({x:896,y:264,h:0})),v=0;const u=new ze;for(let g=1;g<=5;g++)ke(g,(B,R,C)=>{k=(k+.713)%89,z(...B.map(L=>Z(...Ae(L))),u.setHex(R).convertLinearToSRGB().toArray(),C)});continue}if(n){if(!n.include(a))continue;f=n.platform(a)}v=a.site;const M=a.type==="villa"||a.type==="town";k=(M?111:0)+D()*90;const m=a.h/ue,[W,H,F,N]=a.roof.map(([u,g])=>Z(u,g+a.h)),c=(W.distanceTo(H)+F.distanceTo(N))/2,s=(W.distanceTo(N)+F.distanceTo(H))/2,S=(u,g,B)=>W.clone().lerp(H,u/c).lerp(N.clone().lerp(F,u/c),B/s).setY(g),K=(u,g,B,R,C)=>[S(u,C,g),S(u+B,C,g),S(u+B,C,g+R),S(u,C,g+R)],te=M?[l,b,e][i%3]:[e,l,[.925,.856,.722]][i%3],J=K(0,0,c,s,0),ce=K(0,0,c,s,m);for(let u=0;u<4;u++){const g=(u+1)%4,B=Math.max(1,Math.round(J[u].distanceTo(J[g])/(M?8.7:7.1)));k+=.83,z(J[g],J[u],ce[u],ce[g],te,1,B,a.floors)}x(-.6,-.6,c+1.2,s+1.2,.09,1.1,t,b);for(let u=1;u<a.floors;u++){const g=M?.53:1.28;x(-g,-g,c+2*g,s+2*g,u*m/a.floors-.32,.49,l,b)}if(n&&a.y>330&&!M&&c>17){const u=[.34,.271,.199],g=[.506,.339,.22],B=[.375,.29,.22],R=a.floors,C=m/R,L=Math.max(2,Math.round(c/13)),O=c/L,Y=[.647,.409,.245],I=[.213,.192,.167];if(x(-.78,s+3.6,c+1.56,.53,m+.44,.54,I),x(-.78,s+3.5,c+1.56,.88,m+1.04,.2,u),c>35&&a.type!=="spa")for(const P of[0,1]){const U=c*(.19+.043*P),V=P?c-U-1.55:1.55;x(V,s-9.4,U,7.2,m+.51,3.79,I),z(S(V+U,m+1,s-2.17),S(V,m+1,s-2.17),S(V,m+4.26,s-2.17),S(V+U,m+4.26,s-2.17),g,1,Math.ceil(U/4.37),1),x(V-.51,s-10.4,U+1.02,9.53,m+4.31,.37,I);for(let X=V;X<V+U;X+=1.45)x(X,s-2.05,.186,.59,m+1,3.3,Y)}for(let P=0;P<=R;P++){const U=C*P;if(x(-.54,s-.24,c+1.08,4.21,U+.03,.52,l,b),x(-.48,s-.15,c+.96,4.06,U-.18,.206,B),P===R)break;z(S(c,U+.5,s+3.71),S(0,U+.5,s+3.71),S(0,U+3.24,s+3.71),S(c,U+3.24,s+3.71),u,11,L*3,1),x(0,s+3.64,c,.24,U+3.27,.17,u);for(let V=0;V<L;V++){const X=V*O;x(X,s+3.52,.23,.37,U+.5,2.81,u),(P+2*V+i)%5===0&&(x(X+1,s+3.55,O*.52,.91,U+.58,1.05,g),x(X+1.19,s+3.68,O*.5,.74,U+1.56,.73,[.26,.333,.167]))}}for(let P=0;P<=L;P++){const U=P*O;if(P%3===0||P===L)x(U-.52,s,1.04,4.14,0,m+.42,te,e),x(U-.53,s+4.15,1.06,.18,0,m+.55,Y);else{x(U-.2,s,.4,3.52,0,m,B);for(let V=0;V<5;V++)x(U-.88+V*.41,s+3.55,.31,.63,0,m+.64,V%2?g:Y)}}}const fe=Math.max(1,Math.round(c/(M?16:21)));for(let u=0;u<=fe;u++){const g=u*c/fe;for(const B of[0,s])x(g-.67,B-.95,1.34,1.9,0,m,te,e)}if(M){const u=[.77,.706,.603],g=[.415,.279,.195];x(-.58,-.59,c+1.16,s+1.18,m-.58,.73,u,[.476,.446,.397],2);const B=D()>.5,R=c*(.32+.18*D()),C=B?.36:c-R-.36,L=1.75+D()*2.1;x(C,.3,R,s*.82,m+.18,L,b,[.61,.573,.498],2);for(const I of[.12,s-.62])x(0,I,c,.56,m+.12,1.09,u,e);for(const I of[.18,c-.74])x(I,0,.54,s,m+.12,1.09,u,e);const O=B?R+.85:1.25,Y=B?c-1.2:c-R-.85;x(O,s-.18,Y-O,3.84,m*.49,.59,g,t);for(let I=O;I<Y;I+=1.92)x(I,s-.15,.44,3.97,m*.49+.63,.42,g);for(const I of[O,Y-.72])x(I,s+2.88,.75,.67,0,m*.49,g);a.type==="villa"&&(x(C+R*.2,1.4,R*.51,3,m+L+.24,.66,t,[.148,.196,.217]),x(C,s-.53,1.64,1.23,0,m+L,u,e));continue}x(-.87,-.87,c+1.74,s+1.74,m-.47,.77,e,[.536,.509,.47],2);for(const u of[0,s-.7])x(0,u,c,.7,m+.26,1.24,b,e);for(const u of[0,c-.7])x(u,0,.7,s,m+.26,1.24,b,e);if(a.type==="spa")continue;const Q=Math.min(c*.31,20),oe=Math.min(s*.25,10),se=(c-Q)*(.18+D()*.58),ne=s*(.34+D()*.22);if(c>36&&(x(se-2.3,ne-.32,Q+2.2,oe+2.5,m+.32,.1,[.267,.263,.251]),x(se,ne,Q,oe,m+.48,2.1,t),x(se-.28,ne-.28,Q+.55,oe+.56,m+2.58,.37,l,[.578,.551,.486])),a.type==="hotel"||c>63){x(c*.39,s-.15,.22*c,4.3,m/a.floors-.3,.8,b,e);for(const u of[c*.4,c*.59])x(u,s+3,.65,.67,0,m/a.floors,e)}}v=-1,f=null;const E=[[740,480],[786,489],[781,500],[735,491]];for(const i of[1.11,1])z(...E.map(([a,M])=>Z(760+(a-760)*i,490+(M-490)*i+33,33/ue+(i===1?.25:0))),i===1?[.1,.72,.85]:e,i===1?5:0,44,12,!0);Ee(z,Z,!!n);const A=new pe;for(const[i,a,M]of[["position",r,3],["normal",y,3],["pigment",T,3],["feature",G,3],["uv",j,2]])A.setAttribute(i,new Me(a,M));return A.setIndex(p),A.computeBoundingSphere(),{g:A,owners:h}}function Oe(n){const{g:r,owners:y}=Re(),T=new be(new Uint8Array(512),128,1);return T.needsUpdate=!0,{mesh:new xe(r,new ye({uniforms:{...n,selection:{value:T}},vertexShader:Se,fragmentShader:We,side:we})),sel:T,owners:y}}export{q as a,Oe as b,Ie as d,Ce as m,Z as p,Ne as r,Re as s,Fe as t,Le as w};
