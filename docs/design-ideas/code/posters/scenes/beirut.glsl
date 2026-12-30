// the rocks at Raouche, the mountain in snow, the city along the shore
const float HZ=-.045;
float block(vec3 p,vec3 b,float seed){
  float y=p.y/b.y; // 0 at the water, 1 at the top
  vec3 q=p;q.y-=b.y*.5;q.xz*=1.+.10*y;q.x+=.25*sin(p.y*.8+seed);
  float d=box(q,vec3(b.x,b.y*.5+.4,b.z),.55);if(d>1.1)return d-.55;
  d-=1.15*(f3(vec3(p.x*.62,p.y*.13,p.z*.62)+seed)-.5);           // buttresses
  d+=.22*smoothstep(.30,.5,abs(fract(p.x*.36+p.z*.3+n3(p*vec3(.5,.22,.5)+seed)*1.3)-.5)*1.02); // vertical cracks
  d-=.035*(abs(fract(p.y*.85+.9*n3(p*.5+seed))-.5)*2.);           // beds of limestone
  d-=.07*(n3(p*vec3(3.,1.6,3.)+seed)-.5);
  return d;}
float rocks(vec3 p){
  vec3 a=p-vec3(-5.35,0,16.5);float d=block(a,vec3(2.75,5.3,1.9),3.);
  vec3 t=a-vec3(.75,.0,0);t.xz=rot(-.18)*t.xz;float hole=length(max(abs(vec2(t.x,t.y*.62))-vec2(.12,.55),0.))-.72+.22*(n3(p*1.3)-.5);
  d=max(d,-hole);
  vec3 b=p-vec3(.1,0,17.5);float w=1.-.42*clamp(b.y/3.6,0.,1.);float e=block(vec3(b.x/w,b.y,b.z/w),vec3(.82,3.5,.8),9.)*.7;
  return min(d,e);}
float march(vec3 o,vec3 d,float far){vec3 iv=1./(d+1e-5),a=(vec3(-9.4,-.5,13.6)-o)*iv,b=(vec3(2.,6.6,20.)-o)*iv,lo=min(a,b),hi=max(a,b);float t0=max(max(lo.x,lo.y),max(lo.z,.02)),t1=min(hi.x,min(hi.y,hi.z));if(t0>t1)return -1.;far=min(far,t1);float t=t0;for(int i=0;i<170;i++){float s=rocks(o+d*t);if(s<.002*t)return t;t+=s*.55;if(t>far)break;}return -1.;}
vec3 nor(vec3 p){vec2 e=vec2(.02,0);return normalize(vec3(rocks(p+e.xyy)-rocks(p-e.xyy),rocks(p+e.yxy)-rocks(p-e.yxy),rocks(p+e.yyx)-rocks(p-e.yyx)));}
const vec3 L=vec3(.88,.36,.16);
float sun(vec2 p){return length(p-vec2(.40,.215))-.128;}
vec3 rockInk(vec3 q,float dist){vec3 n=nor(q);float l=max(dot(n,normalize(L)),0.);float sh=march(q+n*.06,normalize(L),14.);if(sh>0.)l*=.12;
  float up=smoothstep(.72,.9,n.y)*step(3.,q.y);float ao=clamp(rocks(q+n*.5)/.5,0.,1.);
  if(up>.5)return ink(.36+.20*l+.10*n3(q*4.),0.,.3);
  if(l>.26)return ink(.36+.40*l+.05*(ao-.5),1.,.34);
  return ink(.045+.10*ao+.30*pow(clamp(n.x*.5+.5,0.,1.),1.5)*ao+.07*max(n.y,0.)+.05*(f3(q*vec3(1.4,.5,1.4))-.5),0.,.40);}
// one range of the mountain: how high its line is at x, and how its flank takes the light
vec3 range_(vec2 p,out bool on){on=false;
  float x=p.x;float far=HZ+.105+.085*smoothstep(-1.,.1,-abs(x+.38)+.5)+.075*(rid(vec2(x*1.5+4.2,1.))-.5)+.022*(f2(vec2(x*13.,3.))-.5);
  if(p.y<far){on=true;float dn=far-p.y;
    vec2 g=vec2(x*8.+dn*9.*(n2(vec2(x*4.,2.))-.35),p.y*5.);float a=rid(g),b=rid(g+vec2(.05,0));float l=(b-a)*7.+.5;
    float snow=step(.0,p.y-(HZ+.098+.035*(rid(vec2(x*16.,dn*14.))-.5)+.02*(f2(vec2(x*40.,p.y*30.))-.5)));
    float haze=smoothstep(.10,0.,p.y-HZ);
    if(snow>.5)return ink(clamp(.80+.13*(l-.45),.70,.93),0.,.25);
    return ink(mix(.50+.16*(l-.5),.62,haze*.55),l>.5?1.:0.,.3);}
  return vec3(0);}
