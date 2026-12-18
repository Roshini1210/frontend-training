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
The console value changes, but the displayed count remains zero because changing a normal variable doesn't trigger a React re-render.
6. Handling Events with State
React event handlers allow components to respond to user actions.
Example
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

onClick handles the button click.
The setter updates the message.
React re-renders the component with the updated message.
Important: Pass a function to onClick.
Correct:
onClick={() => setMessage("Welcome!")}
Incorrect:
onClick={setMessage("Welcome!")}
The incorrect version calls the setter immediately during rendering.
7. Functional State Updates
When the next state depends on the previous state, we can use a functional update.
setCount(previousCount => previousCount + 1);
Here:
previousCount represents the previous state value.
The function calculates and returns the next value.
This is useful when multiple state updates are queued or when the next value depends on the previous one.
8. Toggle Functionality
A toggle switches between two states, commonly true and false.
Example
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
Understanding the Toggle
true means visible.
false means hidden.
! is the logical NOT operator.
!true returns false.
!false returns true.
Conditional Rendering Using Ternary
{isVisible ? "Visible" : "Hidden"}
The ternary operator chooses between two expressions based on a condition.
Conditional Rendering Using Logical AND
{isVisible && <p>Hello everyone!</p>}

If isVisible is true, the paragraph is rendered.
If isVisible is false, the paragraph is not rendered.
Difference:
Ternary (? :)
Logical AND (&&)
Chooses between two expressions
Renders content only when the condition is true
Has true and false branches
Has one conditional rendering branch

9. Important Rules of useState
Never update state directly.
Incorrect:
count = count + 1;
Correct:
setCount(count + 1);

State updates may be batched by React. Don't assume the UI updates immediately after calling a setter.
Use functional updates when the next state depends on the previous state.
Hooks must be called at the top level of a component or custom Hook, not inside loops, conditions, or nested functions.

Session 03 Completed – React State and useState 🚀
Concepts covered:
Why state is needed
What is React State?
useState Hook and its syntax
State updates and re-rendering
State vs normal variables
Event handling with state
Functional state updates
Boolean state and toggle functionality
Conditional rendering using ternary and logical AND
Practical exercises completed:
Counter with Increment and Decrement
Reset functionality
Dynamic message updates
Toggle visibility
Conditional rendering



Day 04 – Session 04: Handling Forms and User Input in React

1. HTML Forms in React
Forms collect information from users.
Common HTML form elements:
<form> – Groups form controls.
<label> – Describes an input field.
<input> – Accepts user input.
<button> – Performs an action.
Example
<form>
  <label htmlFor="name">Name:</label>
  <input type="text" id="name" name="name" />

  <button type="submit">Register</button>
</form>
Important:
htmlFor connects a label to an input's id.
name identifies the input field when handling form data.
type="submit" submits the form.
2. Handling Input Changes – onChange
React uses the onChange event to detect changes in input fields.
function handleChange(e) {
  console.log(e.target.value);
}

<input type="text" onChange={handleChange} />
Understanding the event object
e – Event object received by the handler.
e.target – The element that triggered the event.
e.target.value – Current value entered in the input.
React automatically passes the event object to the callback.
onChange={handleChange}
Conceptually, React calls it like:
onChange={(event) => handleChange(event)}
Important: Passing a function reference is different from calling the function immediately.
3. Controlled Components
A controlled input is an input whose displayed value is controlled by React state.
It uses two important attributes:
value – Gets the current value from state.
onChange – Updates state when the user types.
Example
const [name, setName] = useState("");

function handleChange(e) {
  setName(e.target.value);
}

<input
  type="text"
  value={name}
  onChange={handleChange}
/>
Execution flow
User types something.
onChange is triggered.
Event handler reads e.target.value.
State is updated using setName().
React re-renders the component.
The input displays the updated state value.
4. Handling Multiple Input Fields
There are two common approaches.
Approach 1: Separate state variables
const [name, setName] = useState("");
const [email, setEmail] = useState("");

