import { useState, useContext } from "react";
import UserContext from "../Contexts/UserContext";

const Login = () => {
  const [username, setUsername] = useState("");
  const { setUser } = useContext(UserContext);

  const handleClick = (e) => {
    e.preventDefault();
    console.log("Clicked:", username); // 👈 DEBUG
    setUser({ name: username });
  };

  return (
    <div>
      <h2>Login Page</h2>

      <input
        type="text"
        placeholder="name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={handleClick}>Submit</button>
    </div>
  );
};

export default Login;