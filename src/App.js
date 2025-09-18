import React from "react";
import Counter from "./Counter";
import UserList from "./UserList";
import Clock from "./Clock";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React Hooks Demo</h1>
      <Counter />
      <UserList />
      <Clock />
    </div>
  );
}

export default App;
