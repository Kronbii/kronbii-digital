const fs=require('fs');const D=process.cwd()+'/s/'
const V='alef ba ta tha jim hha kha dal dhal ra zay sin shin sad dad tta zza ain ghain fa qaf kaf lam mim nun ha waw ya'.split(' ')
const at={w:1000,h:950,aa:2,frame:[-.02,.37,1.97,.30],cuff:1.02,grains:760};const G=[{...at,pose:'rest',out:D+'rest.png'}]
for(const n of V)[.2,.48,.78,.95,1].forEach((k,i)=>G.push({...at,between:['rest',n,k],pose:'rest',out:D+n+'-'+i+'.png'}))
for(let p=0;p<3;p++)fs.writeFileSync('js'+p+'.json',JSON.stringify(G.filter((_,i)=>i%3===p)))
