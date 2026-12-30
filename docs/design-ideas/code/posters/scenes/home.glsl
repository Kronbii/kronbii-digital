// the 5-inch quad comes home by itself: the way it flew, and the place it left from
//#include kit
//#include quadbody
vec3 loc(vec3 p){p-=vec3(-.05,1.62+.05*sin(6.2832*T),0);p.xy=rot(-.10+.03*sin(6.2832*T))*p.xy;p.yz=rot(.05*cos(6.2832*T))*p.yz;p.xz=rot(-.52)*p.xz;return p/.62;}
vec3 way(float s){return vec3(-.05,1.62,0)+vec3(-1.5*s-3.4*s*s,1.35*s-.50*s*s,1.8*s+5.*s*s);}
float map(vec3 p,out float id){float d=1e3;id=0.;put(d,id,p.y+.05*(f2(p.xz*.9)-.5)*smoothstep(1.1,1.8,length(p.xz)),9.);
  vec3 q=loc(p);float b=box(q,vec3(1.45,.62,1.45),0.);if(b<.25){float e=1e3,i=0.;quadbody(q,e,i);put(d,id,e*.62,i);}else put(d,id,(b+.1)*.62,0.);
  put(d,id,cyl(p-vec3(0,.02,0),1.02,.035,.012),10.);
  float w=1e3;for(int i=0;i<26;i++){float s=(float(i)+.5-fract(T*2.))/22.;if(s<.075)continue;vec3 a=way(s),c=way(s+.022);w=min(w,cap(p,a,c,.018+.040*s));}put(d,id,w,11.);return d;}
//#include look
vec3 scene(vec2 p){vec3 o=vec3(-1.35,1.32,-4.7);vec3 d=ray(p,o,vec3(.10,1.10,0),1.62);vec3 L=normalize(vec3(.62,.36,.40));float t=march(o,d,40.);
  float td=1e3,sh=0.;{vec3 O2=loc(o),D2=loc(o+d)-O2;for(int i=0;i<4;i++){float a=.7854+1.5708*float(i);vec3 c=vec3(cos(a),0,sin(a))*AR*.80+vec3(0,.185,0);float tt=(c.y-O2.y)/D2.y;vec3 q=O2+D2*tt-c;float r=length(q.xz);if(tt>0.&&r<.64&&tt<td){td=tt;float an=atan(q.z,q.x)+6.2832*T*2.*(i%2==0?1.:-1.);sh=(.35+.65*pow(abs(sin(an*1.5+r*1.3)),3.))*smoothstep(.05,.2,r);if(r>.612)sh=1.;}}}
  vec3 c;if(t<0.){float hz=-.115;float y=p.y-hz;float sn=length(p-vec2(.47,hz+.085))-.118;float far=.125+.10*(rid(vec2(p.x*1.4+1.7,4.))-.5),mid=.060+.07*(rid(vec2(p.x*2.3+5.,9.))-.5);
    if(y<mid){float a=rid(vec2(p.x*9.+y*6.,p.y*9.)),b=rid(vec2(p.x*9.+.05+y*6.,p.y*9.));c=ink(.22+.12*(b-a)*7.,0.,.32);}else if(y<far){float a=rid(vec2(p.x*7.+y*7.,p.y*7.)),b=rid(vec2(p.x*7.+.05+y*7.,p.y*7.));float l=(b-a)*7.;c=ink(.42+.12*l,l>0.?1.:0.,.3);}
    else if(sn<0.)c=ink(.93,1.,.2);else c=ink(.50+.20*smoothstep(.5,0.,y)+.18*exp(-max(sn,0.)*6.),1.,.44);}
  else{vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=lit(q,n,L,6.),a=occ(q,n,.1),s=max(dot(n,normalize(vec3(-.6,.45,-.6))),0.);vec3 rf=reflect(d,n);float hz=smoothstep(5.,30.,t);
    if(id==9.){float g=step(.60,n2(vec2(q.x*22.,q.z*7.))*.6+n2(vec2(q.x*66.,q.z*15.))*.4);c=ink(mix(.13+.34*l+.10*g*(1.-hz),.30,hz*.7),0.,.38);}
    else if(id==10.){float r=length(q.xz);bool ring=r>.80&&r<.90;vec2 h=q.xz;h=rot(-.30)*h;bool H=max(abs(h.x)-.34,abs(h.y)-.42)<0.&&(abs(h.x)>.20||abs(h.y)<.075);c=(ring||H)?ink(.56+.38*l,1.,.3):ink(.20+.30*l,0.,.34);}
    else if(id==11.)c=OL[8];else{float v=id==1.?.05+.30*l+.20*s*a:id==2.?.20+.46*l+.30*s*a:id==3.?.28+.42*l+.14*s:id==4.?.34+.40*l+.22*s:.10+.6*smoothstep(.6,.95,dot(rf,L));c=ink(v,id==4.?1.:0.,.28);}}
  if(td<1e3&&(t<0.||td<t)&&GR<.46*sh)c=ink(t<0.?.10:.60,0.,.3);return c;}
