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
      for (let remRow = rowNdx + 1; remRow < input.length; remRow++) {
        if (input[remRow][colNdx] === '#') {
          for (let remCol = colNdx + 1; remCol < input[0].length; remCol++) {
            if (input[remRow][remCol] === '#' && input[rowNdx][remCol] === '#' && ((remRow - rowNdx) == (remCol - colNdx))) {
              // print(rowNdx + ' to ' + remRow + ' and ' + colNdx + ' to ' + remCol)
              count++;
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
