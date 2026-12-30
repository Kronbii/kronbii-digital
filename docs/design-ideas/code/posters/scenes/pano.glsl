// one turn with a phone, and the pictures close into a place to stand in
//#include kit
//#include people
const float RA=2.45;const int NP=13;
float gap(int i){float s=.5-.5*cos(6.2832*T);return s*(.25+.95*h1(vec2(float(i),3.)));}
vec3 pan(vec3 p,int i,out float az){az=-1.95+3.9*(float(i)+.5)/float(NP)+PI*.5;float c=cos(az),s=sin(az);vec3 q=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);return q;} // q.x outward, q.z along
float map(vec3 p,out float id){float d=p.y;id=1.;put(d,id,cyl(p-vec3(0,.03,0),1.02,.035,.012),2.);
  float a=atan(p.z,p.x);for(int i=0;i<NP;i++){float az;vec3 q=pan(p,i,az);float g=gap(i);q.x-=g;q.y-=1.32+.16*g*(h1(vec2(float(i),8.))-.3)*2.;float hw=RA*sin(1.95/float(NP))*(.985);float b=box(vec3(q.x-RA,q.y,q.z),vec3(.022,.98,hw),.012);put(d,id,b*.92,10.+float(i));}
  vec3 u=p-vec3(0,.065,0);u.xz=rot(-PI*.5+.25*sin(6.2832*T))*u.xz;float k;float b=box(u-vec3(-.1,.9,0),vec3(.62,.95,.42),0.);if(b<.2){float e=person(u,vec2(.05,.06),vec2(-.06,.06),vec2(1.12,.62),vec2(1.12,.62),.02,k);put(d,id,e*.9,30.+k);put(d,id,box(u-vec3(-.60,1.43,0),vec3(.010,.088,.165),.008),3.);}else put(d,id,b+.1,0.);
  return d;}
//#include look
/* the place itself, by direction: hills, a low sun, a shore */
vec3 place(float az,float y){float x=az*1.1;float h1_=.30+.34*(rid(vec2(x*1.1+3.,2.))-.45),h2_=.06+.22*(rid(vec2(x*1.7+8.,5.))-.45),h3_=-.22+.10*(f2(vec2(x*2.2,9.))-.5);float sn=length(vec2((az-1.32)*RA,y-.52))-.27;
  if(y<h3_){float w=f2(vec2(x*5.,y*26.));if(abs(az-1.32)<.10+.10*(h3_-y)&&w>.44)return ink(.86,0.,.3);return ink(.22+.20*w,0.,.4);}
  if(y<h2_)return ink(.30+.16*(rid(vec2(x*8.+y*3.,y*6.))-.4),0.,.34);if(y<h1_){float a=rid(vec2(x*6.+y*5.,y*5.)),b=rid(vec2(x*6.+.05+y*5.,y*5.));float l=(b-a)*7.;return ink(.52+.14*l,1.,.32);}
  if(sn<0.)return OL[8];return ink(.66+.12*exp(-sn*3.)+.05*y,0.,.42);}
vec3 scene(vec2 p){vec3 o=vec3(-.5,2.55,-6.9);vec3 d=ray(p,o,vec3(.02,1.02,.3),1.78);vec3 L=normalize(vec3(-.45,.78,-.42));float t=march(o,d,22.);if(t<0.)return ink(.15,0.,.4);vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=lit(q,n,L,7.),a=occ(q,n,.14),s=max(dot(n,normalize(vec3(.7,.3,-.5))),0.);
  if(id>=10.&&id<30.){int i=int(id-10.);float az;vec3 u=pan(q,i,az);u.x-=gap(i);float y=(u.y-1.32-.16*gap(i)*(h1(vec2(float(i),8.))-.3)*2.);if(dot(n,vec3(cos(az),0,sin(az)))<-.6){float e=max(abs(y)-.952,abs(u.z)-RA*sin(1.95/float(NP))*.985+.028);if(e>0.)return ink(.90,0.,.2);return place(az+atan(u.z,RA),y);}return ink(.12+.30*l,0.,.32);}
  if(id>30.){float k=id-30.;return k<1.5?ink(.44+.40*l+.1*s,1.,.3):k<2.5?ink(.05+.2*l,0.,.3):k<3.5?ink(.30+.42*l+.14*s,1.,.3):k<4.5?ink(.09+.26*l+.08*s,0.,.3):ink(.5+.4*l,0.,.3);}
  if(id==3.)return ink(.10+.3*l,0.,.3);if(id==2.)return ink(.42+.40*l,0.,.38);float rg=length(q.xz);return ink(.17+.26*l+.10*smoothstep(3.2,1.2,rg),0.,.45);}
