
# Day 01 – JavaScript Arrays & Data Processing 🚀

> **Focus:** Understanding arrays, processing data, and applying `map()`, `filter()`, and `reduce()` to practical problems.

## 📚 Table of Contents

- [Session 01 – Array Fundamentals](#session-01--array-fundamentals)
- [Session 02 – Map, Filter & Reduce](#session-02--map-filter--reduce)
- [Session 03 – Product Data Processing](#session-03--product-data-processing)
- [Day 01 – Final Revision](#day-01--final-revision)

---

# Session 01 – Array Fundamentals

**In this session**
- [1. What is an Array?](#1-what-is-an-array)
- [2. Mutating Array Methods](#2-mutating-array-methods)
- [3. Non-Mutating Array Method – `slice()`](#3-non-mutating-array-method-slice)
- [4. Sorting Numbers](#4-sorting-numbers)


## 1. What is an Array?

An array stores multiple values in a single variable.

```javascript
const scores = [80, 90, 75, 95];
```

**Important points:**
- Array indexing starts at `0`.
- `scores.length` returns the number of elements.
- `scores[0]` accesses the first element.
- Arrays can contain objects, strings, numbers, and other values.

## 2. Mutating Array Methods

Mutating methods modify the original array.

| Method | Purpose |
|---|---|
| `push()` | Add an element at the end |
| `pop()` | Remove the last element |
| `unshift()` | Add an element at the beginning |
| `shift()` | Remove the first element |
| `splice()` | Add or remove elements at a specified position |
| `sort()` | Sort elements |
| `reverse()` | Reverse the array |

## 3. Non-Mutating Array Method – `slice()`

`slice()` extracts a portion of an array without changing the original.

```javascript
const numbers = [10, 20, 30, 40];

const result = numbers.slice(1, 3);

console.log(result); // [20, 30]
```

**Remember:** The ending index is excluded.

## 4. Sorting Numbers

JavaScript's default `sort()` compares values as strings.

```javascript
const numbers = [10, 2, 30];

numbers.sort((a, b) => a - b);
// [2, 10, 30]

numbers.sort((a, b) => b - a);
// [30, 10, 2]
```

| Comparator | Sorting order |
|---|---|
| `a - b` | Ascending |
| `b - a` | Descending |

> **Key takeaway:** Use a comparator when sorting numbers to get the correct numerical order.

---

# Session 02 – Map, Filter & Reduce

**In this session**
- [1. `map()`](#1-map)
- [2. `filter()`](#2-filter)
- [3. `reduce()`](#3-reduce)
- [4. Chaining Array Methods](#4-chaining-array-methods)
- [5. Choosing the Right Method](#5-choosing-the-right-method)


## 1. `map()`

Transforms every element and returns a new array.

```javascript
const numbers = [1, 2, 3];

const squares = numbers.map(number => number * number);

console.log(squares); // [1, 4, 9]
```

**Important points:**
- Returns a new array.
- Does not modify the original array.
- Usually returns the same number of elements as the original array.
- Use it when transforming data.

## 2. `filter()`

Selects elements that satisfy a condition.

```javascript
const numbers = [10, 20, 30, 40];

const result = numbers.filter(number => number >= 30);

console.log(result); // [30, 40]
```

**Important points:**
- Returns a new array.
- May contain fewer elements than the original array.
- Use it when selecting data based on a condition.

## 3. `reduce()`

Accumulates array elements into a single result.

```javascript
const numbers = [10, 20, 30];

const total = numbers.reduce((acc, item) => {
    return acc + item;
}, 0);

console.log(total); // 60
```

**Understanding the parameters:**

| Parameter | Meaning |
|---|---|
| `acc` | Accumulator that stores the accumulated result |
| `item` | Current array element |
| `0` | Initial accumulator value |

> **Tip:** Providing an initial accumulator value is strongly recommended.

## 4. Chaining Array Methods

We can combine array methods to process data in multiple steps.

```javascript
const numbers = [10, 20, 30, 40];

const result = numbers
    .filter(number => number >= 20)
    .map(number => number * 2);

console.log(result); // [40, 60, 80]
```

**Execution flow:**
1. `filter()` selects numbers greater than or equal to `20`.
2. `map()` multiplies each selected number by `2`.
3. The final result is a new array.

## 5. Choosing the Right Method

| Method | Purpose | Result |
|---|---|---|
| `map()` | Transform | Array |
| `filter()` | Select | Array |
| `reduce()` | Accumulate | Any value |

> **Quick memory trick:**
> - `map()` → Transform
> - `filter()` → Select
> - `reduce()` → Accumulate

---

# Session 03 – Product Data Processing

**In this session**
- [1. Working with an Array of Objects](#1-working-with-an-array-of-objects)
- [2. Filtering Products](#2-filtering-products)
- [3. Transforming Product Data](#3-transforming-product-data)
- [4. Calculating Total Price](#4-calculating-total-price)
- [5. Calculating Average](#5-calculating-average)
- [6. Finding Maximum or Minimum](#6-finding-maximum-or-minimum)
- [7. Common Mistakes](#7-common-mistakes)


## 1. Working with an Array of Objects

Arrays can store multiple objects. This is common when working with product lists, user records, orders, and API responses.

```javascript
const products = [
    { id: 1, name: "Laptop", price: 60000, category: "Electronics" },
    { id: 2, name: "Mouse", price: 800, category: "Electronics" },
    { id: 3, name: "Shoes", price: 2500, category: "Fashion" },
    { id: 4, name: "Keyboard", price: 1500, category: "Electronics" },
    { id: 5, name: "T-Shirt", price: 500, category: "Fashion" }
];
```

Each array element is an object containing product information.

## 2. Filtering Products

Use `filter()` to select products belonging to a particular category.

```javascript
const electronics = products.filter(
    product => product.category === "Electronics"
);
```

## 3. Transforming Product Data

Use `map()` to extract product names.

```javascript
const productNames = products.map(product => product.name);
```

## 4. Calculating Total Price

Use `reduce()` to calculate the total price of all products.

```javascript
const total = products.reduce(
    (acc, product) => acc + product.price,
    0
);
```

## 5. Calculating Average

```javascript
const average = total / products.length;
```

**Important:** When calculating the average of filtered products, divide by the filtered array's length.

## 6. Finding Maximum or Minimum

We can use `reduce()` to find the product with the highest price.

```javascript
const expensiveProduct = products.reduce((acc, item) => {
    return item.price > acc.price ? item : acc;
});
```

This returns the product with the highest price.

## 7. Common Mistakes

- Forgetting `return` inside block-bodied arrow functions.
- Comparing an object instead of its property.
- Using incorrect accumulator types.
- Hardcoding array length.
- Confusing `map()` and `filter()`.
- Forgetting that `sort()` modifies the original array.

---

# Day 01 – Final Revision

## Concepts Covered

- Array fundamentals and indexing.
- Mutating and non-mutating array methods.
- Sorting numbers using comparator functions.
- Transforming data with `map()`.
- Selecting data with `filter()`.
- Accumulating values with `reduce()`.
- Chaining array methods.
- Processing arrays of objects.
- Calculating sum, average, maximum, and minimum.

## Quick Revision Table

| Concept | Remember |
|---|---|
| Array index | Starts at `0` |
| `length` | Number of elements |
| `push()` | Adds to the end |
| `splice()` | Modifies the original array |
| `slice()` | Returns an extracted portion |
| `map()` | Transforms elements |
| `filter()` | Selects elements |
| `reduce()` | Accumulates values |
| `sort((a,b) => a-b)` | Numeric ascending order |

---

## ✅ Day 01 Completed

**Learning outcome:** Built a foundation in JavaScript arrays and learned to process practical datasets using array methods.

**Next:** Day 02 – JavaScript ES6+ Fundamentals.
