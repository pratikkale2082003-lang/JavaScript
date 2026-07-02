// single ton
const myobject = {
    name: "pratik",
    age: 22,
    hobbies: ["coding", "reading", "gaming"],
    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};
console.log(myobject.name);
console.log(myobject.hobbies[1]);
myobject.greet();