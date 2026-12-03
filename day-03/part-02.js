import fs from "node:fs";

const grid = fs.readFileSync('input.txt', 'utf8').trim().split('\n').map(line => [...line]);

const rows = grid.length;
const cols = grid[0].length;

let totalSquares = 0;
for(let i = 0; i < rows; i++){
    for(let j = 0; j < cols; j++){
        const max_squares = Math.min(rows-i-1, cols-j-1);
        for(let k = 1; k <= max_squares; k++){
            //Without any rotations
            if(grid[i][j] === '#' && grid[i][j] === grid[i+k][j] && grid[i][j] === grid[i][j+k] && grid[i][j] === grid[i+k][j+k]) totalSquares++;
            //For size k there are k-1 rotations possible so we check those positions also. 
            for(let r = 1; r <= k-1; r++){
                if(grid[i][j+r] === '#' && grid[i][j+r] === grid[i+k-r][j] && grid[i][j+r] === grid[i+r][j+k] && grid[i][j+r] === grid[i+k][j+k-r]) totalSquares++;
            }
        }
    }
}

console.log(`Total Square: ${totalSquares}`);
console.log(`${rows} rows, ${cols} cols`)
