#version 300 es
precision highp float;precision highp int;
out vec4 O;uniform vec2 R,off;uniform float AA;uniform vec4 view;/* how much more of the scene, moved by, grains down the height */uniform sampler2D word;uniform float T;/* where in its loop, 0 to 1 */
#define PI 3.14159265
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n2(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float n3(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float f2(vec2 q){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n2(q);q=q*2.03+17.1;a*=.5;}return s;}
float f3(vec3 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n3(q);q=q*2.03+17.1;a*=.5;}return s;}
float rid(vec2 q){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*(1.-abs(2.*n2(q)-1.));q=q*2.07+9.3;a*=.5;}return s;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float box2(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float cyl(vec3 p,float r,float h,float e){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.))-r;}
float cap2(vec2 p,vec2 a,vec2 b,float r0,float r1){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(r0,r1,h);}
/* the inks, dark to light: the olive ramp and the amber ramp */
const vec3 OL[9]=vec3[](vec3(.078,.082,.059),vec3(.118,.129,.090),vec3(.176,.196,.141),vec3(.263,.286,.200),vec3(.396,.420,.294),vec3(.565,.592,.400),vec3(.737,.757,.518),vec3(.878,.890,.737),vec3(.949,.949,.867));
const vec3 AM[9]=vec3[](vec3(.094,.075,.047),vec3(.169,.118,.063),vec3(.290,.184,.082),vec3(.443,.275,.106),vec3(.620,.392,.145),vec3(.765,.525,.231),vec3(.863,.671,.392),vec3(.933,.812,.588),vec3(.969,.922,.784));
vec2 GP;float GR;
/* flat tones; from one to the next a fine spray, as from an airbrush */
vec3 ink(float v,float warm,float spray){float x=clamp(v,0.,.999)*8.;float i=floor(x),f=x-i;float w=max(spray,.02);float s=smoothstep(.5-w,.5+w,f);float g=GR;int k=int(i+step(g,s*1.02-.01));return mix(OL[min(k,8)],AM[min(k,8)],step(.5,warm));}
vec3 scene(vec2 p);
void main(){vec3 c=vec3(0);int A=int(AA);for(int i=0;i<A;i++)for(int j=0;j<A;j++){vec2 f=gl_FragCoord.xy+off+(vec2(i,j)+.5)/AA-.5;vec2 p=(f-.5*R)/R.y;GP=p*view.w;p=p*view.x+view.yz;GR=h1(floor(GP*1.15)+.5)*.75+h1(floor(GP*.6)+3.7)*.25;c+=scene(p);}O=vec4(c/float(A*A),1);}
