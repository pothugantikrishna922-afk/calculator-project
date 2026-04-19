import React, { useState } from "react";

function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [res, setRes] = useState(0);

  return (
    <div>
      <h1>Calculator</h1>
      <input placeholder="Enter A" onChange={(e) => setA(e.target.value)} />
      <input placeholder="Enter B" onChange={(e) => setB(e.target.value)} />
      <br /><br />
      <button onClick={() => setRes(Number(a)+Number(b))}>Add</button>
      <button onClick={() => setRes(Number(a)-Number(b))}>Sub</button>
      <button onClick={() => setRes(Number(a)*Number(b))}>Mul</button>
      <button onClick={() => setRes(Number(a)/Number(b))}>Div</button>
      <h2>Result: {res}</h2>
    </div>
  );
}

export default App;