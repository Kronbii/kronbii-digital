// a camera on two boards and a hinge, turning with the sky
//#include kit
float op(){return .30+.13*(.5-.5*cos(6.2832*T));}
float map(vec3 p,out float id){float d=1e3;id=0.;put(d,id,p.y+.22*sin(p.x*.8+1.)*.5+.02*f2(p.xz*3.),1.);
  // the tripod
  for(int i=0;i<3;i++){float a=2.0944*float(i)+.45;vec3 f=vec3(cos(a),0,sin(a));put(d,id,cone(p,vec3(0,1.52,0)+f*.07,f*.82+vec3(0,-.05,0),.040,.030),2.);}put(d,id,cyl(p-vec3(0,1.55,0),.12,.07,.02),3.);
  // the boards: the lower one tilted to the pole, the upper one opening from their hinge
  vec3 q=p-vec3(0,1.70,0);q.xz=rot(.42)*q.xz;q.xy=rot(.52)*q.xy;
  put(d,id,box(q,vec3(.62,.026,.33),.006),2.);vec3 h=q-vec3(-.62,.045,0);put(d,id,max(length(h.xy)-.040,abs(h.z)-.30),3.);
  vec3 u=h;u.xy=rot(op())*u.xy;put(d,id,box(u-vec3(.60,.02,0),vec3(.60,.024,.33),.006),2.);
  // the bent rod and the two gears that push them apart
  float R=1.10;vec2 w=h.xy;float an=atan(w.y,w.x);put(d,id,max(max(length(vec2(length(w)-R,h.z-.18))-.013,-an-.05),an-.95),3.);vec3 g=q-vec3(.48,-.05,.18);put(d,id,cyl(g,.105+.010*sin(atan(g.z,g.x)*18.),.022,.004),3.);put(d,id,box(q-vec3(.34,-.09,-.12),vec3(.11,.06,.10),.01),4.);
  // ball head and camera, looking up
  vec3 c=u-vec3(.62,.05,0);put(d,id,cyl(c-vec3(0,.05,0),.055,.05,.01),3.);put(d,id,length(c-vec3(0,.14,0))-.062,3.);
  vec3 k=c-vec3(0,.33,0);k.xy=rot(-.38)*k.xy;put(d,id,box(k,vec3(.105,.145,.215),.03),4.);put(d,id,box(k-vec3(.0,.165,0),vec3(.07,.045,.075),.02),4.);vec3 l=k-vec3(-.12,0,0);float r=length(l.yz);
  put(d,id,max(r-.128,max(-l.x-.30,l.x))-.008,4.);put(d,id,max(abs(r-.142)-.012,abs(l.x+.10)-.05),4.);put(d,id,max(abs(r-.138)-.006,abs(l.x+.215)-.008),5.);put(d,id,max(r-.105,abs(l.x+.300)-.012),6.);
  return d;}
//#include look
vec3 scene(vec2 p){vec3 o=vec3(.75,1.25,-4.3);vec3 d=ray(p,o,vec3(-.10,1.62,0),1.62);vec3 L=normalize(vec3(-.55,.55,-.62));float t=march(o,d,9.);
  if(t<0.){ // the sky, turning about the pole
    vec2 c=p-vec2(-.46,.27);float r=length(c),a=atan(c.y,c.x);float sky=.13+.13*smoothstep(.45,-.35,p.y);float hz=-.245+.05*f2(vec2(p.x*2.4+3.,1.))+.03*rid(vec2(p.x*3.,4.));
    if(p.y<hz)return ink(.05+.05*smoothstep(.0,.2,hz-p.y),0.,.3);
    float len=.10+.42*(.5-.5*cos(6.2832*T));for(int k=0;k<2;k++){float N=k==0?74.:41.;float ri=floor(r*N);float rr=(ri+.5)/N;for(int j=0;j<3;j++){float s=h1(vec2(ri,float(j)+float(k)*7.));if(s<.42)continue;float a0=6.2832*h1(vec2(ri+3.,float(j)*2.+float(k)));float da=mod(a-a0,6.2832);float w=(.0009+.0016*pow(h1(vec2(ri,float(j)+9.)),3.));if(da<len&&abs(r-rr)<w)return h1(vec2(ri,float(j)+5.))>.72?AM[6]:(s>.75?OL[7]:OL[5]);}}
    if(r<.0042)return OL[8];return ink(sky,0.,.46);}
  vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=lit(q,n,L,4.),a=occ(q,n,.1),s=max(dot(n,normalize(vec3(.7,.35,-.5))),0.);
  if(id==1.)return ink(.05+.16*l,0.,.35);if(id==2.){float g=f2(vec2(q.x*2.+q.z*8.,q.y*3.)*2.);return ink(.24+.46*l+.10*(g-.5)+.18*s*a,1.,.3);}
  if(id==5.)return ink(.40+.4*l,1.,.25);if(id==6.){return ink(.10+.7*pow(max(dot(reflect(d,n),L),0.),3.),0.,.25);}if(id==4.)return ink(.05+.32*l+.18*s*a,0.,.3);
  vec3 rf=reflect(d,n);return ink(.18+.44*l+.26*s*a+.2*smoothstep(.4,.95,rf.y),0.,.28);}
