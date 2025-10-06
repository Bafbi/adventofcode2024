import assert from "node:assert";

// get file from argument or use default
const fileName = Deno.args[0] || "input.txt";

const text = await Deno.readTextFile(`day6/${fileName}`);

const map = text
  .split("\n")
  .filter((line) => line !== "")
  .map((line) => line.split(""));

const width = map[0].length;
const height = map.length;

const movesMatrix = [
  [0, -1] /* up */,
  [1, 0] /* right */,
  [0, 1] /* down */,
  [-1, 0] /* left */,
];

// get the guard pos "^" in the map
let pos: [number, number, number] = [-1, -1, 0];

map.forEach((line, y) => {
  const x = line.indexOf("^");
  if (x !== -1) {
    pos[0] = x;
    pos[1] = y;
  }
});

map[pos[1]][pos[0]] = "X";

let count = 0;

// while we are inside the map
while (true) {
  const newpos = [
    pos[0] + movesMatrix[pos[2]][0],
    pos[1] + movesMatrix[pos[2]][1],
  ];
  if (
    newpos[0] < 0 ||
    newpos[0] >= width ||
    newpos[1] < 0 ||
    newpos[1] >= height
  ) {
    break;
  }
  if (map[newpos[1]][newpos[0]] === "#") {
    pos[2] = (pos[2] + 1) % 4;
    continue;
  } else if (map[newpos[1]][newpos[0]] === "X") {
    count++;
  }
  pos = [newpos[0], newpos[1], pos[2]];
  map[pos[1]][pos[0]] = "X";
}

const result = map.flat().filter((cell) => cell === "X").length;

console.log(result);
console.log(count);
