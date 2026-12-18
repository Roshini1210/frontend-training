Day 03 — Session 01: Synchronous vs Asynchronous Execution
Session boundary: Day 03 — Session 01
1. Synchronous Execution
Synchronous JavaScript executes statements sequentially. Each statement completes before the next begins.
console.log("First");
console.log("Second");
console.log("Third");
Output: First → Second → Third
Blocking execution occurs when JavaScript must wait for an operation to finish before continuing, such as a long-running loop.
2. Asynchronous Execution
Asynchronous operations allow JavaScript to continue executing other work while waiting for an operation to complete.
Common examples:
Timers
API requests
File operations
3. setTimeout()
Schedules a callback to execute after a specified minimum delay.
setTimeout(() => {
    console.log("Hello");
}, 2000);
The delay is in milliseconds. It does not block JavaScript execution.
4. setInterval() and clearInterval()
setInterval repeatedly schedules a callback. clearInterval stops it.
let count = 5;

const interval = setInterval(() => {
    console.log(count);
    count--;

    if (count === 0) {
        clearInterval(interval);
        console.log("Time's up!");
    }
}, 1000);
5. Call Stack
The JavaScript Call Stack is a runtime-managed stack that tracks currently executing functions.
It follows LIFO (Last In, First Out).
Function call → Push onto stack
Function finishes → Pop from stack
Nested function call → Caller remains suspended
Stack limit exceeded → Stack overflow
Example:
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
Output:
Third → Second → First
6. Asynchronous Callbacks and Call Stack
setTimeout executes synchronously to schedule a timer.
Its callback executes later.
Runtime APIs manage timer waiting.
Once ready, the callback waits for execution opportunity.
The callback enters the call stack when executed.
The event loop coordinates queued callbacks with the call stack.
7. Event Loop
Simplified flow:
Execute synchronous code.
Runtime handles asynchronous waiting operations.
Ready callbacks are queued.
Event loop allows callbacks to execute when the call stack is available.
8. Key Takeaways
JavaScript executes synchronous code sequentially.
Asynchronous operations do not necessarily block JavaScript.
setTimeout delay is a minimum delay, not an exact execution guarantee.
Call Stack follows LIFO.
Nested calls suspend their callers.
Asynchronous callbacks also execute through the call stack.
JavaScript callbacks generally execute one at a time on the main JS thread.
Infinite recursion can cause stack overflow.



Day 03 — Session 02: Callbacks
Session boundary: Day 03 — Session 02
1. Callback Definition
A callback is a function passed as an argument to another function so that the receiving function can invoke it.
function execute(callback) {
    callback();
}

execute(() => {
    console.log("Hello");
});
2. Function Reference vs Invocation
greet → Function reference
greet() → Function execution
callback() → Executes the function received as an argument
3. Callback with Parameters
function calculate(a, b, callback) {
    const result = a + b;
    callback(result);
}

calculate(10, 20, (result) => {
    console.log(result);
});
Output: 30
4. Synchronous Callback
A callback executed immediately during the calling function's execution.
function process(callback) {
    console.log("Start");
    callback();
    console.log("End");
}

process(() => console.log("Middle"));
Output: Start → Middle → End
5. Asynchronous Callback
A callback executed later, such as inside setTimeout.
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
6. Callback Hell
Callback hell occurs when multiple dependent asynchronous operations are implemented using deeply nested callbacks.
Example:
getUser((user) => {
    getOrders(user.id, (orders) => {
        getOrderDetails(orders[0].id, (details) => {
            getPayment(details.id, (payment) => {
                console.log(payment);
            });
        });
    });
});
Problems:
Difficult to read and maintain
Deep nesting
Complicated error handling
Difficult debugging
7. Why Promises Replace Callback Hell
Promises provide a cleaner structure for handling asynchronous operations.
Callback approach:
getUser((user) => {
    getOrders(user.id, (orders) => {
        getOrderDetails(orders[0].id, (details) => {
            console.log(details);
        });
    });
});
Promise approach:
getUser()
    .then(user => getOrders(user.id))
    .then(orders => getOrderDetails(orders[0].id))
    .then(details => console.log(details))
    .catch(error => console.log(error));
