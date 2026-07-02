let arr = [45, 75, 23, 85, 12];
let largest = arr[0]; // start with first element

for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
        largest = arr[i];
    }
}

console.log("Largest number is:", largest); // 85
