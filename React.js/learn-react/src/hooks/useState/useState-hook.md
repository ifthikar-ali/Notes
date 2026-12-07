# React `useState` Hook

## 1. Introduction

`useState` is a React Hook that allows functional components to manage and update state.

State is a value that a component remembers between renders. Whenever state changes, React schedules a re-render of the component so the UI can reflect the updated value.

### Syntax

```jsx
import { useState } from "react";

const [state, setState] = useState(initialValue);
```

- `state`: The current state value.
- `setState`: Function used to update the state.
- `initialValue`: The initial value of the state.

### Example

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

export default Counter;
```

**How it works:**

1. Initially, `count` is `0`.
2. When the button is clicked, `setCount` updates the state.
3. React schedules a re-render.
4. The component renders with the updated `count` value.

---

## 2. Rules of Hooks

React Hooks must follow specific rules.

### Rule 1: Only call Hooks at the top level

Hooks must be called at the top level of a functional component or inside a custom Hook.

Do not call Hooks inside:

- `if` or `else` statements.
- Loops (`for`, `while`).
- Nested functions.
- Event handlers.
- Conditional expressions.

**Incorrect example:**

```jsx
function Counter() {
  if (true) {
    const [count, setCount] = useState(0);
  }

  return <div>Counter</div>;
}
```

**Correct example:**

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  if (count > 5) {
    console.log("Count is greater than 5");
  }

  return <div>{count}</div>;
}
```

### Rule 2: Hooks must be called in the same order

React relies on the order of Hook calls to associate state with the correct component.

Hooks must be called in the same order on every render.

For example:

```jsx
function Example() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("John");

  return <div>{count} - {name}</div>;
}
```

Do not conditionally call a Hook, because it can change the order of Hook calls between renders.

**Interview point:** Why can't we call Hooks inside an `if` statement?

**Answer:** React relies on the consistent order of Hook calls across renders. Conditional Hook calls can change that order, causing React to associate state with the wrong Hook.

---

## 3. Two Ways to Initialize State

`useState` supports two ways to initialize state.

### 3.1 Direct Initialization

Pass an initial value directly to `useState`.

```jsx
const [count, setCount] = useState(0);
const [name, setName] = useState("John");
const [isActive, setIsActive] = useState(true);
```

This is suitable for simple initial values.

### 3.2 Lazy Initialization

Pass a function that returns the initial state.

```jsx
const [count, setCount] = useState(() => {
  return 0;
});
```

React uses the function's returned value as the initial state.

Lazy initialization is useful when calculating the initial state is expensive.

**Example:**

```jsx
import { useState } from "react";

function Example() {
  const [users, setUsers] = useState(() => {
    console.log("Calculating initial state");

    return Array.from({ length: 1000 }, (_, index) => ({
      id: index + 1,
      name: `User ${index + 1}`,
    }));
  });

  return <div>Total Users: {users.length}</div>;
}
```

**Important points:**

- The initializer function is used only to determine the initial state.
- React does not use its return value again on subsequent renders.
- In development Strict Mode, React may call the initializer twice to help detect accidental side effects.
- Initializer functions should be pure.

**Interview point:** What is lazy initialization in `useState`?

**Answer:** Lazy initialization means passing a function to `useState` instead of passing the initial value directly. React calls this function to calculate the initial state. It is useful when the initial state requires an expensive calculation.

---

## 4. Updating State Using Functional Updates

When updating state based on its previous value, use the functional update approach.

### 4.1 Direct State Update

```jsx
const [count, setCount] = useState(0);

const increment = () => {
  setCount(count + 1);
};
```

Here, `count` represents the state snapshot from the current render.

### 4.2 Functional State Update

```jsx
const increment = () => {
  setCount((prevCount) => prevCount + 1);
};
```

Here, React provides the previous state value to the updater function.

This ensures that the update is calculated using the latest state value.

### Why do we need functional updates?

Consider the following example:

```jsx
const increment = () => {
  setCount(count + 1);
  setCount(count + 1);
};
```

If the current count is `0`, both calls calculate `0 + 1`.

The final result is:

