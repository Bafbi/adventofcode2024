import assert from "node:assert";

// get file from argument or use default
const fileName = Deno.args[0] || "input.txt";

const text = await Deno.readTextFile(`day4/${fileName}`);

const grid: string[][] = text
  .split("\n")
  .filter((line) => line !== "")
  .map((line) => line.split(""));

const width = grid[0].length;
const height = grid.length;

const movesMatrix = [
  [-1, 0] /* up */,
  [-1, 1] /* up right */,
  [0, 1] /* right */,
  [1, 1] /* down right */,
  [1, 0] /* down */,
  [1, -1] /* down left */,
  [0, -1] /* left */,
  [-1, -1] /* up left */,
];

const checkMap = ["X", "M", "A", "S"];

function checkDirection(
  pos: [number, number],
  direction: number,
  checkIndex: number,
): boolean {
  if (checkIndex >= checkMap.length) return true;

  pos = [
    pos[0] + movesMatrix[direction][0],
    pos[1] + movesMatrix[direction][1],
  ];

  if (pos[0] < 0 || pos[0] >= height || pos[1] < 0 || pos[1] >= width) {
    return false;
  }

  if (grid[pos[0]][pos[1]] !== checkMap[checkIndex]) {
    return false;
  }

  return checkDirection(pos, direction, checkIndex + 1);
}

let count = 0;

for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const cell = grid[y][x];
    if (cell !== "X") {
      continue;
    }
    Array.from({ length: 8 }).forEach((_, i) => {
      if (checkDirection([y, x], i, 1)) count++;
    });
  }
}

console.log(count);
