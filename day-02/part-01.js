import fs from 'node:fs';

const moves = fs.readFileSync('input.txt', 'utf8').trim();

const pos = {
   'r' : 0,
   'o' : 1,
   'y' : 2,
   'g' : 3,
   'b' : 4,
   'v' : 5,
}


const waypoints = 'roygbv';

const freq_map = new Map();

for(let move of moves) {
    freq_map.set(move, (freq_map.get(move) ?? 0) + 1);
}

let curr_pos = 'r';

const total_size = 6;
let total_moves = 0;

let new_moves = [];

while(freq_map.size) {
    let idx_next_move = pos[curr_pos];
    while(freq_map.get(waypoints[idx_next_move]) === undefined) {
        idx_next_move--;
        idx_next_move = (idx_next_move + total_size) % total_size;
    }
    
    new_moves.push(waypoints[idx_next_move]);
    curr_pos = new_moves.at(-1);
    freq_map.set(curr_pos, freq_map.get(curr_pos) - 1);
    if(freq_map.get(curr_pos) === 0) freq_map.delete(curr_pos);
}

curr_pos = 'r';
for(let move of new_moves) {
    if(pos[move] <= pos[curr_pos]) {
        total_moves += ((pos[move] + total_size) - pos[curr_pos]);
        curr_pos = move;
    }
    else {
        total_moves += (pos[move] - pos[curr_pos])
        curr_pos = move;
    }
}

console.log(total_moves);
