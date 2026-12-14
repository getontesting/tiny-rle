f=require('fs'),[i]=f.readdirSync('/input')
f.writeFileSync('/output/'+i.replace('.in','.out'),f.readFileSync('/input/'+i,'utf8').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
