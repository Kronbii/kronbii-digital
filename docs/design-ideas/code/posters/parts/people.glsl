/* a person of natural proportions, 1.75 high, facing -x: each thigh and knee, each arm and elbow, in radians.
   part: 1 skin, 2 hair, 3 shirt, 4 trousers, 5 shoes */
float limb(vec3 p,vec3 a,float t,float b,float l1,float l2,float r1,float r2,out vec3 end,out float along){vec3 k=a+l1*vec3(-sin(t),-cos(t),0);end=k+l2*vec3(-sin(t-b),-cos(t-b),0);
  vec3 pa=p-a,ba=k-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);float d=length(pa-ba*h)-mix(r1,mix(r1,r2,.5),h);along=h;pa=p-k;ba=end-k;h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);float e=length(pa-ba*h)-mix(mix(r1,r2,.5),r2,h);if(e<d){d=e;along=1.+h;}return d;}
float person(vec3 p,vec2 lL,vec2 lR,vec2 aL,vec2 aR,float lean,out float part){vec3 e;float g;vec3 q=p;q.y-=.93;vec3 u=q;u.xy=rot(lean)*u.xy;
  // trousers
  float lg=length((q-vec3(0,.02,0))*vec3(1.,1.2,.80))-.125;lg=smin(lg,limb(q,vec3(0,-.02,.085),lL.x,lL.y,.43,.40,.085,.050,e,g),.03);vec3 f1=e;lg=smin(lg,limb(q,vec3(0,-.02,-.085),lR.x,lR.y,.43,.40,.085,.050,e,g),.03);vec3 f2_=e;
  float d=lg;part=4.;
  float sh=min(box(q-f1-vec3(-.050,-.035,0),vec3(.125,.040,.045),.034),box(q-f2_-vec3(-.050,-.035,0),vec3(.125,.040,.045),.034));if(sh<d){d=sh;part=5.;}
  // a loose shirt, with its sleeves
  float t=length((u-vec3(.0,.10,0))*vec3(1.05,.72,.80))-.135;t=smin(t,length((u-vec3(0,.29,0))*vec3(1.30,.66,.84))-.172,.10);t=smin(t,cap(vec3(u.xy,abs(u.z)),vec3(0,.425,.04),vec3(0,.400,.165),.062),.05);t=smin(t,length(u-vec3(0,.47,0))-.062,.03);
  float a1=limb(u,vec3(0,.395,.195),aL.x,-aL.y,.28,.25,.056,.032,e,g);vec3 h1_=e;float s1=g<.62?a1-.006:1e3,k1=a1;float a2=limb(u,vec3(0,.395,-.195),aR.x,-aR.y,.28,.25,.056,.032,e,g);vec3 h2_=e;float s2=g<.62?a2-.006:1e3;t=smin(t,min(s1,s2),.02);if(t<d){d=t;part=3.;}
  // skin: forearms, hands, neck, face
  float k=min(k1,a2);k=min(k,min(length((u-h1_)*vec3(.8,1.,1.25))-.040,length((u-h2_)*vec3(.8,1.,1.25))-.040));k=min(k,cap(u,vec3(.005,.47,0),vec3(-.012,.56,0),.046));
  vec3 H=u-vec3(-.022,.655,0);float hd=length(H*vec3(.98,.80,1.16))-.094;hd=smin(hd,length((H-vec3(-.034,-.060,0))*vec3(1.,1.,1.15))-.050,.035);hd=smin(hd,length(H-vec3(-.100,-.014,0))-.013,.022);k=min(k,hd);if(k<d){d=k;part=1.;}
  float hr=length((H-vec3(.012,.012,0))*vec3(.95,.80,1.10))-.106;hr=max(hr,.004-dot(H-vec3(-.012,.020,0),normalize(vec3(.66,.75,0))));hr=max(hr,-H.y-.070);if(hr<d){d=hr;part=2.;}
  return d;}
float person(vec3 p,vec2 lL,vec2 lR,vec2 aL,vec2 aR,float lean){float k;return person(p,lL,lR,aL,aR,lean,k);}
