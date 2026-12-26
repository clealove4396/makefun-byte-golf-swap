import fs from "fs"

const [file]=fs.readdirSync("/input").filter(f=>f.endsWith(".in"))
const data=fs.readFileSync("/input/"+file,"utf8")
const result=data.replace(/(.)(.)/gu,"$2$1")
fs.writeFileSync("/output/"+file.slice(0,-2)+"out",result)
