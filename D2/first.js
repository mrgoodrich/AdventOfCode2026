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

let cur = 'r';
let chars = {
  'r': 0,
  'o': 1,
  'y': 2,
  'g': 3,
  'b': 4,
  'v': 5
}

let dist = 0;
for (let next of input[0]) {
  // print(next);

  if (chars[cur] >= chars[next]) {
    dist += (6-chars[cur]);
    cur = 'r';
  }

  dist += chars[next] - chars[cur];
  cur = next;
  // print(dist);
}

print(dist);



// input = input[0];

// let firstIter =
// print(execPipe(input,
//   map(split),
//
// ));










// ----------- GUESSES -------------------------


//
