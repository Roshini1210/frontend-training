FRONTEND TRAINING — DAY 01
JAVASCRIPT ARRAYS & DATA PROCESSING

SESSION 01 — ARRAY FUNDAMENTALS
1. What is an Array?
An array stores multiple values in a single variable.
const scores = [80, 90, 75, 95];

Index starts at 0.
scores.length returns the number of elements.
scores[0] accesses the first element.
Arrays can contain objects, strings, numbers, and other values.
2. Mutating Array Methods
These methods modify the original array.
Method
Purpose
push()
Add element at end
pop()
Remove last element
unshift()
Add element at beginning
shift()
Remove first element
splice()
Add/remove elements at a specified position
sort()
Sort elements
reverse()
Reverse the array

3. Non-mutating Array Method
slice() extracts a portion of an array without changing the original.
const numbers = [10, 20, 30, 40];
const result = numbers.slice(1, 3);

console.log(result); // [20, 30]
The ending index is excluded.
4. Sorting Numbers
JavaScript's default sort() compares values as strings.
const numbers = [10, 2, 30];

numbers.sort((a, b) => a - b);
// [2, 10, 30]

numbers.sort((a, b) => b - a);
// [30, 10, 2]

a - b → ascending
b - a → descending

SESSION 02 — MAP, FILTER & REDUCE
1. map()
Transforms every element and returns a new array.
const numbers = [1, 2, 3];

const squares = numbers.map(number => number * number);
// [1, 4, 9]

Same number of elements as the original array.
Does not modify the original array.
Use it when transforming data.
2. filter()
Selects elements that satisfy a condition.
const numbers = [10, 20, 30, 40];

const result = numbers.filter(number => number >= 30);
// [30, 40]

Returns a new array.
May contain fewer elements.
Use it when selecting data.
3. reduce()
Accumulates array elements into a single result.
const numbers = [10, 20, 30];

const total = numbers.reduce((acc, item) => {
    return acc + item;
}, 0);

// 60

acc → accumulator
item → current element
0 → initial accumulator value
The initial value is strongly recommended.
4. Chaining Array Methods
const numbers = [10, 20, 30, 40];

const result = numbers
    .filter(number => number >= 20)
    .map(number => number * 2);

// [40, 60, 80]
filter() selects values, and map() transforms them.
5. Choosing the Right Method
Method
Purpose
Result
map()
Transform
Array
filter()
Select
Array
reduce()
Accumulate
Any value


SESSION 03 — PRODUCT DATA PROCESSING
1. Working with Object Arrays
const products = [
    { id: 1, name: "Laptop", price: 60000, category: "Electronics" },
    { id: 2, name: "Mouse", price: 800, category: "Electronics" },
    { id: 3, name: "Shoes", price: 2500, category: "Fashion" },
    { id: 4, name: "Keyboard", price: 1500, category: "Electronics" },
    { id: 5, name: "T-Shirt", price: 500, category: "Fashion" }
];
2. Filtering Products
const electronics = products.filter(
    product => product.category === "Electronics"
);
3. Transforming Product Data
const productNames = products.map(product => product.name);
4. Calculating Total Price
const total = products.reduce(
    (acc, product) => acc + product.price,
    0
);
5. Calculating Average
const average = total / products.length;
For an average of filtered products, divide by the filtered array's length.
6. Finding Maximum or Minimum
const expensiveProduct = products.reduce((acc, item) => {
    return item.price > acc.price ? item : acc;
});
This returns the product with the highest price.
7. Common Mistakes
Forgetting return inside block-bodied arrow functions.
Comparing an object instead of its property.
Using incorrect accumulator types.
Hardcoding array length.
Confusing map() and filter().
Forgetting that sort() modifies the original array.
DAY 01 — STATUS
Completed ✅
