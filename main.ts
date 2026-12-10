g=require('fs')
j=g.readdirSync('/input')[0],g.writeFileSync('/output/'+j.slice(0,-2)+'out',(g.readFileSync('/input/'+j)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))