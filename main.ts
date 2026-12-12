f=require('fs'),[u]=f.readdirSync(i=process.env.MAKEFUN_INPUT_DIR||'/input')
f.writeFileSync(i+'/../output/'+u.slice(0,-2)+'out',f.readFileSync(i+'/'+u,'utf8').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
