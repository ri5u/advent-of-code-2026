import fs from "node:fs";

// const lines = fs.readFileSync('test-input.txt', 'utf8').trim().split('\n');
const lines = fs.readFileSync('input.txt', 'utf8').trim().split('\n');
let total = 0;
for(let line of lines) {
    for(let i = 1; i <= line.length; i++){
        let flag = true;
        let visited = line.length;
        let j = 0;
        let curr_char = line[j];
        while(visited--) {
            if(j+i >= line.length) {
                j = (j % i) + 1;    
                curr_char = line[j];
                continue;
            }
            let next_char = line[j+i];
            if(next_char === '?') {
                j += i;
                continue;
            }        
            if(curr_char === '?') {
                curr_char = next_char;
            } else if(curr_char !== next_char) {
                flag = false;
                break;
            }

            j += i;
        }
        if(flag){
            total += i;
            break;
        }
    }
}

console.log(`Total cost: ${total}`);
// let maxLength = 0;
// for(let l of lines) {
//     maxLength = Math.max(maxLength, l.length);
// }

// console.log(maxLength);
