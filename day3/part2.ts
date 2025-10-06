const text = await Deno.readTextFile("day3/input.txt");

const regex = /mul\((\d{1,3}),(\d{1,3})\)|don't\(\)|do\(\)/g;

const values: [number, number][] = [];

let m;
let active = true;

while ((m = regex.exec(text)) !== null) {
  // This is necessary to avoid infinite loops with zero-width matches
  if (m.index === regex.lastIndex) {
    regex.lastIndex++;
  }

  // console.log(m);
  // // The result can be accessed through the `m`-variable.
  // m.forEach((match, groupIndex) => {
  //   console.log(`Found match, group ${groupIndex}: ${match}`);
  // });

  if (m[0] === "do()") {
    active = true;
    continue;
  }

  if (m[0] === "don't()") {
    active = false;
    continue;
  }

  if (!active) continue;
  values.push([+m[1], +m[2]]);
}

// console.log(values);

const total = values.reduce((acc, [a, b]) => acc + a * b, 0);
console.log(total);
