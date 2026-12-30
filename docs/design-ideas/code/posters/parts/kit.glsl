void put(inout float d,inout float id,float e,float k){if(e<d){d=e;id=k;}}
float cone(vec3 p,vec3 a,vec3 b,float ra,float rb){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(ra,rb,h);}
vec3 ray(vec2 p,vec3 o,vec3 to,float f){vec3 w=normalize(to-o),r=normalize(cross(vec3(0,1,0),w)),u=cross(w,r);return normalize(r*p.x+u*p.y+w*f);}
