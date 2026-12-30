// people on a hill at night, a telescope, and the planet they came to see
const vec2 PC=vec2(.02,.115);const float PR=.235;const float TILT=-.30;
vec2 ring(vec2 p){vec2 q=rot(TILT)*(p-PC);return vec2(length(vec2(q.x,q.y/.23)),q.y);}
float band(float r){float x=r/PR;if(x<1.28||x>2.28)return -1.;if(x>1.93&&x<2.02)return -1.;float v=x<1.52?.34:x<1.93?.70:.50;v+=.10*sin(x*52.)*step(1.52,x)+.05*sin(x*117.);return v;}
vec3 planet(vec2 p,out bool on){on=false;vec2 q=p-PC;float r=length(q);vec2 g=ring(p);float b=band(g.x);bool front=g.y<0.;
  vec3 L=normalize(vec3(-.72,.42,.55));
  if(b>=0.&&(front||r>PR)){on=true;
    // the shadow of the planet on its rings
    vec2 qq=rot(TILT)*q;bool dark=!front&&qq.x>PR*.35&&qq.x<PR*1.75&&qq.y<PR*.52&&length(vec2(qq.x-PR*1.02,qq.y*3.2))<PR*.80;
    return ink(dark?.12:b*.92+.05,0.,.22);}
  if(r<PR){on=true;vec3 n=vec3(q/PR,sqrt(max(0.,1.-r*r/PR/PR)));float l=max(dot(n,L),0.);
    vec2 t=rot(TILT)*n.xy;float lat=t.y+.23*n.z;float w=.02*f2(vec2(t.x*3.,lat*18.));
    float v=.10+.78*pow(l,.75);v+=.085*sin(lat*17.+w*30.)*l+.05*sin(lat*41.+2.)*l;
    // the shadow of the rings on the planet
    float s=(lat-.20*n.z-.02);if(abs(s-.035)<.034)v*=.42;
    return ink(v,1.,.42);}
  return vec3(0);}
/* a person of height 1, seen from behind: natural proportions, a coat or a skirt, one arm */
float man(vec2 p,float k){
  float sx=k*7.3;float broad=.92+.18*fract(sx);float d=length((p-vec2(.012*sin(sx),.925))*vec2(1.,.82))-.058;
  d=smin(d,cap2(p,vec2(0,.87),vec2(0,.80),.028,.040),.02);
  float sh=.092*broad;d=smin(d,cap2(vec2(abs(p.x),p.y),vec2(0.,.795),vec2(sh,.765),.036,.034),.03);
  float hem=fract(k*3.1)>.55?.36:.47;float y=clamp((p.y-hem)/(.79-hem),0.,1.);float wd=mix(hem<.4?.108:.086,sh+.014,smoothstep(.1,1.,y))-.012*sin(y*3.14);
  d=smin(d,max(abs(p.x)-wd*broad,max(p.y-.80,hem-p.y)),.03);
  float st=.045+.028*fract(k*5.7);vec2 lp=vec2(p.x+.012*sin(k*9.),p.y);
  if(fract(k*1.7)<.26){float yy=clamp((p.y-.10)/.4,0.,1.);d=smin(d,max(abs(p.x)-mix(.125,.09,yy),max(p.y-.5,.09-p.y)),.02);}
  d=min(d,smin(cap2(lp,vec2(-.045,.48),vec2(-st,.04),.050,.027),cap2(lp,vec2(.045,.48),vec2(st,.04),.050,.027),.015));
  d=min(d,min(cap2(lp,vec2(-st,.022),vec2(-st-.022,.015),.022,.018),cap2(lp,vec2(st,.022),vec2(st+.022,.015),.022,.018)));
  // arms: in the pockets, hanging, or one of them showing the planet to a child
  for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec2 q=vec2(p.x*s,p.y);bool pt=abs(k-.80)<.01&&i==0;
    if(pt){d=min(d,min(cap2(q,vec2(sh,.765),vec2(.225,.80),.032,.027),cap2(q,vec2(.225,.80),vec2(.345,.905),.027,.017)));}
    else if(fract(k*4.9)>.5){d=min(d,min(cap2(q,vec2(sh+.008,.76),vec2(sh+.055,.61),.032,.027),cap2(q,vec2(sh+.055,.61),vec2(sh+.012,.50),.027,.022)));}
    else d=min(d,min(cap2(q,vec2(sh+.008,.76),vec2(sh+.026,.60),.032,.026),cap2(q,vec2(sh+.026,.60),vec2(sh+.020,.445),.026,.019)));}
  if(fract(k*6.1)>.62)d=smin(d,length((p-vec2(0,.875))*vec2(1.,.62))-.052,.02); // long hair
  return d;}
float hill(float x){return -.185+.030*sin(x*1.9+.7)+.012*sin(x*5.1)+.0025*f2(vec2(x*46.,1.))*2.;}
float crowd(vec2 p){float d=1.;
  const float X[17]=float[](-.792,-.748,-.62,-.548,-.512,-.395,-.352,-.300,-.085,-.036,.040,.158,.330,.372,.470,.515,.705);
  const float T[17]=float[](.168,.160,.172,.100,.165,.170,.158,.166,.171,.163,.108,.168,.160,.172,.166,.158,.170);
  const float K[17]=float[](1.31,2.05,3.41,4.23,.80,6.12,7.65,8.31,9.02,10.43,11.2,5.31,13.7,14.27,15.9,16.4,17.3);
  for(int i=0;i<17;i++){float x=X[i];vec2 q=vec2(p.x-x,p.y-hill(x)+.004)/T[i];if(abs(q.x)<.6&&q.y>-.1&&q.y<1.2)d=min(d,man(q,K[i])*T[i]);}
  // the telescope on its legs, between two of them
  vec2 t=vec2(p.x-.232,p.y-hill(.232));vec2 a=vec2(0,.098);
  d=min(d,min(cap2(t,a,vec2(-.034,-.004),.0022,.0018),min(cap2(t,a,vec2(.034,-.004),.0022,.0018),cap2(t,a,vec2(.004,-.004),.0022,.0018))));
  vec2 u=rot(-.62)*(t-a-vec2(0,.010));d=min(d,box2(u-vec2(-.004,0),vec2(.058,.0095),.002));d=min(d,box2(u-vec2(-.058,0),vec2(.012,.0125),.002));d=min(d,box2(u-vec2(.058,-.004),vec2(.004,.012),.002));
  return d;}
vec3 scene(vec2 p){
  if(p.y<hill(p.x)){float g=f2(p*vec2(30.,60.));return ink(.05+.06*g*smoothstep(.10,0.,hill(p.x)-p.y),0.,.3);}
  float c=crowd(p);if(c<0.)return OL[0];
  // the grass of the ridge
  float gr=hill(p.x)+.010*pow(n2(vec2(p.x*230.,1.)),2.);if(p.y<gr)return OL[0];
  bool on;vec3 b=planet(p,on);if(on)return b;
  // the stars, and the milky way as a spray
  float sky=.14+.20*smoothstep(.30,-.20,p.y);vec2 m=rot(.62)*(p-vec2(-.2,.2));sky+=.13*exp(-pow(m.y/.10,2.))*(f2(m*vec2(4.,9.))*1.5-.2);
  vec2 cell=floor(p*46.),f=fract(p*46.);float s=h1(cell);if(s>.80){vec2 at=vec2(h1(cell+2.),h1(cell+5.))*.7+.15;float mag=pow(h1(cell+9.),5.);if(length(f-at)<.035+.075*mag)return mag>.35?OL[8]:OL[6];}
  return ink(sky,0.,.48);}
