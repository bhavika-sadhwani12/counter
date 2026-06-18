import "./styles.css";
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  function handleIncrement() {
    setCount((prev) => prev + 1);
  }
  function handleReset() {
    setCount(0);
  }
  return (
    <div className="App">
      <h1>Counter</h1>
      <button onClick={handleIncrement}>Increment</button>
      <p className="count">{count}</p>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}
