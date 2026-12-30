// the race car that reads the signs: four big wheels, two plates, a camera, between the pillars of its course
const float ST=.0;
float steer(){return .26*sin(6.2832*T);}
void put(inout float d,inout float id,float e,float k){if(e<d){d=e;id=k;}}
void wheel(vec3 q,inout float d,inout float id,float spin,float side){ // its axle along z
  float r=length(q.xy),a=atan(q.y,q.x)+spin;float w=abs(q.z);float tr=.016*smoothstep(-.15,.15,sin(a*25.+sign(q.z)*1.2*0.+3.14*step(.055,w)*1.))*smoothstep(.0,.03,w-.012);
  float ty=length(max(vec2(abs(r-.265)-.062,w-.092),0.))-.026-tr;put(d,id,ty*.8,2.);
  float s5=abs(fract(a/6.2832*5.)-.5)*6.2832*r/5.;float sp=max(max(r-.205,s5-.034),w-.050);sp=min(sp,max(abs(r-.198)-.016,w-.085));sp=min(sp,max(r-.062,w-.075));put(d,id,sp*.55,3.);put(d,id,max(r-.020,w-.10),4.);}
float map(vec3 p,out float id){float d=1e3;id=0.;put(d,id,p.y,1.);
  float b=box(p-vec3(0,.55,0),vec3(1.12,.80,.86),0.);
  if(b<.25){
  for(int i=0;i<4;i++){float fx=i<2?-1.:1.,fz=i%2==0?-1.:1.;vec3 q=p-vec3(fx*.66,.353,fz*.60);if(i<2)q.xz=rot(steer())*q.xz;wheel(q,d,id,-6.2832*1.4*T,fz);}
  put(d,id,box(p-vec3(.02,.40,0),vec3(.78,.055,.34),.012),5.);                        // the frame
  vec3 k=vec3(abs(p.x+.0)-.62,p.y-.40,abs(p.z)-.30);put(d,id,box(p-vec3(-.78,.40,0),vec3(.05,.10,.26),.01),5.);put(d,id,box(p-vec3(.0,.35,0),vec3(.70,.02,.46),.01),4.);
  put(d,id,box(p-vec3(.05,.585,0),vec3(.70,.011,.31),.004),5.);put(d,id,cyl(vec3(abs(p.x-.05)-.62,p.y-.52,abs(p.z)-.25),.016,.075,.002),4.);
  put(d,id,box(p-vec3(.38,.685,0),vec3(.27,.085,.20),.014),6.);                         // the battery
  put(d,id,box(p-vec3(-.22,.625,.02),vec3(.27,.012,.20),.003),7.);float fin=box(p-vec3(-.18,.70,.02),vec3(.115,.055,.115),.006);fin=max(fin,-max(-(p.y-.675),abs(fract((p.z)*22.)-.5)/22.-.012));put(d,id,fin,5.);
  put(d,id,box(p-vec3(-.42,.665,.13),vec3(.045,.032,.055),.004),4.);put(d,id,box(p-vec3(-.42,.665,-.02),vec3(.045,.032,.045),.004),4.);
  put(d,id,cyl(p-vec3(.50,.93,-.02),.016,.20,.002),4.);put(d,id,cyl(p-vec3(.50,1.135,-.02),.165,.034,.02),5.); // the mast
  put(d,id,box(p-vec3(-.875,.475,0),vec3(.012,.115,.125),.006),7.);put(d,id,box(p-vec3(-.905,.49,0),vec3(.03,.045,.045),.008),5.);vec3 c=p-vec3(-.945,.49,0);put(d,id,max(length(c.yz)-.032,abs(c.x)-.022),8.);
  vec3 pr=vec3(-.86,.60,0);for(int i=1;i<=8;i++){float t=float(i)/8.,u=1.-t;vec3 z=u*u*vec3(-.86,.58,0)+2.*u*t*vec3(-.80,.90,0)+t*t*vec3(-.34,.66,.0);vec3 pa=p-pr,ba=z-pr;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);vec3 e=abs(pa-ba*h);put(d,id,max(length(e.xy)-.006,e.z-.055),9.);pr=z;}
  for(int j=0;j<3;j++){float z0=-.17+.05*float(j);pr=vec3(.20,.72,z0);for(int i=1;i<=6;i++){float t=float(i)/6.,u=1.-t;vec3 z=u*u*vec3(.20,.72,z0)+2.*u*t*vec3(.02,.92+.03*float(j),z0-.03)+t*t*vec3(-.14,.64,z0+.02);put(d,id,cap(p,pr,z,.012),j==1?6.:5.);pr=z;}}
  }else put(d,id,b+.1,0.);
  // the signs of the course: pass this one on its right, that one on its left
  put(d,id,box(p-vec3(-.95,.50,2.55),vec3(.20,.50,.20),.012),10.);put(d,id,box(p-vec3(2.55,.50,1.15),vec3(.20,.50,.20),.012),11.);
  put(d,id,box(p-vec3(0,.33,3.6),vec3(12.,.33,.06),.01),12.);
  return d;}
