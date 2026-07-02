let nums = [1, 2, 3, 4, 5];

let myMap = nums.map(function(n) {
    return n * n;
});
console.log("Original Array: " + nums);
console.log("Mapped Array (squared values): " + myMap);