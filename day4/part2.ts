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
  [-1, 1] /* up right */,
  [1, 1] /* down right */,
  [1, -1] /* down left */,
  [-1, -1] /* up left */,
];

const checkMap = ["A", "M", "S"];

function checkDirection(
  pos: [number, number],
  direction: number,
  checkIndex: number,
): boolean {
  if (checkIndex >= checkMap.length) return true;

  const newPos =
    checkIndex === 2
      ? [pos[0] + movesMatrix[direction][0], pos[1] + movesMatrix[direction][1]]
      : [
          pos[0] - movesMatrix[direction][0],
          pos[1] - movesMatrix[direction][1],
        ];

  if (
    newPos[0] < 0 ||
    newPos[0] >= height ||
    newPos[1] < 0 ||
    newPos[1] >= width
  ) {
    return false;
  }

  if (grid[newPos[0]][newPos[1]] !== checkMap[checkIndex]) {
    return false;
  }

  return checkDirection(pos, direction, checkIndex + 1);
}

let count = 0;

for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const cell = grid[y][x];
    if (cell !== "A") {
      continue;
    }
    let nbPatern = 0;
    Array.from({ length: 4 }).forEach((_, i) => {
      if (checkDirection([y, x], i, 1)) nbPatern++;
    });
    if (nbPatern === 2) {
      count++;
    }
  }
}

console.log(count);
