FRONTEND TRAINING — DAY 02
JAVASCRIPT ES6+ FUNDAMENTALS

SESSION 01 — DESTRUCTURING
1. What is Destructuring?
Destructuring extracts values from arrays or properties from objects into variables.
2. Object Destructuring
const student = {
    name: "Roshini",
    mark: 95
};

const { name, mark } = student;
Property names match variable names.
3. Renaming Variables
const { name: studentName, mark: score } = student;

name → object property
studentName → variable name
4. Default Values
const { mark = 0 } = student;
Default values apply when the property is undefined, not null.
5. Array Destructuring
const scores = [90, 80, 70];

const [first, second] = scores;
Array destructuring is based on position.
6. Skipping Elements
const [first, , third] = scores;
The second element is skipped.
7. Rest with Destructuring
const [highest, ...remaining] = scores;
Collects remaining elements into an array.
8. Nested Object Destructuring
const user = {
    profile: {
        age: 20,
        city: "Chennai"
    }
};

const { profile: { age, city } } = user;
9. React Props Destructuring
function StudentCard({ name, mark }) {
    return `${name} scored ${mark}`;
}
This extracts properties directly from the props object.

SESSION 02 — SPREAD & REST
1. Spread Operator
Spread (...) expands elements or properties.
2. Array Copy
const original = [10, 20, 30];
const copy = [...original];
Creates a new array with independent top-level elements.
3. Array Merge
const merged = [...array1, ...array2];
Combines multiple arrays into a new array.
4. Object Copy
const updatedStudent = {
    ...student,
    mark: 98
};
Copies properties and updates the mark.
5. Property Overwriting
const product = {
    price: 1000,
    ...{ price: 1500 }
};
The later property wins.
6. Shallow Copy
Spread creates a shallow copy.
const user = {
    name: "Roshini",
    address: {
        city: "Chennai"
    }
};

const copy = { ...user };

Top-level properties are copied.
Nested objects remain shared references.
Changing copy.address.city also affects user.address.city.
For deep cloning simple supported data:
const deepCopy = structuredClone(user);
7. Rest in Destructuring
const [first, ...remaining] = numbers;

const { name, ...otherDetails } = student;
Rest collects remaining elements or properties.
Rest must appear last in a destructuring pattern.
8. Rest Parameters
function calculateTotal(...prices) {
    return prices.reduce((acc, price) => acc + price, 0);
}
Rest parameters collect multiple arguments into an array.
9. Spread vs Rest
Spread → expands values.
Rest → collects values.
10. Common Applications
Copying arrays and objects.
Merging arrays.
Updating object properties immutably.
Collecting function arguments.
Updating React state without directly mutating existing state.

SESSION 03 — FUNCTIONS
1. What is a Function?
A function is a reusable block of code that performs a specific task.
2. Function Declaration
function add(a, b) {
    return a + b;
}
3. Function Expression
const add = function(a, b) {
    return a + b;
};
4. Arrow Function
const add = (a, b) => a + b;

Single expression: implicit return is possible.
With {}: explicitly use return.
Single parameter: parentheses can be omitted.
5. Parameters vs Arguments
Parameters: variables defined in a function.
Arguments: actual values passed during invocation.
6. Return vs console.log
return sends a value back to the caller.
console.log() displays a value.
Without explicit return, a function returns undefined.
7. Default Parameters
function greet(name = "Guest") {
    return `Hello ${name}`;
}
Defaults apply when the argument is omitted or undefined, not null.
8. Best Practices
Prefer returning values for reusable logic.
Use meaningful names.
Keep functions focused on one task.
Test boundary conditions.
Avoid unnecessary console statements inside reusable functions.




DAY 02 | SESSION 04
Callbacks, Array Mutation & References
Session boundary: This document covers Day 02 – Session 04. Previous sessions covered Destructuring, Spread & Rest, and Functions.

1. Callbacks
A callback is a function passed as an argument to another function so that it can be executed inside that function.
function calculate(a, b, callback) {
    return callback(a, b);
}

const result = calculate(10, 5, (x, y) => x + y);
console.log(result); // 15
The callback determines the operation without changing the calculate() function.
Passing vs Calling a Function
executeOperation(callback);   // Pass function reference
executeOperation(callback()); // Execute immediately

callback passes the function.
callback() executes it and passes its return value.
Array Methods Use Callbacks
numbers.map(n => n * 2);          // Transform
numbers.filter(n => n > 10);       // Select
numbers.reduce((sum, n) => sum + n, 0); // Accumulate
Callbacks are also used in event handling, asynchronous JavaScript, and React.

2. Practical Implementation
Calculator
function calculator(a, b, callback) {
    return callback(a, b);
}

