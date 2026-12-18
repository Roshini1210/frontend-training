
# Day 03 – Asynchronous JavaScript ⚡

> **Focus:** Understanding how JavaScript handles asynchronous operations, manages callbacks and Promises, handles errors, and communicates with APIs.

## 📚 Table of Contents

- [Session 01 – Synchronous vs Asynchronous Execution](#session-01--synchronous-vs-asynchronous-execution)
- [Session 02 – Callbacks](#session-02--callbacks)
- [Session 03 – JavaScript Promises](#session-03--javascript-promises)
- [Session 04 – Async/Await](#session-04--asyncawait)
- [Session 05 – Error Handling](#session-05--error-handling-trycatch)
- [Session 06 – Fetch API & Working with API Data](#session-06--fetch-api--working-with-api-data)
- [Day 03 – Final Revision](#day-03--final-revision)

---

# Session 01 – Synchronous vs Asynchronous Execution

**In this session**
- [1. Synchronous Execution](#1-synchronous-execution)
- [2. Asynchronous Execution](#2-asynchronous-execution)
- [3. `setTimeout()`](#3-settimeout)
- [4. `setInterval()` and `clearInterval()`](#4-setinterval-and-clearinterval)
- [5. Call Stack](#5-call-stack)
  - [Example](#example)
- [6. Asynchronous Callbacks and Call Stack](#6-asynchronous-callbacks-and-call-stack)
- [7. Event Loop](#7-event-loop)
- [8. Key Takeaways](#8-key-takeaways)


## 1. Synchronous Execution

Synchronous JavaScript executes statements sequentially. Each statement completes before the next begins.

```javascript
console.log("First");
console.log("Second");
console.log("Third");
```

**Output:**

```text
First
Second
Third
```

Blocking execution occurs when JavaScript must wait for an operation to finish before continuing, such as a long-running loop.

## 2. Asynchronous Execution

Asynchronous operations allow JavaScript to continue executing other work while waiting for an operation to complete.

Common examples:
- Timers
- API requests
- File operations

## 3. `setTimeout()`

Schedules a callback to execute after a specified minimum delay.

```javascript
setTimeout(() => {
    console.log("Hello");
}, 2000);
```

The delay is in milliseconds. It does not block JavaScript execution.

## 4. `setInterval()` and `clearInterval()`

`setInterval()` repeatedly schedules a callback. `clearInterval()` stops it.

```javascript
let count = 5;

const interval = setInterval(() => {
    console.log(count);
    count--;

    if (count === 0) {
        clearInterval(interval);
        console.log("Time's up!");
    }
}, 1000);
```

## 5. Call Stack

The JavaScript Call Stack is a runtime-managed stack that tracks currently executing functions.

It follows **LIFO (Last In, First Out)**.

| Operation | Call Stack behavior |
|---|---|
| Function call | Push onto stack |
| Function finishes | Pop from stack |
| Nested function call | Caller remains suspended |
| Stack limit exceeded | Stack overflow |

### Example

```javascript
function first() {
    second();
    console.log("First");
}

function second() {
    third();
    console.log("Second");
}

function third() {
    console.log("Third");
}

first();
```

**Output:**

```text
Third
Second
First
```

## 6. Asynchronous Callbacks and Call Stack

1. `setTimeout()` executes synchronously to schedule a timer.
2. Its callback executes later.
3. Runtime APIs manage timer waiting.
4. Once ready, the callback waits for an execution opportunity.
5. The callback enters the call stack when executed.
6. The event loop coordinates queued callbacks with the call stack.

## 7. Event Loop

**Simplified flow:**

1. Execute synchronous code.
2. Runtime handles asynchronous waiting operations.
3. Ready callbacks are queued.
4. The event loop allows callbacks to execute when the call stack is available.

## 8. Key Takeaways

- JavaScript executes synchronous code sequentially.
- Asynchronous operations do not necessarily block JavaScript.
- `setTimeout()` delay is a minimum delay, not an exact execution guarantee.
- Call Stack follows LIFO.
- Nested calls suspend their callers.
- Asynchronous callbacks also execute through the call stack.
- JavaScript callbacks generally execute one at a time on the main JavaScript thread.
- Infinite recursion can cause stack overflow.

---

# Session 02 – Callbacks

**In this session**
- [1. Callback Definition](#1-callback-definition)
- [2. Function Reference vs Invocation](#2-function-reference-vs-invocation)
- [3. Callback with Parameters](#3-callback-with-parameters)
- [4. Synchronous Callback](#4-synchronous-callback)
- [5. Asynchronous Callback](#5-asynchronous-callback)
- [6. Callback Hell](#6-callback-hell)
- [7. Why Promises Replace Callback Hell](#7-why-promises-replace-callback-hell)
- [8. Key Takeaways](#8-key-takeaways)


## 1. Callback Definition

A callback is a function passed as an argument to another function so that the receiving function can invoke it.

```javascript
function execute(callback) {
    callback();
}

execute(() => {
    console.log("Hello");
});
```

## 2. Function Reference vs Invocation

| Expression | Meaning |
|---|---|
| `greet` | Function reference |
| `greet()` | Function execution |
| `callback()` | Executes the function received as an argument |

## 3. Callback with Parameters

```javascript
function calculate(a, b, callback) {
    const result = a + b;
    callback(result);
}

calculate(10, 20, (result) => {
    console.log(result);
});
```

**Output:**

```text
30
```

## 4. Synchronous Callback

A callback executed immediately during the calling function's execution.

```javascript
function process(callback) {
    console.log("Start");
    callback();
    console.log("End");
}

process(() => console.log("Middle"));
```

**Output:**

```text
Start
Middle
End
```

## 5. Asynchronous Callback

A callback executed later, such as inside `setTimeout()`.

```javascript
function getUser(callback) {
    setTimeout(() => {
        const user = {
            name: "Roshini",
            age: 20
        };

        callback(user);
    }, 2000);
}

getUser((user) => {
    console.log(user.name);
    console.log(user.age);
});
```

## 6. Callback Hell

Callback hell occurs when multiple dependent asynchronous operations are implemented using deeply nested callbacks.

```javascript
getUser((user) => {
    getOrders(user.id, (orders) => {
        getOrderDetails(orders[0].id, (details) => {
            getPayment(details.id, (payment) => {
                console.log(payment);
            });
        });
    });
});
```

**Problems:**
- Difficult to read and maintain.
- Deep nesting.
- Complicated error handling.
- Difficult debugging.

## 7. Why Promises Replace Callback Hell

Promises provide a cleaner structure for handling asynchronous operations.

**Callback approach:**

```javascript
getUser((user) => {
    getOrders(user.id, (orders) => {
        getOrderDetails(orders[0].id, (details) => {
            console.log(details);
        });
    });
});
```

**Promise approach:**

```javascript
getUser()
    .then(user => getOrders(user.id))
    .then(orders => getOrderDetails(orders[0].id))
    .then(details => console.log(details))
    .catch(error => console.log(error));
```

**Benefits of Promises:**
- Avoid deeply nested callbacks.
- Improve readability through chaining.
- Centralized error handling using `catch()`.
- Easier composition of asynchronous operations.

> **Important:** Promises do not eliminate callbacks entirely. Promise handlers such as `then()` and `catch()` also accept callback functions. They provide a cleaner way to organize asynchronous workflows.

## 8. Key Takeaways

- Callback is a function passed as an argument.
- Callbacks can receive data.
- Callbacks can be synchronous or asynchronous.
- The invoking function determines when the callback executes.
- Excessive nesting causes callback hell.
- Promises help organize asynchronous operations through chaining and structured error handling.

---

# Session 03 – JavaScript Promises

**In this session**
- [1. What is a Promise?](#1-what-is-a-promise)
- [2. Promise States](#2-promise-states)
- [3. Creating a Promise](#3-creating-a-promise)
- [4. Promise Methods](#4-promise-methods)
  - [`.then()`](#then)
  - [`.catch()`](#catch)
  - [`.finally()`](#finally)
- [5. Promise Chaining](#5-promise-chaining)
- [6. Error Propagation](#6-error-propagation)
- [7. Promise Executor vs `.then()`](#7-promise-executor-vs-then)
- [8. Practical Exercise – Product Availability](#8-practical-exercise-product-availability)
- [9. Practical Exercise – Promise Chaining](#9-practical-exercise-promise-chaining)
- [10. Interview Summary](#10-interview-summary)


## 1. What is a Promise?

A Promise is a JavaScript object that represents the eventual completion or failure of an asynchronous operation.

It allows us to handle asynchronous results without deeply nested callbacks.

## 2. Promise States

| State | Description |
|---|---|
| Pending | Operation is still in progress |
| Fulfilled | Operation completed successfully |
| Rejected | Operation failed |

A Promise can transition from pending to fulfilled or rejected. Once settled, its state cannot change.

## 3. Creating a Promise

```javascript
const promise = new Promise((resolve, reject) => {
    // Perform an operation

    if (success) {
        resolve("Operation successful");
    } else {
        reject(new Error("Operation failed"));
    }
});
```

- `resolve(value)` fulfills the Promise with a value.
- `reject(error)` rejects the Promise with a reason, preferably an `Error` object.

## 4. Promise Methods

### `.then()`

Executes when the Promise is fulfilled.

```javascript
promise.then((result) => {
    console.log(result);
});
```

The value passed to `resolve()` becomes the argument of the `.then()` handler.

### `.catch()`

Executes when the Promise is rejected.

```javascript
promise.catch((error) => {
    console.log(error.message);
});
```

The rejection reason passed to `reject()` becomes the argument of the `.catch()` handler.

### `.finally()`

Executes after the Promise settles, regardless of success or failure.

```javascript
promise.finally(() => {
    console.log("Operation completed");
});
```

It does not normally receive the fulfillment value or rejection reason.

## 5. Promise Chaining

Each `.then()` returns a new Promise.

If a `.then()` handler returns a value, that value becomes the input of the next `.then()`.

```javascript
Promise.resolve(100)
    .then((num) => num * 2)
    .then((num) => num - 50)
    .then((result) => console.log(result))
    .catch((error) => console.error(error))
    .finally(() => console.log("Calculation completed"));
```

**Output:**

```text
150
Calculation completed
```

## 6. Error Propagation

If an error occurs inside a `.then()` handler, the returned Promise becomes rejected.

```javascript
Promise.resolve(10)
    .then(() => {
        throw new Error("Something went wrong");
    })
    .catch((error) => {
        console.log(error.message);
    });
```

**Output:**

```text
Something went wrong
```

A `.catch()` can handle rejections from earlier Promise operations and handlers in the chain.

## 7. Promise Executor vs `.then()`

```javascript
const promise = new Promise((resolve, reject) => {
    console.log("Executor");
    resolve("Success");
});

promise.then((result) => console.log(result));

console.log("Outside");
```

**Output:**

```text
Executor
Outside
Success
```

- The Promise executor executes synchronously.
- Promise handlers such as `.then()` execute asynchronously as microtasks.

## 8. Practical Exercise – Product Availability

```javascript
const stock = 2;

const pro = new Promise((resolve, reject) => {
    if (stock > 0)
        resolve("Product available");
    else
        reject(new Error("Product out of stock"));
});

pro.then((message) => console.log("Success:", message))
   .catch((error) => console.log("Failure:", error.message))
   .finally(() => console.log("Check completed"));
```

## 9. Practical Exercise – Promise Chaining

```javascript
const newPro = Promise.resolve(100);

newPro.then((num) => num * 2)
      .then((num) => num - 50)
      .then((num) => console.log(num))
      .catch((error) => console.error(error))
      .finally(() => console.log("Calculation completed"));
```

## 10. Interview Summary

A Promise represents the eventual result of an asynchronous operation. It has three states: pending, fulfilled, and rejected. We use `resolve()` and `reject()` to settle a Promise. `.then()` handles successful results, `.catch()` handles errors, and `.finally()` executes after settlement. Promise chaining allows us to process results sequentially, with each handler returning a value to the next handler.

> **Key takeaway:** Promises make asynchronous JavaScript easier to organize, read, and handle errors in.

---

# Session 04 – Async/Await

**In this session**
- [1. What is `async`?](#1-what-is-async)
- [2. What is `await`?](#2-what-is-await)
- [3. How `await` Works](#3-how-await-works)
- [4. Async/Await vs Promise Chaining](#4-asyncawait-vs-promise-chaining)
- [5. Await Does Not Block the Entire Program](#5-await-does-not-block-the-entire-program)
- [6. Returning Values from Async Functions](#6-returning-values-from-async-functions)
- [7. Sequential Asynchronous Operations](#7-sequential-asynchronous-operations)
- [8. Error Handling](#8-error-handling)
- [9. Interview Summary](#9-interview-summary)


## 1. What is `async`?

`async` is a keyword used before a function declaration to make it an asynchronous function.

An async function always returns a Promise.

```javascript
async function getNumber() {
    return 100;
}

getNumber().then(value => console.log(value));
```

**Output:**

```text
100
```

Even when an async function returns an ordinary value, JavaScript wraps it in a fulfilled Promise.

## 2. What is `await`?

`await` is used inside an async function to wait for a Promise to settle and obtain its fulfillment value.

```javascript
async function getNumber() {
    return 100;
}

async function displayNumber() {
    const result = await getNumber();
    console.log(result);
}

displayNumber();
```

**Output:**

```text
100
```

Without `await`, the variable receives the Promise object instead of its fulfillment value.

## 3. How `await` Works

```javascript
async function example() {
    console.log("First");

    await Promise.resolve();

    console.log("Second");
}

example();

console.log("Third");
```

**Output:**

```text
First
Third
Second
```

`await` pauses the current async function. It does not block the entire JavaScript program.

## 4. Async/Await vs Promise Chaining

**Promise chaining:**

```javascript
Promise.resolve(100)
    .then(num => num * 2)
    .then(num => num - 50)
    .then(result => console.log(result));
```

**Async/Await:**

```javascript
async function calculate() {
    const num = await Promise.resolve(100);
    const doubled = num * 2;
    const result = doubled - 50;

    console.log(result);
}

calculate();
```

Both produce:

```text
150
```

Async/await makes asynchronous code easier to read by allowing sequential statements.

## 5. Await Does Not Block the Entire Program

```javascript
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function greet() {
    await delay(2000);
    console.log("Welcome!");
}

greet();

console.log("Application continues");
```

**Output order:**

```text
Application continues
Welcome!
```

The async function pauses while other JavaScript execution continues.

## 6. Returning Values from Async Functions

```javascript
async function getUser() {
    await delay(2000);

    return { id: 1, name: "Rose" };
}

async function displayUser() {
    const user = await getUser();
    console.log(user.name);
}
```

Returning an object from an async function fulfills its Promise with that object.

## 7. Sequential Asynchronous Operations

```javascript
async function displayUserDetails() {
    const user = await getUser();
    console.log(user.name);

    const orders = await getUserOrders();
    console.log(orders);
}
```

When operations depend on one another, awaiting them sequentially causes their durations to add up.

## 8. Error Handling

Errors from rejected Promises can be handled using `.catch()`.

```javascript
async function getData() {
    return Promise.reject(new Error("Failed"));
}

getData().catch(error => console.log(error.message));
```

The next session covers `try/catch`, which provides a cleaner error-handling style for async/await.

## 9. Interview Summary

`async` makes a function return a Promise. `await` pauses the execution of the async function until the Promise settles and provides its fulfillment value. It does not block the entire JavaScript program. Async/await improves readability by allowing asynchronous operations to be written in a sequential style.

> **Key takeaway:** Async/await is built on Promises; it does not replace them.

---

# Session 05 – Error Handling (`try/catch`)

**In this session**
- [1. What is Error Handling?](#1-what-is-error-handling)
- [2. `try` and `catch`](#2-try-and-catch)
  - [Example](#example)
- [3. `throw` and `Error`](#3-throw-and-error)
  - [Example – Safe Division](#example-safe-division)
- [4. Error Handling with Promises and Async/Await](#4-error-handling-with-promises-and-asyncawait)
  - [Why Do We Need `await`?](#why-do-we-need-await)
- [5. `finally`](#5-finally)
- [6. Promise `.catch()` vs `try/catch`](#6-promise-catch-vs-trycatch)
- [7. Complete Example – Order Processing](#7-complete-example-order-processing)
- [8. Quick Revision](#8-quick-revision)
  - [Key Points to Remember](#key-points-to-remember)


## 1. What is Error Handling?

Error handling is the process of handling errors gracefully so that the program doesn't crash unexpectedly.

JavaScript uses `try`, `catch`, `throw`, and `finally` to handle errors.

| Keyword | Purpose |
|---|---|
| `try` | Contains code that might cause an error |
| `catch` | Handles the error if one occurs inside the try block |
| `throw` | Manually creates and throws an error |
| `finally` | Executes after try/catch regardless of whether an error occurred |

## 2. `try` and `catch`

```javascript
try {
    // Code that may cause an error
} catch (error) {
    // Handle the error
}
```

- If an error occurs inside the try block, execution immediately moves to the catch block.
- The remaining statements inside try are skipped.
- If no error occurs, the catch block is skipped.

### Example

```javascript
try {
    console.log("A");
    throw new Error("Something went wrong");
    console.log("B");
} catch (error) {
    console.log(error.message);
}

console.log("C");
```

**Output:**

```text
A
Something went wrong
C
```

`B` is skipped because the error interrupts the execution of the try block.

## 3. `throw` and `Error`

`throw` is used to manually generate an error when a specific condition occurs.

```javascript
throw new Error("Cannot divide by zero");
```

- `Error` creates an error object.
- `throw` throws that error and interrupts the current execution flow.
- `error.message` provides the error message.
- The error can be handled by a matching catch block.

### Example – Safe Division

```javascript
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
}

try {
    console.log(divide(10, 2));
    console.log(divide(10, 0));
} catch (err) {
    console.log("Error:", err.message);
}

console.log("Program completed");
```

**Output:**

```text
5
Error: Cannot divide by zero
Program completed
```

The error interrupts the try block, but the catch handles it and allows the program to continue.

## 4. Error Handling with Promises and Async/Await

A Promise can reject. When a rejected Promise is awaited inside a try block, the rejection is thrown into the current async function and can be handled by catch.

```javascript
function getUser() {
    return Promise.reject(new Error("User not found"));
}

async function displayUser() {
    try {
        const user = await getUser();
        console.log(user);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

displayUser();
```

**Output:**

```text
Error: User not found
```

### Why Do We Need `await`?

Without `await`, the try block doesn't wait for the Promise to settle. The rejection may not be caught by the surrounding catch.

```javascript
try {
    getUser(); // Rejection is not caught by this catch
} catch (error) {
    console.log(error.message);
}
```

With `await`, the current async function is suspended until the Promise settles. If it rejects, the rejection is thrown and handled by catch.

> **Remember:** `await` does not block the entire JavaScript program. It suspends only the current async function.

## 5. `finally`

The finally block executes after the try/catch flow, whether an error occurred or not.

```javascript
try {
    console.log("Task started");
} catch (error) {
    console.log("Error:", error.message);
} finally {
    console.log("Task completed");
}
```

**Output:**

```text
Task started
Task completed
```

**Use cases:**
- Cleanup operations.
- Closing resources.
- Resetting loading states.
- Executing completion logic.

## 6. Promise `.catch()` vs `try/catch`

**Promise `.catch()`:**

```javascript
getUser()
    .then(user => console.log(user))
    .catch(error => console.log(error.message));
```

**try/catch with async/await:**

```javascript
async function displayUser() {
    try {
        const user = await getUser();
        console.log(user);
    } catch (error) {
        console.log(error.message);
    }
}
```

Both can handle Promise rejections.

- `.catch()` is commonly used with Promise chains.
- `try/catch` is often easier to read when using async/await.

## 7. Complete Example – Order Processing

```javascript
function getProduct(price = 50000) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ name: "Laptop", price: price });
        }, 2000);
    });
}

function getDiscount() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(10);
        }, 1000);
    });
}

async function calculateOrder(price) {
    try {
        const product = await getProduct(price);
        const discount = await getDiscount();

        if (product.price <= 0) {
            throw new Error("Invalid product price");
        }

        const finalPrice = product.price * (100 - discount) / 100;
        console.log("Final Price:", finalPrice);
    } catch (err) {
        console.log("Error:", err.message);
    } finally {
        console.log("Order processing finished");
    }
}

// Valid price
calculateOrder(50000);

// Invalid price
calculateOrder(0);
```

**Output for valid order:**

```text
Final Price: 45000
Order processing finished
```

**Output for invalid price:**

```text
Error: Invalid product price
Order processing finished
```

## 8. Quick Revision

| Keyword | Purpose |
|---|---|
| `try` | Executes potentially risky code |
| `catch` | Handles errors |
| `throw` | Manually throws an error |
| `Error` | Creates an error object |
| `finally` | Executes after try/catch flow |
| `await` | Waits for Promise settlement within the current async function |

### Key Points to Remember

- Errors can occur naturally or be manually thrown.
- `throw` interrupts the current execution flow.
- A matching catch handles the error.
- `await` allows Promise rejections to be caught with try/catch.
- An unawaited Promise rejection isn't caught by a surrounding synchronous try/catch.
- `finally` runs whether the operation succeeds or fails.
- Error handling prevents unexpected failures from going unhandled.

---

# Session 06 – Fetch API & Working with API Data

**In this session**
- [1. What is an API?](#1-what-is-an-api)
  - [How API Communication Works](#how-api-communication-works)
- [2. What is JSON?](#2-what-is-json)
- [3. Fetch API](#3-fetch-api)
  - [Example – Fetch Users](#example-fetch-users)
  - [Execution Flow](#execution-flow)
- [4. Understanding the Response Object](#4-understanding-the-response-object)
  - [Important Properties](#important-properties)
  - [Example – Checking the Response](#example-checking-the-response)
- [5. Network Errors vs HTTP Errors](#5-network-errors-vs-http-errors)
- [6. Error Handling with Fetch](#6-error-handling-with-fetch)
- [7. Processing API Data](#7-processing-api-data)
  - [Example – Extract User Names](#example-extract-user-names)
  - [Example – Filter Users](#example-filter-users)
  - [Example – Count or Aggregate Data](#example-count-or-aggregate-data)
- [8. Key Takeaways](#8-key-takeaways)


## 1. What is an API?

API stands for **Application Programming Interface**.

An API allows two software applications to communicate and exchange data.

### How API Communication Works

1. Frontend sends a request.
2. Backend receives and processes the request.
3. Backend sends a response.
4. Frontend receives and displays the data.

## 2. What is JSON?

JSON stands for **JavaScript Object Notation**.

It is a data format commonly used to exchange information between applications.

```json
{
    "id": 1,
    "name": "Roshini",
    "course": "Computer Science"
}
```

JSON resembles a JavaScript object, but JSON is a data format, not a JavaScript object.

## 3. Fetch API

The Fetch API is a built-in JavaScript feature used to make HTTP requests and retrieve resources from servers.

```javascript
fetch("API_URL");
```

- `fetch()` sends an HTTP request.
- It returns a Promise.
- The Promise fulfills with a Response object when a response is received.

### Example – Fetch Users

**Practice API:** [JSONPlaceholder Users](https://jsonplaceholder.typicode.com/users)

```javascript
async function getUsers() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    const users = await response.json();

    console.log(users);
}

getUsers();
```

### Execution Flow

1. `fetch()` sends the HTTP request.
2. `await` waits for the Response object.
3. `response.json()` reads and parses the response body.
4. `await` waits for JSON parsing.
5. The parsed data is stored in `users`.

> **Important:** `response.json()` also returns a Promise.

## 4. Understanding the Response Object

`fetch()` returns a Response object, not the requested data directly.

### Important Properties

| Property | Purpose |
|---|---|
| `response.ok` | Indicates whether the HTTP status is in the successful range |
| `response.status` | Contains the HTTP status code |
| `response.statusText` | Contains the status message |
| `response.headers` | Provides access to response headers |
| `response.body` | Provides access to the response body stream |

### Example – Checking the Response

```javascript
async function getUsers() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const users = await response.json();

    console.log(users);
}
```

## 5. Network Errors vs HTTP Errors

A network error occurs when the request cannot successfully receive a response, for example, due to a connection failure.

An HTTP error is a server response with an unsuccessful status code, such as `404` or `500`.

**Important:** `fetch()` does not automatically reject its Promise for HTTP error status codes. Check `response.ok` to handle those responses.

## 6. Error Handling with Fetch

```javascript
async function getUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const users = await response.json();

        console.log(users);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

getUsers();
```

This combines Fetch API, async/await, and try/catch.

## 7. Processing API Data

Once the JSON data is available, we can process it using array methods.

### Example – Extract User Names

```javascript
const names = users.map(user => user.name);
```

### Example – Filter Users

```javascript
const filteredUsers = users.filter(user => user.id > 5);
```

### Example – Count or Aggregate Data

```javascript
const totalUsers = users.reduce(
    (count, user) => count + 1,
    0
);
```

## 8. Key Takeaways

- API allows applications to communicate.
- JSON is a common data exchange format.
- Fetch API makes HTTP requests.
- `fetch()` returns a Promise containing a Response object.
- `response.json()` also returns a Promise.
- Check `response.ok` to handle HTTP error responses.
- Use `async/await` to write readable asynchronous code.
- Use `try/catch` to handle network and parsing errors.
- Use array methods to process the received API data.

---

# Day 03 – Final Revision

## Concepts Covered

| Session | Topics |
|---|---|
| Session 01 | Synchronous vs asynchronous execution, Call Stack, Event Loop, timers |
| Session 02 | Callbacks, synchronous and asynchronous callbacks, callback hell |
| Session 03 | Promise states, creation, chaining, error propagation, microtasks |
| Session 04 | `async`, `await`, sequential asynchronous operations |
| Session 05 | `try`, `catch`, `throw`, `Error`, `finally`, Promise rejection handling |
| Session 06 | APIs, JSON, Fetch API, Response object, HTTP errors, data processing |

## Quick Revision – Important Terms

| Term | Meaning |
|---|---|
| Synchronous | Executes sequentially |
| Asynchronous | Allows other work to continue while waiting |
| Call Stack | Tracks currently executing functions |
| Event Loop | Coordinates queued callbacks with the call stack |
| Callback | Function passed as an argument |
| Promise | Represents eventual success or failure |
| `.then()` | Handles fulfillment |
| `.catch()` | Handles rejection |
| `.finally()` | Executes after settlement |
| `async` | Makes a function return a Promise |
| `await` | Suspends the current async function until settlement |
| `try/catch` | Handles errors |
| Fetch API | Makes HTTP requests |
| JSON | Data exchange format |
| `response.ok` | Checks HTTP success status |

## Important Execution Flow

```text
Synchronous JavaScript
        |
        v
Asynchronous Operations
        |
        v
Callbacks / Promises
        |
        v
Async / Await
        |
        v
Error Handling
        |
        v
Fetch API & Data Processing
```

---

## ✅ Day 03 Completed

**Learning outcome:** Built a foundation in asynchronous JavaScript, understood how Promises and async/await work, practiced error handling, and learned to fetch and process API data.

**Next:** Day 04 – React Fundamentals.