```text
Count: 1
```

This happens because both updates use the same state snapshot from the current render.

**Correct approach:**

```jsx
const increment = () => {
  setCount((prevCount) => prevCount + 1);
  setCount((prevCount) => prevCount + 1);
};
```

Now React processes both updater functions in sequence:

```text
Initial count: 0

First update:  0 + 1 = 1
Second update: 1 + 1 = 2

Final count: 2
```

**Interview point:** What is the difference between direct state updates and functional updates?

**Answer:**

- Direct updates use the state value captured by the current render.
- Functional updates receive the previous state and calculate the next state from it.
- Functional updates are recommended when the new state depends on the previous state.

---

## 5. Updating Objects in State

When using objects as state, React does not automatically merge the updated object with the previous object.

Instead, the setter replaces the entire state value.

### Incorrect Example

```jsx
const [user, setUser] = useState({
  name: "John Doe",
  age: 30,
});

const incrementAge = () => {
  setUser({
    age: 31,
  });
};
```

After updating, the state becomes:

```jsx
{
  age: 31
}
```

The `name` property is lost.

### Correct Example: Using Spread Operator

```jsx
const incrementAge = () => {
  setUser((prevUser) => ({
    ...prevUser,
    age: prevUser.age + 1,
  }));
};
```

The spread operator copies the existing properties and updates the age.

Result:

```jsx
{
  name: "John Doe",
  age: 31
}
```

**Important:** The spread operator performs a shallow copy. For nested objects, you must also copy the relevant nested levels.

---

## 6. Complete Practical Example

The following example demonstrates:

- State initialization.
- Lazy initialization.
- Functional state updates.
- Updating object state.
- Incrementing and decrementing values.
- Resetting state.

```jsx
import { useState } from "react";

function UseStateHook() {
  // Lazy initialization
  const [count, setCount] = useState(() => {
    return 0;
  });

  // Object state initialization
  const [data, setData] = useState(() => {
    return {
      name: "John Doe",
      age: 30,
    };
  });

  const incrementCount = () => {
    // Functional state update
    setCount((prevCount) => prevCount + 1);

    // Updating an object without losing existing properties
    setData((prevData) => ({
      ...prevData,
      age: prevData.age + 1,
    }));
  };

  const decrementCount = () => {
    setCount((prevCount) => prevCount - 1);
  };

  const resetCount = () => {
    setCount(0);
  };

  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={incrementCount}>
        Increment
      </button>

      <button onClick={resetCount}>
        Reset
      </button>

      <button onClick={decrementCount}>
        Decrement
      </button>

      <h2>User Information</h2>
      <p>Name: {data.name}</p>
      <p>Age: {data.age}</p>
    </div>
  );
}

export default UseStateHook;
```

---

## 7. Important Concepts to Remember

| Concept | Explanation |
|---|---|
| State | Data maintained by a React component |
| Re-render | React renders the component again after a state update |
| Initial state | The value used when the component initializes |
| Lazy initialization | Passing a function to calculate initial state |
| Functional update | Updating state using its previous value |
| State snapshot | State value associated with a particular render |
| State batching | React groups multiple state updates to reduce unnecessary renders |
| Immutable update | Creating a new object or array instead of mutating existing state |

### Key Takeaways

1. `useState` is used to manage state in functional components.
2. Hooks must be called at the top level.
3. Hooks must be called in the same order on every render.
4. Use lazy initialization for expensive initial calculations.
5. Use functional updates when the next state depends on the previous state.
6. React replaces object state; it does not automatically merge object properties.
7. Use the spread operator to preserve existing object properties.
8. Do not directly mutate state.
9. Calling a state setter schedules an update; it does not immediately change the state variable in the current render.
10. React may batch multiple state updates.

---

# 8. React `useState` Interview Questions and Answers

### Q1. What is `useState` in React?

**Answer:**

`useState` is a React Hook that allows functional components to maintain and update state. When the state changes, React schedules a re-render to update the UI.

### Q2. Can we use Hooks inside conditional statements?

**Answer:**

No. Hooks must be called at the top level of functional components or custom Hooks. They cannot be called inside conditions, loops, or nested functions because React depends on the consistent order of Hook calls.

