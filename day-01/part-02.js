import fs from 'node:fs';

const lines = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

const ids = lines.map(Number);

console.log(ids);
const freq = new Map();

for(let i of ids) {
    console.log(i);
    freq.set(i, (freq.get(i) ?? 0) + 1);
}

const arr = [...freq];
const sorted = arr.sort((a, b) => {
    return a[1] - b[1];
});

const res = sorted[0][0] * sorted[1][0] * sorted[2][0];
console.log(res);
