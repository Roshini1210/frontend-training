
# Day 04 – React Fundamentals ⚛️

> **Focus:** Building reusable UI components, understanding JSX, passing data through props, managing state, handling events, and working with forms in React.

## 📚 Table of Contents

- [Session 01 – Components, JSX & Composition](#session-01--components-jsx--composition)
- [Session 02 – Props and Dynamic Data Rendering](#session-02--props-and-dynamic-data-rendering)
- [Session 03 – React State and useState](#session-03--react-state-and-usestate)
- [Session 04 – Handling Forms and User Input](#session-04--handling-forms-and-user-input)
- [Day 04 – Final Revision](#day-04--final-revision)

---

# Session 01 – Components, JSX & Composition

**In this session**
- [1. Introduction to React](#1-introduction-to-react)
  - [What is a Component?](#what-is-a-component)
- [2. What is JSX?](#2-what-is-jsx)
- [3. JSX Rules](#3-jsx-rules)
  - [Rule 1: Return a Single Root Element](#rule-1-return-a-single-root-element)
  - [Rule 2: Close Every Tag](#rule-2-close-every-tag)
  - [Rule 3: Use `className` Instead of `class`](#rule-3-use-classname-instead-of-class)
  - [Rule 4: Use camelCase for Certain JSX Attributes](#rule-4-use-camelcase-for-certain-jsx-attributes)
- [4. JavaScript Expressions Inside JSX](#4-javascript-expressions-inside-jsx)
  - [Example](#example)
  - [Conditional Expressions](#conditional-expressions)
- [5. React Fragments](#5-react-fragments)
- [6. Component Composition](#6-component-composition)
  - [Header.jsx](#headerjsx)
  - [MainContent.jsx](#maincontentjsx)
  - [Footer.jsx](#footerjsx)
  - [App.jsx](#appjsx)
  - [Execution Flow](#execution-flow)
- [7. Component Reusability](#7-component-reusability)
  - [StudentCard.jsx](#studentcardjsx)
  - [App.jsx](#appjsx)
- [8. React Project Structure](#8-react-project-structure)
  - [Running the React Application](#running-the-react-application)
- [9. Important Concepts – Quick Revision](#9-important-concepts-quick-revision)
  - [Practical Work Completed](#practical-work-completed)


## 1. Introduction to React

React is a JavaScript library used for building user interfaces.

It follows a **component-based architecture**, where the UI is divided into smaller, reusable pieces called components.

### What is a Component?

A component is an independent and reusable piece of UI.

In React, a function component is a JavaScript function that returns JSX.

```jsx
function Welcome() {
    return <h1>Welcome to React!</h1>;
}

export default Welcome;
```

**Important:**
- Component names must start with an uppercase letter.
- Components can be reused.
- A component can contain other components.
- Components return JSX to describe the UI.

## 2. What is JSX?

JSX stands for **JavaScript XML**.

It allows us to write HTML-like syntax inside JavaScript.

```jsx
function App() {
    return <h1>Hello React!</h1>;
}
```

JSX is transformed by the build tooling into JavaScript instructions that React uses to create the UI.

## 3. JSX Rules

### Rule 1: Return a Single Root Element

Incorrect:

```jsx
return (
    <h1>Hello</h1>
    <p>Welcome</p>
);
```

Correct:

```jsx
return (
    <div>
        <h1>Hello</h1>
        <p>Welcome</p>
    </div>
);
```

### Rule 2: Close Every Tag

```jsx
<img src="image.png" />
<input type="text" />
```

### Rule 3: Use `className` Instead of `class`

```jsx
<h1 className="heading">Hello</h1>
```

### Rule 4: Use camelCase for Certain JSX Attributes

```jsx
<button onClick={handleClick}>Click</button>
```

## 4. JavaScript Expressions Inside JSX

We can use JavaScript expressions inside JSX using curly braces `{}`.

### Example

```jsx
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
```

**Output:**

```text
Hello, Roshini
Sum: 30
Product: 200
```

### Conditional Expressions

We can use the ternary operator inside JSX.

```jsx
const age = 20;

return (
    <div>
        <p>{age >= 18 ? "Adult" : "Minor"}</p>
    </div>
);
```

> **Important:** Curly braces inside JSX accept JavaScript expressions, not statements such as `if`, `for`, or `while`.

## 5. React Fragments

A Fragment allows us to group multiple JSX elements without adding an extra DOM element.

```jsx
function Welcome() {
    return (
        <>
            <h1>Welcome to React</h1>
            <p>Learning React fundamentals.</p>
        </>
    );
}
```

Here, `<>` and `</>` represent a React Fragment.

**Why use Fragments?**
- Avoid unnecessary parent elements.
- Keep the DOM structure clean.
- Return multiple JSX elements from a component.

## 6. Component Composition

Component composition means combining smaller components to build a larger UI.

A component can render other components inside it.

### Header.jsx

```jsx
function Header() {
    return <h1>My Website</h1>;
}

export default Header;
```

### MainContent.jsx

```jsx
function MainContent() {
    return <p>This is the main content.</p>;
}

export default MainContent;
```

### Footer.jsx

```jsx
function Footer() {
    return <p>This is the footer.</p>;
}

export default Footer;
```

### App.jsx

```jsx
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
```

### Execution Flow

1. React starts rendering the `App` component.
2. `App` contains `Header`, `MainContent`, and `Footer`.
3. React renders each child component.
4. The final UI is displayed in the browser.

## 7. Component Reusability

One of the major advantages of React is component reusability.

We can create a component once and render it multiple times.

### StudentCard.jsx

```jsx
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
```

### App.jsx

```jsx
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
```

The same component is rendered three times.

**Observation:** All three cards display the same information because the component currently contains fixed values.

We will learn how to pass different data to each component using Props in the next session.

## 8. React Project Structure

We created our React application using Vite.

```text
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
```

| File | Purpose |
|---|---|
| `App.jsx` | Main application component |
| `main.jsx` | Entry point that renders the React application |
| `App.css` | Styles specific to the App component |
| `index.css` | Global styles |
| `package.json` | Project dependencies and scripts |

### Running the React Application

Start the Vite development server using:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

Vite supports HMR (Hot Module Replacement), which updates the application when we save code changes without requiring a full browser refresh.

## 9. Important Concepts – Quick Revision

| Concept | Meaning |
|---|---|
| React | JavaScript library for building user interfaces |
| Component | Reusable piece of UI |
| JSX | HTML-like syntax inside JavaScript |
| Fragment | Groups JSX elements without adding an extra DOM element |
| Component composition | Combining smaller components to build larger UI |
| Reusability | Using the same component multiple times |
| HMR | Updates modules during development without a full page reload |
| Vite | Development tool used to set up and run our React application |

### Practical Work Completed

- Created a React application using Vite.
- Created `Welcome`, `Header`, `MainContent`, and `Footer` components.
- Created and reused the `StudentCard` component.
- Combined components inside `App.jsx`.
- Pushed the implementation to GitHub.

---

# Session 02 – Props and Dynamic Data Rendering

**In this session**
- [1. Why Do We Need Props?](#1-why-do-we-need-props)
- [2. What Are Props?](#2-what-are-props)
  - [Example](#example)
  - [Parent Component](#parent-component)
- [3. How Props Are Passed and Received](#3-how-props-are-passed-and-received)
  - [Parent Component](#parent-component)
  - [Child Component](#child-component)
- [4. Props Destructuring](#4-props-destructuring)
- [5. Passing Different Types of Data](#5-passing-different-types-of-data)
  - [Strings](#strings)
  - [Numbers](#numbers)
  - [Arrays](#arrays)
  - [Objects](#objects)
  - [Functions](#functions)
- [6. Rendering Arrays Using `map()`](#6-rendering-arrays-using-map)
  - [Example](#example)
  - [Parent Component](#parent-component)
  - [Execution Flow](#execution-flow)
  - [Why Do We Need `key`?](#why-do-we-need-key)
- [7. Props Are Read-Only](#7-props-are-read-only)
- [8. Props vs State](#8-props-vs-state)
  - [Practical Work Completed](#practical-work-completed)


## 1. Why Do We Need Props?

Consider a `StudentCard` component that displays a student's name and department.

If the component contains hardcoded values, we cannot easily reuse it for different students.

**Solution:** Props allow us to pass different data to the same component.

## 2. What Are Props?

Props stands for **properties**.

Props are inputs passed from a parent component to a child component.

They:
- Allow components to display dynamic data.
- Are read-only inside the receiving component.
- Help make components reusable.

### Example

```jsx
function StudentCard(props) {
    return (
        <div>
            <h2>{props.name}</h2>
            <p>{props.department}</p>
        </div>
    );
}

export default StudentCard;
```

### Parent Component

```jsx
<StudentCard name="Rose" department="CSE" />
<StudentCard name="Jivi" department="ECE" />
```

The same component displays different data based on the props received.

## 3. How Props Are Passed and Received

### Parent Component

```jsx
<StudentCard name="Rose" year={2} />
```

### Child Component

```jsx
function StudentCard(props) {
    return (
        <div>
            <h2>{props.name}</h2>
            <p>{props.year}</p>
        </div>
    );
}
```

**Important points:**
- String values are passed using quotes.
- Numbers and JavaScript expressions are passed using curly braces.
- React passes the received props as an object to the component.

For the example above, the props object contains:

```javascript
{
    name: "Rose",
    year: 2
}
```

## 4. Props Destructuring

Instead of accessing every value through `props.name`, we can destructure the props object.

```jsx
function StudentCard({ name, department, year }) {
    return (
        <div>
            <h2>{name}</h2>
            <p>{department}</p>
            <p>{year}</p>
        </div>
    );
}
```

**Benefits:**
- Cleaner and shorter code.
- Easier to read.
- Direct access to the required values.

Both `props.name` and `{ name }` are valid ways to access props.

## 5. Passing Different Types of Data

Props can contain different JavaScript data types.

### Strings

```jsx
<StudentCard name="Rose" />
```

### Numbers

```jsx
<StudentCard year={2} />
```

### Arrays

```jsx
<ProfileCard skills={["HTML", "CSS", "React"]} />
```

### Objects

```jsx
<ProfileCard
    details={{ city: "Chennai", college: "SVCE" }}
/>
```

### Functions

Functions can also be passed as props.

This is useful when a child component needs to notify its parent about an action.

## 6. Rendering Arrays Using `map()`

When an array is passed through props, we can use JavaScript's `map()` method to generate JSX elements for each item.

### Example

```jsx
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
```

### Parent Component

```jsx
<ProfileCard
    name="Rose"
    role="Developer"
    skills={["HTML", "CSS", "JavaScript", "React"]}
/>
```

### Execution Flow

1. Parent passes the skills array through props.
2. Child receives the array using destructuring.
3. `map()` iterates through the array.
4. Each iteration returns an `<li>` element.
5. React renders the resulting list.

### Why Do We Need `key`?

When rendering a list of elements, React needs a key to identify each item among its siblings.

```jsx
<li key={skill}>{skill}</li>
```

- Keys should be unique among siblings.
- They help React identify which items have changed, been added, or removed.
- Avoid using array indexes as keys when list items can change order or be removed.

## 7. Props Are Read-Only

Props should not be modified by the child component.

For example, this is incorrect:

```jsx
function StudentCard(props) {
    props.name = "New Name";
}
```

The child should use the values received from the parent rather than modifying them.

## 8. Props vs State

| Props | State |
|---|---|
| Passed from parent to child | Managed inside a component |
| Read-only for the receiving component | Updated using state setter functions |
| Used to pass data between components | Used to manage changing component data |
| Changes when the parent provides new values | Changes when the component updates its state |

State will be covered in the upcoming session.

### Practical Work Completed

- Implemented props in `StudentCard`.
- Passed different student details from the parent.
- Practiced props destructuring.
- Passed arrays and rendered their values using `map()`.
- Implemented the `ProfileCard` mini challenge.

---

# Session 03 – React State and useState

**In this session**
- [1. Why Do We Need State?](#1-why-do-we-need-state)
- [2. What is React State?](#2-what-is-react-state)
- [3. The `useState()` Hook](#3-the-usestate-hook)
  - [Syntax](#syntax)
  - [Example](#example)
- [4. State Update and Re-rendering](#4-state-update-and-re-rendering)
- [5. State vs Normal Variables](#5-state-vs-normal-variables)
- [6. Handling Events with State](#6-handling-events-with-state)
  - [Example](#example)
- [7. Functional State Updates](#7-functional-state-updates)
- [8. Toggle Functionality](#8-toggle-functionality)
  - [Example](#example)
  - [Understanding the Toggle](#understanding-the-toggle)
  - [Conditional Rendering Using Ternary](#conditional-rendering-using-ternary)
  - [Conditional Rendering Using Logical AND](#conditional-rendering-using-logical-and)
  - [Ternary vs Logical AND](#ternary-vs-logical-and)
- [9. Important Rules of `useState`](#9-important-rules-of-usestate)
  - [Practical Exercises Completed](#practical-exercises-completed)


## 1. Why Do We Need State?

A normal JavaScript variable can store data, but changing it does not automatically update the React UI.

React needs a way to track changing data and re-render the component when that data changes.

**Solution:** React State.

## 2. What is React State?

State is component-managed data that can change over time.

When state is updated using its setter function, React schedules a re-render so the UI can reflect the updated state.

## 3. The `useState()` Hook

`useState()` is a React Hook used to add state to function components.

### Syntax

```jsx
const [state, setState] = useState(initialValue);
```

- `state` → Current state value.
- `setState` → Function used to update state.
- `initialValue` → Initial state value.

### Example

```jsx
import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>{count}</h2>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}
```

## 4. State Update and Re-rendering

When a state setter is called:

1. React receives the new state value.
2. React schedules a re-render.
3. The component function executes again.
4. JSX is evaluated using the updated state.
5. React updates the UI as needed.

## 5. State vs Normal Variables

Consider a normal variable:

```jsx
function Counter() {
    let count = 0;

    function increment() {
        count++;
        console.log(count);
    }

    return (
        <div>
            <h2>{count}</h2>
            <button onClick={increment}>Increment</button>
        </div>
    );
}
```

The console value changes, but the displayed count remains zero because changing a normal variable doesn't trigger a React re-render.

## 6. Handling Events with State

React event handlers allow components to respond to user actions.

### Example

```jsx
import { useState } from "react";

function App() {
    const [message, setMessage] = useState("Hello");

    return (
        <div>
            <h2>{message}</h2>

            <button onClick={() => setMessage("Welcome Rose!")}>
                Change Message
            </button>
        </div>
    );
}
```

- `onClick` handles the button click.
- The setter updates the message.
- React re-renders the component with the updated message.

**Important:** Pass a function to `onClick`.

**Correct:**

```jsx
onClick={() => setMessage("Welcome!")}
```

**Incorrect:**

```jsx
onClick={setMessage("Welcome!")}
```

The incorrect version calls the setter immediately during rendering.

## 7. Functional State Updates

When the next state depends on the previous state, we can use a functional update.

```jsx
setCount(previousCount => previousCount + 1);
```

Here:
- `previousCount` represents the previous state value.
- The function calculates and returns the next value.

This is useful when multiple state updates are queued or when the next value depends on the previous one.

## 8. Toggle Functionality

A toggle switches between two states, commonly `true` and `false`.

### Example

```jsx
import { useState } from "react";

function Toggle() {
    const [isVisible, setIsVisible] = useState(true);

    function handleOnClick() {
        setIsVisible(previous => !previous);
    }

    return (
        <div>
            <button onClick={handleOnClick}>
                {isVisible ? "Hide" : "Show"}
            </button>

            {isVisible && <p>Hello everyone!</p>}
        </div>
    );
}

export default Toggle;
```

### Understanding the Toggle

- `true` means visible.
- `false` means hidden.
- `!` is the logical NOT operator.
- `!true` returns `false`.
- `!false` returns `true`.

### Conditional Rendering Using Ternary

```jsx
{isVisible ? "Visible" : "Hidden"}
```

The ternary operator chooses between two expressions based on a condition.

### Conditional Rendering Using Logical AND

```jsx
{isVisible && <p>Hello everyone!</p>}
```

- If `isVisible` is true, the paragraph is rendered.
- If `isVisible` is false, the paragraph is not rendered.

### Ternary vs Logical AND

| Ternary (`? :`) | Logical AND (`&&`) |
|---|---|
| Chooses between two expressions | Renders content only when the condition is true |
| Has true and false branches | Has one conditional rendering branch |

## 9. Important Rules of `useState`

Never update state directly.

**Incorrect:**

```jsx
count = count + 1;
```

**Correct:**

```jsx
setCount(count + 1);
```

Other important rules:
- State updates may be batched by React. Don't assume the UI updates immediately after calling a setter.
- Use functional updates when the next state depends on the previous state.
- Hooks must be called at the top level of a component or custom Hook, not inside loops, conditions, or nested functions.

### Practical Exercises Completed

- Counter with Increment and Decrement.
- Reset functionality.
- Dynamic message updates.
- Toggle visibility.
- Conditional rendering.

---

# Session 04 – Handling Forms and User Input

**In this session**
- [1. HTML Forms in React](#1-html-forms-in-react)
  - [Common HTML Form Elements](#common-html-form-elements)
  - [Example](#example)
- [2. Handling Input Changes – `onChange`](#2-handling-input-changes-onchange)
  - [Understanding the Event Object](#understanding-the-event-object)
- [3. Controlled Components](#3-controlled-components)
  - [Example](#example)
  - [Execution Flow](#execution-flow)
- [4. Handling Multiple Input Fields](#4-handling-multiple-input-fields)
  - [Approach 1: Separate State Variables](#approach-1-separate-state-variables)
  - [Approach 2: Single State Object](#approach-2-single-state-object)
  - [Understanding the Syntax](#understanding-the-syntax)
- [5. Submitting Forms – `onSubmit`](#5-submitting-forms-onsubmit)
  - [Understanding `preventDefault()`](#understanding-preventdefault)
- [6. Controlled vs Uncontrolled Inputs](#6-controlled-vs-uncontrolled-inputs)
  - [Controlled Input](#controlled-input)
  - [Uncontrolled Input](#uncontrolled-input)
- [7. Rendering Lists Using `map()`](#7-rendering-lists-using-map)
  - [Arrow Function Return Behavior](#arrow-function-return-behavior)
- [8. Array Methods – `map()`, `filter()`, `reduce()`](#8-array-methods-map-filter-reduce)
  - [Example – Removing a Student](#example-removing-a-student)
- [9. Complete Student Registration Form – Practical Implementation](#9-complete-student-registration-form-practical-implementation)
  - [State Initialization](#state-initialization)
  - [Handling Input Changes](#handling-input-changes)
  - [Handling Form Submission](#handling-form-submission)
  - [Displaying All Registered Students](#displaying-all-registered-students)
  - [Execution Flow](#execution-flow)
  - [Practical Work Completed](#practical-work-completed)


## 1. HTML Forms in React

Forms collect information from users.

### Common HTML Form Elements

| Element | Purpose |
|---|---|
| `<form>` | Groups form controls |
| `<label>` | Describes an input field |
| `<input>` | Accepts user input |
| `<button>` | Performs an action |

### Example

```jsx
<form>
    <label htmlFor="name">Name:</label>
    <input type="text" id="name" name="name" />

    <button type="submit">Register</button>
</form>
```

**Important:**
- `htmlFor` connects a label to an input's `id`.
- `name` identifies the input field when handling form data.
- `type="submit"` submits the form.

## 2. Handling Input Changes – `onChange`

React uses the `onChange` event to detect changes in input fields.

```jsx
function handleChange(e) {
    console.log(e.target.value);
}

<input type="text" onChange={handleChange} />
```

### Understanding the Event Object

| Expression | Meaning |
|---|---|
| `e` | Event object received by the handler |
| `e.target` | The element that triggered the event |
| `e.target.value` | Current value entered in the input |

React automatically passes the event object to the callback.

```jsx
onChange={handleChange}
```

Conceptually, React calls it like:

```jsx
onChange={(event) => handleChange(event)}
```

> **Important:** Passing a function reference is different from calling the function immediately.

## 3. Controlled Components

A controlled input is an input whose displayed value is controlled by React state.

It uses two important attributes:

- `value` – Gets the current value from state.
- `onChange` – Updates state when the user types.

### Example

```jsx
const [name, setName] = useState("");

function handleChange(e) {
    setName(e.target.value);
}

<input
    type="text"
    value={name}
    onChange={handleChange}
/>
```

### Execution Flow

1. User types something.
2. `onChange` is triggered.
3. Event handler reads `e.target.value`.
4. State is updated using `setName()`.
5. React re-renders the component.
6. The input displays the updated state value.

## 4. Handling Multiple Input Fields

There are two common approaches.

### Approach 1: Separate State Variables

```jsx
const [name, setName] = useState("");
const [email, setEmail] = useState("");

function handleNameChange(e) {
    setName(e.target.value);
}

function handleEmailChange(e) {
    setEmail(e.target.value);
}
```

This is straightforward but requires separate state variables and handlers.

### Approach 2: Single State Object

Multiple fields can be maintained inside one object.

```jsx
const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: ""
});
```

A single handler can update different fields.

```jsx
function handleChange(e) {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    });
}
```

### Understanding the Syntax

**Spread operator:**

```jsx
...formData
```

Copies the existing properties so that other fields are preserved.

**Computed property name:**

```jsx
[e.target.name]: e.target.value
```

Uses the input's `name` attribute as the property to update.

For example, if the user types in the email input:

```jsx
name="email"
```

React updates the `email` property without replacing the other properties.

> **Important:** Every input must have the correct `name` attribute.

## 5. Submitting Forms – `onSubmit`

The `onSubmit` event handles form submission.

```jsx
function handleSubmit(e) {
    e.preventDefault();
    console.log("Form submitted!");
}

<form onSubmit={handleSubmit}>
    <input type="text" />
    <button type="submit">Register</button>
</form>
```

A form can be submitted by:
- Clicking the submit button.
- Pressing Enter in an appropriate input field.

### Understanding `preventDefault()`

By default, HTML form submission can cause the browser to navigate or reload the page.

```jsx
e.preventDefault();
```

This prevents the browser's default submission behavior so React can handle the form data.

> **Remember:** `preventDefault()` does not send data to a backend. We must implement that separately.

## 6. Controlled vs Uncontrolled Inputs

### Controlled Input

```jsx
<input
    value={name}
    onChange={(e) => setName(e.target.value)}
/>
```

React state controls the displayed input value.

### Uncontrolled Input

```jsx
<input type="text" />
```

The browser maintains the input value instead of React state.

An uncontrolled input can still trigger an event handler, but React state does not control its displayed value.

## 7. Rendering Lists Using `map()`

When displaying multiple records, React commonly uses JavaScript's `map()` method.

```jsx
{students.map((student, index) => (
    <div key={index}>
        <h2>{student.name}</h2>
    </div>
))}
```

- `map()` processes every array element.
- `student` represents the current array element.
- `index` represents its position.
- `key` helps React identify elements in a list.

### Arrow Function Return Behavior

**Implicit return:**

```jsx
students.map(student => (
    <h2>{student.name}</h2>
))
```

**Explicit return:**

```jsx
students.map(student => {
    return (
        <h2>{student.name}</h2>
    );
})
```

When using curly braces `{}` in an arrow function, an explicit `return` is required.

## 8. Array Methods – `map()`, `filter()`, `reduce()`

| Method | Purpose |
|---|---|
| `map()` | Transforms every element |
| `filter()` | Selects elements that satisfy a condition |
| `reduce()` | Combines elements into a single result |

### Example – Removing a Student

```jsx
setStudents(prevStudents =>
    prevStudents.filter(student => student.id !== id)
);
```

This creates a new array without the student whose ID matches the selected ID.

## 9. Complete Student Registration Form – Practical Implementation

The mini challenge combined the concepts from this session.

### State Initialization

```jsx
const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    department: "",
    yearOfStudy: ""
});

const [students, setStudents] = useState([]);
```

### Handling Input Changes

```jsx
function handleChange(e) {
    setNewStudent({
        ...newStudent,
        [e.target.name]: e.target.value
    });
}
```

### Handling Form Submission

```jsx
function handleSubmit(e) {
    e.preventDefault();

    setStudents(prevStudents => [
        ...prevStudents,
        newStudent
    ]);

    setNewStudent({
        name: "",
        email: "",
        department: "",
        yearOfStudy: ""
    });
}
```

### Displaying All Registered Students

```jsx
{students.map((stud, index) => (
    <div key={index}>
        <h2>Name: {stud.name}</h2>
        <h2>Email: {stud.email}</h2>
        <h2>Department: {stud.department}</h2>
        <h2>Year: {stud.yearOfStudy}</h2>
    </div>
))}
```

### Execution Flow

1. User enters student details.
2. `onChange` updates the form state.
3. User submits the form.
4. `preventDefault()` prevents the browser reload.
5. The student is added to the students array.
6. The form is reset.
7. `map()` displays all registered students.

### Practical Work Completed

- Implemented controlled inputs.
- Practiced separate state variables and a single state object.
- Implemented form submission using `onSubmit`.
- Used `preventDefault()`.
- Built a student registration form.
- Stored multiple student records in an array.
- Reset the form after submission.
- Displayed all registered students using `map()`.

---

# Day 04 – Final Revision

## Concepts Covered

| Session | Topics |
|---|---|
| Session 01 | React introduction, components, JSX, fragments, composition, Vite |
| Session 02 | Props, destructuring, dynamic data, arrays, React keys |
| Session 03 | State, `useState()`, event handling, functional updates, conditional rendering |
| Session 04 | Forms, controlled inputs, `onChange`, `onSubmit`, `preventDefault()`, list rendering |

## Quick Revision – Important Terms

| Concept | Remember |
|---|---|
| Component | Reusable piece of UI |
| JSX | HTML-like syntax in JavaScript |
| Fragment | Groups JSX without extra DOM nodes |
| Props | Data passed from parent to child |
| State | Component-managed changing data |
| `useState()` | Hook for managing state |
| Setter function | Updates state and schedules rendering |
| Controlled input | Input value controlled by React state |
| `onChange` | Handles input changes |
| `onSubmit` | Handles form submission |
| `preventDefault()` | Prevents browser's default behavior |
| `map()` | Renders lists from arrays |
| `key` | Helps React identify list elements |

## Practical Work Completed

- Created a React application using Vite.
- Built reusable components.
- Passed dynamic data using props.
- Managed component state using `useState()`.
- Implemented counter and toggle components.
- Built controlled forms.
- Implemented a student registration form.
- Rendered multiple student records dynamically.

---

## ✅ Day 04 – Four Sessions Completed

**Learning outcome:** Built a foundation in React components, JSX, props, state, event handling, and form management.

**Next:** Day 04 – Session 05: Component Communication using Props and Callback Functions.
