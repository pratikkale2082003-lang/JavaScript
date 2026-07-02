function sumOfDigits(num) {
    let sum = 0;
    let n = Math.abs(num); // to handle negative numbers
    while (n > 0) {
        sum += n % 10; // get last digit
        n = Math.floor(n / 10); // remove last digit
    }
    return sum;
}

// Test
console.log(sumOfDigits(1234)); // 10
console.log(sumOfDigits(987));  // 24