Benefits of Promises:
Avoid deeply nested callbacks
Improve readability through chaining
Centralized error handling using catch()
Easier composition of asynchronous operations
Important: Promises do not eliminate callbacks entirely. Promise handlers such as then() and catch() also accept callback functions. They provide a cleaner way to organize asynchronous workflows.
8. Key Takeaways
Callback is a function passed as an argument.
Callbacks can receive data.
Callbacks can be synchronous or asynchronous.
The invoking function determines when the callback executes.
Excessive nesting causes callback hell.
Promises help organize asynchronous operations through chaining and structured error handling.




Day 03 — Session 03: JavaScript Promises
Session boundary: Day 03 — Session 03 | Promises
1. What is a Promise?
A Promise is a JavaScript object that represents the eventual completion or failure of an asynchronous operation.
It allows us to handle asynchronous results without deeply nested callbacks.
2. Promise States
State
Description
Pending
Operation is still in progress
Fulfilled
Operation completed successfully
Rejected
Operation failed

A Promise can transition from pending to fulfilled or rejected. Once settled, its state cannot change.
3. Creating a Promise
const promise = new Promise((resolve, reject) => {
    // Perform an operation

    if (success) {
        resolve("Operation successful");
    } else {
        reject(new Error("Operation failed"));
    }
});

resolve(value) fulfills the Promise with a value.
reject(error) rejects the Promise with a reason, preferably an Error object.
4. Promise Methods
.then()
Executes when the Promise is fulfilled.
promise.then((result) => {
    console.log(result);
});
The value passed to resolve() becomes the argument of the .then() handler.
.catch()
Executes when the Promise is rejected.
promise.catch((error) => {
    console.log(error.message);
});
The rejection reason passed to reject() becomes the argument of the .catch() handler.
.finally()
Executes after the Promise settles, regardless of success or failure.
promise.finally(() => {
    console.log("Operation completed");
});
It does not normally receive the fulfillment value or rejection reason.
5. Promise Chaining
Each .then() returns a new Promise.
If a .then() handler returns a value, that value becomes the input of the next .then().
Promise.resolve(100)
    .then((num) => num * 2)
    .then((num) => num - 50)
    .then((result) => console.log(result))
    .catch((error) => console.error(error))
    .finally(() => console.log("Calculation completed"));
Output:
150
Calculation completed
6. Error Propagation
If an error occurs inside a .then() handler, the returned Promise becomes rejected.
Promise.resolve(10)
    .then(() => {
        throw new Error("Something went wrong");
    })
    .catch((error) => {
        console.log(error.message);
    });
Output:
Something went wrong
A .catch() can handle rejections from earlier Promise operations and handlers in the chain.
7. Promise Executor vs .then()
const promise = new Promise((resolve, reject) => {
    console.log("Executor");
    resolve("Success");
});

promise.then((result) => console.log(result));

console.log("Outside");
Output:
Executor
Outside
Success
The Promise executor executes synchronously. Promise handlers such as .then() execute asynchronously as microtasks.
8. Practical Exercise — Product Availability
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
9. Practical Exercise — Promise Chaining
const newPro = Promise.resolve(100);

newPro.then((num) => num * 2)
      .then((num) => num - 50)
      .then((num) => console.log(num))
      .catch((error) => console.error(error))
      .finally(() => console.log("Calculation completed"));
10. Interview Summary
A Promise represents the eventual result of an asynchronous operation. It has three states: pending, fulfilled, and rejected. We use resolve() and reject() to settle a Promise. .then() handles successful results, .catch() handles errors, and .finally() executes after settlement. Promise chaining allows us to process results sequentially, with each handler returning a value to the next handler.
Key takeaway: Promises make asynchronous JavaScript easier to organize, read, and handle errors in.




Day 03 — Session 04: Async/Await
Session boundary: Day 03 — Session 04 | Async/Await
1. What is async?
async is a keyword used before a function declaration to make it an asynchronous function.
An async function always returns a Promise.
async function getNumber() {
    return 100;
}

