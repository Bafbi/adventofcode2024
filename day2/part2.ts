const lines = (await Deno.readTextFile("day2/input.txt")).split("\n");

let safe = 0;
let linenum = 0;

const report: { [key: number]: string[] } = {};

for (const line of lines) {
  linenum++;
  if (line === "") continue;
  let previous;
  let direction: boolean | undefined;
  let badlevel = 0;
  let badnumbers: number[] = [];
  for (const value of line.split(" ")) {
    const n = +value;
    // console.log(n, previous, direction);
    if (previous === undefined) {
      previous = n;
      continue;
    }
    const currentDirection = n - previous > 0;
    if (direction === undefined) {
      direction = currentDirection;
    }

    // console.log(Math.abs(n - previous));
    if (
      direction !== currentDirection ||
      Math.abs(n - previous) > 3 ||
      Math.abs(n - previous) < 1
    ) {
      console.log(
        linenum,
        "badlevel",
        n,
        previous,
        direction ? ">" : "<",
        currentDirection ? ">" : "<",
        Math.abs(n - previous),
      );
      badlevel++;
      badnumbers.push(n);
      direction = undefined;
      continue;
    }

    previous = n;
  }
  if (badlevel <= 1) {
    console.log("safe line", line, badlevel);
    safe++;
  }
  report[badlevel] = [
    ...(report[badlevel] || []),
    line + " : " + badnumbers.join(", "),
  ];
}

console.log(report[2]);

console.log(safe);
