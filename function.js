
// names Function

function add(){
    console.log(" i am add function");
    
}
add();


// Ananomous Function - which func   dont  named is ananomous fun 
// function (){
//     console.log(" i am add function");
    
// }
// ();


// IIF IMEDAITE invoke function
(function (a,b){
    console.log(a+b);
    
}
(10,20));


// function with Expression


let a= function(x,y) {
      console.log(x-y);
      
    
}
a(10,7);

// arrow function

let b=((p,q)=>{
    console.log(p*q);
    
})

b(4,3);

//nested loop

function grandparent(){

    console.log("i am gp");
    
    function parent(){
        console.log("i am parent");

        function child() {
            console.log("i am child");
            
        }
        return child;
    }
    return parent;
}
 grandparent()()();