getNumber().then(value => console.log(value));
Output:
100
Even when an async function returns an ordinary value, JavaScript wraps it in a fulfilled Promise.
2. What is await?
await is used inside an async function to wait for a Promise to settle and obtain its fulfillment value.
async function getNumber() {
    return 100;
}

async function displayNumber() {
    const result = await getNumber();
    console.log(result);
}

displayNumber();
Output:
100
Without await, the variable receives the Promise object instead of its fulfillment value.
3. How await works
async function example() {
    console.log("First");

    await Promise.resolve();

    console.log("Second");
}

example();

console.log("Third");
Output:
First
Third
Second
await pauses the current async function. It does not block the entire JavaScript program.
4. Async/Await vs Promise Chaining
Promise chaining:
Promise.resolve(100)
    .then(num => num * 2)
    .then(num => num - 50)
    .then(result => console.log(result));
Async/Await:
async function calculate() {
    const num = await Promise.resolve(100);
    const doubled = num * 2;
    const result = doubled - 50;

    console.log(result);
}

calculate();
Both produce:
150
Async/await makes asynchronous code easier to read by allowing sequential statements.
5. Await does not block the entire program
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function greet() {
    await delay(2000);
    console.log("Welcome!");
}

greet();
console.log("Application continues");
Output:
Application continues
Welcome!
The async function pauses while other JavaScript execution continues.
6. Returning values from async functions
async function getUser() {
    await delay(2000);

    return { id: 1, name: "Rose" };
}

async function displayUser() {
    const user = await getUser();
    console.log(user.name);
}
Returning an object from an async function fulfills its Promise with that object.
7. Sequential Asynchronous Operations
async function displayUserDetails() {
    const user = await getUser();
    console.log(user.name);

    const orders = await getUserOrders();
    console.log(orders);
}
When operations depend on one another, awaiting them sequentially causes their durations to add up.
8. Error Handling
Errors from rejected Promises can be handled using .catch().
async function getData() {
    return Promise.reject(new Error("Failed"));
}

getData().catch(error => console.log(error.message));
The next session covers try/catch, which provides a cleaner error-handling style for async/await.
9. Interview Summary
async makes a function return a Promise. await pauses the execution of the async function until the Promise settles and provides its fulfillment value. It does not block the entire JavaScript program. Async/await improves readability by allowing asynchronous operations to be written in a sequential style.
Key takeaway: Async/await is built on Promises; it does not replace them.




Day 03 – Session 05: Error Handling (try/catch)

1. What is Error Handling?
Error handling is the process of handling errors gracefully so that the program doesn't crash unexpectedly.
JavaScript uses try, catch, throw, and finally to handle errors.
try – Contains code that might cause an error.
catch – Handles the error if one occurs inside the try block.
throw – Manually creates and throws an error.
finally – Executes after try/catch regardless of whether an error occurred.
2. try and catch
try {
    // Code that may cause an error
} catch (error) {
    // Handle the error
}
If an error occurs inside the try block, execution immediately moves to the catch block. The remaining statements inside try are skipped.
If no error occurs, the catch block is skipped.
Example
try {
    console.log("A");
    throw new Error("Something went wrong");
    console.log("B");
} catch (error) {
    console.log(error.message);
}
console.log("C");
Output:
A
Something went wrong
C
B is skipped because the error interrupts the execution of the try block.

3. throw and Error
throw is used to manually generate an error when a specific condition occurs.
throw new Error("Cannot divide by zero");

Error creates an error object.
throw throws that error and interrupts the current execution flow.
error.message provides the error message.
The error can be handled by a matching catch block.
Example – Safe Division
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
Output:
5
Error: Cannot divide by zero
Program completed
The error interrupts the try block, but the catch handles it and allows the program to continue.

4. Error Handling with Promises and async/await
A Promise can reject. When a rejected Promise is awaited inside a try block, the rejection is thrown into the current async function and can be handled by catch.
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
Output:
Error: User not found
Why do we need await?
Without await, the try block doesn't wait for the Promise to settle. The rejection may not be caught by the surrounding catch.
try {
    getUser(); // Rejection is not caught by this catch
} catch (error) {
    console.log(error.message);
}
With await, the current async function is suspended until the Promise settles. If it rejects, the rejection is thrown and handled by catch.
await does not block the entire JavaScript program. It suspends only the current async function.

