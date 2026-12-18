
# Day 02 – JavaScript ES6+ Fundamentals 🚀

> **Focus:** Modern JavaScript syntax, reusable functions, callbacks, references, closures, and practical data handling.

## 📚 Table of Contents

- [Session 01 – Destructuring](#session-01--destructuring)
- [Session 02 – Spread & Rest](#session-02--spread--rest)
- [Session 03 – Functions](#session-03--functions)
- [Session 04 – Callbacks, Array Mutation & References](#session-04--callbacks-array-mutation--references)
- [Session 05 – Closures](#session-05--closures-in-javascript)
- [Session 06 – Shopping Cart](#session-06--shopping-cart)
- [Day 02 – Final Revision](#day-02--final-revision)

---

# Session 01 – Destructuring

**In this session**
- [1. What is Destructuring?](#1-what-is-destructuring)
- [2. Object Destructuring](#2-object-destructuring)
- [3. Renaming Variables](#3-renaming-variables)
- [4. Default Values](#4-default-values)
- [5. Array Destructuring](#5-array-destructuring)
- [6. Skipping Elements](#6-skipping-elements)
- [7. Rest with Destructuring](#7-rest-with-destructuring)
- [8. Nested Object Destructuring](#8-nested-object-destructuring)
- [9. React Props Destructuring](#9-react-props-destructuring)


## 1. What is Destructuring?

Destructuring extracts values from arrays or properties from objects into variables.

It makes code shorter and easier to read.

## 2. Object Destructuring

```javascript
const student = {
    name: "Roshini",
    mark: 95
};

const { name, mark } = student;

console.log(name); // Roshini
console.log(mark); // 95
```

**Important:** Object destructuring uses property names to identify values. The variable names normally match the property names.

## 3. Renaming Variables

We can assign an object property to a variable with a different name.

```javascript
const { name: studentName, mark: score } = student;
```

| Part | Meaning |
|---|---|
| `name` | Object property |
| `studentName` | New variable name |
| `mark` | Object property |
| `score` | New variable name |

## 4. Default Values

Default values are used when a property is `undefined`.

```javascript
const { mark = 0 } = student;
```

**Remember:** Default values apply when the property is `undefined`, not when it is `null`.

## 5. Array Destructuring

Array destructuring is based on position.

```javascript
const scores = [90, 80, 70];

const [first, second] = scores;

console.log(first);  // 90
console.log(second); // 80
```

## 6. Skipping Elements

We can skip array elements using empty positions.

```javascript
const [first, , third] = scores;

console.log(first); // 90
console.log(third); // 70
```

## 7. Rest with Destructuring

The rest operator collects the remaining elements into a new array.

```javascript
const [highest, ...remaining] = scores;

console.log(highest);   // 90
console.log(remaining); // [80, 70]
```

## 8. Nested Object Destructuring

We can destructure properties from nested objects.

```javascript
const user = {
    profile: {
        age: 20,
        city: "Chennai"
    }
};

const {
    profile: { age, city }
} = user;

console.log(age);  // 20
console.log(city); // Chennai
```

## 9. React Props Destructuring

Destructuring is commonly used in React components.

```jsx
function StudentCard({ name, mark }) {
    return `${name} scored ${mark}`;
}
```

Instead of accessing `props.name` and `props.mark`, we extract them directly from the props object.

---

# Session 02 – Spread & Rest

**In this session**
- [1. Spread Operator](#1-spread-operator)
- [2. Array Copy](#2-array-copy)
- [3. Array Merge](#3-array-merge)
- [4. Object Copy and Update](#4-object-copy-and-update)
- [5. Property Overwriting](#5-property-overwriting)
- [6. Shallow Copy](#6-shallow-copy)
- [7. Rest in Destructuring](#7-rest-in-destructuring)
- [8. Rest Parameters](#8-rest-parameters)
- [9. Spread vs Rest](#9-spread-vs-rest)
- [10. Common Applications](#10-common-applications)


## 1. Spread Operator

The spread operator (`...`) expands elements or properties.

It is commonly used with arrays and objects.

## 2. Array Copy

```javascript
const original = [10, 20, 30];

const copy = [...original];
```

Creates a new array with independent top-level elements.

## 3. Array Merge

```javascript
const merged = [...array1, ...array2];
```

Combines multiple arrays into a new array.

## 4. Object Copy and Update

```javascript
const updatedStudent = {
    ...student,
    mark: 98
};
```

Copies the existing properties and updates the `mark` property.

## 5. Property Overwriting

When the same property appears more than once, the later value wins.

```javascript
const product = {
    price: 1000,
    ...{ price: 1500 }
};

console.log(product.price); // 1500
```

## 6. Shallow Copy

Spread creates a **shallow copy**, not a deep copy.

```javascript
const user = {
    name: "Roshini",
    address: {
        city: "Chennai"
    }
};

const copy = { ...user };
```

**What happens?**
- Top-level properties are copied.
- Nested objects remain shared references.
- Changing `copy.address.city` also affects `user.address.city`.

For supported structured data, a deep clone can be created using:

```javascript
const deepCopy = structuredClone(user);
```

## 7. Rest in Destructuring

Rest collects the remaining array elements or object properties.

```javascript
const [first, ...remaining] = numbers;

const { name, ...otherDetails } = student;
```

**Important:** Rest must appear last in a destructuring pattern.

## 8. Rest Parameters

Rest parameters collect multiple function arguments into an array.

```javascript
function calculateTotal(...prices) {
    return prices.reduce((acc, price) => acc + price, 0);
}

console.log(calculateTotal(100, 200, 300)); // 600
```

## 9. Spread vs Rest

| Spread | Rest |
|---|---|
| Expands values | Collects values |
| Used when passing or copying values | Used when collecting remaining values or arguments |
| Example: `[...numbers]` | Example: `function add(...values)` |

## 10. Common Applications

- Copying arrays and objects.
- Merging arrays.
- Updating object properties immutably.
- Collecting function arguments.
- Updating React state without directly mutating existing state.

---

# Session 03 – Functions

**In this session**
- [1. What is a Function?](#1-what-is-a-function)
- [2. Function Declaration](#2-function-declaration)
- [3. Function Expression](#3-function-expression)
- [4. Arrow Function](#4-arrow-function)
- [5. Parameters vs Arguments](#5-parameters-vs-arguments)
- [6. Return vs console.log()](#6-return-vs-consolelog)
- [7. Default Parameters](#7-default-parameters)
- [8. Best Practices](#8-best-practices)


## 1. What is a Function?

A function is a reusable block of code that performs a specific task.

Functions help avoid repeating the same code.

## 2. Function Declaration

```javascript
function add(a, b) {
    return a + b;
}
```

## 3. Function Expression

```javascript
const add = function(a, b) {
    return a + b;
};
```

## 4. Arrow Function

```javascript
const add = (a, b) => a + b;
```

**Important points:**
- A single expression can use implicit return.
- With `{}`, explicitly use `return` when a value must be returned.
- Parentheses can be omitted for a single parameter.

## 5. Parameters vs Arguments

| Parameters | Arguments |
|---|---|
| Variables defined in a function | Actual values passed during invocation |

```javascript
function greet(name) { // name is a parameter
    return `Hello ${name}`;
}

greet("Rose"); // "Rose" is an argument
```

## 6. Return vs console.log()

| `return` | `console.log()` |
|---|---|
| Sends a value back to the caller | Displays a value in the console |
| Can be stored in a variable or used in another expression | Does not return the displayed value |
| Makes functions reusable for calculations | Useful for debugging and observation |

Without an explicit return, a function returns `undefined`.

## 7. Default Parameters

Default parameters provide a value when an argument is omitted or `undefined`.

```javascript
function greet(name = "Guest") {
    return `Hello ${name}`;
}

console.log(greet()); // Hello Guest
```

**Remember:** Default parameters apply when the argument is omitted or `undefined`, not `null`.

## 8. Best Practices

- Prefer returning values for reusable logic.
- Use meaningful function names.
- Keep functions focused on one task.
- Test boundary conditions.
- Avoid unnecessary console statements inside reusable functions.

---

# Session 04 – Callbacks, Array Mutation & References

**In this session**
- [1. Callbacks](#1-callbacks)
  - [Passing vs Calling a Function](#passing-vs-calling-a-function)
  - [Array Methods Use Callbacks](#array-methods-use-callbacks)
- [2. Practical Implementation](#2-practical-implementation)
  - [Calculator](#calculator)
  - [Student Filtering](#student-filtering)
  - [Executing a Callback](#executing-a-callback)
- [3. Array Mutation vs Reassignment](#3-array-mutation-vs-reassignment)
  - [Mutation](#mutation)
  - [Non-Mutating Methods](#non-mutating-methods)
  - [Does `const` Prevent Modification?](#does-const-prevent-modification)
- [4. JavaScript References Inside Functions](#4-javascript-references-inside-functions)
  - [Mutation vs Reassignment](#mutation-vs-reassignment)
- [5. Removing Elements from the Original Array](#5-removing-elements-from-the-original-array)
  - [Using `splice()`](#using-splice)
  - [Using `filter()`](#using-filter)
  - [Method Comparison](#method-comparison)
- [6. Doubts & Clarifications](#6-doubts-clarifications)
  - [Q1. How is this different from C++ references?](#q1-how-is-this-different-from-c-references)
  - [Q2. Why doesn't reassigning the parameter affect the original?](#q2-why-doesnt-reassigning-the-parameter-affect-the-original)
  - [Q3. Why doesn't `filter()` modify the original?](#q3-why-doesnt-filter-modify-the-original)
  - [Q4. Does `const` make arrays immutable?](#q4-does-const-make-arrays-immutable)
- [7. Quick Revision](#7-quick-revision)


## 1. Callbacks

A callback is a function passed as an argument to another function so that it can be executed inside that function.

```javascript
function calculate(a, b, callback) {
    return callback(a, b);
}

const result = calculate(10, 5, (x, y) => x + y);

console.log(result); // 15
```

The callback determines the operation without changing the `calculate()` function.

### Passing vs Calling a Function

```javascript
executeOperation(callback);   // Pass function reference
executeOperation(callback()); // Execute immediately
```

- `callback` passes the function.
- `callback()` executes it and passes its return value.

### Array Methods Use Callbacks

```javascript
numbers.map(n => n * 2);                 // Transform
numbers.filter(n => n > 10);              // Select
numbers.reduce((sum, n) => sum + n, 0);   // Accumulate
```

Callbacks are also used in event handling, asynchronous JavaScript, and React.

## 2. Practical Implementation

### Calculator

```javascript
function calculator(a, b, callback) {
    return callback(a, b);
}

const add = calculator(5, 10, (x, y) => x + y);
const sub = calculator(5, 10, (x, y) => x - y);
const mul = calculator(5, 10, (x, y) => x * y);
const div = calculator(5, 10, (x, y) => x / y);
```

### Student Filtering

```javascript
function processStudents(arr, callback) {
    return callback(arr);
}

const callback = arr => arr.filter(stu => stu.mark >= 80);
```

The filtering logic is provided through the callback.

### Executing a Callback

```javascript
function executeOperation(callback) {
    callback();
}

executeOperation(() => console.log("Learning JavaScript callbacks!"));
```

## 3. Array Mutation vs Reassignment

### Mutation

Mutation changes the existing array.

```javascript
const arr = [1, 2, 3];

arr.push(4);      // Mutates original
arr.splice(0, 1); // Mutates original
```

### Non-Mutating Methods

```javascript
const arr = [1, 2, 3];

const filtered = arr.filter(n => n > 1);
```

`filter()` creates a new array. It does not modify the original.

### Does `const` Prevent Modification?

No. `const` prevents reassignment, not mutation.

```javascript
const arr = [10, 20];

arr.push(30);     // Allowed
arr = [40, 50];   // Error
```

## 4. JavaScript References Inside Functions

JavaScript passes arguments by value. For arrays and objects, the copied value is a reference to the same object.

```javascript
const numbers = [10, 20, 30];

function modify(arr) {
    arr.push(40);
}

modify(numbers);

console.log(numbers); // [10, 20, 30, 40]
```

Both `numbers` and `arr` refer to the same array object.

### Mutation vs Reassignment

```javascript
const arr = [1, 2, 3];

function test(a) {
    a.push(4);
    a = [10, 20];
    a.push(30);
}

test(arr);

console.log(arr); // [1, 2, 3, 4]
```

**Execution trace:**
1. `a.push(4)` modifies the original array.
2. `a = [10, 20]` reassigns the local parameter.
3. `a.push(30)` modifies the new local array.
4. Original `arr` remains `[1, 2, 3, 4]`.

## 5. Removing Elements from the Original Array

### Using `splice()`

```javascript
function removeProduct(cart, productName) {
    const index = cart.findIndex(item => item.name === productName);

    if (index !== -1) {
        cart.splice(index, 1);
    }
}
```

`findIndex()` identifies the element, and `splice()` removes it from the original array.

### Using `filter()`

```javascript
function removeProduct(cart, productName) {
    return cart.filter(item => item.name !== productName);
}

let cart = [...];

cart = removeProduct(cart, "Mouse");
```

This creates a new array and reassigns the caller's variable.

### Method Comparison

| Method | Modifies original? | Returns |
|---|---|---|
| `push()` | Yes | New length |
| `splice()` | Yes | Removed elements |
| `filter()` | No | New array |
| `map()` | No | New array |
| `slice()` | No | New array |

## 6. Doubts & Clarifications

### Q1. How is this different from C++ references?

**C++:**

```cpp
void modify(vector<int>& arr) {
    arr.push_back(40);
}
```

**JavaScript:**

```javascript
function modify(arr) {
    arr.push(40);
}
```

JavaScript doesn't require explicit `&`. The parameter receives a copy of the reference to the same array.

### Q2. Why doesn't reassigning the parameter affect the original?

```javascript
function modify(arr) {
    arr = [100, 200];
}
```

Only the local parameter is reassigned. The caller's variable remains unchanged.

### Q3. Why doesn't `filter()` modify the original?

`filter()` returns a new array. Assigning it to a local parameter doesn't replace the caller's array.

Use `splice()` to mutate the original or return the filtered array and reassign it outside.

### Q4. Does `const` make arrays immutable?

No. It prevents reassignment of the variable, not changes to array contents.

## 7. Quick Revision

- Callback = function passed as an argument.
- `callback` passes a function; `callback()` executes it.
- `map()` → transform; `filter()` → select; `reduce()` → accumulate.
- JavaScript passes arguments by value.
- Array/object references can point to the same object.
- Mutation affects the referenced object.
- Reassignment affects only the local variable.
- `const` prevents reassignment, not mutation.
- `splice()` mutates; `filter()` creates a new array.

---

# Session 05 – Closures in JavaScript

**In this session**
- [1. Lexical Scope](#1-lexical-scope)
- [2. What Is a Closure?](#2-what-is-a-closure)
  - [Execution Flow](#execution-flow)
- [3. Closures with Counters](#3-closures-with-counters)
- [4. Closures for Private Variables](#4-closures-for-private-variables)
- [5. Important Concepts](#5-important-concepts)
- [6. Doubts & Clarifications](#6-doubts-clarifications)
  - [Q1. Where are closure variables created?](#q1-where-are-closure-variables-created)
  - [Q2. Why do variables survive after the outer function finishes?](#q2-why-do-variables-survive-after-the-outer-function-finishes)
  - [Q3. Why are separate counters independent?](#q3-why-are-separate-counters-independent)
  - [Q4. Does the outer function remain alive?](#q4-does-the-outer-function-remain-alive)
- [7. Quick Revision](#7-quick-revision)


## 1. Lexical Scope

Scope determines where variables can be accessed.

JavaScript uses lexical scoping, meaning variable access is determined by where functions are defined in the source code.

```javascript
function outer() {
    const value = 100;

    function inner() {
        console.log(value);
    }

    inner();
}

outer(); // 100
```

The inner function can access variables from its outer scope.

## 2. What Is a Closure?

A closure is a function bundled with references to variables from its surrounding lexical environment.

A function can retain access to variables even after its outer function has finished executing.

```javascript
function outer() {
    const message = "Hello";

    return function inner() {
        console.log(message);
    };
}

const result = outer();

result(); // Hello
```

### Execution Flow

1. `outer()` creates `message`.
2. `inner` is returned.
3. `outer()` finishes execution.
4. `inner` retains access to `message`.
5. Calling `result()` prints the message.

The lexical environment remains accessible because the returned function references it.

## 3. Closures with Counters

```javascript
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
```

The returned function retains access to `count`.

Each invocation of `createCounter()` creates a separate lexical environment.

```javascript
const counter1 = createCounter();
const counter2 = createCounter();

counter1(); // 1
counter1(); // 2
counter2(); // 1
```

Each counter maintains independent state.

## 4. Closures for Private Variables

Closures can prevent direct access to variables from outside the function.

```javascript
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
```

`balance` is accessible only through the returned methods.

This provides basic data privacy through closures.

## 5. Important Concepts

- Lexical scope determines variable accessibility.
- Inner functions can access variables from outer scopes.
- Closures retain access to surrounding variables.
- Outer functions do not need to remain executing.
- Each outer function invocation creates a separate lexical environment.
- Closures can maintain persistent state.
- Closures can implement private variables.
- Closures do not require a special keyword.

## 6. Doubts & Clarifications

### Q1. Where are closure variables created?

They are created inside the outer function's lexical environment.

### Q2. Why do variables survive after the outer function finishes?

The returned inner function retains access to the lexical environment containing those variables.

The environment remains reachable while the closure references it.

### Q3. Why are separate counters independent?

Every invocation of `createCounter()` creates a new lexical environment containing its own `count`.

Therefore, each counter maintains independent state.

### Q4. Does the outer function remain alive?

No. Its execution finishes.

The closure retains access to the required lexical environment; the outer function is not continuously executing.

## 7. Quick Revision

- Closure = function + retained access to lexical environment.
- Lexical scope is determined by function definition location.
- Inner functions can access outer variables.
- Closure variables can persist across function calls.
- Separate outer invocations create independent state.
- Closures enable private variables and stateful functions.

---

# Session 06 – Shopping Cart

**In this session**
- [1. Complete Implementation](#1-complete-implementation)
- [2. Key Concepts – 3 Points Each](#2-key-concepts-3-points-each)
  - [1. `addProduct()`](#1-addproduct)
  - [2. `removeProduct()`](#2-removeproduct)
  - [3. `updateQuantity()`](#3-updatequantity)
  - [4. `calculateSubTotal()`](#4-calculatesubtotal)
  - [5. `applyDiscount()`](#5-applydiscount)
  - [6. `calculateFinalAmount()`](#6-calculatefinalamount)
  - [7. `getSummary()`](#7-getsummary)
- [3. Important Learning](#3-important-learning)


## 1. Complete Implementation

```javascript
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
```

## 2. Key Concepts – 3 Points Each

### 1. `addProduct()`

- `findIndex()` checks whether the product exists.
- Existing product → increment quantity.
- New product → spread object and initialize quantity.

### 2. `removeProduct()`

- `findIndex()` locates product by ID.
- `splice(index, 1)` removes one element.
- Modifies original cart; missing product is ignored.

### 3. `updateQuantity()`

- `change` represents quantity adjustment.
- `+= change` updates existing quantity.
- Quantity `<= 0` triggers product removal.

### 4. `calculateSubTotal()`

- `reduce()` accumulates cart values.
- Each item's contribution = `price × quantity`.
- Initial accumulator = `0`.

### 5. `applyDiscount()`

- Accepts subtotal and discount percentage.
- Calculates percentage using `/ 100`.
- Returns discount amount, not final price.

### 6. `calculateFinalAmount()`

- Subtracts discount from subtotal.
- Returns payable amount.
- Keeps calculation separate and reusable.

### 7. `getSummary()`

- Reuses existing calculation functions.
- `reduce()` calculates total individual units.
- Returns summary object using property shorthand.

## 3. Important Learning

| Method / Concept | Purpose |
|---|---|
| `findIndex()` | Locate an element |
| `splice()` | Mutate an array |
| `reduce()` | Calculate aggregate values |
| Object spread | Copy properties |
| Object shorthand | Write `{ subTotal }` instead of `{ subTotal: subTotal }` |

---

# Day 02 – Final Revision

## Concepts Covered

- Object and array destructuring.
- Renaming variables and default values.
- Nested destructuring.
- Spread and rest operators.
- Shallow copying and nested references.
- Function declarations, expressions, and arrow functions.
- Parameters, arguments, return values, and default parameters.
- Callbacks and function references.
- Array mutation vs reassignment.
- JavaScript object and array references.
- Lexical scope and closures.
- Persistent state and private variables.
- Shopping cart implementation.

## Quick Revision Table

| Concept | Key idea |
|---|---|
| Destructuring | Extract values from arrays and objects |
| Spread `...` | Expand values or properties |
| Rest `...` | Collect remaining values |
| Arrow function | Shorter function syntax |
| Callback | Function passed as an argument |
| Mutation | Changes the original object or array |
| Reassignment | Changes what a variable refers to |
| Closure | Function retains access to its lexical environment |
| `findIndex()` | Finds an element's index |
| `reduce()` | Accumulates values |

---

## ✅ Day 02 Completed

**Learning outcome:** Developed a stronger understanding of modern JavaScript syntax, function behavior, callbacks, references, closures, and practical cart logic.

**Next:** Day 03 – Asynchronous JavaScript.
