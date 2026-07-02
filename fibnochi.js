function fib(n){

     if (n == 0 || n == 1){
        return n;
     }
      let  f1 =  fib(n-1);
      let f2 = fib (n-2);
let fn = f1 + f2;
return fn;

}

let result = fib(6);
console.log(" Fibonacci of 6 is : "+ result);