5. finally
The finally block executes after the try/catch flow, whether an error occurred or not.
try {
    console.log("Task started");
} catch (error) {
    console.log("Error:", error.message);
} finally {
    console.log("Task completed");
}
Output:
Task started
Task completed
Use cases
Cleanup operations
Closing resources
Resetting loading states
Executing completion logic

6. Promise catch() vs try/catch
Promise .catch()
getUser()
    .then(user => console.log(user))
    .catch(error => console.log(error.message));
try/catch with async/await
async function displayUser() {
    try {
        const user = await getUser();
        console.log(user);
    } catch (error) {
        console.log(error.message);
    }
}
Both can handle Promise rejections.
.catch() is commonly used with Promise chains.
try/catch is often easier to read when using async/await.

7. Complete Example – Order Processing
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
Output for valid order:
Final Price: 45000
Order processing finished
Output for invalid order:
Error: Invalid product price
Order processing finished

8. Quick Revision
Keyword
Purpose
try
Executes potentially risky code
catch
Handles errors
throw
Manually throws an error
Error
Creates an error object
finally
Executes after try/catch flow
await
Waits for Promise settlement within the current async function

Key points to remember
Errors can occur naturally or be manually thrown.
throw interrupts the current execution flow.
A matching catch handles the error.
await allows Promise rejections to be caught with try/catch.
An unawaited Promise rejection isn't caught by a surrounding synchronous try/catch.
finally runs whether the operation succeeds or fails.
Error handling prevents unexpected failures from going unhandled.


Day 03 – Session 06: Fetch API & Working with API Data

1. What is an API?
API stands for Application Programming Interface.
An API allows two software applications to communicate and exchange data.
How API communication works
Frontend sends a request.
Backend receives and processes the request.
Backend sends a response.
Frontend receives and displays the data.

2. What is JSON?
JSON stands for JavaScript Object Notation.
It is a data format commonly used to exchange information between applications.
{
    "id": 1,
    "name": "Roshini",
    "course": "Computer Science"
}
JSON resembles a JavaScript object, but JSON is a data format, not a JavaScript object.

3. Fetch API
The Fetch API is a built-in JavaScript feature used to make HTTP requests and retrieve resources from servers.
fetch("API_URL");

fetch() sends an HTTP request.
It returns a Promise.
The Promise fulfills with a Response object when a response is received.
Example – Fetch Users
Practice API: https://jsonplaceholder.typicode.com/users
async function getUsers() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    const users = await response.json();

    console.log(users);
}

getUsers();
Execution Flow
fetch() sends the HTTP request.
await waits for the Response object.
response.json() reads and parses the response body.
await waits for JSON parsing.
The parsed data is stored in users.
Important: response.json() also returns a Promise.

4. Understanding the Response Object
fetch() returns a Response object, not the requested data directly.
Important Properties
Property
Purpose
response.ok
Returns true for HTTP status codes 200–299
response.status
Returns the HTTP status code
response.statusText
Returns the status description, when provided
response.headers
Provides response headers
response.url
Provides the response URL

Common HTTP Status Codes
Status
Meaning
200
OK – Request successful
201
Created – Resource created
400
Bad Request
401
Unauthorized
403
Forbidden
404
Not Found
500
Internal Server Error


5. Why do we need response.ok?
HTTP errors such as 404 and 500 do not automatically reject the Fetch API Promise.
Instead, fetch() fulfills with a Response object.
Therefore, we must manually check response.ok.
if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
}

response.ok === true → HTTP response is successful.
response.ok === false → HTTP response indicates failure.
throw manually generates an error that can be handled by catch.

6. Fetch API with try/catch
We can combine Fetch API with async/await and error handling.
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
    } finally {
        console.log("API request completed");
    }
}

getUsers();
Types of Failures
1. HTTP Error
Server responds with a status such as 404 or 500.
fetch() fulfills with a Response object.
response.ok returns false.
We manually throw an error.
catch handles the error.
2. Network Error
Request cannot reach the server, for example due to a network connection problem.
fetch() rejects.
Execution moves to catch.

