// object literals

const mysym = Symbol("key1");

const jsUser = {
    name: "pratik",
    full_name: "Pratik Kale",

    [mysym]: "mySymbolValue",  // Symbol key must be inside []

    age: 18,
    location: "pune",
    email: "pratikkale@gmail.com",
    isloggin: false,
    lastlogin: ["monday", "Saturday"]
};

// Accessing values
console.log(jsUser.email);
console.log(jsUser["email"]);
console.log(jsUser["full_name"]);
console.log(jsUser[mysym]);  // Symbol value


 jsUser.email = "pratdduddb@gamil.com",
    console.log(jsUser.email);

    jsUser["email"] = "pratikdudegmail.com"
    console.log(jsUser.email);

    jsUser.city = "pune"
    console.log(jsUser);

     jsUser.greeting = function() {
        console.log("Hello Pratik");
     }
     
     console.log( jsUser.greeting());
    