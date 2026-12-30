// a needle sent to a mark: past it, back, and still
//#include kit
float A=-.95,B=.72;
float resp(float t){return 1.-exp(-5.2*t)*(cos(17.*t)+.31*sin(17.*t));}
float mark(){return T<.06||T>.56?A:B;}
float needle(){if(T<.06)return A;if(T<.56)return mix(A,B,resp((T-.06)*1.75));return mix(B,A,resp((T-.56)*1.75));}
float map(vec3 p,out float id){float d=1e3;id=0.;put(d,id,.62-p.z,1.);float r=length(p.xy);
  put(d,id,max(abs(r-1.30)-.10,abs(p.z-.22)-.30)-.03,2.);                       // the ring
  put(d,id,max(r-1.24,abs(p.z-.36)-.03),3.);                                    // its face
  vec2 u=rot(needle())*p.xy;float w=mix(.050,.010,smoothstep(-.3,1.02,u.y));put(d,id,max(max(abs(u.x)-w,abs(p.z-.10)-.012),max(-.34-u.y,u.y-1.02))*.8,4.);put(d,id,max(length(u-vec2(0,-.30))-.085,abs(p.z-.10)-.012),4.);
  put(d,id,max(r-.115,abs(p.z-.08)-.06)-.01,2.);put(d,id,max(r-.045,abs(p.z-.0)-.03)-.005,5.);
  vec2 m=rot(mark())*p.xy;put(d,id,max(max(abs(m.x)-(m.y-.99)*.42,abs(m.y-1.09)-.095),abs(p.z-.27)-.03)*.8,6.);return d;}
//#include look
vec3 scene(vec2 p){vec3 o=vec3(-.85,.72,-5.4);vec3 d=ray(p,o,vec3(.10,-.03,.2),1.62);float t=march(o,d,20.);if(t<0.)return OL[1];vec3 L=normalize(vec3(-.52,.62,-.58));vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=lit(q,n,L,6.),a=occ(q,n,.12),s=max(dot(n,normalize(vec3(.7,-.1,-.5))),0.);
  if(id==1.){float g=length(p-vec2(-.5,.35));return ink(.16+.26*l-.10*smoothstep(.2,1.2,g),0.,.44);}
  if(id==3.){float r=length(q.xy);float an=atan(q.x,q.y);float v=.52+.40*l;vec3 c=ink(v,0.,.34);
    float k=an/.1571;float f=abs(fract(k+.5)-.5)*.1571*r;float big=step(abs(fract(k/5.+.5)-.5),.1);if(abs(an)<2.36+.02){if(r>mix(1.06,.96,big)&&r<1.14&&f<mix(.007,.014,big))c=ink(.10,0.,.2);if(abs(r-1.165)<.006)c=ink(.10,0.,.2);}
    // the way it went: the same swing as a line, under the needle
    if(q.y<-.36&&q.y>-.86&&abs(q.x)<.60){float x=(q.x+.60)/1.20;float yy=T<.5?x:x;float t0=clamp((x-.12)*1.35,0.,2.);float cv=x<.12?0.:resp(t0);float y=-.78+.26*cv;float sl=x<.12?0.:abs(resp(t0+.004)-resp(t0-.004))/.008*.26*1.35/1.20;if(abs(q.y-y)<.012*sqrt(1.+sl*sl))c=ink(.42+.2*l,1.,.25);if(abs(q.y+.52)<.0035&&fract(x*16.)<.55)c=ink(.30,0.,.2);}
    return c;}
  if(id==4.)return ink(.06+.22*l,0.,.25);if(id==6.)return ink(.46+.40*l,1.,.28);if(id==5.)return ink(.45+.45*l,1.,.28);
  vec3 rf=reflect(d,n);return ink(.10+.40*l+.20*s*a+.26*smoothstep(.45,.95,dot(rf,L)),0.,.30);}
