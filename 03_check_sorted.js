let array = [5, 2, 8, 1, 9, -2];
// array = [1, 2, 3, 4, 5];
// array = [1, 2, 7, 40, 20, 10];

let is_sorted = true;
// worst time complexity = O(n-1)
// best case complexity = O(1)
for(let i = 0; i < array.length - 1; i++) {
    if(array[i] > array[i+1]) {
        is_sorted = false
        break
    }
}

console.log(is_sorted)