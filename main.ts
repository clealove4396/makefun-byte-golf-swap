import fs from 'fs';
const [file] = fs.readdirSync('/input');
const text = fs.readFileSync('/input/' + file, 'utf8');
fs.writeFileSync('/output/' + file.slice(0, -2) + 'out', text.replace(/([^\n])([^\n])/gu, '$2$1'));