### Q3. What is the difference between `useState(0)` and `useState(() => 0)`?

**Answer:**

Both initialize the state with `0`.

- `useState(0)` passes the initial value directly.
- `useState(() => 0)` passes an initializer function that React invokes to calculate the initial value.

The second approach is useful for expensive initial calculations.

### Q4. What happens when we call `setState`?

**Answer:**

Calling a state setter schedules a state update. React may batch the update with other updates and re-render the component with the new state.

The state variable in the currently executing render does not change immediately.

### Q5. Why should we use functional updates?

**Answer:**

Functional updates are useful when the next state depends on the previous state. They ensure that React calculates the next value using the previous state supplied to the updater function.

Example:

```jsx
setCount((prevCount) => prevCount + 1);
```

### Q6. What happens if we call `setCount(count + 1)` twice?

**Answer:**

If both calls happen in the same event handler, both use the same `count` snapshot.

```jsx
setCount(count + 1);
setCount(count + 1);
```

If the initial count is `0`, the final count will be `1`, not `2`.

To increment twice:

```jsx
setCount((prev) => prev + 1);
setCount((prev) => prev + 1);
```

The final count will be `2`.

### Q7. Does React automatically merge objects when updating state?

**Answer:**

No. React replaces the entire state value when updating an object.

We need to use the spread operator to preserve existing properties.

```jsx
setUser((prevUser) => ({
  ...prevUser,
  age: 31,
}));
```

### Q8. Can we store objects and arrays in `useState`?

**Answer:**

Yes. `useState` can store any JavaScript value, including:

- Numbers
- Strings
- Booleans
- Objects
- Arrays
- `null`

### Q9. Why should we not mutate state directly?

**Answer:**

React relies on state updates to determine when a component needs to render again. Directly mutating an existing object or array does not correctly communicate a state update to React.

Instead, create a new object or array.

```jsx
// Incorrect
user.age = 31;

// Correct
setUser((prev) => ({
  ...prev,
  age: 31,
}));
```

### Q10. What is state batching?

**Answer:**

State batching is a React optimization where multiple state updates are grouped together so React can reduce the number of renders.

For example:

```jsx
const handleClick = () => {
  setCount((prev) => prev + 1);
  setName("John");
  setIsActive(true);
};
```

React generally processes these updates together and performs one re-render rather than rendering separately for each update.

### Q11. Does `useState` update the state immediately?

**Answer:**

No. Calling the setter schedules an update. The current render's state value remains unchanged.

```jsx
const handleClick = () => {
  setCount(count + 1);

  console.log(count);
};
```

The console displays the old count because the current event handler uses the state snapshot from the current render.

### Q12. Can we use multiple `useState` Hooks in one component?

**Answer:**

Yes. A component can use multiple `useState` Hooks to manage independent pieces of state.

```jsx
const [count, setCount] = useState(0);
const [name, setName] = useState("John");
const [isActive, setIsActive] = useState(false);
```

They must all follow the Rules of Hooks.

---

## 9. Practice Exercises

Try implementing these without looking at the solutions.

- [ ] Create a counter with increment, decrement, and reset functionality.
- [ ] Create a counter that increments by 5 using functional updates.
- [ ] Create a user object with name, age, and email. Update only the age.
- [ ] Create a form with name and email using `useState`.
- [ ] Create a toggle button to show and hide content.
- [ ] Create a shopping cart that adds and removes products using array state.
- [ ] Implement two state updates in one event handler and explain the difference between direct and functional updates.

---

## 10. Official Documentation

- [React – useState](https://react.dev/reference/react/useState)
- [React – Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
- [React – State as a Snapshot](https://react.dev/learn/state-as-a-snapshot)
- [React – Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates)
- [React – Updating Objects in State](https://react.dev/learn/updating-objects-in-state)

**Revision checklist:**

- Understand state initialization.
- Understand lazy initialization.
- Understand state snapshots.
- Understand functional updates.
- Understand object and array updates.
- Understand batching.
- Practice explaining the concepts without looking at the notes.