const add = calculator(5, 10, (x, y) => x + y);
const sub = calculator(5, 10, (x, y) => x - y);
const mul = calculator(5, 10, (x, y) => x * y);
const div = calculator(5, 10, (x, y) => x / y);
Student Filtering
function processStudents(arr, callback) {
    return callback(arr);
}

const callback = arr => arr.filter(stu => stu.mark >= 80);
The filtering logic is provided through the callback.
Executing a Callback
function executeOperation(callback) {
    callback();
}

executeOperation(() => console.log("Learning JavaScript callbacks!"));

3. Array Mutation vs Reassignment
Mutation
Mutation changes the existing array.
const arr = [1, 2, 3];

arr.push(4);      // Mutates original
arr.splice(0, 1); // Mutates original
Non-mutating Methods
const arr = [1, 2, 3];

const filtered = arr.filter(n => n > 1);
filter() creates a new array. It does not modify the original.
Does const Prevent Modification?
No. const prevents reassignment, not mutation.
const arr = [10, 20];

arr.push(30);     // Allowed
arr = [40, 50];   // Error

4. JavaScript References Inside Functions
JavaScript passes arguments by value. For arrays and objects, the copied value is a reference to the same object.
const numbers = [10, 20, 30];

function modify(arr) {
    arr.push(40);
}

modify(numbers);

console.log(numbers); // [10, 20, 30, 40]
Both numbers and arr refer to the same array object.
Mutation vs Reassignment
const arr = [1, 2, 3];

function test(a) {
    a.push(4);
    a = [10, 20];
    a.push(30);
}

test(arr);

console.log(arr); // [1, 2, 3, 4]
Trace:
a.push(4) modifies the original array.
a = [10,20] reassigns the local parameter.
a.push(30) modifies the new local array.
Original arr remains [1,2,3,4].

5. Removing Elements from the Original Array
Using splice()
function removeProduct(cart, productName) {
    const index = cart.findIndex(item => item.name === productName);

    if (index !== -1) {
        cart.splice(index, 1);
    }
}
findIndex() identifies the element, and splice() removes it from the original array.
Using filter()
function removeProduct(cart, productName) {
    return cart.filter(item => item.name !== productName);
}

let cart = [...];

cart = removeProduct(cart, "Mouse");
This creates a new array and reassigns the caller's variable.
Method
Modifies original?
Returns
push()
Yes
New length
splice()
Yes
Removed elements
filter()
No
New array
map()
No
New array
slice()
No
New array


6. Doubts & Clarifications
Q1. How is this different from C++ references?
C++:
void modify(vector<int>& arr) {
    arr.push_back(40);
}
JavaScript:
function modify(arr) {
    arr.push(40);
}
JavaScript doesn't require explicit &. The parameter receives a copy of the reference to the same array.
Q2. Why doesn't reassigning the parameter affect the original?
function modify(arr) {
    arr = [100, 200];
}
Only the local parameter is reassigned. The caller's variable remains unchanged.
Q3. Why doesn't filter() modify the original?
filter() returns a new array. Assigning it to a local parameter doesn't replace the caller's array.
Use splice() to mutate the original or return the filtered array and reassign it outside.
Q4. Does const make arrays immutable?
No. It prevents reassignment of the variable, not changes to array contents.

7. Quick Revision
Callback = function passed as an argument.
callback passes a function; callback() executes it.
map → transform; filter → select; reduce → accumulate.
JavaScript passes arguments by value.
Array/object references can point to the same object.
Mutation affects the referenced object.
Reassignment affects only the local variable.
const prevents reassignment, not mutation.
splice() mutates; filter() creates a new array.


DAY 02 | SESSION 05
Closures in JavaScript
Session boundary: This session covers lexical scope, closures, persistent variables, independent counters, and private variables.
1. Lexical Scope
Scope determines where variables can be accessed.
JavaScript uses lexical scoping, meaning variable access is determined by where functions are defined in the source code.
function outer() {
    const value = 100;

    function inner() {
        console.log(value);
    }

    inner();
}

outer(); // 100
The inner function can access variables from its outer scope.
2. What Is a Closure?
A closure is a function bundled with references to variables from its surrounding lexical environment.
A function can retain access to variables even after its outer function has finished executing.
function outer() {
    const message = "Hello";

    return function inner() {
        console.log(message);
    };
}

const result = outer();
result(); // Hello
Execution Flow
outer() creates message.
inner is returned.
outer() finishes execution.
inner retains access to message.
Calling result() prints the message.
The lexical environment remains accessible because the returned function references it.
3. Closures with Counters
function createCounter() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
The returned function retains access to count.
Each invocation of createCounter() creates a separate lexical environment.
const counter1 = createCounter();
const counter2 = createCounter();

