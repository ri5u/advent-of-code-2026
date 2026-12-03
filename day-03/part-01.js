import fs from "node:fs";

const grid = fs.readFileSync('test-input.txt', 'utf8').trim().split('\n').map(line => [...line]);

const rows = grid.length;
const cols = grid[0].length;

let totalSquares = 0;
for(let i = 0; i < rows; i++){
    for(let j = 0; j < cols; j++){
        if(grid[i][j] !== '#') continue;
        const max_squares = Math.min(rows-i-1, cols-j-1);
        for(let k = 1; k <= max_squares; k++){
            if(grid[i][j] === grid[i+k][j] && grid[i][j] === grid[i][j+k] && grid[i][j] === grid[i+k][j+k]) totalSquares++;
        }
    }
}

console.log(`Total Square: ${totalSquares}`);
