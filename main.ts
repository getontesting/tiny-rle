$=require('fs'),[a]=$.globSync('/i*/*')
$.writeFileSync(a.replace(/in/g,'out'),$.readFileSync(a,'utf8').replace(/\d+\n|(.)\1*/g,($,n)=>$.length+n||''))