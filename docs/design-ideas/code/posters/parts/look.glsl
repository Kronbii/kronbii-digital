float map(vec3 p){float i;return map(p,i);}
vec3 nor(vec3 p){vec2 e=vec2(.0013,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float march(vec3 o,vec3 d,float far){float t=.008;for(int i=0;i<200;i++){float s=map(o+d*t);if(s<.0008)return t;t+=s*.85;if(t>far)break;}return -1.;}
float lit(vec3 q,vec3 n,vec3 L,float far){float l=max(dot(n,L),0.);return march(q+n*.012,L,far)>0.?l*.06:l;}
float occ(vec3 q,vec3 n,float r){return clamp(map(q+n*r)/r,0.,1.);}
