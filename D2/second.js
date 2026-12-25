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
  print(firstGroup);
}

let chars = {
  'r': 0,
  'o': 1,
  'y': 2,
  'g': 3,
  'b': 4,
  'v': 5
}

let program = new Map();

for (let c of input[0]) {
  if (!program.get(c)) {
    program.set(c, 1)
  } else {
    program.set(c, program.get(c) + 1);
  }
}



function getDistToOption(cur, option) {
  let d = 0;

  if (chars[cur] >= chars[option]) {
    d += (6-chars[cur]);
    cur = 'r';
  }

  d += chars[option] - chars[cur];

  return d;
}




let currentChar = 'r';
let bestDist = 0;
let bestArrangement = '';

while (program.size) {
  let bestOptionSoFar;
  let distOfBestSoFar;

  for (let option of program.keys()) {
    let distToOption = getDistToOption(currentChar, option);

    // print('dist to ' + option + ' from ' + currentChar + ' would be ' + distToOption)

    if (!bestOptionSoFar || distToOption > distOfBestSoFar) {
      bestOptionSoFar = option;
      distOfBestSoFar = distToOption;
    }
  }

  if (program.get(bestOptionSoFar) == 1) {
    program.delete(bestOptionSoFar);
  } else {
    program.set(bestOptionSoFar, program.get(bestOptionSoFar) - 1)
  }

  bestArrangement += bestOptionSoFar;
  bestDist += distOfBestSoFar;
  currentChar = bestOptionSoFar;

  // print('next')
  // check the distances
}

print(bestArrangement)
print(bestDist)


// let dist = 0
//
// while ()
//
//
// function distance(cur, next) {
//   if ()
// }

// print(next);
//
// if (chars[cur] >= chars[next]) {
//   dist += (6-chars[cur]);
//   cur = 'r';
// }
//
// dist += chars[next] - chars[cur];
// cur = next;
// // print(dist);
//


// input = input[0];

// let firstIter =
// print(execPipe(input,
//   map(split),
//
// ));










// ----------- GUESSES -------------------------


//