float map(vec3 p){float i;return map(p,i);}
vec3 nor(vec3 p){vec2 e=vec2(.0012,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float march(vec3 o,vec3 d,float far){float t=.006;for(int i=0;i<230;i++){float s=map(o+d*t);if(s<.0007)return t;t+=s*.84;if(t>far)break;}return -1.;}
vec3 scene(vec2 p){
  vec3 o=vec3(-3.35,1.28,-3.9),to=vec3(-.02,.50,.10),f=normalize(to-o),r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);vec3 d=normalize(r*p.x+u*(p.y+.0)+f*2.02);float t=march(o,d,18.);vec3 L=normalize(vec3(-.30,.80,-.52));
  if(t<0.){float g=length(p-vec2(-.1,.55));return ink(.40-.20*smoothstep(.2,1.1,g),0.,.44);}
  vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=max(dot(n,L),0.);if(march(q+n*.01,L,8.)>0.)l*=.08;float ao=clamp(map(q+n*.10)/.10,0.,1.);float sd=max(dot(n,normalize(vec3(-.9,.2,-.1))),0.);
  if(id==1.){// the floor runs by under it: the two coloured lines of the course
    float x=q.x-3.105*T*1.;float s=fract(x/3.105);float a=abs((s-.5)*3.105+.35*(q.z-0.));float ln=step(a,.075),ln2=step(abs((s-.5)*3.105+.35*q.z-.42),.075);float v=.40+.34*l+.05*(f2(q.xz*vec2(1.4,1.4)-vec2(3.105*T,0)*0.)-.5);float pool=smoothstep(4.6,1.0,length(q.xz*vec2(.8,1.)));v=mix(.20+.18*l,v,pool);
    if(ln>.5)return ink(v*.95,1.,.35);if(ln2>.5)return ink(.16+.10*l,0.,.3);return ink(v,0.,.42);}
  if(id==2.)return ink(.05+.24*l+.10*sd*ao,0.,.30);if(id==3.)return ink(.36+.46*l+.20*sd,1.,.28);if(id==6.)return ink(.24+.44*l+.12*sd,1.,.28);if(id==7.)return ink(.22+.40*l+.14*sd,0.,.28);
  if(id==8.)return ink(.10+.8*pow(max(dot(reflect(d,n),L),0.),6.),0.,.2);if(id==9.)return ink(.66+.26*l,0.,.25);
  if(id==10.)return ink(.40+.36*l+.16*sd,1.,.3);if(id==11.)return ink(.34+.34*l+.12*sd,0.,.3);if(id==12.)return ink(.12+.10*l,0.,.38);
  if(id==4.){vec3 rf=reflect(d,n);return ink(.22+.40*l+.24*sd*ao+.22*smoothstep(.3,.9,rf.y)*ao,0.,.26);}
  return ink(.05+.34*l+.15*sd*ao+.05*ao,0.,.28);}
