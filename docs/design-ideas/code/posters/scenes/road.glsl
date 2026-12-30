// cars from a bridge: each one boxed, each one timed over a measured stretch
//#include kit
void car(vec3 p,inout float d,inout float id,float k){float b=box(p-vec3(0,.60,0),vec3(.86,.34,2.1),.16);vec3 c=p-vec3(0,1.12,.15);c.x*=1.+.30*max(c.y+.3,0.);b=smin(b,box(c,vec3(.74,.38,1.12),.17),.05);put(d,id,b,k);vec3 w=vec3(abs(p.x)-.80,p.y-.33,abs(p.z)-1.28);put(d,id,max(length(w.yz)-.33,abs(w.x)-.13),6.);}
float lane(int i){return i==0?-6.3:i==1?-3.0:i==2?2.9:6.2;}
float zed(int i,int k){ // four lanes; over one loop each car takes the place of the next
  float g=i==0?26.:i==1?34.:i==2?30.:38.;float dir=i<2?-1.:1.;float s=i==0?9.:i==1?21.:i==2?6.:19.;return s+g*(float(k)+dir*T);}
float map(vec3 p,out float id){float d=p.y;id=1.;put(d,id,box(p-vec3(-.02,.36,40.),vec3(.07,.30,80.),.03),7.);put(d,id,box(vec3(abs(p.x)-9.4,p.y-.50,p.z-40.),vec3(.05,.14,80.),.02),7.);
  for(int i=0;i<4;i++)for(int k=-1;k<4;k++){vec3 q=p-vec3(lane(i),0,zed(i,k));if(q.z>30.||abs(q.z)>40.)continue;float b=box(q-vec3(0,.8,0),vec3(1.1,.95,2.4),0.);if(b>.6)put(d,id,b+.2,0.);else car(q,d,id,i==0?2.:i==1?3.:i==2?4.:5.);}
  // the banks, with their trees
  float x=abs(p.x);put(d,id,(p.y-max(0.,(x-10.4)*.62)+.10*(f2(p.xz*.6)-.5))*.72,8.);return d;}
//#include look
vec2 pj(vec3 w,vec3 o,vec3 to,float f){vec3 z=normalize(to-o),r=normalize(cross(vec3(0,1,0),z)),u=cross(z,r);vec3 v=w-o;return vec2(dot(v,r),dot(v,u))/dot(v,z)*f;}
vec3 scene(vec2 p){vec3 o=vec3(1.2,7.4,-9.),to=vec3(-.2,1.6,17.);float f=1.45;vec3 d=ray(p,o,to,f);vec3 L=normalize(vec3(-.55,.60,-.30));
  // the boxes and the measured stretch, drawn on top of the picture
  for(int i=0;i<4;i++)for(int k=0;k<3;k++){float z=zed(i,k);if(z<2.||z>62.)continue;vec2 a=vec2(1e3),b=vec2(-1e3);for(int c=0;c<8;c++){vec3 w=vec3(lane(i)+(c%2==0?-1.:1.)*.95,(c/2)%2==0?.0:1.55,z+(c<4?-2.2:2.2));vec2 s=pj(w,o,to,f);a=min(a,s);b=max(b,s);}a-=.008;b+=.008;vec2 c=(a+b)*.5,h=(b-a)*.5;vec2 e=abs(p-c)-h;float w=.0022;float eg=abs(max(e.x,e.y));vec2 cr=h-abs(p-c);if(eg<w&&(min(h.x,h.y)*.62>max(cr.x,0.)&&min(h.x,h.y)*.62>max(cr.y,0.)))return (i==1&&k==0)?AM[6]:OL[8];}
  float t=march(o,d,110.);vec3 c;if(t<0.){float y=p.y-.18;return ink(.78+.10*smoothstep(.2,0.,y),0.,.42);}
  vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=lit(q,n,L,9.),a=occ(q,n,.3),far=smoothstep(25.,100.,t),s=max(dot(n,normalize(vec3(.6,.3,-.7))),0.);
  if(id==1.){float x=q.x;float v=.33+.17*l+.008*(f2(q.xz*vec2(2.,.4))-.5);float ds=step(abs(abs(x)-4.62),.075)*step(fract(q.z/9.),.42)+step(abs(abs(x)-8.4),.085)+step(abs(abs(x)-1.15),.085);if(ds>.5&&x<10.)return ink(mix(.72+.2*l,.7,far),0.,.25);
    for(int k=0;k<4;k++){float z=4.+9.*float(k);if(x<-1.4&&x>-8.2&&abs(q.z-z)<.10+.010*z)return ink(.50+.3*l,1.,.25);}return ink(mix(v,.62,far),0.,.42);}
  if(id==8.){float tr=f2(q.xz*vec2(.9,.5));float g=.20+.26*l+.22*(tr-.5);if(abs(q.x)>13.&&n2(q.xz*vec2(1.3,.8))>.52)g*=.45;return ink(mix(g,.58,far),abs(q.x)>12.&&tr>.52?1.:0.,.40);}
  if(id==6.)return ink(.05+.12*l,0.,.3);if(id==7.)return ink(mix(.50+.36*l,.66,far),0.,.3);
  bool gl=q.y>.98&&q.y<1.38&&abs(n.y)<.80;float base=id==2.?.70:id==3.?.36:id==4.?.20:.52;if(gl)return ink(.10+.12*l,0.,.25);return ink(mix(base*.62+.44*l*base+.12*l+.08*s,.62,far*.8),id==3.||id==5.?1.:0.,.3);}
