const fs = require('fs');
eval(fs.readFileSync('../helpers.js')+'');
const inFile = fs.readFileSync('inputs/input', 'utf8');

const regex = entireLine; // /([^\n]*)\n/gm

let input = [];
// let inputCopy = [...input];

let result;
while((result = regex.exec(inFile)) !== null) {
  const entireMatch = result[0]; // has new line char if entireLine
  const firstGroup = result[1];
  input.push(firstGroup);
}

input.forEach((row, rowNdx) => {
  [...row].forEach((val, colNdx) => {
    if (val === '#') {
      for (let remRow = rowNdx; remRow < input.length; remRow++) {
        for (let remCol = colNdx; remCol < input[0].length; remCol++) {
          if (remRow != rowNdx || remCol != remCol) {
            // first is [row, col]
            // second is [remRow][remCol]
            if (input[remRow][remCol] === '#') {
              let down = remRow - rowNdx
              let right = remCol - colNdx

              if (colNdx - down >= 0 && rowNdx + right < input[0].length) {
                let thirdRow = rowNdx+right
                let thirdCol = colNdx-down
                if (input[thirdRow][thirdCol] === '#') {

                  let finalRow = thirdRow + down
                  let finalCol = thirdCol + right

                  if (finalRow < input.length && finalCol < input[0].length && input[finalRow][finalCol] === '#') {
                    count++
                  }
                }
              }
            }
          }

        }
      }
    }
  });
});

print(count)








// ----------- GUESSES -------------------------


//
