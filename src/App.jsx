import { useState } from "react";

function App() {
  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  // Counter state
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Form</h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <h3>Natija:</h3>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Age: {age}</p>

      <hr />

      <h2>Counter</h2>
      <h3>{count}</h3>

      <button onClick={() => setCount(count + 1)}>+1</button>

      <button onClick={() => setCount(count - 1)}>-1</button>
    </div>
  );
}

export default App;