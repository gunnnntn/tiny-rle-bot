i=require('fs'),[n]=i.readdirSync(a='/input/'),i.writeFileSync('/output/'+n.replace(/in$/,'out'),(''+i.readFileSync(a+n)).
replace(/.+\n/,'').replace(/(.)\1*/g,r=>r.length+r[0]))