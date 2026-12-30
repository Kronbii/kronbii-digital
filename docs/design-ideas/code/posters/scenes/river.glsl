// three boats come down a small stream into a great river: fixes that were taken in
//#include kit
float rv(float z){return -1.2+3.4*sin(z*.085+.9)+.9*sin(z*.19);}
float st(float z){float u=clamp((13.5-z)/17.,0.,1.2);return mix(rv(13.5)+2.0,9.5,pow(u,.85))-1.1*sin(u*5.6)*u;}
float dr(vec2 q){return abs(q.x-rv(q.y))-(2.35+.25*sin(q.y*.3));}
float ds(vec2 q){return q.y<14.2?abs(q.x-st(q.y))-(.52+.10*sin(q.y*.9)):9.;}
float bank(vec2 q){return min(dr(q),ds(q));}
float hgt(vec2 q){float b=bank(q);float h=.10*smoothstep(0.,.5,b)+2.6*smoothstep(1.4,13.,b)*(.35+.9*n2(q*.13+3.))+.55*smoothstep(1.2,5.,b)*n2(q*.45);return h+.03*f2(q*2.2);}
vec3 boat(int i){float k=(float(i)+T)/3.;float z=mix(-3.4,12.4,pow(k,.95));return vec3(st(z),.02,z);}
float map(vec3 p,out float id){float b=bank(p.xz);float d=b<0.?p.y:(p.y-hgt(p.xz))*.62;id=b<0.?2.:1.;
  for(int i=0;i<3;i++){vec3 c=boat(i);vec3 e=vec3(st(c.z+.3),.02,c.z+.3)-c;vec3 q=p-c;float r=length(q)-1.;if(r>.3){put(d,id,r+.1,0.);continue;}float a=atan(e.x,e.z);q.xz=rot(a)*q.xz;q*=1./1.05;float ln=q.z/.62;float w=.20*sqrt(max(0.,1.-ln*ln));float hu=max(max(abs(q.x)-w-.35*(q.y-.04)*w*3.,abs(q.z)-.62),max(-q.y-.05,q.y-.13-.10*ln*ln));hu=max(hu,-max(max(abs(q.x)-w*.72,abs(q.z)-.50),-(q.y-.055)))*.6;put(d,id,hu,3.);put(d,id,cyl(q-vec3(0,.34,.10),.012,.30,.002),5.);put(d,id,length((q-vec3(0,.60,.10))*vec3(1,.8,1))-.060,4.);}
  // trees along the banks
  vec2 g=p.xz/1.5;vec2 c=floor(g);for(int i=0;i<4;i++){vec2 o=c+vec2(i%2,i/2)-step(fract(g),vec2(.5));float r=h1(o+31.);if(r<.46)continue;vec2 a=(o+.5+.6*(vec2(h1(o+2.),h1(o+4.))-.5))*1.5;float bb=bank(a);if(bb<.75)continue;float hh=hgt(a);float sz=.34+.32*h1(o+6.);vec3 q=p-vec3(a.x,hh+sz*1.05,a.y);float e=length(q*vec3(1,.78,1))-sz+.09*(n3(p*5.)-.5);put(d,id,e*.72,h1(o+9.)>.74?7.:6.);}
  return d;}
//#include look
vec3 scene(vec2 p){vec3 o=vec3(5.2,6.6,-10.5);vec3 d=ray(p,o,vec3(1.35,.55,7.5),1.42);vec3 L=normalize(vec3(-.55,.40,.44));float t=march(o,d,80.);
  if(t<0.){float sn=length(p-vec2(-.42,.365))-.085;float far=.265+.07*(rid(vec2(p.x*1.6+2.,3.))-.5);if(p.y<far){float a=rid(vec2(p.x*7.+p.y*7.,p.y*7.)),b=rid(vec2(p.x*7.+.05+p.y*7.,p.y*7.));return ink(.56+.12*(b-a)*7.,0.,.3);}if(sn<0.)return OL[8];return ink(.70+.12*exp(-max(sn,0.)*6.),0.,.42);}
  vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=max(dot(n,L),0.);if(id!=2.&&march(q+n*.03,L,9.)>0.)l*=.08;float far=smoothstep(14.,60.,t),s=max(dot(n,normalize(vec3(.6,.4,-.7))),0.);
  if(id==2.){bool sm=ds(q.xz)<dr(q.xz);float fl=sm?q.z*1.5-T*3.:q.z*.55-T*2.;float ac=sm?(q.x-st(q.z))*7.:(q.x-rv(q.z))*2.6;float k=n2(vec2(ac,fl*1.0))*.6+n2(vec2(ac*2.3,fl*2.0))*.4;float mixd=smoothstep(3.,-3.5,q.z-14.)*0.;float e=smoothstep(.0,-.16,bank(q.xz));float v=sm?.52+.26*step(.60,k):.62+.24*step(.60,k);v=mix(.88,v,e);bool warm=sm||(dr(q.xz)>-1.35+.4*n2(vec2(q.z*.7,2.))&&q.x>rv(q.z)&&q.z>13.6&&q.z<27.&&k>.40);return ink(mix(v,.74,far*.5),warm?1.:0.,.32);}
  if(id==3.)return ink(.52+.34*l+.10*s,0.,.3);if(id==4.)return OL[8];if(id==5.)return OL[1];if(id==6.)return ink(mix(.13+.44*l+.10*s,.46,far*.75),0.,.36);if(id==7.)return ink(mix(.24+.46*l+.10*s,.5,far*.6),1.,.36);
  float g=step(.62,n2(q.xz*vec2(7.,4.)));return ink(mix(.23+.36*l+.05*g*(1.-far),.52,far*.8),0.,.4);}
