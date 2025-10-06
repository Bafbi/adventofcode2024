import assert from "node:assert";

const listA: number[] = [];
const listB: number[] = [];

const text = (await Deno.readTextFile("day1/input.txt")).split("\n");

for (const line of text) {
  if (line === "") continue;

  const values = line.split("   ") as [string, string];
  listA.push(+values[0]);
  listB.push(+values[1]);
}

// map numbers to the number of times they appear
const mapA: { [key: number]: number } = {};
const mapB: { [key: number]: number } = {};
for (const num of listA) {
  mapA[num] = (mapA[num] || 0) + 1;
}
for (const num of listB) {
  mapB[num] = (mapB[num] || 0) + 1;
}

const set = [...new Set(listA.concat(listB))];

let similarity = 0;

for (const some of set) {
  similarity += some * (mapA[some] || 0) * (mapB[some] || 0);
}

console.log(similarity);
