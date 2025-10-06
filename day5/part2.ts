import assert from "node:assert";

// get file from argument or use default
const fileName = Deno.args[0] || "input.txt";

const text = await Deno.readTextFile(`day5/${fileName}`);

// split on the empty line
const inputs: [string, string] = text.split("\n\n") as [string, string];
const rules: [number, number][] = inputs[0]
  .split("\n")
  .map((line) => line.split("|").map(Number)) as [number, number][];

console.log(rules);

const lists: number[][] = inputs[1]
  .split("\n")
  .filter((line) => line !== "")
  .map((line) => line.split(","))
  .map((line) => line.map(Number));

console.log(lists);

let total = 0;

for (let list of lists) {
  let valid = false;
  let corrected = false;
  while (valid === false) {
    valid = true;
    for (const rule of rules) {
      const index1 = list.indexOf(rule[0]);
      const index2 = list.indexOf(rule[1]);
      // console.log(list, rule, index1, index2);

      if (index1 === -1 || index2 === -1) {
        continue;
      }
      if (index1 > index2) {
        valid = false;
        corrected = true;
        // reorder ther list so that the number in index2 is just after the number in index1
        list.splice(index2, 1);
        list = list
          .slice(0, index1 + 1)
          .concat([rule[1]])
          .concat(list.slice(index1 + 1));
      }
    }
  }

  if (corrected) {
    // console.log(list, list[(list.length - 1) / 2]);
    // add the middle number to the total
    total += list[(list.length - 1) / 2];
  }
}

console.log(total);
