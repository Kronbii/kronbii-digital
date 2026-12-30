// four cylinders cut open, two turns of the crank
//#include kit
float th(){return 12.5664*T;}
float px(int i){return -.99+.66*float(i);}
float pinA(int i){return (i==0||i==3)?0.:PI;}
float pist(float a){return .24*cos(a)+sqrt(.72*.72-.24*.24*sin(a)*sin(a));}
float map(vec3 p,out float id){float d=1e3;id=0.;put(d,id,p.y+.34,1.);put(d,id,3.0-p.z,9.);float a0=th();
  // the block, cut through its cylinders
  float bl=box(p-vec3(0,1.18,.28),vec3(1.40,.56,.28),.03);float bore=1e3;for(int i=0;i<4;i++)bore=min(bore,length(p.xz-vec2(px(i),0))-.262);float in_=max(bl,-bore);put(d,id,in_,2.);
  put(d,id,max(box(p-vec3(0,1.86,.24),vec3(1.40,.12,.26),.03),-(bore+.03)),2.);
  put(d,id,box(p-vec3(0,.30,.50),vec3(1.46,.42,.04),.02),3.);put(d,id,box(p-vec3(0,-.14,.26),vec3(1.40,.05,.30),.02),2.);
  // crank, rods, pistons, valves
  put(d,id,length(p.yz-vec2(.36,0))-.085+step(1.62,abs(p.x))*1.,4.);
  for(int i=0;i<4;i++){float x=px(i),a=a0+pinA(i);vec2 pin=vec2(.36+.24*cos(a),.24*sin(a));float y=.36+pist(a);
    vec3 q=p-vec3(x,0,0);for(int s=0;s<2;s++){float sx=s==0?-.155:.155;vec3 w=q-vec3(sx,0,0);vec2 u=rot(-a)*(w.yz-vec2(.36,0));float web=max(min(box2(u-vec2(.10,0),vec2(.23,.105),.06),length(u-vec2(-.13,0))-.225),abs(w.x)-.045);put(d,id,web,4.);}
    put(d,id,max(length(p.yz-pin)-.070,abs(q.x)-.12),4.);
    vec2 ra=pin,rb=vec2(y,0);vec2 pa=p.yz-ra,ba=rb-ra;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);float rod=max(length(pa-ba*h)-mix(.075,.045,h),abs(q.x)-.040);rod=min(rod,max(length(p.yz-pin)-.115,abs(q.x)-.050));put(d,id,rod,5.);
    float r=length(q.xz);float ps=max(r-.250,abs(q.y-y-.06)-.165);ps=max(ps,-max(max(abs(fract((q.y-y-.10)*17.)-.5)/17.-.010,-(r-.238)),-(q.y-y-.045)));ps=max(ps,-max(max(abs(q.x)-.10,q.y-y+.02),-1.));put(d,id,ps,6.);
    // the charge, where it burns
    float cyc=fract((a0+(i==0?0.:i==1?PI*3.:i==2?PI:PI*2.))/12.5664);float gas=max(r-.255,max(y+.235-q.y,q.y-1.735));if(cyc<.27)put(d,id,gas,10.);
    for(int v=0;v<2;v++){float vx=v==0?-.115:.115;float ph=fract(cyc-(v==0?.27:.52));float op=.085*smoothstep(0.,.06,ph)*smoothstep(.25,.18,ph);vec3 z=q-vec3(vx,1.76-op,-.0);put(d,id,max(length(z.xz)-.022,abs(z.y-.30)-.30),7.);put(d,id,max(length(z.xz)-mix(.095,.022,clamp(z.y/.09,0.,1.)),abs(z.y-.02)-.02),7.);
      float sy=z.y-.36;float sp=length(vec2(length(z.xz)-.070,(fract(sy*17.+atan(z.z,z.x)/6.2832)-.5)/17.))-.0125;put(d,id,max(sp,abs(sy)-.15)*.8,8.);put(d,id,max(length(z.xz)-.080,abs(z.y-.545)-.022),7.);
      vec2 cu=rot(a0*.5+float(i)*1.7+float(v)*1.9)*(p.yz-vec2(2.44,0));put(d,id,max(smin(length(cu)-.075,length(cu-vec2(.055,0))-.045,.04),abs(q.x-vx)-.045),4.);}}
  put(d,id,max(length(p.yz-vec2(2.44,0))-.045,abs(p.x)-1.52),4.);
  // flywheel, and the belt that drives the cams
  put(d,id,max(length(p.yz-vec2(.36,0))-.60,abs(p.x-1.78)-.085)-.02,4.);put(d,id,max(abs(length(p.yz-vec2(.36,0))-.44)-.03,abs(p.x-1.88)-.02),3.);
  float s1=length(p.yz-vec2(.36,0))-.17,s2=length(p.yz-vec2(2.44,0))-.30;put(d,id,max(min(s1,s2),abs(p.x+1.62)-.06),5.);
  {vec2 u=p.yz;float h=clamp((u.x-.36)/2.08,0.,1.);float e=length(u-vec2(.36+2.08*h,0))-mix(.19,.32,h);put(d,id,max(abs(e)-.016,abs(p.x+1.62)-.055)*.9,3.);}
  return d;}
//#include look
vec3 scene(vec2 p){vec3 o=vec3(-2.7,2.15,-6.6);vec3 d=ray(p,o,vec3(.05,1.10,.1),1.98);float t=march(o,d,18.);if(t<0.)return OL[1];vec3 L=normalize(vec3(-.42,.62,-.66));vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=lit(q,n,L,5.),a=occ(q,n,.12),s=max(dot(n,normalize(vec3(.8,.2,-.5))),0.);vec3 rf=reflect(d,n);float sp=smoothstep(.30,.95,rf.y)*a;
  if(id==9.)return ink(.52-.20*smoothstep(.1,1.,length(p-vec2(-.35,.35))),0.,.45);if(id==1.)return ink(.24+.34*l,0.,.45);
  if(id==10.)return ink(.80+.16*n2(q.xy*14.),1.,.42);if(id==2.)return ink(.24+.36*l+.10*a,1.,.32);if(id==3.)return ink(.06+.26*l+.10*s*a,0.,.3);
  if(id==6.)return ink(.40+.44*l+.18*sp+.10*s,0.,.3);if(id==8.)return ink(.36+.46*l,1.,.25);if(id==7.)return ink(.30+.48*l+.2*sp,0.,.28);if(id==5.)return ink(.20+.40*l+.20*s*a+.12*sp,0.,.3);
  return ink(.10+.38*l+.20*s*a+.22*sp,0.,.3);}
