// Tiny RLE for make.fun: input is T then T lines; drop the count line and encode each run as <count><char>.
const fs = require('fs');
const [entry] = fs.readdirSync('/input');
const raw = fs.readFileSync('/input/' + entry) + '';
const body = raw.slice(raw.indexOf('\n') + 1);
const encoded = body.replace(/(.)\1*/g, (run, ch) => run.length + ch);
fs.writeFileSync('/output/' + entry.replace('in', 'out'), encoded);
