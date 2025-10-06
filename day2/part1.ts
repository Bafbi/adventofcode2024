const lines = (await Deno.readTextFile("day2/input.txt")).split("\n");

let safe = 0;

for (const line of lines) {
  if (line === "") continue;
  let previous;
  let direction: boolean | undefined;
  let safeLine = true;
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
        "unsafe",
        n,
        previous,
        direction ? ">" : "<",
        currentDirection ? ">" : "<",
        Math.abs(n - previous),
      );
      safeLine = false;
      break;
    }

    previous = n;
  }
  if (safeLine) {
    console.log("safe line", line);
    safe++;
  }
}

console.log(safe);
