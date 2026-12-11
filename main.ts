// Tiny RLE for make.fun: read the one input file, drop the T line, encode runs.
const fs = require('fs');
const [name] = fs.readdirSync('/input');
const input = fs.readFileSync('/input/' + name) + '';
const body = input.slice(input.indexOf('\n') + 1);
const encoded = body.replace(/(.)\1*/g, (run, ch) => run.length + ch);
fs.writeFileSync('/output/' + name.replace('in', 'out'), encoded);