function handleNameChange(e) {
  setName(e.target.value);
}

function handleEmailChange(e) {
  setEmail(e.target.value);
}
This is straightforward but requires separate state variables and handlers.
Approach 2: Single state object
Multiple fields can be maintained inside one object.
const [formData, setFormData] = useState({
  name: "",
  email: "",
  department: ""
});
A single handler can update different fields.
function handleChange(e) {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
}
Understanding the syntax
Spread operator:
...formData
Copies the existing properties so that other fields are preserved.
Computed property name:
[e.target.name]: e.target.value
Uses the input's name attribute as the property to update.
For example, if the user types in the email input:
name="email"
React updates the email property without replacing the other properties.
Important: Every input must have the correct name attribute.
5. Submitting Forms – onSubmit
The onSubmit event handles form submission.
function handleSubmit(e) {
  e.preventDefault();
  console.log("Form submitted!");
}

<form onSubmit={handleSubmit}>
  <input type="text" />
  <button type="submit">Register</button>
</form>
A form can be submitted by:
Clicking the submit button.
Pressing Enter in an appropriate input field.
Understanding preventDefault()
By default, HTML form submission can cause the browser to navigate or reload the page.
e.preventDefault();
This prevents the browser's default submission behavior so React can handle the form data.
Remember: preventDefault() does not send data to a backend. We must implement that separately.
6. Controlled vs Uncontrolled Inputs
Controlled input
<input
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
React state controls the displayed input value.
Uncontrolled input
<input type="text" />
The browser maintains the input value instead of React state.
An uncontrolled input can still trigger an event handler, but React state does not control its displayed value.
7. Rendering Lists Using map()
When displaying multiple records, React commonly uses JavaScript's map() method.
{students.map((student, index) => (
  <div key={index}>
    <h2>{student.name}</h2>
  </div>
))}

map() processes every array element.
student represents the current array element.
index represents its position.
key helps React identify elements in a list.
Arrow function return behavior
Implicit return:
students.map(student => (
  <h2>{student.name}</h2>
))
Explicit return:
students.map(student => {
  return (
    <h2>{student.name}</h2>
  );
})
When using curly braces {} in an arrow function, an explicit return is required.
8. Array Methods – map(), filter(), reduce()
Method
Purpose
map()
Transforms every element
filter()
Selects elements that satisfy a condition
reduce()
Combines elements into a single result

Example: Removing a student
setStudents(prevStudents =>
  prevStudents.filter(student => student.id !== id)
);
This creates a new array without the student whose ID matches the selected ID.
9. Complete Student Registration Form – Practical Implementation
The mini challenge combined the concepts from this session.
State initialization
const [newStudent, setNewStudent] = useState({
  name: "",
  email: "",
  department: "",
  yearOfStudy: ""
});

const [students, setStudents] = useState([]);
Handling input changes
function handleChange(e) {
  setNewStudent({
    ...newStudent,
    [e.target.name]: e.target.value
  });
}
Handling form submission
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
Displaying all registered students
{students.map((stud, index) => (
  <div key={index}>
    <h2>Name: {stud.name}</h2>
    <h2>Email: {stud.email}</h2>
    <h2>Department: {stud.department}</h2>
    <h2>Year: {stud.yearOfStudy}</h2>
  </div>
))}
Execution flow:
User enters student details.
onChange updates the form state.
User submits the form.
preventDefault() prevents the browser reload.
The student is added to the students array.
The form is reset.
map() displays all registered students.

Session 04 Completed – Handling Forms and User Input in React 🚀
Concepts covered:
HTML forms and input elements
onChange and event objects
Controlled and uncontrolled components
useState with multiple input fields
Spread operator and computed property names
onSubmit and preventDefault()
Rendering lists using map()
Understanding map(), filter(), and reduce()
Student Registration Form mini challenge
Practical work: Successfully implemented a student registration form that stores multiple student records, resets the form after submission, and displays all registered students.

