import React from "react";
import Child from "./components/child";


function App() {
  const name = "Alice";
  const age = 25;

  return (
    <div>
      <h1>Parent Component</h1>
      <Child name={name} age={age} />
    </div>
  );
}

export default App;