7. Working with API Data
After response.json() parses the response, we can use JavaScript array methods such as map(), filter(), and reduce().
Example 1 – Display User Names
const names = users.map(user => user.name);
Transforms each user object into a username.
Example 2 – Filter Users by City
const filteredUsers = users.filter(
    user => user.address.city === "Gwenborough"
);
Returns users whose city is Gwenborough.
Example 3 – Select Specific User Information
const userDetails = users.map(user => ({
    name: user.name,
    email: user.email,
    city: user.address.city
}));
Creates a new array containing only the selected properties.
Example 4 – Chaining map() and filter()
const processedUsers = users
    .map(user => ({
        userName: user.name,
        email: user.email,
        city: user.address.city,
        companyName: user.company.name
    }))
    .filter(user => user.city === "Gwenborough");

map() transforms all users into the required object structure.
filter() selects users from Gwenborough.
Each chained method operates on the output of the previous method.

8. Important Concepts
API allows applications to communicate.
JSON is a common data exchange format.
fetch() sends HTTP requests and returns a Promise.
response.json() parses the response body and returns a Promise.
response.ok checks HTTP success status.
HTTP errors do not automatically reject Fetch API Promises.
Network errors reject the Fetch API Promise.
try/catch handles errors.
finally executes after the try/catch flow.
Parsed API data can be processed using array methods.

9. Quick Revision
Concept
Purpose
API
Application communication
JSON
Data exchange format
fetch()
Sends HTTP requests
response.json()
Parses response body
response.ok
Checks HTTP success
response.status
Provides HTTP status code
try/catch
Handles errors
finally
Executes after try/catch
map()
Transforms array elements
filter()
Selects array elements
reduce()
Accumulates array elements


10. Practical Exercises
Exercise 1 – Fetch and Display User Details
Fetch users from JSONPlaceholder.
Check response.ok.
Convert the response into JSON.
Display only name, email, and city.
Use map().
Exercise 2 – Filter Users
Fetch all users.
Filter users whose city is "Gwenborough".
Display their names and email addresses.
Handle errors using try/catch.
Exercise 3 – Complete API Error Handling
Fetch posts from https://jsonplaceholder.typicode.com/posts.
Check response.ok.
Throw an error containing the HTTP status if unsuccessful.
Parse the response into JSON.
Display the total number of posts.
Handle errors using try/catch.
Use finally to print "Post request completed".
Exercise 4 – User Data Processing
Fetch all users.
Create a new array containing name, email, city, and company name.
Filter users who belong to "Gwenborough".

Session 06 Completed – Fetch API & API Data 🚀




Day 04 – Session 01: React Fundamentals – Components, JSX & Composition
Session boundary: Introduction to React, functional components, JSX syntax, component composition, and reusability.

1. Introduction to React
React is a JavaScript library used to build interactive user interfaces.
It follows a component-based architecture.
It allows us to divide the UI into small, reusable components.
It updates the UI when the underlying data changes.
Why React?
In traditional JavaScript, we often manipulate the DOM manually to update the UI.
React simplifies this process by allowing us to describe how the UI should look based on the application data.

2. Components in React
A component is an independent and reusable piece of UI.
Instead of writing the entire application in one file, we divide it into smaller components.
Example
function Welcome() {
    return <h1>Welcome to React!</h1>;
}

export default Welcome;
Here:
Welcome is a functional component.
It returns JSX.
export default allows us to use this component in another file.
Important Rules
Component names must start with an uppercase letter.
A component must return JSX or another valid React renderable value.
Components can be reused in different parts of an application.
Why do component names start with uppercase letters?
React distinguishes between built-in HTML elements and custom components based on the first letter.
Syntax
React interpretation
<h1>
Built-in HTML element
<div>
Built-in HTML element
<Welcome />
Custom React component