vec3 hills(vec2 p,out bool on){on=false;float x=p.x;float y=HZ+.052+.045*(f2(vec2(x*2.1+8.,5.))-.35)+.008*n2(vec2(x*40.,1.));
  if(p.y<y){on=true;float a=rid(vec2(x*9.,p.y*16.)),b=rid(vec2(x*9.+.06,p.y*16.));float l=(b-a)*6.+.5;return ink(.35+.12*(l-.5)+.10*smoothstep(.06,0.,p.y-HZ),0.,.35);}return vec3(0);}
vec3 city(vec2 p,out bool on){on=false;for(int k=0;k<3;k++){float s=k==0?.017:k==1?.023:.030;float i=floor(p.x/s+float(k)*.37);float r=h1(vec2(i,float(k)+2.));float f=p.x/s+float(k)*.37-i;
    float hi=(.013+.022*r*r+.028*step(.93,h1(vec2(i,7.+float(k)))))*(.55+.75*exp(-pow((p.x+.05)*1.7,2.)))*(1.-.18*float(k));
    float w=.30+.22*h1(vec2(i,9.))-.12*step(.93,h1(vec2(i,7.+float(k))));if(p.y<HZ+hi&&abs(f-.5)<w){on=true;float lit=step(w*.35,f-.5);
      vec3 c=ink((k==0?.27:k==1?.21:.15)+.16*lit*step(.3,r),lit*step(.62,r),.02);return c;}}return vec3(0);}
vec3 sky(vec2 p){if(sun(p)<0.)return OL[8];
  float v=.70+.13*smoothstep(.42,HZ,p.y)+.10*exp(-max(sun(p),0.)*7.);return ink(v,0.,.42);}
vec3 land(vec2 p){bool on;vec3 c=city(p,on);if(on)return c;c=hills(p,on);if(on)return c;c=range_(p,on);if(on)return c;return sky(p);}
vec3 scene(vec2 p){
  vec3 o=vec3(0,2.7,0),d=normalize(vec3(p.x,p.y-HZ,1.32));
  float t=march(o,d,40.);if(t>0.){vec3 q=o+d*t;if(q.y>.0)return rockInk(q,t);}
  if(p.y>HZ)return land(p);
  // the sea: long low swells; under the sun they throw it back
  float ts=-o.y/d.y;vec3 q=o+d*ts;float far=clamp(ts/90.,0.,1.);
  vec2 u=vec2(q.x*.42,q.z*1.25);float a=f2(u*vec2(.8,1.1)),b=f2(u*vec2(2.6,3.4)+4.);
  vec3 n=normalize(vec3((f2(u+vec2(.12,0))-f2(u-vec2(.12,0)))*.8,1.,(f2(u+vec2(0,.12))-f2(u-vec2(0,.12)))*1.6));
  vec3 r=reflect(d,n);r.y=abs(r.y);
  float path=exp(-pow((p.x-.40-.05*(a-.5))/(.050+.16*(HZ-p.y)),2.));
  float gl=smoothstep(.50,.60,b*.62+a*.38+.16*path-.05)*path;
  float v=.20+.13*(a-.45)+.10*far+.05*step(.58,b);
  float tr=march(q+vec3(0,.02,0),normalize(vec3(r.x,max(r.y,.05),r.z)),26.);
  if(tr>0.){vec3 h=q+r*tr;v=.09+.05*b;gl=0.;if(b>.62)v=.24;}
  // foam where the water meets the rock
  float ed=rocks(q);if(ed<.34+.30*(n2(q.xz*2.6)-.5)&&ed>-.1)return ink(.60+.2*b,0.,.3);
  if(gl>.5)return ink(.82+.10*path-.12*(1.-far)*step(.4,HZ-p.y),0.,.3);
  return ink(v,0.,.40);}
