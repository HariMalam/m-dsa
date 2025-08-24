// Input: [1, 2, 3, 4, 5], Output: [5, 4, 3, 2, 1]

let array = [1, 2, 3, 4, 5, 7];

// with js function
console.log("Method -1");
console.log(array.reverse());

console.log("Method- 2");
// time complexity = O(n)
let a1 = [];
let j = 0;
for (let i = array.length - 1; i >= 0; i--) {
  a1[j] = array[i];
  j++;
}
console.log(a1);

console.log("Method-3");
// time complexity O(n/2)
console.log(array);

for (let i = 0; i < array.length / 2; i++) {
  let temp = array[i];
  array[i] = array[array.length - i - 1];
  array[array.length - i - 1] = temp;
}

console.log(array);
