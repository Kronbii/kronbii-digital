const fs=require('fs');const D=process.cwd()+'/f/';const C=[[.27,1,.13,1],[.17,0,.36,0],[.25,1,.20,1],[.30,0,.12,1],[.19,0,.10,0]]
const S=[['open2',-.45,.80,.45,.02,1,.15,.64,-14],['open',-.70,.62,.40,.16,1,.05,.66,10],['open3',-.38,1.05,.35,-.04,1,.05,.30,-6],['open2',-.62,.78,.40,.22,1,.12,.62,16],['open',-.85,.42,.45,.10,1,.10,.24,-4]];const F=[[0,0],[.35,0],[.62,0],[.84,0],[1,0],[1,26],[1,-26]];const J=[]
const pick=process.argv[2]==='still'?[4]:[0,1,2,3,4,5,6]
for(const f of pick)S.forEach(([pose,a,b,c,d,e,g,cf,tw],i)=>J.push({pose,kind:i,cf,wear:C[i],up:F[f][0],twist:F[f][1]+tw,ua:[a,b,c],fa:[d,e,g],w:560,h:747,aa:2,out:D+`q-${i}-${f}.png`,frame:[-.9,1.5,7.2,.30],cuff:99,grains:600}))
fs.writeFileSync(process.argv[3],JSON.stringify(J))
