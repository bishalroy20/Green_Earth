Live Link :  https://green-earth-2025.netlify.app/

#### 1) What is the difference between var, let, and const?

Answer : 

var: Function-scoped, can be redeclared and updated.

let: Block-scoped, can be updated but not redeclared in the same scope.

const: Block-scoped, cannot be updated or redeclared — used for constants.

#### 2) What is the difference between map(), forEach(), and filter()? 

Answer : 

map(): Returns a new array by transforming each element.

forEach(): Executes a function on each element, doesn’t return anything.

filter(): Returns a new array with elements that meet a condition.

#### 3) What are arrow functions in ES6?

Answer : 

Arrow functions, introduced in ECMAScript (ES6), provide a more simple syntax for writing function expressions in JavaScript.

        const add = (a, b) => a + b; 

#### 4) How does destructuring assignment work in ES6?

Answer : 

Destructuring assignment in ES6 lets you unpack values from arrays , objects into individual variables — making your code cleaner and more readable.


const person = { 
        name: "Alice", 
        age: 25
};
const { name, age } = person;
console.log(name); 

#### 5) Explain template literals in ES6. How are they different from string concatenation?

Answer : 

Template literals in ES6 are a modern way to create strings using backticks (``) instead of quotes.We can write values ${value} like this .

const name = "PH";
const message = `Hello, ${name}!`;

It is different from string concatenation because it doesnot need '+' for multiline or '\n' . 





