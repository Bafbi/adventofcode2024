import assert from "node:assert";

const text = await Deno.readTextFile("day3/input.txt");

const regex = /mul\((\d{1,3}),(\d{1,3})\)/g;

const values: [number, number][] = [];

let m;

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
  values.push([+m[1], +m[2]]);
}

// console.log(values);

const total = values.reduce((acc, [a, b]) => acc + a * b, 0);
console.log(total);