3. JSX (JavaScript XML)
JSX is a syntax extension for JavaScript that allows us to write HTML-like markup inside JavaScript code.
Example
function Welcome() {
    return (
        <div>
            <h1>Hello React!</h1>
            <p>Learning JSX.</p>
        </div>
    );
}
JSX looks similar to HTML, but it follows certain rules.
Rules of JSX
1. A single parent element
JSX must return one parent element.
Incorrect:
return (
    <h1>Hello</h1>
    <p>Welcome</p>
);
Correct:
return (
    <div>
        <h1>Hello</h1>
        <p>Welcome</p>
    </div>
);
2. Close every tag
<img src="image.png" />
<input type="text" />
3. Use className instead of class
<h1 className="heading">Hello</h1>
4. Use camelCase for certain JSX attributes
<button onClick={handleClick}>Click</button>

4. JavaScript Expressions Inside JSX
We can use JavaScript expressions inside JSX using curly braces {}.
Example
function App() {
    const name = "Roshini";
    const a = 10;
    const b = 20;

    return (
        <div>
            <h1>Hello, {name}</h1>
            <p>Sum: {a + b}</p>
            <p>Product: {a * b}</p>
        </div>
    );
}
Output:
Hello, Roshini
Sum: 30
Product: 200
Conditional Expressions
We can use the ternary operator inside JSX.
const age = 20;

return (
    <div>
        <p>{age >= 18 ? "Adult" : "Minor"}</p>
    </div>
);
Important: Curly braces inside JSX accept JavaScript expressions, not statements such as if, for, or while.

5. React Fragments
A Fragment allows us to group multiple JSX elements without adding an extra DOM element.
Example
function Welcome() {
    return (
        <>
            <h1>Welcome to React</h1>
            <p>Learning React fundamentals.</p>
        </>
    );
}
Here, <> and </> represent a React Fragment.
Why use Fragments?
Avoid unnecessary parent elements.
Keep the DOM structure clean.
Return multiple JSX elements from a component.

6. Component Composition
Component composition means combining smaller components to build a larger UI.
A component can render other components inside it.
Example
Header.jsx
function Header() {
    return <h1>My Website</h1>;
}

export default Header;
MainContent.jsx
function MainContent() {
    return <p>This is the main content.</p>;
}

export default MainContent;
Footer.jsx
function Footer() {
    return <p>This is the footer.</p>;
}

export default Footer;
App.jsx
import Header from "./Header";
import MainContent from "./MainContent";
import Footer from "./Footer";

function App() {
    return (
        <div>
            <Header />
            <MainContent />
            <Footer />
        </div>
    );
}

export default App;
Execution Flow
React starts rendering the App component.
App contains Header, MainContent, and Footer.
React renders each child component.
The final UI is displayed in the browser.

7. Component Reusability
One of the major advantages of React is component reusability.
We can create a component once and render it multiple times.
Example
StudentCard.jsx
function StudentCard() {
    return (
        <div>
            <h2>Name: Roshini</h2>
            <p>Department: CSE</p>
            <p>Year: II</p>
        </div>
    );
}

export default StudentCard;
App.jsx
import StudentCard from "./StudentCard";

function App() {
    return (
        <div>
            <StudentCard />
            <StudentCard />
            <StudentCard />
        </div>
    );
}

export default App;
The same component is rendered three times.
Observation: All three cards display the same information because the component currently contains fixed values.
We will learn how to pass different data to each component using Props in the next session.

8. React Project Structure
We created our React application using Vite.
react-app/
│
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   ├── Welcome.jsx
│   ├── Header.jsx
│   ├── MainContent.jsx
│   ├── Footer.jsx
│   └── StudentCard.jsx
│
├── package.json
├── package-lock.json
└── vite.config.js

File
Purpose
App.jsx
Main application component
main.jsx
Entry point that renders the React application
App.css
Styles specific to the App component
index.css
Global styles
package.json
Project dependencies and scripts

Running the React Application
Start the Vite development server using:
npm run dev
Open the local URL displayed in the terminal.
Vite supports HMR (Hot Module Replacement), which updates the application when we save code changes without requiring a full browser refresh.

9. Important Concepts – Quick Revision
Concept
Meaning
React
JavaScript library for building user interfaces
Component
Reusable piece of UI
JSX
HTML-like syntax inside JavaScript
Fragment
Groups JSX elements without adding an extra DOM element
Component composition
Combining smaller components to build larger UI
Reusability
Using the same component multiple times
HMR
Updates modules during development without a full page reload
Vite
Development tool used to set up and run our React application


