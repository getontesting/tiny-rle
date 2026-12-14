f=require('fs'),[i]=f.readdirSync('/input')
f.writeFileSync('/output/'+i.replace('in','out'),(f.readFileSync('/input/'+i)+'').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))