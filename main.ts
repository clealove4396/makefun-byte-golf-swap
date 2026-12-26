import fs from "fs"

const [file] = fs.readdirSync("/input")
const data = fs.readFileSync("/input/" + file, "utf8")
const result = data.replace(/([^\n])([^\n])/gu, "$2$1")
fs.writeFileSync("/output/" + file.replace(/\.in$/, ".out"), result)
