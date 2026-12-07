import { useState } from "react";

function UseStateHook() {
  // useState initializes with two values, the first is the state variable and the second is the function to update the state variable.
  // this value 0 is called every time the component is rendered, so it will reset to 0 every time the component is re-rendered. To avoid this, we can use a function to initialize the state variable.
  // const [count, setCount] = useState(0); if the initail value is a complex match then we need to use a function to initialize the state variable. This is called lazy initialization.
  // useState has 2 ways to initialize the state variable, one is by passing a value and the other is by passing a function that returns a value. The function will be called only once when the component is mounted.
  const [count, setCount] = useState(() => {
    return 0;
  });

  const [data, setData] = useState(() => {
    return {
      name: "John Doe",
      age: 30,
    };
  });

  const incrementCount = () => {
    setCount((prevCount) => prevCount + 1);
    // when we set state for object it will replace the whole object with the new object, so we need to use the previous state to update the state. This is called functional updates.
    setData((prevData) => {
      return {
        age: prevData.age + 1,
      };
    });
  };

  const decrementCount = () => {
    setCount((prevCount) => prevCount - 1);
    setData((prevData) => {
      return {
        ...prevData,
        age: prevData.age - 1,
      };
    });
  };

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={incrementCount}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <button onClick={decrementCount}>Decrement</button>
      <h2>Data:</h2>
      <p>Name: {data.name}</p>
      <p>Age: {data.age}</p>
    </div>
  );
}

export default UseStateHook;
