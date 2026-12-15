f=require("fs"),[i]=f.globSync("/i*/*"),f.writeFileSync(i.replace(/in/g,"out"),f.readFileSync(i,"utf8").replace(/\d+\n|(.)\1*/g,(m,c)=>m.length+c||""))
