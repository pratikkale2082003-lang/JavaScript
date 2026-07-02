let arr = [1, 2, 3, 4, 5];

// arr.forEach((value) => {
//     console.log(value);
// });

 arr.forEach((value, index) => {
    console.log("Index: " + index + ", Value: " + value);
});
console.log("-----------------------------------------------------------------------");

 arr.forEach((value, index, array) => {
    console.log("Array: " + array + ", Index: " + index + ", Value: " + value);
});