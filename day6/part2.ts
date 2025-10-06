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

map[pos[1]][pos[0]] = "" + pos[2];

const moves: {
  [key: number]: [number, number][];
} = {
  0: [],
  1: [],
  2: [],
  3: [],
};

const debugPos = [
  [50, 111, 2],
  [96, 42, 0],
];
const debugmode = true;

let count = 0;
let outofboundscounter = 0;
const globalstart = new Date().getTime();
let combinetime = 0;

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
  }
  pos = [newpos[0], newpos[1], pos[2]];
  // map[pos[1]][pos[0]] = "" + pos[2];
  moves[pos[2]].push([pos[0], pos[1]]);

  let tmppos: [number, number, number] = [pos[0], pos[1], (pos[2] + 1) % 4];
  const tmpmap = map.map((line) => line.map((cell) => cell));
  // add the fake wall
  const newnewpos = [
    pos[0] + movesMatrix[pos[2]][0],
    pos[1] + movesMatrix[pos[2]][1],
  ];
  if (
    newnewpos[0] < 0 ||
    newnewpos[0] >= width ||
    newnewpos[1] < 0 ||
    newnewpos[1] >= height
  ) {
    break;
  }
  tmpmap[newnewpos[1]][newnewpos[0]] = "Q";
  // console.log(tmpmap.map((line) => line.join("")).join("\n"));

  const tmpmoves: [number, number, number][] = [];
  // tmpmoves.push(tmppos);
  let loop = false;
  const debug = debugPos.some((debug) => {
    return debug[0] === pos[0] && debug[1] === pos[1] && debug[2] === pos[2];
  });
  if (debug) {
    console.log(`debugging for pos ${pos}`);
    // console.log(tmpmap.map((line) => line.join("")).join("\n"));
  } else if (debugmode) {
    continue;
  }
  // console.log(`testing for pos ` + tmppos);
  // really precise timing
  const start = new Date().getTime();
  for (let i = 0; i < 20000; i++) {
    const newtmppos = [
      tmppos[0] + movesMatrix[tmppos[2]][0],
      tmppos[1] + movesMatrix[tmppos[2]][1],
    ];
    if (
      newtmppos[0] < 0 ||
      newtmppos[0] >= width ||
      newtmppos[1] < 0 ||
      newtmppos[1] >= height
    ) {
      if (debug) {
        console.log(`out of bounds : ${i} iterations`);
      }
      outofboundscounter++;
      break;
    }
    if (
      tmpmoves.some(
        (move) =>
          move[0] === newtmppos[0] &&
          move[1] === newtmppos[1] &&
          move[2] === newtmppos[2],
      )
    ) {
      if (debug) {
        console.log(`loop detected : ${i} iterations`);
      }
      // console.log(tmpmap.map((line) => line.join("")).join("\n"));
      count++;
      break;
    }
    if (
      tmpmap[newtmppos[1]][newtmppos[0]] === "#" ||
      tmpmap[newtmppos[1]][newtmppos[0]] === "Q"
    ) {
      tmppos[2] = (tmppos[2] + 1) % 4;
      continue;
    }
    tmppos = [newtmppos[0], newtmppos[1], tmppos[2]];

    tmpmoves.push(tmppos);
    // if debug animate the path
    if (debug) {
      tmpmap[tmppos[1]][tmppos[0]] = "X";
    }
  }
  const time = new Date().getTime() - start;
  if (debug) {
    console.log(tmpmap.map((line) => line.join("")).join("\n"));

    console.log(`time : ${time}ms`);
  }
  combinetime += time;
  // console.log(tmppos, tmpmoves);
}

// render the map
console.log(map.map((line) => line.join("")).join("\n"));

const result = map
  .flat()
  .filter((cell) => ["0", "1", "2", "3"].includes(cell)).length;

console.log(result);
console.log(count, outofboundscounter);

console.log(`time : ${new Date().getTime() - globalstart}ms`);
console.log(`combinetime : ${combinetime}ms`);
