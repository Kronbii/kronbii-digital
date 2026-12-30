// the desk that sees how you sit, and moves itself
//#include people
float up(){return .5-.5*cos(6.2832*T);}
float map(vec3 p,out float id){float d=p.y;id=1.;float e,pt;float h=.70+.10*up();float tl=.10+.16*up();
  // two legs, each a tube in a tube, on long feet
  vec3 k=vec3(p.x+.62,p.y,abs(p.z)-.52);e=box(k-vec3(0,.03,0),vec3(.34,.028,.045),.01);e=min(e,box(k-vec3(0,.24,0),vec3(.050,.22,.036),.008));if(e<d){d=e;id=2.;}
  e=box(k-vec3(0,.30+h*.5-.15,0),vec3(.036,h*.5-.04,.025),.006);if(e<d){d=e;id=3.;}
  e=box(p-vec3(-.62,h-.02,0),vec3(.07,.025,.56),.006);if(e<d){d=e;id=2.;}
  // the top in walnut, its middle leaf tilting
  vec3 t=p-vec3(-.62,h+.035,0);e=max(box(t,vec3(.42,.032,.78),.01),-box(t-vec3(.03,.02,0),vec3(.33,.045,.43),.0));if(e<d){d=e;id=4.;}
  vec3 l=t-vec3(.34,.0,0);l.xy=rot(-tl)*l.xy;e=box(l-vec3(-.31,.012,0),vec3(.31,.016,.42),.008);if(e<d){d=e;id=4.;}
  e=box(l-vec3(-.22,.040,.02),vec3(.085,.011,.22),.006);if(e<d){d=e;id=5.;}e=length((l-vec3(-.22,.042,-.32))*vec3(1.,1.9,1.5))-.052;if(e<d){d=e*.6;id=5.;}
  // the camera on its neck, looking at whoever sits there
  vec3 a=vec3(-.98,h+.06,.62),b=vec3(-1.10,h+.42,.62),c=vec3(-.92,h+.60,.55);vec3 pr=a;for(int i=1;i<=9;i++){float s=float(i)/9.,q=1.-s;vec3 z=q*q*a+2.*q*s*b+s*s*c;e=cap(p,pr,z,.013);if(e<d){d=e;id=2.;}pr=z;}
  vec3 m=p-c;m.xy=rot(.22)*m.xy;m.xz=rot(.18)*m.xz;e=min(length(m)-.052,cap(m,vec3(0),vec3(.055,0,0),.036));if(e<d){d=e;id=6.;}e=length(m-vec3(.082,0,0))-.024;if(e<d){d=e;id=7.;}
  // a screen at the back
  vec3 s=p-vec3(-.93,h+.36,-.10);s.xy=rot(-.10)*s.xy;e=box(s,vec3(.016,.19,.33),.01);if(e<d){d=e;id=5.;}e=box(s-vec3(.017,0,0),vec3(.002,.175,.315),.001);if(e<d){d=e;id=8.;}e=box(p-vec3(-.95,h+.12,-.10),vec3(.02,.09,.05),.006);if(e<d){d=e;id=5.;}
  // the chair and the person: sitting up as the desk comes up
  float ln=-.16+.16*up();vec3 w=p-vec3(.36,-.43,0);e=person(w,vec2(1.50,1.42),vec2(1.52,1.50),vec2(.60,.98),vec2(.60,.98),ln,pt);if(e<d){d=e*.9;id=20.+pt;}
  e=box(p-vec3(.38,.415,0),vec3(.24,.028,.24),.025);e=min(e,box(p-vec3(.60,.78,0)-vec3(.05*(p.y-.78),0,0),vec3(.022,.24,.21),.02));e=min(e,box(p-vec3(.60,.50,0),vec3(.018,.10,.05),.01));if(e<d){d=e;id=10.;}
  e=cyl(p-vec3(.38,.24,0),.026,.16,.004);vec3 f=p-vec3(.38,.055,0);for(int i=0;i<5;i++){vec3 g=f;g.xz=rot(1.2566*float(i)+.3)*g.xz;e=min(e,cap(g,vec3(0,.02,0),vec3(.27,-.012,0),.018));e=min(e,length(g-vec3(.27,-.026,0))-.030);}if(e<d){d=e;id=2.;}
  e=2.1-p.z;if(e<d){d=e;id=11.;}
  return d;}
float map(vec3 p){float i;return map(p,i);}
vec3 nor(vec3 p){vec2 e=vec2(.0015,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float march(vec3 o,vec3 d,float far){float t=.01;for(int i=0;i<200;i++){float s=map(o+d*t);if(s<.0008)return t;t+=s*.82;if(t>far)break;}return -1.;}
vec3 scene(vec2 p){
  vec3 o=vec3(-.95,1.42,-4.6),to=vec3(-.20,.78,0),f=normalize(to-o),r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);vec3 d=normalize(r*p.x+u*p.y+f*2.05);float t=march(o,d,16.);if(t<0.)return OL[1];
  vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);vec3 L=normalize(vec3(-.62,.55,-.50));float l=max(dot(n,L),0.);if(march(q+n*.01,L,7.)>0.)l*=.10;float ao=clamp(map(q+n*.12)/.12,0.,1.);float bk=max(dot(n,normalize(vec3(.7,.3,-.4))),0.);
  // what the camera sees: a thin cone of light to the head and shoulders
  float h=.70+.10*up();vec3 c=vec3(-.92,h+.60,.55)+vec3(.09,.0,0),tg=vec3(.32,1.02+.02*up(),0);vec3 ax=normalize(tg-c);float cone=0.;for(int i=0;i<36;i++){vec3 z=o+d*mix(3.2,6.4,(float(i)+GR)/36.);float al=dot(z-c,ax);float ra=length(z-c-ax*al);if(al>0.&&al<1.45&&ra<al*.27&&length(z-o)<t)cone+=1./36.;}
  if(id==11.){// the window's light on the wall
    vec2 w=q.xy-vec2(.0,1.55);w.x-=w.y*.34;vec2 e=abs(w)-vec2(1.02,.72);float in_=step(max(e.x,e.y),0.)*step(.035,abs(w.x))*step(.035,abs(w.y+.05));float v=.34+.30*in_+.05*(f2(q.xy*2.)-.5)+.55*cone;return ink(v,0.,.40);}
  if(id==1.)return ink(.20+.34*l+.10*cone+.04*step(.96,fract(q.z*2.4)),0.,.4);
  if(id==4.){float g=f2(vec2(q.x*3.,q.z*22.));return ink(.24+.48*l+.07*(g-.5)+.05*ao,1.,.3);}
  if(id>20.){float w=l+.25*bk*ao+.7*cone;return id==21.?ink(.42+.42*w,1.,.3):id==22.?ink(.05+.20*w,0.,.3):id==23.?ink(.46+.40*w,0.,.32):id==24.?ink(.10+.24*w,0.,.32):ink(.26+.40*w,1.,.3);}
  if(id==7.)return OL[8];if(id==8.)return ink(.62+.16*step(.5,fract(q.y*14.))*step(q.z,.05),0.,.2);
  if(id==3.)return ink(.40+.44*l+.10*ao,0.,.26);if(id==6.)return ink(.30+.5*l,0.,.25);
  return ink(.06+.36*l+.12*bk*ao+.05*ao,0.,.28);}
