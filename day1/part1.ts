import assert from "node:assert";

const listA: number[] = [];
const listB: number[] = [];

const text = (await Deno.readTextFile("day1/test.txt")).split("\n");

for (const line of text) {
  if (line === "") continue;

  const values = line.split("   ") as [string, string];
  listA.push(+values[0]);
  listB.push(+values[1]);
}

// sort the lists
listA.sort();
listB.sort();

assert(listA.length === listB.length);

let distance = 0;

for (let i = 0; i < listA.length; i++) {
  distance += Math.abs(listA[i] - listB[i]);
}

console.log(distance);