Session 01 Completed – React Fundamentals 🚀
Topics covered:
Introduction to React
Functional components
JSX syntax and rules
JavaScript expressions inside JSX
Conditional expressions using ternary operators
React Fragments
Component composition
Component reusability
React project setup using Vite
Practical work completed:
Created a React application using Vite.
Created Welcome, Header, MainContent, and Footer components.
Created and reused the StudentCard component.
Combined components inside App.jsx.
Pushed the implementation to GitHub.
Next Session: Day 04 – Session 02: Props and Dynamic Data Rendering.






Day 04 – Session 02: React Fundamentals – Props and Dynamic Data Rendering
Session boundary: Understanding how components receive data from parent components and use it to render dynamic and reusable UI.

1. Why Do We Need Props?
Consider a StudentCard component that displays a student's name and department.
If the component contains hardcoded values, we cannot easily reuse it for different students.
Solution: Props allow us to pass different data to the same component.
2. What Are Props?
Props stands for properties.
Props are inputs passed from a parent component to a child component.
They allow components to display dynamic data.
Props are read-only inside the receiving component.
Example
function StudentCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.department}</p>
    </div>
  );
}

export default StudentCard;
Parent component:
<StudentCard name="Rose" department="CSE" />
<StudentCard name="Jivi" department="ECE" />
The same component displays different data based on the props received.
3. How Props Are Passed and Received
Parent component:
<StudentCard name="Rose" year={2} />
Child component:
function StudentCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.year}</p>
    </div>
  );
}

String values are passed using quotes.
Numbers and JavaScript expressions are passed using curly braces.
React passes the received props as an object to the component.
For the example above, the props object contains:
{
  name: "Rose",
  year: 2
}
4. Props Destructuring
Instead of accessing every value through props.name, we can destructure the props object.
function StudentCard({ name, department, year }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{department}</p>
      <p>{year}</p>
    </div>
  );
}
Benefits:
Cleaner and shorter code.
Easier to read.
Direct access to the required values.
Both props.name and { name } are valid ways to access props.
5. Passing Different Types of Data
Props can contain different JavaScript data types.
Strings
<StudentCard name="Rose" />
Numbers
<StudentCard year={2} />
Arrays
<ProfileCard skills={["HTML", "CSS", "React"]} />
Objects
<ProfileCard
  details={{ city: "Chennai", college: "SVCE" }}
/>
Functions
Functions can also be passed as props. This is useful when a child component needs to notify its parent about an action.
6. Rendering Arrays Using map()
When an array is passed through props, we can use JavaScript's map() method to generate JSX elements for each item.
Example:
function ProfileCard({ name, role, skills }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{role}</p>

      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default ProfileCard;
Parent component:
<ProfileCard
  name="Rose"
  role="Developer"
  skills={["HTML", "CSS", "JavaScript", "React"]}
/>
Execution flow:
Parent passes the skills array through props.
Child receives the array using destructuring.
map() iterates through the array.
Each iteration returns an <li> element.
React renders the resulting list.
Why Do We Need key?
When rendering a list of elements, React needs a key to identify each item among its siblings.
<li key={skill}>{skill}</li>

Keys should be unique among siblings.
They help React identify which items have changed, been added, or removed.
Avoid using array indexes as keys when list items can change order or be removed.
7. Props Are Read-Only
Props should not be modified by the child component.
For example, this is incorrect:
function StudentCard(props) {
  props.name = "New Name";
}
The child should use the values received from the parent rather than modifying them.
8. Props vs State
Props
State
Passed from parent to child
Managed inside a component
Read-only for the receiving component
Updated using state setter functions
Used to pass data between components
Used to manage changing component data
Changes when the parent provides new values
Changes when the component updates its state

State will be covered in the upcoming session.

Session 02 Completed – Props and Dynamic Data Rendering 🚀
Concepts covered:
Why props are needed
Passing and receiving props
Props object
Props destructuring
Different data types in props
Rendering arrays using map()
React list keys
Props are read-only
Difference between props and state