counter1(); // 1
counter1(); // 2
counter2(); // 1
Each counter maintains independent state.
4. Closures for Private Variables
Closures can prevent direct access to variables from outside the function.
function createBankAccount() {
    let balance = 1000;

    return {
        deposit(amount) {
            balance += amount;
        },

        getBalance() {
            return balance;
        }
    };
}

const account = createBankAccount();

account.deposit(500);

console.log(account.getBalance()); // 1500
console.log(account.balance);      // undefined
balance is accessible only through the returned methods.
This provides basic data privacy through closures.
5. Important Concepts
Lexical scope determines variable accessibility.
Inner functions can access variables from outer scopes.
Closures retain access to surrounding variables.
Outer functions do not need to remain executing.
Each outer function invocation creates a separate lexical environment.
Closures can maintain persistent state.
Closures can implement private variables.
Closures do not require a special keyword.
6. Doubts & Clarifications
Q1. Where are closure variables created?
They are created inside the outer function's lexical environment.
Q2. Why do variables survive after the outer function finishes?
The returned inner function retains access to the lexical environment containing those variables.
The environment remains reachable while the closure references it.
Q3. Why are separate counters independent?
Every invocation of createCounter() creates a new lexical environment containing its own count.
Therefore, each counter maintains independent state.
Q4. Does the outer function remain alive?
No. Its execution finishes.
The closure retains access to the required lexical environment; the outer function is not continuously executing.
7. Quick Revision
Closure = function + retained access to lexical environment.
Lexical scope is determined by function definition location.
Inner functions can access outer variables.
Closure variables can persist across function calls.
Separate outer invocations create independent state.
Closures enable private variables and stateful functions.


Day 02 — Session 06: Shopping Cart
Complete Implementation
const cart = [
    { id: 1, name: "Laptop", price: 60000, quantity: 1 },
    { id: 2, name: "Mouse", price: 800, quantity: 2 }
];

function addProduct(cart, product) {
    const index = cart.findIndex(item => item.id === product.id);

    if (index !== -1)
        cart[index].quantity++;
    else
        cart.push({ ...product, quantity: 1 });
}

function removeProduct(cart, productId) {
    const index = cart.findIndex(item => item.id === productId);

    if (index !== -1)
        cart.splice(index, 1);
}

function updateQuantity(cart, productId, change) {
    const index = cart.findIndex(item => item.id === productId);

    if (index !== -1) {
        cart[index].quantity += change;

        if (cart[index].quantity <= 0)
            removeProduct(cart, productId);
    }
}

function calculateSubTotal(cart) {
    return cart.reduce(
        (acc, item) => acc + item.price * item.quantity, 0
    );
}

function applyDiscount(subTotal, discountPercentage) {
    return subTotal * (discountPercentage / 100);
}

function calculateFinalAmount(subTotal, discount) {
    return subTotal - discount;
}

function getSummary(cart, discountPercentage) {
    const subTotal = calculateSubTotal(cart);
    const discount = applyDiscount(subTotal, discountPercentage);

    return {
        itemCount: cart.reduce((acc, item) => acc + item.quantity, 0),
        uniqueProducts: cart.length,
        subTotal,
        discount,
        finalAmount: calculateFinalAmount(subTotal, discount)
    };
}

const keyboard = { id: 3, name: "Keyboard", price: 1500 };

addProduct(cart, keyboard);
addProduct(cart, { id: 2, name: "Mouse", price: 800 });
addProduct(cart, { id: 1, name: "Laptop", price: 60000 });

updateQuantity(cart, 2, 5);
updateQuantity(cart, 1, 1);
updateQuantity(cart, 3, -1);

console.log(getSummary(cart, 10));
Key Concepts — 3 Points Each
1. addProduct()
findIndex() checks whether product exists.
Existing product → increment quantity.
New product → spread object and initialize quantity.
2. removeProduct()
findIndex() locates product by ID.
splice(index, 1) removes one element.
Modifies original cart; missing product is ignored.
3. updateQuantity()
change represents quantity adjustment.
+= change updates existing quantity.
Quantity ≤ 0 triggers product removal.
4. calculateSubTotal()
reduce() accumulates cart values.
Each item's contribution = price × quantity.
Initial accumulator = 0.
5. applyDiscount()
Accepts subtotal and discount percentage.
Calculates percentage using / 100.
Returns discount amount, not final price.
6. calculateFinalAmount()
Subtracts discount from subtotal.
Returns payable amount.
Keeps calculation separate and reusable.
7. getSummary()
Reuses existing calculation functions.
reduce() calculates total individual units.
Returns summary object using property shorthand.
Important Learning
findIndex() → locate element.
splice() → mutate array.
reduce() → calculate aggregate values.
Object spread → copy properties.
Object shorthand → { subTotal } instead of { subTotal: subTotal }.
