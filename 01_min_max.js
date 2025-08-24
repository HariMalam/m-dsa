let array = [5, 2, 8, 1, 9, -2];
// output: min=-2, max=9

console.log("Method - 1");
// time complexity = O(n^2)
for (i = 0; i < array.length; i++) {
  for (j = i + 1; j < array.length; j++) {
    if (array[i] < array[j]) {
      let a = array[i];
      array[i] = array[j];
      array[j] = a;
    }
  }
}
console.log("max:", array[0]);
console.log("min:", array[array.length - 1]);

console.log("Method - 2");
// time complexity = O(n)

let max = array[0];
let min = array[0];

for (let i = 0; i < array.length; i++) {
  if (array[i] < min) {
    min = array[i];
  }
  if (array[i] > max) {
    max = array[i];
  }
}

console.log("max:", max);
console.log("min:", min);

console.log("Method - 3");
// time complexity = O(n)
let max_number = Math.max(...array);
let min_number = Math.min(...array);

console.log("max:", max_number);
console.log("min:", min_number);

console.log("Method - 4");
array = [5, 2, 8, 1, 9, -2];

// time complexity = O(n)
max_number = array.reduce((a, b) => {
  console.log(a, b);
  return Math.max(a, b);
});

min_number = array.reduce((a, b) => {
  console.log(a, b);
  return Math.min(a, b);
});

console.log("max:", max_number);
console.log("min:", min_number);
